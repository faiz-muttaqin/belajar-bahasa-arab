import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uj0', entry);
const M = maqayisRef(1, 457, 'جسم');
const W = wikt('jsm', 'جسم');

/**
 * ج س م: berkumpul menjadi tubuh yang besar. Ibnu Fāris: يدل على تجمع الشيء (berkumpulnya sesuatu).
 * Akar sehat: wazan dibaca dari lema. Artikel Lane memuat juga akar lain (ج س و) di entri-entri
 * terakhirnya; cabang di bawah hanya mengambil entri ج س م.
 */
export const jsm: RootFamily = {
	root: 'جسم',
	slug: 'jsm',
	core: {
		short: 'Berkumpul menjadi tubuh yang besar: tubuh, besar, dan mewujudkan.',
		id: 'Ibnu Fāris menyebut akar ini menunjuk pada تجمع الشيء, berkumpulnya sesuatu: الجسم, kata Ibnu Durayd, ialah كل شخص مدرك, “setiap wujud yang terindra”; الجسيم, العظيم الجسم, “yang besar tubuhnya”; dan الجسمان, الشخص, “wujud”. Lane mencatat جَسُمَ sebagai menjadi besar atau berbadan besar, dan جِسْم sebagai badan dengan anggota-anggotanya, sinonim جَسَد. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan memberi bentuk atau ukuran. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَجَمُّعُ الشَّيْءِ',
		quotes: [
			maqayis(1, 457, 'جسم', 'الجيم والسين والميم يدل على تجمع الشيء'),
			maqayis(1, 457, 'جسم', 'فالجسم كل شخص مدرك'),
			laneQuote('uj0', 1004, 'He, or it, (a thing, S,) was, or became, great, or large'),
			wiktQuote('jsm', 'جسم', 'related to giving form or size to')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jsm-jasuma',
			lemma: 'جَسُمَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi besar; berbadan besar',
			link: 'Kata kerja dasar akar ini (فَعُلَ, sifat yang melekat). Lane mencatat جَسُمَ sebagai “ia atau sesuatu menjadi besar”, atau besar tubuhnya, atau gemuk dan berbadan. Data kata kerja Wiktionary memberi arti menjadi besar, membengkak, dan membesar.',
			sources: [L(1004), verb('جسم-1'), W],
			confidence: 'high'
		},
		{
			id: 'jsm-jasamah',
			lemma: 'جَسَامَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'besarnya; kebesaran tubuh',
			link: 'Maṣdar جَسُمَ. Lane menulis inf. n. جَسَامَةٌ untuk جَسُمَ, dan data kata kerja Wiktionary serta halaman Appendix mencatat جَسَامَة sebagai maṣdar.',
			kindEvidence: L(1004),
			sources: [L(1004), verb('جسم-1'), W],
			confidence: 'high'
		},
		{
			id: 'jsm-jism',
			lemma: 'جِسْم',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'tubuh; badan; benda yang berwujud',
			link: 'Lane mencatat جِسْمٌ sebagai badan dengan anggota-anggotanya, sinonim جَسَد, dan secara umum benda yang berpanjang, berlebar, dan berukuran. Ibnu Fāris mengutip Ibnu Durayd: فالجسم كل شخص مدرك, “الجسم ialah setiap wujud yang terindra”. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1007), M, W],
			confidence: 'high'
		},
		{
			id: 'jsm-jusman',
			lemma: 'جُسْمَان',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَان',
			glossId: 'tubuh; wujud',
			link: 'Lane menyamakan جُسْمَانٌ dengan جِسْم, seluruh badan seseorang. Ibnu Fāris menulis والجسمان: الشخص, “الجسمان ialah wujud”. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1010), L(1007), M, W],
			confidence: 'high'
		},
		{
			id: 'jsm-jasim',
			lemma: 'جَسِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			verbForm: 1,
			glossId: 'besar; bertubuh besar; berat (masalah)',
			link: 'Sifat dari جَسُمَ. Lane mencatat جَسِيمٌ sebagai besar, besar tubuhnya, jamaknya جِسَام. Ibnu Fāris menulis والجسيم: العظيم الجسم. Data kata kerja Wiktionary mencatat جَسِيم sebagai bentuk pelaku جَسُمَ.',
			kindEvidence: verb('جسم-1'),
			sources: [L(1013), verb('جسم-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'jsm-ajsam',
			lemma: 'أَجْسَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih besar; paling besar',
			link: 'Lane mencatat أَجْسَمُ sebagai “lebih besar dan paling besar tubuhnya”. Halaman Appendix Wiktionary mencantumkannya sebagai kata sifat turunan akar ini.',
			kindEvidence: L(1014),
			sources: [L(1014), W],
			confidence: 'high'
		},
		{
			id: 'jsm-jassama',
			lemma: 'جَسَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuat berwujud; membesarkan; mewujudkan secara konkret',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat جسّم sebagai “ia membuatnya berwujud atau besar”, dan dalam kurung siku, membuatnya padat dengan panjang, lebar, dan tebal. Data kata kerja Wiktionary memberi arti mewujudkan secara konkret. Artinya sejalan dengan arah itu.',
			sources: [L(1005), verb('جسم-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'jsm-tajsim',
			lemma: 'تَجْسِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perwujudan; pembesaran',
			link: 'Maṣdar جَسَّمَ. Lane menulis inf. n. تَجْسِيمٌ untuk جسّم, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			sources: [L(1005), verb('جسم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'jsm-mujassam',
			lemma: 'مُجَسَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang diwujudkan; berwujud tiga dimensi',
			link: 'Pasif جَسَّمَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk II); halaman Appendix mencantumkan مُجَسَّم dan مُجَسَّمَة sebagai kata turunan akar ini.',
			kindEvidence: verb('جسم-II-1', true),
			sources: [verb('جسم-II-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'jsm-tajassama',
			lemma: 'تَجَسَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi berwujud; mengambil bentuk',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menyamakan تَجَسَّمَ dengan جَسُمَ, dan memberi arti kiasan تجسّم فِى عَيْنِى كَذَا, “hal itu menjelma bentuk di mataku”. Halaman Appendix Wiktionary memberi arti menjadi berwujud dan mengambil bentuk.',
			sources: [L(1006), W],
			confidence: 'high'
		}
	]
};
