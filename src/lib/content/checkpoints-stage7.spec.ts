import { describe, expect, it } from 'vitest';
import { stage7CheckpointGroups } from './checkpoints-stage7.js';
import { collectCheckpointEvidenceItems } from './checkpoints.js';
import { evidenceItems, lessonsFor } from './lessons/index.js';

describe('RM-06 checkpoint Tahap 7', () => {
	it('provides 20 original questions per competency, with stable stage 7 IDs', () => {
		expect(stage7CheckpointGroups.map((group) => group.questions.length)).toEqual([20, 20]);
		expect(stage7CheckpointGroups.map((group) => group.competencyId)).toEqual(['CB-27', 'CB-28']);
		const questions = stage7CheckpointGroups.flatMap((group) => group.questions);
		expect(questions).toHaveLength(40);
		expect(new Set(questions.map((question) => question.id)).size).toBe(40);
		expect(new Set(questions.map((question) => question.arabic.normalize('NFC'))).size).toBe(40);
		for (const question of questions) {
			expect(question.id.startsWith('rm06-stage7-')).toBe(true);
			expect(question.kind).toBe('transfer');
			expect(question.choices).toHaveLength(3);
			expect(new Set(question.choices).size).toBe(3);
			expect(question.choices[question.correct]).toBeTruthy();
			expect(question.reason.trim()).not.toBe('');
			expect(question.sources.length).toBeGreaterThanOrEqual(2);
			expect(question.sources.every((source) => source.href.startsWith('https://'))).toBe(true);
		}
	});

	it('files each group under the lesson that teaches its competency', () => {
		const lessons = lessonsFor('belajar');
		const items = collectCheckpointEvidenceItems(stage7CheckpointGroups);
		expect(items).toHaveLength(40);
		const owners = ['lesson-m7-01', 'lesson-m7-02'];
		for (const [index, group] of stage7CheckpointGroups.entries()) {
			expect(group.lessonId).toBe(owners[index]);
			const owner = lessons.find((lesson) => lesson.id === group.lessonId);
			expect(owner?.revision).toBe(group.contentRevision);
			expect(owner?.competencies).toContain(group.competencyId);
			expect(items.filter((item) => item.competencyIds.includes(group.competencyId))).toHaveLength(
				20
			);
		}
		for (const item of items) expect(evidenceItems).toContainEqual(item);
	});
});
