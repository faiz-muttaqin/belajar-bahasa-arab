import { describe, expect, it } from 'vitest';
import type { DalilSources, Supplication, SupplicationWord } from './types.js';
import {
	includesWholeWords,
	pendingRoots,
	publishable,
	sunnahNumber,
	validateSupplications
} from './validate.js';

// The sources write shadda before the vowel (U+0651 U+064E); canonical (NFC) order is the reverse.
const asSource = (text: string) => text.replace(/([\u064B-\u064E])\u0651/g, '\u0651$1');
const matn = asSource('‏"‏ الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا ‏"‏ وَإِلَيْهِ النُّشُورُ ‏.‏');
const sources: DalilSources = {
	hadith: [
		{
			book: 'bukhari',
			number: '1',
			text: matn,
			grades: [{ name: 'Al-Albani', grade: 'Sahih' }]
		},
		{ book: 'muslim', number: '9', text: 'نص سياق فقط', grades: [] }
	]
};
const rootLookup = (slug: string) =>
	slug === 'hmd' ? { root: 'حمد', lemmas: ['حَمْد', 'تَحْمِيد'] } : undefined;

const word: SupplicationWord = {
	surface: 'الْحَمْدُ',
	gloss: 'segala puji',
	root: 'حمد',
	rootFamilySlug: 'hmd',
	lemma: 'حَمْد'
};
const base: Supplication = {
	id: 'doa-uji',
	group: 'harian',
	occasion: 'Ketika menguji',
	title: 'Doa uji',
	arabic: asSource('الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا'),
	excerpt: { start: 'الْحَمْدُ', end: 'أَحْيَانَا' },
	translation: 'Segala puji bagi Allah yang menghidupkan kami.',
	dalil: [
		{ kind: 'hadith', sourceId: 'hadith-api-arabic', book: 'bukhari', number: '1', role: 'teks' }
	],
	words: [word],
	reviewStatus: 'draft',
	awaitsUstadz: true
};
const issuesOf = (entry: Supplication) =>
	validateSupplications([entry], sources, rootLookup).get(entry.id) ?? ['missing'];

describe('dalil validator', () => {
	it('accepts a reading whose Arabic is a run of whole words of the matn, byte for byte', () => {
		expect(issuesOf(base)).toEqual([]);
	});
	it('rejects an Arabic text that is not in the source', () => {
		expect(issuesOf({ ...base, arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَمَاتَنَا' }).join()).toMatch(
			/not a run of whole words/
		);
	});
	it('rejects text that differs only in the order of combining marks (no NFC masking)', () => {
		const reordered = base.arabic!.normalize('NFC');
		expect(reordered).not.toBe(base.arabic);
		expect(issuesOf({ ...base, arabic: reordered }).join()).toMatch(/not a run of whole words/);
	});
	it('rejects an excerpt cut inside a word', () => {
		expect(issuesOf({ ...base, arabic: 'حْمَدُ لِلَّهِ الَّذِي' }).join()).toMatch(/whole words/);
		expect(issuesOf({ ...base, arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَا' }).join()).toMatch(/whole words/);
		expect(includesWholeWords('وَالْحَمْدُ لِلَّهِ', 'الْحَمْدُ لِلَّهِ')).toBe(false);
		expect(includesWholeWords('وَالْحَمْدُ لِلَّهِ', 'وَالْحَمْدُ')).toBe(true);
		expect(includesWholeWords('أ ب', '')).toBe(false);
	});
	it('rejects an excerpt that drops or adds a word at either end of the recorded range', () => {
		// Whole words only, so the old substring check would have accepted both of these.
		const withoutFirst = asSource('لِلَّهِ الَّذِي أَحْيَانَا');
		expect(issuesOf({ ...base, arabic: withoutFirst }).join()).toMatch(/no longer starts with/);
		const withoutLast = asSource('الْحَمْدُ لِلَّهِ الَّذِي');
		expect(issuesOf({ ...base, arabic: withoutLast }).join()).toMatch(/no longer.*ends with/);
		const longer = asSource('الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا وَإِلَيْهِ');
		expect(issuesOf({ ...base, arabic: longer }).join()).toMatch(/ends with/);
		// Changing the record on purpose is allowed, and is visible in review.
		expect(
			issuesOf({
				...base,
				arabic: withoutFirst,
				excerpt: { start: asSource('لِلَّهِ'), end: 'أَحْيَانَا' },
				words: [{ surface: 'لِلَّهِ', gloss: 'bagi Allah' }]
			})
		).toEqual([]);
		expect(issuesOf({ ...base, excerpt: undefined }).join()).toMatch(/must be recorded/);
	});
	it('checks that the hadiths an ustadz point cites exist in the source', () => {
		const ok = { ustadz: 'Titik.', ustadzRefs: [{ book: 'bukhari', number: '1' }] } as const;
		expect(issuesOf({ ...base, ...ok })).toEqual([]);
		expect(
			issuesOf({ ...base, ...ok, ustadzRefs: [{ book: 'bukhari', number: '404' }] }).join()
		).toMatch(/ustadz ref.*not found/);
		expect(issuesOf({ ...base, ustadzRefs: ok.ustadzRefs }).join()).toMatch(
			/needs an ustadz point/
		);
	});
	it('rejects a word breakdown cut inside a word', () => {
		const cut = { ...word, surface: 'حَمْدُ' };
		expect(issuesOf({ ...base, words: [cut] }).join()).toMatch(/whole word run/);
	});
	it('rejects a hadith that is not in the snapshot, or no dalil at all', () => {
		const dalil = [{ ...base.dalil[0], number: '404' }] as unknown as Supplication['dalil'];
		expect(issuesOf({ ...base, dalil }).join()).toMatch(/not found in the source snapshot/);
		expect(issuesOf({ ...base, dalil: [] as unknown as Supplication['dalil'] }).join()).toMatch(
			/dalil is required/
		);
	});
	it('does not accept a konteks hadith as the source of the Arabic text', () => {
		const dalil = [{ ...base.dalil[0], role: 'konteks' }] as unknown as Supplication['dalil'];
		expect(issuesOf({ ...base, dalil }).join()).toMatch(/not a run of whole words/);
	});
	it('rejects a word that links to an unknown root, lemma or different root', () => {
		expect(issuesOf({ ...base, words: [{ ...word, rootFamilySlug: 'xxx' }] }).join()).toMatch(
			/unknown root/
		);
		expect(issuesOf({ ...base, words: [{ ...word, lemma: 'غَفَرَ' }] }).join()).toMatch(/lemma/);
		expect(issuesOf({ ...base, words: [{ ...word, root: 'غفر' }] }).join()).toMatch(
			/is not family/
		);
	});
	it('rejects project text that states a merit, also in title, occasion and by synonym', () => {
		for (const bad of [
			{ note: 'Keutamaannya besar.' },
			{ note: 'Dosanya dihapus bagi pembacanya.' },
			{ note: 'Fadhilahnya besar.' },
			{ ustadz: 'Pahala besar bagi pembacanya.' },
			{ note: 'Pembacanya dijaga dari bahaya.' },
			{ translation: 'Pahala besar bagi pembacanya banyak.' },
			{ occasion: 'Ketika ingin pahala besar' },
			{ title: 'Doa penuh keutamaan' }
		])
			expect(issuesOf({ ...base, ...bad }).join(), JSON.stringify(bad)).toMatch(/merit/);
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
	it('maps Muslim sub-numbers to the sunnah.com letter', () => {
		expect(sunnahNumber('713.01')).toBe('713a');
		expect(sunnahNumber('591')).toBe('591');
	});
});

describe('Qur’an policy (ADR-004 D-3)', () => {
	const hadithKonteks = {
		kind: 'hadith',
		sourceId: 'hadith-api-arabic',
		book: 'muslim',
		number: '9',
		role: 'konteks'
	} as const;
	const surah: Supplication = {
		id: 'surah-uji',
		group: 'pagi-petang',
		display: 'rujukan',
		occasion: 'Ketika sore dan pagi',
		title: 'Surah uji',
		dalil: [{ kind: 'quran', surah: 112, from: 1, to: 4, role: 'rujukan' }, hadithKonteks],
		words: [],
		reviewStatus: 'draft',
		awaitsUstadz: true
	};
	it('accepts a whole surah only as a reference with no text, translation or words', () => {
		expect(issuesOf(surah)).toEqual([]);
		expect(issuesOf({ ...surah, arabic: 'قُلْ هُوَ' }).join()).toMatch(/may not carry/);
		expect(issuesOf({ ...surah, excerpt: { start: 'قُلْ', end: 'هُوَ' } }).join()).toMatch(
			/may not carry/
		);
		expect(issuesOf({ ...surah, translation: 'Katakanlah: Dialah Allah.' }).join()).toMatch(
			/may not carry/
		);
		expect(issuesOf({ ...surah, words: [word] }).join()).toMatch(/may not carry/);
	});
	it('needs the hadith that tells to read the surah, and one Qur’an reference', () => {
		expect(
			issuesOf({ ...surah, dalil: [surah.dalil[0]] as unknown as Supplication['dalil'] }).join()
		).toMatch(/needs the hadith/);
		expect(
			issuesOf({ ...surah, dalil: [hadithKonteks] as unknown as Supplication['dalil'] }).join()
		).toMatch(/exactly one Qur’an reference/);
	});
	it('does not let a reading with text claim to be a whole-surah reference', () => {
		expect(issuesOf({ ...base, dalil: [...base.dalil, surah.dalil[0]] }).join()).toMatch(
			/needs display rujukan/
		);
	});
	it('accepts Qur’an words inside a hadith only without a project translation, with a note', () => {
		const quoted: Supplication = {
			...base,
			translation: undefined,
			note: 'Kutipan QS 43:13–14.',
			dalil: [...base.dalil, { kind: 'quran', surah: 43, from: 13, to: 14, role: 'kutipan' }]
		};
		expect(issuesOf(quoted)).toEqual([]);
		expect(issuesOf({ ...quoted, translation: 'Mahasuci Dia yang menundukkan.' }).join()).toMatch(
			/no project translation/
		);
		expect(issuesOf({ ...quoted, note: undefined }).join()).toMatch(/explaining note/);
	});
});
