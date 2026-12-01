import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sbr', 'صبر');
const L = (entry: number) => lane('u_S0', entry);

/** ص ب ر: menahan; Ibnu Fāris memisahkan tiga asal, jadi akar ini tidak punya satu inti tunggal. */
export const sbr: RootFamily = {
	root: 'صبر',
	slug: 'sbr',
	core: {
		short: 'Menahan; dari situ bersabar. Akar ini punya tiga asal yang terpisah.',
		id: 'Ibnu Fāris tidak menyebut satu inti saja untuk akar ص ب ر. Ia menyebut tiga asal: pertama الحبس (menahan), kedua bagian atas sesuatu, ketiga sejenis batu. Dalam daftar ini, asal pertama adalah yang paling banyak memberi kata turunan, termasuk الصبر (kesabaran): menahan diri dari mengeluh. Lane menautkan pula orang yang ditahan untuk dihukum mati (مَصْبُور) pada makna menahan. Karena itu cabang di bawah ini diberi nomor asal, dan kata dari asal kedua tidak dibaca sebagai turunan “menahan” menurut pembagian Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْحَبْس',
		senses: ['menahan, bersabar', 'bagian atas atau sisi sesuatu', 'sejenis batu'],
		quotes: [
			maqayis(
				3,
				329,
				'صبر',
				'الصاد والباء والراء أصول ثلاثة، الأول الحبس، والثاني أعالي الشيء، والثالث جنس من الحجارة.'
			),
			maqayis(3, 329, 'صبر', 'فالأول: الصبر، وهو الحبس.'),
			laneQuote('u_S0', 80, 'He confined him; held him in custody'),
			wiktQuote('sbr', 'صبر', 'Related to patience')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sbr-sabara',
			lemma: 'صَبَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menahan; bersabar',
			link: 'Menahan sesuatu atau menahan diri. Bersabar adalah menahan diri dari mengeluh, sesuai asal pertama “menahan”.',
			senseIndex: 0,
			sources: [L(80), verb('صبر-1'), maqayisRef(3, 329, 'صبر'), w],
			confidence: 'high'
		},
		{
			id: 'sbr-sabbara',
			lemma: 'صَبَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyuruh bersabar; menguatkan agar bersabar',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain menjadi demikian: membuat orang bersabar.',
			senseIndex: 0,
			sources: [L(81), verb('صبر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'sbr-saabara',
			lemma: 'صَابَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berlomba dalam kesabaran; bersabar menghadapi seseorang',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap atau bersama orang lain. Lane: “vied with him in patience”.',
			senseIndex: 0,
			sources: [L(82), w],
			confidence: 'high'
		},
		{
			id: 'sbr-tasabbara',
			lemma: 'تَصَبَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'memaksa diri bersabar',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan usaha untuk menjadi demikian: berusaha sabar.',
			senseIndex: 0,
			sources: [L(84), L(114), w],
			confidence: 'medium'
		},
		{
			id: 'sbr-sabr',
			lemma: 'صَبْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kesabaran; ketabahan',
			link: 'Kata benda dari صَبَرَ: menahan diri dari mengeluh. Lane menyebut lawannya جَزَع, yaitu keluh kesah.',
			kindEvidence: L(80),
			senseIndex: 0,
			sources: [L(80), L(89), verb('صبر-1'), w],
			confidence: 'high'
		},
		{
			id: 'sbr-musabarah',
			lemma: 'مُصَابَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'berlomba dalam kesabaran; saling bersabar',
			link: 'Maṣdar dari صَابَرَ.',
			senseIndex: 0,
			sources: [L(82), w],
			confidence: 'high'
		},
		{
			id: 'sbr-tasbir',
			lemma: 'تَصْبِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'upaya menyabarkan orang lain',
			link: 'Maṣdar dari صَبَّرَ.',
			senseIndex: 0,
			sources: [L(81), verb('صبر-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'sbr-istibar',
			lemma: 'اِصْطِبَار',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'kesabaran yang diusahakan',
			link: 'Maṣdar bentuk VIII dari اِصْطَبَرَ. Huruf ت berubah menjadi ط karena huruf pertama akar adalah ص.',
			senseIndex: 0,
			sources: [L(86), w],
			confidence: 'medium'
		},
		{
			id: 'sbr-sabir',
			lemma: 'صَابِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang bersabar',
			link: 'Pelaku صَبَرَ. Lane menyebutnya yang paling umum dari lima sebutan tingkat kesabaran.',
			senseIndex: 0,
			sources: [L(114), verb('صبر-1')],
			confidence: 'high'
		},
		{
			id: 'sbr-masbur',
			lemma: 'مَصْبُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ditahan; yang dikurung untuk dihukum mati',
			link: 'Yang dikenai perbuatan صَبَرَ dalam arti pertama, menahan. Ibnu Fāris menyebut al-maṣbūrah sebagai yang ditahan untuk dibunuh.',
			senseIndex: 0,
			sources: [L(120), maqayisRef(3, 329, 'صبر'), verb('صبر-1')],
			confidence: 'high'
		},
		{
			id: 'sbr-sabur',
			lemma: 'صَبُور',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat sabar',
			link: 'Menurut Lane, kesabarannya lebih besar dari yang lain. Lane membedakan: صَبُور menunjuk mutu atau sifat, sedangkan صَبَّار menunjuk ukuran dan jumlah.',
			kindEvidence: L(114),
			senseIndex: 0,
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(114), w],
			confidence: 'high'
		},
		{
			id: 'sbr-sabbar',
			lemma: 'صَبَّار',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'sangat sabar; besar kesabarannya',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Menurut Lane, kata ini menunjuk besarnya ukuran kesabaran.',
			senseIndex: 0,
			sources: [L(114), w],
			confidence: 'high'
		},
		{
			id: 'sbr-asbar',
			lemma: 'أَصْبَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih sabar; paling sabar',
			link: 'Bentuk perbandingan dari “sabar”. Lane mencatat peribahasa “lebih sabar dari keledai”.',
			kindEvidence: L(118),
			senseIndex: 0,
			sources: [L(118), w],
			confidence: 'high'
		},
		{
			id: 'sbr-subr',
			lemma: 'صُبْر',
			kind: 'isim-jamid',
			pattern: 'فُعْل',
			glossId: 'sisi, tepi, atau bagian atas sesuatu',
			link: 'Menurut Ibnu Fāris, kata ini termasuk asal kedua (bagian atas sesuatu), terpisah dari “menahan”. Lane mengutip pendapat bahwa kata ini hasil pertukaran huruf dari بُصْر.',
			kindEvidence: L(90),
			senseIndex: 1,
			sources: [L(90), maqayisRef(3, 329, 'صبر')],
			confidence: 'medium'
		}
	]
};
