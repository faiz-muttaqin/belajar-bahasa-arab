import { describe, expect, it } from 'vitest';
import {
	competencyUnderstanding,
	isEligibleAttempt,
	isLearningAttempt,
	type LearningAttempt
} from '#lib/domain/roadmap/evidence.js';
import { competencies } from './competencies.js';
import { g02Rules } from './g02-rules.js';
import {
	kaidahCompetencies,
	kaidahIds,
	kaidahRecallItemId,
	wazanCompetencies
} from './kaidah-competencies.js';
import { compositionItemIds, orderTasks, paragraphTasks, poolOrder } from './kaidah-composition.js';
import {
	composeOrderItems,
	composeParagraphItems,
	kaidahEntries,
	kaidahSearchRecords,
	kaidahViews,
	validateComposition,
	validateKaidahRegistry
} from './kaidah-registry.js';
import {
	evidenceItems,
	kaidahComposePractice,
	kaidahRecallPractice,
	lessonsFor
} from './lessons/index.js';
import { allClauseRules } from './clause-rules-edge.js';
import { allSentenceRules } from './sentence-rules-extended.js';
import { grammarRules } from './grammar-rules.js';
import { phraseRules } from './phrase-rules.js';

const lessons = [...lessonsFor('belajar'), ...lessonsFor('iqra')];
const competencyIds = new Set(competencies.map((item) => item.id));

describe('G-06 kaidah registry', () => {
	it('lists every published rule of G-01 to G-05 exactly once', () => {
		expect(validateKaidahRegistry()).toEqual([]);
		const expected =
			grammarRules.length +
			g02Rules.length +
			phraseRules.length +
			allSentenceRules.length +
			allClauseRules.length;
		expect(kaidahEntries).toHaveLength(expected);
		expect(new Set(kaidahEntries.map((entry) => entry.id)).size).toBe(expected);
		expect(kaidahIds.toSorted()).toEqual(kaidahEntries.map((entry) => entry.id).toSorted());
	});

	it('maps only to competencies that exist in the learning map (no second graph)', () => {
		for (const [id, ids] of Object.entries(kaidahCompetencies)) {
			expect(ids.length, id).toBeGreaterThan(0);
			expect(new Set(ids).size, id).toBe(ids.length);
			for (const competency of ids)
				expect(competencyIds.has(competency), `${id} ${competency}`).toBe(true);
		}
		for (const id of wazanCompetencies) expect(competencyIds.has(id)).toBe(true);
	});

	it('keeps every G-02 prerequisite competency in its row', () => {
		for (const rule of g02Rules)
			for (const id of rule.prerequisites.competencies)
				expect(kaidahCompetencies[rule.id], rule.id).toContain(id);
	});

	it('gives every kaidah a published lesson and a link target on a real page', () => {
		for (const view of kaidahViews(lessons, kaidahRecallPractice)) {
			expect(view.lessons.length, view.id).toBeGreaterThan(0);
			expect(view.lessons.length).toBeLessThanOrEqual(4);
			for (const lesson of view.lessons)
				expect(lesson.path).toMatch(/^(belajar|iqra)\/[a-z0-9-]+\/$/);
			expect(view.page).toMatch(/^kaidah\//);
			expect(view.statement.length, view.id).toBeGreaterThan(20);
		}
	});

	it('links wazan only for kaidah about verb forms', () => {
		const wazan = kaidahEntries.filter((entry) => entry.wazan).map((entry) => entry.id);
		expect(wazan).toContain('g02.akar-dan-wazan');
		expect(wazan).toContain('g02.masdar-form-ii-iv');
		expect(wazan).not.toContain('g04.verbal');
		expect(wazan).not.toContain('g03.marifah-nakirah');
		expect(wazan).not.toContain('g05.reasons');
	});

	it('matches vocabulary by spelling without confusing different words', () => {
		const words = (id: string) =>
			kaidahEntries
				.find((entry) => entry.id === id)!
				.words.map((word) => word.arabic.normalize('NFC'));
		// عِلْمٌ (knowledge) must not match عَلِمَ (he knew), nor إِنْ (if) match إِنَّ (indeed).
		expect(words('g03.asma-khamsa')).not.toContain('عَلِمَ'.normalize('NFC'));
		expect(words('g05.conditions')).not.toContain('إِنَّ'.normalize('NFC'));
		// Particles take their sense from the sentence: ما as "tidak" and لا as "jangan" are not
		// shown with the dictionary sense "apa" or "tidak".
		expect(words('g04.negation-nominal')).not.toContain('مَا'.normalize('NFC'));
		expect(words('g05.istitsna-edge')).not.toContain('مَا'.normalize('NFC'));
		expect(words('g04.ism-istifham')).toContain('مَا'.normalize('NFC'));
		expect(words('g04.la-jins')).not.toContain('لَا'.normalize('NFC'));
		const nahy = kaidahEntries.find((entry) => entry.id === 'g04.la-nahiyah')!.words;
		expect(nahy.map((word) => word.id)).toContain('quran-la-nahy');
		// A case ending on a doubled letter still matches (الْكُرْسِيِّ with كُرْسِيٌّ).
		expect(
			words('g03.zharf-makan-zaman').some((word) => word.includes('كُرْسِي'.normalize('NFC')))
		).toBe(true);
		// A sun letter after الْ still matches (الطَّالِبُ with طَالِبٌ).
		expect(words('g04.verbal').some((word) => word.includes('طَالِب'.normalize('NFC')))).toBe(true);
		expect(words('g04.nawasikh')).toContain('إِنَّ'.normalize('NFC'));
		for (const entry of kaidahEntries) expect(entry.words.length).toBeLessThanOrEqual(6);
	});

	it('produces one compact search record per kaidah', () => {
		const records = kaidahSearchRecords();
		expect(records).toHaveLength(kaidahEntries.length);
		for (const record of records) {
			expect(`${record.page}#${record.anchor}`).toMatch(/^kaidah\/.*#[a-z0-9.-]+$/);
			expect(record.title.length).toBeGreaterThan(0);
		}
	});
});

describe('G-06 composition practice', () => {
	it('can be answered from data: one right order, one right paragraph choice', () => {
		expect(validateComposition()).toEqual([]);
		expect(composeOrderItems()).toHaveLength(orderTasks.length);
		expect(composeParagraphItems()).toHaveLength(paragraphTasks.length);
	});

	it('covers phrase, sentence and clause levels before the paragraph', () => {
		expect(new Set(orderTasks.map((task) => task.level))).toEqual(
			new Set(['frasa', 'kalimat', 'klausa'])
		);
		for (const level of ['frasa', 'kalimat', 'klausa'] as const)
			expect(orderTasks.filter((task) => task.level === level).length).toBeGreaterThanOrEqual(2);
	});

	it('uses only Arabic copied from the source examples', () => {
		for (const item of composeOrderItems()) {
			expect(item.answer.join(' ')).toMatch(/\p{Script=Arabic}/u);
			expect([...item.pool].sort()).toEqual([...item.answer].sort());
		}
	});

	it('puts the previous sentences of the published paragraph before each choice', () => {
		const contexts = composeParagraphItems().map((item) => item.context.length);
		expect(contexts).toEqual([1, 2, 3]);
	});

	it('shuffles deterministically and never returns the answer order', () => {
		for (let length = 2; length <= 6; length++)
			for (let seed = 0; seed < 8; seed++) {
				const order = poolOrder(length, seed);
				expect([...order].sort()).toEqual(Array.from({ length }, (_, index) => index));
				expect(order).not.toEqual(Array.from({ length }, (_, index) => index));
				expect(poolOrder(length, seed)).toEqual(order);
			}
	});
});

describe('G-06 evidence in the existing RM-05 model', () => {
	const ids = [...kaidahIds.map(kaidahRecallItemId), ...compositionItemIds.map((item) => item.id)];

	it('adds one recall item per kaidah and one item per composition task, all unique', () => {
		expect(kaidahRecallPractice).toHaveLength(kaidahIds.length);
		expect(kaidahComposePractice).toHaveLength(compositionItemIds.length);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(evidenceItems.map((item) => item.id)).size).toBe(evidenceItems.length);
		for (const id of ids)
			expect(
				evidenceItems.some((item) => item.id === id),
				id
			).toBe(true);
	});

	it('files each item under a published lesson that really carries its competencies', () => {
		for (const entry of [...kaidahRecallPractice, ...kaidahComposePractice]) {
			const lesson = lessons.find((item) => item.id === entry.lessonId);
			expect(lesson, entry.itemId).toBeDefined();
			expect(entry.contentRevision).toBe(lesson!.revision);
			expect(entry.competencyIds.length).toBeGreaterThan(0);
			for (const id of entry.competencyIds) expect(lesson!.competencies).toContain(id);
		}
	});

	it('uses the recall skill for recall and caps recall evidence at "Mengenal"', () => {
		const entry = kaidahRecallPractice[0]!;
		expect(entry.skill).toBe('recall');
		expect(entry.kind).toBe('self-assessment');
		const attempt: LearningAttempt = {
			id: 'fixture-recall',
			itemId: entry.itemId,
			lessonId: entry.lessonId,
			contentRevision: entry.contentRevision,
			competencyIds: [...entry.competencyIds],
			skill: entry.skill,
			outcome: 'correct',
			assisted: false,
			selfAssessed: true,
			seenWhileAuthoring: false,
			at: 100
		};
		expect(isLearningAttempt(attempt)).toBe(true);
		const item = evidenceItems.find((candidate) => candidate.id === entry.itemId);
		expect(isEligibleAttempt(attempt, item)).toBe(true);
		expect(competencyUnderstanding(entry.competencyIds[0]!, [attempt], evidenceItems).level).toBe(
			1
		);
	});

	it('lets a correct composition answer reach "Paham pada contoh" but not new-example level', () => {
		const entry = kaidahComposePractice[0]!;
		const attempt: LearningAttempt = {
			id: 'fixture-compose',
			itemId: entry.itemId,
			lessonId: entry.lessonId,
			contentRevision: entry.contentRevision,
			competencyIds: [...entry.competencyIds],
			skill: entry.skill,
			outcome: 'correct',
			assisted: false,
			selfAssessed: false,
			seenWhileAuthoring: false,
			at: 100
		};
		expect(isLearningAttempt(attempt)).toBe(true);
		const item = evidenceItems.find((candidate) => candidate.id === entry.itemId);
		expect(isEligibleAttempt(attempt, item)).toBe(true);
		expect(entry.kind).toBe('guided');
		expect(competencyUnderstanding(entry.competencyIds[0]!, [attempt], evidenceItems).level).toBe(
			2
		);
	});
});
