import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('jya', 'جيء');
const L = (entry: number) => lane('uj0', entry);
/** Maqāyīs menulis akar ini جيأ. */
const M = () => maqayisRef(1, 497, 'جيء', 'جيأ');

/**
 * ج ي ء: datang. Akar lemah berhamzah: pola ditulis eksplisit, tidak dibaca dari lema.
 * Lane menulis akar ini جيأ, Maqāyīs juga.
 */
export const jya: RootFamily = {
	root: 'جيء',
	slug: 'jya',
	core: {
		short: 'Datang; dari situ kedatangan, membawa, dan orang yang sering datang.',
		id: 'Ibnu Fāris menyebut akar ج ي ء berisi dua kata yang menurutnya tidak dihubungkan oleh satu kaidah makna (qiyās). Yang pertama جَاءَ يَجِيءُ مَجِيئًا, yaitu datang. Yang kedua الجئة, tempat air berkumpul di sekitar benteng; kata kedua ini tidak dijadikan cabang di sini karena harakatnya tidak ditulis jelas di salinan yang dipakai. Jadi akar ini tidak dibaca sebagai satu inti yang bercabang menjadi banyak kata, dan semua cabang di bawah berasal dari kata pertama. Lane memberi arti جَاءَ “datang” atau “hadir”, lalu mencatat pemakaian membawa (جِئْتُ بِهِ, “aku membawanya”), melakukan sesuatu, dan bentuk-bentuk turunannya. Wiktionary menggolongkan akar ini sebagai terkait “datang”. Akar ini lemah: huruf tengahnya ي dan hamzah di akhir tampak berbeda pada tiap bentuk, jadi pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'جَاءَ يَجِيءُ مَجِيئًا',
		quotes: [
			maqayis(1, 497, 'جيء', 'الجيم والياء والهمزة كلمتان من غير قياس بينهما.', 'جيأ'),
			laneQuote('uj0', 2073, 'He, or it, came; or was, or became, present'),
			wiktQuote('jya', 'جيء', 'related to coming')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jya-jaa',
			lemma: 'جَاءَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'datang; hadir; membawa (dengan بِ)',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti datang atau hadir, dan pemakaian جَاءَ بِهِ, “datang dengan sesuatu”, yaitu membawanya. Ibnu Fāris memberi contoh جَاءَ يَجِيءُ مَجِيئًا.',
			sources: [L(2073), verb('جاء-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'jya-jaaya',
			lemma: 'جَايَأَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId:
				'berhadapan dengan seseorang; bertepatan dengan kedatangannya; berlomba sering datang',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang diarahkan kepada orang lain. Lane mencatat arti berhadapan atau bertepatan dengan seseorang dalam kedatangan. Ibnu Fāris mencatat جَاءَانِي فَجِئْتُهُ: ia berlomba denganku dalam seringnya datang, lalu aku mengunggulinya. Lane mencatat bahwa bentuk menurut kaidahnya adalah جَايَأَنِي.',
			sources: [L(2074), M(), w],
			confidence: 'low'
		},
		{
			id: 'jya-ajaa',
			lemma: 'أَجَاءَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'membuat datang; membawa; memaksa seseorang mendatangi atau berlindung kepada sesuatu',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan perbuatan. Lane mencatat arti membuat sesuatu datang, membawa (sama dengan جِئْتُ بِهِ), dan memaksa seseorang mendatangi sesuatu atau membuatnya membutuhkannya.',
			sources: [L(2075), w],
			confidence: 'medium'
		},
		{
			id: 'jya-majii',
			lemma: 'مَجِيء',
			kind: 'masdar',
			pattern: 'مَفْعِل',
			verbForm: 1,
			glossId: 'kedatangan; datang',
			link: 'Lane menyebutnya maṣdar جَاءَ yang paling lazim, dan menyatakan bahwa bentuknya menyimpang dari kaidah umum maṣdar. Ibnu Fāris memberi contoh جَاءَ يَجِيءُ مَجِيئًا.',
			kindEvidence: L(2073),
			sources: [L(2073), M(), verb('جاء-1')],
			confidence: 'high'
		},
		{
			id: 'jya-jaiah',
			lemma: 'جَيْئَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			verbForm: 1,
			glossId: 'kedatangan; satu kali datang',
			link: 'Lane mencatat جَيْئَة berbentuk maṣdar yang menyatakan satu kali kejadian, tetapi dipakai sebagai maṣdar umum seperti رَحْمَة. Data kata kerja Wiktionary juga mencatatnya sebagai maṣdar.',
			kindEvidence: L(2073),
			sources: [L(2073), verb('جاء-1'), w],
			confidence: 'medium'
		},
		{
			id: 'jya-jiah',
			lemma: 'جِيئَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			verbForm: 1,
			glossId: 'kedatangan',
			link: 'Wiktionary mendaftarkannya sebagai maṣdar جَاءَ. Lane mencatatnya sebagai kata benda dari جَاءَ berpola فِعْلَة. Ibnu Fāris menulis «والجيئة: مصدر جاء» tanpa harakat di salinan yang dipakai, sehingga tidak pasti apakah yang ia maksud جِيئَة atau جَيْئَة.',
			kindEvidence: w,
			note: 'Jenis mengikuti Wiktionary; Lane menyebutnya kata benda, bukan maṣdar.',
			sources: [L(2076), M(), w],
			confidence: 'medium'
		},
		{
			id: 'jya-jaa-fail',
			lemma: 'جَاءٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang datang',
			link: 'Pelaku جَاءَ. Lane mencatatnya sebagai isim fā‘il dari kata kerja ini.',
			sources: [L(2079), verb('جاء-1')],
			confidence: 'high'
		},
		{
			id: 'jya-jayyaa',
			lemma: 'جَيَّاء',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'orang yang sering datang',
			link: 'Pola فَعَّال menyatakan perbuatan yang sering atau berulang. Lane mencatat arti orang yang sering datang, dengan contoh orang yang sering membawa kebaikan.',
			sources: [L(2078)],
			confidence: 'medium'
		},
		{
			id: 'jya-mujayaah',
			lemma: 'مُجَايَأَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'berhadap-hadapan; bertepatan',
			link: 'Maṣdar dari جَايَأَ. Lane mencatat arti berhadapan atau berada di depan seseorang, dan bertepatan dengan kedatangan.',
			sources: [L(2074)],
			confidence: 'low'
		}
	]
};
