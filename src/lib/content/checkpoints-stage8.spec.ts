import { describe, expect, it } from 'vitest';
import { stage8CheckpointGroups } from './checkpoints-stage8.js';
import { collectCheckpointEvidenceItems } from './checkpoints.js';
import { evidenceItems, lessonsFor } from './lessons/index.js';

describe('RM-06 checkpoint Tahap 8', () => {
	it('provides 20 original questions per competency, with stable stage 8 IDs', () => {
		expect(stage8CheckpointGroups.map((group) => group.questions.length)).toEqual([20, 20, 20]);
		expect(stage8CheckpointGroups.map((group) => group.competencyId)).toEqual([
			'CB-29',
			'CB-30',
			'CB-31'
		]);
		const questions = stage8CheckpointGroups.flatMap((group) => group.questions);
		expect(questions).toHaveLength(60);
		expect(new Set(questions.map((question) => question.id)).size).toBe(60);
		expect(new Set(questions.map((question) => question.arabic.normalize('NFC'))).size).toBe(60);
		for (const question of questions) {
			expect(question.id.startsWith('rm06-stage8-')).toBe(true);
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
		const items = collectCheckpointEvidenceItems(stage8CheckpointGroups);
		expect(items).toHaveLength(60);
		const owners = ['lesson-s8-01', 'lesson-s8-02', 'lesson-s8-03'];
		for (const [index, group] of stage8CheckpointGroups.entries()) {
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
