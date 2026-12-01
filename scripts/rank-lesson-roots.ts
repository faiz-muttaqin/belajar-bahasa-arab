/**
 * KA-05: ranks the roots that the lesson and vocabulary text uses but that have no root family yet.
 *
 *   bun scripts/rank-lesson-roots.ts            write data/roots/ka05-candidates.json
 *   bun scripts/rank-lesson-roots.ts --top 60   how many roots to keep (default 80)
 *
 * Offline and deterministic. It reads every Arabic token in `src/lib/content/` (excluding the root
 * families themselves, specs and the staged sharaf preview), and links a token to a root only when
 * the token equals a recorded form of a verb: past stem from the sharaf lexicon
 * (`static/data/sharaf-lexicon-v1.json`, with its root), or past stem, present stem, verbal noun
 * and participle from the Wiktionary verb extracts in `data/wiktionary/` (Form I and mazid; for
 * mazid verbs the root is the prefix of the entry ID). A token that fits several roots is counted
 * for each and flagged `ambiguous`. This is a ranking aid, not an analysis of the lesson text:
 * the curated list in `src/lib/content/root-families/` is chosen by hand from this ranking.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { stripHarakat } from '../src/lib/domain/arabic/harakat.js';
import { rootFamilies } from '../src/lib/content/root-families/index.js';

const args = process.argv.slice(2);
const topArg = args[args.indexOf('--top') + 1];
const TOP = args.includes('--top') && topArg ? Number(topArg) : 80;

const norm = (text: string) =>
	stripHarakat(text)
		.replace(/[آأإٱ]/gu, 'ا')
		.replace(/ـ/gu, '')
		.replace(/ى/gu, 'ي');

type Lexicon = { verbs: [string, string, ...unknown[]][] };
type WiktVerb = {
	id: string;
	ar: string;
	nonPast?: string;
	verbalNouns?: string[];
	activeParticiple?: string;
	passiveParticiple?: string;
};

const lexicon = JSON.parse(readFileSync('static/data/sharaf-lexicon-v1.json', 'utf8')) as Lexicon;
const formI = JSON.parse(readFileSync('data/wiktionary/verbs-form-i.json', 'utf8')) as {
	verbs: WiktVerb[];
};
const mazid = JSON.parse(readFileSync('data/wiktionary/verbs-mazid.json', 'utf8')) as {
	verbs: WiktVerb[];
};
const stopwords = new Set(
	readFileSync('data/sharaf-upstream/arabicstopwords-classified.tsv', 'utf8')
		.split('\n')
		.filter((line) => line && !line.startsWith('#'))
		.flatMap((line) => line.split('\t').map((cell) => norm(cell.trim())))
);

/** normalised past stem -> roots (from the lexicon) */
const rootsOfMadhi = new Map<string, Set<string>>();
for (const [madhi, root] of lexicon.verbs) {
	const key = norm(madhi);
	const letters = norm(root);
	if (![...letters].every((c) => /\p{Script=Arabic}/u.test(c))) continue;
	if (!rootsOfMadhi.has(key)) rootsOfMadhi.set(key, new Set());
	rootsOfMadhi.get(key)!.add(letters);
}

/** normalised surface form -> roots */
const index = new Map<string, Set<string>>();
const add = (form: string | undefined, root: string) => {
	if (!form) return;
	const key = norm(form);
	if (key.length < 3 || stopwords.has(key)) return;
	if (!index.has(key)) index.set(key, new Set());
	index.get(key)!.add(root);
};
for (const [madhi, root] of lexicon.verbs) add(madhi, norm(root));
for (const verb of formI.verbs) {
	const roots = rootsOfMadhi.get(norm(verb.ar));
	if (!roots) continue; // no root recorded in the lexicon: not guessed
	for (const root of roots) {
		for (const form of [verb.ar, verb.nonPast, verb.activeParticiple, verb.passiveParticiple])
			add(form, root);
		for (const form of verb.verbalNouns ?? []) add(form, root);
	}
}
for (const verb of mazid.verbs) {
	const root = verb.id.split('-')[0] ?? '';
	if (!/^\p{Script=Arabic}{3,4}$/u.test(root)) continue;
	for (const form of [verb.ar, verb.nonPast, verb.activeParticiple, verb.passiveParticiple])
		add(form, root);
	for (const form of verb.verbalNouns ?? []) add(form, root);
}

const walk = (dir: string): string[] =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return name === 'root-families' ? [] : walk(path);
		return /\.ts$/u.test(name) &&
			!/\.(spec|test)\.ts$/u.test(name) &&
			name !== 'sharaf-staging-preview.ts'
			? [path]
			: [];
	});

const PREFIXES = ['', 'و', 'ف', 'ب', 'ل', 'ك', 'ال', 'وال', 'فال', 'بال', 'لل', 'ولل'];
const have = new Set(rootFamilies.map((family) => family.root));

type Stat = {
	root: string;
	occurrences: number;
	files: Set<string>;
	forms: Map<string, number>;
	ambiguousOccurrences: number;
};
const stats = new Map<string, Stat>();

for (const file of walk('src/lib/content')) {
	const source = readFileSync(file, 'utf8');
	for (const match of source.matchAll(/[\p{Script=Arabic}ً-ٰٕ]+/gu)) {
		const token = norm(match[0]);
		if (token.length < 3) continue;
		let found: Set<string> | undefined;
		for (const prefix of PREFIXES) {
			if (prefix && !token.startsWith(prefix)) continue;
			const stem = token.slice(prefix.length);
			const roots = index.get(stem);
			if (roots) {
				found = roots;
				break;
			}
		}
		if (!found) continue;
		const roots = [...found].filter((root) => !have.has(root));
		for (const root of roots) {
			const stat = stats.get(root) ?? {
				root,
				occurrences: 0,
				files: new Set<string>(),
				forms: new Map<string, number>(),
				ambiguousOccurrences: 0
			};
			stat.occurrences += 1;
			stat.files.add(file.replace('src/lib/content/', ''));
			stat.forms.set(match[0], (stat.forms.get(match[0]) ?? 0) + 1);
			if (found.size > 1) stat.ambiguousOccurrences += 1;
			stats.set(root, stat);
		}
	}
}

const ranked = [...stats.values()]
	.sort(
		(a, b) =>
			b.files.size - a.files.size || b.occurrences - a.occurrences || a.root.localeCompare(b.root)
	)
	.slice(0, TOP)
	.map((stat, i) => ({
		rank: i + 1,
		root: stat.root,
		files: stat.files.size,
		occurrences: stat.occurrences,
		ambiguousOccurrences: stat.ambiguousOccurrences,
		topForms: [...stat.forms.entries()]
			.sort((a, b) => b[1] - a[1])
			.slice(0, 5)
			.map(([form, count]) => `${form} ×${count}`)
	}));

writeFileSync(
	'data/roots/ka05-candidates.json',
	JSON.stringify(
		{
			schema: 1,
			note: 'Ranking aid for KA-05 (scripts/rank-lesson-roots.ts). Sorted by the number of content files that use a form of a verb of the root, then by occurrences. Not curated: forms are matched to verbs mechanically and ambiguous tokens count for every root they fit.',
			excludesCurated: [...have],
			candidates: ranked
		},
		null,
		'\t'
	) + '\n'
);
console.log(`wrote ${ranked.length} candidates (${stats.size} roots with a match)`);
