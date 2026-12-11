import { describe, expect, it } from 'vitest';
import { indexCatalog, searchCatalog } from '#lib/catalog/search.js';
import { rootFamilies, rootFamilyByRoot } from '#lib/content/root-families/index.js';
import {
	isRootCard,
	isRootMap,
	isRootSearchRows,
	normalizeRoot,
	RESERVED_ROOT_SLUGS,
	toRootCard,
	toRootMap,
	toRootSearchRow
} from './card-data.js';
import { previewBranches } from './present.js';
import { WORD_KIND_LABELS } from './types.js';

/** A synthetic root (three identical letters, no Arabic word has it): never curated, so these tests do not break when a wave adds a real root. */
const SYNTHETIC_ROOT = 'ظظظ';

const emptyCatalog = {
	schemaVersion: 1 as const,
	version: 'a'.repeat(64),
	lessons: [],
	vocabulary: [],
	references: []
};

describe('compact root assets (bundle split)', () => {
	it('keeps the card preview identical to the preview of the full family', () => {
		for (const family of rootFamilies) {
			const card = toRootCard(family);
			expect(isRootCard(JSON.parse(JSON.stringify(card))), family.slug).toBe(true);
			for (const lemma of [undefined, ...family.branches.map((branch) => branch.lemma)]) {
				expect(
					previewBranches(card, lemma).map((branch) => branch.id),
					family.slug + ' ' + lemma
				).toEqual(previewBranches(family, lemma).map((branch) => branch.id));
			}
		}
	});

	it('carries the text a card shows and nothing from the long explanations', () => {
		for (const family of rootFamilies) {
			const card = toRootCard(family);
			expect(card.short).toBe(family.core.short);
			expect(card.branches).toHaveLength(family.branches.length);
			const text = JSON.stringify(card);
			expect(text).not.toContain(family.core.id);
			expect(text).not.toContain('quotes');
			expect(text).not.toContain('sources');
		}
	});

	it('maps every root, with or without spaces, to its slug like the full lookup does', () => {
		const { roots } = toRootMap(rootFamilies);
		expect(isRootMap({ schema: 1, roots })).toBe(true);
		expect(Object.keys(roots)).toHaveLength(rootFamilies.length);
		for (const family of rootFamilies) {
			expect(roots[normalizeRoot(family.root)]).toBe(family.slug);
			expect(roots[normalizeRoot([...family.root].join(' '))]).toBe(family.slug);
			expect(rootFamilyByRoot(family.root)?.slug).toBe(family.slug);
		}
		expect(Object.hasOwn(roots, SYNTHETIC_ROOT)).toBe(false);
	});

	it('has unique slugs that cannot collide with the two index files', () => {
		const slugs = rootFamilies.map((family) => family.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const slug of slugs) {
			expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
			expect(RESERVED_ROOT_SLUGS).not.toContain(slug);
		}
	});

	it('finds each root in search by letters, key word, lemma, meaning and kind, as before the split', () => {
		const rows = rootFamilies.map(toRootSearchRow);
		expect(isRootSearchRows(JSON.parse(JSON.stringify({ schema: 1, rows })))).toBe(true);
		const index = indexCatalog(emptyCatalog, [], rows);
		expect(index).toHaveLength(rootFamilies.length);
		for (const family of rootFamilies) {
			const queries = [
				family.root,
				family.core.keyAr,
				family.branches[0]!.lemma,
				family.branches.at(-1)!.glossId,
				WORD_KIND_LABELS[family.branches[0]!.kind]
			].filter((query): query is string => !!query);
			for (const query of queries) {
				const hits = searchCatalog(index, query, 'akar').map((hit) => hit.href);
				expect(hits, family.slug + ' ' + query).toContain(`akar/${family.slug}/`);
			}
		}
	});

	it('without the rows the akar kind is simply empty', () => {
		expect(searchCatalog(indexCatalog(emptyCatalog), 'غفر', 'akar')).toEqual([]);
	});

	it('stays within the size budgets for the files a browser reads', () => {
		const bytes = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).length;
		const cards = rootFamilies.map((family) => bytes(toRootCard(family)));
		const full = rootFamilies.map((family) => bytes(family));
		expect(Math.max(...cards)).toBeLessThanOrEqual(6 * 1024);
		// A card is a small fraction of the root's full data.
		expect(Math.max(...rootFamilies.map((_, i) => cards[i]! / full[i]!))).toBeLessThan(0.3);
		expect(bytes(toRootMap(rootFamilies))).toBeLessThanOrEqual(8 * 1024);
		expect(bytes({ schema: 1, rows: rootFamilies.map(toRootSearchRow) })).toBeLessThanOrEqual(
			220 * 1024
		);
	});

	it('rejects malformed assets', () => {
		expect(
			isRootCard({ schema: 1, slug: 'x', root: 'غفر', short: 'a', branches: [{ id: 1 }] })
		).toBe(false);
		expect(isRootCard(null)).toBe(false);
		expect(isRootMap({ schema: 1, roots: { غفر: 3 } })).toBe(false);
		expect(isRootSearchRows({ schema: 1, rows: [{ slug: 'x' }] })).toBe(false);
	});
});
