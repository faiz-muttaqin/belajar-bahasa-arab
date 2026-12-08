import { describe, expect, it } from 'vitest';
import { paradigmClauseFrames } from '#lib/content/clause-frames-paradigm.js';
import { paradigmSentenceFrames } from '#lib/content/sentence-frames-paradigm.js';
import { sentenceGaps } from '#lib/content/sentence-frames.js';
import { paradigmCell } from '#lib/content/frame-authoring.js';
import type { SentenceExample } from '#lib/content/sentence-rules.js';
import type { ClauseExample } from '#lib/content/clause-rules.js';
import {
	assessFrame,
	frameRegistry,
	searchFrameChoices,
	validateFrameRegistry
} from './sentence-clause-frames.js';
import { evaluateCaseMarker, evaluateConditionRelation } from './sentence-clause-constraints.js';
import { paradigmVerbs, personKeys, tenseKeys } from './verb-paradigms.js';
import type { SentenceFrame } from '#lib/content/sentence-frames.js';
import type { ClauseFrame } from '#lib/content/clause-frames.js';

const sentence = (id: string) => paradigmSentenceFrames.find((frame) => frame.id === id)!;
const clause = (id: string) => paradigmClauseFrames.find((frame) => frame.id === id)!;
const codes = (kind: 'sentence' | 'clause', frame: SentenceFrame | ClauseFrame) =>
	assessFrame(kind, frame).reasons.map((reason) => reason.code);

/** A copy of a valid sentence frame with one token's spelling changed. */
function respell(frame: SentenceFrame, index: number, arabic: string): SentenceFrame {
	const example = frame.example as SentenceExample;
	return {
		...frame,
		example: {
			...example,
			tokens: example.tokens.map((token, i) => (i === index ? { ...token, arabic } : token))
		}
	};
}

function reslot(frame: SentenceFrame, index: number, patch: object): SentenceFrame {
	return {
		...frame,
		slots: frame.slots.map((meta, i) =>
			i === index ? ({ ...meta, ...patch } as typeof meta) : meta
		)
	};
}

describe('paradigm-backed G-04 and G-05 frames', () => {
	it('pass every validator and are draft with a Wiktionary source', () => {
		expect(validateFrameRegistry('sentence')).toEqual([]);
		expect(validateFrameRegistry('clause')).toEqual([]);
		expect(paradigmSentenceFrames.length).toBeGreaterThanOrEqual(20);
		expect(paradigmClauseFrames).toHaveLength(3);
		for (const [kind, frames] of [
			['sentence', paradigmSentenceFrames],
			['clause', paradigmClauseFrames]
		] as const) {
			for (const frame of frames) {
				const choice = assessFrame(kind, frame);
				expect(choice.allowed, frame.id).toBe(true);
				expect(
					choice.sourceUrls.some((url) => url.startsWith('https://en.wiktionary.org/wiki/'))
				).toBe(true);
				expect(frame.slots.some((meta) => meta.basis === 'paradigm-form')).toBe(true);
				expect(choice.provenance).toBeTruthy();
			}
		}
		expect(frameRegistry('sentence')).toEqual(expect.arrayContaining([...paradigmSentenceFrames]));
	});

	it('copies every verb token from the table cell, spelling and features', () => {
		for (const frame of paradigmSentenceFrames) {
			const example = frame.example as SentenceExample;
			example.tokens.forEach((token, index) => {
				const meta = frame.slots[index]!;
				if (meta.basis !== 'paradigm-form') return;
				const cell = paradigmCell(
					meta.lexemeId,
					meta.paradigm!.voice,
					meta.paradigm!.tense,
					meta.paradigm!.person
				);
				expect(token.arabic, frame.id).toBe(cell.arabic);
				expect(token.mood, frame.id).toBe(cell.mood);
				expect(token.marker, frame.id).toBe(cell.marker);
			});
		}
	});

	it('covers person, gender, number, mu‘tal verbs, negation, passive and transitivity', () => {
		const persons = new Set(
			paradigmSentenceFrames.flatMap((frame) =>
				frame.slots.flatMap((meta) => (meta.paradigm ? [meta.paradigm.person] : []))
			)
		);
		for (const person of ['3ms', '3mp', '3fd', '1s', '2fs', '2mp', '1p'])
			expect(persons).toContain(person);
		const verbs = new Set(
			paradigmSentenceFrames.flatMap((frame) => frame.slots.map((m) => m.lexemeId))
		);
		for (const verb of ['wikt-baa', 'wikt-bana', 'wikt-wajada', 'wikt-jalasa'])
			expect(verbs).toContain(verb);
		expect(paradigmSentenceFrames.filter((frame) => frame.template === 'negation')).toHaveLength(3);
		expect(paradigmSentenceFrames.filter((frame) => frame.template === 'passive')).toHaveLength(4);
		const intransitive = sentence('pd-we-sit');
		expect(intransitive.slots).toHaveLength(1);
	});

	it('fills the gaps for the passive of mu‘tal verbs and for the imperfect passive', () => {
		expect(sentenceGaps.map((gap) => gap.id)).toEqual(['gap-dual-subject']);
		const rows = searchFrameChoices('sentence', 'passive-writing', 'passive-writing', 0, '');
		expect(rows.map((row) => row.id)).toEqual(
			expect.arrayContaining([
				'pd-passive-sell',
				'pd-passive-build',
				'pd-passive-find',
				'pd-passive-write-present'
			])
		);
		expect(rows.some((row) => row.id === 'gap-passive-mutal')).toBe(false);
	});

	it('refuses a spelling or a feature that differs from the recorded cell', () => {
		expect(codes('sentence', respell(sentence('pd-sell'), 0, 'بَيَعَ'))).toContain('paradigm-cell');
		expect(
			codes(
				'sentence',
				reslot(sentence('pd-i-sell'), 0, {
					paradigm: { voice: 'active', tense: 'past', person: '1p' }
				})
			)
		).toContain('paradigm-cell');
		expect(codes('sentence', reslot(sentence('pd-sell'), 0, { paradigm: undefined }))).toContain(
			'paradigm-cell'
		);
	});

	it('refuses an object or a doer that fails the meaning check, with the reason', () => {
		const letter = reslot(respell(sentence('pd-sell'), 2, 'الرِّسَالَةَ'), 2, {
			lexemeId: 'msa-risalah',
			features: { gender: 'feminine', number: 'singular', definiteness: 'definite' }
		});
		expect(codes('sentence', letter)).toEqual(expect.arrayContaining(['semantic-meaning']));
		const reasons = assessFrame('sentence', letter)
			.reasons.map((r) => r.message)
			.join(' ');
		expect(reasons).toContain('dapat dijual');
		const thing = reslot(respell(sentence('pd-sell'), 1, 'الْكِتَابُ'), 1, { lexemeId: 'msa-kitab' });
		expect(
			assessFrame('sentence', thing)
				.reasons.map((r) => r.message)
				.join(' ')
		).toContain('harus orang');
	});

	it('refuses a passive whose nā’ib does not come from the paired active sentence', () => {
		const wrongPair = { ...sentence('pd-passive-sell'), pairedActiveId: 'pd-active-build' };
		expect(codes('sentence', wrongPair)).toContain('passive-pair');
	});

	it('checks the mood and the doer across the two clauses of a condition', () => {
		const frame = clause('pd-if-build-sell');
		const slots = frame.slots.map((meta) => ({
			id: meta.lexemeId,
			text: '',
			wordClass: meta.wordClass,
			features: meta.features,
			evidence: {
				kind: 'curated-example' as const,
				reviewStatus: 'draft' as const,
				sourceUrls: [],
				note: ''
			}
		}));
		const condition = {
			...slots[1]!,
			features: { ...slots[1]!.features, mood: 'jussive' as const }
		};
		const result = { ...slots[2]!, features: { ...slots[2]!.features, mood: 'jussive' as const } };
		expect(evaluateConditionRelation(condition, result)).toEqual([]);
		const otherMood = { ...result, features: { ...result.features, mood: 'subjunctive' as const } };
		expect(evaluateConditionRelation(condition, otherMood).map((r) => r.code)).toEqual([
			'mood-mismatch'
		]);
		const otherDoer = {
			...result,
			features: { ...result.features, person: 3 as const, gender: 'feminine' as const }
		};
		expect(evaluateConditionRelation(condition, otherDoer).map((r) => r.code)).toEqual([
			'subject-continuity'
		]);
		// The same checks surface through the frame assessment.
		const broken: ClauseFrame = {
			...frame,
			slots: frame.slots.map((meta, i) =>
				i === 2
					? {
							...meta,
							features: { ...meta.features, person: 3 as const, gender: 'feminine' as const }
						}
					: meta
			)
		};
		expect(codes('clause', broken)).toEqual(expect.arrayContaining(['subject-continuity']));
		expect((broken.example as ClauseExample).id).toBe('pd-if-build-sell');
	});

	it('accepts the endings of every recorded cell for its mood and refuses a wrong sign', () => {
		for (const verb of paradigmVerbs) {
			for (const tense of tenseKeys) {
				if (tense === 'past' || tense === 'imperative') continue;
				for (const person of personKeys) {
					const cell = paradigmCell(verb.id, 'active', tense, person);
					const slot = {
						id: verb.id,
						text: cell.arabic,
						wordClass: 'verb' as const,
						features: { ...cell.meta.features, mood: cell.mood },
						evidence: {
							kind: 'curated-example' as const,
							reviewStatus: 'draft' as const,
							sourceUrls: [],
							note: ''
						},
						marker: cell.marker
					};
					expect(evaluateCaseMarker(slot), verb.id + tense + person).toEqual([]);
				}
			}
		}
		const wrong = {
			id: 'x',
			text: 'يَبْنِ',
			wordClass: 'verb' as const,
			features: { mood: 'indicative' as const },
			evidence: {
				kind: 'curated-example' as const,
				reviewStatus: 'draft' as const,
				sourceUrls: [],
				note: ''
			},
			marker: 'ḥadhf ḥarf ‘illat'
		};
		expect(evaluateCaseMarker(wrong)).toHaveLength(1);
	});

	it('throws for a cell that does not exist instead of writing one', () => {
		expect(() => paradigmCell('wikt-jalasa', 'passive', 'past', '3ms')).toThrow();
		expect(() => paradigmCell('fiil-kataba', 'active', 'imperative', '3ms')).toThrow();
	});
});
