import { angkaWaktuLesson } from './angka-waktu.js';
import { beginnerLessons } from './beginner.js';
import { numberLesson } from './document-reading.js';
import { foundationLessons } from './foundation.js';
import { sentenceReadingLessons } from './sentence-reading.js';
import { intermediateLessons } from './intermediate.js';
import { kataTanyaLesson } from './kata-tanya.js';
import { menulisLesson } from './menulis.js';
import { irabLessons } from './irab-lessons.js';
import { modusFiilLessons } from './modus-fiil.js';
import { berkenalanLesson, kegiatanLesson } from './percakapan.js';
import { sharafLessons } from './sharaf-tahap8.js';
import { validateLessons, type LessonSummary, type LessonTrack } from './types.js';
import { wordClassesLesson } from './word-classes.js';
import type { ProgressLesson } from '#lib/progress/lessons.js';
import { competencies } from '../competencies.js';
import { collectEvidenceItems } from '../evidence.js';
import { collectWritingEvidenceItems } from '../writing-evidence.js';
import { collectG06EvidenceItems, g06ReadingPractice } from '../g06-evidence.js';
import {
	collectKaidahEvidenceItems,
	kaidahComposeEvidence,
	kaidahRecallEvidence
} from '../kaidah-evidence.js';
import { stage3CheckpointGroups, collectCheckpointEvidenceItems } from '../checkpoints.js';
import { stage2CheckpointGroups } from '../checkpoints-stage2.js';
import { stage1CheckpointGroups } from '../checkpoints-stage1.js';
import { stage4CheckpointGroups } from '../checkpoints-stage4.js';
import { stage5CheckpointGroups } from '../checkpoints-stage5.js';
import { stage6CheckpointGroups } from '../checkpoints-stage6.js';
import { stage7CheckpointGroups } from '../checkpoints-stage7.js';
import { stage9CheckpointGroups } from '../checkpoints-stage9.js';
import { stage8CheckpointGroups } from '../checkpoints-stage8.js';
import { roadmap, roadmapReferencePaths } from '../roadmap.js';
import { validateRoadmap } from '#lib/domain/roadmap/validate.js';

const lessons = [
	...foundationLessons,
	...beginnerLessons.flatMap((lesson) =>
		lesson.id === 'lesson-u3-01'
			? [lesson, wordClassesLesson, kataTanyaLesson]
			: lesson.id === 'lesson-u8-01'
				? [lesson, angkaWaktuLesson, berkenalanLesson]
				: [lesson]
	),
	...sentenceReadingLessons,
	numberLesson,
	...intermediateLessons.flatMap((lesson) =>
		lesson.id === 'lesson-u11-06' ? [lesson, menulisLesson] : [lesson]
	),
	// KB-06: read right after the second Tahap 7 lesson, wherever the array grows.
	...modusFiilLessons.flatMap((lesson) =>
		lesson.id === 'lesson-m7-02' ? [lesson, kegiatanLesson] : [lesson]
	),
	...sharafLessons,
	...irabLessons
];
validateLessons(lessons);
validateRoadmap(roadmap, competencies, lessons, roadmapReferencePaths);
const publishedCheckpointGroups = [
	...stage1CheckpointGroups,
	...stage2CheckpointGroups,
	...stage3CheckpointGroups,
	...stage4CheckpointGroups,
	...stage5CheckpointGroups,
	...stage6CheckpointGroups,
	...stage7CheckpointGroups,
	...stage8CheckpointGroups,
	...stage9CheckpointGroups
];
for (const group of publishedCheckpointGroups) {
	const lesson = lessons.find((item) => item.id === group.lessonId);
	if (
		!lesson ||
		lesson.revision !== group.contentRevision ||
		!lesson.competencies.includes(group.competencyId)
	)
		throw new Error(`Invalid checkpoint lesson or competency: ${group.id}`);
}
export const evidenceItems = [
	...collectEvidenceItems(lessons),
	...collectCheckpointEvidenceItems(publishedCheckpointGroups),
	...collectG06EvidenceItems(lessons),
	...collectKaidahEvidenceItems(lessons),
	...collectWritingEvidenceItems(lessons)
];
if (new Set(evidenceItems.map((item) => item.id)).size !== evidenceItems.length)
	throw new Error('Duplicate evidence item across lessons and checkpoints');

/** G-06 reading self-assessments: the item, its published lesson and that lesson's revision. */
export const g06ReadingEvidence = g06ReadingPractice(lessons);

/** G-06: recall and composition answers, filed under the published lesson that carries them. */
export const kaidahRecallPractice = kaidahRecallEvidence(lessons);
export const kaidahComposePractice = kaidahComposeEvidence(lessons);

export function lessonsFor(track: LessonTrack) {
	return lessons.filter((lesson) => lesson.track === track);
}

export function lessonSummaries(track: LessonTrack): LessonSummary[] {
	return lessonsFor(track).map(({ id, slug, title, goal, minutes, level }) => ({
		id,
		slug,
		title,
		goal,
		minutes,
		level
	}));
}

export function firstMainLesson() {
	const lesson = lessons.find((lesson) => lesson.track === 'belajar');
	if (!lesson) throw new Error('Jalur utama membutuhkan satu pelajaran pembuka.');
	return { slug: lesson.slug, title: lesson.title };
}

export function lessonProgressData() {
	const progressLessons: ProgressLesson[] = lessons.map(({ id, revision, slug, title, track }) => ({
		id,
		revision,
		slug,
		title,
		track
	}));
	return { progressLessons, startSlug: firstMainLesson().slug };
}
