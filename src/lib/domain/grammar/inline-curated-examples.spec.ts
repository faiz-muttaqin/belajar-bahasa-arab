import { describe, expect, it } from 'vitest';
import { grammarRules } from '#lib/content/grammar-rules.js';
import { phraseRules } from '#lib/content/phrase-rules.js';
import {
	assessInlineFrame,
	canEditInlineExample,
	canEditInlineSlot,
	curatedInlineFrame,
	resolveInlineGrammarExample,
	resolveInlinePhraseExample,
	searchInlineExampleChoices,
	validateInlineFrameRegistry,
	variantProblems
} from './inline-curated-examples.js';

describe('D-05a inline edit registry — source and morphology', () => {
	it('passes integrity checks on all original source-linked frames without promoting draft', () => {
		expect(validateInlineFrameRegistry()).toEqual([]);
		const cases = [
			['grammar', 'sifat-nakirah'],
			['grammar', 'khabar-buku'],
			['grammar', 'idafah-buku'],
			['phrase', 'indefinite-book'],
			['phrase', 'indefinite-adjective'],
			['phrase', 'preposition-house']
		] as const;
		for (const [source, exampleId] of cases) {
			const choices = searchInlineExampleChoices(source, exampleId, 0, '');
			expect(choices.length).toBeGreaterThanOrEqual(2);
			expect(choices.every((choice) => choice.allowed)).toBe(true);
			expect(choices.every((choice) => choice.sourceUrls.length > 0)).toBe(true);
		}
		expect(grammarRules[0]!.examples[0]!.tokens[0]!.arabic).toBe('كِتَابٌ');
		expect(phraseRules[1]!.reviewStatus).toBe('draft');
	});

	it('keeps G-01 noun–adjective replacement inside two complete authored frames', () => {
		expect(resolveInlineGrammarExample('sifat-nakirah', 'sifat-nakirah')?.translation).toBe(
			'Sebuah buku baru.'
		);
		const selected = resolveInlineGrammarExample('sifat-nakirah', 'sifat-feminin')!;
		expect(selected.tokens.map((token) => token.arabic)).toEqual(['مَدْرَسَةٌ', 'كَبِيرَةٌ']);
		expect(selected.tokens.map((token) => token.role)).toEqual(['manut', 'nat']);
		expect(selected.translation).toBe('Sebuah sekolah besar.');
		expect(
			searchInlineExampleChoices('grammar', 'sifat-nakirah', 1, 'besar').map((x) => x.id)
		).toEqual(['sifat-feminin']);
	});

	it('does not treat a khabar as definite attributive adjective', () => {
		const selected = resolveInlineGrammarExample('khabar-buku', 'khabar-sekolah')!;
		expect(selected.tokens.map((t) => t.arabic)).toEqual(['الْمَدْرَسَةُ', 'كَبِيرَةٌ']);
		expect(
			searchInlineExampleChoices('grammar', 'khabar-buku', 0, '').every((item) =>
				item.explanation.includes('nakirah')
			)
		).toBe(true);
		const frame = curatedInlineFrame('grammar', 'khabar-buku')!;
		const changed = assessInlineFrame({
			...frame,
			features: [frame.features[0]!, { ...frame.features[1], definiteness: 'definite' }]
		});
		expect(changed.allowed).toBe(false);
		expect(changed.reasons.map((reason) => reason.code)).toContain('feature-mismatch');
	});

	it('changes an idafa as a whole, with a sourced majrur dependent', () => {
		const selected = resolveInlineGrammarExample('idafah-buku', 'idafah-pintu')!;
		expect(selected.tokens.map((t) => t.arabic)).toEqual(['بَابُ', 'الْبَيْتِ']);
		expect(selected.translation).toBe('Pintu rumah itu.');
		expect(
			searchInlineExampleChoices('grammar', 'idafah-buku', 1, 'rumah').map((x) => x.id)
		).toEqual(['idafah-pintu']);
		const frame = curatedInlineFrame('grammar', 'idafah-pintu')!;
		const wrong = assessInlineFrame({
			...frame,
			features: [frame.features[0]!, { ...frame.features[1], case: 'nasb' }]
		});
		expect(wrong.allowed).toBe(false);
		expect(wrong.reasons.map((x) => x.code)).toContain('feature-mismatch');
	});

	it('searches Arabic without harakat and Indonesian text within one local frame family', () => {
		expect(
			searchInlineExampleChoices('grammar', 'sifat-nakirah', 0, 'مدرسة').map((item) => item.id)
		).toEqual(['sifat-feminin']);
		expect(
			searchInlineExampleChoices('grammar', 'sifat-nakirah', 0, 'sekolah').map((item) => item.id)
		).toEqual(['sifat-feminin']);
		expect(searchInlineExampleChoices('grammar', 'sifat-nakirah', 0, 'xyz')).toEqual([]);
	});

	it('does not permit a variant from another family or an unlisted ID', () => {
		expect(resolveInlineGrammarExample('sifat-nakirah', 'idafah-pintu')).toBeUndefined();
		expect(resolveInlineGrammarExample('khabar-buku', 'sifat-feminin')).toBeUndefined();
		expect(resolveInlineGrammarExample('sifat-nakirah', 'hacked')).toBeUndefined();
		expect(resolveInlinePhraseExample('indefinite-adjective', 'preposition-house')).toBeUndefined();
		expect(canEditInlineExample('grammar', 'nonexistent')).toBe(false);
		expect(canEditInlineExample('phrase', 'case-object')).toBe(false);
	});

	it('rejects stale spellings even if the lexical metadata is unchanged', () => {
		const frame = curatedInlineFrame('grammar', 'sifat-feminin')!;
		const denied = assessInlineFrame({
			...frame,
			arabic: ['مَدْرَسَةٌ', 'كَبِيرٌ']
		});
		expect(denied.allowed).toBe(false);
		expect(denied.reasons.map((x) => x.code)).toContain('unverified-surface');
	});

	it('rejects incomplete slot metadata instead of inferring gender from the script', () => {
		const frame = curatedInlineFrame('grammar', 'sifat-feminin')!;
		const denied = assessInlineFrame({
			...frame,
			features: [{ ...frame.features[0], gender: undefined }, frame.features[1]!]
		});
		expect(denied.allowed).toBe(false);
		expect(denied.reasons.map((x) => x.code)).toContain('missing-feature');
	});

	it('shows edit buttons only for slots with a different supported surface', () => {
		expect(canEditInlineSlot('grammar', 'sifat-nakirah', 0)).toBe(true);
		expect(canEditInlineSlot('grammar', 'sifat-nakirah', 1)).toBe(true);
		expect(canEditInlineSlot('phrase', 'preposition-house', 0)).toBe(false);
		expect(canEditInlineSlot('phrase', 'preposition-house', 1)).toBe(true);
		expect(canEditInlineSlot('phrase', 'preposition-idafah', 2)).toBe(false);
		expect(canEditInlineSlot('phrase', 'case-object', 0)).toBe(false);
	});

	it('only approved pilot example IDs gain interactive controls', () => {
		for (const id of [
			'sifat-nakirah',
			'sifat-feminin',
			'khabar-buku',
			'khabar-sekolah',
			'idafah-buku',
			'idafah-pintu'
		]) {
			expect(canEditInlineExample('grammar', id)).toBe(true);
		}
		for (const id of [
			'case-subject',
			'case-object',
			'dual-object',
			'preposition-idafah',
			'feminine-adjective'
		]) {
			expect(canEditInlineExample('phrase', id)).toBe(
				id === 'preposition-idafah' || id === 'feminine-adjective'
			);
		}
	});
});

describe('D-05a G-03 source-linked phrase and case contracts', () => {
	it('switches explicit definite and indefinite surfaces of the same source lemma', () => {
		const selected = resolveInlinePhraseExample('indefinite-book', 'definite-book')!;
		expect(selected.tokens.map((token) => token.arabic)).toEqual(['الْكِتَابُ']);
		expect(selected.translation).toBe('Buku itu.');
		expect(selected.tokens[0]!.irab).toBe('raf');
		expect(resolveInlinePhraseExample('definite-book', 'indefinite-book')!.tokens[0]!.arabic).toBe(
			'كِتَابٌ'
		);
	});

	it('preserves the grammar distinction between adjective and nominal predicate', () => {
		const adjective = resolveInlinePhraseExample('indefinite-adjective', 'definite-adjective')!;
		expect(adjective.tokens.map((token) => token.arabic)).toEqual(['الْكِتَابُ', 'الْجَدِيدُ']);
		expect(adjective.translation).toBe('Buku baru itu.');
		expect(adjective.tokens.every((token) => token.irab === 'raf')).toBe(true);
	});

	it('checks plural non-human agreement with explicitly curated animacy only', () => {
		const plural = resolveInlinePhraseExample('indefinite-adjective', 'nonhuman-plural')!;
		expect(plural.tokens.map((token) => token.arabic)).toEqual(['كُتُبٌ', 'جَدِيدَةٌ']);
		expect(plural.tokens[1]!.role).toContain('feminin tunggal');
		const spec = curatedInlineFrame('phrase', 'nonhuman-plural')!;
		expect(
			assessInlineFrame({ ...spec, pluralAnimacy: undefined }).reasons.map((x) => x.code)
		).toContain('unverified-plural-agreement');
		const wrong = assessInlineFrame({
			...spec,
			features: [spec.features[0]!, { ...spec.features[1], number: 'plural' }]
		});
		expect(wrong.allowed).toBe(false);
	});

	it('changes only a curated prepositional phrase as a whole, including nested idafa', () => {
		const simple = resolveInlinePhraseExample('preposition-idafah', 'preposition-house')!;
		expect(simple.tokens.map((t) => t.arabic)).toEqual(['فِي', 'الْبَيْتِ']);
		const nested = resolveInlinePhraseExample('preposition-house', 'preposition-idafah')!;
		expect(nested.tokens.map((t) => t.arabic)).toEqual(['فِي', 'كِتَابِ', 'الطَّالِبِ']);
		expect(nested.tokens[1]!.irab).toBe('jarr');
		expect(nested.tokens[2]!.irab).toBe('jarr');
		const frame = curatedInlineFrame('phrase', 'preposition-idafah')!;
		const invalid = assessInlineFrame({
			...frame,
			features: [frame.features[0]!, { ...frame.features[1], case: 'raf' }, frame.features[2]!]
		});
		expect(invalid.allowed).toBe(false);
		expect(invalid.reasons.map((x) => x.code)).toContain('feature-mismatch');
	});

	it('only lists selectable options that contain the requested token position', () => {
		const first = searchInlineExampleChoices('phrase', 'preposition-idafah', 0, '');
		expect(first.map((item) => item.id)).toEqual(['preposition-house', 'preposition-idafah']);
		const third = searchInlineExampleChoices('phrase', 'preposition-idafah', 2, '');
		expect(third.map((item) => item.id)).toEqual(['preposition-idafah']);
	});
});

describe('D-05 G-03 idafah-door: the original card and four authored iḍāfah phrases', () => {
	const ids = [
		'idafah-door-school',
		'idafah-door-book-teacher',
		'idafah-door-house-boy',
		'idafah-door-letter-student'
	];

	it('makes the static card interactive at both positions', () => {
		expect(validateInlineFrameRegistry()).toEqual([]);
		expect(canEditInlineExample('phrase', 'idafah-door')).toBe(true);
		expect(canEditInlineSlot('phrase', 'idafah-door', 0)).toBe(true);
		expect(canEditInlineSlot('phrase', 'idafah-door', 1)).toBe(true);
		const rows = searchInlineExampleChoices('phrase', 'idafah-door', 0, '');
		expect(rows.map((row) => row.id)).toEqual(['idafah-door', ...ids]);
		expect(rows.every((row) => row.allowed)).toBe(true);
	});

	it('replaces the whole phrase with its glosses and translation, and nothing else', () => {
		const chosen = resolveInlinePhraseExample('idafah-door', 'idafah-door-school')!;
		expect(chosen.tokens.map((token) => token.arabic)).toEqual(['بَابُ', 'الْمَدْرَسَةِ']);
		expect(chosen.tokens.map((token) => token.irab)).toEqual(['raf', 'jarr']);
		expect(chosen.translation).toBe('Pintu sekolah itu.');
		expect(
			resolveInlinePhraseExample('idafah-door', 'idafah-door-letter-student')!.translation
		).toBe('Surat murid itu.');
		// Another family or an unknown id is never accepted.
		expect(resolveInlinePhraseExample('idafah-door', 'preposition-house')).toBeUndefined();
		expect(resolveInlinePhraseExample('idafah-door', 'idafah-door-nope')).toBeUndefined();
	});

	it('keeps the muḍāf without tanwin or article and the muḍāf ilaih definite and jarr', () => {
		for (const id of ids) {
			const frame = curatedInlineFrame('phrase', id)!;
			const result = assessInlineFrame(frame);
			expect(result.allowed, id).toBe(true);
			expect(frame.features[0]).toMatchObject({ case: 'raf' });
			expect(frame.features[1]).toMatchObject({ case: 'jarr', definiteness: 'definite' });
			expect(frame.arabic[0]).not.toMatch(/[ً-ٍ]|^ال/u);
			expect(frame.arabic[1]!.startsWith('الْ') || frame.arabic[1]!.startsWith('الطَّ')).toBe(true);
			expect(frame.variantOf).toBeDefined();
		}
	});

	it('refuses an authored phrase whose spelling or metadata no longer match, with a reason', () => {
		const frame = curatedInlineFrame('phrase', 'idafah-door-school')!;
		const respelled = { ...frame, arabic: ['بَابٌ', 'الْمَدْرَسَةِ'] };
		const refused = assessInlineFrame(respelled);
		expect(refused.allowed).toBe(false);
		expect(refused.reasons.length).toBeGreaterThan(0);
		const nominativeIlaih = {
			...frame,
			features: [
				frame.features[0]!,
				{ number: 'singular' as const, case: 'raf' as const, definiteness: 'definite' as const }
			]
		};
		expect(assessInlineFrame(nominativeIlaih).allowed).toBe(false);
	});

	it('checks the provenance of every authored phrase and shows it in the picker', () => {
		const frame = curatedInlineFrame('phrase', 'idafah-door-house-boy')!;
		expect(variantProblems(frame)).toEqual([]);
		// An unrecorded muḍāf that claims to be printed in the curriculum is refused.
		expect(
			variantProblems({
				...frame,
				arabic: ['قَلَمُ', frame.arabic[1]!],
				variantOf: [undefined, 'وَلَدٌ']
			}).join(' ')
		).toContain('not printed');
		// A source form that is not printed anywhere is refused too.
		expect(variantProblems({ ...frame, variantOf: ['زُرَافَةٌ', 'وَلَدٌ'] }).join(' ')).toContain(
			'variant source'
		);
		expect(variantProblems({ ...frame, variantOf: [frame.arabic[0]!, 'وَلَدٌ'] }).join(' ')).toContain(
			'variant source'
		);
		expect(variantProblems({ ...frame, variantOf: ['الْبَيْتِ'] }).join(' ')).toContain('every token');
		const row = searchInlineExampleChoices('phrase', 'idafah-door', 0, '').find(
			(item) => item.id === 'idafah-door-house-boy'
		)!;
		expect(row.provenance).toContain('Frasa susunan proyek, bukan contoh kurikulum');
		expect(row.provenance).toContain('diturunkan dari');
		const original = searchInlineExampleChoices('phrase', 'idafah-door', 0, '').find(
			(item) => item.id === 'idafah-door'
		)!;
		expect(original.provenance).toBeUndefined();
	});
});
