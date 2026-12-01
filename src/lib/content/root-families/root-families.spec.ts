import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL_ROOTS, wiktionaryRootTitle } from '#lib/domain/roots/pilot-roots.js';
import { MAX_QUOTE_LENGTH, validateRootFamilies } from '#lib/domain/roots/validate.js';
import { plainText } from '#lib/domain/roots/wiktionary.js';
import { rootFamilies, rootFamilyByRoot } from './index.js';
import { WIKTIONARY_REVISIONS, type RootSlug } from './sources.js';

const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as {
	sources: { id: string }[];
};
const manifest = JSON.parse(
	readFileSync('data/third-party/wiktionary-roots/manifest.json', 'utf8')
) as { metas: Record<string, { root: string; title: string; revisionId: number }> };
const laneData = JSON.parse(readFileSync('data/third-party/lane/root-articles.json', 'utf8')) as {
	roots: Record<string, { entries: { locator: string; text: string }[] }[]>;
};
const formI = JSON.parse(readFileSync('data/wiktionary/verbs-form-i.json', 'utf8')) as {
	verbs: { id: string }[];
};
const mazid = JSON.parse(readFileSync('data/wiktionary/verbs-mazid.json', 'utf8')) as {
	verbs: { id: string }[];
};

const sourceIds = new Set(registry.sources.map((source) => source.id));
const laneEntry = (root: string, locator: string) =>
	laneData.roots[root]?.flatMap((article) => article.entries).find((e) => e.locator === locator);
const verbIds = new Set([...formI.verbs, ...mazid.verbs].map((verb) => verb.id));

describe('curated root families', () => {
	it('pass the validator', () => {
		expect(validateRootFamilies(rootFamilies, sourceIds)).toEqual([]);
	});

	it('cover each listed root once (pilot and KA-05 wave 1), with the slug of the list', () => {
		for (const { root, slug } of ALL_ROOTS) {
			const family = rootFamilies.find((item) => item.root === root);
			expect(family?.slug, root).toBe(slug);
		}
		expect(rootFamilies.length).toBe(ALL_ROOTS.length);
	});

	it('records the Wiktionary revision that the manifest stores', () => {
		for (const { root, slug } of ALL_ROOTS) {
			const meta = manifest.metas[slug];
			expect(meta?.title).toBe(wiktionaryRootTitle(root));
			expect(meta?.revisionId).toBe(WIKTIONARY_REVISIONS[slug as RootSlug]);
		}
	});

	it('finds a family by letters with or without spaces', () => {
		expect(rootFamilyByRoot('غ ف ر')?.slug).toBe('ghfr');
		expect(rootFamilyByRoot('غفر')?.slug).toBe('ghfr');
		expect(rootFamilyByRoot('ضرب')).toBeUndefined();
	});

	describe('every cited locator exists in the stored data', () => {
		for (const family of rootFamilies) {
			const refs = [
				...family.core.quotes,
				...family.branches.flatMap((branch) => [
					...branch.sources,
					...(branch.kindEvidence ? [branch.kindEvidence] : [])
				])
			];
			it(`${family.root}`, () => {
				const title = wiktionaryRootTitle(family.root);
				for (const ref of refs) {
					if (ref.sourceId === 'lane') {
						expect(laneEntry(family.root, ref.locator), ref.locator).toBeTruthy();
					} else if (ref.sourceId === 'wiktionary-roots') {
						expect(ref.locator.startsWith(`${title}, rev. `), ref.locator).toBe(true);
					} else if (ref.sourceId === 'wiktionary') {
						expect(verbIds.has(ref.locator.split('#')[1] ?? ''), ref.locator).toBe(true);
					} else if (ref.sourceId === 'maqayis') {
						expect(ref.locator).toMatch(/^jld\. \d+ hlm\. \d+ \(/u);
						expect(
							ref.locator.endsWith(`entri ${family.root}`) ||
								ref.locator.endsWith(`, akar ${family.root}`),
							ref.locator
						).toBe(true);
					} else {
						expect.unreachable(`unexpected source ${ref.sourceId}`);
					}
				}
			});

			it(`${family.root}: English quotes are verbatim from the stored source`, () => {
				const wikitext = readFileSync(
					`data/third-party/wiktionary-roots/${family.slug}.wikitext`,
					'utf8'
				);
				for (const quote of family.core.quotes) {
					expect(quote.text.length).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
					if (quote.sourceId === 'lane') {
						expect(laneEntry(family.root, quote.locator)?.text, quote.text).toContain(quote.text);
					} else if (quote.sourceId === 'wiktionary-roots') {
						expect(plainText(wikitext), quote.text).toContain(quote.text);
					}
				}
			});
		}
	});
});
