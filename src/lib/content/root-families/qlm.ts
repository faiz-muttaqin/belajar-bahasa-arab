import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uq1', entry);
const M = maqayisRef(5, 15, 'قلم');

/**
 * ق ل م: merapikan sesuatu dengan memotong atau meraut; dari situ memotong kuku dan pena. Akar
 * sehat: wazan diperiksa terhadap lema. Tidak ada halaman Appendix Wiktionary dan artikel Lane
 * sangat pendek (tiga entri, dua di antaranya hanya rujuk-silang): sumbernya juga entri lema
 * Wiktionary, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const qlm: RootFamily = {
	root: 'قلم',
	slug: 'qlm',
	core: {
		short: 'Merapikan sesuatu dengan memotong atau meraut; dari situ memotong kuku dan pena.',
		id: 'Ibnu Fāris menyebut akar ق ل م sebagai asal yang sahih yang menunjukkan تسوية شيء عند بريه وإصلاحه: meratakan atau merapikan sesuatu ketika diraut atau dipotong, dan memperbaikinya. Contohnya قلمت الظفر (aku memotong kuku), مقلوم الأظفار (orang yang kukunya dipotong), dan القلامة, sisa yang jatuh dari kuku yang dipotong. Dari asal itu ia menyebut bahwa القلم (pena) dinamai demikian, kata mereka, karena ia diraut seperti kuku dipotong. Lane mencatat قَلَمٌ sebagai buluh tulis yang sudah disiapkan, yaitu pena. Entri Wiktionary قلم memisahkan beberapa hal: kata kerja قَلَمَ (memotong, memangkas), kata benda قَلَم (pena), dan maṣdar قَلْم. Untuk kata benda itu Wiktionary menyebut asal dari κάλαμος (Yunani), menurut Nöldeke dan Jeffery lewat bahasa Ge‘ez, dan mencatat pendapat Leslau bahwa kata Ge‘ez itu bisa berasal dari bahasa Arab; pandangan ini berbeda dari keterangan Ibnu Fāris. Pembacaan di sini mengikuti Ibnu Fāris sebagai asosiasi makna menurut kitab, bukan klaim sejarah bahasa; kedua pandangan itu dicatat apa adanya. Artikel Lane untuk akar ini sangat pendek, jadi banyak butir bersandar pada Ibnu Fāris dan Wiktionary.',
		keyAr: 'تَسْوِيَةُ شَيْءٍ عِنْدَ بَرْيِهِ وَإِصْلَاحِهِ',
		quotes: [
			maqayis(5, 15, 'قلم', 'القاف واللام والميم أصل صحيح يدل على تسوية شيء عند بريه وإصلاحه.'),
			maqayis(5, 16, 'قلم', 'قالوا: سمي به لأنه يقلم منه كما يقلم من الظفر'),
			laneQuote('uq1', 315, 'A writing-reed prepared for writing; a reed-pen')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qlm-qalama',
			lemma: 'قَلَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memotong; memangkas (misalnya kuku); membuat garis-garis',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut قلمت الظفر, “aku memotong kuku”, sebagai contoh arti pokok merapikan sesuatu dengan memotongnya. Wiktionary mencatat arti memotong, memangkas, membuat garis-garis, dan mencukur bulu domba.',
			sources: [verb('قلم-1'), wiktLemma('qlm', 'قلم'), M],
			confidence: 'high'
		},
		{
			id: 'qlm-qallama',
			lemma: 'قَلَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memotong berulang kali; membuat garis-garis',
			link: 'Bentuk II (فَعَّلَ) umumnya menyatakan perbuatan yang banyak atau berulang. Wiktionary mencatat arti memotong banyak atau sering, dan membuat garis-garis.',
			sources: [verb('قلم-II-1', true), wiktLemma('qlm', 'قلم')],
			confidence: 'medium'
		},
		{
			id: 'qlm-qalm',
			lemma: 'قَلْم',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemotongan; pemangkasan',
			link: 'Maṣdar dari قَلَمَ: Wiktionary mencatatnya sebagai entri tersendiri (verbal noun) dan data kata kerjanya mencantumkan maṣdar yang sama.',
			kindEvidence: wiktLemma('qlm', 'قلم'),
			sources: [wiktLemma('qlm', 'قلم'), verb('قلم-1')],
			confidence: 'medium'
		},
		{
			id: 'qlm-qalam',
			lemma: 'قَلَم',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'pena (buluh tulis yang disiapkan); (Wiktionary juga) pensil',
			link: 'Lane mencatat قَلَمٌ sebagai buluh tulis yang sudah disiapkan, yaitu pena. Ibnu Fāris menyebut القلم dinamai demikian, kata mereka, karena ia diraut seperti kuku dipotong. Wiktionary mencatat arti pena, pensil, tulisan, dan gaya tulisan.',
			kindEvidence: L(315),
			note: 'Wiktionary memuat pandangan lain tentang asal kata benda ini (asal Yunani, menurut Nöldeke dan Jeffery lewat Ge‘ez); lihat penjelasan inti. Jenisnya dipilih dari kandidat pola berdasarkan arti kata benda di Lane.',
			sources: [L(315), wiktLemma('qlm', 'قلم'), M, maqayisRef(5, 16, 'قلم')],
			confidence: 'high'
		},
		{
			id: 'qlm-qulamah',
			lemma: 'قُلَامَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'potongan kuku (yang jatuh ketika dipotong)',
			link: 'Ibnu Fāris menyebut القلامة sebagai apa yang jatuh dari kuku apabila dipotong.',
			note: 'Salinan Maqāyīs yang dipakai tidak berharakat; harakat kata ini adalah bacaan penyusun daftar. Hanya Ibnu Fāris yang menyebutnya.',
			sources: [M],
			confidence: 'medium'
		},
		{
			id: 'qlm-maqlum',
			lemma: 'مَقْلُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipotong; (dalam ungkapan) مَقْلُومُ الأَظْفَارِ, orang lemah',
			link: 'Yang dikenai perbuatan قَلَمَ menurut data kata kerja Wiktionary. Ibnu Fāris menyebut ungkapan هو مقلوم الأظفار, yang ia katakan dipakai untuk orang yang lemah: kukunya terpotong.',
			note: 'Harakat ungkapan dari Ibnu Fāris adalah bacaan penyusun daftar, karena salinan Maqāyīs tidak berharakat.',
			sources: [verb('قلم-1'), M],
			confidence: 'high'
		},
		{
			id: 'qlm-muqallam',
			lemma: 'مُقَلَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dipotong atau diberi garis-garis',
			link: 'Yang dikenai perbuatan قَلَّمَ menurut data kata kerja Wiktionary, tanpa arti tersendiri. Lane memuat ungkapan مُقَلَّمُ الظُّفْرِ tetapi hanya merujuk ke entri ظُفْر, tanpa arti sendiri.',
			kindEvidence: verb('قلم-II-1', true),
			note: 'Pola مُفَعَّل punya beberapa kemungkinan jenis; jenis ini dipilih dari data kata kerja Wiktionary yang mendaftarkannya sebagai isim maf‘ūl.',
			sources: [verb('قلم-II-1', true), L(317)],
			confidence: 'low'
		},
		{
			id: 'qlm-taqlim',
			lemma: 'تَقْلِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemotongan atau pemangkasan (maṣdar قَلَّمَ)',
			link: 'Maṣdar dari قَلَّمَ menurut Wiktionary, tanpa arti tersendiri; artinya mengikuti arti kata kerja itu.',
			sources: [wiktLemma('qlm', 'تقليم'), verb('قلم-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qlm-miqlamah',
			lemma: 'مِقْلَمَة',
			kind: 'belum-ditentukan',
			pattern: 'مِفْعَلَة',
			glossId: 'tempat pensil (Wiktionary hanya mencatat pemakaian dialek)',
			link: 'Wiktionary mencatat مِقْلَمَة di dialek Hijaz, Maroko, dan Levant Selatan dengan arti tempat atau kotak pensil, sebagai warisan dari bentuk Arab مِقْلَمَة; hubungannya dengan قَلَم tidak diterangkan sumber.',
			note: 'Entri Wiktionary ini hanya memuat dialek (Hijaz, Maroko, Levant Selatan), bukan bahasa Arab baku; kata ini tidak ada di Lane maupun Ibnu Fāris. Jenisnya dibiarkan belum ditentukan karena sumber tidak menetapkannya.',
			sources: [wiktLemma('qlm', 'مقلمة')],
			confidence: 'low'
		}
	]
};
