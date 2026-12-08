import { describe, expect, it } from 'vitest';
import {
	connectBeforeArticle,
	agentToggle,
	composeParadigmExample,
	initialParadigmState,
	nouns,
	personOptions,
	previewChange,
	slotCandidates,
	tenseOptions,
	validateParadigmCardRegistry,
	validateParadigmState,
	voiceOptions,
	type ParadigmAxis,
	type ParadigmState
} from './paradigm-example.js';
import {
	paradigmVerbs,
	personInfo,
	personKeys,
	resolveParadigmForm,
	tenseKeys
} from './verb-paradigms.js';

const apply = (state: ParadigmState, ...patches: [ParadigmAxis, string][]) => {
	let current = state;
	for (const [key, value] of patches) {
		const result = previewChange(current, key, value);
		if (!result.allowed) throw new Error('refused: ' + result.reasons.join(' '));
		current = result.state;
	}
	return current;
};
const arabic = (state: ParadigmState) => composeParadigmExample(state).tokens.map((t) => t.arabic);

describe('Tashrif dinamis card', () => {
	it('starts from the same sentence as the original G-06 verbal card', () => {
		expect(validateParadigmCardRegistry()).toEqual([]);
		const example = composeParadigmExample(initialParadigmState);
		expect(example.tokens.map((token) => token.arabic)).toEqual(['كَتَبَ', 'الطَّالِبُ', 'الرِّسَالَةَ']);
		expect(example.translation).toBe('Murid itu telah menulis surat itu.');
		for (const item of example.evidence) expect(item.reviewStatus).toBe('draft');
	});

	it('follows gender and number across the pronouns (past, kataba)', () => {
		const forms = Object.fromEntries(
			personKeys.map((person) => {
				const state = apply(initialParadigmState, ['person', person]);
				return [person, arabic(state)];
			})
		);
		expect(forms['3fs']).toEqual(['كَتَبَتِ', 'الطَّالِبَةُ', 'الرِّسَالَةَ']);
		expect(forms['3md']).toEqual(['كَتَبَا', 'الرِّسَالَةَ']);
		expect(forms['3mp']).toEqual(['كَتَبُوا', 'الرِّسَالَةَ']);
		expect(forms['3fp']).toEqual(['كَتَبْنَ', 'الرِّسَالَةَ']);
		expect(forms['2fs']?.[0]).toBe('كَتَبْتِ');
		expect(forms['2d']?.[0]).toBe('كَتَبْتُمَا');
		expect(forms['1p']?.[0]).toBe('كَتَبْنَا');
		const plural = apply(initialParadigmState, ['person', '3mp']);
		expect(composeParadigmExample(plural).translation).toBe('Mereka (lk) telah menulis surat itu.');
	});

	it('shows negation with لَمْ and لَنْ and the recorded majzūm and manṣūb forms', () => {
		const lam = apply(initialParadigmState, ['tense', 'jussive']);
		expect(arabic(lam)).toEqual(['لَمْ', 'يَكْتُبِ', 'الطَّالِبُ', 'الرِّسَالَةَ']);
		expect(composeParadigmExample(lam).translation).toBe(
			'Murid itu tidak menulis surat itu (pada waktu lampau).'
		);
		const lan = apply(initialParadigmState, ['tense', 'subjunctive'], ['person', '3mp']);
		expect(arabic(lan)).toEqual(['لَنْ', 'يَكْتُبُوا', 'الرِّسَالَةَ']);
		expect(composeParadigmExample(lan).translation).toBe(
			'Mereka (lk) tidak akan menulis surat itu.'
		);
	});

	it('covers hollow (mu‘tal ajwaf) forms that do not follow the sound pattern', () => {
		const sell = apply(initialParadigmState, ['verb', 'wikt-baa'], ['object', 'msa-kitab']);
		expect(arabic(sell)).toEqual(['بَاعَ', 'الطَّالِبُ', 'الْكِتَابَ']);
		expect(arabic(apply(sell, ['person', '1s']))).toEqual(['بِعْتُ', 'الْكِتَابَ']);
		expect(arabic(apply(sell, ['tense', 'jussive']))).toEqual(['لَمْ', 'يَبِعِ', 'الطَّالِبُ', 'الْكِتَابَ']);
		const note = composeParadigmExample(apply(sell, ['person', '1s'])).explanation;
		expect(note).toContain('ajwaf');
		expect(note).toContain('بِعْتُ');
	});

	it('covers defective (nāqiṣ) and assimilated (mithāl) verbs', () => {
		const build = apply(initialParadigmState, ['verb', 'wikt-bana']);
		expect(build.object).toBe('msa-bayt');
		expect(arabic(apply(build, ['person', '3mp']))).toEqual(['بَنَوُا', 'الْبَيْتَ']);
		const found = apply(initialParadigmState, ['verb', 'wikt-wajada'], ['tense', 'imperative']);
		expect(arabic(found)).toEqual(['جِدِ', 'الرِّسَالَةَ']);
		expect(composeParadigmExample(found).translation).toBe(
			'Temukanlah surat itu! (kepada kamu, lk)'
		);
	});

	it('builds the passive with a nā’ib that matches the verb gender, and no doer', () => {
		const passive = apply(initialParadigmState, ['voice', 'passive']);
		// The letter is feminine, so the 3rd masculine passive cannot keep it: the object adapts.
		expect(passive.object).toBe('msa-kitab');
		expect(arabic(passive)).toEqual(['كُتِبَ', 'الْكِتَابُ']);
		expect(composeParadigmExample(passive).translation).toBe('Buku itu telah ditulis.');
		const feminine = apply(passive, ['object', 'msa-risalah']);
		expect(feminine.person).toBe('3fs');
		expect(arabic(feminine)).toEqual(['كُتِبَتِ', 'الرِّسَالَةُ']);
		expect(composeParadigmExample(feminine).tokens.map((t) => t.role)).toEqual([
			'Pasif · Fi‘il māḍī',
			'Nā’ib al-fā‘il'
		]);
		const built = apply(initialParadigmState, ['verb', 'wikt-bana'], ['voice', 'passive']);
		expect(arabic(built)).toEqual(['بُنِيَ', 'الْبَيْتُ']);
	});

	it('refuses the passive where the meaning is not natural, and says why', () => {
		const result = previewChange(apply(initialParadigmState, ['voice', 'passive']), 'person', '1s');
		expect(result.allowed).toBe(false);
		if (!result.allowed) expect(result.reasons.join(' ')).toContain('tidak lazim');
		const found = apply(
			initialParadigmState,
			['verb', 'wikt-wajada'],
			['voice', 'passive'],
			['person', '3mp']
		);
		expect(arabic(found)).toEqual(['وُجِدُوا']);
		expect(composeParadigmExample(found).translation).toBe('Mereka (lk) telah ditemukan.');
	});

	it('handles transitive and intransitive verbs differently', () => {
		const sit = apply(initialParadigmState, ['verb', 'wikt-jalasa']);
		expect(arabic(sit)).toEqual(['جَلَسَ', 'الطَّالِبُ']);
		expect(composeParadigmExample(sit).translation).toBe('Murid itu telah duduk.');
		const passive = previewChange(sit, 'voice', 'passive');
		expect(passive.allowed).toBe(false);
		if (!passive.allowed) expect(passive.reasons.join(' ')).toContain('lāzim');
		// Back to a transitive verb: the object is chosen again.
		expect(apply(sit, ['verb', 'fiil-qaraa']).object).toBe('msa-risalah');
	});

	it('refuses an object that fails the meaning check, with the reason', () => {
		const object = slotCandidates(apply(initialParadigmState, ['verb', 'wikt-bana']), 'object');
		const letter = object.find((item) => item.id === 'msa-risalah')!;
		expect(letter.allowed).toBe(false);
		expect(letter.reasons.join(' ')).toContain('dapat dibangun');
		expect(object.find((item) => item.id === 'msa-madrasah')!.allowed).toBe(true);
		const agent = slotCandidates(initialParadigmState, 'agent');
		const book = agent.find((item) => item.id === 'msa-kitab')!;
		expect(book.allowed).toBe(false);
		expect(book.reasons.join(' ')).toContain('harus orang');
	});

	it('refuses an imperative for other persons and for a verb that cannot be commanded', () => {
		const to3 = previewChange(
			apply(initialParadigmState, ['tense', 'imperative']),
			'person',
			'3ms'
		);
		expect(to3.allowed).toBe(false);
		const absent = previewChange(
			apply(initialParadigmState, ['verb', 'wikt-ghaba']),
			'tense',
			'imperative'
		);
		expect(absent.allowed).toBe(false);
		if (!absent.allowed) expect(absent.reasons.join(' ')).toContain('tidak lazim');
		const command = apply(initialParadigmState, ['tense', 'imperative']);
		expect(command.person).toBe('2ms');
		expect(command.agent).toBe('');
	});

	it('names or drops the doer as a noun only for the 3rd singular active', () => {
		const pronoun = apply(initialParadigmState, ['person', '3mp']);
		expect(pronoun.agent).toBe('');
		const toggle = agentToggle(pronoun);
		expect(toggle.allowed).toBe(false);
		const dropped = agentToggle(initialParadigmState);
		expect(dropped.allowed && dropped.state.agent).toBe('');
		const feminine = apply(initialParadigmState, ['person', '3fs']);
		expect(feminine.agent).toBe('curr-talibah');
		const bare = agentToggle(feminine);
		expect(bare.allowed && bare.state.agent).toBe('');
		const renamed = agentToggle(bare.allowed ? bare.state : feminine);
		expect(renamed.allowed && renamed.state.agent).toBe('curr-talibah');
		const named = agentToggle(dropped.allowed ? dropped.state : initialParadigmState);
		expect(named.allowed && named.state.agent).toBe('msa-talib');
		const fem = apply(initialParadigmState, ['agent', 'curr-talibah']);
		expect(fem.person).toBe('3fs');
		expect(arabic(fem)).toEqual(['كَتَبَتِ', 'الطَّالِبَةُ', 'الرِّسَالَةَ']);
	});

	it('lists every option with a reason when it is not available', () => {
		const state = apply(initialParadigmState, ['voice', 'passive']);
		const persons = personOptions(state);
		expect(persons).toHaveLength(13);
		expect(persons.filter((item) => item.allowed).map((item) => item.value)).toEqual([
			'3ms',
			'3fs'
		]);
		for (const item of [...persons, ...tenseOptions(state), ...voiceOptions(state)])
			if (!item.allowed) expect(item.reasons.length).toBeGreaterThan(0);
		expect(tenseOptions(state).find((item) => item.value === 'imperative')!.allowed).toBe(false);
		expect(voiceOptions(initialParadigmState).every((item) => item.allowed)).toBe(true);
		const verbs = slotCandidates(state, 'verb');
		expect(verbs.find((item) => item.id === 'wikt-jalasa')!.allowed).toBe(false);
		expect(verbs.find((item) => item.id === 'wikt-baa')!.allowed).toBe(true);
	});

	it('composes exactly the valid states, and every allowed change lands on a valid state', () => {
		let valid = 0;
		let invalid = 0;
		const nounIds = ['', ...nouns.map((noun) => noun.id)];
		// A representative slice keeps this exhaustive walk fast on a slow CI machine: a person, a
		// woman, a thing as doer, and objects of each kind and gender.
		const agentsSeen = ['', 'msa-talib', 'curr-talibah', 'msa-kitab'];
		const objectsSeen = ['msa-risalah', 'msa-kitab', 'msa-bayt', 'msa-madrasah', 'msa-talib'];
		for (const verb of paradigmVerbs) {
			for (const voice of ['active', 'passive'] as const) {
				for (const tense of tenseKeys) {
					for (const person of personKeys) {
						for (const agent of agentsSeen) {
							for (const object of objectsSeen) {
								const state: ParadigmState = { verb: verb.id, voice, tense, person, agent, object };
								const check = validateParadigmState(state);
								if (check.valid) {
									valid++;
									const example = composeParadigmExample(state);
									expect(example.translation.length).toBeGreaterThan(5);
									expect(example.tokens.every((token) => token.arabic.trim().length > 0)).toBe(
										true
									);
								} else {
									invalid++;
									expect(check.reasons.length).toBeGreaterThan(0);
									if (invalid % 20 === 0) expect(() => composeParadigmExample(state)).toThrow();
								}
							}
						}
					}
				}
			}
		}
		expect(valid).toBeGreaterThan(300);
		expect(invalid).toBeGreaterThan(valid);
		const axes: [ParadigmAxis, string[]][] = [
			['verb', paradigmVerbs.map((verb) => verb.id)],
			['voice', ['active', 'passive']],
			['tense', [...tenseKeys]],
			['person', [...personKeys]],
			['agent', nounIds],
			['object', nouns.map((noun) => noun.id)]
		];
		let state = initialParadigmState;
		for (let step = 0; step < 400; step++) {
			const [key, values] = axes[step % axes.length]!;
			const value = values[(step * 7 + 3) % values.length]!;
			const result = previewChange(state, key, value);
			if (result.allowed) {
				expect(validateParadigmState(result.state)).toEqual({ valid: true });
				state = result.state;
			} else expect(result.reasons.length).toBeGreaterThan(0);
		}
	}, 30_000);

	it('explains the forms that do not change or that change shape, from the recorded cells', () => {
		const women = apply(initialParadigmState, ['person', '3fp'], ['tense', 'present']);
		const explanation = composeParadigmExample(women).explanation;
		expect(explanation).toContain('mabnī ‘alā as-sukūn');
		expect(explanation).not.toContain('marfū‘ ·');
		const verbMarker = composeParadigmExample(women).tokens.find((t) => t.slot === 'verb')!.marker;
		expect(verbMarker).toContain('nūn an-niswah');
		const lam = apply(women, ['tense', 'jussive']);
		expect(composeParadigmExample(lam).tokens[1]!.marker).toContain('jazm setelah لَمْ');

		const build = apply(initialParadigmState, ['verb', 'wikt-bana'], ['person', '3mp']);
		expect(arabic(build)).toEqual(['بَنَوُا', 'الْبَيْتَ']);
		expect(composeParadigmExample(build).explanation).toContain('harakat penghubung: بَنَوُا');
		const lamBuild = apply(initialParadigmState, ['verb', 'wikt-bana'], ['tense', 'jussive']);
		expect(composeParadigmExample(lamBuild).explanation).toContain('gugurnya huruf ‘illat akhir');

		const sell = apply(initialParadigmState, ['verb', 'wikt-baa'], ['tense', 'present']);
		const note = composeParadigmExample(sell).explanation;
		expect(note).toContain('alif (بَاعَ)');
		expect(note).toContain('huruf mad pada muḍāri‘ (يَبِيعُ)');
		expect(note).toContain('لَمْ يَبِعْ');

		const hidden = composeParadigmExample(apply(initialParadigmState, ['agent', '']));
		expect(hidden.tokens[0]!.marker).toContain('tersirat di dalam fi‘il');
		const attached = composeParadigmExample(apply(initialParadigmState, ['person', '3mp']));
		expect(attached.tokens[0]!.marker).toContain('bersambung pada fi‘il, setara هُمْ');
		const passive = apply(
			initialParadigmState,
			['verb', 'wikt-wajada'],
			['voice', 'passive'],
			['person', '3mp']
		);
		expect(composeParadigmExample(passive).tokens[0]!.marker).toContain(
			'nā’ib al-fā‘il berupa ḍamīr'
		);
	});

	it('writes the linking vowel before الْ, and leaves a long ū and other endings alone', () => {
		expect(connectBeforeArticle('كَتَبَتْ')).toBe('كَتَبَتِ');
		expect(connectBeforeArticle('يَكْتُبْ')).toBe('يَكْتُبِ');
		expect(connectBeforeArticle('كَتَبْتُمْ')).toBe('كَتَبْتُمُ');
		expect(connectBeforeArticle('بَنَوْا')).toBe('بَنَوُا');
		expect(connectBeforeArticle('كَتَبُوا')).toBe('كَتَبُوا');
		expect(connectBeforeArticle('كَتَبَ')).toBe('كَتَبَ');
		expect(connectBeforeArticle('أَبْنِ')).toBe('أَبْنِ');

		const long = apply(initialParadigmState, ['person', '3mp']);
		const plain = composeParadigmExample(long);
		expect(plain.tokens[0]!.tableForm).toBeUndefined();
		expect(plain.explanation).not.toContain('harakat penghubung');
		const connected = composeParadigmExample(apply(initialParadigmState, ['person', '3fs']));
		expect(connected.tokens[0]!.tableForm).toBe('كَتَبَتْ');
		expect(connected.explanation).toContain('harakat penghubung: كَتَبَتِ');
		// No noun follows: nothing to connect to, the table form is printed.
		const alone = composeParadigmExample(
			apply(initialParadigmState, ['verb', 'wikt-jalasa'], ['person', '3fs'], ['agent', ''])
		);
		expect(alone.tokens[0]!.arabic).toBe('جَلَسَتْ');
		expect(alone.tokens[0]!.tableForm).toBeUndefined();
	});

	it('scopes the class notes to the recorded verb and names the right cell', () => {
		const sell = composeParadigmExample(
			apply(initialParadigmState, ['verb', 'wikt-baa'], ['tense', 'present'])
		);
		expect(sell.explanation).toContain('Pada fi‘il ini (ajwaf)');
		expect(sell.explanation).not.toContain('yā’ (');
		const wajada = composeParadigmExample(apply(initialParadigmState, ['verb', 'wikt-wajada']));
		expect(wajada.explanation).toContain('Pada fi‘il ini (mithāl)');
		expect(wajada.explanation).toContain('وَجِلَ');
		const build = apply(initialParadigmState, ['verb', 'wikt-bana'], ['tense', 'jussive']);
		expect(composeParadigmExample(build).explanation).toContain('هُوَ, هِيَ, أَنْتَ, أَنَا, نَحْنُ');
		const you = apply(build, ['person', '2fs']);
		const note = composeParadigmExample(you).explanation;
		expect(note).not.toContain('gugurnya huruf ‘illat akhir');
		expect(note).toContain('gugurnya nūn');
		const passiveJussive = apply(build, ['voice', 'passive'], ['object', 'msa-bayt']);
		expect(composeParadigmExample(passiveJussive).explanation).toContain('يُبْنَ');
		const found = apply(
			initialParadigmState,
			['verb', 'wikt-wajada'],
			['voice', 'passive'],
			['tense', 'present'],
			['object', 'msa-kitab']
		);
		expect(composeParadigmExample(found).explanation).toContain('“ada”');
		const foundPast = apply(found, ['tense', 'past']);
		expect(composeParadigmExample(foundPast).explanation).not.toContain('“ada”');
		const foundWe = apply(found, ['person', '3mp']);
		expect(composeParadigmExample(foundWe).explanation).not.toContain('“ada”');
	});

	it('gives every noun a recorded source (vocabulary item or explicit entry), never a fallback', () => {
		for (const noun of nouns) {
			expect(noun.sources.length).toBeGreaterThan(0);
		}
		expect(nouns.find((noun) => noun.id === 'curr-talibah')!.sources[0]).toMatch(/wiktionary\.org/);
	});

	it('keeps the notes true for the form on the card (passive, mabnī, amr of a defective verb)', () => {
		const sell = apply(
			initialParadigmState,
			['verb', 'wikt-baa'],
			['voice', 'passive'],
			['object', 'msa-kitab']
		);
		const note = composeParadigmExample(sell).explanation;
		expect(note).toContain('bentuk pasif tercatat: māḍī بِيعَ');
		expect(note).not.toContain('sebagai alif (بَاعَ)');
		const build = apply(initialParadigmState, ['verb', 'wikt-bana'], ['tense', 'jussive']);
		const women = composeParadigmExample(apply(build, ['person', '3fp'])).explanation;
		expect(women).toContain('mabnī: nūn an-niswah tidak gugur');
		expect(women).not.toContain('gugurnya nūn');
		const fem = apply(build, ['voice', 'passive'], ['object', 'msa-madrasah']);
		expect(fem.person).toBe('3fs');
		expect(composeParadigmExample(fem).explanation).toContain('لَمْ تُبْنَ');
		const lan = apply(fem, ['tense', 'subjunctive']);
		expect(composeParadigmExample(lan).explanation).toContain('fatḥah muqaddarah');
		const imperative = composeParadigmExample(apply(build, ['tense', 'imperative']));
		expect(imperative.explanation).toContain('kasrah-nya asli');
		expect(imperative.tokens[0]!.arabic).toBe('اِبْنِ');
	});

	it('prints the recorded cell (or its connected spelling) with the right gender and number for every person, tense and voice', () => {
		let checked = 0;
		for (const verb of paradigmVerbs) {
			for (const voice of ['active', 'passive'] as const) {
				for (const tense of tenseKeys) {
					for (const person of personKeys) {
						const result = resolveParadigmForm({ verbId: verb.id, voice, tense, person });
						if (!result.ok) continue;
						let state: ParadigmState | undefined;
						for (const object of nouns.map((noun) => noun.id)) {
							const candidate: ParadigmState = {
								verb: verb.id,
								voice,
								tense,
								person,
								agent: '',
								object
							};
							if (validateParadigmState(candidate).valid) {
								state = candidate;
								break;
							}
						}
						if (!state) continue;
						const example = composeParadigmExample(state);
						const token = example.tokens.find((item) => item.slot === 'verb')!;
						const next = example.tokens[example.tokens.indexOf(token) + 1];
						const expected =
							next && next.arabic.startsWith('ال')
								? connectBeforeArticle(result.form.text)
								: result.form.text;
						expect(token.arabic, [verb.id, voice, tense, person].join('/')).toBe(expected);
						const info = personInfo[person];
						expect(result.form.features.number).toBe(info.number);
						expect(result.form.features.person).toBe(info.person);
						expect(result.form.features.gender).toBe(info.gender);
						// The translation names the same person, gender and number.
						if (voice === 'active' && tense !== 'imperative')
							expect(example.translation.toLowerCase()).toContain(
								info.gloss.split(' (')[0]!.toLowerCase()
							);
						checked++;
					}
				}
			}
		}
		expect(checked).toBeGreaterThan(400);
	});
});
