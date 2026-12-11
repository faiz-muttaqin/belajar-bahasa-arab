import { describe, expect, it } from 'vitest';
import { rootFamilies } from '#lib/content/root-families/index.js';
import { competencies } from '../competencies.js';
import { jenisLesson, mazidLesson, mizanLesson, sharafLessons } from './sharaf-tahap8.js';

// KB-07a: the three Tahap 8 lessons. Every single-word example is a lemma of a curated root family,
// so the shown form, root and kind come from sourced data and not from memory.
const lemmas = new Set(
	rootFamilies.flatMap((family) => family.branches.map((branch) => branch.lemma.normalize('NFC')))
);

describe('KB-07a lessons', () => {
	it('are three draft lessons that each teach one new competency', () => {
		expect(sharafLessons.map((lesson) => lesson.id)).toEqual([
			'lesson-s8-01',
			'lesson-s8-02',
			'lesson-s8-03'
		]);
		expect(sharafLessons.map((lesson) => lesson.competencies)).toEqual([
			['CB-29'],
			['CB-30'],
			['CB-31']
		]);
		for (const lesson of sharafLessons) {
			expect(lesson.reviewStatus).toBe('draft');
			expect(lesson.meaningPractice!.length).toBeGreaterThanOrEqual(6);
			expect(competencies.some((node) => node.id === lesson.competencies[0])).toBe(true);
			expect(lesson.related!.every((link) => link.path.includes('#'))).toBe(true);
		}
	});

	it('uses only curated root-family lemmas as single-word examples', () => {
		for (const lesson of [mizanLesson, mazidLesson, jenisLesson]) {
			const words = lesson.examples
				.map((example) => example.arabic.normalize('NFC'))
				.filter((text) => !/[\s.]/u.test(text));
			expect(words.length, lesson.id).toBeGreaterThanOrEqual(8);
			for (const word of words) expect(lemmas.has(word), `${lesson.id}: ${word}`).toBe(true);
		}
	});

	it('shows only sourced, confident, non-modern words as examples and exercises', () => {
		const rows = rootFamilies.flatMap((family) => family.branches);
		for (const lesson of sharafLessons) {
			const words = [...lesson.examples, ...lesson.exercises]
				.map((item) => item.arabic?.normalize('NFC') ?? '')
				.filter((text) => text && !/[\s.]/u.test(text));
			for (const word of words) {
				const usable = rows.filter(
					(branch) =>
						branch.lemma.normalize('NFC') === word &&
						branch.confidence === 'high' &&
						!branch.awaitsUstadz &&
						branch.register !== 'msa'
				);
				expect(usable.length, `${lesson.id}: ${word}`).toBeGreaterThan(0);
			}
		}
	});

	it('says that iʿlāl and ibdāl are not covered yet', () => {
		expect(mizanLesson.patterns.join(' ')).toContain('belum dibahas');
	});
});
