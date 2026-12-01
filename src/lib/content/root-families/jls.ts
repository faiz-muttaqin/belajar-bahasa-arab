import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('jls', 'جلس');
const L = (entry: number) => lane('uj0', entry);

/** ج ل س: berada di tempat yang tinggi; dari situ duduk, tempat duduk, teman duduk. */
export const jls: RootFamily = {
	root: 'جلس',
	slug: 'jls',
	core: {
		short: 'Berada di tempat yang tinggi; dari situ duduk dan tempat duduk.',
		id: 'Ibnu Fāris menyebut akar ج ل س sebagai satu asal: الارتفاع في الشيء, yaitu naik atau berada di tempat yang tinggi. Ia memberi dua contoh: جَلَسَ (duduk dari posisi berbaring, jadi bangkit sedikit) dan جَلَسَ الرجل (datang ke Najd, dataran tinggi). Lane menyebut bahwa makna utama kata kerjanya adalah duduk di atas tanah yang keras dan tinggi (جَلْس), lalu dipakai untuk duduk secara umum. Wiktionary menggolongkannya sebagai “terkait memiliki tempat duduk”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الارْتِفَاع فِي الشَّيْءِ',
		quotes: [
			maqayis(1, 473, 'جلس', 'الجيم واللام والسين كلمة واحدة وأصل واحد، وهو الارتفاع في الشيء'),
			laneQuote('uj0', 1363, 'this is the primary signification'),
			wiktQuote('jls', 'جلس', 'related to having a seat')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jls-jalasa',
			lemma: 'جَلَسَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'duduk',
			link: 'Menurut Lane, arti dasarnya duduk di tanah yang keras dan tinggi, lalu dipakai untuk duduk secara umum. Ibnu Fāris menyebut bahwa جلوس terjadi setelah tidur atau berbaring.',
			sources: [L(1363), verb('جلس-1'), maqayisRef(1, 473, 'جلس'), w],
			confidence: 'high'
		},
		{
			id: 'jls-jaalasa',
			lemma: 'جَالَسَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'duduk bersama seseorang',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap atau bersama orang lain.',
			sources: [L(1364), w],
			confidence: 'high'
		},
		{
			id: 'jls-ajlasa',
			lemma: 'أَجْلَسَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mendudukkan seseorang',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan orang lain melakukan perbuatan: membuatnya duduk.',
			sources: [L(1365), w],
			confidence: 'high'
		},
		{
			id: 'jls-istajlasa',
			lemma: 'اِسْتَجْلَسَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta seseorang duduk',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta.',
			sources: [L(1367), w],
			confidence: 'high'
		},
		{
			id: 'jls-julus',
			lemma: 'جُلُوس',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'perbuatan duduk',
			link: 'Maṣdar dari جَلَسَ menurut Lane dan Wiktionary.',
			kindEvidence: L(1363),
			sources: [L(1363), verb('جلس-1'), w],
			confidence: 'high'
		},
		{
			id: 'jls-jalsah',
			lemma: 'جَلْسَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'sekali duduk; sidang, pertemuan',
			link: 'Isim marrah, yaitu bentuk yang menunjuk satu kali perbuatan. Lane: “a single sitting”. Arti “sidang” adalah pemakaian kemudian.',
			kindEvidence: L(1370),
			sources: [L(1370), w],
			confidence: 'high'
		},
		{
			id: 'jls-jilsah',
			lemma: 'جِلْسَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'cara atau posisi duduk',
			link: 'Isim hai’ah, yaitu bentuk yang menunjuk cara atau keadaan perbuatan. Lane: “a mode or manner, kind, or state”.',
			kindEvidence: L(1371),
			sources: [L(1371), w],
			confidence: 'high'
		},
		{
			id: 'jls-jalis',
			lemma: 'جَالِس',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang duduk',
			link: 'Pelaku perbuatan جَلَسَ.',
			sources: [L(1376), verb('جلس-1')],
			confidence: 'high'
		},
		{
			id: 'jls-majlis',
			lemma: 'مَجْلِس',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat duduk; majelis; ruang pertemuan',
			link: 'Pola مَفْعِل menamai tempat perbuatan. Lane: “a sitting-place”, tempat orang duduk berkumpul dan berbincang.',
			kindEvidence: L(1378),
			sources: [L(1378), w],
			confidence: 'high'
		},
		{
			id: 'jls-jalis-companion',
			lemma: 'جَلِيس',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'teman duduk',
			link: 'Orang yang diajak duduk bersama. Lane: “a companion with whom one sits”. Pola فَعِيل bisa bermakna pelaku, yang dikenai, atau sifat, sehingga jenisnya belum ditentukan.',
			sources: [L(1374), w],
			confidence: 'medium'
		},
		{
			id: 'jls-julasah',
			lemma: 'جُلَسَة',
			kind: 'mubalaghah',
			pattern: 'فُعَلَة',
			glossId: 'orang yang banyak duduk',
			link: 'Pola فُعَلَة menyatakan orang yang sering melakukan sesuatu. Lane: “a man who sits much; sedentary”.',
			kindEvidence: L(1372),
			sources: [L(1372)],
			confidence: 'medium'
		},
		{
			id: 'jls-jals',
			lemma: 'جَلْس',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'tanah tinggi dan keras; dataran tinggi (Najd)',
			link: 'Arti yang paling dekat dengan makna inti “ketinggian”. Ibnu Fāris menyebut Najd dan tanah yang keras; Lane menyebutnya arti utama.',
			kindEvidence: L(1368),
			sources: [L(1368), maqayisRef(1, 473, 'جلس')],
			confidence: 'high'
		}
	]
};
