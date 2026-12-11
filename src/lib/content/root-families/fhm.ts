import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uf0', entry);
const M = maqayisRef(4, 457, 'فهم');
const W = wikt('fhm', 'فهم');

/**
 * ف ه م: memahami. Ibnu Fāris hanya menulis satu kalimat pendek (علم الشيء, mengetahui sesuatu, “begitu
 * kata ahli bahasa”) dan menyebut Fahm sebagai nama suku. Akar sehat: wazan dibaca dari lema.
 */
export const fhm: RootFamily = {
	root: 'فهم',
	slug: 'fhm',
	core: {
		short: 'Memahami: menangkap maksud sesuatu dengan akal.',
		id: 'Ibnu Fāris menulis entri akar ini hanya satu kalimat: الفاء والهاء والميم علم الشيء, “mengetahui sesuatu”, dengan tambahan كذا يقولون أهل اللغة, “begitu kata ahli bahasa”, dan bahwa فهم nama suatu suku. Lane mencatat فَهِمَهُ sebagai “ia memahaminya, atau mengetahuinya dengan akal”, sinonim عَقَلَهُ dan عَلِمَهُ, dan menjelaskan فَهْم sebagai menangkap makna dari kata, atau kecepatan perpindahan pikiran dari yang tampak ke yang dimaksud. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan memahami. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'عِلْمُ الشَّيْءِ',
		quotes: [
			maqayis(4, 457, 'فهم', 'الفاء والهاء والميم علم الشيء، كذا يقولون أهل اللغة'),
			laneQuote('uf0', 2116, 'He understood it, or knew it with the mind'),
			wiktQuote('fhm', 'فهم', 'Related to understanding')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fhm-fahima',
			lemma: 'فَهِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'memahami; mengerti',
			link: 'Kata kerja dasar akar ini. Lane mencatat فَهِمَهُ (مضارع يَفْهَمُ) sebagai “ia memahaminya atau mengetahuinya dengan akal”, sinonim عَقَلَهُ dan عَلِمَهُ. Ibnu Fāris menulis علم الشيء. Data kata kerja Wiktionary memberi arti memahami, belajar, dan memperhatikan.',
			sources: [L(2116), verb('فهم-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'fhm-fahm',
			lemma: 'فَهْم',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemahaman; kemampuan memahami',
			link: 'Maṣdar فَهِمَ. Lane menulis فَهْمٌ sebagai maṣdar bentuk I atau kata benda yang dipakai sebagai maṣdar, dan menjelaskannya sebagai menangkap makna dari kata, atau cepatnya perpindahan pikiran dari yang tampak ke yang dimaksud. Halaman Appendix Wiktionary memberi arti “pemahaman”, jamak فُهُوم atau أَفْهَام.',
			kindEvidence: L(2123),
			sources: [L(2123), L(2116), verb('فهم-1'), W],
			confidence: 'high'
		},
		{
			id: 'fhm-fahim-sifat',
			lemma: 'فَهِم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِل',
			verbForm: 1,
			glossId: 'cepat paham',
			link: 'Sifat dari فَهِمَ. Lane mencatat فَهِمٌ untuk orang yang cepat paham (سَرِيعُ الفَهْمِ), dan data kata kerja Wiktionary mencatatnya sebagai bentuk pelaku فَهِمَ (فَعِل).',
			kindEvidence: L(2124),
			sources: [L(2124), verb('فهم-1'), W],
			confidence: 'high'
		},
		{
			id: 'fhm-fahim',
			lemma: 'فَهِيم',
			kind: 'mubalaghah',
			pattern: 'فَعِيل',
			glossId: 'yang sangat paham; berpemahaman luas',
			link: 'Lane mencatat فَهِيمٌ sebagai orang yang banyak pahamnya (كَثِيرُ الفَهْمِ), kata sifat bermakna lebih kuat. Lane juga menyebut فَهُمَ, “ia menjadi فَهِيم”, seperti عَلُمَ menjadi عَلِيم.',
			kindEvidence: L(2125),
			sources: [L(2125), L(2116), W],
			confidence: 'high'
		},
		{
			id: 'fhm-fahhamah',
			lemma: 'فَهَّامَة',
			kind: 'mubalaghah',
			pattern: 'فَعَّالَة',
			glossId: 'yang amat sangat paham (bentuk penguat ganda)',
			link: 'Lane menyebut فَهَّامَةٌ sebagai bentuk yang bermakna lebih kuat lagi daripada فَهِيم: “doubly intensive”, sangat paham. Pola فَعَّالَة pada umumnya menyatakan yang sangat atau banyak melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan.',
			kindEvidence: L(2125),
			sources: [L(2126), L(2125), W],
			confidence: 'high'
		},
		{
			id: 'fhm-mafhum',
			lemma: 'مَفْهُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipahami; (kemudian) makna atau konsep',
			link: 'Pasif فَهِمَ. Lane mencatat مَفْهُومٌ sebagai “yang dipahami atau diketahui”, dan, dalam kurung siku, لَفْظٍ مَفْهُومٌ sebagai makna yang dipahami dari suatu kata. Halaman Appendix Wiktionary memberi arti “konsep”.',
			note: 'Arti “makna” dalam kurung siku adalah tambahan Lane; arti “konsep” dari Wiktionary.',
			sources: [L(2128), verb('فهم-1'), W],
			confidence: 'high'
		},
		{
			id: 'fhm-fahhama',
			lemma: 'فَهَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuat paham; menjelaskan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat فَهَّمْتُهُ (maṣdar تَفْهِيم) sebagai “aku membuatnya paham”, sepadan dengan أَفْهَمْتُهُ. Artinya sejalan dengan arah itu.',
			sources: [L(2118), verb('فهم-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'fhm-afhama',
			lemma: 'أَفْهَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat paham; memberi pengertian',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat أَفْهَمْتُهُ sebagai “aku membuatnya paham atau tahu sesuatu”, dan data kata kerja Wiktionary memberi arti membuat paham dan mengajar.',
			sources: [L(2118), verb('أفهم-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'fhm-tafahhama',
			lemma: 'تَفَهَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'memahami sedikit demi sedikit; berusaha memahami',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau melakukan dengan upaya (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تفهّمهُ sebagai “ia memahaminya satu demi satu” (ucapan), dan dalam kurung siku berusaha memahaminya. Data kata kerja Wiktionary memberi arti memahami berangsur-angsur.',
			sources: [L(2119), verb('تفهم-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'fhm-tafahama',
			lemma: 'تَفَاهَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling memahami; mencapai kesepahaman',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di data kata kerja Wiktionary, mencapai kesepahaman dan saling mengerti, sejalan. Lane mencatat التَّفَاهُم sama dengan التَّفَهُّم, berusaha atau berlagak memahami.',
			note: 'Arti “saling memahami” dari data kata kerja Wiktionary; Lane mencatat arti lain (berusaha atau berlagak memahami).',
			sources: [verb('تفاهم-VI-1', true), L(2119), W],
			confidence: 'medium'
		},
		{
			id: 'fhm-istafhama',
			lemma: 'اِسْتَفْهَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta penjelasan; bertanya agar paham',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اِسْتَفْهَمَنِى الشَّىْءَ sebagai “ia meminta aku memahamkan sesuatu itu kepadanya”. Data kata kerja Wiktionary memberi arti bertanya dan meminta penjelasan.',
			sources: [L(2122), verb('استفهم-X-1', true), W],
			confidence: 'high'
		},
		{
			id: 'fhm-istifham',
			lemma: 'اِسْتِفْهَام',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'permintaan penjelasan; pertanyaan',
			link: 'Maṣdar اِسْتَفْهَمَ menurut data kata kerja Wiktionary. Halaman Appendix mencantumkan اِسْتِفْهَامِيّ, “bersifat pertanyaan”, dan عَلَامَةُ ٱسْتِفْهَام, “tanda tanya”.',
			note: 'Arti “tanda tanya” adalah arti turunan dari Wiktionary.',
			sources: [verb('استفهم-X-1', true), W],
			confidence: 'medium'
		}
	]
};
