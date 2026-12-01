import { describe, expect, it } from 'vitest';
import {
	choiceNotes,
	contentRevisionOf,
	isDynamicChoice,
	newerChoice,
	restoreFrameChoice,
	type DynamicChoice
} from './dynamic-choices.js';

const stored: DynamicChoice = {
	cardId: 'sentence-g04-nominal-1',
	contentRevision: 123,
	selection: { frame: 'g04-nominal-1-alt' },
	at: 100
};
const exists = (id: string) => id === 'g04-nominal-1-alt';

describe('D-06 stored example choice', () => {
	it('accepts a well-formed record and rejects malformed ones', () => {
		expect(isDynamicChoice(stored)).toBe(true);
		for (const bad of [
			null,
			[],
			{ ...stored, cardId: '' },
			{ ...stored, cardId: 'has space' },
			{ ...stored, contentRevision: 0 },
			{ ...stored, at: 1.5 },
			{ ...stored, selection: {} },
			{ ...stored, selection: { frame: 7 } },
			{ ...stored, selection: { 'bad key': 'x' } },
			{ ...stored, selection: { frame: '' } }
		])
			expect(isDynamicChoice(bad)).toBe(false);
	});

	it('keeps the newest write and is idempotent for equal timestamps', () => {
		const newer = { ...stored, at: 200, selection: { frame: 'other' } };
		expect(newerChoice(undefined, stored)).toBe(stored);
		expect(newerChoice(stored, newer)).toBe(newer);
		expect(newerChoice(newer, stored)).toBe(newer);
		expect(newerChoice(stored, { ...stored, selection: { frame: 'later' } })).toBe(stored);
	});

	it('derives a stable positive revision that changes with the card', () => {
		const card = { id: 'a', tokens: ['x', 'y'] };
		expect(contentRevisionOf(card)).toBe(contentRevisionOf({ ...card }));
		expect(contentRevisionOf(card)).toBeGreaterThan(0);
		expect(contentRevisionOf(card)).not.toBe(contentRevisionOf({ ...card, tokens: ['x', 'z'] }));
		expect(Number.isSafeInteger(contentRevisionOf(undefined))).toBe(true);
	});

	it('restores a choice only for an unchanged card and an existing frame', () => {
		expect(restoreFrameChoice(undefined, 123, 'orig', exists)).toEqual({
			note: '',
			discard: false
		});
		expect(restoreFrameChoice(stored, 123, 'orig', exists)).toEqual({
			frameId: 'g04-nominal-1-alt',
			note: choiceNotes.restored,
			discard: false
		});
	});

	it('falls back to the original with a short note, and asks to drop the record', () => {
		expect(restoreFrameChoice(stored, 123, 'orig', () => false)).toEqual({
			note: choiceNotes.frameGone,
			discard: true
		});
		expect(restoreFrameChoice(stored, 999, 'orig', exists)).toEqual({
			note: choiceNotes.cardChanged,
			discard: true
		});
		const pointsAtOriginal = { ...stored, selection: { frame: 'orig' } };
		expect(restoreFrameChoice(pointsAtOriginal, 123, 'orig', () => true)).toEqual({
			note: '',
			discard: true
		});
		const wrongKey = { ...stored, selection: { subject: 'x' } };
		expect(restoreFrameChoice(wrongKey, 123, 'orig', () => true).frameId).toBeUndefined();
	});
});
