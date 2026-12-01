import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hmd', 'حمد');
const L = (entry: number) => lane('u_H0', entry);

/** ح م د: memuji; Ibnu Fāris mendefinisikannya sebagai lawan dari mencela. */
export const hmd: RootFamily = {
	root: 'حمد',
	slug: 'hmd',
	core: {
		short: 'Lawan dari mencela; dari situ memuji.',
		id: 'Ibnu Fāris menyebut akar ح م د sebagai satu kata dan satu asal yang menunjuk pada lawan dari mencela (خلاف الذم): sesuatu yang dinilai baik dan dipuji. Dari situ ia menjelaskan رَجُل مَحْمُود (orang yang banyak sifat terpuji), nama Muhammad, dan bentuk أَحْمَدْتُهُ (mendapatinya terpuji). Wiktionary menggolongkannya sebagai “terkait memuji”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَاف الذَّمّ',
		quotes: [
			maqayis(2, 100, 'حمد', 'الحاء والميم والدال كلمة واحدة وأصل واحد يدل على خلاف الذم.'),
			laneQuote('u_H0', 2361, 'Praise, eulogy, or commendation'),
			wiktQuote('hmd', 'حمد', 'Related to praising')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hmd-hamida',
			lemma: 'حَمِدَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'memuji',
			link: 'Menyatakan sesuatu atau seseorang baik, lawan dari mencela.',
			sources: [L(2354), verb('حمد-1'), w],
			confidence: 'high'
		},
		{
			id: 'hmd-hammada',
			lemma: 'حَمَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memuji dengan banyak atau berulang kali',
			link: 'Bentuk II (فَعَّلَ) menyatakan perbuatan yang lebih banyak atau intens. Lane: “has a more intensive signification than حَمِدَ”.',
			sources: [L(2355), verb('حمد-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hmd-ahmada',
			lemma: 'أَحْمَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mendapati seseorang terpuji; sampai pada keadaan yang terpuji',
			link: 'Ibnu Fāris menjelaskan أَحْمَدْتُ فُلَانًا sebagai “aku mendapatinya terpuji”, seperti أَبْخَلْتُهُ “aku mendapatinya kikir”.',
			sources: [L(2356), maqayisRef(2, 100, 'حمد'), w],
			confidence: 'medium'
		},
		{
			id: 'hmd-hamd',
			lemma: 'حَمْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pujian',
			link: 'Kata benda dari حَمِدَ. Lane: “praise, eulogy, or commendation”.',
			kindEvidence: L(2354),
			awaitsUstadz: true,
			sources: [L(2354), L(2361), verb('حمد-1'), w],
			confidence: 'high'
		},
		{
			id: 'hmd-tahmid',
			lemma: 'تَحْمِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pujian yang berulang-ulang; ucapan memuji Allah',
			link: 'Maṣdar dari حَمَّدَ.',
			sources: [L(2355), verb('حمد-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'hmd-mahmadah',
			lemma: 'مَحْمَدَة',
			kind: 'masdar',
			pattern: 'مَفْعَلَة',
			glossId: 'hal yang patut dipuji; perbuatan terpuji',
			link: 'Lane mencatatnya sebagai salah satu maṣdar حَمِدَ; menurut pendapat lain yang ia kutip, kata ini berarti sifat yang membuat seseorang dipuji. Lawannya مَذَمَّة.',
			kindEvidence: L(2354),
			sources: [L(2354), L(2370), w],
			confidence: 'medium'
		},
		{
			id: 'hmd-hamid',
			lemma: 'حَامِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memuji',
			link: 'Pelaku perbuatan حَمِدَ.',
			sources: [verb('حمد-1')],
			confidence: 'medium'
		},
		{
			id: 'hmd-mahmud',
			lemma: 'مَحْمُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipuji; terpuji',
			link: 'Yang dikenai perbuatan حَمِدَ. Ibnu Fāris menyebut رَجُل مَحْمُود untuk orang yang banyak sifat terpujinya.',
			sources: [L(2366), maqayisRef(2, 100, 'حمد'), verb('حمد-1')],
			confidence: 'high'
		},
		{
			id: 'hmd-hamid-attr',
			lemma: 'حَمِيد',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'terpuji; yang patut dipuji',
			link: 'Lane menyamakannya dengan مَحْمُود: yang dipuji. Bentuk فَعِيل di sini bermakna مَفْعُول menurut Lane.',
			kindEvidence: L(2366),
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(2366), w],
			confidence: 'high'
		},
		{
			id: 'hmd-hammad',
			lemma: 'حَمَّاد',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'orang yang banyak memuji',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane: “a great, or frequent, praiser”.',
			sources: [L(2368)],
			confidence: 'high'
		},
		{
			id: 'hmd-muhammad',
			lemma: 'مُحَمَّد',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang banyak dipuji',
			link: 'Bentuk maf‘ūl dari حَمَّدَ: yang dipuji berkali-kali, yang memiliki banyak sifat terpuji. Ibnu Fāris menyebut nama Nabi diambil dari sebab ini.',
			note: 'Nama diri; kata ini juga muncul dalam bacaan tasyahud.',
			kindEvidence: L(2371),
			awaitsUstadz: true,
			sources: [L(2371), maqayisRef(2, 100, 'حمد'), verb('حمد-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'hmd-ahmad',
			lemma: 'أَحْمَد',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih terpuji; lebih banyak mendatangkan pujian',
			link: 'Bentuk perbandingan dari makna “terpuji”. Lane mencatat peribahasa العَوْدُ أَحْمَدُ, “mengulang lebih patut dipuji”.',
			kindEvidence: L(2369),
			sources: [L(2369), w],
			confidence: 'medium'
		}
	]
};
