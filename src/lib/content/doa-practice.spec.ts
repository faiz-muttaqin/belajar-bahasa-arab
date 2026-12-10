import { describe, expect, it } from 'vitest';
import { doaPractice, doaPracticeSpecs } from './doa-practice.js';
import { supplications } from './doa-dzikir.js';

describe('DZ-05 practice', () => {
	it('uses words that are in the cited reading and answers with its gloss', () => {
		for (const spec of doaPracticeSpecs) {
			const entry = supplications.find((s) => s.id === spec.entryId);
			expect(entry, spec.id).toBeDefined();
			expect(entry!.arabic ?? '', spec.id).toContain(spec.word);
			const word = entry!.words.find((w) => w.surface === spec.word);
			expect(word, spec.id).toBeDefined();
			const right = spec.choices[spec.correct].toLowerCase();
			const gloss = word!.gloss.toLowerCase();
			expect(
				gloss.includes(right) || right.includes(gloss),
				`${spec.id}: ${right} vs ${gloss}`
			).toBe(true);
		}
	});
	it('has distinct choices, stable ids and a dalil source on every question', () => {
		const questions = doaPractice();
		expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
		for (const q of questions) {
			expect(new Set(q.choices).size).toBe(3);
			expect(q.sources.length).toBeGreaterThan(0);
			expect(q.sources[0]?.href).toMatch(/^https:\/\/sunnah\.com\//);
		}
	});
});
