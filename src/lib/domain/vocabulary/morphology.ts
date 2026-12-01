/**
 * LM-02: plural and word-formation classification for ordinary MSA vocabulary.
 *
 * Pure functions, no DOM. Both classifiers fail closed. They never create a plural, a root or an
 * origin: they only name what a recorded form already is, and only when a research audit holds
 * specific, supporting evidence for that exact field. Without it they return `unclassified`.
 * A recorded form that fits no rule below is also `unclassified`, never guessed.
 */
import { stripHarakat } from '#lib/domain/arabic/harakat.js';
import {
	isSpecificSource,
	supportedResearchFields,
	type ResearchAudit
} from '#lib/domain/research/evidence.js';
import type { MsaLexicalInfo, VocabularyItem } from './types.js';

export const PLURAL_CLASSES = {
	'sound-masculine': 'Jamak mudzakkar sālim (ـُونَ / ـِينَ)',
	'sound-feminine': 'Jamak muannath sālim (ـَات)',
	broken: 'Jamak taksir (pola kata berubah)'
} as const;

export type PluralClass = keyof typeof PLURAL_CLASSES;

export type PluralUnclassifiedReason =
	| 'no-plural-evidence'
	| 'empty'
	| 'not-arabic'
	| 'multiword'
	| 'identical'
	| 'ambiguous-ending'
	| 'insufficient-radicals'
	| 'suppletive-or-irregular';

export type PluralAnalysis =
	| { status: 'classified'; class: PluralClass }
	| { status: 'unclassified'; reason: PluralUnclassifiedReason };

const ARABIC_LETTERS = /^[ء-ي]+$/u;
/** Letters that are not reliable radicals: alif, wāw, yā', hamza, tā' marbūṭah and alif maqṣūrah. */
const WEAK_OR_ENDING = /[اويءةى]/gu;

/** Skeleton for comparison: no harakat or tatweel, one letter per hamza seat, ى read as ي. */
function skeleton(text: string): string {
	return stripHarakat(text)
		.replace(/ـ/gu, '')
		.replace(/[أإآٱ]/gu, 'ا')
		.replace(/ؤ/gu, 'و')
		.replace(/ئ/gu, 'ي')
		.replace(/ى/gu, 'ي')
		.trim();
}

function isSubsequence(needle: string, haystack: string): boolean {
	let index = 0;
	for (const letter of haystack) if (letter === needle[index]) index++;
	return index === needle.length;
}

/**
 * Orthographic class of one singular and plural pair, with no source check. Use `classifyPlural`
 * when the result will be shown to a learner. Case endings, tanwīn and harakat are ignored.
 */
export function analysePluralForm(singular: string, plural: string): PluralAnalysis {
	const s = skeleton(singular);
	const p = skeleton(plural);
	if (!s || !p) return { status: 'unclassified', reason: 'empty' };
	if (/\s/u.test(s) || /\s/u.test(p)) return { status: 'unclassified', reason: 'multiword' };
	if (!ARABIC_LETTERS.test(s) || !ARABIC_LETTERS.test(p)) {
		return { status: 'unclassified', reason: 'not-arabic' };
	}
	if (s === p) return { status: 'unclassified', reason: 'identical' };

	// Sound masculine: stem + ūn/īn. A final yā' of a defective singular drops (قاضٍ، قاضِي → قاضُونَ).
	if (/(ون|ين)$/u.test(p)) {
		const stem = p.slice(0, -2);
		if (stem === s || (s.endsWith('ي') && stem === s.slice(0, -1))) {
			return { status: 'classified', class: 'sound-masculine' };
		}
	}
	// Sound feminine: stem + āt, where a final tā' marbūṭah of the singular drops.
	if (p.endsWith('ات')) {
		const stem = p.slice(0, -2);
		if (stem === (s.endsWith('ة') ? s.slice(0, -1) : s)) {
			return { status: 'classified', class: 'sound-feminine' };
		}
	}
	// An ending that looks sound but does not fit the exact stem rule could be a sound plural with
	// a stem change (سَنَة → سَنَوَات، فَتَاة → فَتَيَات), a mulḥaq (سَنَة → سِنِينَ) or a broken plural
	// that happens to end the same way (بَيْت → أَبْيَات). A form rule cannot tell them apart.
	if (p.endsWith('ات') || (/(ون|ين)$/u.test(p) && s.endsWith('ة'))) {
		return { status: 'unclassified', reason: 'ambiguous-ending' };
	}
	// Broken plural: the singular's firm radicals survive in order inside a different shape.
	const radicals = s.replace(WEAK_OR_ENDING, '');
	if (radicals.length < 2) return { status: 'unclassified', reason: 'insufficient-radicals' };
	// A shadda is not written in the skeleton, so a doubled radical (طَبِيب → أَطِبَّاء) may appear once.
	const undoubled = radicals.replace(/(.)\1+/gu, '$1');
	if (!isSubsequence(radicals, p) && !isSubsequence(undoubled, p)) {
		return { status: 'unclassified', reason: 'suppletive-or-irregular' };
	}
	return { status: 'classified', class: 'broken' };
}

/** A specific, supporting source for the field, and no conflicting or missing claim for it. */
function hasSpecificSupport(audit: ResearchAudit | undefined, field: 'plural' | 'formation') {
	if (!audit || !supportedResearchFields(audit).includes(field)) return false;
	return audit.claims.some(
		(claim) =>
			claim.field === field && claim.outcome === 'supports' && isSpecificSource(claim.sourceUrl)
	);
}

/**
 * Fail-closed plural classification: needs a supporting, specific `plural` claim in the audit.
 * With no such claim the pair stays `unclassified`, however regular it looks.
 */
export function classifyPlural(input: {
	singular: string;
	plural: string;
	audit?: ResearchAudit;
}): PluralAnalysis {
	if (!hasSpecificSupport(input.audit, 'plural')) {
		return { status: 'unclassified', reason: 'no-plural-evidence' };
	}
	return analysePluralForm(input.singular, input.plural);
}

/** The stored coarse kind (`sound` or `broken`) that a classified plural implies. */
export function legacyPluralKind(analysis: PluralAnalysis): 'sound' | 'broken' | null {
	if (analysis.status !== 'classified') return null;
	return analysis.class === 'broken' ? 'broken' : 'sound';
}

/**
 * Whether the stored kind contradicts what the form shows. `lexical` (suppletive, for example
 * نِسَاء beside اِمْرَأَة) is never contradicted: a form rule cannot disprove a source.
 */
export function pluralKindIssue(
	singular: string,
	plural: NonNullable<MsaLexicalInfo['plural']>
): string | null {
	if (plural.kind === 'lexical') return null;
	const implied = legacyPluralKind(analysePluralForm(singular, plural.value));
	if (implied === null || implied === plural.kind) return null;
	return `Plural kind ${plural.kind} contradicts the form of ${plural.value}`;
}

export type WordFormation = NonNullable<MsaLexicalInfo['formation']>;

export type FormationAnalysis =
	| { status: 'classified'; formation: WordFormation }
	| { status: 'unclassified'; reason: 'no-formation-evidence' | 'no-formation' };

/**
 * Structural rules that follow from ADR/plan LM-02, for stored formation metadata:
 * - a loanword never carries an invented Arabic root;
 * - a compound is a multi-word expression, not a single token;
 * - `derived` is a claim about Arabic derivation and `loanword` a claim about borrowing, but the
 *   direction of borrowing and the root still need their own evidence (see `classifyFormation`).
 */
export function formationIssues(item: Pick<VocabularyItem, 'arabic' | 'msa'>): string[] {
	const msa = item.msa;
	if (!msa?.formation) return [];
	const issues: string[] = [];
	const words = stripHarakat(item.arabic).trim().split(/\s+/u).filter(Boolean);
	if (msa.formation === 'loanword' && msa.root) {
		issues.push('A loanword must not carry a forced Arabic root');
	}
	if (msa.formation === 'compound' && words.length < 2) {
		issues.push('A compound formation needs a multi-word expression');
	}
	if (msa.formation !== 'compound' && words.length > 1) {
		issues.push(`A multi-word expression cannot be labelled ${msa.formation}`);
	}
	return issues;
}

/**
 * Fail-closed formation label: shown only when the audit supports the `formation` field with a
 * specific source and the structural rules hold. Absence of metadata is never read as
 * "not a loanword".
 */
export function classifyFormation(
	item: Pick<VocabularyItem, 'arabic' | 'msa' | 'research'>
): FormationAnalysis {
	if (!item.msa?.formation) return { status: 'unclassified', reason: 'no-formation' };
	if (!hasSpecificSupport(item.research, 'formation') || formationIssues(item).length > 0) {
		return { status: 'unclassified', reason: 'no-formation-evidence' };
	}
	return { status: 'classified', formation: item.msa.formation };
}
