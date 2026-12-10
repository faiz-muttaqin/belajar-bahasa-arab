import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('ut0', entry);
const M = maqayisRef(1, 357, 'توب');
const wTaubah = wiktLemma('twb', 'توبة');
const wTawwab = wiktLemma('twb', 'تواب');
const wTaba = wiktLemma('twb', 'تاب');

/**
 * ت و ب: kembali. Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumbernya Lane, Maqāyīs, data kata kerja
 * Wiktionary, dan entri lema Wiktionary (توبة، تواب، تاب).
 */
export const twb: RootFamily = {
	root: 'توب',
	slug: 'twb',
	core: {
		short:
			'Kembali, khususnya kembali dari dosa kepada ketaatan; kata-katanya antara lain bertobat, orang yang bertobat, dan yang banyak menerima tobat.',
		id: 'Ibnu Fāris menyebut akar ت و ب sebagai satu kata (كلمة واحدة) yang menunjukkan الرجوع (kembali), dan memberi contoh تاب من ذنبه، أي رجع عنه: bertobat dari dosanya berarti kembali darinya; maṣdar-nya (dalam contoh Ibnu Fāris) توبة dan متابا, dan pelakunya تائب. Lane memuat تَابَ dan menyebut arti asalnya kembali kepada Allah (T, TA), atau kembali dari dosa atau kedurhakaan kepada ketaatan (M, K), dan mencatat bahwa تَابَ اللّٰهُ عَلَيْهِ berarti Allah kembali kepadanya dengan pengampunan, atau menerima tobatnya. Wiktionary tidak punya halaman akar untuk ت و ب, tetapi entri توبة, تواب, dan تاب menerjemahkannya dengan arti bertobat dan menerima tobat. Entri توبة di Wiktionary juga mencantumkan keterangan asal-usul yang berbeda dari kitab klasik (dipinjam dari bahasa Aram sebelum Islam, dan kembaran bentuk akar ث و ب); proyek ini tidak menilai keterangan itu dan hanya mengikuti kata-kata yang tertulis di sumber. Kata keagamaan seperti تَوْبَة dan تَوَّاب dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الرُّجُوع',
		quotes: [
			maqayis(1, 357, 'توب', 'التاء والواو والباء كلمة واحدة تدل على الرجوع'),
			laneQuote('ut0', 509, 'originally, he returned unto God'),
			laneQuote(
				'ut0',
				509,
				'the grieving for it, or regretting it, with the confession of having no excuse'
			)
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary', 'wiktionary-roots'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'twb-taba',
			lemma: 'تَابَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'bertobat; kembali dari dosa',
			link: 'Kata kerja bentuk I dan arti pertama akar ini: kembali. Ibnu Fāris menyebut تاب من ذنبه، أي رجع عنه. Lane mencatat تَابَ إِلَى اللّٰهِ sebagai kembali kepada Allah dari dosa atau kedurhakaan menuju ketaatan (M, K), dan menurut Msb تَابَ مِنْ ذَنْبِهِ berarti berhenti dari dosanya.',
			awaitsUstadz: true,
			sources: [L(509), verb('تاب-1'), M, wTaba],
			confidence: 'high'
		},
		{
			id: 'twb-taba-ala',
			lemma: 'تَابَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menerima tobat; kembali kepada seseorang dengan ampunan (dengan عَلَى)',
			link: 'Lane mencatat تَابَ اللّٰهُ عَلَيْهِ sebagai Allah kembali kepadanya dengan pengampunan; atau menerima tobatnya (Jel); atau kembali kepadanya dengan rahmat dan penerimaan tobat (Bd). Data kata kerja Wiktionary dan entri تاب di Wiktionary mencatat arti kedua ini, “menerima tobat”; entri تاب menyebut kata depan عَلَى. Artinya masih berporos pada “kembali”, tetapi pelakunya Allah.',
			awaitsUstadz: true,
			sources: [L(509), verb('تاب-1'), wTaba],
			confidence: 'high'
		},
		{
			id: 'twb-taubah',
			lemma: 'تَوْبَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'tobat; hal kembali dari dosa',
			link: 'Lane mencatat تَوْبَة sebagai maṣdar تَابَ, dengan arti menyesali dosa disertai pengakuan tidak ada alasan atas perbuatannya (Kull). Ibnu Fāris menyebut تاب ... يتوب إلى الله توبة ومتابا. Wiktionary mencatat arti “tobat”. Penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: L(509),
			awaitsUstadz: true,
			sources: [L(509), M, wTaubah, verb('تاب-1')],
			confidence: 'high'
		},
		{
			id: 'twb-taub',
			lemma: 'تَوْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'tobat (maṣdar lain تَابَ)',
			awaitsUstadz: true,
			link: 'Lane mencatat تَوْب sebagai maṣdar تَابَ yang searti dengan تَوْبَة; Lane juga menyebut Akh (al-Akhfash) yang memandang تَوْب sebagai bentuk jamak atau mirip jamak dari تَوْبَة. Ibnu Fāris menyebut والتوب التوبة.',
			kindEvidence: L(509),
			sources: [L(509), M, verb('تاب-1')],
			confidence: 'medium'
		},
		{
			id: 'twb-mataab',
			lemma: 'مَتَاب',
			kind: 'masdar',
			glossId: 'tobat; hal kembali (maṣdar lain تَابَ)',
			awaitsUstadz: true,
			link: 'Lane mencatat مَتَاب sebagai salah satu maṣdar تَابَ yang searti dengan تَوْبَة (S, M, A, K), dan Ibnu Fāris menyebut تاب ... يتوب إلى الله توبة ومتابا. Wazannya tidak dicantumkan karena bentuk مَفَال tidak termasuk pola yang dikenal pengklasifikasi.',
			kindEvidence: L(509),
			sources: [L(509), M, verb('تاب-1')],
			confidence: 'high'
		},
		{
			id: 'twb-taib',
			lemma: 'تَائِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'orang yang bertobat; yang kembali dari kedurhakaan',
			link: 'Pelaku تَابَ. Lane mencatat تَائِب sebagai yang kembali dari kedurhakaan kepada ketaatan kepada Allah (M, K), dan Ibnu Fāris menyebut فهو تائب.',
			awaitsUstadz: true,
			sources: [L(513), M, verb('تاب-1')],
			confidence: 'high'
		},
		{
			id: 'twb-tawwab',
			lemma: 'تَوَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang banyak bertobat; (tentang Allah) yang banyak menerima tobat',
			link: 'Wazan فَعَّال pada umumnya menyatakan sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Lane mencatat تَوَّاب untuk manusia sebagai yang kembali dari kedurhakaan kepada ketaatan berulang kali (M, K, TA; dalam kurung siku Lane, “yang banyak bertobat”), dan untuk Allah sebagai yang kembali kepada hamba-Nya dengan ampunan (T; “banyak atau sering” di kurung siku adalah tambahan Lane), atau yang banyak mengampuni (Msb). Wiktionary mencatat arti “sering mengampuni; penerima tobat” (untuk Allah) dan “sering kembali; mereka yang bertobat”. Penjelasan keagamaannya (Asmaul Husna) menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(512), wTawwab],
			confidence: 'high'
		},
		{
			id: 'twb-tawwaba',
			lemma: 'تَوَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuat bertobat',
			awaitsUstadz: true,
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Wiktionary mencantumkan تَوَّبَ di antara kata turunan توبة dengan arti “membuat bertobat”. Kata ini hanya tertulis di entri lema Wiktionary; Lane dan Maqāyīs tidak menyebutnya.',
			sources: [wTaubah],
			confidence: 'low'
		},
		{
			id: 'twb-istataba',
			lemma: 'اِسْتَتَابَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta (seseorang) bertobat',
			awaitsUstadz: true,
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Lane mencatat اِسْتَتَابَهُ sebagai mengajaknya kembali kepada ketaatan dan bertobat dari perbuatannya (T, A), atau memintanya kembali dari dosa (S, K), atau memintanya berhenti dari dosanya (Msb).',
			sources: [L(510), verb('استتاب-X-1', true), wTaubah],
			confidence: 'high'
		},
		{
			id: 'twb-istitabah',
			lemma: 'اِسْتِتَابَة',
			kind: 'masdar',
			verbForm: 10,
			glossId: 'permintaan agar bertobat',
			link: 'Maṣdar اِسْتَتَابَ menurut data kata kerja Wiktionary. Sumber tidak memberi arti tersendiri; artinya diturunkan dari arti kata kerjanya. Wazan اِسْتِفْعَال (اِسْتِفَالَة pada akar ini) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti kata kerja bentuk X di Lane (memintanya bertobat) mengikuti arah itu.',
			pattern: 'اِسْتِفَالَة',
			note: 'Pada akar lemah, huruf و hilang dan digantikan ة di akhir, sehingga pola tampak sebagai اِسْتِفَالَة.',
			kindEvidence: verb('استتاب-X-1', true),
			awaitsUstadz: true,
			sources: [verb('استتاب-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'twb-tabut',
			lemma: 'تَابُوت',
			kind: 'belum-ditentukan',
			glossId: 'peti; kotak',
			link: 'Lane mencatat تَابُوت sebagai peti atau kotak, dari التَّوْب karena apa yang dikeluarkan darinya terus kembali ke dalamnya (AAF, IJ, Z, MF, TA); menurut S dan K asalnya تَابُوَة, dan IB menolak bahwa huruf terakhirnya ة dan menaruh kata ini di artikel تبت. Lane tidak menyatukan pendapat-pendapat itu, dan Maqāyīs tidak menyebut kata ini.',
			awaitsUstadz: true,
			note: 'Wazan tidak dicantumkan karena sumber berbeda pendapat tentang bentuk dasarnya.',
			sources: [L(511)],
			confidence: 'medium'
		}
	]
};
