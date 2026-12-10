/**
 * Compact views of the root families for the browser. The full curated data (about 1.25 MB) is
 * only read at build time: by the `/akar/` pages, which become static HTML, and by the endpoints
 * that write these views as static JSON under `data/akar/`. Pure TypeScript: no UI, no storage.
 *
 *   data/akar/roots.json     root letters to slug, so a card knows whether a root is curated
 *   data/akar/<slug>.json    one RootCard: the core sentence and the branches a card shows
 *   data/akar/search.json    one RootSearchRow per root, for /cari/
 */
import { WORD_KIND_LABELS, type RootBranch, type RootFamily, type WordKind } from './types.js';

export const ROOT_MAP_PATH = 'data/akar/roots.json';
export const ROOT_SEARCH_PATH = 'data/akar/search.json';
export const rootCardPath = (slug: string) => `data/akar/${slug}.json`;
/** File names taken by the two index files; a root may not use them as its slug. */
export const RESERVED_ROOT_SLUGS: readonly string[] = ['roots', 'search'];

/** Letters with or without spaces ('غ ف ر' and 'غفر' are the same root). */
export const normalizeRoot = (root: string) => [...root.replace(/\s+/gu, '')].join('');

export type RootCardBranch = Pick<RootBranch, 'id' | 'lemma' | 'kind' | 'glossId' | 'glossEn'>;
export type RootCard = {
	schema: 1;
	slug: string;
	root: string;
	/** One Indonesian sentence: the core meaning. */
	short: string;
	branches: RootCardBranch[];
};
export type RootMap = { schema: 1; roots: Record<string, string> };
export type RootSearchRow = {
	slug: string;
	root: string;
	short: string;
	keyAr?: string;
	count: number;
	/** The kinds that occur, so a search for “maṣdar” still finds the root. */
	kinds: WordKind[];
	/** Lemmas and meanings of the branches; searchable text only. */
	terms: string[];
};
export type RootListingRow = Pick<RootSearchRow, 'slug' | 'root' | 'short' | 'count'>;

export const toRootCard = (family: RootFamily): RootCard => ({
	schema: 1,
	slug: family.slug,
	root: family.root,
	short: family.core.short,
	branches: family.branches.map(({ id, lemma, kind, glossId, glossEn }) => ({
		id,
		lemma,
		kind,
		glossId,
		glossEn
	}))
});

export const toRootMap = (families: readonly RootFamily[]): RootMap => ({
	schema: 1,
	roots: Object.fromEntries(families.map((family) => [normalizeRoot(family.root), family.slug]))
});

export const toRootListingRow = (family: RootFamily): RootListingRow => ({
	slug: family.slug,
	root: family.root,
	short: family.core.short,
	count: family.branches.length
});

export function toRootSearchRow(family: RootFamily): RootSearchRow {
	const kinds = [...new Set(family.branches.map((branch) => branch.kind))];
	return {
		...toRootListingRow(family),
		keyAr: family.core.keyAr,
		kinds,
		terms: family.branches.flatMap((branch) => [
			branch.lemma,
			...(branch.glossId ? [branch.glossId] : []),
			...(branch.glossEn ? [branch.glossEn] : [])
		])
	};
}

/** The text a root contributes to search, besides its title: same set as before the split. */
export const rootSearchText = (row: RootSearchRow) => [
	row.root,
	row.keyAr ?? '',
	...row.terms,
	...row.kinds.map((kind) => WORD_KIND_LABELS[kind] ?? '')
];

const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0;

export function isRootCard(value: unknown): value is RootCard {
	const card = value as RootCard | null;
	return (
		!!card &&
		card.schema === 1 &&
		isText(card.slug) &&
		isText(card.root) &&
		isText(card.short) &&
		Array.isArray(card.branches) &&
		card.branches.every(
			(branch) =>
				!!branch &&
				isText(branch.id) &&
				isText(branch.lemma) &&
				isText(branch.kind) &&
				(branch.glossId === undefined || typeof branch.glossId === 'string') &&
				(branch.glossEn === undefined || typeof branch.glossEn === 'string')
		)
	);
}

export function isRootMap(value: unknown): value is RootMap {
	const map = value as RootMap | null;
	return (
		!!map &&
		map.schema === 1 &&
		!!map.roots &&
		typeof map.roots === 'object' &&
		Object.values(map.roots).every(isText)
	);
}

export function isRootSearchRows(value: unknown): value is { schema: 1; rows: RootSearchRow[] } {
	const data = value as { schema: number; rows: RootSearchRow[] } | null;
	return (
		!!data &&
		data.schema === 1 &&
		Array.isArray(data.rows) &&
		data.rows.every(
			(row) =>
				!!row &&
				isText(row.slug) &&
				isText(row.root) &&
				isText(row.short) &&
				Number.isSafeInteger(row.count) &&
				Array.isArray(row.kinds) &&
				Array.isArray(row.terms) &&
				row.terms.every((term) => typeof term === 'string')
		)
	);
}
