import { describe, expect, it } from 'vitest';
import { msaVocabulary } from '#lib/content/msa-vocabulary.js';
import type { ClaimEvidence, ResearchAudit } from '#lib/domain/research/evidence.js';
import {
	analysePluralForm,
	classifyFormation,
	classifyPlural,
	formationIssues,
	legacyPluralKind,
	pluralKindIssue
} from './morphology.js';
import { validateVocab, type VocabularyItem } from './types.js';

const claim = (field: ClaimEvidence['field'], overrides: Partial<ClaimEvidence> = {}) => ({
	field,
	assertion: `Checked ${field}`,
	sourceUrl: 'https://en.wiktionary.org/wiki/جامعة',
	section: 'Arabic > Noun',
	checkedOn: '2026-12-01',
	outcome: 'supports' as const,
	...overrides
});
const audit = (...claims: ClaimEvidence[]): ResearchAudit => ({ status: 'partial', claims });

describe('plural form analysis (LM-02)', () => {
	it.each([
		['سَائِقٌ', 'سَائِقُونَ', 'sound-masculine'],
		['مُعَلِّمٌ', 'مُعَلِّمِينَ', 'sound-masculine'],
		['قَاضٍ', 'قُضَاةٌ', 'broken'],
		['جَامِعَةٌ', 'جَامِعَاتٌ', 'sound-feminine'],
		['قِطَارٌ', 'قِطَارَاتٌ', 'sound-feminine'],
		['ذِكْرَى', 'ذِكْرَيَاتٌ', 'sound-feminine'],
		['كِتَابٌ', 'كُتُبٌ', 'broken'],
		['طَبِيبٌ', 'أَطِبَّاءُ', 'broken'],
		['رَسُولٌ', 'رُسُلٌ', 'broken']
	] as const)('%s → %s is %s', (singular, plural, expected) => {
		expect(analysePluralForm(singular, plural)).toEqual({ status: 'classified', class: expected });
	});

	it('does not call a form broken when its ending only looks sound', () => {
		// قَانُونٌ → قَوَانِينُ ends in -īn, but the stem is not the singular's: a broken plural.
		expect(analysePluralForm('قَانُونٌ', 'قَوَانِينُ')).toEqual({
			status: 'classified',
			class: 'broken'
		});
		// Ending -āt or -īn with a changed stem is ambiguous, so the classifier stays silent.
		for (const [singular, plural] of [
			['بَيْتٌ', 'أَبْيَاتٌ'],
			['سَنَةٌ', 'سَنَوَاتٌ'],
			['فَتَاةٌ', 'فَتَيَاتٌ'],
			['سَنَةٌ', 'سِنِينَ']
		]) {
			expect(analysePluralForm(singular!, plural!)).toEqual({
				status: 'unclassified',
				reason: 'ambiguous-ending'
			});
		}
	});

	it('fails closed for suppletion, thin skeletons, phrases and non-Arabic input', () => {
		expect(analysePluralForm('اِمْرَأَةٌ', 'نِسَاءٌ')).toEqual({
			status: 'unclassified',
			reason: 'suppletive-or-irregular'
		});
		expect(analysePluralForm('دَوَاءٌ', 'أَدْوِيَةٌ')).toEqual({
			status: 'unclassified',
			reason: 'insufficient-radicals'
		});
		expect(analysePluralForm('هَاتِفٌ ذَكِيٌّ', 'هَوَاتِفُ ذَكِيَّةٌ')).toEqual({
			status: 'unclassified',
			reason: 'multiword'
		});
		expect(analysePluralForm('كِتَابٌ', 'كِتَابٌ')).toEqual({
			status: 'unclassified',
			reason: 'identical'
		});
		expect(analysePluralForm('book', 'books')).toEqual({
			status: 'unclassified',
			reason: 'not-arabic'
		});
		expect(analysePluralForm('', 'كُتُبٌ')).toEqual({ status: 'unclassified', reason: 'empty' });
	});
});

describe('plural classification needs evidence', () => {
	const pair = { singular: 'جَامِعَةٌ', plural: 'جَامِعَاتٌ' };

	it('classifies only when a specific supporting plural claim exists', () => {
		expect(classifyPlural({ ...pair, audit: audit(claim('plural')) })).toEqual({
			status: 'classified',
			class: 'sound-feminine'
		});
		const none = { status: 'unclassified', reason: 'no-plural-evidence' };
		expect(classifyPlural(pair)).toEqual(none);
		expect(classifyPlural({ ...pair, audit: audit(claim('meaning')) })).toEqual(none);
		expect(
			classifyPlural({ ...pair, audit: audit(claim('plural', { outcome: 'not_found' })) })
		).toEqual(none);
		expect(
			classifyPlural({
				...pair,
				audit: audit(claim('plural'), claim('plural', { outcome: 'conflicts' }))
			})
		).toEqual(none);
		expect(
			classifyPlural({
				...pair,
				audit: audit(
					claim('plural', { sourceUrl: 'https://en.wiktionary.org/wiki/Wiktionary:Copyrights' })
				)
			})
		).toEqual(none);
	});

	it('maps classes to the stored coarse kind', () => {
		expect(legacyPluralKind({ status: 'classified', class: 'sound-masculine' })).toBe('sound');
		expect(legacyPluralKind({ status: 'classified', class: 'sound-feminine' })).toBe('sound');
		expect(legacyPluralKind({ status: 'classified', class: 'broken' })).toBe('broken');
		expect(legacyPluralKind({ status: 'unclassified', reason: 'identical' })).toBeNull();
	});

	it('flags a stored kind that contradicts the form but never overrides a lexical plural', () => {
		expect(pluralKindIssue('جَامِعَةٌ', { value: 'جَامِعَاتٌ', kind: 'broken' })).toContain('contradicts');
		expect(pluralKindIssue('كِتَابٌ', { value: 'كُتُبٌ', kind: 'sound' })).toContain('contradicts');
		expect(pluralKindIssue('كِتَابٌ', { value: 'كُتُبٌ', kind: 'broken' })).toBeNull();
		expect(pluralKindIssue('اِمْرَأَةٌ', { value: 'نِسَاءٌ', kind: 'lexical' })).toBeNull();
		// Unclassifiable pairs keep whatever a source says.
		expect(pluralKindIssue('دَوَاءٌ', { value: 'أَدْوِيَةٌ', kind: 'broken' })).toBeNull();
	});

	it('holds for every stored MSA plural and invents none', () => {
		const withPlural = msaVocabulary.filter((item) => item.msa?.plural);
		expect(withPlural.length).toBeGreaterThan(50);
		for (const item of withPlural) {
			expect(pluralKindIssue(item.arabic, item.msa!.plural!), item.id).toBeNull();
		}
		expect(msaVocabulary.flatMap(validateVocab)).toEqual([]);
	});
});

describe('word formation (LM-02)', () => {
	const base = (arabic: string, msa: Partial<VocabularyItem['msa']> = {}) =>
		({
			arabic,
			msa: { wordClass: 'noun', topic: 'technology', attestation: 'curated-draft', ...msa }
		}) as Pick<VocabularyItem, 'arabic' | 'msa' | 'research'>;

	it('rejects a loanword with a root and a compound that is one word', () => {
		expect(formationIssues(base('إِنْتَرْنِت', { formation: 'loanword', root: 'نتر' }))).toContain(
			'A loanword must not carry a forced Arabic root'
		);
		expect(formationIssues(base('حَاسُوبٌ', { formation: 'compound' }))).toContain(
			'A compound formation needs a multi-word expression'
		);
		expect(formationIssues(base('هَاتِفٌ ذَكِيٌّ', { formation: 'derived' }))).toContain(
			'A multi-word expression cannot be labelled derived'
		);
		expect(formationIssues(base('حَاسُوبٌ', { formation: 'derived', root: 'حسب' }))).toEqual([]);
		expect(formationIssues(base('إِنْتَرْنِت'))).toEqual([]);
	});

	it('names a formation only with a supporting formation claim', () => {
		const loan = base('إِنْتَرْنِت', { formation: 'loanword' });
		expect(classifyFormation(loan)).toEqual({
			status: 'unclassified',
			reason: 'no-formation-evidence'
		});
		expect(classifyFormation({ ...loan, research: audit(claim('formation')) })).toEqual({
			status: 'classified',
			formation: 'loanword'
		});
		expect(
			classifyFormation({ ...loan, research: audit(claim('formation', { outcome: 'conflicts' })) })
		).toEqual({ status: 'unclassified', reason: 'no-formation-evidence' });
		// Missing metadata is never read as "not a loanword".
		expect(classifyFormation(base('كِتَابٌ'))).toEqual({
			status: 'unclassified',
			reason: 'no-formation'
		});
	});

	it('keeps every stored formation consistent with its Arabic text', () => {
		const formed = msaVocabulary.filter((item) => item.msa?.formation);
		expect(formed.length).toBeGreaterThan(10);
		for (const item of formed) expect(formationIssues(item), item.id).toEqual([]);
	});
});
