import { stripHarakat } from '#lib/domain/arabic/harakat.js';
import { groupOfTable } from '#lib/content/reference-groups.js';
import { KAIDAH_STAGE_LABELS, type KaidahPage } from '#lib/content/kaidah-competencies.js';
import type { Catalog } from './types.js';
import type { SharafEntry } from '#lib/domain/sharaf/lexicon.js';
import { QURAN_GROUPS } from '#lib/domain/vocabulary/types.js';
import { rootFamilies } from '#lib/content/root-families/index.js';
import { WORD_KIND_LABELS } from '#lib/domain/roots/types.js';

export const searchKinds = {
	word: 'Kamus',
	lesson: 'Pelajaran',
	exercise: 'Latihan',
	reference: 'Jenis kata',
	akar: 'Keluarga akar',
	kaidah: 'Kaidah'
} as const;

export type SearchKind = keyof typeof searchKinds;
type LessonLink = `${'belajar' | 'iqra'}/${string}/`;
type SearchLink =
	| LessonLink
	| `akar/${string}/`
	| `${KaidahPage}#${string}`
	| `${LessonLink | 'kosakata/' | 'rujukan/fiil/' | 'rujukan/isim/' | 'rujukan/harf/' | 'rujukan/kata-tanya/' | 'rujukan/' | 'sharaf/'}#${string}`;

type Entry = {
	key: string;
	kind: SearchKind;
	href: SearchLink;
	title: string;
	arabic?: string;
	context?: string;
};
type SearchEntry = Entry & { primary: string; arabicKey: string; secondary: string };
const arabicPattern = /\p{Script=Arabic}/u;

function normalize(text: string) {
	// Transliteration marks (ḍ, ā, ṣ) and the ‘ and ’ of “na‘at” are folded away, so “idafah”
	// finds “iḍāfah” and “naat” finds “na‘at”. Both sides of a comparison are folded the same way.
	return stripHarakat(text.normalize('NFKC'))
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.replace(/[‘’ʻʼʿʾ'`]/gu, '')
		.toLowerCase()
		.replace(/[أإآٱ]/gu, 'ا')
		.replace(/ى/gu, 'ي')
		.replace(/ـ/gu, '')
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();
}

function buildEntry(entry: Entry, extra: string[] = []): SearchEntry {
	return {
		...entry,
		primary: normalize(entry.title),
		arabicKey: normalize(entry.arabic ?? ''),
		secondary: normalize([entry.context ?? '', ...extra].join(' '))
	};
}

export function indexCatalog(
	catalog: Catalog,
	sharafEntries: readonly SharafEntry[] = catalog.sharaf ?? []
): SearchEntry[] {
	const entries: SearchEntry[] = [];

	for (const entry of sharafEntries) {
		entries.push(
			buildEntry(
				{
					key: `sharaf:${entry.id}`,
					kind: 'word',
					href: `sharaf/#${entry.id}`,
					title: entry.meaning,
					arabic: entry.lemma,
					context: entry.bab ? `Sharaf · Bab ${entry.bab.number}` : 'Sharaf'
				},
				[
					entry.root ?? '',
					[...(entry.root ?? '')].join(' '),
					...entry.forms.map((form) => form.value)
				]
			)
		);
	}

	for (const word of catalog.vocabulary) {
		entries.push(
			buildEntry(
				{
					key: `vocab:${word.id}`,
					kind: 'word',
					href: `kosakata/#kata-${word.id}`,
					title: word.meaning,
					arabic: word.arabic,
					context: word.quranGroup
						? `Al-Qur’an · ${QURAN_GROUPS[word.quranGroup]}`
						: word.msa
							? `MSA · ${word.msa.wordClass}`
							: word.context
				},
				[
					word.context ?? '',
					word.transliteration ?? '',
					word.transliteration?.normalize('NFD').replace(/\p{M}/gu, '') ?? '',
					word.quranOccurrence?.token ?? '',
					word.msa?.root ?? '',
					word.msa?.plural?.value ?? '',
					word.msa?.feminine ?? '',
					word.msa?.example?.arabic ?? ''
				]
			)
		);
	}

	for (const lesson of catalog.lessons) {
		const href = `${lesson.track}/${lesson.slug}/` as const;
		const passage = lesson.passage;
		const words = [
			...(lesson.analysis ?? []).flatMap((group) => group.sentences),
			...(passage?.analysis ?? []).flat()
		].flatMap((sentence) => sentence.words);
		entries.push(
			buildEntry(
				{
					key: lesson.id,
					kind: 'lesson',
					href,
					title: lesson.title,
					arabic: passage?.arabicTitle,
					context: lesson.goal
				},
				[
					lesson.intro,
					...lesson.patterns,
					passage?.title ?? '',
					...lesson.examples.flatMap(({ arabic, meaning, note }) => [arabic, meaning, note ?? '']),
					...(passage?.paragraphs ?? []).flatMap(({ arabic, meaning, role }) => [
						arabic,
						meaning,
						role
					]),
					...words.flat()
				]
			)
		);

		for (const [index, exercise] of lesson.exercises.entries()) {
			entries.push(
				buildEntry(
					{
						key: `${lesson.id}:exercise:${index}`,
						kind: 'exercise',
						href: `${href}#soal-${index + 1}`,
						title: exercise.prompt,
						arabic: exercise.arabic,
						context: lesson.title
					},
					[exercise.answer]
				)
			);
		}

		const glossary = (passage?.glossary ?? []).map(({ arabic, meaning }) => ({
			arabic,
			meaning,
			context: lesson.title,
			link: href
		}));
		const annotations = words.map(([arabic, meaning, kind, sharaf, nahwu]) => ({
			arabic,
			meaning,
			context: `${kind} · ${lesson.title}`,
			link: `${href}#bedah-kalimat` as const,
			extra: [sharaf, nahwu]
		}));
		const seen = new Set<string>();
		for (const [index, word] of [...annotations, ...glossary].entries()) {
			const key = `${normalize(word.arabic)}:${normalize(word.meaning)}`;
			if (seen.has(key)) continue;
			seen.add(key);
			entries.push(
				buildEntry(
					{
						key: `${lesson.id}:word:${index}`,
						kind: 'word',
						href: word.link,
						title: word.meaning,
						arabic: word.arabic,
						context: word.context
					},
					'extra' in word ? word.extra : []
				)
			);
		}
	}

	for (const table of catalog.references) {
		const page = (groupOfTable(table.id)?.path ?? 'rujukan/') as
			'rujukan/fiil/' | 'rujukan/isim/' | 'rujukan/harf/' | 'rujukan/kata-tanya/' | 'rujukan/';
		const href = `${page}#${table.id}` as const;
		entries.push(
			buildEntry({
				key: table.id,
				kind: 'reference',
				href,
				title: table.title,
				context: table.caption
			})
		);
		for (const row of table.rows) {
			const arabic = row.cells.arabic ?? row.cells.pattern ?? row.cells.fataha;
			const title = row.cells.meaning ?? row.cells.form ?? table.title;
			const context = row.cells.effect ?? row.explanation ?? table.title;
			entries.push(
				buildEntry(
					{
						key: `${table.id}:${row.id}`,
						kind: 'reference',
						href: `${page}#${table.id}-${row.id}`,
						title,
						arabic,
						context
					},
					[table.title, ...Object.values(row.cells), row.explanation ?? '']
				)
			);
		}
	}

	// KA-04: one result per curated root. The branches are searchable text, not separate results.
	for (const family of rootFamilies) {
		const letters = [...family.root].join(' ');
		entries.push(
			buildEntry(
				{
					key: `akar:${family.slug}`,
					kind: 'akar',
					href: `akar/${family.slug}/`,
					title: family.core.short,
					arabic: letters,
					context: `Keluarga akar · ${family.branches.length} cabang kata`
				},
				[
					family.root,
					family.core.keyAr ?? '',
					...family.branches.flatMap((branch) => [
						branch.lemma,
						branch.glossId ?? '',
						branch.glossEn ?? '',
						WORD_KIND_LABELS[branch.kind]
					])
				]
			)
		);
	}

	// G-06: one result per kaidah, linking to its section. The statement and example words are
	// searchable text only; the card shows the title, the Arabic term and the stage.
	for (const rule of catalog.kaidah ?? []) {
		entries.push(
			buildEntry(
				{
					key: `kaidah:${rule.id}`,
					kind: 'kaidah',
					href: `${rule.page}#${rule.anchor}`,
					title: rule.title,
					arabic: rule.arabicTerm,
					context: KAIDAH_STAGE_LABELS[rule.stage]
				},
				[rule.summary ?? '', rule.statement, ...rule.exampleArabic]
			)
		);
	}

	return entries;
}

function matchScore(field: string, term: string) {
	if (field === term) return 10;
	if (field.startsWith(term)) return 6;
	if (term.length > 1 && field.includes(term)) return 2;
	return field.split(' ').includes(term) ? 2 : 0;
}

export function searchCatalog(index: readonly SearchEntry[], query: string, kind?: SearchKind) {
	const normalized = normalize(query.slice(0, 100));
	if (!normalized) return [];
	const terms = [...new Set(normalized.split(' '))];

	return index
		.flatMap((entry) => {
			if (kind && entry.kind !== kind) return [];
			let score = 0;
			for (const term of terms) {
				const weight = Math.max(
					matchScore(entry.primary, term) * 2,
					matchScore(entry.arabicKey, term) * 3,
					matchScore(entry.secondary, term)
				);
				if (weight === 0) return [];
				score += weight;
			}
			if (entry.primary === normalized || entry.arabicKey === normalized) score += 25;
			if (entry.key.startsWith('vocab:')) score += 1;
			return [{ entry, score }];
		})
		.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'id'))
		.map(({ entry }) => entry);
}

export function hasArabic(text: string) {
	return arabicPattern.test(text);
}
