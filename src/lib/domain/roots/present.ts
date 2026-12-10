/**
 * KA-04: presentation helpers for root families. Pure functions: no Svelte, no storage.
 */
import { stripHarakat } from '#lib/domain/arabic/harakat.js';
import { SWATCH_TOKEN } from '#lib/domain/grammar/annotation-layers.js';
import {
	WORD_KINDS,
	WORD_KIND_SWATCH,
	type RootBranch,
	type RootFamily,
	type WordKind
} from './types.js';

export type BranchGroup = { kind: WordKind; branches: RootBranch[] };

/** Branches grouped by kind, in the order of the taxonomy; empty groups are left out. */
export function groupBranches<B extends { kind: WordKind }>(family: {
	branches: readonly B[];
}): { kind: WordKind; branches: B[] }[] {
	return WORD_KINDS.map((kind) => ({
		kind,
		branches: family.branches.filter((branch) => branch.kind === kind)
	})).filter((group) => group.branches.length > 0);
}

/** The kinds that occur in a family, for the legend. */
export function kindsOf(family: RootFamily): WordKind[] {
	return groupBranches(family).map((group) => group.kind);
}

/**
 * Up to `limit` branches for a card: one per kind in taxonomy order, then a second round, so
 * the card shows different kinds of word instead of six maṣdar. The word the card belongs to is
 * left out (compared without harakat).
 */
export function previewBranches<B extends { kind: WordKind; lemma: string }>(
	family: { branches: readonly B[] },
	lemma?: string,
	limit = 6
): B[] {
	const own = lemma ? stripHarakat(lemma) : undefined;
	const rest = groupBranches(family).map((group) =>
		group.branches.filter((branch) => stripHarakat(branch.lemma) !== own)
	);
	const picked: B[] = [];
	for (let round = 0; picked.length < limit; round++) {
		let added = false;
		for (const branches of rest) {
			const branch = branches[round];
			if (branch && picked.length < limit) {
				picked.push(branch);
				added = true;
			}
		}
		if (!added) break;
	}
	return picked;
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export const romanForm = (form: number) => ROMAN[form] ?? String(form);

/** Inline style that sets the kind colour from the theme's chart tokens. */
export const kindSwatchStyle = (kind: WordKind) =>
	`--kind-swatch: var(--${SWATCH_TOKEN[WORD_KIND_SWATCH[kind]]})`;

export const SOURCE_LABELS: Record<string, string> = {
	'wiktionary-roots': 'Wiktionary, halaman akar',
	wiktionary: 'Wiktionary, data kata kerja',
	lane: 'Lane’s Lexicon',
	maqayis: 'Maqāyīs al-Lugha (Ibnu Fāris)'
};
export const sourceLabel = (sourceId: string) => SOURCE_LABELS[sourceId] ?? sourceId;

export const CONFIDENCE_LABELS = { high: 'tinggi', medium: 'sedang', low: 'rendah' } as const;
