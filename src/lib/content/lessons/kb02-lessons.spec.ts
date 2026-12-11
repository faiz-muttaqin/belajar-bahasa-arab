import { describe, expect, it } from 'vitest';
import { competencies } from '../competencies.js';
import { evidenceItems, lessonsFor } from './index.js';
import { roadmap } from '../roadmap.js';
import { angkaWaktuLesson, angkaWaktuMeaningQuestions } from './angka-waktu.js';
import { kataTanyaLesson, kataTanyaMeaningQuestions } from './kata-tanya.js';

const kb02 = [
	{ lesson: kataTanyaLesson, questions: kataTanyaMeaningQuestions, step: 'step-l1-tanya' },
	{ lesson: angkaWaktuLesson, questions: angkaWaktuMeaningQuestions, step: 'step-l3-angka' }
] as const;

/** Arabic words are runs of letters; harakat sit between U+064B and U+0652. */
function undiacritisedWords(text: string) {
	const diacritic = /[ً-ْٰ]/u;
	return (text.match(/[ء-ي]+[ً-ْٰ]*(?:[ء-ي][ً-ْٰ]*)*/gu) ?? []).filter((word) => !diacritic.test(word));
}

describe('KB-02 lessons L1 and L3', () => {
	it('are published draft lessons in the main track with an exact route and one competency each', () => {
		const published = lessonsFor('belajar');
		for (const { lesson } of kb02) {
			expect(published.map((item) => item.id)).toContain(lesson.id);
			expect(lesson).toMatchObject({ track: 'belajar', reviewStatus: 'draft', register: 'msa' });
			expect(lesson.competencies).toHaveLength(1);
		}
		expect(kataTanyaLesson.competencies).toEqual(['CB-25']);
		expect(angkaWaktuLesson.competencies).toEqual(['CB-26']);
	});

	it('introduces two new competencies, each homed once and each with a draft goal', () => {
		for (const id of ['CB-25', 'CB-26']) {
			const node = competencies.find((item) => item.id === id);
			expect(node).toMatchObject({ reviewStatus: 'draft', track: 'B' });
			const homes = roadmap.stages.flatMap((stage) =>
				stage.steps.filter((step) => step.primaryCompetencyIds.includes(id))
			);
			expect(homes).toHaveLength(1);
		}
	});

	it('registers L1 after the word-class step in Tahap 2 and L3 after attached pronouns in Tahap 3', () => {
		const tahap2 = roadmap.stages[2]!.steps.map((step) => step.id);
		const tahap3 = roadmap.stages[3]!.steps.map((step) => step.id);
		expect(tahap2.slice(-2)).toEqual(['step-u3-02', 'step-l1-tanya']);
		expect(tahap3.slice(-3)).toEqual(['step-u8', 'step-l3-angka', 'step-k1-berkenalan']);
		for (const { lesson, step } of kb02) {
			const found = roadmap.stages.flatMap((stage) => stage.steps).find((item) => item.id === step);
			expect(found?.lessonIds).toEqual([lesson.id]);
			expect(found?.competencyIds).toEqual(lesson.competencies);
		}
	});

	it('is read in order: L1 follows the word-class lesson and L3 follows attached pronouns', () => {
		const order = lessonsFor('belajar').map((lesson) => lesson.id);
		expect(order.indexOf('lesson-l1-01')).toBe(order.indexOf('lesson-u3-02') + 1);
		expect(order.indexOf('lesson-l3-01')).toBe(order.indexOf('lesson-u8-01') + 1);
	});

	it('records a source for the lesson and for every meaning question', () => {
		for (const { lesson, questions } of kb02) {
			expect(lesson.references.length).toBeGreaterThanOrEqual(5);
			expect(new Set(lesson.references.map((item) => item.href)).size).toBe(
				lesson.references.length
			);
			for (const question of questions) {
				expect(question.sources.length).toBeGreaterThan(0);
				for (const source of question.sources) {
					expect(source.href.startsWith('https://')).toBe(true);
					// Everything is written by the project; nothing is copied from a source.
					expect(source.usageType).toBe('independent-original');
				}
			}
		}
	});

	it('has distinct, balanced meaning practice with new transfer items', () => {
		for (const { lesson, questions } of kb02) {
			expect(questions.length).toBeGreaterThanOrEqual(14);
			expect(new Set(questions.map((item) => item.id)).size).toBe(questions.length);
			expect(new Set(questions.map((item) => item.arabic.normalize('NFC'))).size).toBe(
				questions.length
			);
			expect(questions.filter((item) => item.kind === 'transfer').length).toBeGreaterThanOrEqual(8);
			for (const question of questions) {
				expect(question.id.startsWith(lesson.id.includes('l1') ? 'l1-' : 'l3-')).toBe(true);
				expect(new Set(question.choices).size).toBe(3);
			}
			// The right answer must not always sit in the same place.
			expect(new Set(questions.map((item) => item.correct)).size).toBe(3);
		}
	});

	it('feeds the evidence catalogue under stable IDs, including the self-checks', () => {
		for (const { lesson, questions } of kb02) {
			const items = evidenceItems.filter((item) => item.lessonId === lesson.id);
			expect(
				items.filter((item) => item.skill === 'meaning' && item.kind !== 'self-assessment')
			).toHaveLength(questions.length);
			// G-06 recall items (`kaidah-recall-`) may also be filed under a lesson; they are not
			// the lesson's own self-checks.
			expect(
				items.filter(
					(item) => item.kind === 'self-assessment' && !item.id.startsWith('kaidah-recall-')
				)
			).toHaveLength(lesson.selfChecks?.length ?? 0);
			for (const item of items) expect(item.competencyIds).toEqual(lesson.competencies);
		}
	});

	it('writes every Arabic word with harakat, in notes, patterns, answers and reasons too', () => {
		const strings: string[] = [];
		const walk = (value: unknown) => {
			if (typeof value === 'string') strings.push(value);
			else if (Array.isArray(value)) value.forEach(walk);
			else if (value && typeof value === 'object')
				Object.entries(value).forEach(([key, item]) => {
					// Source labels and URLs name pages; Arabic lemmas there are looked up, not taught.
					if (key !== 'href' && key !== 'label' && key !== 'sources' && key !== 'references')
						walk(item);
				});
		};
		for (const { lesson } of kb02) walk(lesson);
		expect(strings.some((text) => /[\u0600-\u06FF]/u.test(text))).toBe(true);
		for (const text of strings) expect(undiacritisedWords(text), text).toEqual([]);
	});

	it('does not make the longest or shortest choice the right one in most transfer questions', () => {
		for (const { questions } of kb02) {
			const transfer = questions.filter((item) => item.kind === 'transfer');
			const longest = transfer.filter((item) => {
				const others = item.choices.filter((_, index) => index !== item.correct);
				return others.every((choice) => item.choices[item.correct]!.length > choice.length);
			});
			expect(longest.length).toBeLessThan(transfer.length / 2);
			const shortest = transfer.filter((item) => {
				const others = item.choices.filter((_, index) => index !== item.correct);
				return others.every((choice) => item.choices[item.correct]!.length < choice.length);
			});
			expect(shortest.length).toBeLessThan(transfer.length / 2);
		}
	});

	it('teaches what it practises: kayfa, one o’clock, ordinals 1 to 10 in both genders, the feminine pair', () => {
		const l1 = kataTanyaLesson.examples.map((item) => item.arabic).join(' ');
		expect(l1).toContain('كَيْفَ');
		expect(l1).toContain('هَذِهِ');
		const l3 = angkaWaktuLesson.examples.map((item) => item.arabic).join(' ');
		expect(l3).toContain('السَّاعَةُ الْوَاحِدَةُ');
		for (const ordinal of ['الْعَاشِر', 'الْعَاشِرَة', 'الْأُولَى', 'التَّاسِع', 'التَّاسِعَة'])
			expect(l3).toContain(ordinal);
		expect(angkaWaktuLesson.related?.map((link) => link.path)).toContain(
			'kaidah/klausa/#tamyiz-numbers'
		);
	});

	it('keeps the lesson text free of marketing, certainty and CEFR claims', () => {
		for (const { lesson } of kb02) {
			const text = JSON.stringify(lesson);
			expect(text).not.toMatch(/CEFR|dijamin|pasti lancar|tanpa usaha/iu);
		}
	});
});
