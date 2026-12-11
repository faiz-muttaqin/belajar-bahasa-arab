import { describe, expect, it } from 'vitest';
import { splitMixedText } from './mixed-text.js';

describe('splitMixedText', () => {
	it('keeps a Latin-only label as one Latin segment', () => {
		expect(splitMixedText('Wiktionary · Lampiran angka')).toEqual([
			{ arabic: false, text: 'Wiktionary · Lampiran angka' }
		]);
	});

	it('isolates the Arabic run of a lesson-reference label', () => {
		expect(splitMixedText('Madinah Arabic · Pelajaran 42: كَمْ dan jam')).toEqual([
			{ arabic: false, text: 'Madinah Arabic · Pelajaran 42: ' },
			{ arabic: true, text: 'كَمْ' },
			{ arabic: false, text: ' dan jam' }
		]);
	});

	it('keeps a phrase with several words, harakat and shadda in one Arabic run', () => {
		const segments = splitMixedText('Bentuk مُعَلِّمٌ dan كَمْ جَامِعَةً.');
		expect(segments.filter((s) => s.arabic).map((s) => s.text)).toEqual(['مُعَلِّمٌ', 'كَمْ جَامِعَةً']);
		expect(segments.at(-1)).toEqual({ arabic: false, text: '.' });
	});

	it('does not join Arabic runs across Latin text or punctuation', () => {
		const segments = splitMixedText('ا (ب) ج');
		expect(segments.filter((s) => s.arabic).map((s) => s.text)).toEqual(['ا', 'ب', 'ج']);
	});

	it('drops empty segments, so a label that starts with Arabic has no empty Latin part', () => {
		expect(splitMixedText('كَمْ')).toEqual([{ arabic: true, text: 'كَمْ' }]);
		expect(splitMixedText('')).toEqual([]);
	});
});
