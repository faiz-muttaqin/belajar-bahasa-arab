/**
 * G-06: one list of every published kaidah (G-01 to G-05), read from the rule modules that
 * already exist. The registry copies titles and statements; it never rewrites or adds a rule.
 *
 * Relations go through learning-map competencies (RM-02) and nothing else:
 * - lessons: published lessons that carry one of the kaidah's competencies;
 * - wazan: the 22-wazan verb reference, when a competency is about verb forms (`wazanCompetencies`);
 * - vocabulary: published vocabulary whose Arabic spelling (harakat and الْ removed) equals a
 *   word of one of the kaidah's own examples. This is a spelling match, not a claim that the
 *   vocabulary entry has the same meaning in every context.
 *
 * Heavy module: it imports all rule content. Use it from `+page.server.ts`, the catalogue build
 * and tests, not from components.
 */
import { grammarRules } from './grammar-rules.js';
import { g02Rules, g02RuleIndex } from './g02-rules.js';
import { phraseRules } from './phrase-rules.js';
import { allSentenceRules } from './sentence-rules-extended.js';
import { allClauseRules } from './clause-rules-edge.js';
import { sharafSections } from './sharaf-lessons.js';
import { participleRules } from './participle-lessons.js';
import { masdarRules } from './masdar-lessons.js';
import { amalRules } from './participle-amal.js';
import { publishedVocabulary } from './vocabulary.js';
import { competencies } from './competencies.js';
import { lessonsForCompetencies, type KaidahEvidence } from './kaidah-evidence.js';
import type { Lesson } from './lessons/types.js';
import { clauseParagraph } from './clause-paragraphs.js';
import {
	kaidahCompetencies,
	kaidahStageOf,
	wazanCompetencies,
	type KaidahPage,
	type KaidahStage
} from './kaidah-competencies.js';
import {
	orderTasks,
	paragraphTasks,
	poolOrder,
	type ExampleRef,
	type OrderTask,
	type ParagraphTask
} from './kaidah-composition.js';
import type { KaidahSearchRecord } from '#lib/catalog/types.js';
import type { ClauseExample, ClauseRule } from './clause-rules.js';
import type { PhraseExample } from './phrase-rules.js';
import type { SentenceExample } from './sentence-rules.js';

export type { KaidahPage };

export type KaidahWord = { id: string; arabic: string; meaning: string };

export type KaidahEntry = {
	/** Stable ID: `g01.`, `g02.`, `g03.`, `g04.` or `g05.` followed by the rule's own ID. */
	id: string;
	stage: KaidahStage;
	title: string;
	arabicTerm?: string;
	/** The statement the learner is asked to recall (the rule text as published). */
	statement: string;
	/** Short summary where the rule module has one. */
	summary?: string;
	/** Arabic words of the rule's own examples, for the search index. */
	exampleArabic: readonly string[];
	page: KaidahPage;
	anchor: string;
	competencyIds: readonly string[];
	/** True when a competency of the kaidah is about verb forms. */
	wazan: boolean;
	words: readonly KaidahWord[];
};

const MAX_WORDS = 6;

/**
 * Spelling key: a leading الْ and the vowel marks on the last letter (case endings, tanwin) are
 * removed, but the vowels inside the word and a final shadda are kept. Without them عِلْمٌ (knowledge) and
 * عَلِمَ (he knew) would collide.
 */
function spelling(arabic: string) {
	const text = arabic.normalize('NFC');
	const article = /^[اٱ]لْ?(?=\p{L})/u;
	// After the article is dropped, the shadda that marks a sun letter (as in al-ṭālib) goes too.
	const bare = article.test(text)
		? text.replace(article, '').replace(/^(\p{L}[\u064B-\u0650\u0652]*)\u0651/u, '$1')
		: text;
	return (
		bare
			// Vowel marks on the last letter go, but a final shadda stays: the conditional particle
			// and "indeed" are different words, while a case ending on a doubled letter still matches.
			.replace(/[\u064B-\u0650\u0652]*(\u0651?)[\u064B-\u0650\u0652]*$/u, '$1')
			// Dagger alif (as in hādhā, ʿalā) is optional in everyday spelling.
			.replace(/\u0670/gu, '')
			.replace(/[أإآٱ]/gu, 'ا')
			.trim()
	);
}

/**
 * Particles whose meaning depends on the sentence: a spelling match would show the wrong sense.
 * Each is matched only in the kaidah listed, where its sense is the one in the dictionary entry.
 */
const contextualParticles: ReadonlyMap<string, readonly string[]> = new Map([
	[spelling('مَا'), ['g04.ism-istifham']],
	[spelling('لَا'), ['g04.negation']]
]);

/** A kaidah whose own sense of a particle is a different dictionary entry than the first match. */
const wordOverrides: Readonly<Record<string, Readonly<Record<string, string>>>> = {
	'g04.negation': { [spelling('لَا')]: 'quran-la-nafy' },
	'g04.la-nahiyah': { [spelling('لَا')]: 'quran-la-nahy' }
};

const vocabularyBySpelling = (() => {
	const map = new Map<string, KaidahWord>();
	for (const collection of ['harian', 'shalat', 'msa', 'quran'] as const) {
		for (const item of publishedVocabulary(collection)) {
			const key = spelling(item.arabic);
			if (key && !map.has(key))
				map.set(key, { id: item.id, arabic: item.arabic, meaning: item.meaning });
		}
	}
	return map;
})();

const vocabularyById = new Map<string, KaidahWord>();
for (const collection of ['harian', 'shalat', 'msa', 'quran'] as const)
	for (const item of publishedVocabulary(collection))
		vocabularyById.set(item.id, { id: item.id, arabic: item.arabic, meaning: item.meaning });

function wordsOf(kaidahId: string, tokens: readonly string[]): KaidahWord[] {
	const found = new Map<string, KaidahWord>();
	for (const token of tokens) {
		const key = spelling(token);
		const overrideId = wordOverrides[kaidahId]?.[key];
		const allowed = contextualParticles.get(key);
		if (!overrideId && allowed && !allowed.includes(kaidahId)) continue;
		const word = overrideId ? vocabularyById.get(overrideId) : vocabularyBySpelling.get(key);
		if (word && !found.has(word.id)) found.set(word.id, word);
		if (found.size >= MAX_WORDS) break;
	}
	return [...found.values()];
}

function build(
	input: Omit<
		KaidahEntry,
		'stage' | 'competencyIds' | 'wazan' | 'words' | 'exampleArabic' | 'anchor'
	> & { anchor?: string; tokens: readonly string[] }
): KaidahEntry {
	const competencyIds = kaidahCompetencies[input.id];
	if (!competencyIds) throw new Error(`Kaidah without competencies: ${input.id}`);
	const { tokens, anchor, ...rest } = input;
	return {
		...rest,
		stage: kaidahStageOf(input.id),
		anchor: anchor ?? input.id.slice(4),
		exampleArabic: tokens,
		competencyIds,
		wazan: competencyIds.some((id) => wazanCompetencies.includes(id)),
		words: wordsOf(input.id, tokens)
	};
}

const clauseTokens = (rule: ClauseRule) =>
	rule.examples.flatMap((example) =>
		example.spans.flatMap((span) => span.tokens.map((token) => token.arabic))
	);

/** G-02 text field differs per module; the rule ID and title are shared. */
const g02Statements = new Map<string, string>([
	...sharafSections.map((item) => [item.ruleId, item.rule] as const),
	...participleRules.map((item) => [item.id, item.text] as const),
	...masdarRules.map((item) => [item.ruleId, item.note] as const),
	...amalRules.map((item) => [item.id, item.text] as const)
]);

export const kaidahEntries: readonly KaidahEntry[] = [
	...grammarRules.map((rule) =>
		build({
			id: `g01.${rule.id}`,
			title: rule.title,
			arabicTerm: rule.arabicTerm,
			statement: rule.keyRule,
			summary: rule.summary,
			page: 'kaidah/',
			anchor: rule.id,
			tokens: rule.examples.flatMap((example) => example.tokens.map((token) => token.arabic))
		})
	),
	...g02Rules.map((rule) =>
		build({
			id: rule.id,
			title: rule.title,
			statement: g02Statements.get(rule.id) ?? '',
			page: rule.page,
			anchor: rule.id,
			tokens: []
		})
	),
	...phraseRules.map((rule) =>
		build({
			id: `g03.${rule.id}`,
			title: rule.title,
			arabicTerm: rule.arabicTerm,
			statement: rule.keyRule,
			summary: rule.summary,
			page: 'kaidah/frasa/',
			anchor: rule.id,
			tokens: rule.examples.flatMap((example) => example.tokens.map((token) => token.arabic))
		})
	),
	...allSentenceRules.map((rule) =>
		build({
			id: `g04.${rule.id}`,
			title: rule.title,
			arabicTerm: rule.arabicTerm,
			statement: rule.keyRule,
			summary: rule.summary,
			page: 'kaidah/kalimat/',
			anchor: rule.id,
			tokens: rule.examples.flatMap((example) => example.tokens.map((token) => token.arabic))
		})
	),
	...allClauseRules.map((rule) =>
		build({
			id: `g05.${rule.id}`,
			title: rule.title,
			arabicTerm: rule.arabicTerm,
			statement: rule.keyRule,
			summary: rule.summary,
			page: 'kaidah/klausa/',
			anchor: rule.id,
			tokens: clauseTokens(rule)
		})
	)
];

export const kaidahIndex: ReadonlyMap<string, KaidahEntry> = new Map(
	kaidahEntries.map((entry) => [entry.id, entry])
);

/** Problems in the registry: unknown IDs, empty statements, G-02 competencies out of sync. */
export function validateKaidahRegistry(): string[] {
	const errors: string[] = [];
	const seen = new Set<string>();
	for (const entry of kaidahEntries) {
		if (seen.has(entry.id)) errors.push(`Duplicate kaidah: ${entry.id}`);
		seen.add(entry.id);
		if (!entry.statement.trim()) errors.push(`Empty statement: ${entry.id}`);
		if (!entry.competencyIds.length) errors.push(`No competencies: ${entry.id}`);
	}
	for (const id of Object.keys(kaidahCompetencies))
		if (!seen.has(id)) errors.push(`Competencies for unknown kaidah: ${id}`);
	for (const rule of g02Rules) {
		const table = kaidahCompetencies[rule.id] ?? [];
		for (const id of rule.prerequisites.competencies)
			if (!table.includes(id)) errors.push(`${rule.id} drops its prerequisite competency ${id}`);
	}
	for (const entry of kaidahEntries)
		if (entry.stage === 'g02' && !g02RuleIndex.has(entry.id))
			errors.push(`Unknown G-02 rule: ${entry.id}`);
	return errors;
}

// ---- composition ----------------------------------------------------------------------------

type SourceExample = PhraseExample | SentenceExample | ClauseExample;

function findExample(ref: ExampleRef): SourceExample {
	const rules: readonly { id: string; examples: readonly SourceExample[] }[] = [
		...phraseRules,
		...allSentenceRules,
		...allClauseRules
	];
	const example = rules
		.find((rule) => rule.id === ref.ruleId)
		?.examples.find((item) => item.id === ref.exampleId);
	if (!example) throw new Error(`Missing example ${ref.ruleId}/${ref.exampleId}`);
	return example;
}

function isClause(example: SourceExample): example is ClauseExample {
	return 'spans' in example;
}

/** The Arabic units of an example in the published order: words, or whole spans for a clause card. */
export function exampleUnits(example: SourceExample): string[] {
	return isClause(example)
		? example.spans.map((span) => span.tokens.map((token) => token.arabic).join(' '))
		: example.tokens.map((token) => token.arabic);
}

export type ComposeOrderItem = {
	id: string;
	level: OrderTask['level'];
	kaidahId: string;
	instruction: string;
	reason: string;
	translation: string;
	/** Units in the correct order. */
	answer: readonly string[];
	/** Units in the order shown to the learner, never equal to `answer`. */
	pool: readonly string[];
	link: { page: KaidahPage; anchor: string };
};

export type ComposeParagraphChoice = {
	id: string;
	arabic: string;
	translation: string;
	correct: boolean;
};

export type ComposeParagraphItem = {
	id: string;
	kaidahId: string;
	prompt: string;
	reason: string;
	link: { page: KaidahPage; anchor: string };
	/** Sentences already in the paragraph at this step, in order. */
	context: readonly { arabic: string; translation: string }[];
	choices: readonly ComposeParagraphChoice[];
};

function entryOf(kaidahId: string) {
	const entry = kaidahIndex.get(kaidahId);
	if (!entry) throw new Error(`Unknown kaidah: ${kaidahId}`);
	return entry;
}

export function composeOrderItems(): ComposeOrderItem[] {
	return orderTasks.map((task, seed) => {
		const example = findExample(task.source);
		const answer = exampleUnits(example);
		const order = poolOrder(answer.length, seed + 1);
		const entry = entryOf(task.kaidahId);
		return {
			id: task.id,
			level: task.level,
			kaidahId: task.kaidahId,
			instruction: task.instruction,
			reason: task.reason,
			translation: example.translation,
			answer,
			pool: order.map((index) => answer[index]!),
			link: { page: entry.page, anchor: entry.anchor }
		};
	});
}

function sentenceOf(example: SourceExample) {
	return { arabic: exampleUnits(example).join(' '), translation: example.translation };
}

/** The paragraph sentences before the stage, taken from the published paragraph card. */
function paragraphContext(stageId: ParagraphTask['stageId']) {
	const stage = clauseParagraph.stages.find((item) => item.id === stageId);
	if (!stage) throw new Error(`Missing paragraph stage: ${stageId}`);
	return stage.sentenceIds.slice(0, -1).map((id) => {
		const sentence = clauseParagraph.sentences.find((item) => item.id === id);
		if (!sentence) throw new Error(`Missing paragraph sentence: ${id}`);
		const example = findExample(sentence.ref);
		return sentenceOf(example);
	});
}

/** A choice is right only when its clause card has a span of the kind the step asks for. */
function hasSpanKind(example: SourceExample, kind: ParagraphTask['adds']) {
	return isClause(example) && example.spans.some((span) => span.kind === kind);
}

export function composeParagraphItems(): ComposeParagraphItem[] {
	return paragraphTasks.map((task) => {
		// Fixed placement per task keeps the prerendered HTML stable and the answer not always first.
		const placed = [task.distractors[0], task.correct, task.distractors[1]].map((ref) => {
			const example = findExample(ref);
			return {
				id: `${ref.ruleId}.${ref.exampleId}`,
				...sentenceOf(example),
				correct: hasSpanKind(example, task.adds)
			};
		});
		return {
			id: task.id,
			kaidahId: task.kaidahId,
			prompt: task.prompt,
			reason: task.reason,
			link: { page: entryOf(task.kaidahId).page, anchor: entryOf(task.kaidahId).anchor },
			context: paragraphContext(task.stageId),
			choices: placed
		};
	});
}

/** Checks that each composition item can be answered from data alone. */
export function validateComposition(): string[] {
	const errors: string[] = [];
	for (const item of composeOrderItems()) {
		if (item.answer.length < 2) errors.push(`${item.id}: needs at least two units`);
		if (item.pool.length !== item.answer.length || item.pool.every((u, i) => u === item.answer[i]))
			errors.push(`${item.id}: pool must differ from the answer`);
		if (new Set(item.answer).size !== item.answer.length)
			errors.push(`${item.id}: units must be distinct`);
	}
	for (const item of composeParagraphItems()) {
		const right = item.choices.filter((choice) => choice.correct);
		if (right.length !== 1) errors.push(`${item.id}: expected exactly one correct choice`);
	}
	return errors;
}

/** Compact records for the `/cari/` catalogue: enough to find a kaidah and link to its section. */
export function kaidahSearchRecords(): KaidahSearchRecord[] {
	return kaidahEntries.map((entry) => ({
		id: entry.id,
		stage: entry.stage,
		title: entry.title,
		...(entry.arabicTerm ? { arabicTerm: entry.arabicTerm } : {}),
		...(entry.summary ? { summary: entry.summary } : {}),
		statement: entry.statement,
		page: entry.page,
		anchor: entry.anchor,
		exampleArabic: [...entry.exampleArabic]
	}));
}

// ---- page view ------------------------------------------------------------------------------

export type KaidahView = KaidahEntry & {
	/** Learning-map competencies of the kaidah, with their titles (RM-02). */
	competencies: readonly { id: string; title: string }[];
	/** Published lessons that carry those competencies, best match first (at most four). */
	lessons: readonly { id: string; title: string; path: string }[];
	/** The evidence item behind the recall control (skill `recall`). */
	recall: Pick<
		KaidahEvidence,
		'itemId' | 'lessonId' | 'contentRevision' | 'competencyIds' | 'skill'
	>;
};

const MAX_LESSONS = 4;

/** Everything the list page shows for one kaidah. Throws when a kaidah has no recall item. */
export function kaidahViews(
	lessons: readonly Lesson[],
	recall: readonly KaidahEvidence[]
): KaidahView[] {
	const titles = new Map(competencies.map((item) => [item.id, item.titleId]));
	const recallById = new Map(recall.map((item) => [item.kaidahId, item]));
	return kaidahEntries.map((entry) => {
		const evidence = recallById.get(entry.id);
		if (!evidence) throw new Error(`No recall item for ${entry.id}`);
		return {
			...entry,
			competencies: entry.competencyIds.map((id) => ({ id, title: titles.get(id) ?? id })),
			lessons: lessonsForCompetencies(lessons, entry.competencyIds)
				.slice(0, MAX_LESSONS)
				.map((lesson) => ({
					id: lesson.id,
					title: lesson.title,
					path: `${lesson.track}/${lesson.slug}/`
				})),
			recall: {
				itemId: evidence.itemId,
				lessonId: evidence.lessonId,
				contentRevision: evidence.contentRevision,
				competencyIds: evidence.competencyIds,
				skill: evidence.skill
			}
		};
	});
}
