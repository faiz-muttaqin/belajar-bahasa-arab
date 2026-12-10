import type { RootFamily } from '#lib/domain/roots/types.js';
import {
	lane,
	laneQuote,
	maqayis,
	maqayisRef,
	verb,
	wikt,
	wiktLemma,
	wiktQuote
} from './sources.js';

const w = wikt('mlk', 'ملك');
const L = (entry: number) => lane('um1', entry);
const M352 = maqayisRef(5, 352, 'ملك');
const WL = wiktLemma('mlk', 'ملك');

/**
 * م ل ك: kekuatan dan kesahihan pada sesuatu menurut Ibnu Fāris; dari situ ia menurunkan
 * memiliki. Kata مَلَك (malaikat) diberi nomor asal tersendiri karena Lane merujuknya ke مَأْلَكٌ
 * dan Wiktionary menerangkannya sebagai bentuk pendek مَلْأَك; Ibnu Fāris tidak menyebutnya.
 */
export const mlk: RootFamily = {
	root: 'ملك',
	slug: 'mlk',
	core: {
		short:
			'Menurut Ibnu Fāris, kekuatan dan kesahihan pada sesuatu; memiliki sesuatu disebutnya demikian karena tangan pemiliknya kuat padanya.',
		id: 'Ibnu Fāris menyebut akar م ل ك sebagai asal yang sahih yang menunjukkan kekuatan pada sesuatu dan kesahihan (أصل صحيح يدل على قوة في الشيء وصحة). Ia mencontohkan أملك عجينه (menguatkan dan mengencangkan adonannya) dan ملكت الشيء (menguatkannya), lalu mengatakan bahwa dari itu dikatakan ملك الإنسان الشيء يملكه ملكا, manusia memiliki sesuatu, dan namanya الملك, karena tangannya padanya kuat dan sahih. Menurutnya الملك adalah apa yang dimiliki berupa harta, المملوك adalah budak, dan الملك juga air yang dibawa musafir, karena bila air itu bersamanya ia menguasai urusannya. Lane mencatat مَلَكَهُ sebagai memiliki sesuatu, khususnya dengan kemampuan memegangnya untuk dirinya sendiri, dan مُلْك, menurut al-Rāghib, sebagai menjalankan kuasa memerintah dan melarang atas orang banyak. Wiktionary menggolongkan akar ini sebagai “berkaitan dengan kepemilikan dan kekuasaan”. Satu kata lain berbeda: مَلَك (malaikat). Ibnu Fāris tidak menyebutnya dalam entri ini, Lane hanya menyebutnya dan merujuk ke مَأْلَكٌ, dan entri Wiktionary untuk kata itu menerangkannya sebagai bentuk pendek مَلْأَك, terpisah dari kata-kata bermakna “raja” dan “memiliki”. Karena itu kata itu diberi nomor Asal ke-2 hanya agar tidak dibaca sebagai turunan makna inti; kata-kata lain bernomor Asal ke-1. Kata keagamaan (مَالِك، مَلِك، مَلَكُوت، مَلَك) dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'قُوَّةٌ فِي الشَّيْءِ وَصِحَّةٌ',
		senses: ['kekuatan, kepemilikan, dan kekuasaan', 'malaikat (kata yang dirujuk Lane ke مَأْلَكٌ)'],
		quotes: [
			maqayis(5, 351, 'ملك', 'الميم واللام والكاف أصل صحيح يدل على قوة في الشيء وصحة'),
			maqayis(5, 352, 'ملك', 'ثم قيل ملك الإنسان الشيء يملكه ملكا'),
			maqayis(5, 352, 'ملك', 'والملك: الماء يكون مع المسافر، لأنه إذا كان معه ملك أمره'),
			laneQuote('um1', 226, 'He possessed it, or owned it'),
			wiktQuote('mlk', 'ملك', 'related to possession and authority')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mlk-malaka',
			lemma: 'مَلَكَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memiliki; menguasai; mengambil alih',
			link: 'Ibnu Fāris menyebut ملكت الشيء sebagai menguatkannya (قويته), lalu ملك الإنسان الشيء يملكه ملكا, manusia memiliki sesuatu, karena tangannya padanya kuat dan sahih. Lane mencatat مَلَكَهُ sebagai memiliki sesuatu, khususnya dengan kemampuan memegangnya untuk dirinya sendiri, dan juga memegang kuasa atasnya.',
			senseIndex: 0,
			sources: [L(226), verb('ملك-1'), M352, w],
			confidence: 'high'
		},
		{
			id: 'mlk-mallaka',
			lemma: 'مَلَّكَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjadikan (seseorang) memiliki sesuatu; mengangkat menjadi raja',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Lane mencatat مَلَّكَهُ sebagai membuatnya memiliki sesuatu, dan membuatnya menjadi raja atau memegang kuasa; Wiktionary memberi arti serupa, termasuk mengalihkan hak milik.',
			senseIndex: 0,
			sources: [L(227), verb('ملك-II-1', true), WL, w],
			confidence: 'high'
		},
		{
			id: 'mlk-amlaka',
			lemma: 'أَمْلَكَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadikan (seseorang) memiliki sesuatu; menguleni adonan dengan kuat',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menyebabkan sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat أَمْلَكَهُ sebagai membuatnya memiliki sesuatu, sama dengan مَلَّكَهُ, dan أَمْلَكَ العَجِينَ sebagai menguleni adonan dengan baik. Ibnu Fāris menyebut أملك عجينه sebagai menguatkan dan mengencangkan adonannya, dan menjadikannya contoh asal makna kekuatan. Arti menguleni adonan tidak mengikuti arah bentuk IV dan arahnya tidak dipaksakan.',
			senseIndex: 0,
			sources: [L(227), L(229), M352, w],
			confidence: 'high'
		},
		{
			id: 'mlk-tamallaka',
			lemma: 'تَمَلَّكَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengambil kepemilikan atas sesuatu; mengambil alih',
			link: 'Lane mencatat تَمَلَّكَ sebagai mengambil milik atas sesuatu, secara mutlak (tambahan Lane dalam kurung siku) atau dengan paksa (menurut Miṣbāḥ). Wiktionary mencatat mengambil alih dan menjadi raja. Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “menjadi raja” sejalan dengan arah itu, tetapi arti Lane (mengambil milik) tidak menyatakan arah itu dengan jelas, jadi tidak dipaksakan.',
			senseIndex: 0,
			sources: [L(230), w],
			confidence: 'medium'
		},
		{
			id: 'mlk-tamalaka',
			lemma: 'تَمَالَكَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'menahan diri; mengendalikan diri',
			link: 'Lane mencatat مَا تَمَالَكَ أَنْ فَعَلَ sebagai ia tidak dapat menahan diri dari melakukannya, sama dengan مَا تَمَاسَكَ. Data kata kerja Wiktionary mencatat menguasai (sesuatu), mengendalikan diri, dan menahan diri dari sesuatu. Arti di sumber (menahan diri) tidak mengikuti arah umum bentuk VI, yaitu perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi arahnya tidak dipaksakan.',
			senseIndex: 0,
			sources: [L(231), verb('تمالك-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mlk-imtalaka',
			lemma: 'اِمْتَلَكَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'memiliki; memperoleh',
			link: 'Data kata kerja Wiktionary mencatat اِمْتَلَكَ sebagai memiliki, mendapatkan atau memenangi, dan memperoleh, dan halaman akar Wiktionary mencatat bentuk VIII dengan arti memiliki atau memperoleh. Lane tidak memuat bentuk ini.',
			note: 'Hanya bersumber Wiktionary, jadi kepercayaannya sedang.',
			senseIndex: 0,
			sources: [verb('امتلك-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'mlk-malik',
			lemma: 'مَلِك',
			kind: 'belum-ditentukan',
			pattern: 'فَعِل',
			glossId: 'raja; penguasa',
			link: 'Wiktionary memberi arti raja dan penguasa berdaulat. Lane mencatat مَلِكُ الأَمْلَاكِ sebagai raja para raja dan مَلَّكَهُ sebagai membuatnya menjadi raja atau memegang kuasa. Ibnu Fāris tidak menyebut kata ini dalam entrinya.',
			note: 'Jenis dibiarkan belum ditentukan: pola فَعِل bisa ṣifah musyabbahah, kata benda biasa, atau maṣdar, dan sumber tidak menetapkannya. Entri Wiktionary untuk kata ini menyebut asalnya secara tersendiri dan tidak menurunkannya dari kata kerja مَلَكَ. Wiktionary memuat juga arti “bos” dalam permainan video, tidak dibahas di sini.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [WL, L(235), w],
			confidence: 'medium'
		},
		{
			id: 'mlk-maalik',
			lemma: 'مَالِك',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pemilik; yang memiliki; yang menguasai',
			link: 'Pelaku مَلَكَ. Wiktionary memberi arti memiliki, memegang, dan pemilik, serta menyebutnya partisip aktif مَلَكَ. Lane mencatat مَالِكُ الأَمْرِ sebagai pemegang urusan atau kekuasaan.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(238), verb('ملك-1'), wiktLemma('mlk', 'مالك'), w],
			confidence: 'high'
		},
		{
			id: 'mlk-mamluk',
			lemma: 'مَمْلُوك',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimiliki; budak',
			link: 'Yang dikenai مَلَكَ: yang dimiliki. Lane mencatat مَمْلُوك sebagai budak, dan Ibnu Fāris menyebut المملوك sebagai العبد (hamba sahaya).',
			senseIndex: 0,
			sources: [L(245), verb('ملك-1'), M352],
			confidence: 'high'
		},
		{
			id: 'mlk-mulk',
			lemma: 'مُلْك',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'kekuasaan; kedaulatan; pemerintahan raja; kepemilikan',
			link: 'Lane mencatat مُلْك sebagai kekuasaan, kedaulatan, kedudukan raja, pemerintahan, dan kepemilikan, dan mengutip al-Rāghib bahwa maknanya menjalankan kuasa memerintah dan melarang atas orang banyak. Ia juga menyebutnya salah satu maṣdar مَلَكَ, dan data kata kerja Wiktionary mendaftarkannya demikian.',
			kindEvidence: verb('ملك-1'),
			senseIndex: 0,
			sources: [L(233), L(226), verb('ملك-1'), WL],
			confidence: 'high'
		},
		{
			id: 'mlk-milk',
			lemma: 'مِلْك',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'kepemilikan; harta milik',
			link: 'Lane mencatat مِلْك sebagai maṣdar مَلَكَهُ dalam arti memilikinya, dan lebih lazim daripada مَلْك dan مُلْك; jamaknya أَمْلَاك dalam bahasa sehari-hari mencakup rumah dan tanah. Ibnu Fāris menyebut الملك, di salinan tanpa harakat, sebagai apa yang dimiliki berupa harta.',
			kindEvidence: L(226),
			senseIndex: 0,
			sources: [L(226), L(232), verb('ملك-1'), M352],
			confidence: 'high'
		},
		{
			id: 'mlk-malakut',
			lemma: 'مَلَكُوت',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلُوت',
			glossId: 'kerajaan (Lane mencatatnya pada frasa مَلَكُوتُ اللّٰهِ)',
			link: 'Lane mencatat مَلَكُوتُ اللّٰهِ sebagai dunia benda-benda berjasad milik Allah menurut sebuah rujukan, dan secara umum sebagai kerajaan Allah. Wiktionary, dalam entri مَلِك, menyebut مَلَكُوت sebagai pinjaman yang jelas dari bentuk Aram. Ibnu Fāris tidak menyebut kata ini.',
			note: 'Jenis dibiarkan belum ditentukan karena pola فَعَلُوت tidak dikenal pengklasifikasi dan sumber tidak menyebut jenisnya. Karena Wiktionary menyebutnya pinjaman dan Ibnu Fāris tidak menyebutnya, sumber tidak menghubungkan kata ini dengan makna inti; nomor Asal ke-1 hanya penanda bahwa kata ini bukan malaikat. Penjelasan keagamaannya menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(241), WL],
			confidence: 'medium'
		},
		{
			id: 'mlk-malaak',
			lemma: 'مَلَاك',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'penopang atau dasar suatu urusan; apa yang membuat sesuatu tegak',
			link: 'Lane mencatat مَلَاكُ الأَمْرِ (juga مِلَاكُهُ) sebagai apa yang membuat sesuatu tegak, penopangnya, dan dasarnya. Ibnu Fāris tidak menyebut kata ini.',
			note: 'Jenis dibiarkan belum ditentukan: sumber tidak menetapkannya. Hanya bersumber Lane, jadi kepercayaannya sedang.',
			senseIndex: 0,
			sources: [L(236), L(237)],
			confidence: 'medium'
		},
		{
			id: 'mlk-malakah',
			lemma: 'مَلَكَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'sifat yang telah mengakar dalam jiwa',
			link: 'Lane mencatat مَلَكَة sebagai sifat yang telah mengakar dalam jiwa. Ibnu Fāris memakai الملكة dalam حسن الملكة, yaitu baik perlakuannya kepada budak-budaknya, arti yang berbeda dari arti Lane.',
			note: 'Jenis dibiarkan belum ditentukan: pola فَعَلَة bisa maṣdar atau kata benda biasa, dan sumber tidak menetapkannya. Dua arti dari dua sumber, jadi kepercayaannya sedang.',
			senseIndex: 0,
			sources: [L(240), M352],
			confidence: 'medium'
		},
		{
			id: 'mlk-mamlakah',
			lemma: 'مَمْلَكَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'kerajaan; wilayah kekuasaan',
			link: 'مَفْعَل pada umumnya nama tempat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat مَمْلَكَة sebagai kerajaan atau wilayah kekuasaan, sejalan dengan arah itu, dan Wiktionary menggolongkannya sebagai kata tempat dari akar ini.',
			kindEvidence: wiktLemma('mlk', 'مملكة'),
			senseIndex: 0,
			sources: [L(244), wiktLemma('mlk', 'مملكة'), w],
			confidence: 'high'
		},
		{
			id: 'mlk-malak-water',
			lemma: 'مَلَك',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'air; bekal air dan makanan',
			link: 'Ibnu Fāris menyebut الملك sebagai air yang dibawa musafir, karena bila air itu bersamanya ia menguasai urusannya (ملك أمره). Lane mencatat مَلَك dengan arti air, dan Wiktionary memberi arti harta milik serta bekal makanan dan air.',
			note: 'Jenis dibiarkan belum ditentukan: pola فَعَل bisa maṣdar atau kata benda biasa, dan sumber tidak menetapkannya. Ibnu Fāris menulis kata ini tanpa harakat; harakat مَلَك mengikuti Lane.',
			senseIndex: 0,
			sources: [L(234), M352, WL, w],
			confidence: 'medium'
		},
		{
			id: 'mlk-malak-angel',
			lemma: 'مَلَك',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'malaikat',
			link: 'Lane mencatat مَلَك sebagai malaikat, dengan rujukan ke مَأْلَكٌ. Wiktionary menerangkan kata ini sebagai bentuk pendek مَلْأَك, dalam penjelasan asal yang terpisah dari kata-kata yang bermakna raja dan memiliki. Ibnu Fāris tidak menyebut kata ini dalam entri م ل ك, sehingga tidak ada sumber di sini yang menghubungkannya dengan makna inti.',
			note: 'Kata ini dimasukkan karena Lane memuatnya di artikel akar ini; sumber justru menerangkannya terpisah dari makna inti, jadi ia diberi nomor asal tersendiri dan tidak dibaca sebagai turunan. Jenis dibiarkan belum ditentukan. Penjelasan keagamaannya menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 1,
			sources: [L(234), WL],
			confidence: 'medium'
		},
		{
			id: 'mlk-malakiyy',
			lemma: 'مَلَكِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعَلِيّ',
			glossId: 'bersifat kerajaan; berkaitan dengan raja',
			link: 'Kata bernisbah. Halaman akar Wiktionary mencatatnya dengan arti bersifat kerajaan, yaitu berkaitan dengan raja atau kerajaan.',
			note: 'Hanya bersumber halaman akar Wiktionary, yang tidak menerangkan dari kata mana nisbah ini dibentuk, jadi kepercayaannya sedang.',
			senseIndex: 0,
			sources: [w],
			confidence: 'medium'
		}
	]
};
