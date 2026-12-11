import type { Path } from '$app/types';
import type { GlossaryText } from '#lib/content/grammar-glossary.js';
import type { EvidenceSkill } from '#lib/domain/roadmap/evidence.js';

/** Pages lessons link to. Kept narrow: see SectionPath in navigation.ts for why. */
type RelatedPage =
	| 'rujukan/fiil/'
	| 'kaidah/sharaf/'
	| 'kaidah/participle/'
	| 'kaidah/masdar/'
	| 'akar/'
	| 'rujukan/harf/'
	| 'rujukan/isim/'
	| 'rujukan/kata-tanya/'
	| 'rujukan/bacaan-shalat/'
	| 'kaidah/klausa/'
	| 'kaidah/kalimat/'
	| 'kaidah/peta-irab/'
	| 'kaidah/frasa/'
	| 'rujukan/'
	| 'sharaf/'
	| 'kosakata/'
	| 'belajar/'
	| 'iqra/'
	| 'latihan/'
	| 'cari/';
export const relatedPagesExist: RelatedPage extends Path ? true : never = true;
import { analyzedText, type AnalysisGroup, type SentenceAnalysis } from './analysis.js';
import { hasApprovingReview, type ReviewRecord } from '#lib/domain/review.js';

export type LessonTrack = 'belajar' | 'iqra';
export type LessonLevel = 'Fondasi' | 'Dasar' | 'Menengah';

type Example = { arabic: string; meaning: string; note?: string };
type Passage = {
	title: string;
	arabicTitle: string;
	glossary?: readonly Pick<Example, 'arabic' | 'meaning'>[];
	paragraphs: readonly { arabic: string; meaning: string; role: string }[];
	/** One array of complete sentence annotations per paragraph, in reading order. */
	analysis?: readonly (readonly SentenceAnalysis[])[];
};
type Exercise = {
	prompt: string;
	arabic?: string;
	answer: string;
};

export type MeaningQuestion = {
	/** Stable across content revisions, never derived from array position. */
	id: string;
	/** A transfer candidate only counts as new on its first answered attempt. */
	kind: 'guided' | 'transfer';
	context: string;
	arabic: string;
	prompt: string;
	choices: readonly [string, string, string];
	correct: 0 | 1 | 2;
	reason: string;
	/** Per-item provenance, checked before publication under ADR-004 D-9. */
	sources: readonly {
		label: string;
		href: string;
		usageType: 'independent-original' | 'adaptation' | 'verbatim';
	}[];
};

export type MeaningPractice = readonly [MeaningQuestion, MeaningQuestion, ...MeaningQuestion[]];

/**
 * KB-06: a short writing task in Arabic. The learner writes outside the site (or in a box that
 * keeps nothing), compares with the sample and scores each rubric criterion for themselves.
 * Only the self-assessment per criterion is stored (an attempt with `selfAssessed: true`); the
 * text the learner types is never stored, exported or sent anywhere (ONBOARDING_SPEC §6).
 */
export type WritingCriterion = {
	/** Stable across content revisions; becomes the evidence item ID. */
	id: string;
	/** One observable statement the learner can answer "sudah" or "belum" to. */
	text: string;
};

export type WritingTask = {
	/** Stable across content revisions, never derived from array position. */
	id: string;
	kind: 'ringkasan' | 'deskriptif' | 'naratif';
	title: string;
	/** The assignment in Indonesian: situation, what to write, how long. */
	prompt: string;
	/** For a summary task: the short Arabic text to summarise. */
	source?: { arabic: string; meaning: string };
	/** Words the learner may use, each with its meaning. */
	words: readonly { arabic: string; meaning: string }[];
	/** Sentence frames the learner may complete or copy the pattern of. */
	frames: readonly { arabic: string; meaning: string }[];
	/** A model answer written by the project; one of several possible answers. */
	sample: { arabic: string; meaning: string; note: string };
	criteria: readonly [WritingCriterion, WritingCriterion, ...WritingCriterion[]];
	sources: MeaningQuestion['sources'];
};

export type Lesson = {
	id: string;
	slug: string;
	revision: number;
	level: LessonLevel;
	title: string;
	goal: string;
	minutes: number;
	competencies: readonly string[];
	track: LessonTrack;
	register: 'msa' | 'classical' | 'script';
	reviewStatus: 'draft' | 'approved';
	reviews?: readonly ReviewRecord[];
	references: readonly { label: string; href: string }[];
	intro: string;
	examples: readonly Example[];
	patterns: readonly string[];
	passage?: Passage;
	analysis?: readonly AnalysisGroup[];
	analysisGlossary?: GlossaryText;
	meaningPractice?: MeaningPractice;
	/** KB-06: writing tasks with a rubric and a self-assessment per criterion. */
	writing?: readonly [WritingTask, ...WritingTask[]];
	/** Explicit, source-backed self-check subset of the existing exercises. */
	selfChecks?: readonly {
		id: string;
		exerciseIndex: number;
		competencyIds: readonly string[];
		skill: EvidenceSkill;
	}[];
	exercises: readonly Exercise[];
	related?: readonly { label: string; path: `${RelatedPage}#${string}` }[];
};

export type LessonSummary = Pick<Lesson, 'id' | 'slug' | 'title' | 'goal' | 'minutes' | 'level'>;

export const LESSON_LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/';

export function validateLessons(lessons: readonly Lesson[]) {
	const ids = new Set<string>();
	const paths = new Set<string>();

	for (const lesson of lessons) {
		const path = `${lesson.track}/${lesson.slug}`;
		if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(lesson.slug) || paths.has(path) || ids.has(lesson.id)) {
			throw new Error(`Invalid or duplicate lesson: ${lesson.id} (${path})`);
		}
		paths.add(path);
		ids.add(lesson.id);

		if (
			!Number.isInteger(lesson.revision) ||
			lesson.revision < 1 ||
			!Number.isInteger(lesson.minutes) ||
			lesson.minutes < 1 ||
			!lesson.competencies.length ||
			!lesson.references.length ||
			!lesson.exercises.length ||
			!lesson.patterns.length ||
			!(lesson.examples.length || lesson.passage?.paragraphs.length || lesson.analysis?.length) ||
			lesson.references.some(({ href }) => !href.startsWith('https://'))
		) {
			throw new Error(`Incomplete lesson: ${lesson.id}`);
		}

		const practice = lesson.meaningPractice;
		if (
			practice &&
			(new Set(practice.map(({ id }) => id)).size !== practice.length ||
				new Set(practice.map(({ arabic }) => arabic.normalize('NFC'))).size !== practice.length ||
				practice.some(
					({ id, kind }) =>
						!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || (kind !== 'guided' && kind !== 'transfer')
				) ||
				practice.some(
					({ arabic, context, prompt, choices, correct, reason, sources }) =>
						![arabic, context, prompt, reason, ...choices].every((text) => text.trim()) ||
						new Set(choices).size !== choices.length ||
						!choices[correct] ||
						!sources.length ||
						sources.some((source) => !source.label.trim() || !source.href.startsWith('https://'))
				))
		) {
			throw new Error(`Invalid meaning practice: ${lesson.id}`);
		}

		for (const task of lesson.writing ?? []) {
			if (
				!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(task.id) ||
				![task.title, task.prompt, task.sample.arabic, task.sample.meaning, task.sample.note].every(
					(text) => text.trim()
				) ||
				!task.words.length ||
				!task.frames.length ||
				!task.sources.length ||
				task.sources.some(
					(source) => !source.label.trim() || !source.href.startsWith('https://')
				) ||
				task.criteria.some(
					(criterion) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(criterion.id) || !criterion.text.trim()
				) ||
				new Set(task.criteria.map((criterion) => criterion.id)).size !== task.criteria.length ||
				(task.kind === 'ringkasan' && !task.source?.arabic.trim())
			) {
				throw new Error(`Invalid writing task: ${lesson.id} (${task.id})`);
			}
		}
		const writingIds = (lesson.writing ?? []).flatMap((task) => [
			task.id,
			...task.criteria.map((criterion) => criterion.id)
		]);
		if (new Set(writingIds).size !== writingIds.length) {
			throw new Error(`Duplicate writing ID: ${lesson.id}`);
		}

		if (
			lesson.selfChecks?.some(
				(check) =>
					!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(check.id) ||
					!Number.isSafeInteger(check.exerciseIndex) ||
					check.exerciseIndex < 0 ||
					check.exerciseIndex >= lesson.exercises.length ||
					!check.competencyIds.length ||
					check.competencyIds.some((id) => !lesson.competencies.includes(id))
			) ||
			new Set(lesson.selfChecks?.map((item) => item.id)).size !== (lesson.selfChecks?.length ?? 0)
		) {
			throw new Error(`Invalid self checks: ${lesson.id}`);
		}

		for (const group of lesson.analysis ?? []) {
			validateSentences(group.sentences, `${lesson.id} (${group.heading})`);
		}

		const passage = lesson.passage;
		if (passage?.analysis) {
			if (passage.analysis.length !== passage.paragraphs.length) {
				throw new Error(`Incomplete paragraph coverage: ${lesson.id}`);
			}
			for (const [i, paragraph] of passage.paragraphs.entries()) {
				const sentences = passage.analysis[i] ?? [];
				const location = `${lesson.id} (paragraph ${i + 1})`;
				validateSentences(sentences, location);
				const source = paragraph.arabic.normalize('NFC').split(/(?<=[.!؟])\s+/u);
				const analyzed = sentences.map((sentence) => analyzedText(sentence).normalize('NFC'));
				if (source.length !== analyzed.length || source.some((text, j) => text !== analyzed[j])) {
					throw new Error(`Incomplete sentence or word coverage: ${location}`);
				}
			}
		}

		if (
			lesson.reviewStatus === 'approved' &&
			(!hasApprovingReview(lesson.reviews, 'arabic_teacher') ||
				(lesson.register === 'classical' && !hasApprovingReview(lesson.reviews, 'ustadz')))
		) {
			throw new Error(`Missing approval for lesson: ${lesson.id}`);
		}
	}
}

function validateSentences(sentences: readonly SentenceAnalysis[], location: string) {
	if (
		!sentences.length ||
		sentences.some(
			(sentence) =>
				!sentence.structure.trim() ||
				!sentence.translation.trim() ||
				!sentence.words.length ||
				sentence.words.some((word) => word.some((field) => !field.trim()))
		)
	) {
		throw new Error(`Incomplete word analysis: ${location}`);
	}
}
