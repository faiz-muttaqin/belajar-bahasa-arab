import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tasybihOpenPageUrls } from './balaghah-tasybih.js';
import { ajurrumiyyahUrl, qatrUrl } from './annotation-builders.js';
import { clauseRules } from './clause-rules.js';
import { formalLemmas, formalLemmaUrl, formalReadingGrammarUrls } from './formal-readings.js';
import { clauseReferences } from './clause-sources.js';
import { masdarGrammarSource } from './masdar-lessons.js';
import { nisbahSources } from './nisbah-lessons.js';
import { amalSources } from './participle-amal.js';
import { angkaWaktuLibretextsUrl } from './lessons/angka-waktu.js';
import { participleSources } from './participle-lessons.js';
import { phraseRules } from './phrase-rules.js';
import { allSentenceRules } from './sentence-rules-extended.js';

/** OER-04: every open-licence page that a lesson cites needs a per-page licence note. */
const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as {
	pages: { id: string; url: string; usedBy: string[]; license: string; checkedOn: string }[];
};
const OPEN_HOSTS = ['human.libretexts.org', 'ar.wikipedia.org', 'ar.wikisource.org'];
const key = (url: string) => decodeURIComponent(url).replace(/\/$/, '');
const noted = new Set(registry.pages.map((page) => key(page.url)));

const cited: [string, string][] = [
	...participleSources.map((s) => ['participle', s.url] as [string, string]),
	...amalSources.map((s) => ['amal', s.url] as [string, string]),
	['masdar', masdarGrammarSource.href],
	['lesson:angka-waktu', angkaWaktuLibretextsUrl],
	...phraseRules.flatMap((rule) =>
		rule.sources.map((source) => [`frasa-rule:${rule.id}`, source.url] as [string, string])
	),
	...allSentenceRules.flatMap((rule) =>
		rule.sources.map((source) => [`kalimat-rule:${rule.id}`, source.url] as [string, string])
	),
	...Object.entries(nisbahSources).map(([id, s]) => [`nisbah:${id}`, s.href] as [string, string]),
	...tasybihOpenPageUrls.map(({ id, url }) => [`balaghah-tasybih:${id}`, url] as [string, string]),
	['annotation:ajurrumiyyah', ajurrumiyyahUrl],
	['annotation:qatr', qatrUrl],
	...formalReadingGrammarUrls.map((url) => ['bacaan-dokumen:tata-bahasa', url] as [string, string]),
	...Object.entries(formalLemmas).map(
		([id, lemma]) => [`bacaan-dokumen:${id}`, formalLemmaUrl(lemma.page)] as [string, string]
	),
	...clauseRules.flatMap((rule) =>
		rule.sources.map((ref) => [`klausa-rule:${rule.id}`, ref.url] as [string, string])
	),
	...Object.entries(clauseReferences).flatMap(([id, refs]) =>
		refs.map((ref) => [`klausa:${id}`, ref.url] as [string, string])
	)
];

describe('per-page licence notes in the source registry', () => {
	it('covers every cited LibreTexts, Wikipedia, Wikisource and Wiktionary page', () => {
		const open = cited.filter(([, url]) => {
			const host = new URL(url).hostname;
			return OPEN_HOSTS.includes(host) || host.endsWith('wiktionary.org');
		});
		expect(open.length).toBeGreaterThan(15);
		const missing = open
			.filter(([, url]) => !noted.has(key(url)))
			.map(([id, url]) => `${id} ${url}`);
		expect(missing).toEqual([]);
	});

	it('does not note a page that nothing cites', () => {
		const citedKeys = new Set(cited.map(([, url]) => key(url)));
		const stale = registry.pages.filter((page) => !citedKeys.has(key(page.url))).map((p) => p.id);
		expect(stale).toEqual([]);
	});

	it('lists a licence and a check date for each page', () => {
		for (const page of registry.pages) {
			expect(page.license, page.id).toMatch(/CC BY/);
			expect(page.checkedOn, page.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(page.usedBy.length, page.id).toBeGreaterThan(0);
		}
	});
});
