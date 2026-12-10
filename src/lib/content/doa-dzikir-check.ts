/**
 * DZ-01/DZ-02: loads the pinned dalil sources and checks the readings against them.
 * Server and test side only (reads files with node:fs); page components never import this
 * module, so the validator and the source texts stay out of the client bundle.
 */
import { readFileSync } from 'node:fs';
import { rootFamilyBySlug } from '#lib/content/root-families/index.js';
import { publishable, validateSupplications, type RootLookup } from '#lib/domain/dalil/validate.js';
import type { DalilSources, SourceAyah, SourceHadith } from '#lib/domain/dalil/types.js';
import { supplications } from './doa-dzikir.js';

export const rootLookup: RootLookup = (slug) => {
	const family = rootFamilyBySlug(slug);
	return family ? { root: family.root, lemmas: family.branches.map((b) => b.lemma) } : undefined;
};

export function loadDalilSources(): DalilSources & { tanzilCopyright: string[] } {
	const hadith = JSON.parse(readFileSync('data/third-party/hadith-api/hadith.json', 'utf8')) as {
		hadiths: SourceHadith[];
	};
	const quran = JSON.parse(readFileSync('data/third-party/tanzil/quran.json', 'utf8')) as {
		ayat: SourceAyah[];
		copyright: string[];
	};
	return { hadith: hadith.hadiths, quran: quran.ayat, tanzilCopyright: quran.copyright };
}

export function checkSupplications() {
	const sources = loadDalilSources();
	const issues = validateSupplications(supplications, sources, rootLookup);
	return { sources, issues, shown: publishable(supplications, issues) };
}
