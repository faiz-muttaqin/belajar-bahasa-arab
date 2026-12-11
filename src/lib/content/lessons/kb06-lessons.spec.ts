import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	competencyUnderstanding,
	isEligibleAttempt,
	isLearningAttempt,
	type LearningAttempt
} from '#lib/domain/roadmap/evidence.js';
import { competencies } from '../competencies.js';
import { roadmap } from '../roadmap.js';
import { collectWritingEvidenceItems } from '../writing-evidence.js';
import { evidenceItems, lessonsFor } from './index.js';
import { menulisLesson, menulisMeaningQuestions, writingTasks } from './menulis.js';
import {
	berkenalanLesson,
	berkenalanMeaningQuestions,
	kegiatanLesson,
	kegiatanMeaningQuestions
} from './percakapan.js';

const conversation = [
	{ lesson: berkenalanLesson, questions: berkenalanMeaningQuestions, prefix: 'k1-' },
	{ lesson: kegiatanLesson, questions: kegiatanMeaningQuestions, prefix: 'k2-' }
] as const;
const all = [
	...conversation,
	{ lesson: menulisLesson, questions: menulisMeaningQuestions, prefix: 'w5-' }
] as const;

/** Arabic words are runs of letters; harakat sit between U+064B and U+0652. */
function undiacritisedWords(text: string) {
	const diacritic = /[ً-ْٰ]/u;
	return (text.match(/[ء-ي]+[ً-ْٰ]*(?:[ء-ي][ً-ْٰ]*)*/gu) ?? []).filter((word) => !diacritic.test(word));
}

describe('KB-06 conversation and writing lessons', () => {
	it('are published draft lessons in the main track, one competency each', () => {
		const published = lessonsFor('belajar').map((item) => item.id);
		for (const { lesson } of all) {
			expect(published).toContain(lesson.id);
			expect(lesson).toMatchObject({ track: 'belajar', reviewStatus: 'draft', register: 'msa' });
			expect(lesson.competencies).toHaveLength(1);
		}
		expect(berkenalanLesson.competencies).toEqual(['CB-20']);
		expect(kegiatanLesson.competencies).toEqual(['CB-32']);
		expect(menulisLesson.competencies).toEqual(['CB-33']);
	});

	it('introduces CB-32 and CB-33 as draft main-track competencies, each homed once', () => {
		for (const id of ['CB-32', 'CB-33']) {
			expect(competencies.find((item) => item.id === id)).toMatchObject({
				reviewStatus: 'draft',
				track: 'B'
			});
		}
		for (const id of ['CB-20', 'CB-32', 'CB-33']) {
			const homes = roadmap.stages.flatMap((stage) =>
				stage.steps.filter((step) => step.primaryCompetencyIds.includes(id))
			);
			expect(homes, id).toHaveLength(1);
		}
	});

	it('places the steps in Tahap 3, 5 and 7 and reads the lessons in that order', () => {
		const steps = (index: number) => roadmap.stages[index]!.steps.map((step) => step.id);
		expect(steps(3).at(-1)).toBe('step-k1-berkenalan');
		expect(steps(5).at(-1)).toBe('step-w5-menulis');
		expect(steps(7).at(-1)).toBe('step-k2-kegiatan');
		const order = lessonsFor('belajar').map((lesson) => lesson.id);
		expect(order.indexOf('lesson-k1-01')).toBe(order.indexOf('lesson-l3-01') + 1);
		expect(order.indexOf('lesson-w5-01')).toBe(order.indexOf('lesson-u11-06') + 1);
		expect(order.indexOf('lesson-k2-01')).toBe(order.indexOf('lesson-m7-02') + 1);
	});

	it('links the previous and next lesson of each new lesson correctly', async () => {
		const { lessonPages } = await import('./pages.js');
		const { load } = lessonPages('belajar');
		const order = lessonsFor('belajar');
		for (const { lesson } of all) {
			const page = load({ params: { slug: lesson.slug } });
			const index = order.findIndex((item) => item.id === lesson.id);
			expect(page.previous?.slug, lesson.id).toBe(order[index - 1]?.slug);
			expect(page.next?.slug, lesson.id).toBe(order[index + 1]?.slug);
		}
		expect(load({ params: { slug: kegiatanLesson.slug } }).previous?.slug).toBe(
			lessonsFor('belajar').find((item) => item.id === 'lesson-m7-02')!.slug
		);
	});

	it('makes the Percakapan branch available and linked to both conversation lessons', () => {
		const branch = roadmap.branches.find((item) => item.id === 'branch-conversation')!;
		expect(branch.status).toBe('available');
		expect(branch.links.map((link) => link.path)).toEqual([
			`belajar/${berkenalanLesson.slug}/`,
			`belajar/${kegiatanLesson.slug}/`
		]);
	});

	it('records a source for every lesson and every meaning question', () => {
		for (const { lesson, questions } of all) {
			expect(lesson.references.length).toBeGreaterThanOrEqual(10);
			expect(new Set(lesson.references.map((item) => item.href)).size).toBe(
				lesson.references.length
			);
			for (const item of questions) {
				expect(item.sources.length).toBeGreaterThan(0);
				for (const source of item.sources) {
					expect(source.href.startsWith('https://')).toBe(true);
					// Everything is written by the project; nothing is copied from a source.
					expect(source.usageType).toBe('independent-original');
				}
			}
		}
	});

	it('has distinct meaning practice with guided and new transfer items and stable IDs', () => {
		for (const { lesson, questions, prefix } of all) {
			expect(questions.length).toBeGreaterThanOrEqual(lesson === menulisLesson ? 6 : 10);
			expect(new Set(questions.map((item) => item.id)).size).toBe(questions.length);
			expect(new Set(questions.map((item) => item.arabic.normalize('NFC'))).size).toBe(
				questions.length
			);
			expect(questions.filter((item) => item.kind === 'transfer').length).toBeGreaterThanOrEqual(2);
			for (const item of questions) {
				expect(item.id.startsWith(prefix)).toBe(true);
				expect(new Set(item.choices).size).toBe(3);
			}
			expect(new Set(questions.map((item) => item.correct)).size).toBeGreaterThanOrEqual(2);
		}
		// The right answer is not always in the same place in the conversation lessons.
		for (const { questions } of conversation)
			expect(new Set(questions.map((item) => item.correct)).size).toBe(3);
	});

	it('writes every Arabic word with harakat, in notes, patterns, answers and tasks too', () => {
		const strings: string[] = [];
		const walk = (value: unknown) => {
			if (typeof value === 'string') strings.push(value);
			else if (Array.isArray(value)) value.forEach(walk);
			else if (value && typeof value === 'object')
				Object.entries(value).forEach(([key, item]) => {
					// Source labels and URLs name pages; Arabic lemmas there are looked up, not taught.
					if (key !== 'href' && key !== 'label' && key !== 'sources' && key !== 'references')
						walk(item);
				});
		};
		for (const { lesson } of all) walk(lesson);
		expect(strings.some((text) => /[؀-ۿ]/u.test(text))).toBe(true);
		for (const text of strings) expect(undiacritisedWords(text), text).toEqual([]);
	});

	it('teaches what it practises: both genders of the address, the request formulas and the hobby verb', () => {
		const k1 = berkenalanLesson.examples.map((item) => item.arabic + item.note).join(' ');
		for (const text of ['مَا اسْمُكَ', 'مَا اسْمُكِ', 'مِنْ أَيْنَ أَنْتِ', 'وَعَلَيْكُمُ السَّلَامُ'])
			expect(k1).toContain(text);
		const k2 = kegiatanLesson.examples.map((item) => item.arabic + item.note).join(' ');
		for (const text of ['مَا مِهْنَتُكَ', 'مَا هِوَايَتُكَ', 'أُحِبُّ', 'أَعِدْ', 'أَعِيدِي', 'لَا أَفْهَمُ'])
			expect(k2).toContain(text);
	});

	it('keeps the lesson text free of marketing, certainty and CEFR claims', () => {
		for (const { lesson } of all) {
			const text = JSON.stringify(lesson);
			expect(text).not.toMatch(/CEFR|dijamin|pasti lancar|tanpa usaha|fasih/iu);
		}
	});

	it('uses no em dash or en dash in the lesson text', () => {
		for (const { lesson } of all) expect(JSON.stringify(lesson)).not.toMatch(/[–—]/u);
	});

	it('feeds the evidence catalogue under stable IDs, including the self-checks', () => {
		for (const { lesson, questions } of conversation) {
			const items = evidenceItems.filter((item) => item.lessonId === lesson.id);
			expect(
				items.filter((item) => item.skill === 'meaning' && item.kind !== 'self-assessment')
			).toHaveLength(questions.length);
			expect(
				items.filter(
					(item) => item.kind === 'self-assessment' && !item.id.startsWith('kaidah-recall-')
				)
			).toHaveLength(lesson.selfChecks?.length ?? 0);
		}
	});
});

describe('KB-06 writing practice', () => {
	const criteria = writingTasks.flatMap((task) => task.criteria);

	it('has a summary, a descriptive and a narrative task, each with a rubric and a model answer', () => {
		expect(writingTasks.map((task) => task.kind)).toEqual(['ringkasan', 'deskriptif', 'naratif']);
		expect(menulisLesson.writing).toBe(writingTasks);
		for (const task of writingTasks) {
			expect(task.criteria.length).toBeGreaterThanOrEqual(4);
			expect(task.sample.arabic.length).toBeGreaterThan(20);
			expect(task.sample.note).toMatch(/\S/u);
			expect(task.words.length).toBeGreaterThanOrEqual(5);
			expect(task.sources.length).toBeGreaterThan(0);
		}
		expect(writingTasks[0]!.source?.arabic).toMatch(/\p{Script=Arabic}/u);
		// The summary sample is shorter than the text it summarises.
		expect(writingTasks[0]!.sample.arabic.length).toBeLessThan(
			writingTasks[0]!.source!.arabic.length
		);
	});

	it('gives every task and criterion a stable, unique, lowercase ID', () => {
		const ids = [...writingTasks.map((task) => task.id), ...criteria.map((item) => item.id)];
		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) expect(id).toMatch(/^w5-[a-z0-9]+(?:-[a-z0-9]+)*$/);
	});

	it('turns each criterion into one self-assessed evidence item and nothing else', () => {
		const items = collectWritingEvidenceItems([menulisLesson]);
		expect(items.map((item) => item.id)).toEqual(criteria.map((item) => item.id));
		for (const item of items) {
			expect(item).toEqual({
				id: item.id,
				lessonId: 'lesson-w5-01',
				competencyIds: ['CB-33'],
				skill: 'structure',
				kind: 'self-assessment'
			});
			expect(evidenceItems).toContainEqual(item);
		}
		expect(collectWritingEvidenceItems([berkenalanLesson])).toEqual([]);
	});

	it('caps self-assessed writing evidence at "Paham pada contoh", never new-example level', () => {
		const first = criteria[0]!;
		const attempt: LearningAttempt = {
			id: 'fixture-writing',
			itemId: first.id,
			lessonId: 'lesson-w5-01',
			contentRevision: menulisLesson.revision,
			competencyIds: ['CB-33'],
			skill: 'structure',
			outcome: 'correct',
			assisted: false,
			selfAssessed: true,
			seenWhileAuthoring: false,
			at: 100
		};
		expect(isLearningAttempt(attempt)).toBe(true);
		const item = evidenceItems.find((candidate) => candidate.id === first.id);
		expect(isEligibleAttempt(attempt, item)).toBe(true);
		expect(competencyUnderstanding('CB-33', [attempt], evidenceItems).level).toBe(2);
	});

	it('gives every word of every model answer in the task word list, frames or source text', () => {
		const strip = (word: string) =>
			word
				.normalize('NFC')
				.replace(/[\u064B-\u0652\u0670]/gu, '')
				.replace(/[أإآٱ]/gu, 'ا')
				.replace(/^ال(?=.{2})/u, '');
		const wordsOf = (text: string) =>
			(text.match(/[\u0621-\u064A][\u064B-\u0652\u0670\u0621-\u064A]*/gu) ?? []).map(strip);
		// Function words the learner already met well before Tahap 5; a leading و or ف is a prefix.
		const function_ = new Set(['و', 'ف', 'في', 'الى', 'ثم', 'هي', 'هو']);
		for (const task of writingTasks) {
			const known = new Set(
				[
					...task.words.flatMap((item) => wordsOf(item.arabic)),
					...task.frames.flatMap((item) => wordsOf(item.arabic)),
					...(task.source ? wordsOf(task.source.arabic) : [])
				].flatMap((word) => [word, word.replace(/^[وف](?=..)/u, '')])
			);
			for (const word of wordsOf(task.sample.arabic)) {
				const bare = word.replace(/^[وف](?=..)/u, '');
				// An attached pronoun (ـهُ) is checked against the verb that carries it.
				const withoutPronoun = bare.replace(/(?<=..)[هك]$/u, '');
				expect(
					function_.has(word) ||
						known.has(word) ||
						known.has(bare) ||
						known.has(withoutPronoun) ||
						[...known].some((item) => item === withoutPronoun || item.startsWith(withoutPronoun)),
					`${task.id}: ${word}`
				).toBe(true);
			}
		}
	});

	// The main guarantee that no free text is stored is the e2e test (it types a unique string and
	// searches every IndexedDB store and both web storages) and the storage spec (an attempt has
	// only the evidence fields). This source check is a cheap early warning, not the proof.
	it('stores no free text: the component never reads the text box or touches storage', () => {
		const source = readFileSync('src/lib/components/learning/WritingPractice.svelte', 'utf8');
		// The text box is not bound to any state, so its content is never read by the component.
		expect(source).toContain('<textarea');
		expect(source).not.toMatch(/bind:value|bind:this|oninput|onchange|\.value/u);
		for (const api of [
			'localStorage',
			'sessionStorage',
			'indexedDB',
			'saveAttempt',
			'BroadcastChannel',
			'document.cookie',
			'fetch('
		])
			expect(source, api).not.toContain(api);
		// The only call that records anything receives IDs and a verdict, never a text field.
		const call = source.slice(source.indexOf('recordLearningAnswer('));
		expect(call.slice(0, call.indexOf('evidenceItems')).toLowerCase()).not.toMatch(
			/text|draft|textarea|tulisan/u
		);
	});
});
