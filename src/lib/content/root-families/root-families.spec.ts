import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL_ROOTS, wiktionaryRootTitle } from '#lib/domain/roots/pilot-roots.js';
import { MAX_QUOTE_LENGTH, validateRootFamilies } from '#lib/domain/roots/validate.js';
import { plainText } from '#lib/domain/roots/wiktionary.js';
import { rootFamilies, rootFamilyByRoot } from './index.js';
import {
	WIKTIONARY_LEMMA_REVISIONS,
	WIKTIONARY_REVISIONS,
	type LemmaSlug,
	type RootSlug
} from './sources.js';

const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as {
	sources: { id: string }[];
};
const manifest = JSON.parse(
	readFileSync('data/third-party/wiktionary-roots/manifest.json', 'utf8')
) as {
	metas: Record<string, { root: string; title: string; revisionId: number }>;
	lemmas: Record<string, { title: string; file: string; revisionId: number; sha256: string }[]>;
};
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

/** A synthetic root (three identical letters, no Arabic word has it): never curated, so these tests do not break when a wave adds a real root. */
const SYNTHETIC_ROOT = 'ظظظ';

describe('curated root families', () => {
	it('pass the validator', () => {
		expect(validateRootFamilies(rootFamilies, sourceIds)).toEqual([]);
	});

	it('cover each listed root once (pilot, KA-05 waves 1 to 4, DZ-03), with the slug of the list', () => {
		for (const { root, slug } of ALL_ROOTS) {
			const family = rootFamilies.find((item) => item.root === root);
			expect(family?.slug, root).toBe(slug);
		}
		expect(rootFamilies.length).toBe(ALL_ROOTS.length);
	});

	it('records the Wiktionary revision that the manifest stores', () => {
		for (const { root, slug, appendix } of ALL_ROOTS) {
			const meta = manifest.metas[slug];
			if (appendix === false) {
				// no appendix page: nothing stored, nothing to cite
				expect(meta, root).toBeUndefined();
				expect(WIKTIONARY_REVISIONS, root).not.toHaveProperty(slug);
				continue;
			}
			expect(meta?.title).toBe(wiktionaryRootTitle(root));
			expect(meta?.revisionId).toBe(WIKTIONARY_REVISIONS[slug as RootSlug]);
		}
	});

	it('stores the Wiktionary entries listed under `lemmas`, with their revisions and checksums', () => {
		for (const { root, slug, lemmas } of ALL_ROOTS) {
			if (!lemmas) {
				expect(manifest.lemmas[slug], root).toBeUndefined();
				continue;
			}
			const stored = manifest.lemmas[slug] ?? [];
			expect(
				stored.map((meta) => meta.title),
				root
			).toEqual([...lemmas]);
			for (const meta of stored) {
				const file = `data/third-party/wiktionary-roots/${meta.file}`;
				expect(createHash('sha256').update(readFileSync(file)).digest('hex'), file).toBe(
					meta.sha256
				);
				expect(
					(WIKTIONARY_LEMMA_REVISIONS[slug as LemmaSlug] as Record<string, number>)[meta.title],
					file
				).toBe(meta.revisionId);
			}
		}
	});

	it('labels no gloss as a modern sense and keeps a modern-register branch to its sources', () => {
		for (const family of rootFamilies) {
			for (const branch of family.branches) {
				expect(branch.glossId ?? '', branch.id).not.toMatch(/arti modern|modern sense/iu);
				if (branch.register === 'msa' && branch.confidence === 'high') {
					const families = new Set(
						branch.sources.map((source) =>
							source.sourceId === 'wiktionary' || source.sourceId === 'wiktionary-roots'
								? 'wiktionary'
								: source.sourceId
						)
					);
					expect(
						families.size,
						`${branch.id}: high confidence needs two source families`
					).toBeGreaterThan(1);
				}
			}
		}
	});

	it('finds a family by letters with or without spaces', () => {
		expect(rootFamilyByRoot('غ ف ر')?.slug).toBe('ghfr');
		expect(rootFamilyByRoot('غفر')?.slug).toBe('ghfr');
		expect(rootFamilyByRoot(SYNTHETIC_ROOT)).toBeUndefined();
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
				const listed = ALL_ROOTS.find((item) => item.root === family.root);
				const hasAppendix = listed?.appendix !== false;
				const storedLemmas = manifest.lemmas[family.slug] ?? [];
				for (const ref of refs) {
					if (ref.sourceId === 'lane') {
						expect(laneEntry(family.root, ref.locator), ref.locator).toBeTruthy();
					} else if (ref.sourceId === 'wiktionary-roots') {
						const lemma = /^Wiktionary, entri (\S+), rev\. (\d+)(?:, |$)/u.exec(ref.locator);
						if (lemma) {
							const meta = storedLemmas.find((item) => item.title === lemma[1]);
							expect(meta?.revisionId, ref.locator).toBe(Number(lemma[2]));
						} else {
							expect(hasAppendix, `${ref.locator}: this root has no appendix page`).toBe(true);
							expect(ref.locator.startsWith(`${title}, rev. `), ref.locator).toBe(true);
						}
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
				const file = `data/third-party/wiktionary-roots/${family.slug}.wikitext`;
				const wikitext = existsSync(file) ? readFileSync(file, 'utf8') : undefined;
				for (const quote of family.core.quotes) {
					expect(quote.text.length).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
					if (quote.sourceId === 'lane') {
						expect(laneEntry(family.root, quote.locator)?.text, quote.text).toContain(quote.text);
					} else if (quote.sourceId === 'wiktionary-roots') {
						expect(wikitext, `${quote.text}: no appendix page stored`).toBeDefined();
						expect(plainText(wikitext ?? ''), quote.text).toContain(quote.text);
					}
				}
			});
		}
	});
});
