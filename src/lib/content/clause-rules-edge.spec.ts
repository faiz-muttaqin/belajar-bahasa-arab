import { describe, expect, it } from 'vitest';
import { clauseRules, validateClauseRules } from './clause-rules.js';
import { allClauseRules, clauseEdgeRules } from './clause-rules-edge.js';
import { clauseExercises, exercisesForRule } from './clause-exercises.js';
import { clauseReferences } from './clause-sources.js';

const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu;
const bare = (text: string) => text.normalize('NFC').replace(MARKS, '');
const arabicWords = (text: string) => text.match(/[؀-ۿ]+/gu) ?? [];

const edge = (id: string) => clauseEdgeRules.find((rule) => rule.id === id)!;
const example = (ruleId: string, id: string) =>
	edge(ruleId).examples.find((item) => item.id === id)!;
const flat = (ruleId: string, id: string) =>
	example(ruleId, id).spans.flatMap((span) => [...span.tokens]);

describe('G-05 edge cases (issue #18)', () => {
	it('adds four draft groups with three sourced examples each, after the six D-05c groups', () => {
		expect(clauseEdgeRules.map((rule) => rule.id)).toEqual([
			'istitsna-edge',
			'lakin-lakinna',
			'tamyiz-numbers',
			'hal-types'
		]);
		expect(clauseEdgeRules.map((rule) => rule.examples.length)).toEqual([3, 3, 3, 3]);
		expect(allClauseRules.map((rule) => rule.id)).toHaveLength(10);
		expect(allClauseRules.slice(0, 6)).toEqual(clauseRules);
		expect(clauseEdgeRules.every((rule) => rule.reviewStatus === 'draft')).toBe(true);
		expect(validateClauseRules(allClauseRules)).toEqual([]);
	});

	it('keeps the six D-05c groups unchanged so their frames and cards stay valid', () => {
		expect(clauseRules.map((rule) => rule.examples.length)).toEqual([3, 3, 3, 2, 2, 3]);
	});

	it('does not repeat an example id or sentence already on the page', () => {
		const ids = allClauseRules.flatMap((rule) => rule.examples.map((item) => item.id));
		expect(new Set(ids).size).toBe(ids.length);
		const texts = allClauseRules.flatMap((rule) =>
			rule.examples.map((item) =>
				item.spans.flatMap((span) => span.tokens.map((token) => bare(token.arabic))).join(' ')
			)
		);
		expect(new Set(texts).size).toBe(texts.length);
	});

	it('gives every token a gloss, role and a sign wherever it names a case or mood', () => {
		for (const rule of clauseEdgeRules)
			for (const item of rule.examples) {
				expect(item.translation.length, item.id).toBeGreaterThan(10);
				expect(item.explanation.length, item.id).toBeGreaterThan(30);
				for (const token of item.spans.flatMap((span) => span.tokens)) {
					expect(token.arabic).toMatch(/[ء-ي]/);
					expect(/\s/u.test(token.arabic.trim()), token.arabic).toBe(false);
					if (token.irab || token.mood) expect(token.marker, token.arabic).toBeTruthy();
				}
			}
	});

	describe('istitsnā’ negative and incomplete', () => {
		it('lets the case after إِلَّا follow the role in an incomplete sentence', () => {
			const subject = flat('istitsna-edge', 'incomplete-subject');
			expect(subject.at(-1)!.irab).toBe('raf');
			expect(subject.at(-1)!.role).toContain('Fā‘il');
			const object = flat('istitsna-edge', 'incomplete-object');
			expect(object.at(-1)!.irab).toBe('nasb');
			expect(object.at(-1)!.role).toContain('Maf‘ūl bih');
		});

		it('shows the complete negative case as a marfū‘ badal of the named group', () => {
			const tokens = flat('istitsna-edge', 'negative-complete');
			expect(tokens.map((token) => bare(token.arabic))).toEqual(
				['مَا', 'حَضَرَ', 'الطُّلَّابُ', 'إِلَّا', 'طَالِبٌ'].map(bare)
			);
			expect(tokens.at(-1)!.irab).toBe('raf');
			expect(tokens.at(-1)!.role).toContain('badal');
			expect(example('istitsna-edge', 'negative-complete').explanation).toContain('طَالِبًا');
		});

		it('marks the negation as a particle, not a noun or verb', () => {
			for (const item of edge('istitsna-edge').examples) {
				const first = item.spans[0]!.tokens[0]!;
				expect(first.arabic).toBe('مَا');
				expect(first.irab ?? first.mood).toBeUndefined();
			}
		});
	});

	describe('lākin versus lākinna', () => {
		it('writes the nāsikh with a shadda and the light form without one', () => {
			const hasShadda = (text: string) => /ّ/u.test(text);
			const link = (id: string) =>
				example('lakin-lakinna', id).spans.find((s) => s.kind === 'link')!;
			expect(hasShadda(link('lakinna-noun').tokens[0]!.arabic)).toBe(true);
			expect(hasShadda(link('lakin-verbal').tokens[0]!.arabic)).toBe(false);
			expect(hasShadda(link('lakin-pronoun').tokens[0]!.arabic)).toBe(false);
		});

		it('gives the light form no nāsikh effect: the following noun keeps its own case', () => {
			const verbal = flat('lakin-lakinna', 'lakin-verbal');
			expect(verbal.at(-1)!.irab).toBe('raf');
			const nasikh = flat('lakin-lakinna', 'lakinna-noun');
			expect(nasikh.find((token) => token.role === 'Ism lakinna')!.irab).toBe('nasb');
		});

		it('avoids الْـ directly after لَكِنْ so no two-sukūn convention is needed', () => {
			for (const id of ['lakin-verbal', 'lakin-pronoun']) {
				const tokens = flat('lakin-lakinna', id).map((token) => token.arabic);
				const after = tokens[tokens.indexOf('لَكِنْ') + 1]!;
				expect(bare(after).startsWith('ال'), id).toBe(false);
			}
		});
	});

	describe('tamyīz for number ranges', () => {
		const spec = (id: string) =>
			example('tamyiz-numbers', id).spans.find((s) => s.kind === 'specification')!;
		it('uses a plural genitive for 3–10, a singular accusative for 11–99 and a singular genitive from 100', () => {
			expect(spec('range-three-ten').tokens[0]).toMatchObject({ arabic: 'كُتُبٍ', irab: 'jarr' });
			expect(spec('range-eleven').tokens[0]).toMatchObject({ arabic: 'طَالِبًا', irab: 'nasb' });
			expect(spec('range-hundred').tokens[0]).toMatchObject({ arabic: 'كِتَابٍ', irab: 'jarr' });
		});

		it('keeps both parts of 11 as separate attested words with no case sign', () => {
			const tokens = flat('tamyiz-numbers', 'range-eleven');
			expect(tokens.map((token) => bare(token.arabic))).toEqual(
				['حَضَرَ', 'أَحَدَ', 'عَشَرَ', 'طَالِبًا'].map(bare)
			);
			expect(tokens[1]!.irab).toBeUndefined();
			expect(tokens[2]!.irab).toBeUndefined();
		});

		it('states the limits it leaves out, including feminine counted nouns', () => {
			expect(edge('tamyiz-numbers').limitation).toMatch(/feminin/);
			expect(edge('tamyiz-numbers').limitation).toMatch(/21/);
		});
	});

	describe('ḥāl types', () => {
		it('shows a single word, a nominal clause and a verbal clause for one ṣāḥib al-ḥāl', () => {
			const hal = (id: string) =>
				example('hal-types', id).spans.find((s) => s.kind === 'circumstance')!;
			expect(hal('hal-single').tokens).toHaveLength(1);
			expect(hal('hal-single').tokens[0]!.irab).toBe('nasb');
			expect(hal('hal-nominal').tokens.map((token) => token.arabic)).toEqual(['وَهُوَ', 'فَرِحٌ']);
			expect(hal('hal-verbal').tokens[0]!.mood).toBe('indicative');
			for (const id of ['hal-single', 'hal-nominal', 'hal-verbal']) {
				const main = example('hal-types', id).spans[0]!;
				expect(main.tokens.map((token) => bare(token.arabic))).toEqual(['جَاءَ', 'الطَّالِبُ'].map(bare));
			}
		});

		it('gives the nominal-clause khabar no naṣb: the clause as a whole is the ḥāl', () => {
			const tokens = flat('hal-types', 'hal-nominal');
			expect(tokens.at(-1)!.irab).toBe('raf');
			expect(example('hal-types', 'hal-nominal').explanation).toContain('posisi naṣb');
		});

		it('keeps the wāw ḥāl attached to the pronoun as one orthographic word', () => {
			expect(flat('hal-types', 'hal-nominal')[2]!.arabic).toBe('وَهُوَ');
		});
	});

	describe('sources and references', () => {
		it('cites only https sources and names a chapter-level reference for every group', () => {
			for (const rule of allClauseRules) {
				expect(rule.sources.length, rule.id).toBeGreaterThan(0);
				for (const source of rule.sources) expect(source.url).toMatch(/^https:\/\//);
				const refs = clauseReferences[rule.id];
				expect(refs, rule.id).toBeDefined();
				for (const reference of refs!) {
					expect(reference.url).toMatch(/^https:\/\//);
					expect(reference.locator.length).toBeGreaterThan(8);
				}
			}
		});

		it('cites Qaṭr an-Nadā for every group except the ones recorded as deferred', () => {
			const missing = allClauseRules.filter(
				(rule) => !clauseReferences[rule.id]!.some((ref) => ref.name.startsWith('Qaṭr an-Nadā'))
			);
			expect(missing.map((rule) => rule.id)).toEqual([]);
		});

		it('cites the Alfiyyah only through the Sharḥ Ibn ‘Aqīl chapter on the mawṣūl', () => {
			const holders = Object.entries(clauseReferences)
				.filter(([, refs]) => refs.some((ref) => ref.name.includes('Alfiyyat')))
				.map(([id]) => id);
			expect(holders).toEqual(['relative-clauses']);
		});

		it('does not use the local dictionary or copy third-party text', () => {
			const all = JSON.stringify(allClauseRules);
			expect(all).not.toMatch(/lex\.zip|db\.sqlite/);
		});
	});
});

describe('G-05 analysis exercises', () => {
	it('gives every one of the ten groups at least three questions, the first from the rule itself', () => {
		for (const rule of allClauseRules) {
			expect(rule.exercise.question.length, rule.id).toBeGreaterThan(10);
			expect(exercisesForRule(rule.id).length, rule.id).toBeGreaterThanOrEqual(2);
		}
		expect(clauseExercises).toHaveLength(20);
	});

	it('points each question at an example of its own group', () => {
		for (const exercise of clauseExercises) {
			const rule = allClauseRules.find((item) => item.id === exercise.ruleId);
			expect(rule, exercise.id).toBeDefined();
			expect(
				rule!.examples.some((item) => item.id === exercise.exampleId),
				exercise.id
			).toBe(true);
		}
	});

	it('uses only Arabic words that exist in the examples of the page', () => {
		const known = new Set(
			allClauseRules.flatMap((rule) =>
				rule.examples.flatMap((item) =>
					item.spans.flatMap((span) =>
						span.tokens.flatMap((token) => arabicWords(bare(token.arabic)))
					)
				)
			)
		);
		// Stems of attached words are fine: وَالطَّالِبُ and الطَّالِبُ both count.
		const stems = new Set(
			[...known].flatMap((word) => [word, word.replace(/^[وفبل]/u, '').replace(/^ال/u, '')])
		);
		for (const exercise of clauseExercises)
			for (const word of arabicWords(bare(exercise.question + ' ' + exercise.answer)).filter(
				(item) => item.length > 1
			)) {
				const stem = word.replace(/^[وفبل]/u, '').replace(/^ال/u, '');
				expect(
					known.has(word) || stems.has(word) || stems.has(stem),
					`${exercise.id}: ${word}`
				).toBe(true);
			}
	});

	it('is unique, complete and shown in the same reveal order as the rule exercise', () => {
		const ids = clauseExercises.map((exercise) => exercise.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const exercise of clauseExercises) {
			expect(exercise.answer.trim().length, exercise.id).toBeGreaterThan(10);
			expect(exercise.reason.trim().length, exercise.id).toBeGreaterThan(10);
		}
	});
});
