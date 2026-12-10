import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { msaVocabulary } from '#lib/content/msa-vocabulary.js';
import { independentWitnesses, MIN_INDEPENDENT_WITNESSES } from '#lib/domain/research/evidence.js';
import {
	isPublishableVocab,
	requiredResearchFields,
	validateVocab
} from '#lib/domain/vocabulary/types.js';
import { msaClaimAudit, msaClaimAuditSources } from './msa-claim-audits.js';
import { msaThematicAuditIds } from './msa-thematic-claim-audits.js';

const byId = new Map(msaVocabulary.map((item) => [item.id, item]));
/** The 223 entries of the LM-02 audit; the KB-03 thematic entries have their own spec. */
const thematicIds = new Set(msaThematicAuditIds);
const legacyVocabulary = msaVocabulary.filter((item) => !thematicIds.has(item.id));
const verified = legacyVocabulary.filter((item) => item.research?.status === 'research_verified');

describe('LM-02 MSA claim audit', () => {
	it('promotes an entry only when every displayed field has two independent upstreams', () => {
		expect(verified.length).toBeGreaterThan(0);
		for (const item of verified) {
			expect(validateVocab(item)).toEqual([]);
			expect(isPublishableVocab(item)).toBe(true);
			for (const field of requiredResearchFields(item)) {
				expect(independentWitnesses(item.research!, field).length).toBeGreaterThanOrEqual(
					MIN_INDEPENDENT_WITNESSES
				);
			}
		}
	});

	it('never promotes an entry with an original example phrase', () => {
		for (const item of msaVocabulary.filter((entry) => entry.msa?.example)) {
			expect(item.research?.status).not.toBe('research_verified');
		}
	});

	it('keeps entries edited after the audit partial', () => {
		for (const id of ['msa-mahattah', 'msa-thawb', 'msa-qitar', 'msa-nihayah', 'msa-daruri']) {
			expect(byId.get(id)?.research?.status).toBe('partial');
		}
	});

	it('lists the specific entry pages first among the sources', () => {
		const kitab = byId.get('msa-kitab')!;
		expect(kitab.sources.slice(0, 2)).toEqual(msaClaimAuditSources('msa-kitab'));
		for (const item of msaVocabulary) {
			for (const claim of item.research?.claims ?? []) {
				expect(item.sources).toContain(claim.sourceUrl);
			}
		}
	});

	it('returns no audit when every lookup came back empty', () => {
		expect(msaClaimAudit('msa-mawqi-iliktruni')).toBeUndefined();
		expect(msaClaimAudit('unknown-id')).toBeUndefined();
	});

	describe('second meaning witness (Lane and the Arabic Academy of Cairo)', () => {
		const LANE_PIN = '7dd04e1182c13a4b0883978867d2a3b04616542a';
		const second = (item: (typeof msaVocabulary)[number]) =>
			(item.research?.claims ?? []).filter(
				(claim) =>
					claim.field === 'meaning' &&
					(claim.sourceUrl.startsWith('https://github.com/alpheios-project/lan/') ||
						claim.sourceUrl.startsWith('https://www.arabicacademy.gov.eg/'))
			);

		it('promotes 63 more entries and keeps the rest partial', () => {
			expect(verified).toHaveLength(117);
			expect(legacyVocabulary.filter((item) => item.research?.status === 'partial')).toHaveLength(
				103
			);
			expect(legacyVocabulary.filter((item) => !item.research)).toHaveLength(3);
		});

		it('pins every Lane claim to the registered commit and an entry line', () => {
			const lane = legacyVocabulary.flatMap((item) =>
				(item.research?.claims ?? []).filter((claim) =>
					claim.sourceUrl.startsWith('https://github.com/alpheios-project/lan/')
				)
			);
			expect(lane.length).toBeGreaterThan(30);
			for (const claim of lane) {
				expect(claim.sourceUrl).toMatch(
					new RegExp(
						`^https://github\\.com/alpheios-project/lan/blob/${LANE_PIN}/db/lexica/ara/lan/[^/]+\\.xml#L\\d+$`
					)
				);
				expect(claim.field).toBe('meaning');
				expect(claim.checkedOn).toBe('2026-12-08');
			}
		});

		it('uses a per-headword Academy URL and only for the meaning field', () => {
			const academy = legacyVocabulary.flatMap((item) =>
				(item.research?.claims ?? []).filter((claim) =>
					claim.sourceUrl.startsWith('https://www.arabicacademy.gov.eg/')
				)
			);
			expect(academy.length).toBeGreaterThan(50);
			for (const claim of academy) {
				expect(claim.sourceUrl).toMatch(/\/ar\/محرك-البحث\/[^/?]+\?exact_search=true$/u);
				expect(claim.field).toBe('meaning');
			}
		});

		it('adds a second meaning witness to every entry it promoted', () => {
			const promoted = verified.filter((item) => second(item).length > 0);
			expect(promoted).toHaveLength(63);
			for (const item of promoted) {
				expect(independentWitnesses(item.research!, 'meaning').length).toBeGreaterThanOrEqual(2);
			}
		});

		it('keeps rejected, vetoed and owner-pending glosses partial', () => {
			const partial = [
				// Failed the refutation pass.
				'msa-tilmidh',
				'msa-wazifah',
				'msa-sahih',
				'msa-tatbiq',
				'msa-huwiyyah',
				'msa-mawid',
				'msa-ratib',
				// Held back: the witness was not recorded in the claim chain, or rests on a phrase.
				'msa-ghali',
				'msa-munakh',
				// Waiting for an owner decision on the gloss.
				'msa-walad',
				'msa-khati',
				'msa-shakhs',
				'msa-bint',
				'msa-ustadh',
				'msa-talib',
				'msa-tariq',
				'msa-surah',
				'msa-iqtisad',
				'msa-as-salamu'
			];
			for (const id of partial) {
				const status = byId.get(id)?.research?.status;
				expect(status === 'partial' || status === undefined, id).toBe(true);
			}
		});

		it('ties each Academy headword to its entry and names the dictionary in every row', () => {
			const plain = (text: string) =>
				text
					.replace(/[\u064b-\u065f\u0670\u0640]/gu, '')
					.replace(/[أإآٱ]/gu, 'ا')
					.replace(/[ىئ]/gu, 'ي')
					.replace(/ؤ/gu, 'و')
					.replace(/ة/gu, 'ه')
					.trim();
			let seen = 0;
			for (const item of msaVocabulary) {
				for (const claim of item.research?.claims ?? []) {
					if (!claim.sourceUrl.startsWith('https://www.arabicacademy.gov.eg/')) continue;
					seen++;
					const headword = decodeURIComponent(
						claim.sourceUrl.split('/محرك-البحث/')[1]!.split('?')[0]!
					);
					expect(plain(headword), item.id).toBe(plain(item.arabic));
					expect(claim.section, item.id).toMatch(
						/^Arabic Academy of Cairo > al-Mu‘jam al-Wasīṭ, /u
					);
				}
			}
			expect(seen).toBeGreaterThan(50);
		});

		it('keeps Academy assertions short and free of dictionary wording', () => {
			for (const item of msaVocabulary) {
				for (const claim of item.research?.claims ?? []) {
					if (!claim.sourceUrl.startsWith('https://www.arabicacademy.gov.eg/')) continue;
					expect(claim.assertion, item.id).toMatch(/^al-Mu‘jam al-Wasīṭ /u);
					expect(claim.assertion.length, item.id).toBeLessThan(300);
					// No Arabic definition text, only at most a short headword or phrase.
					expect(
						claim.assertion
							.match(/[\u0600-\u06ff]+(?:\s+[\u0600-\u06ff]+)*/gu)
							?.every((run) => run.length <= 20) ?? true,
						item.id
					).toBe(true);
				}
			}
		});

		it('marks the religious senses that the shahadah and rukhsah glosses leave out', () => {
			for (const id of ['msa-shahadah', 'msa-rukhsah']) {
				const academy = byId
					.get(id)!
					.research!.claims.find((claim) =>
						claim.sourceUrl.startsWith('https://www.arabicacademy.gov.eg/')
					);
				expect(academy?.assertion, id).toMatch(/arti keagamaan/i);
				expect(academy?.assertion, id).toContain('tinjauan ustadz');
			}
		});

		it('does not ship a Lane claim for a sense that Lane marks as tropical', () => {
			for (const id of ['msa-daribah', 'msa-sahih']) {
				const lane = byId
					.get(id)!
					.research!.claims.filter((claim) => claim.sourceUrl.includes('alpheios-project/lan'));
				expect(lane, id).toEqual([]);
			}
		});

		it('requires every gloss part of a promoted entry to have two upstreams that ship a claim', () => {
			const archive = JSON.parse(
				readFileSync('data/research/msa-claim-audit-2026-12-04.json', 'utf8')
			) as {
				entries: Record<
					string,
					{
						secondMeaningWitness?: {
							promoted: boolean;
							refute?: { keep: boolean; partSupport: Record<string, string[]> };
						};
					}
				>;
			};
			const promoted = Object.entries(archive.entries).filter(
				([, entry]) => entry.secondMeaningWitness?.promoted
			);
			expect(promoted).toHaveLength(63);
			for (const [id, entry] of promoted) {
				const item = byId.get(id)!;
				expect(item.research?.status, id).toBe('research_verified');
				const shipped = new Set<string>();
				for (const claim of item.research!.claims) {
					if (claim.field !== 'meaning' || claim.outcome !== 'supports') continue;
					if (claim.sourceUrl.includes('wiktionary.org')) shipped.add('wiktionary');
					else if (claim.sourceUrl.includes('wikidata.org')) shipped.add('wikidata');
					else if (claim.sourceUrl.includes('alpheios-project/lan')) shipped.add('lane');
					else if (claim.sourceUrl.includes('arabicacademy.gov.eg')) shipped.add('academy');
				}
				const parts = item.meaning.split(',').map((part) => part.trim());
				const support = entry.secondMeaningWitness!.refute!.partSupport;
				expect(Object.keys(support).sort(), id).toEqual([...parts].sort());
				for (const part of parts) {
					const backed = (support[part] ?? []).filter((source) => shipped.has(source));
					expect(backed.length, `${id}: ${part}`).toBeGreaterThanOrEqual(2);
				}
			}
		});
	});
});
