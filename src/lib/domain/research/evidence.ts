/** Research provenance is claim-scoped. A URL is NOT proof that the claim is true. */
export const RESEARCH_FIELDS = [
	'arabic',
	'meaning',
	'wordClass',
	'register',
	'root',
	'plural',
	'feminine',
	'formation',
	'example'
] as const;

export type ResearchField = (typeof RESEARCH_FIELDS)[number];

export type ClaimEvidence = {
	field: ResearchField;
	/** Precise Indonesian claim checked by the researcher, not imported dictionary prose. */
	assertion: string;
	/** Specific entry or chapter, never a dictionary or course homepage. */
	sourceUrl: string;
	section: string;
	checkedOn: string;
	outcome: 'supports' | 'conflicts' | 'not_found';
};

export type ResearchAudit = {
	/** Partial means that at least one published field has not been audited. */
	status: 'partial' | 'research_verified';
	claims: readonly ClaimEvidence[];
};

export function isSpecificSource(raw: string): boolean {
	try {
		const url = new URL(raw);
		if (url.protocol !== 'https:' || !url.hostname || !url.pathname || url.pathname === '/') {
			return false;
		}
		const path = decodeURIComponent(url.pathname).replace(/\/$/, '');
		if (
			/^\/(dictionary\/Arabic\/index\.html|wiki\/(Wiktionary:Copyrights|Main_Page)|en\/courses|free-content\/grammar)$/iu.test(
				path
			)
		) {
			return false;
		}
		return path.split('/').filter(Boolean).length >= 2;
	} catch {
		return false;
	}
}

/**
 * Identifies the upstream a source URL ultimately comes from, so that two pages fed by the same
 * data are not counted as two witnesses.
 *
 * - kaikki.org is a machine extract of English Wiktionary, so kaikki.org and every
 *   `*.wiktionary.org` host are ONE upstream (`wiktionary`).
 * - Any other host is its own upstream, with a leading `www.` ignored. Two pages on the same host
 *   (for example two LibreTexts chapters, or two dictionaries behind one viewer) are also counted
 *   once. That is deliberately conservative: a researcher can add a witness from another host, but
 *   a shared upstream can never inflate the count.
 *
 * Returns `null` for an unparseable URL, which then counts as no witness at all.
 */
export function upstreamSourceOf(raw: string): string | null {
	try {
		const host = new URL(raw).hostname.toLowerCase().replace(/^www\./, '');
		if (!host) return null;
		if (host === 'kaikki.org' || host === 'wiktionary.org' || host.endsWith('.wiktionary.org')) {
			return 'wiktionary';
		}
		return host;
	} catch {
		return null;
	}
}

/** Independent upstream sources that SUPPORT the field. Conflicting claims are ignored here. */
export function independentWitnesses(audit: ResearchAudit, field: ResearchField): string[] {
	const witnesses = new Set<string>();
	for (const claim of audit.claims) {
		if (claim.field !== field || claim.outcome !== 'supports') continue;
		const upstream = upstreamSourceOf(claim.sourceUrl);
		if (upstream) witnesses.add(upstream);
	}
	return [...witnesses].sort();
}

/** `research_verified` needs this many independent upstream witnesses per displayed field (LM-02). */
export const MIN_INDEPENDENT_WITNESSES = 2;

export function validateResearchAudit(
	audit: ResearchAudit,
	required: readonly ResearchField[]
): string[] {
	const issues: string[] = [];
	const supported = new Set<ResearchField>();
	const blocked = new Set<ResearchField>();
	if (!audit.claims.length) issues.push('Research audit contains no claims');
	for (const claim of audit.claims) {
		if (!RESEARCH_FIELDS.includes(claim.field)) issues.push('Unknown evidence field');
		if (!required.includes(claim.field))
			issues.push(`Research claim outside vocabulary fields: ${claim.field}`);
		if (!claim.assertion.trim() || !claim.section.trim()) {
			issues.push(`Missing assertion or source section for ${claim.field}`);
		}
		if (!isSpecificSource(claim.sourceUrl))
			issues.push(`Non-specific source URL for ${claim.field}`);
		if (!/^\d{4}-\d{2}-\d{2}$/.test(claim.checkedOn) || Number.isNaN(Date.parse(claim.checkedOn))) {
			issues.push(`Invalid research date for ${claim.field}`);
		}
		if (claim.outcome === 'supports') supported.add(claim.field);
		else blocked.add(claim.field);
	}
	if (audit.status === 'research_verified') {
		for (const field of required) {
			if (!supported.has(field)) issues.push(`Missing positive evidence for ${field}`);
			if (blocked.has(field)) issues.push(`Unresolved research conflict for ${field}`);
			if (
				supported.has(field) &&
				independentWitnesses(audit, field).length < MIN_INDEPENDENT_WITNESSES
			) {
				issues.push(`Fewer than ${MIN_INDEPENDENT_WITNESSES} independent sources for ${field}`);
			}
		}
	}
	return issues;
}

export function supportedResearchFields(audit: ResearchAudit): ResearchField[] {
	const disputed = new Set(
		audit.claims.filter((claim) => claim.outcome !== 'supports').map((claim) => claim.field)
	);
	return [
		...new Set(
			audit.claims.filter((claim) => claim.outcome === 'supports').map((claim) => claim.field)
		)
	].filter((field) => !disputed.has(field));
}
