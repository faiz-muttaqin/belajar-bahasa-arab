import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M1 = maqayisRef(2, 474, 'ربح');
const M2 = maqayisRef(2, 475, 'ربح');
const W = wikt('rbh', 'ربح');
const NOTE_USTADZ =
	'Penjelasan hukum akad menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ر ب ح: beroleh laba dalam jual beli. Ibnu Fāris: satu asal, “kelebihan” (شف) dalam jual beli. Akar
 * sehat: wazan dibaca dari lema.
 */
export const rbh: RootFamily = {
	root: 'ربح',
	slug: 'rbh',
	core: {
		short: 'Beroleh laba: kelebihan yang didapat dalam jual beli.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد) yang menunjuk pada شف في مبايعة, kelebihan atau laba dalam jual beli: ربح فلان في بيعه يربح, وتجارة رابحة يربح فيها, “perdagangan yang menguntungkan”. Ia mencatat الربح sebagai kuda dan unta yang didatangkan untuk dijual, dan الرباح (monyet) sebagai kata yang menyimpang dari bab. Lane mencatat رَبِحَ فِى تِجَارَتِهِ sebagai “ia beroleh laba dalam dagangnya”, sinonim اِسْتَشَفَّ atau أَفْضَلَ, dan رِبْح sebagai laba, tambahan yang diperoleh dalam dagang, kelebihan di atas modal. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan laba, keuntungan, dan kemenangan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَفٌّ فِي مُبَايَعَةٍ',
		quotes: [
			maqayis(2, 474, 'ربح', 'الراء والباء والحاء أصل واحد، يدل على شف في مبايعة'),
			maqayis(2, 474, 'ربح', 'وتجارة رابحة: يربح فيها'),
			laneQuote('ur0', 207, 'He gained; or made gain, or profit; in his traffic'),
			wiktQuote('rbh', 'ربح', 'forms words relating to gain, profit, success, victory')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rbh-rabiha',
			lemma: 'رَبِحَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'beroleh laba; untung; menang',
			link: 'Kata kerja dasar akar ini. Lane mencatat رَبِحَ فِى تِجَارَتِهِ (مضارع يَرْبَحُ) sebagai “ia beroleh laba dalam dagangnya”, dan secara kiasan تِجَارَتُهُ رَبِحَتْ, dagangnya mendatangkan laba. Ibnu Fāris menulis ربح فلان في بيعه يربح. Data kata kerja Wiktionary memberi arti menang, beroleh, dan untung.',
			sources: [L(207), verb('ربح-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'rbh-ribh',
			lemma: 'رِبْح',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'laba; keuntungan',
			link: 'Maṣdar رَبِحَ. Lane menulis inf. n. رِبْحٌ (juga رَبَحٌ dan رَبَاحٌ) untuk رَبِحَ, dan menjelaskannya sebagai laba atau tambahan yang diperoleh dalam dagang, kelebihan di atas modal. Data kata kerja Wiktionary dan halaman Appendix mencatat رِبْح sebagai maṣdar.',
			kindEvidence: L(207),
			sources: [L(212), L(207), verb('ربح-1'), W],
			confidence: 'high'
		},
		{
			id: 'rbh-rabih',
			lemma: 'رَابِح',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang beruntung; yang mendatangkan laba',
			link: 'Pelaku رَبِحَ. Lane mencatat رَابِح dalam مَتْجَرٌ رَابِحٌ dan تِجَارَةٌ رَابِحَةٌ, “dagang yang menguntungkan”, dan مَالٌ رَابِحٌ, “harta yang mendatangkan laba”. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(220), verb('ربح-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'rbh-marbuh',
			lemma: 'مَرْبُوح',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dilabakan; yang diraih sebagai laba',
			link: 'Pasif رَبِحَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk I).',
			sources: [verb('ربح-1')],
			confidence: 'low'
		},
		{
			id: 'rbh-marbah',
			lemma: 'مَرْبَح',
			kind: 'masdar',
			pattern: 'مَفْعَل',
			glossId: 'laba; keuntungan',
			link: 'Halaman Appendix Wiktionary mencatat مَرْبَح sebagai kata benda dengan arti “keuntungan” dan juga sebagai salah satu maṣdar رَبِحَ (I-vn-head).',
			note: 'Hanya dari Wiktionary; Lane dan Ibnu Fāris tidak menguraikannya. Jenis maṣdar dipilih karena halaman Appendix menuliskannya di antara maṣdar bentuk I (I-vn-head).',
			kindEvidence: W,
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'rbh-arbah',
			lemma: 'أَرْبَح',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih menguntungkan; paling beruntung',
			link: 'Halaman Appendix Wiktionary mencantumkan أَرْبَح sebagai bentuk elatif dengan arti “lebih beruntung, lebih banyak labanya”.',
			note: 'Hanya dari Wiktionary.',
			kindEvidence: W,
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'rbh-murbih',
			lemma: 'مُرْبِح',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang mendatangkan laba; yang menguntungkan',
			link: 'Lane mencatat بَيْعٌ مُرْبِحٌ sebagai “penjualan yang mendatangkan laba”, dan مُرْبِحٌ untuk dagang yang menguntungkan. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il bentuk IV.',
			sources: [L(220), verb('أربح-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'rbh-rabbaha',
			lemma: 'رَبَّحَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'memelihara monyet di tempat tinggalnya; (arti “memberi laba” diragukan, lihat catatan)',
			link: 'Lane mencatat ربّحهُ sebagai ragam bentuk IV, “memberinya laba”, tetapi kata ini disebut tidak dikenal dari penutur klasik, dan ربّح (maṣdar تَرْبِيح) juga berarti memelihara monyet (رُبَّاح) di tempat tinggalnya. Halaman Appendix Wiktionary menuliskan bentuk II akar ini. Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris).',
			note: 'Lane mencatat bahwa arti “memberi laba” untuk bentuk II tidak diriwayatkan dari penutur klasik (kutipan Mṣb); arti itu tidak dipakai sebagai arti utama.',
			sources: [L(208), L(210), W],
			confidence: 'low'
		},
		{
			id: 'rbh-rabaha-iii',
			lemma: 'رَابَحَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'memberi laba dalam jual beli; menjual dengan menyebut labanya',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat رَابَحْتُهُ عَلَى سِلْعَتِهِ sebagai “aku memberinya laba atas barangnya”, dan مُرَابَحَة sebagai menjual dengan menyebut laba tertentu di atas harga pokok atau membagi laba.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			sources: [L(210), L(209), W],
			confidence: 'high'
		},
		{
			id: 'rbh-murabahah',
			lemma: 'مُرَابَحَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'penjualan dengan laba yang disebutkan; bagi laba',
			link: 'Maṣdar رَابَحَ menurut halaman Appendix Wiktionary (III-vn-head). Lane mencatat مُرَابَحَة sebagai memberikan harta dengan syarat laba dibagi antara dua pihak, dan menjual barang dengan menyebut laba tertentu.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			kindEvidence: W,
			sources: [L(209), W],
			confidence: 'high'
		},
		{
			id: 'rbh-arbaha',
			lemma: 'أَرْبَحَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi laba kepada; mendapat pasar yang menguntungkan',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اربحهُ sebagai “ia memberinya laba”, dan اربح فِى تِجَارَتِهِ sebagai “ia mendapat pasar yang menguntungkan bagi dagangnya”. Data kata kerja Wiktionary memberi arti membuat atau membiarkan seseorang beroleh laba.',
			sources: [L(210), verb('أربح-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'rbh-tarabbaha',
			lemma: 'تَرَبَّحَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mencari laba',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau mencari (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تربّح sebagai “ia mencari laba atau keuntungan”. Ibnu Fāris menyebut التربح dalam entri yang sama dengan الربح, hewan yang didatangkan untuk dijual.',
			sources: [L(211), M1, W],
			confidence: 'high'
		},
		{
			id: 'rbh-rubbah',
			lemma: 'رُبَّاح',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّال',
			glossId: 'monyet (jantan)',
			link: 'Lane mencatat رُبَّاحٌ sebagai monyet jantan atau anaknya. Ibnu Fāris menulis ومما شذ عن الباب الرباح، يقال إنه القرد, “yang menyimpang dari bab ini ialah الرباح, dikatakan ia monyet”.',
			note: 'Ibnu Fāris menyatakan kata ini menyimpang dari bab laba. Jenis tidak ditetapkan.',
			sources: [L(219), M2],
			confidence: 'high'
		}
	]
};
