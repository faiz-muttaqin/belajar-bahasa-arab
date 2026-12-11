import type { Lesson } from './lessons/types.js';
import type { EvidenceItem } from '#lib/domain/roadmap/evidence.js';

/**
 * KB-06: one self-assessment evidence item per rubric criterion of a writing task. The item is
 * `self-assessment` with skill `structure`, so by the RM-05 rules it can reach "Paham pada
 * contoh" at most and never "Bisa pada contoh baru".
 *
 * Nothing the learner types is evidence. An attempt stores the criterion ID and whether the
 * learner judged it met; the written text is never read, stored or exported.
 */
export function collectWritingEvidenceItems(lessons: readonly Lesson[]): EvidenceItem[] {
	return lessons.flatMap((lesson) =>
		(lesson.writing ?? []).flatMap((task) =>
			task.criteria.map((criterion): EvidenceItem => ({
				id: criterion.id,
				lessonId: lesson.id,
				competencyIds: [...lesson.competencies],
				skill: 'structure',
				kind: 'self-assessment'
			}))
		)
	);
}
