import { describe, expect, it } from 'vitest';
import { msaVocabulary } from '#lib/content/msa-vocabulary.js';
import { independentWitnesses, MIN_INDEPENDENT_WITNESSES } from '#lib/domain/research/evidence.js';
import {
	isPublishableVocab,
	requiredResearchFields,
	validateVocab
} from '#lib/domain/vocabulary/types.js';
import { msaClaimAudit, msaClaimAuditSources } from './msa-claim-audits.js';

const byId = new Map(msaVocabulary.map((item) => [item.id, item]));
const verified = msaVocabulary.filter((item) => item.research?.status === 'research_verified');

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
			expect(msaVocabulary.filter((item) => item.research?.status === 'partial')).toHaveLength(103);
			expect(msaVocabulary.filter((item) => !item.research)).toHaveLength(3);
		});

		it('pins every Lane claim to the registered commit and an entry line', () => {
			const lane = msaVocabulary.flatMap((item) =>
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
			const academy = msaVocabulary.flatMap((item) =>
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
	});
});
