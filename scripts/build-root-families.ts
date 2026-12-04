/**
 * KA-02: builds the draft material for root families.
 *
 *   bun scripts/build-root-families.ts            fetch missing pages, parse, write drafts
 *   bun scripts/build-root-families.ts --refresh  fetch every page again
 *   bun scripts/build-root-families.ts --offline  parse the stored wikitext only (used by CI)
 *   bun scripts/build-root-families.ts --roots غفر,كتب
 *
 * Fetches `Appendix:Arabic roots/<root with spaces>` through the MediaWiki API
 * (action=parse&prop=wikitext), politely (one request at a time, a pause between them, a generic
 * User-Agent, no personal data). Raw wikitext goes to data/third-party/wiktionary-roots/ with
 * attribution (CC BY-SA 4.0); parsed drafts go to data/roots/wiktionary-drafts.json. Nothing here
 * is published as curated content: see src/lib/content/root-families/.
 * Roots marked `appendix: false` in pilot-roots.ts have no such page and are skipped here; roots with
 * `lemmas` also get the Wiktionary entries of those words (lemmas/<slug>-<n>.wikitext, same licence).
 * Run `bunx prettier --write data/roots` afterwards: `bun run lint` checks the formatting of the drafts.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import {
	ALL_ROOTS,
	APPENDIX_ROOTS,
	lemmaFile,
	wiktionaryRootTitle
} from '../src/lib/domain/roots/pilot-roots.js';
import { draftBranches, parseRootPage } from '../src/lib/domain/roots/wiktionary.js';

const RAW_DIR = 'data/third-party/wiktionary-roots';
const DRAFTS = 'data/roots/wiktionary-drafts.json';
const USER_AGENT = 'arabic-learning-research/1.0';
const PAUSE_MS = 2500;
const API = 'https://en.wiktionary.org/w/api.php';

const args = process.argv.slice(2);
const refresh = args.includes('--refresh');
const offline = args.includes('--offline');
const rootsArg = args[args.indexOf('--roots') + 1];
const requested = args.includes('--roots') && rootsArg ? new Set(rootsArg.split(',')) : null;
const roots = APPENDIX_ROOTS.filter((item) => !requested || requested.has(item.root));

type LemmaMeta = {
	title: string;
	url: string;
	file: string;
	revisionId: number;
	fetchedOn: string;
	sha256: string;
};
type Meta = {
	root: string;
	slug: string;
	title: string;
	url: string;
	revisionId: number;
	fetchedOn: string;
	sha256: string;
};
const manifestPath = `${RAW_DIR}/manifest.json`;
const manifest: { metas: Record<string, Meta>; lemmas?: Record<string, LemmaMeta[]> } = existsSync(
	manifestPath
)
	? JSON.parse(readFileSync(manifestPath, 'utf8'))
	: { metas: {} };
manifest.lemmas ??= {};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchPage(title: string): Promise<{ wikitext: string; revisionId: number }> {
	const url = `${API}?${new URLSearchParams({
		action: 'parse',
		page: title,
		prop: 'wikitext|revid',
		format: 'json',
		formatversion: '2'
	})}`;
	for (let attempt = 1; attempt <= 4; attempt++) {
		const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
		const text = await response.text();
		try {
			const body = JSON.parse(text) as {
				parse?: { wikitext: string; revid: number };
				error?: { code: string; info: string };
			};
			if (body.parse) return { wikitext: body.parse.wikitext, revisionId: body.parse.revid };
			if (body.error?.code === 'missingtitle') throw new Error(`no such page: ${title}`);
		} catch (error) {
			if (error instanceof Error && error.message.startsWith('no such page')) throw error;
		}
		await sleep(PAUSE_MS * attempt * 2); // transient empty or rate-limited answer
	}
	throw new Error(`could not fetch ${title}`);
}

mkdirSync(RAW_DIR, { recursive: true });
mkdirSync('data/roots', { recursive: true });

if (!offline) {
	let first = true;
	for (const { root, slug } of roots) {
		const file = `${RAW_DIR}/${slug}.wikitext`;
		if (!refresh && existsSync(file) && manifest.metas[slug]) continue;
		if (!first) await sleep(PAUSE_MS);
		first = false;
		const title = wiktionaryRootTitle(root);
		const { wikitext, revisionId } = await fetchPage(title);
		writeFileSync(file, wikitext.endsWith('\n') ? wikitext : wikitext + '\n');
		manifest.metas[slug] = {
			root,
			slug,
			title,
			url: `https://en.wiktionary.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`,
			revisionId,
			fetchedOn: new Date().toISOString().slice(0, 10),
			sha256: createHash('sha256').update(readFileSync(file)).digest('hex')
		};
		console.log(`fetched ${title} (revision ${revisionId})`);
	}
	// Wiktionary entries of single words, for roots whose Lane article is too short (see `lemmas`).
	mkdirSync(`${RAW_DIR}/lemmas`, { recursive: true });
	for (const { root, slug, lemmas } of ALL_ROOTS) {
		if (!lemmas || (requested && !requested.has(root))) continue;
		for (const [index, title] of lemmas.entries()) {
			const file = lemmaFile(slug, index);
			const stored = manifest.lemmas![slug] ?? [];
			if (!refresh && existsSync(`${RAW_DIR}/${file}`) && stored.some((meta) => meta.file === file))
				continue;
			if (!first) await sleep(PAUSE_MS);
			first = false;
			const { wikitext, revisionId } = await fetchPage(title);
			writeFileSync(`${RAW_DIR}/${file}`, wikitext.endsWith('\n') ? wikitext : wikitext + '\n');
			const meta: LemmaMeta = {
				title,
				url: `https://en.wiktionary.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`,
				file,
				revisionId,
				fetchedOn: new Date().toISOString().slice(0, 10),
				sha256: createHash('sha256')
					.update(readFileSync(`${RAW_DIR}/${file}`))
					.digest('hex')
			};
			manifest.lemmas![slug] = [...stored.filter((item) => item.file !== file), meta].sort((a, b) =>
				a.file.localeCompare(b.file)
			);
			console.log(`fetched ${title} (revision ${revisionId})`);
		}
	}
	writeFileSync(
		manifestPath,
		JSON.stringify(
			{ schema: 1, license: 'CC BY-SA 4.0', metas: manifest.metas, lemmas: manifest.lemmas },
			null,
			'\t'
		) + '\n'
	);
}

const drafts: Record<string, unknown> = {};
for (const { root, slug } of APPENDIX_ROOTS) {
	const meta = manifest.metas[slug];
	const file = `${RAW_DIR}/${slug}.wikitext`;
	if (!meta || !existsSync(file)) {
		console.warn(`skip ${root}: no stored wikitext`);
		continue;
	}
	const wikitext = readFileSync(file, 'utf8');
	if (createHash('sha256').update(wikitext).digest('hex') !== meta.sha256)
		throw new Error(`${file} does not match the manifest checksum`);
	const page = parseRootPage(wikitext);
	drafts[root] = {
		slug,
		page: meta.title,
		revisionId: meta.revisionId,
		core: page.core,
		verbForms: page.verbForms,
		references: page.references,
		branches: draftBranches(root, page)
	};
}
writeFileSync(
	DRAFTS,
	JSON.stringify(
		{
			schema: 1,
			note: 'Draft branches parsed from Wiktionary appendix pages (CC BY-SA 4.0, see data/third-party/wiktionary-roots/README.md). Not curated: every kind is only the classifier’s candidate list.',
			roots: drafts
		},
		null,
		'\t'
	) + '\n'
);
console.log(`wrote ${DRAFTS} for ${Object.keys(drafts).length} roots`);
