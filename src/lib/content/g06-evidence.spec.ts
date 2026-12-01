import { describe, expect, it } from 'vitest';
import { competencyUnderstanding, isLearningAttempt } from '#lib/domain/roadmap/evidence.js';
import { evidenceItems, g06ReadingEvidence, lessonsFor } from './lessons/index.js';
import { readingQuestions } from './grammar-pathway.js';

describe('D-06 G-06 reading evidence', () => {
	const g06Items = evidenceItems.filter((item) => item.id.startsWith('g06-reading-'));

	it('covers every reading question with a self-assessment tied to a published lesson', () => {
		expect(g06Items.map((item) => item.id).sort()).toEqual(
			readingQuestions.map((question) => 'g06-reading-' + question.id).sort()
		);
		const lessons = [...lessonsFor('belajar'), ...lessonsFor('iqra')];
		for (const item of g06Items) {
			expect(item.kind).toBe('self-assessment');
			expect(item.skill).toBe('structure');
			const lesson = lessons.find((candidate) => candidate.id === item.lessonId);
			expect(lesson, item.id).toBeDefined();
			for (const id of item.competencyIds) expect(lesson!.competencies).toContain(id);
		}
		expect(new Set(evidenceItems.map((item) => item.id)).size).toBe(evidenceItems.length);
	});

	it('uses the lesson revision, so the attempt has the RM-05 shape', () => {
		for (const entry of g06ReadingEvidence) {
			const item = g06Items.find((candidate) => candidate.id === entry.itemId)!;
			const attempt = {
				id: 'fixture-g06-' + entry.questionId,
				itemId: entry.itemId,
				lessonId: entry.lessonId,
				contentRevision: entry.contentRevision,
				competencyIds: [...entry.competencyIds],
				skill: entry.skill,
				outcome: 'correct' as const,
				assisted: false,
				selfAssessed: true,
				seenWhileAuthoring: false,
				at: 100
			};
			expect(isLearningAttempt(attempt)).toBe(true);
			// RM-05: a self-assessed answer reaches "Paham pada contoh" (2) and never transfer (3).
			for (const competencyId of item.competencyIds)
				expect(competencyUnderstanding(competencyId, [attempt], evidenceItems).level).toBe(2);
		}
	});
});
