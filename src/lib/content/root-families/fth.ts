import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('fth', 'فتح');
const L = (entry: number) => lane('uf0', entry);

/** ف ت ح: lawan dari menutup; dari situ membuka, penaklukan, kunci, pembukaan. */
export const fth: RootFamily = {
	root: 'فتح',
	slug: 'fth',
	core: {
		short: 'Lawan dari menutup; dari situ membuka, kunci, dan kemenangan.',
		id: 'Ibnu Fāris menyebut akar ف ت ح sebagai satu asal yang sahih: lawan dari menutup rapat (خلاف الإغلاق). Dari membuka pintu, menurutnya makna lain dibawa mengikuti: keputusan hukum, pertolongan dan kemenangan, serta awal surah. Kunci adalah kata turunan yang dibahas Lane. Wiktionary menggolongkannya sebagai “terkait membuka”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَاف الإِغْلَاق',
		quotes: [
			maqayis(4, 469, 'فتح', 'الفاء والتاء والحاء أصل صحيح يدل على خلاف الإغلاق.'),
			laneQuote('uf0', 79, 'He opened'),
			wiktQuote('fth', 'فتح', 'related to opening')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fth-fataha',
			lemma: 'فَتَحَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membuka; menaklukkan',
			link: 'Arti dasarnya membuka pintu, lawan dari menutup. Lane mencatat “menaklukkan negeri” sebagai pemakaian kiasan.',
			sources: [L(79), L(88), verb('فتح-1'), w],
			confidence: 'high'
		},
		{
			id: 'fth-fattaha',
			lemma: 'فَتَّحَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuka banyak hal; membuka lebar-lebar',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan perbuatan yang banyak atau intens: membuka banyak pintu.',
			sources: [L(80), verb('فتح-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fth-infataha',
			lemma: 'اِنْفَتَحَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'terbuka',
			link: 'Bentuk VII (اِنْفَعَلَ) bermakna akibat atau hasil: pintu itu terbuka. Lane menyebutnya bentuk akibat (muṭāwa‘ah) dari فَتَحَ.',
			sources: [L(85), w],
			confidence: 'high'
		},
		{
			id: 'fth-iftataha',
			lemma: 'اِفْتَتَحَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'memulai; membuka (acara, bagian)',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane menautkannya ke arti membuka pada فَتَحَ; “memulai” adalah pemakaian kiasan menurut Lane.',
			sources: [L(86), w],
			confidence: 'medium'
		},
		{
			id: 'fth-istaftaha',
			lemma: 'اِسْتَفْتَحَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta dibukakan; memohon kemenangan',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta. Ibnu Fāris mencatat arti “meminta pertolongan (kemenangan)”.',
			sources: [L(87), maqayisRef(4, 469, 'فتح'), w],
			confidence: 'medium'
		},
		{
			id: 'fth-fath',
			lemma: 'فَتْح',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pembukaan; penaklukan; kemenangan',
			link: 'Kata benda dari فَتَحَ. Ibnu Fāris juga mencatat arti “pertolongan dan kemenangan” untuk kata ini, dan Lane “penaklukan sebuah negeri”.',
			kindEvidence: L(88),
			register: 'qurani',
			sources: [L(88), maqayisRef(4, 469, 'فتح'), verb('فتح-1'), w],
			confidence: 'high'
		},
		{
			id: 'fth-iftitah',
			lemma: 'اِفْتِتَاح',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pembukaan; permulaan',
			link: 'Maṣdar dari اِفْتَتَحَ.',
			sources: [L(86), w],
			confidence: 'medium'
		},
		{
			id: 'fth-fatih',
			lemma: 'فَاتِح',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang membuka; penakluk',
			link: 'Pelaku perbuatan فَتَحَ.',
			sources: [L(99), verb('فتح-1')],
			confidence: 'high'
		},
		{
			id: 'fth-maftuh',
			lemma: 'مَفْتُوح',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dibuka; terbuka',
			link: 'Yang dikenai perbuatan فَتَحَ: pintu yang terbuka.',
			sources: [L(105), verb('فتح-1')],
			confidence: 'high'
		},
		{
			id: 'fth-fattah',
			lemma: 'فَتَّاح',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang banyak membuka; pemberi keputusan (hakim)',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatat arti pembuka, penakluk, dan hakim. Ibnu Fāris menyebut الفاتح bagi Allah dalam arti الحاكم (yang memberi keputusan). Penjelasan sebagai nama Allah menunggu tinjauan ustadz.',
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(98), maqayisRef(4, 469, 'فتح'), w],
			confidence: 'medium'
		},
		{
			id: 'fth-miftah',
			lemma: 'مِفْتَاح',
			kind: 'isim-ala',
			pattern: 'مِفْعَال',
			glossId: 'kunci (alat pembuka gembok atau pintu)',
			link: 'Alat untuk membuka gembok atau pintu yang terkunci. Lane: “an instrument with which a lock is opened”.',
			kindEvidence: L(104),
			sources: [L(104), w],
			confidence: 'high'
		},
		{
			id: 'fth-miftah-variant',
			lemma: 'مِفْتَح',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'kunci',
			link: 'Variasi مِفْتَاح menurut Lane, dengan arti yang sama.',
			sources: [L(104), w],
			confidence: 'high'
		},
		{
			id: 'fth-maftah',
			lemma: 'مَفْتَح',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat menyimpan barang',
			link: 'Pola مَفْعَل menamai tempat. Lane mencatat arti “tempat barang disimpan”.',
			kindEvidence: L(101),
			sources: [L(101), w],
			confidence: 'low'
		},
		{
			id: 'fth-fatihah',
			lemma: 'فَاتِحَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'pembukaan; bagian awal',
			link: 'Bagian awal sesuatu, yang “membuka” keseluruhan. Lane menyebut فَاتِحَةُ الكِتَابِ sebagai surah pembuka Al-Qur’an. Bentuk فَاعِلَة ini dipakai sebagai nama; sumber yang dikutip tidak menyebut jenisnya.',
			awaitsUstadz: true,
			sources: [L(100), w],
			confidence: 'medium'
		}
	]
};
