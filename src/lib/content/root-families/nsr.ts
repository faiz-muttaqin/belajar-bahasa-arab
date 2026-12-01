import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('nsr', 'نصر');
const L = (entry: number) => lane('un0', entry);

/** ن ص ر: pertolongan yang mendatangkan kebaikan; dari situ menolong, kemenangan, pembela. */
export const nsr: RootFamily = {
	root: 'نصر',
	slug: 'nsr',
	core: {
		short: 'Datang membawa kebaikan dan memberikannya; dari situ menolong dan kemenangan.',
		id: 'Ibnu Fāris menyebut akar ن ص ر sebagai satu asal yang sahih: datangnya kebaikan dan pemberiannya (إتيان خير وإيتائه). Ia sendiri mencontohkan الإتيان dengan mendatangi suatu tempat (نصرت بلد كذا، إذا أتيته). Ia menjelaskan نَصَرَ اللّٰهُ المسلمين sebagai Allah memberi mereka kemenangan atas musuh. Wiktionary menggolongkan akar ini pada “menolong sampai menang”, dan mencatat cabang kedua yang berkaitan dengan agama Kristen. Cabang itu tidak dibahas di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِتْيَان خَيْرٍ وَإِيتَاؤُه',
		quotes: [
			maqayis(5, 435, 'نصر', 'النون والصاد والراء أصل صحيح يدل على إتيان خير وإيتائه.'),
			laneQuote('un0', 887, 'Aid or assistance, rendered to another'),
			wiktQuote('nsr', 'نصر', 'related to aiding (to victory)')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nsr-nasara',
			lemma: 'نَصَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menolong; memberi kemenangan',
			link: 'Menolong orang yang dizalimi atau berperang, yaitu mendatangkan kebaikan berupa bantuan dan kemenangan.',
			sources: [L(880), verb('نصر-1'), maqayisRef(5, 435, 'نصر'), w],
			confidence: 'high'
		},
		{
			id: 'nsr-naasara',
			lemma: 'نَاصَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'tolong-menolong dengan seseorang; membela',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap atau bersama orang lain.',
			sources: [L(882), w],
			confidence: 'medium'
		},
		{
			id: 'nsr-tanasara',
			lemma: 'تَنَاصَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling menolong',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik.',
			sources: [L(884), w],
			confidence: 'high'
		},
		{
			id: 'nsr-intasara',
			lemma: 'اِنْتَصَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menang; membela diri; membalas',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering bermakna perbuatan untuk diri sendiri. Lane mencatat arti membela diri dan membalas; arti “menang” dicatat Wiktionary.',
			sources: [L(885), w],
			confidence: 'high'
		},
		{
			id: 'nsr-istansara',
			lemma: 'اِسْتَنْصَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta pertolongan',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta.',
			sources: [L(886), w],
			confidence: 'high'
		},
		{
			id: 'nsr-nasr',
			lemma: 'نَصْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pertolongan; kemenangan',
			link: 'Kata benda dari نَصَرَ. Lane mencatat arti “pertolongan, terutama terhadap musuh” dan “kemenangan”.',
			kindEvidence: L(880),
			register: 'qurani',
			sources: [L(880), L(887), verb('نصر-1'), w],
			confidence: 'high'
		},
		{
			id: 'nsr-intisar',
			lemma: 'اِنْتِصَار',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'kemenangan; keberhasilan membela diri',
			link: 'Maṣdar dari اِنْتَصَرَ.',
			sources: [L(885), w],
			confidence: 'high'
		},
		{
			id: 'nsr-tanasur',
			lemma: 'تَنَاصُر',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'saling menolong',
			link: 'Maṣdar dari تَنَاصَرَ.',
			sources: [L(884), w],
			confidence: 'medium'
		},
		{
			id: 'nsr-nusrah',
			lemma: 'نُصْرَة',
			kind: 'masdar',
			pattern: 'فُعْلَة',
			glossId: 'pertolongan; bantuan yang baik',
			link: 'Lane mencatat dua pendapat: maṣdar dari نَصَرَ, atau kata benda biasa. Sebagian sumbernya mengartikannya pertolongan yang baik.',
			kindEvidence: L(880),
			sources: [L(880), L(887), w],
			confidence: 'medium'
		},
		{
			id: 'nsr-nasir',
			lemma: 'نَاصِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penolong; pembela',
			link: 'Pelaku perbuatan نَصَرَ.',
			sources: [L(898), verb('نصر-1')],
			confidence: 'high'
		},
		{
			id: 'nsr-mansur',
			lemma: 'مَنْصُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ditolong; yang dimenangkan',
			link: 'Yang dikenai perbuatan نَصَرَ.',
			sources: [L(902), verb('نصر-1')],
			confidence: 'high'
		},
		{
			id: 'nsr-nashir',
			lemma: 'نَصِير',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'penolong; pembela',
			link: 'Lane menyebut bentuk ini dapat bermakna pelaku (فَاعِل) atau yang dikenai (مَفْعُول), seperti dalam أَخَوَانِ نَصِيرَانِ, dua saudara yang saling menolong. Karena itu jenisnya belum ditentukan.',
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(895), w],
			confidence: 'medium'
		},
		{
			id: 'nsr-nashur',
			lemma: 'نَصُور',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'yang banyak atau pandai menolong',
			link: 'Pola فَعُول termasuk bentuk intensif. Lane mencatat arti “one who aids much or well”.',
			kindEvidence: L(894),
			sources: [L(894)],
			confidence: 'medium'
		}
	]
};
