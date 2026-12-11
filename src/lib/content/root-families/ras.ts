import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M = maqayisRef(2, 471, 'رءس', 'رأس');
const W = wikt('ras', 'رءس');

/**
 * ر أ س (Lane: ر أ س; Wiktionary: ر ء س): kepala. Ibnu Fāris: asal yang menunjuk pada تجمع وارتفاع
 * (berkumpul dan tinggi). Dari situ kepala, bagian teratas, dan pemimpin (رئيس). Akar berhamzah: wazan
 * ditulis eksplisit.
 */
export const ras: RootFamily = {
	root: 'رءس',
	slug: 'ras',
	core: {
		short: 'Kepala: kepala dan bagian teratas, dan dari situ kepala kaum (pemimpin).',
		id: 'Ibnu Fāris menyebut akar ini sebagai asal yang menunjuk pada تجمع وارتفاع, berkumpul dan ketinggian: الرأس, kepala manusia dan lainnya, الرأس juga kelompok besar, الأرأس, orang yang kepalanya besar, dan الرئيس dalam arti yang dipukul kepalanya, serta أنت على رئاس أمرك, “engkau pada pucuk urusanmu”. Lane mencatat رَأَسَهُ sebagai memukul kepalanya, dan, secara kiasan, رَأَسَ القَوْمَ (maṣdar رِئَاسَة) sebagai menjadi kepala atau pemimpin kaum itu, dan رَأْسٌ sebagai kepala manusia dan hewan serta bagian teratas benda. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan kepala. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَجَمُّعٌ وَارْتِفَاعٌ',
		quotes: [
			maqayis(2, 471, 'رءس', 'الراء والهمزة والسين أصل يدل على تجمع وارتفاع', 'رأس'),
			maqayis(2, 471, 'رءس', 'فالرأس رأس الإنسان وغيره', 'رأس'),
			laneQuote('ur0', 40, 'The head of a man and of any animal'),
			wiktQuote('ras', 'رءس', 'related to the head')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ras-raasa',
			lemma: 'رَأَسَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memimpin; menjadi kepala atas; memukul kepalanya',
			link: 'Kata kerja dasar akar ini. Lane mencatat رَأَسَهُ sebagai memukul atau melukai kepalanya, dan secara kiasan رَأَسَ القَوْمَ (maṣdar رِئَاسَة) sebagai “ia menjadi kepala, pemimpin, atau penguasa kaum itu”. Data kata kerja Wiktionary memberi arti memimpin, mengetuai, dan mengelola.',
			sources: [L(36), verb('رأس-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'ras-ras',
			lemma: 'رَأْس',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'kepala; bagian teratas; ujung',
			link: 'Ibnu Fāris menulis فالرأس رأس الإنسان وغيره, “الرأس ialah kepala manusia dan lainnya”, dan الجماعة الضخمة dalam arti kelompok besar. Lane mencatat رَأْسٌ sebagai kepala manusia dan hewan, dan bagian teratas atau puncak apa pun, misalnya gunung dan lembah. Halaman Appendix Wiktionary memberi arti kepala, pemimpin, puncak, dan ujung.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(40), M, W],
			confidence: 'high'
		},
		{
			id: 'ras-riasah',
			lemma: 'رِئَاسَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'kepemimpinan; jabatan kepala',
			link: 'Maṣdar رَأَسَ dalam arti memimpin. Lane menulis inf. n. رِئَاسَةٌ untuk رَأَسَ القَوْمَ, dan data kata kerja Wiktionary serta halaman Appendix (I-vn-head) mencatatnya sebagai maṣdar dengan arti kepemimpinan dan pengelolaan.',
			kindEvidence: L(36),
			sources: [L(36), verb('رأس-1'), W],
			confidence: 'high'
		},
		{
			id: 'ras-raisun',
			lemma: 'رَئِيس',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kepala; pemimpin; ketua; presiden',
			link: 'Lane mencatat رَئِيسٌ secara kiasan sebagai kepala, pemimpin, penguasa, atau gubernur suatu kaum, dan arti asalnya “yang dipukul atau terluka kepalanya”. Ibnu Fāris menulis والرئيس: الذي قد ضرب [رأسه], “yang dipukul kepalanya”. Halaman Appendix Wiktionary memberi arti kepala, pemimpin, atasan, dan presiden.',
			note: 'Arti “presiden” hanya dari Wiktionary; arti “yang dipukul kepalanya” dicatat Ibnu Fāris dan Lane sebagai arti pertama. Jenis tidak ditetapkan.',
			sources: [L(44), M, W],
			confidence: 'high'
		},
		{
			id: 'ras-rais-fail',
			lemma: 'رَائِس',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memimpin; yang menonjol di depan',
			link: 'Pelaku رَأَسَ menurut data kata kerja Wiktionary. Lane memakai رَائِس untuk yang menonjol, mis. kepala lembah dan awan yang mendahului awan lain, dan sepadan dengan رَئِيس.',
			sources: [L(49), verb('رأس-1')],
			confidence: 'high'
		},
		{
			id: 'ras-marus',
			lemma: 'مَرْؤُوس',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipimpin; bawahan',
			link: 'Pasif رَأَسَ menurut data kata kerja Wiktionary, dan halaman Appendix memberi arti “bawahan”. Lane memakai مَرْؤُوس untuk yang terluka kepalanya, sepadan dengan رَئِيس dalam arti pertama.',
			note: 'Arti “bawahan” dari Wiktionary; arti “yang terluka kepalanya” dari Lane.',
			sources: [verb('رأس-1'), L(56), W],
			confidence: 'medium'
		},
		{
			id: 'ras-arass',
			lemma: 'أَرْأَس',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang kepalanya besar',
			link: 'Ibnu Fāris menulis والأرأس: الرجل العظيم الرأس, “laki-laki yang besar kepalanya”. Lane mencatat أَرْأَسُ sebagai yang berkepala besar, untuk manusia, domba, dan kambing.',
			note: 'Pola أَفْعَل di sini menunjukkan sifat keadaan, bukan perbandingan; jenis tidak ditetapkan.',
			sources: [L(51), M],
			confidence: 'high'
		},
		{
			id: 'ras-raassa',
			lemma: 'رَأَّسَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengangkat sebagai kepala; menjadikan pemimpin',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Data kata kerja Wiktionary memberi arti mengangkat sebagai pemimpin atau ketua, dan halaman Appendix menuliskan bentuk II. Lane mencatat رَأَّسْتُهُ (maṣdar تَرْئِيس) sebagai “aku menjadikannya رَئِيس atas kaum itu”, dan رَأَّسُوهُ عَلَى أَنْفُسِهِمْ sebagai “mereka menjadikannya pemimpin atas diri mereka”, sehingga arti itu didukung langsung. Lane memuat juga رأّس dalam arti lain untuk biawak yang keluar sarang dengan kepala di depan. Artinya sejalan dengan arah itu.',
			sources: [verb('رأس-II-1', true), L(37), W],
			confidence: 'high'
		},
		{
			id: 'ras-taraassa',
			lemma: 'تَرَأَّسَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi atau diangkat menjadi pemimpin atas; mengetuai',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat ترأّس عَلَى القَوْمِ sebagai “ia diangkat atau menjadi kepala, pemimpin, atau penguasa atas kaum itu”. Data kata kerja Wiktionary memberi arti mengetuai dan memimpin.',
			sources: [L(38), verb('ترأس-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'ras-taraus',
			lemma: 'تَرَؤُّس',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'pengetuaan; kepemimpinan',
			link: 'Maṣdar تَرَأَّسَ menurut data kata kerja Wiktionary; halaman Appendix (V-vn) memberi arti pengelolaan dan jabatan ketua.',
			sources: [verb('ترأس-V-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'ras-irtaasa',
			lemma: 'اِرْتَأَسَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi kepala atas; berada di atas kepala sesuatu',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat ارتأس الشَّىْءَ sebagai “ia atau sesuatu itu berada di atas kepala sesuatu”, dan ارتأس عَلَيْهِمْ sepadan dengan ترأّس. Data kata kerja Wiktionary memberi arti diangkat menjadi kepala.',
			sources: [L(39), L(38), verb('ارتأس-VIII-1', true), W],
			confidence: 'high'
		}
	]
};
