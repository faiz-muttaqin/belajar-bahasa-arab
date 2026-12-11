/**
 * Splits an Indonesian label that may quote Arabic into segments, so that each Arabic run can be
 * rendered with `lang="ar" dir="rtl"` and isolated from the surrounding Latin text (AGENTS.md).
 *
 * An Arabic run is Arabic letters with their harakat, joined by spaces or tabs, so “كَمْ dan jam”
 * gives the run “كَمْ”, and a phrase such as “كَمْ جَامِعَةً” stays one run. Punctuation outside
 * the Arabic block (·, :, ( ), and Latin text stay in Latin segments.
 */
export type MixedSegment = { arabic: boolean; text: string };

const ARABIC_RUN = /([؀-ۿ]+(?:[\t ][؀-ۿ]+)*)/u;

export function splitMixedText(text: string): MixedSegment[] {
	return text
		.split(ARABIC_RUN)
		.map((part, i) => ({ arabic: i % 2 === 1, text: part }))
		.filter((segment) => segment.text.length > 0);
}
