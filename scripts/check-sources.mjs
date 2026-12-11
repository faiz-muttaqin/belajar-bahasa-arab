#!/usr/bin/env node
/**
 * Checks dictionary provenance against data/sources/registry.json (docs/data/copyright-policy.md).
 *
 * - Every source has a known copyrightStatus and usage.
 * - Only public-domain or open-license sources may be used verbatim.
 * - Every folder under data/third-party/ belongs to a verbatim, allowed source.
 * - Every audit.sourceId in the verb data exists in the registry.
 * - Quotations from sources that are not public domain or open stay short.
 * - Every per-page licence note (registry.pages, OER-04) names a registered open source and records
 *   URL, author, licence, check date, kind of use and the site routes that rely on it.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const STATUS = ['public-domain', 'open-license', 'copyrighted', 'unknown'];
const USAGE = ['verbatim', 'quotation', 'original-synthesis', 'reference-only'];
const OPEN = ['public-domain', 'open-license'];
const MAX_QUOTE = 120; // Internal lint threshold, not a legal safe harbor.
const ROLES = ['utama', 'pembanding'];
const PAGE_USE = ['rujukan-konsep', 'rujukan-bab', 'bukti-leksikal', 'kutipan'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const errors = [];
const fail = (message) => errors.push(message);

const registry = read('data/sources/registry.json');
const byId = new Map();
const quoteTotals = new Map();
let comparisonCount = 0;
for (const source of registry.sources) {
	if (!source.id || byId.has(source.id)) fail(`registry: missing or duplicate id ${source.id}`);
	byId.set(source.id, source);
	if (!source.title) fail(`registry ${source.id}: missing title`);
	if (!STATUS.includes(source.copyrightStatus))
		fail(`registry ${source.id}: bad copyrightStatus ${source.copyrightStatus}`);
	if (!USAGE.includes(source.usage)) fail(`registry ${source.id}: bad usage ${source.usage}`);
	if (source.usage === 'verbatim' && !OPEN.includes(source.copyrightStatus))
		fail(`registry ${source.id}: verbatim use needs a public-domain or open-license source`);
	if (source.copyrightStatus === 'open-license' && !source.license)
		fail(`registry ${source.id}: open-license source needs a license`);
	if (source.path && !existsSync(source.path))
		fail(`registry ${source.id}: path ${source.path} missing`);
}

const pageIds = new Set();
const pageUrls = new Set();
const today = new Date().toISOString().slice(0, 10);
for (const page of registry.pages ?? []) {
	const where = `registry page ${page.id}`;
	if (!page.id || pageIds.has(page.id)) fail(`registry pages: missing or duplicate id ${page.id}`);
	pageIds.add(page.id);
	const source = byId.get(page.sourceId);
	if (!source) fail(`${where}: unknown sourceId ${page.sourceId}`);
	else if (!OPEN.includes(source.copyrightStatus))
		fail(`${where}: source ${source.id} is not public-domain or open-license`);
	let url = null;
	try {
		url = new URL(page.url);
	} catch {
		// reported below
	}
	if (!url || url.protocol !== 'https:' || url.pathname.replace(/\/$/, '') === '')
		fail(`${where}: url must be a specific https page, not a site root`);
	if (pageUrls.has(page.url)) fail(`${where}: duplicate url`);
	pageUrls.add(page.url);
	for (const key of ['title', 'author', 'license']) {
		if (typeof page[key] !== 'string' || page[key].trim() === '') fail(`${where}: missing ${key}`);
	}
	if (!ISO_DATE.test(page.checkedOn ?? '') || Number.isNaN(Date.parse(page.checkedOn)))
		fail(`${where}: checkedOn must be a YYYY-MM-DD date`);
	else if (page.checkedOn > today) fail(`${where}: checkedOn is in the future`);
	if (!PAGE_USE.includes(page.useType)) fail(`${where}: bad useType ${page.useType}`);
	if (!Array.isArray(page.usedBy) || page.usedBy.length === 0)
		fail(`${where}: usedBy needs at least one site route`);
	for (const route of Array.isArray(page.usedBy) ? page.usedBy : []) {
		if (!/^\/[a-z0-9\-/]*\/$/.test(route) || !existsSync(`src/routes${route}+page.svelte`))
			fail(`${where}: usedBy route ${route} has no page under src/routes`);
	}
}

for (const dir of existsSync('data/third-party') ? readdirSync('data/third-party') : []) {
	const owner = registry.sources.find((s) => s.path === `data/third-party/${dir}`);
	if (!owner) fail(`data/third-party/${dir}: no registry entry with this path`);
	else if (owner.usage !== 'verbatim' || !OPEN.includes(owner.copyrightStatus))
		fail(`data/third-party/${dir}: source ${owner.id} may not be copied verbatim`);
	if (!existsSync(`data/third-party/${dir}/README.md`))
		fail(`data/third-party/${dir}: README.md with attribution and licence is required`);
}

// Ignore rules alone cannot prevent an accidental force-add.
for (const path of execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0')) {
	if (/(^|\/)(lex\.zip|db\.sqlite)$/i.test(path))
		fail(`tracked restricted local dictionary: ${path}`);
}

function checkAudit(where, audit) {
	if (!audit) return;
	const source = byId.get(audit.sourceId);
	if (!source) return fail(`${where}: unknown audit.sourceId ${audit.sourceId}`);
	if (!/^https:\/\//.test(audit.source ?? '')) fail(`${where}: audit.source must be an https URL`);
	if (!ROLES.includes(audit.sourceRole))
		fail(`${where}: invalid audit.sourceRole ${audit.sourceRole}`);
	if (audit.sourceRole === 'pembanding') comparisonCount++;
	for (const [, quote] of (audit.note ?? '').matchAll(/«([^»]*)»/g)) {
		const total = quoteTotals.get(source.id) ?? { count: 0, characters: 0 };
		total.count++;
		total.characters += quote.length;
		quoteTotals.set(source.id, total);
		if (!OPEN.includes(source.copyrightStatus) && quote.length > MAX_QUOTE)
			fail(`${where}: quotation from ${source.id} longer than ${MAX_QUOTE} characters`);
	}
}

for (const file of [
	'data/wiktionary/verbs-form-i.id.json',
	'data/wiktionary/verbs-mazid.id.json'
]) {
	for (const [id, entry] of Object.entries(read(file))) checkAudit(`${file} ${id}`, entry.audit);
}
for (const verb of read('data/recall/verbs-qutrub-arramooz-recall.json').verbs) {
	checkAudit(`recall ${verb.id}`, verb.audit);
}

if (errors.length) {
	console.error(errors.slice(0, 50).join('\n'));
	console.error(`check-sources: ${errors.length} problem(s)`);
	process.exit(1);
}
console.log(`check-sources: ${registry.sources.length} sources, provenance rules hold`);
console.log(`check-sources: ${comparisonCount} comparison links`);
console.log(`check-sources: ${pageIds.size} per-page licence notes`);
for (const [id, total] of [...quoteTotals].sort(([a], [b]) => a.localeCompare(b))) {
	console.log(`quotes ${id}: ${total.count} excerpts, ${total.characters} characters`);
}
console.log('Quote totals are review signals only; a passing lint is not copyright clearance.');
