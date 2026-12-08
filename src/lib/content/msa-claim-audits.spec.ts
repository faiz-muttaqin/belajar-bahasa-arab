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
});
