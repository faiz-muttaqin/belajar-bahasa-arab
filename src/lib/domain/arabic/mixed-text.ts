/**
 * Splits an Indonesian label that may quote Arabic into segments, so that each Arabic run can be
 * rendered with `lang="ar" dir="rtl"` and isolated from the surrounding Latin text (AGENTS.md).
 *
 * An Arabic run is Arabic script, with its harakat, tatweel and Arabic punctuation, and it can
 * continue across spaces (one or more), tabs, no-break spaces (U+00A0) and zero-width non-joiners
 * (U+200C) that sit between two Arabic words. So “كَمْ dan jam” gives the run “كَمْ”, and
 * “كَمْ جَامِعَةً” stays one run. Latin text, middle dots, colons and brackets stay in Latin
 * segments. The script ranges cover the Arabic block, Arabic presentation forms A and B, and the
 * ligature ﷺ (U+FDFA), so a dzikir that uses presentation forms is not cut.
 */
export type MixedSegment = { arabic: boolean; text: string };

const ARABIC_CHAR = '[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF]';
const BETWEEN_WORDS = '[\\t \\u00A0\\u200C]+';
const ARABIC_RUN = new RegExp(`(${ARABIC_CHAR}+(?:${BETWEEN_WORDS}${ARABIC_CHAR}+)*)`, 'u');

export function splitMixedText(text: string): MixedSegment[] {
	return text
		.split(ARABIC_RUN)
		.map((part, i) => ({ arabic: i % 2 === 1, text: part }))
		.filter((segment) => segment.text.length > 0);
}
