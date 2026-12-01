import type { Lesson } from './lessons/types.js';
import { readingQuestions } from './grammar-pathway.js';
import type { EvidenceItem, EvidenceSkill } from '#lib/domain/roadmap/evidence.js';

/**
 * D-06: the three G-06 reading questions become self-assessments in the existing evidence
 * model (RM-05). Nothing here is a new progress model: each answer is a normal
 * `LearningAttempt` in the `attempts` store.
 *
 * ASSUMPTION (authoring decision, not a teacher-reviewed mapping): each question is tied to the
 * published lesson and competency that already teach the same skill. The questions are open
 * answers shown with their discussion, so they are `self-assessment` items; by the RM-05 rules
 * they can reach "Paham pada contoh" at most, never "Bisa pada contoh baru".
 */
type G06Reading = {
	questionId: (typeof readingQuestions)[number]['id'];
	itemId: string;
	lessonId: string;
	competencyIds: readonly string[];
	skill: EvidenceSkill;
};

export const g06Reading: readonly G06Reading[] = [
	{
		questionId: 'action-order',
		itemId: 'g06-reading-action-order',
		lessonId: 'lesson-u10-01',
		competencyIds: ['CB-22'],
		skill: 'structure'
	},
	{
		questionId: 'hidden-agent',
		itemId: 'g06-reading-hidden-agent',
		lessonId: 'lesson-u9-04',
		competencyIds: ['CB-14'],
		skill: 'structure'
	},
	{
		questionId: 'object-case',
		itemId: 'g06-reading-object-case',
		lessonId: 'lesson-u9-04',
		competencyIds: ['CB-14'],
		skill: 'structure'
	}
];

/** Every item must point at a published lesson that really carries its competencies. */
export function collectG06EvidenceItems(lessons: readonly Lesson[]): EvidenceItem[] {
	return g06Reading.map((entry) => {
		const lesson = lessons.find((item) => item.id === entry.lessonId);
		if (
			!lesson ||
			!entry.competencyIds.every((id) => lesson.competencies.includes(id)) ||
			!readingQuestions.some((question) => question.id === entry.questionId)
		)
			throw new Error(`Invalid G-06 evidence mapping: ${entry.itemId}`);
		return {
			id: entry.itemId,
			lessonId: lesson.id,
			competencyIds: [...entry.competencyIds],
			skill: entry.skill,
			kind: 'self-assessment'
		};
	});
}

/** What the practice page needs to record an answer; revision comes from the published lesson. */
export function g06ReadingPractice(lessons: readonly Lesson[]) {
	return g06Reading.map((entry) => ({
		...entry,
		contentRevision: lessons.find((item) => item.id === entry.lessonId)!.revision
	}));
}
