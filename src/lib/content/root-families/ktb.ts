import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ktb', 'كتب');
const L = (entry: number) => lane('uk0', entry);

/** ك ت ب: mengumpulkan sesuatu kepada sesuatu; dari situ menulis dan hal-hal yang ditulis. */
export const ktb: RootFamily = {
	root: 'كتب',
	slug: 'ktb',
	core: {
		short: 'Mengumpulkan sesuatu kepada sesuatu; dari situ menulis dan buku.',
		id: 'Ibnu Fāris menyebut akar ك ت ب sebagai satu asal yang sahih: mengumpulkan sesuatu kepada sesuatu yang lain. Ia memasukkan الكتاب dan الكتابة ke dalam makna itu tanpa merinci alasannya. Wiktionary memberi gambaran lain: menata dalam baris dan membuat garis, lalu secara perluasan menulis. Dalam daftar ini, buku, tulisan, ketetapan, pasukan yang dikumpulkan, dan tempat menulis dibaca sebagai cabang dari makna itu. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'جَمْع شَيْءٍ إِلَى شَيْءٍ',
		quotes: [
			maqayis(5, 158, 'كتب', 'الكاف والتاء والباء أصل صحيح واحد يدل على جمع شيء إلى شيء.'),
			laneQuote('uk0', 149, 'He wrote it'),
			wiktQuote('ktb', 'كتب', 'related to putting into rows, creating lines')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ktb-kataba',
			lemma: 'كَتَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menulis',
			link: 'Ibnu Fāris memasukkan menulis ke dalam makna mengumpulkan. Penjelasan yang lazim dipahami: huruf-huruf dirangkai menjadi satu tulisan.',
			sources: [L(149), verb('كتب-1'), w],
			confidence: 'high'
		},
		{
			id: 'ktb-kaataba',
			lemma: 'كَاتَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berkirim surat dengan seseorang',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang dilakukan bersama atau terhadap orang lain: saling menulis surat.',
			sources: [L(151), w],
			confidence: 'medium'
		},
		{
			id: 'ktb-aktaba',
			lemma: 'أَكْتَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mendiktekan; mengajarkan menulis',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan orang lain melakukan perbuatan: membuat orang lain menulis, yaitu mendiktekan. Lane juga mencatat arti mengajarkan menulis.',
			sources: [L(152), w],
			confidence: 'medium'
		},
		{
			id: 'ktb-katb',
			lemma: 'كَتْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'penulisan; perbuatan menulis',
			link: 'Menurut Lane, inilah maṣdar كَتَبَ yang sesuai kaidah (qiyāsī).',
			kindEvidence: L(149),
			sources: [L(149), w],
			confidence: 'high'
		},
		{
			id: 'ktb-kitabah',
			lemma: 'كِتَابَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'menulis; seni menulis',
			link: 'Maṣdar dari كَتَبَ, dipakai juga untuk keahlian menulis.',
			kindEvidence: L(149),
			sources: [L(149), L(162), w],
			confidence: 'high'
		},
		{
			id: 'ktb-mukatabah',
			lemma: 'مُكَاتَبَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'korespondensi; saling berkirim surat',
			link: 'Maṣdar dari كَاتَبَ: menulis kepada orang lain dan dibalas.',
			sources: [L(151), w],
			confidence: 'high'
		},
		{
			id: 'ktb-iktitab',
			lemma: 'اِكْتِتَاب',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pendaftaran diri; penyalinan',
			link: 'Maṣdar bentuk VIII (اِفْتِعَال). Lane mencatat arti menuliskan nama sendiri ke dalam daftar; Wiktionary menambahkan arti menyalin dan ikut menyetor dana.',
			sources: [L(155), w],
			confidence: 'medium'
		},
		{
			id: 'ktb-kitab',
			lemma: 'كِتَاب',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'buku; tulisan; ketetapan',
			link: 'Yang ditulis dan dikumpulkan di satu tempat: buku, surat, juga ketetapan. Ibnu Fāris mencatat arti “ketetapan atau kewajiban”, seperti dalam كُتِبَ عَلَيْكُمُ الصِّيَامُ.',
			note: 'Lane juga mencatat كِتَاب sebagai maṣdar dari كَتَبَ.',
			kindEvidence: L(160),
			register: 'qurani',
			sources: [L(160), maqayisRef(5, 159, 'كتب'), w],
			confidence: 'high'
		},
		{
			id: 'ktb-katib',
			lemma: 'كَاتِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penulis; juru tulis',
			link: 'Pelaku perbuatan كَتَبَ.',
			sources: [L(165), verb('كتب-1')],
			confidence: 'high'
		},
		{
			id: 'ktb-maktub',
			lemma: 'مَكْتُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ditulis; surat',
			link: 'Yang dikenai perbuatan كَتَبَ: hal yang ditulis.',
			sources: [verb('كتب-1'), w],
			confidence: 'high'
		},
		{
			id: 'ktb-maktab',
			lemma: 'مَكْتَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat menulis: meja tulis, kantor',
			link: 'Pola مَفْعَل menamai tempat perbuatan. Lane mencatatnya sebagai tempat seni menulis diajarkan; dalam pemakaian modern berarti meja tulis atau kantor.',
			kindEvidence: L(166),
			register: 'msa',
			sources: [L(166), w],
			confidence: 'high'
		},
		{
			id: 'ktb-maktabah',
			lemma: 'مَكْتَبَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'perpustakaan',
			link: 'Tempat tulisan dan buku dikumpulkan.',
			kindEvidence: w,
			register: 'msa',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'ktb-kutayyib',
			lemma: 'كُتَيِّب',
			kind: 'tashghir',
			pattern: 'فُعَيِّل',
			glossId: 'buku kecil; buku panduan',
			link: 'Bentuk kecil (taṣghīr) dari كِتَاب.',
			sources: [w],
			confidence: 'high'
		},
		{
			id: 'ktb-kitabiy',
			lemma: 'كِتَابِيّ',
			kind: 'isim-mansub',
			pattern: 'فِعَالِيّ',
			glossId: 'tertulis; berkaitan dengan tulisan atau buku',
			link: 'Kata bernisbah dari كِتَاب: yang berkaitan dengan tulisan atau buku.',
			sources: [w],
			confidence: 'high'
		},
		{
			id: 'ktb-katibah',
			lemma: 'كَتِيبَة',
			kind: 'isim-jamid',
			pattern: 'فَعِيلَة',
			glossId: 'pasukan; batalion',
			link: 'Prajurit yang dikumpulkan menjadi satu kesatuan. Ibnu Fāris memasukkan كتائب الخيل ke dalam bab “mengumpulkan”.',
			kindEvidence: L(163),
			sources: [L(163), maqayisRef(5, 159, 'كتب'), w],
			confidence: 'medium'
		},
		{
			id: 'ktb-kuttab',
			lemma: 'كُتَّاب',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّال',
			glossId: 'sekolah dasar tradisional tempat belajar menulis dan Al-Qur’an',
			link: 'Lane mencatatnya sebagai tempat belajar menulis. Sebagian ahli bahasa yang ia kutip menolak arti itu dan menganggapnya jamak كَاتِب yang dipakai secara kiasan untuk sekolah. Jenisnya belum ditentukan.',
			sources: [L(166), w],
			confidence: 'low'
		}
	]
};
