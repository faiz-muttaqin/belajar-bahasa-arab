import type { CheckpointGroup } from './checkpoints.js';
import {
	jenisCheckpointQuestions,
	mazidCheckpointQuestions,
	mizanCheckpointQuestions
} from './lessons/sharaf-questions.js';

/**
 * RM-06 · Stage 8 (KB-07a, L6): 60 original transfer questions, twenty per competency. CB-29 covers
 * the balance فَعَلَ (root and wazan) and lāzim or muta‘addī; CB-30 the derived verb forms II to X
 * and their usual direction of meaning; CB-31 the kind of a word read from its pattern and meaning.
 * The questions are generated from the curated root families (branches of high confidence that
 * do not await an ustadz) and the recorded Wiktionary verb data; see sharaf-questions.spec.ts.
 * IDs carry the `rm06-stage8-` prefix and never change, so stored answers stay valid.
 */
export const stage8CheckpointGroups: readonly CheckpointGroup[] = [
	{
		id: 'mizan-akar-wazan',
		title: 'Akar, wazan, lāzim dan muta‘addī',
		competencyId: 'CB-29',
		lessonId: 'lesson-s8-01',
		contentRevision: 1,
		skill: 'structure',
		questions: mizanCheckpointQuestions
	},
	{
		id: 'bentuk-bertambah',
		title: 'Bentuk bertambah dan arah maknanya',
		competencyId: 'CB-30',
		lessonId: 'lesson-s8-02',
		contentRevision: 1,
		skill: 'structure',
		questions: mazidCheckpointQuestions
	},
	{
		id: 'pola-ke-jenis',
		title: 'Jenis kata dari pola',
		competencyId: 'CB-31',
		lessonId: 'lesson-s8-03',
		contentRevision: 1,
		skill: 'structure',
		questions: jenisCheckpointQuestions
	}
];
