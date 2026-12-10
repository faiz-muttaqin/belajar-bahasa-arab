import { describe, expect, it } from 'vitest';
import type { DalilSources, Supplication, SupplicationWord } from './types.js';
import { pendingRoots, publishable, quranText, validateSupplications } from './validate.js';

const sources: DalilSources = {
	hadith: [
		{
			book: 'bukhari',
			number: '1',
			text: '‏"‏ الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا ‏"‏ وَإِلَيْهِ النُّشُورُ ‏.‏',
			grades: [{ name: 'Al-Albani', grade: 'Sahih' }]
		},
		{ book: 'muslim', number: '9', text: 'نص سياق فقط', grades: [] }
	],
	quran: [
		{ surah: 112, ayah: 1, text: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ' },
		{ surah: 112, ayah: 2, text: 'ٱللَّهُ ٱلصَّمَدُ' }
	]
};
const rootLookup = (slug: string) =>
	slug === 'hmd' ? { root: 'حمد', lemmas: ['حَمْد', 'تَحْمِيد'] } : undefined;

const base: Supplication = {
	id: 'doa-uji',
	group: 'harian',
	occasion: 'Ketika menguji',
	title: 'Doa uji',
	arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا',
	translation: 'Segala puji bagi Allah yang menghidupkan kami.',
	dalil: [
		{ kind: 'hadith', sourceId: 'hadith-api-arabic', book: 'bukhari', number: '1', role: 'teks' }
	],
	words: [
		{ surface: 'الْحَمْدُ', gloss: 'segala puji', root: 'حمد', rootFamilySlug: 'hmd', lemma: 'حَمْد' }
	],
	reviewStatus: 'draft',
	awaitsUstadz: true
};
const issuesOf = (entry: Supplication) =>
	validateSupplications([entry], sources, rootLookup).get(entry.id) ?? ['missing'];

describe('dalil validator', () => {
	it('accepts a reading whose Arabic is a verbatim part of the matn', () => {
		expect(issuesOf(base)).toEqual([]);
	});
	it('rejects an Arabic text that is not in the source', () => {
		expect(issuesOf({ ...base, arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَمَاتَنَا' }).join()).toMatch(/does not match/);
	});
	it('rejects a hadith that is not in the snapshot', () => {
		const dalil = [{ ...base.dalil[0], number: '404' }] as unknown as Supplication['dalil'];
		expect(issuesOf({ ...base, dalil }).join()).toMatch(/not found in the source snapshot/);
	});
	it('rejects a reading with no dalil', () => {
		expect(issuesOf({ ...base, dalil: [] as unknown as Supplication['dalil'] }).join()).toMatch(
			/dalil is required/
		);
	});
	it('does not accept a konteks hadith as the source of the Arabic text', () => {
		const dalil = [{ ...base.dalil[0], role: 'konteks' }] as unknown as Supplication['dalil'];
		expect(issuesOf({ ...base, dalil }).join()).toMatch(/does not match/);
	});
	it('compares a Qur’an reading with the Tanzil text without the basmala', () => {
		expect(quranText(sources, 112, 1, 2)).toBe('قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ');
		const quran: Supplication = {
			...base,
			arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ',
			dalil: [{ kind: 'quran', sourceId: 'tanzil-uthmani', surah: 112, from: 1, to: 2 }],
			words: [{ surface: 'أَحَدٌ', gloss: 'satu' }]
		};
		expect(issuesOf(quran)).toEqual([]);
		// A Qur’an reading equals its cited range: a partial text needs a narrower range.
		expect(issuesOf({ ...quran, arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ' }).join()).toMatch(/does not match/);
		expect(issuesOf({ ...quran, arabic: 'قُلْ هُوَ ٱللَّهُ وَاحِدٌ' }).join()).toMatch(/does not match/);
	});
	it('rejects a word that links to an unknown root or lemma', () => {
		const word: SupplicationWord = {
			surface: 'الْحَمْدُ',
			gloss: 'segala puji',
			root: 'حمد',
			rootFamilySlug: 'hmd',
			lemma: 'حَمْد'
		};
		expect(issuesOf({ ...base, words: [{ ...word, rootFamilySlug: 'xxx' }] }).join()).toMatch(
			/unknown root/
		);
		expect(issuesOf({ ...base, words: [{ ...word, lemma: 'غَفَرَ' }] }).join()).toMatch(/lemma/);
		expect(issuesOf({ ...base, words: [{ ...word, root: 'غفر' }] }).join()).toMatch(
			/is not family/
		);
		expect(issuesOf({ ...base, words: [{ ...word, surface: 'كَلِمَة' }] }).join()).toMatch(
			/not part of the Arabic/
		);
	});
	it('rejects project text that states a merit', () => {
		expect(issuesOf({ ...base, note: 'Keutamaannya besar.' }).join()).toMatch(/merit/);
		expect(
			issuesOf({ ...base, translation: 'Pahala bagi yang membacanya banyak.' }).join()
		).toMatch(/merit/);
	});
	it('keeps only readings without issues, and lists pending roots', () => {
		const bad = { ...base, id: 'doa-rusak', arabic: 'xx' };
		const pendingWord = {
			...base,
			id: 'doa-tertunda',
			words: [{ surface: 'الْحَمْدُ', gloss: 'puji', root: 'حمد', rootPending: true }]
		};
		const entries = [base, bad, pendingWord];
		const issues = validateSupplications(entries, sources, rootLookup);
		expect(publishable(entries, issues).map((e) => e.id)).toEqual(['doa-uji', 'doa-tertunda']);
		expect([...pendingRoots(entries).keys()]).toEqual(['حمد']);
		expect(publishable(entries, new Map()).length).toBe(0);
	});
});
