/* eslint-disable @typescript-eslint/no-explicit-any -- a verification script over untyped JSON data */
/** usage (from the repo root, with MAQAYIS_TXT set, see scripts/roots/maqayis_lookup.py):
 *   bun scripts/roots/check-families.ts <slug> [<slug> ...]
 * Validates src/lib/content/root-families/<slug>.ts like root-families.spec.ts does, and also checks
 * that every Maqāyīs quote is verbatim at the stated page and that every branch lemma occurs in at
 * least one source it cites. Exit code 1 when anything fails. */
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
const R = process.cwd();
const TOOLS = dirname(new URL(import.meta.url).pathname);
const { validateRootFamilies, MAX_QUOTE_LENGTH } = await import(
	`${R}/src/lib/domain/roots/validate.ts`
);
const { plainText } = await import(`${R}/src/lib/domain/roots/wiktionary.ts`);
const { wiktionaryRootTitle, ALL_ROOTS } = await import(`${R}/src/lib/domain/roots/pilot-roots.ts`);
const { WIKTIONARY_REVISIONS } = await import(`${R}/src/lib/content/root-families/sources.ts`);
const registry = JSON.parse(readFileSync(`${R}/data/sources/registry.json`, 'utf8'));
const sourceIds = new Set<string>(registry.sources.map((s: any) => s.id));
const lane = JSON.parse(
	readFileSync(`${R}/data/third-party/lane/root-articles.json`, 'utf8')
).roots;
const verbs = new Map<string, any>();
for (const f of ['form-i', 'mazid'])
	for (const v of JSON.parse(readFileSync(`${R}/data/wiktionary/verbs-${f}.json`, 'utf8')).verbs)
		verbs.set(`data/wiktionary/verbs-${f}.json#${v.id}`, v);
const norm = (s: string) =>
	s
		.normalize('NFC')
		.replace(/[ً-ٰٕـ]/gu, '')
		.replace(/[آأإٱ]/gu, 'ا')
		.replace(/ى/gu, 'ي')
		.replace(/[ؤئ]/gu, 'ء');
const bare = (s: string) => norm(s).replace(/^ال/u, '');

let failed = false;
for (const slug of process.argv.slice(2)) {
	const errors: string[] = [];
	const warn: string[] = [];
	const file = `${R}/src/lib/content/root-families/${slug}.ts`;
	if (!existsSync(file)) {
		console.log(`${slug}: FILE MISSING`);
		failed = true;
		continue;
	}
	const mod = await import(file);
	const family = mod[slug];
	if (!family) {
		console.log(`${slug}: no export named ${slug}`);
		failed = true;
		continue;
	}
	const listed = ALL_ROOTS.find((r: any) => r.slug === slug);
	if (!listed || listed.root !== family.root)
		errors.push(`root/slug do not match ALL_ROOTS (${listed?.root})`);
	for (const issue of validateRootFamilies([family], sourceIds))
		errors.push(`${issue.path}: ${issue.message}`);

	const hasAppendix = listed?.appendix !== false;
	const wfile = `${R}/data/third-party/wiktionary-roots/${slug}.wikitext`;
	const wikitext = hasAppendix && existsSync(wfile) ? readFileSync(wfile, 'utf8') : '';
	const wiktPlain = plainText(wikitext);
	const drafts = JSON.parse(readFileSync(`${R}/data/roots/wiktionary-drafts.json`, 'utf8')).roots[
		family.root
	] ?? { branches: [] };
	const wiktLemmas = new Set<string>(
		[...(wikitext.match(/[؀-ۿ]+/gu) ?? []), ...drafts.branches.map((b: any) => b.lemma)].map(bare)
	);
	const lemmaMetas: any[] =
		JSON.parse(readFileSync(`${R}/data/third-party/wiktionary-roots/manifest.json`, 'utf8'))
			.lemmas?.[slug] ?? [];
	const lemmaText = (title: string) => {
		const m = lemmaMetas.find((x) => x.title === title);
		return m ? readFileSync(`${R}/data/third-party/wiktionary-roots/${m.file}`, 'utf8') : '';
	};
	const lemmaLoc = (loc: string) => /^Wiktionary, entri (\S+), rev\. (\d+)(?:, |$)/u.exec(loc);
	const laneEntries = (lane[family.root] ?? []).flatMap((a: any) => a.entries);
	const maqHeading =
		(
			{
				قرء: 'قري',
				سبب: 'سب',
				عدد: 'عد',
				قرر: 'قر',
				ندو: 'ندي',
				مرر: 'مر',
				لفف: 'لف',
				هلل: 'هل',
				صلو: 'صلى',
				كفي: 'كفا',
				وقي: 'وقى'
			} as Record<string, string>
		)[family.root] ?? family.root;
	let maqText: string | null = null;
	const maqEntry = () =>
		(maqText ??= execFileSync('python3', [`${TOOLS}/maqayis_lookup.py`, 'entry', maqHeading], {
			encoding: 'utf8'
		}).replace(/\[jld\. \d+ hlm\. \d+\]/gu, ''));

	const textsOf = (ref: any): string[] => {
		if (ref.sourceId === 'lane') {
			const e = laneEntries.find((x: any) => x.locator === ref.locator);
			return e ? [e.text] : [];
		}
		if (ref.sourceId === 'wiktionary-roots') {
			const lm = lemmaLoc(ref.locator);
			return lm ? [lemmaText(lm[1]!)] : [...wiktLemmas];
		}
		if (ref.sourceId === 'wiktionary') {
			const v = verbs.get(ref.locator);
			return v
				? [
						[v.ar, v.nonPast, ...(v.verbalNouns ?? []), v.activeParticiple, v.passiveParticiple]
							.filter(Boolean)
							.join(' ')
					]
				: [];
		}
		if (ref.sourceId === 'maqayis') return [maqEntry()];
		return [];
	};
	const refs = [
		...family.core.quotes,
		...family.branches.flatMap((b: any) => [
			...b.sources,
			...(b.kindEvidence ? [b.kindEvidence] : [])
		])
	];
	for (const ref of refs) {
		if (ref.sourceId === 'lane') {
			if (!laneEntries.some((x: any) => x.locator === ref.locator))
				errors.push(`Lane locator not found: ${ref.locator}`);
		} else if (ref.sourceId === 'wiktionary-roots') {
			const t = wiktionaryRootTitle(family.root);
			const lm = lemmaLoc(ref.locator);
			if (lm) {
				const meta = lemmaMetas.find((x) => x.title === lm[1]);
				if (!meta || meta.revisionId !== Number(lm[2]))
					errors.push(`wiktionary lemma locator wrong: ${ref.locator}`);
			} else if (!hasAppendix) errors.push(`no appendix page for this root: ${ref.locator}`);
			else if (!ref.locator.startsWith(`${t}, rev. ${(WIKTIONARY_REVISIONS as any)[slug]}`))
				errors.push(`wiktionary-roots locator wrong: ${ref.locator}`);
		} else if (ref.sourceId === 'wiktionary') {
			if (!verbs.has(ref.locator)) errors.push(`verb locator not found: ${ref.locator}`);
		} else if (ref.sourceId === 'maqayis') {
			if (!/^jld\. \d+ hlm\. \d+ \(/u.test(ref.locator) || !ref.locator.endsWith(family.root))
				errors.push(`maqayis locator format: ${ref.locator}`);
		} else errors.push(`unexpected source ${ref.sourceId}`);
	}
	for (const q of family.core.quotes) {
		if (q.text.length > MAX_QUOTE_LENGTH)
			errors.push(`quote too long (${q.text.length}): ${q.text}`);
		if (q.sourceId === 'lane') {
			const e = laneEntries.find((x: any) => x.locator === q.locator);
			if (!e?.text.includes(q.text)) errors.push(`Lane quote not verbatim: ${q.text}`);
		} else if (q.sourceId === 'wiktionary-roots') {
			if (!wiktPlain.includes(q.text)) errors.push(`Wiktionary quote not verbatim: ${q.text}`);
		} else if (q.sourceId === 'maqayis') {
			const out = execFileSync('python3', [`${TOOLS}/maqayis_lookup.py`, 'find', q.text], {
				encoding: 'utf8'
			}).trim();
			const m = /^jld\. (\d+) hlm\. (\d+)/u.exec(q.locator);
			if (!out.startsWith('FOUND')) errors.push(`Maqayis quote not found verbatim: ${q.text}`);
			else if (m && out !== `FOUND jld. ${m[1]} hlm. ${m[2]}`)
				errors.push(
					`Maqayis quote page: found at "${out}" but locator says ${q.locator.slice(0, 20)}: ${q.text.slice(0, 40)}`
				);
		} else errors.push(`quote from unexpected source ${q.sourceId}`);
	}
	if (family.core.quotes.filter((q: any) => q.sourceId === 'maqayis').length === 0)
		warn.push('no Maqāyīs quote in core');
	for (const b of family.branches) {
		const lemma = bare(b.lemma);
		const ok = b.sources.some((ref: any) =>
			textsOf(ref).some(
				(t) =>
					norm(t).includes(lemma) ||
					norm(t)
						.split(/\s+/u)
						.some((w) => bare(w) === lemma) ||
					(ref.sourceId === 'wiktionary-roots' && lemmaLoc(ref.locator) && norm(t).includes(lemma))
			)
		);
		if (!ok) errors.push(`${b.id}: lemma ${b.lemma} does not occur in any cited source`);
		if (!b.glossId) warn.push(`${b.id}: only glossEn (will show "belum diterjemahkan")`);
	}
	const kinds = new Map<string, number>();
	for (const b of family.branches) kinds.set(b.kind, (kinds.get(b.kind) ?? 0) + 1);
	console.log(
		`${slug} (${family.root}): ${family.branches.length} branches ${[...kinds].map(([k, n]) => `${k}:${n}`).join(' ')} | ${errors.length} errors, ${warn.length} warnings`
	);
	for (const e of errors) console.log('  ERROR ' + e);
	for (const w of warn) console.log('  warn  ' + w);
	if (errors.length) failed = true;
}
process.exit(failed ? 1 : 0);
