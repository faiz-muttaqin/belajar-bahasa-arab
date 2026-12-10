import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hasHarakat } from '#lib/domain/arabic/harakat.js';
import { independentWitnesses } from '#lib/domain/research/evidence.js';
import {
	isPublishableVocab,
	requiredResearchFields,
	validateVocab
} from '#lib/domain/vocabulary/types.js';
import { msaThematicAuditIds } from './msa-thematic-claim-audits.js';
import { msaThematicVocabulary } from './msa-thematic-vocabulary.js';
import { msaVocabulary } from './msa-vocabulary.js';

const LANE_PIN = '7dd04e1182c13a4b0883978867d2a3b04616542a';
const THEMES = ['numbers', 'colors', 'body', 'animals', 'hobbies', 'calendar', 'shopping'] as const;
const verified = msaThematicVocabulary.filter((item) => {
	const found = msaVocabulary.find((entry) => entry.id === item.id);
	return found?.research?.status === 'research_verified';
});
const shipped = msaThematicVocabulary.map((item) =>
	msaVocabulary.find((entry) => entry.id === item.id)!
);
const archive = JSON.parse(
	readFileSync('data/research/msa-thematic-claim-audit-2026-12-10.json', 'utf8')
) as {
	counts: Record<string, number>;
	entries: Record<
		string,
		{
			included: boolean;
			verified: boolean;
			reason: string | null;
			gloss: string;
			refute?: { keep: boolean; partSupport?: Record<string, string[]> } | null;
			claims: { source: string; field: string; shipped: boolean }[];
		}
	>;
};
const upstreamOf = (url: string) =>
	url.includes('wiktionary.org')
		? 'w'
		: url.includes('wikidata.org')
			? 'd'
			: url.includes('alpheios-project/lan')
				? 'l'
				: url.includes('arabicacademy.gov.eg')
					? 'a'
					: '?';

describe('KB-03 thematic MSA vocabulary', () => {
	it('adds 90 draft entries to seven themes and keeps the audit count in step', () => {
		expect(msaThematicVocabulary).toHaveLength(90);
		expect(msaThematicAuditIds).toHaveLength(90);
		const count = (topic: string) =>
			msaThematicVocabulary.filter((item) => item.msa?.topic === topic).length;
		expect(Object.fromEntries(THEMES.map((theme) => [theme, count(theme)]))).toEqual({
			numbers: 15,
			colors: 10,
			body: 19,
			animals: 16,
			hobbies: 14,
			calendar: 6,
			shopping: 10
		});
		expect(msaThematicVocabulary.every((item) => item.reviewStatus === 'draft')).toBe(true);
		expect(msaThematicVocabulary.flatMap(validateVocab)).toEqual([]);
		expect(archive.counts).toMatchObject({ candidates: 114, included: 90, notIncluded: 24 });
	});

	it('promotes 50 entries and keeps 40 partial, with nothing published unverified', () => {
		expect(verified).toHaveLength(50);
		expect(archive.counts).toMatchObject({ verified: 50, partial: 40 });
		for (const item of shipped) {
			expect(isPublishableVocab(item), item.id).toBe(item.research?.status === 'research_verified');
		}
	});

	it('does not repeat an earlier lemma and shows head forms with harakat and no case ending', () => {
		const plain = (text: string) => text.normalize('NFC').replace(/\p{M}/gu, '');
		const key = (item: (typeof msaVocabulary)[number]) =>
			`${plain(item.arabic)}|${item.msa?.wordClass}`;
		const old = new Set(
			msaVocabulary.filter((item) => !msaThematicAuditIds.includes(item.id)).map(key)
		);
		for (const item of msaThematicVocabulary) {
			// رِجْل (foot) and رَجُل (man) differ only in harakat.
			if (item.id !== 'msa-rijl') expect(old.has(key(item)), item.id).toBe(false);
			expect(hasHarakat(item.arabic), item.id).toBe(true);
			expect(item.arabic, item.id).not.toMatch(/[ًٌٍ]$/u);
		}
	});

	it('uses the numeral class only for numbers and shows a plural or feminine only with a claim', () => {
		for (const item of shipped) {
			if (item.msa?.wordClass === 'numeral') expect(item.msa.topic, item.id).toBe('numbers');
			const fields = new Set(item.research?.claims.map((claim) => claim.field));
			if (item.msa?.plural) expect(fields.has('plural'), item.id).toBe(true);
			if (item.msa?.feminine) expect(fields.has('feminine'), item.id).toBe(true);
			for (const field of ['arabic', 'meaning'] as const) {
				expect(fields.has(field), `${item.id} ${field}`).toBe(true);
			}
		}
		expect(shipped.filter((item) => item.msa?.wordClass === 'numeral')).toHaveLength(14);
	});

	it('gives every verified entry two independent upstreams for each displayed field', () => {
		for (const item of verified.map((entry) =>
			msaVocabulary.find((found) => found.id === entry.id)!
		)) {
			for (const field of requiredResearchFields(item)) {
				expect(
					independentWitnesses(item.research!, field).length,
					`${item.id} ${field}`
				).toBeGreaterThanOrEqual(2);
			}
		}
	});

	it('requires two shipped upstreams for every gloss part of a verified entry', () => {
		for (const item of shipped.filter((entry) => entry.research?.status === 'research_verified')) {
			const record = archive.entries[item.id.replace(/^msa-/, '')]!;
			expect(record.verified, item.id).toBe(true);
			expect(record.refute?.keep, item.id).toBe(true);
			const meaningSources = new Set<string>(
				item
					.research!.claims.filter(
						(claim) => claim.field === 'meaning' && claim.outcome === 'supports'
					)
					.map((claim) => upstreamOf(claim.sourceUrl))
			);
			const parts = item.meaning.split(',').map((part) => part.trim());
			const support = record.refute?.partSupport ?? {};
			for (const part of parts) {
				const backed = (support[part] ?? []).filter((source) => meaningSources.has(source));
				expect(backed.length, `${item.id}: ${part}`).toBeGreaterThanOrEqual(2);
			}
		}
	});

	it('pins Lane to the registered commit, keeps Wasit claims short and never uses Lane for register', () => {
		let lane = 0;
		let academy = 0;
		for (const item of shipped) {
			for (const claim of item.research!.claims) {
				expect(item.sources, item.id).toContain(claim.sourceUrl);
				const upstream = upstreamOf(claim.sourceUrl);
				expect(upstream, `${item.id} ${claim.sourceUrl}`).not.toBe('?');
				expect(claim.outcome).toBe('supports');
				expect(claim.checkedOn).toBe('2026-12-10');
				if (upstream === 'l') {
					lane++;
					expect(claim.field, item.id).not.toBe('register');
					expect(claim.sourceUrl).toMatch(
						new RegExp(
							`^https://github\\.com/alpheios-project/lan/blob/${LANE_PIN}/db/lexica/ara/lan/[^/]+\\.xml#L\\d+$`
						)
					);
				}
				if (upstream === 'a') {
					academy++;
					expect(claim.sourceUrl).toMatch(/\/ar\/محرك-البحث\/[^/?]+\?exact_search=true$/u);
					expect(claim.section).toMatch(/^Arabic Academy of Cairo > al-Mu‘jam al-Wasīṭ, /u);
					expect(claim.assertion).toMatch(/^al-Mu‘jam al-Wasīṭ \(Majma‘ Kairo\) /u);
					expect(claim.assertion.length).toBeLessThan(160);
					const runs = claim.assertion.match(/[؀-ۿ]+(?:\s+[؀-ۿ]+)*/gu) ?? [];
					expect(
						runs.every((run) => run.length <= 20),
						item.id
					).toBe(true);
				}
			}
		}
		expect(lane).toBeGreaterThan(100);
		expect(academy).toBeGreaterThan(150);
	});

	it('records the 24 candidates that were left out and keeps them out of the vocabulary', () => {
		const out = Object.entries(archive.entries).filter(([, entry]) => !entry.included);
		expect(out).toHaveLength(24);
		const ids = new Set(msaVocabulary.map((item) => item.id));
		for (const [id, entry] of out) {
			expect(ids.has(`msa-${id}`), id).toBe(false);
			expect(entry.reason, id).toBeTruthy();
		}
		// Month names and two weekdays: the sources class months as proper nouns without harakat.
		for (const id of ['yanayir', 'mars', 'uktubar', 'ithnayn', 'arbia', 'mushtari', 'ahad']) {
			expect(
				out.some(([key]) => key === id),
				id
			).toBe(true);
		}
	});

	it('ties every claim URL to its own entry and writes clean section labels', () => {
		const norm = (text: string) =>
			text
				.normalize('NFC')
				.replace(/\p{M}/gu, '')
				.replace(/[أإآٱ]/gu, 'ا');
		const seen = new Map<string, string>();
		for (const item of shipped) {
			for (const claim of item.research!.claims) {
				const upstream = upstreamOf(claim.sourceUrl);
				if (upstream === 'w') {
					const title = decodeURIComponent(claim.sourceUrl.split('/wiki/')[1]!);
					expect(norm(title), item.id).toBe(norm(item.arabic));
				}
				// Lane and Wikidata are entry-level pages; no two entries may share one.
				if (upstream === 'l' || upstream === 'd') {
					const owner = seen.get(claim.sourceUrl);
					expect(owner === undefined || owner === item.id, claim.sourceUrl).toBe(true);
					seen.set(claim.sourceUrl, item.id);
				}
				if (upstream === 'd') expect(claim.section, item.id).not.toMatch(/Lexeme L\d+ > Lexeme/u);
			}
		}
	});

	it('witnesses register only through Wiktionary, Wikidata or an unlabelled Wasit entry, as ADR-005 states', () => {
		const adr = readFileSync('docs/decisions/0005-research-verification.md', 'utf8');
		expect(adr).toContain('register witness rule');
		for (const item of shipped) {
			const register = new Set(
				item
					.research!.claims.filter((claim) => claim.field === 'register')
					.map((claim) => upstreamOf(claim.sourceUrl))
			);
			expect(register.has('l'), item.id).toBe(false);
			if (item.research?.status === 'research_verified') {
				expect(register.size, item.id).toBeGreaterThanOrEqual(2);
			}
		}
		// A Wasit block without the relevant sense is no witness: قَلْب has no heart sense there.
		const qalb = shipped.find((item) => item.id === 'msa-qalb')!;
		expect(qalb.research?.status).toBe('partial');
		expect(
			qalb
				.research!.claims.filter((claim) => upstreamOf(claim.sourceUrl) === 'a')
				.map((c) => c.field)
		).toEqual(['arabic']);
	});

	it('follows the earlier concreteness rule: nouns are concrete except days and months', () => {
		for (const item of shipped) {
			const wordClass = item.msa?.wordClass;
			const expected =
				wordClass === 'adjective' || wordClass === 'numeral' || item.msa?.topic === 'calendar'
					? 'abstract'
					: 'concrete';
			expect(item.concreteness, item.id).toBe(expected);
		}
	});
});
