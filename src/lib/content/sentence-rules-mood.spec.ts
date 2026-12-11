import { describe, expect, it } from 'vitest';
import verbData from '../../../data/wiktionary/verb-paradigms.json';
import { annotationsForSentenceRule } from './grammar-annotations.js';
import { sentenceMoodRules, validateMoodSentenceRules } from './sentence-rules-mood.js';
import { validateSentenceRules } from './sentence-rules.js';
import {
	amrCheckpointQuestions,
	modusCheckpointQuestions
} from './lessons/modus-fiil-questions.js';
import { modusFiilLessons } from './lessons/modus-fiil.js';
import { kaidahIndex } from './kaidah-registry.js';
import { kaidahLevels } from './jenjang-map.js';
import { kaidahCompetencies } from './kaidah-competencies.js';
import { lessonsForCompetencies } from './kaidah-evidence.js';
import { lessonsFor } from './lessons/index.js';

/**
 * Every Arabic word of a KB-05a card or question is either a cell of the recorded Wiktionary
 * conjugation table (possibly with the lām kay prefix لِ) or a word on this short list of
 * nouns, pronouns and particles. A verb form that is not in the table fails the test, so no form
 * is guessed (task rule: "jangan tebak bentuk yang tidak tercatat").
 */
const cells = new Set<string>();
for (const verb of verbData.verbs)
	for (const voice of Object.values(verb) as unknown[]) {
		if (typeof voice !== 'object' || voice === null) continue;
		for (const tense of Object.values(voice as Record<string, unknown>)) {
			if (typeof tense !== 'object' || tense === null) continue;
			for (const forms of Object.values(tense as Record<string, unknown>))
				if (Array.isArray(forms))
					for (const form of forms) cells.add(String(form).normalize('NFC'));
		}
	}
const lemmas = new Set(verbData.verbs.map((verb) => verb.lemma.normalize('NFC')));

const allowed = new Set(
	[
		'لَا',
		'لَمْ',
		'لَنْ',
		'أَنْ',
		'مِنَ',
		'هُنَا',
		'هُوَ',
		'أَنَا',
		'أَنْتَ',
		'أَنْتِ',
		'أَنْتُمْ',
		'هُمَا',
		'بَابًا',
		'بَيْتًا',
		'كِتَابًا',
		'الْبَابَ',
		'الْكِتَابَ',
		'الدَّرْسَ',
		'الدَّرْسِ',
		'الطَّالِبُ',
		'الطُّلَّابُ',
		'الْمُهِمِّ',
		'الْمُفِيدِ',
		'كِتَابَةُ',
		'الْقِرَاءَةُ',
		'الْكِتَابَةُ',
		'الْكِتَابُ',
		'مُفِيدَةٌ',
		'مُفِيدٌ',
		'كَبِيرَةٌ',
		'قَالَ',
		'الْمُعَلِّمُ',
		'لِلطَّالِبِ',
		'لِلطَّالِبَةِ',
		'لِلطُّلَّابِ',
		'____'
	].map((word) => word.normalize('NFC'))
);

const strip = (word: string) =>
	word
		.normalize('NFC')
		.replace(/[.؟:،?!«»()]/gu, '')
		.trim();

function unknownWords(text: string): string[] {
	return text
		.split(/\s+/u)
		.map(strip)
		.filter(Boolean)
		.filter((word) => {
			if (!/[ء-ي]/u.test(word) && word !== '____') return false;
			if (allowed.has(word) || cells.has(word) || lemmas.has(word)) return false;
			// Lām kay + muḍāri‘: لِيَقْرَأَ, لِأَقْرَأَ.
			if (word.startsWith('لِ') && cells.has(word.slice(2).normalize('NFC'))) return false;
			return true;
		});
}

describe('KB-05a G-04 mood and command rules', () => {
	it('adds six sourced draft groups with 25 examples, in a stable order', () => {
		expect(sentenceMoodRules.map((rule) => rule.id)).toEqual([
			'amr',
			'an-li-nasb',
			'lam-majzum',
			'lan-mansub',
			'af-al-khamsah',
			'masdar-sarih'
		]);
		expect(sentenceMoodRules.map((rule) => rule.examples.length)).toEqual([4, 4, 4, 4, 5, 4]);
		expect(sentenceMoodRules.every((rule) => rule.reviewStatus === 'draft')).toBe(true);
		expect(validateSentenceRules(sentenceMoodRules)).toEqual([]);
		expect(validateMoodSentenceRules(sentenceMoodRules)).toEqual([]);
		for (const rule of sentenceMoodRules) {
			expect(rule.sources.length, rule.id).toBeGreaterThanOrEqual(3);
			expect(rule.limitation.length, rule.id).toBeGreaterThan(80);
			expect(rule.exercise.answer.trim(), rule.id).not.toBe('');
		}
	});

	it('uses only verb forms recorded in the Wiktionary table, and no unlisted word', () => {
		const problems: string[] = [];
		for (const rule of sentenceMoodRules)
			for (const example of rule.examples)
				for (const token of example.tokens)
					for (const word of unknownWords(token.arabic))
						problems.push(`${rule.id}/${example.id}: ${word}`);
		expect(problems).toEqual([]);
	});

	it('writes the mood sign the rule teaches on every verb token', () => {
		const verbs = sentenceMoodRules.flatMap((rule) =>
			rule.examples.flatMap((example) =>
				example.tokens.filter((token) => token.role === 'verb' && token.mood)
			)
		);
		expect(verbs.length).toBeGreaterThan(15);
		const lan = sentenceMoodRules.find((rule) => rule.id === 'lan-mansub')!;
		for (const example of lan.examples)
			expect(example.tokens[1]!.mood, example.id).toBe('subjunctive');
		const lam = sentenceMoodRules.find((rule) => rule.id === 'lam-majzum')!;
		for (const example of lam.examples) expect(example.tokens[1]!.mood, example.id).toBe('jussive');
		const amr = sentenceMoodRules.find((rule) => rule.id === 'amr')!;
		for (const example of amr.examples) {
			expect(example.tokens[0]!.mood, example.id).toBeUndefined();
			expect(example.tokens[0]!.marker, example.id).toBeUndefined();
		}
	});

	it('teaches the nūn drop: no af‘āl khamsah naṣb or jazm form keeps its nūn', () => {
		const rule = sentenceMoodRules.find((item) => item.id === 'af-al-khamsah')!;
		for (const example of rule.examples) {
			const verb = example.tokens.find((token) => token.role === 'verb')!;
			if (verb.mood === 'indicative') expect(verb.arabic.endsWith('نَ'), example.id).toBe(true);
			else
				expect(
					['نَ', 'نِ', 'نْ'].some((ending) => verb.arabic.endsWith(ending)),
					example.id
				).toBe(false);
		}
	});

	it('annotates every card (VP-01) and lists each rule in the registry at its jenjang', () => {
		for (const rule of sentenceMoodRules) {
			expect(annotationsForSentenceRule(rule.id), rule.id).toHaveLength(rule.examples.length);
			const entry = kaidahIndex.get(`g04.${rule.id}`);
			expect(entry?.page, rule.id).toBe('kaidah/kalimat/');
			expect(kaidahLevels[`g04.${rule.id}`], rule.id).toMatch(/^L[45]$/);
		}
		expect(kaidahLevels['g04.af-al-khamsah']).toBe('L5');
		expect(kaidahLevels['g04.amr']).toBe('L4');
	});
});

describe('KB-05a evidence is filed under the lesson that teaches the kaidah', () => {
	it('picks lesson-m7-01 for the command rules and lesson-m7-02 for the mood rules', () => {
		const lessons = lessonsFor('belajar');
		const owner = (id: string) => lessonsForCompetencies(lessons, kaidahCompetencies[id]!)[0]?.id;
		expect(owner('g04.amr')).toBe('lesson-m7-01');
		expect(owner('g04.la-nahiyah')).toBe('lesson-m7-01');
		for (const id of ['an-li-nasb', 'lam-majzum', 'lan-mansub', 'af-al-khamsah', 'masdar-sarih'])
			expect(owner(`g04.${id}`), id).toBe('lesson-m7-02');
	});
});

describe('KB-05a lessons and checkpoint questions', () => {
	it('keeps every Arabic word of the questions and lesson text inside the recorded forms', () => {
		const problems: string[] = [];
		const texts: { where: string; text: string }[] = [];
		for (const lesson of modusFiilLessons) {
			for (const [i, example] of lesson.examples.entries())
				texts.push({ where: `${lesson.id} example ${i + 1}`, text: example.arabic });
			for (const [i, exercise] of lesson.exercises.entries())
				if (exercise.arabic)
					texts.push({ where: `${lesson.id} exercise ${i + 1}`, text: exercise.arabic });
			for (const question of lesson.meaningPractice ?? []) {
				texts.push({ where: question.id, text: question.arabic });
				for (const choice of question.choices)
					if (/[ء-ي]/u.test(choice)) texts.push({ where: `${question.id} choice`, text: choice });
			}
		}
		for (const question of [...amrCheckpointQuestions, ...modusCheckpointQuestions]) {
			texts.push({ where: question.id, text: question.arabic });
			for (const choice of question.choices)
				if (/[ء-ي]/u.test(choice)) texts.push({ where: `${question.id} choice`, text: choice });
		}
		for (const { where, text } of texts)
			for (const word of unknownWords(text)) problems.push(`${where}: ${word}`);
		expect(problems).toEqual([]);
	});

	it('has distinct questions: 12 per lesson and 20 per competency in the checkpoint', () => {
		expect(modusFiilLessons.map((lesson) => lesson.meaningPractice?.length)).toEqual([12, 12]);
		expect(amrCheckpointQuestions).toHaveLength(20);
		expect(modusCheckpointQuestions).toHaveLength(20);
		const all = [
			...modusFiilLessons.flatMap((lesson) => lesson.meaningPractice ?? []),
			...amrCheckpointQuestions,
			...modusCheckpointQuestions
		];
		expect(new Set(all.map((question) => question.id)).size).toBe(all.length);
		expect(new Set(all.map((question) => question.arabic.normalize('NFC'))).size).toBe(all.length);
		for (const question of all) {
			expect(question.sources.length, question.id).toBeGreaterThanOrEqual(2);
			expect(question.choices[question.correct], question.id).toBeTruthy();
			expect(question.reason.trim(), question.id).not.toBe('');
		}
	});

	it('spreads the correct answer over all three positions', () => {
		for (const questions of [amrCheckpointQuestions, modusCheckpointQuestions]) {
			const positions = new Set(questions.map((question) => question.correct));
			expect(positions).toEqual(new Set([0, 1, 2]));
		}
	});
});
