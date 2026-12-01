import { describe, expect, it } from 'vitest';
import type { LearningAttempt } from '#lib/domain/roadmap/evidence.js';
import { lastOutcomes } from './kaidah-recall.js';

const base: LearningAttempt = {
	id: 'a',
	itemId: 'kaidah-recall-g01-idafah',
	lessonId: 'lesson-u5-01',
	contentRevision: 1,
	competencyIds: ['CB-09'],
	skill: 'recall',
	outcome: 'correct',
	assisted: false,
	selfAssessed: true,
	seenWhileAuthoring: false,
	at: 100
};

describe('lastOutcomes', () => {
	it('keeps the newest recall answer per item', () => {
		const result = lastOutcomes([
			{ ...base, id: 'old', at: 100, outcome: 'correct' },
			{ ...base, id: 'new', at: 200, outcome: 'incorrect' },
			{ ...base, id: 'other', itemId: 'kaidah-recall-g01-nat-manut', at: 50 }
		]);
		expect(result.get('kaidah-recall-g01-idafah')).toBe('incorrect');
		expect(result.get('kaidah-recall-g01-nat-manut')).toBe('correct');
	});

	it('ignores other skills and "dont_know"', () => {
		const result = lastOutcomes([
			{ ...base, id: 'x', skill: 'structure' },
			{ ...base, id: 'y', outcome: 'dont_know' }
		]);
		expect(result.size).toBe(0);
	});
});
