import { describe, expect, it } from 'vitest';
import { documentItems } from './checkpoints-stage5-documents.js';
import {
	arabicSkeleton,
	formalLemmas,
	formalReadings,
	READING_KINDS,
	REQUIRED_READING_KINDS,
	unvoweledTokens
} from './formal-readings.js';
import { validateFormalReadings } from './formal-readings-validate.js';

describe('OER-03 formal readings', () => {
	it('passes the structural validator', () => {
		expect(validateFormalReadings(formalReadings)).toEqual([]);
	});

	it('has 6 to 10 readings that cover every kind named in issue #55 and grow in length', () => {
		expect(formalReadings.length).toBeGreaterThanOrEqual(6);
		expect(formalReadings.length).toBeLessThanOrEqual(10);
		const kinds = new Set(formalReadings.map((reading) => reading.kind));
		for (const kind of REQUIRED_READING_KINDS) expect(kinds.has(kind)).toBe(true);
		for (const kind of kinds) expect(READING_KINDS).toContain(kind);
		const levels = formalReadings.map((reading) => reading.level);
		expect(levels).toEqual([...levels].sort());
		expect(new Set(levels)).toEqual(new Set([1, 2, 3]));
		const words = (level: number) => {
			const lengths = formalReadings
				.filter((reading) => reading.level === level)
				.map(
					(reading) =>
						reading.lines
							.map((line) => line.arabic)
							.join(' ')
							.split(/\s+/).length
				);
			return lengths.reduce((sum, n) => sum + n, 0) / lengths.length;
		};
		expect(words(1)).toBeLessThan(words(2));
		expect(words(2)).toBeLessThan(words(3));
	});

	it('keeps every reading a draft with full harakat on all Arabic text', () => {
		for (const reading of formalReadings) {
			expect(reading.status).toBe('draft');
			expect(unvoweledTokens(reading.titleAr)).toEqual([]);
			for (const line of reading.lines) expect(unvoweledTokens(line.arabic)).toEqual([]);
		}
	});

	it('rejects a gloss, note or lemma that has no source or does not match the text', () => {
		const base = formalReadings[0]!;
		const bad = {
			...base,
			glosses: [
				...base.glosses,
				{ form: 'غَيْرُ', lemma: 'غَيْر', meaning: 'lain', link: { kind: 'lemma', id: 'tidak-ada' } }
			],
			irab: [{ ...base.irab[0]!, phrase: 'عِبَارَةٌ لَيْسَتْ فِي النَّصِّ' }, ...base.irab.slice(1)]
		} as typeof base;
		const issues = validateFormalReadings([bad]);
		expect(issues.some((issue) => issue.includes('form is not in the text'))).toBe(true);
		expect(issues.some((issue) => issue.includes('has no dictionary entry'))).toBe(true);
		expect(issues.some((issue) => issue.includes('phrase is not in line'))).toBe(true);
	});

	it('rejects a note without a chapter locator and a reading with an unvoweled word', () => {
		const base = formalReadings[0]!;
		const note = {
			...base.irab[0]!,
			sources: [{ label: 'x', url: 'https://example.org/', locator: 'bab' }] as const
		};
		const issues = validateFormalReadings([
			{
				...base,
				lines: [
					{ arabic: 'كتاب جديد في المكتبة', translation: 'Buku baru di perpustakaan.' },
					...base.lines
				],
				irab: [note, ...base.irab.slice(1)]
			}
		]);
		expect(issues.some((issue) => issue.includes('unvoweled'))).toBe(true);
		expect(issues.some((issue) => issue.includes('chapter locator'))).toBe(true);
	});

	it('requires every new lemma to be used and sourced to its own dictionary page', () => {
		expect(Object.keys(formalLemmas).length).toBeGreaterThan(30);
		for (const lemma of Object.values(formalLemmas)) {
			expect(arabicSkeleton(lemma.arabic)).toBe(arabicSkeleton(lemma.page));
			expect(lemma.entryGloss.length).toBeGreaterThan(2);
			expect(lemma.checkedOn).toMatch(/^2026-/);
		}
	});

	it('never reuses a sentence from the stage 5 document checkpoints or between readings', () => {
		const known = new Set(documentItems.map((item) => arabicSkeleton(item.arabic)));
		const seen = new Set<string>();
		for (const reading of formalReadings) {
			for (const line of reading.lines) {
				const key = arabicSkeleton(line.arabic);
				expect(known.has(key), line.arabic).toBe(false);
				expect(seen.has(key), line.arabic).toBe(false);
				seen.add(key);
			}
		}
	});

	it('gives every reading at least three questions with a varied answer position', () => {
		for (const reading of formalReadings) {
			expect(reading.questions.length).toBeGreaterThanOrEqual(3);
			expect(new Set(reading.questions.map((q) => q.correct)).size).toBeGreaterThan(1);
		}
	});
});
