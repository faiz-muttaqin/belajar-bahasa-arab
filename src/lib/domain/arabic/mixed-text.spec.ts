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

describe('splitMixedText, perapian 2', () => {
	it('keeps tatweel, Arabic comma and question mark, and Arabic-Indic digits in the Arabic run', () => {
		const segments = splitMixedText('Latihan ٣ ـــ كَمْ، هَلْ؟ selesai');
		expect(segments.filter((s) => s.arabic).map((s) => s.text)).toEqual(['٣ ـــ كَمْ، هَلْ؟']);
		expect(segments.at(-1)).toEqual({ arabic: false, text: ' selesai' });
	});

	it('ends an Arabic run at Arabic punctuation followed by Latin text', () => {
		expect(splitMixedText('Kata كَمْ، dan jam').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'كَمْ،' }
		]);
	});

	it('joins Arabic words separated by a double space or a no-break space', () => {
		expect(splitMixedText('Frasa كَمْ  جَامِعَةً selesai').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'كَمْ  جَامِعَةً' }
		]);
		expect(splitMixedText('Frasa كَمْ جَامِعَةً selesai').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'كَمْ جَامِعَةً' }
		]);
	});

	it('joins Arabic words across a zero-width non-joiner', () => {
		expect(splitMixedText('Kata كِتَاب‌ات selesai').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'كِتَاب‌ات' }
		]);
	});

	it('keeps the ligature ﷺ (U+FDFA) and presentation forms as Arabic', () => {
		expect(splitMixedText('Setelah ﷺ selesai')).toEqual([
			{ arabic: false, text: 'Setelah ' },
			{ arabic: true, text: 'ﷺ' },
			{ arabic: false, text: ' selesai' }
		]);
		// Arabic presentation forms B (U+FE70 to U+FEFF), for example a final-form letter.
		expect(splitMixedText('Bentuk ﻡ selesai').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'ﻡ' }
		]);
		// Presentation forms A (U+FB50 to U+FDFF), for example a ligature of lam and alef.
		expect(splitMixedText('Bentuk ﻻ selesai').filter((s) => s.arabic)).toEqual([
			{ arabic: true, text: 'ﻻ' }
		]);
	});
});
