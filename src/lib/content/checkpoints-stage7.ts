import type { CheckpointGroup } from './checkpoints.js';
import {
	amrCheckpointQuestions,
	modusCheckpointQuestions
} from './lessons/modus-fiil-questions.js';
import type { MeaningPractice, MeaningQuestion } from './lessons/types.js';

/**
 * RM-06 · Stage 7 (KB-05a): 40 original transfer questions, twenty per competency.
 * CB-27 covers commands and prohibitions; CB-28 covers the mood of the muḍāri‘ after لَمْ, لَنْ,
 * أَنْ and lām kay, the af‘āl khamsah and maṣdar ṣarīḥ against أَنْ + fi‘il. Each verb form comes
 * from the recorded Wiktionary conjugation table; the sources are cited for forms and terms, not
 * copied. IDs carry the `rm06-stage7-` prefix and never change, so stored answers stay valid.
 */
function withStageId(questions: MeaningPractice): MeaningPractice {
	const convert = (question: MeaningQuestion): MeaningQuestion => ({
		...question,
		id: `rm06-stage7-${question.id}`,
		context: `Titik cek Tahap 7 · ${question.context}`
	});
	const [first, second, ...rest] = questions;
	return [convert(first), convert(second), ...rest.map(convert)];
}

export const stage7CheckpointGroups: readonly CheckpointGroup[] = [
	{
		id: 'perintah-larangan',
		title: 'Perintah dan larangan',
		competencyId: 'CB-27',
		lessonId: 'lesson-m7-01',
		contentRevision: 1,
		skill: 'structure',
		questions: withStageId(amrCheckpointQuestions)
	},
	{
		id: 'modus-mudhari',
		title: 'Akhir muḍāri‘ setelah partikel',
		competencyId: 'CB-28',
		lessonId: 'lesson-m7-02',
		contentRevision: 1,
		skill: 'structure',
		questions: withStageId(modusCheckpointQuestions)
	}
];
