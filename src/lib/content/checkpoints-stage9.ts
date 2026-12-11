import type { CheckpointGroup } from './checkpoints.js';
import { irabCheckpointQuestions, petaCheckpointQuestions } from './lessons/irab-questions.js';
import type { MeaningPractice, MeaningQuestion } from './lessons/types.js';

/**
 * RM-06 · Stage 9 (KB-07b): 40 original transfer questions, twenty per competency.
 * CB-40 asks which group of the i‘rab map a word belongs to, which kaidah explains it and what
 * kind of tābi‘ it is. CB-41 asks for the status, sign and function of one word in a new
 * sentence. Every question has three choices with three different statuses or kaidah, so exactly
 * one is right, and each wrong choice is explained by naming the right form. IDs carry the
 * `rm06-stage9-` prefix and never change, so stored answers stay valid.
 */
function withStageId(questions: MeaningPractice): MeaningPractice {
	const convert = (question: MeaningQuestion): MeaningQuestion => ({
		...question,
		id: `rm06-stage9-${question.id}`,
		context: `Titik cek Tahap 9 · ${question.context}`
	});
	const [first, second, ...rest] = questions;
	return [convert(first), convert(second), ...rest.map(convert)];
}

export const stage9CheckpointGroups: readonly CheckpointGroup[] = [
	{
		id: 'peta-irab',
		title: 'Peta i‘rab',
		competencyId: 'CB-40',
		lessonId: 'lesson-i9-01',
		contentRevision: 1,
		skill: 'structure',
		questions: withStageId(petaCheckpointQuestions)
	},
	{
		id: 'irab-dengan-alasan',
		title: 'I‘rab dengan alasan',
		competencyId: 'CB-41',
		lessonId: 'lesson-i9-02',
		contentRevision: 1,
		skill: 'structure',
		questions: withStageId(irabCheckpointQuestions)
	}
];
