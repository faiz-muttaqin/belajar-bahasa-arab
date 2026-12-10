import { describe, expect, it } from 'vitest';
import { msaThematicAuditIds } from '#lib/content/msa-thematic-claim-audits.js';
import { msaVocabulary } from '#lib/content/msa-vocabulary.js';
import {
	isPublishableVocab,
	requiredResearchFields,
	validateVocab
} from '#lib/domain/vocabulary/types.js';
import {
	independentWitnesses,
	supportedResearchFields,
	upstreamSourceOf,
	validateResearchAudit,
	type ClaimEvidence,
	type ResearchAudit
} from './evidence.js';

const example = msaVocabulary.find((item) => item.id === 'msa-kitab')!;
const fields = requiredResearchFields(example);
const audit = example.research!;
const WIKTIONARY = 'https://en.wiktionary.org/wiki/حاسوب';
const OTHER = 'https://www.almaany.com/ar/dict/ar-ar/حاسوب/';
const witness = (field: ClaimEvidence['field'], sourceUrl: string): ClaimEvidence => ({
	field,
	assertion: `Checked ${field} as printed`,
	sourceUrl,
	section: 'Arabic > Noun',
	checkedOn: '2026-11-17',
	outcome: 'supports'
});
/** One Wiktionary claim per field: first witness only. */
const wiktionaryOnly = fields.map((field) => witness(field, WIKTIONARY));
/** Wiktionary plus an independent host for each field. */
const sources = fields.flatMap((field) => [witness(field, WIKTIONARY), witness(field, OTHER)]);

describe('research evidence gate for general MSA', () => {
	it('displays only audited fields and promotes only fully covered MSA lemmas', () => {
		// LM-02 claim audit (4 December 2026): 220 of 223 entries have at least one recorded claim.
		const legacy = msaVocabulary.filter((item) => !msaThematicAuditIds.includes(item.id));
		expect(legacy).toHaveLength(223);
		expect(legacy.filter((item) => item.research)).toHaveLength(220);
		expect(legacy.filter((item) => item.research?.status === 'research_verified')).toHaveLength(
			117
		);
		expect(msaVocabulary.every((item) => item.reviewStatus === 'draft')).toBe(true);
		expect(audit.status).toBe('partial');
		expect(supportedResearchFields(audit)).toContain('root');
		expect(requiredResearchFields(example)).toContain('register');
		expect(isPublishableVocab(example)).toBe(false);
		expect(validateVocab(example)).toEqual([]);
	});

	it('permits full research coverage only for a sourced ordinary MSA entry', () => {
		const research: ResearchAudit = { status: 'research_verified', claims: sources };
		expect(validateResearchAudit(research, fields)).toEqual([]);
		expect(isPublishableVocab({ ...example, research })).toBe(true);
		expect(isPublishableVocab({ ...example, research, sources: [] })).toBe(false);
		expect(isPublishableVocab({ ...example, research, collection: 'shalat' })).toBe(false);
		expect(isPublishableVocab({ ...example, research, collection: 'quran' })).toBe(false);
	});

	it('fails closed on missing fields, glossary homepages and conflicts', () => {
		const missing: ResearchAudit = {
			status: 'research_verified',
			claims: sources.filter((claim) => claim.field !== 'arabic')
		};
		expect(validateResearchAudit(missing, fields)).toContain(
			'Missing positive evidence for arabic'
		);
		const generic: ResearchAudit = {
			status: 'research_verified',
			claims: sources.map((claim) =>
				claim.field === 'meaning' && claim.sourceUrl === WIKTIONARY
					? { ...claim, sourceUrl: 'https://en.wiktionary.org/wiki/Wiktionary:Copyrights' }
					: claim
			)
		};
		expect(validateResearchAudit(generic, fields)).toContain('Non-specific source URL for meaning');
		const conflict: ResearchAudit = {
			status: 'research_verified',
			claims: [...sources, { ...sources[0]!, outcome: 'conflicts' as const }]
		};
		expect(validateResearchAudit(conflict, fields)).toContain(
			'Unresolved research conflict for arabic'
		);
	});

	it('does not promote partial or unsourced evidence through the research gate', () => {
		const incomplete: ResearchAudit = {
			status: 'partial',
			claims: [wiktionaryOnly[0]!]
		};
		expect(validateResearchAudit(incomplete, fields)).toEqual([]);
		expect(isPublishableVocab({ ...example, research: incomplete })).toBe(false);
	});

	describe('independent upstream sources (LM-02)', () => {
		const kaikki = 'https://kaikki.org/dictionary/Arabic/meaning/ك/كت/كتاب.html';
		const verified = (claims: ClaimEvidence[]): ResearchAudit => ({
			status: 'research_verified',
			claims
		});

		it('treats Kaikki and every Wiktionary host as one upstream', () => {
			expect(upstreamSourceOf(kaikki)).toBe('wiktionary');
			expect(upstreamSourceOf('https://en.wiktionary.org/wiki/كتاب')).toBe('wiktionary');
			expect(upstreamSourceOf('https://ar.wiktionary.org/wiki/كتاب')).toBe('wiktionary');
			expect(upstreamSourceOf('https://www.almaany.com/ar/dict/ar-ar/كتاب/')).toBe('almaany.com');
			expect(upstreamSourceOf('https://wikipedia.org/wiki/x')).toBe('wikipedia.org');
			expect(upstreamSourceOf('not a url')).toBeNull();
		});

		it('rejects verified status when Kaikki and Wiktionary are the only two witnesses', () => {
			const claims = fields.flatMap((field) => [
				witness(field, kaikki),
				witness(field, WIKTIONARY)
			]);
			const issues = validateResearchAudit(verified(claims), fields);
			for (const field of fields) {
				expect(issues).toContain(`Fewer than 2 independent sources for ${field}`);
			}
			expect(isPublishableVocab({ ...example, research: verified(claims) })).toBe(false);
		});

		it('does not count two pages of one host or a lone witness as independent', () => {
			expect(independentWitnesses(verified(sources), 'meaning')).toEqual([
				'almaany.com',
				'wiktionary'
			]);
			const sameHost = fields.flatMap((field) => [
				witness(field, WIKTIONARY),
				witness(field, 'https://en.wiktionary.org/wiki/حسب')
			]);
			expect(validateResearchAudit(verified(sameHost), fields)).toContain(
				'Fewer than 2 independent sources for root'
			);
			expect(validateResearchAudit(verified(wiktionaryOnly), fields)).toContain(
				'Fewer than 2 independent sources for arabic'
			);
		});

		it('counts only supporting claims, so a conflicting second host is no witness', () => {
			const claims = fields.flatMap((field) => [
				witness(field, WIKTIONARY),
				{ ...witness(field, OTHER), outcome: 'not_found' as const }
			]);
			expect(independentWitnesses(verified(claims), 'meaning')).toEqual(['wiktionary']);
			expect(validateResearchAudit(verified(claims), fields)).toContain(
				'Fewer than 2 independent sources for meaning'
			);
		});

		it('accepts Kaikki plus a genuinely independent host and leaves partial audits alone', () => {
			const claims = fields.flatMap((field) => [witness(field, kaikki), witness(field, OTHER)]);
			expect(validateResearchAudit(verified(claims), fields)).toEqual([]);
			expect(validateResearchAudit({ status: 'partial', claims: wiktionaryOnly }, fields)).toEqual(
				[]
			);
		});
	});
});
