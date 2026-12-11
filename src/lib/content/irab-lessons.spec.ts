import { describe, expect, it } from 'vitest';
import { irabBank, irabPlan } from './lessons/irab-bank.js';
import { irabLessons } from './lessons/irab-lessons.js';
import {
	irabAnalysisSentences,
	irabCheckpointQuestions,
	irabMeaningQuestions,
	petaCheckpointQuestions,
	petaIrabMeaningQuestions
} from './lessons/irab-questions.js';

type Token = {
	ar: string;
	status: 'R' | 'N' | 'J' | 'Z' | null;
	fn: string | null;
	sign: string | null;
	verb: boolean;
};
const bank = irabBank as unknown as Record<string, { tokens: Token[]; tr: string }>;
const nfc = (text: string) => text.normalize('NFC');
// The conjunction وَ is written attached to the next word.
const joinTokens = (tokens: { ar: string }[]) =>
	tokens.reduce(
		(text, token) => (!text || text.endsWith('وَ') ? text + token.ar : text + ' ' + token.ar),
		''
	);
const allQuestions = [
	...petaIrabMeaningQuestions,
	...irabMeaningQuestions,
	...petaCheckpointQuestions,
	...irabCheckpointQuestions
];
const sentenceOf = (arabic: string) => nfc(arabic.replace(/[«»]/gu, '').replace(/\.$/u, '')).trim();
const markedWord = (arabic: string) => /«([^»]+)»/u.exec(arabic)?.[1];

describe('KB-07b i‘rab question bank', () => {
	it('asks about each (sentence, word) pair once and about a word that has a status', () => {
		const pairs = Object.values(irabPlan).flat() as [string, string][];
		expect(pairs.length).toBe(54);
		expect(new Set(pairs.map((pair) => pair.join('|'))).size).toBe(pairs.length);
		for (const [sid, word] of pairs) {
			const token = bank[sid]?.tokens.find((item) => item.ar === word);
			expect(token, `${sid} ${word}`).toBeDefined();
		}
	});

	it('marks one word of a real bank sentence in every question stimulus', () => {
		const sentences = new Map(
			Object.values(bank).map((item) => [nfc(joinTokens(item.tokens)), item])
		);
		expect(allQuestions).toHaveLength(54);
		for (const question of allQuestions) {
			expect(sentences.has(sentenceOf(question.arabic)), question.id).toBe(true);
			expect(markedWord(question.arabic), question.id).toBeTruthy();
		}
	});

	it('gives the right status to the asked word and offers three different statuses', () => {
		const statusLabel: Record<string, string> = {
			R: 'Marfū‘',
			N: 'Manṣūb',
			J: 'Majrūr',
			Z: 'Majzūm'
		};
		const checked = [...irabMeaningQuestions, ...irabCheckpointQuestions];
		expect(checked).toHaveLength(26);
		const sentences = new Map(
			Object.values(bank).map((item) => [nfc(joinTokens(item.tokens)), item])
		);
		for (const question of checked) {
			const item = sentences.get(sentenceOf(question.arabic))!;
			const token = item.tokens.find((entry) => entry.ar === markedWord(question.arabic))!;
			const right = question.choices[question.correct]!;
			expect(
				right.toLowerCase().includes(statusLabel[token.status!]!.toLowerCase()),
				question.id
			).toBe(true);
			const statuses = question.choices.map((choice) =>
				Object.values(statusLabel).find((label) =>
					choice.toLowerCase().includes(label.toLowerCase())
				)
			);
			expect(new Set(statuses).size, question.id).toBe(3);
			// Each wrong choice is named in the reason together with the right status.
			for (const [index, choice] of question.choices.entries())
				if (index !== question.correct)
					expect(question.reason.includes(choice), question.id).toBe(true);
			expect(
				question.reason.toLowerCase().includes(statusLabel[token.status!]!.toLowerCase())
			).toBe(true);
		}
	});

	it('keeps the group answer (marfū‘āt, manṣūbāt, majrūrāt) consistent with the status', () => {
		const groupOf: Record<string, string> = { R: 'Marfū‘āt', N: 'Manṣūbāt', J: 'Majrūrāt' };
		const sentences = new Map(
			Object.values(bank).map((item) => [nfc(joinTokens(item.tokens)), item])
		);
		let seen = 0;
		for (const question of [...petaIrabMeaningQuestions, ...petaCheckpointQuestions]) {
			if (question.context.includes('kelompok')) {
				const item = sentences.get(sentenceOf(question.arabic))!;
				const token = item.tokens.find((entry) => entry.ar === markedWord(question.arabic))!;
				expect(question.choices[question.correct], question.id).toContain(groupOf[token.status!]);
				seen++;
			}
		}
		expect(seen).toBe(12);
	});

	it('uses distinct questions with the correct answer spread over all positions', () => {
		expect(new Set(allQuestions.map((question) => question.id)).size).toBe(54);
		expect(new Set(allQuestions.map((question) => nfc(question.arabic))).size).toBe(54);
		for (const questions of [petaCheckpointQuestions, irabCheckpointQuestions])
			expect(new Set(questions.map((question) => question.correct))).toEqual(new Set([0, 1, 2]));
	});
});

describe('KB-07b lessons', () => {
	it('analyse six sentences of the bank word by word', () => {
		expect(irabAnalysisSentences).toHaveLength(6);
		const bankSentences = new Set(Object.values(bank).map((item) => nfc(joinTokens(item.tokens))));
		for (const sentence of irabAnalysisSentences) {
			expect(bankSentences.has(nfc(sentence.words.map((word) => word[0]).join(' ')))).toBe(true);
			for (const word of sentence.words) expect(word[4].trim().length).toBeGreaterThan(10);
		}
	});

	it('use only sentences of the bank or marked as such, and carry sources and draft status', () => {
		const bankSentences = new Set(
			Object.values(bank).map((item) => nfc(joinTokens(item.tokens)) + '.')
		);
		for (const lesson of irabLessons) {
			expect(lesson.reviewStatus).toBe('draft');
			expect(lesson.references.length).toBeGreaterThanOrEqual(5);
			for (const example of lesson.examples)
				expect(bankSentences.has(nfc(example.arabic)), `${lesson.id}: ${example.arabic}`).toBe(
					true
				);
			for (const exercise of lesson.exercises)
				if (exercise.arabic)
					expect(bankSentences.has(nfc(exercise.arabic)), `${lesson.id}: ${exercise.arabic}`).toBe(
						true
					);
		}
		expect(irabLessons.map((lesson) => lesson.meaningPractice?.length)).toEqual([8, 6]);
	});
});
