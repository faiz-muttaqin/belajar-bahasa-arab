/**
 * G-04 interactive dissection: the learner taps the words of an annotated sentence that fill a
 * role (subject and predicate, or verb and object). The answers are not written twice: each prompt
 * names token ids of a VP-01 annotated sentence, and `validateDissections` checks that every
 * answer token really carries that role in the annotation. The component only reveals what the
 * annotation already says. Status stays `draft` (ADR-004 D-9).
 *
 * Pure TypeScript: no UI, no storage.
 */
import {
	ROLE_LABELS,
	tokenById,
	type AnnotatedSentence,
	type AnnotatedToken,
	type RoleId
} from './annotation.js';

export type DissectionKind = 'subjek-predikat' | 'fiil-objek';

export const DISSECTION_KIND_LABELS: Record<DissectionKind, string> = {
	'subjek-predikat': 'Bedah subjek dan predikat',
	'fiil-objek': 'Bedah fi‘il dan objek'
};

export type DissectionPrompt = {
	id: string;
	/** Roles an answer token may carry in the annotation (its role, other roles or phrase role). */
	roles: readonly [RoleId, ...RoleId[]];
	/** Ids of the tokens that answer the prompt. */
	answer: readonly [string, ...string[]];
	/** Indonesian: what to look for when the answer is wrong. No Arabic answer inside. */
	hint: string;
};

export type DissectionExercise = {
	id: string;
	kind: DissectionKind;
	/** Id of the annotated sentence. */
	sentenceId: string;
	/** Id of the G-04 rule section that shows the exercise. */
	ruleId: string;
	prompts: readonly [DissectionPrompt, ...DissectionPrompt[]];
	/** Indonesian: why the answer is right, for the reveal. */
	explanation: string;
	status: 'draft';
};

export const DISSECTION_ID = /^dx-[a-z][a-z0-9-]*$/;

export type ResolvedPrompt = {
	id: string;
	label: string;
	answer: readonly string[];
	answerText: string;
	hint: string;
};

export type ResolvedDissection = {
	id: string;
	kind: DissectionKind;
	kindLabel: string;
	sentenceId: string;
	tokens: readonly { id: string; text: string; gloss: string }[];
	translation: string;
	prompts: readonly ResolvedPrompt[];
	explanation: string;
};

const rolesOf = (token: AnnotatedToken): RoleId[] => [
	token.role,
	...(token.alsoRoles ?? []),
	...(token.partOf ? [token.partOf] : [])
];

/** The prompt label: the Indonesian name of the first role. */
export function promptLabel(prompt: Pick<DissectionPrompt, 'roles'>): string {
	return ROLE_LABELS[prompt.roles[0]];
}

export function resolveDissection(
	exercise: DissectionExercise,
	sentences: readonly AnnotatedSentence[]
): ResolvedDissection {
	const sentence = sentences.find((item) => item.id === exercise.sentenceId);
	if (!sentence) throw new Error(`${exercise.id}: annotated sentence not found`);
	return {
		id: exercise.id,
		kind: exercise.kind,
		kindLabel: DISSECTION_KIND_LABELS[exercise.kind],
		sentenceId: sentence.id,
		tokens: sentence.tokens.map(({ id, text, gloss }) => ({ id, text, gloss })),
		translation: sentence.translation,
		prompts: exercise.prompts.map((prompt) => ({
			id: prompt.id,
			label: promptLabel(prompt),
			answer: prompt.answer,
			answerText: prompt.answer.map((id) => tokenById(sentence, id)?.text ?? '').join(' '),
			hint: prompt.hint
		})),
		explanation: exercise.explanation
	};
}

export type PromptResult = 'correct' | 'incomplete' | 'wrong';

/** Compares the tapped token ids with the answer. Order does not matter. */
export function checkPrompt(answer: readonly string[], picked: readonly string[]): PromptResult {
	const expected = new Set(answer);
	const chosen = new Set(picked);
	if (chosen.size === 0) return 'incomplete';
	const wrong = [...chosen].some((id) => !expected.has(id));
	if (wrong) return 'wrong';
	return chosen.size === expected.size ? 'correct' : 'incomplete';
}

export function validateDissections(
	exercises: readonly DissectionExercise[],
	sentences: readonly AnnotatedSentence[]
): string[] {
	const errors: string[] = [];
	const ids = new Set<string>();
	for (const exercise of exercises) {
		const at = exercise.id;
		if (!DISSECTION_ID.test(at)) errors.push(`${at}: invalid exercise id`);
		if (ids.has(at)) errors.push(`${at}: duplicate exercise id`);
		ids.add(at);
		if (exercise.status !== 'draft') errors.push(`${at}: status must be draft until review`);
		if (!exercise.explanation.trim()) errors.push(`${at}: missing explanation`);
		const sentence = sentences.find((item) => item.id === exercise.sentenceId);
		if (!sentence) {
			errors.push(`${at}: sentence ${exercise.sentenceId} not found`);
			continue;
		}
		const used = new Set<string>();
		const promptIds = new Set<string>();
		for (const prompt of exercise.prompts) {
			const pAt = `${at}/${prompt.id}`;
			if (promptIds.has(prompt.id)) errors.push(`${pAt}: duplicate prompt id`);
			promptIds.add(prompt.id);
			if (!prompt.hint.trim()) errors.push(`${pAt}: missing hint`);
			for (const id of prompt.answer) {
				const token = tokenById(sentence, id);
				if (!token) {
					errors.push(`${pAt}: answer token ${id} not found`);
					continue;
				}
				if (!rolesOf(token).some((role) => prompt.roles.includes(role)))
					errors.push(`${pAt}: ${id} has role ${token.role}, not ${prompt.roles.join(' or ')}`);
				if (used.has(id)) errors.push(`${pAt}: ${id} answers two prompts`);
				used.add(id);
			}
		}
	}
	return errors;
}
