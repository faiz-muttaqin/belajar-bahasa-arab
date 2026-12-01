import type { Lesson } from './lessons/types.js';
import type { EvidenceItem, EvidenceSkill } from '#lib/domain/roadmap/evidence.js';
import { kaidahCompetencies, kaidahIds, kaidahRecallItemId } from './kaidah-competencies.js';
import { compositionItemIds } from './kaidah-composition.js';

/**
 * G-06: recall and composition answers use the existing evidence model (RM-05) and the
 * existing `attempts` store. There is no second progress model and no new database store, so
 * the JSON backup already exports and imports them.
 *
 * - Recall ("hafalan") is a self-assessment with skill `recall`: by the RM-05 rules it can reach
 *   "Mengenal" at most.
 * - Composition is checked by the page against the source example (skill `structure`, kind
 *   `guided`, because the answer is visible in the rule section). It can reach "Paham pada contoh".
 *
 * ASSUMPTION (authoring decision): the lesson that carries an item is the published lesson that
 * carries the most of the kaidah's competencies, earliest first. A kaidah has no lesson of its
 * own; this only decides which lesson an attempt is filed under.
 */
export type KaidahEvidence = {
	itemId: string;
	kaidahId: string;
	lessonId: string;
	contentRevision: number;
	competencyIds: readonly string[];
	skill: EvidenceSkill;
	kind: EvidenceItem['kind'];
};

/** Lessons that carry at least one of the competencies, most matches first, then lesson order. */
export function lessonsForCompetencies(
	lessons: readonly Lesson[],
	competencyIds: readonly string[]
): Lesson[] {
	return lessons
		.map((lesson, order) => ({
			lesson,
			order,
			matches: competencyIds.filter((id) => lesson.competencies.includes(id)).length
		}))
		.filter((entry) => entry.matches > 0)
		.sort((a, b) => b.matches - a.matches || a.order - b.order)
		.map((entry) => entry.lesson);
}

function plan(
	itemId: string,
	kaidahId: string,
	lessons: readonly Lesson[],
	skill: EvidenceSkill,
	kind: EvidenceItem['kind']
): KaidahEvidence {
	const wanted = kaidahCompetencies[kaidahId];
	const lesson = wanted && lessonsForCompetencies(lessons, wanted)[0];
	if (!wanted || !lesson) throw new Error(`No published lesson carries kaidah ${kaidahId}`);
	return {
		itemId,
		kaidahId,
		lessonId: lesson.id,
		contentRevision: lesson.revision,
		competencyIds: wanted.filter((id) => lesson.competencies.includes(id)),
		skill,
		kind
	};
}

export function kaidahRecallEvidence(lessons: readonly Lesson[]): KaidahEvidence[] {
	return kaidahIds.map((id) =>
		plan(kaidahRecallItemId(id), id, lessons, 'recall', 'self-assessment')
	);
}

export function kaidahComposeEvidence(lessons: readonly Lesson[]): KaidahEvidence[] {
	return compositionItemIds.map(({ id, kaidahId }) =>
		plan(id, kaidahId, lessons, 'structure', 'guided')
	);
}

export function collectKaidahEvidenceItems(lessons: readonly Lesson[]): EvidenceItem[] {
	return [...kaidahRecallEvidence(lessons), ...kaidahComposeEvidence(lessons)].map((entry) => ({
		id: entry.itemId,
		lessonId: entry.lessonId,
		competencyIds: [...entry.competencyIds],
		skill: entry.skill,
		kind: entry.kind
	}));
}
