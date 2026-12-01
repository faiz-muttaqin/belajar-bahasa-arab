import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('jma', 'جمع');
const L = (entry: number) => lane('uj0', entry);

/** ج م ع: mengumpulkan, menghimpun; dari situ kumpulan, pertemuan, kesepakatan, dan hari Jumat. */
export const jma: RootFamily = {
	root: 'جمع',
	slug: 'jma',
	core: {
		short: 'Mengumpulkan dan menghimpun; dari situ kumpulan, berkumpul, dan bersepakat.',
		id: 'Ibnu Fāris menyebut akar ج م ع sebagai satu asal yang menunjukkan تضام الشيء, yaitu bagian-bagian sesuatu yang merapat menjadi satu. Lane memberi arti dasar جَمَعَ sebagai mengumpulkan, menghimpun, atau mendekatkan bagian-bagian sesuatu sehingga bersatu. Wiktionary menyebutnya terkait “mengumpulkan”. Dari makna ini bercabang kumpulan dan kelompok (جَمْع, جَمَاعَة), yang mengumpulkan (جَامِع), berkumpul (اِجْتَمَعَ), tempat berkumpul (مَجْمَع), dan memutuskan (أَجْمَعَ), yang oleh Lane dijelaskan “seakan-akan aku mengumpulkan diriku atau pikiranku untuknya”; pada kata yang sama Lane juga mencatat arti bersepakat. Ibnu Fāris dan Lane juga mencatat penamaan hari Jumat dari berkumpulnya orang pada hari itu. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَضَامُّ الشَّيْء',
		quotes: [
			maqayis(1, 479, 'جمع', 'الجيم والميم والعين أصل واحد، يدل على تضام الشيء.'),
			laneQuote('uj0', 1546, 'He collected; brought, or gathered, together'),
			wiktQuote('jma', 'جمع', 'related to gathering or collecting')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jma-jamaa',
			lemma: 'جَمَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengumpulkan; menghimpun',
			link: 'Kata kerja dasar akar ini. Menurut Ibnu Fāris, يُقَالُ جَمَعْتُ الشَّيْءَ جَمْعًا; Lane menjelaskannya sebagai mengumpulkan sesuatu yang tercerai-berai sehingga bagian-bagiannya merapat.',
			sources: [L(1546), verb('جمع-1'), maqayisRef(1, 479, 'جمع'), w],
			confidence: 'high'
		},
		{
			id: 'jma-jam',
			lemma: 'جَمْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pengumpulan; kumpulan; bentuk jamak',
			link: 'Kata benda dari جَمَعَ. Lane mencatatnya sebagai maṣdar, dan sebagai kata benda yang berarti kumpulan, rombongan, atau sekelompok orang. Wiktionary memberi pula arti “jamak”.',
			kindEvidence: L(1554),
			sources: [L(1554), verb('جمع-1'), w],
			confidence: 'high'
		},
		{
			id: 'jma-jamih',
			lemma: 'جَامِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mengumpulkan; yang menghimpun; (masjid) jami‘',
			link: 'Pelaku perbuatan جَمَعَ; Lane mencatatnya sebagai isim fā‘il dari bentuk I. Lane juga mencatat المَسْجِد الجَامِع, masjid tempat orang dikumpulkan pada waktu tertentu. Penjelasan keagamaan kata ini hanya dari sisi bahasa.',
			awaitsUstadz: true,
			sources: [L(1567), verb('جمع-1'), w],
			confidence: 'high'
		},
		{
			id: 'jma-majmu',
			lemma: 'مَجْمُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikumpulkan; jumlah keseluruhan',
			link: 'Yang dikenai perbuatan جَمَعَ: hal yang dikumpulkan dari berbagai tempat. Lane mencatat arti “terkumpul, terhimpun”; Wiktionary mencatat arti “jumlah” dalam matematika.',
			note: 'Arti “jumlah” (matematika) hanya tercatat di Wiktionary.',
			sources: [L(1576), verb('جمع-1'), w],
			confidence: 'high'
		},
		{
			id: 'jma-jamaah',
			lemma: 'جَمَاعَة',
			kind: 'isim-jamid',
			pattern: 'فَعَالَة',
			glossId: 'kelompok; jemaah; kumpulan',
			link: 'Lane menyebut جَمَاعَة sinonim dari جَمْع sebagai kata benda: kumpulan orang, dan juga kumpulan binatang atau benda lain. Wiktionary mencatat arti “kelompok orang”.',
			kindEvidence: L(1554),
			sources: [L(1554), L(1564), w],
			confidence: 'high'
		},
		{
			id: 'jma-jamii',
			lemma: 'جَمِيع',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'seluruh; semua; bersama-sama',
			link: 'Lane menjelaskan جَمِيع sebagai keadaan terkumpul atau berada bersama, lawan مُتَفَرِّق (terpisah-pisah), dan menyebutnya sifat (epithet). Dari “terkumpul semuanya” muncul arti “seluruh, semua” yang tercatat di Lane dan Wiktionary.',
			kindEvidence: L(1563),
			sources: [L(1563), w],
			confidence: 'medium'
		},
		{
			id: 'jma-ajmaa-all',
			lemma: 'أَجْمَع',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'paling mencakup; utuh; (kata penguat) semuanya',
			link: 'Lane menjelaskan أَجْمَع sebagai yang mengumpulkan atau mencakup jumlah paling banyak, dan sebagai sifat sederhana berarti utuh atau lengkap. Lane juga mencatat pemakaiannya sebagai kata penguat (taukid) bermakna “semuanya”, misalnya جَاؤُوا أَجْمَعُونَ, dan menyatakan bahwa dalam pemakaian itu ia bukan sifat. Wiktionary mencatat arti “seluruh”.',
			kindEvidence: L(1569),
			sources: [L(1569), w],
			confidence: 'medium'
		},
		{
			id: 'jma-jamiah',
			lemma: 'جَامِعَة',
			kind: 'isim-fail',
			pattern: 'فَاعِلَة',
			verbForm: 1,
			glossId: 'perhimpunan; liga; universitas',
			link: 'Bentuk feminin dari جَامِع yang dipakai sebagai kata benda. Lane hanya mencatatnya sebagai nama belenggu (غُلّ) yang menyatukan kedua tangan ke leher. Arti “liga, perhimpunan, federasi, universitas” hanya tercatat di Wiktionary.',
			kindEvidence: L(1568),
			register: 'msa',
			note: 'Semua arti di sini hanya tercatat di Wiktionary.',
			sources: [L(1568), w],
			confidence: 'medium'
		},
		{
			id: 'jma-jammaa',
			lemma: 'جَمَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengumpulkan dengan sungguh-sungguh; menghimpun',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan perbuatan yang banyak atau sungguh-sungguh. Lane menjelaskan جَمَّعَ sebagai mengumpulkan banyak atau dengan giat, dan mencatat maṣdar تَجْمِيع.',
			sources: [L(1547), verb('جمع-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jma-ajmaa-agree',
			lemma: 'أَجْمَعَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memutuskan; bersepakat; mengumpulkan',
			link: 'Lane menjelaskan أَجْمَعَ الأَمْرَ sebagai memutuskan sebuah urusan, “seakan-akan aku mengumpulkan diriku atau pikiranku untuknya”. Lane juga mencatat arti mengumpulkan sesuatu. Wiktionary mencatat arti “bersepakat dengan suara bulat”.',
			sources: [L(1549), verb('أجمع-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jma-ijmaa',
			lemma: 'إِجْمَاع',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'kesepakatan bulat; keputusan bersama',
			link: 'Maṣdar dari أَجْمَعَ. Lane mencatat الإِجْمَاع sebagai memutuskan dan memantapkan sebuah urusan; Wiktionary memberi arti “kesepakatan, kebulatan suara, keputusan, konsensus”.',
			sources: [L(1549), verb('أجمع-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jma-ijtamaa',
			lemma: 'اِجْتَمَعَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berkumpul; bertemu; menyatu',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini berarti terkumpul dengan sendirinya. Lane mencatat sesuatu yang tercerai-berai menjadi terkumpul atau menyatu, dan اجتمع مَعَهُ, “ia bertemu dengannya”.',
			sources: [L(1552), verb('اجتمع-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jma-ijtimaa',
			lemma: 'اِجْتِمَاع',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pertemuan; perkumpulan; kebersamaan',
			link: 'Maṣdar dari اِجْتَمَعَ. Lane menyebut جُمْعَة sebagai kata benda dari الاجتماع, keadaan bersatu. Wiktionary mencatat arti “pertemuan, rapat, kehidupan bersama”.',
			sources: [L(1558), L(1552), verb('اجتمع-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jma-mujtama',
			lemma: 'مُجْتَمَع',
			kind: 'isim-makan-zaman',
			pattern: 'مُفْتَعَل',
			glossId: 'tempat berkumpul; tempat sesuatu terhimpun',
			link: 'Pola مُفْتَعَل di sini menamai tempat terjadinya اِجْتَمَعَ. Lane menjelaskannya sebagai tempat sesuatu terkumpul atau tercakup, dan Wiktionary sebagai tempat berkumpul.',
			kindEvidence: L(1577),
			sources: [L(1577), w],
			confidence: 'medium'
		},
		{
			id: 'jma-majmaa',
			lemma: 'مَجْمَع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat berkumpul; pertemuan',
			link: 'Pola مَفْعَل menamai tempat perbuatan: tempat mengumpulkan. Lane mencatatnya sebagai “tempat berkumpul”, termasuk مَجْمَعُ البَحْرَيْنِ, tempat bertemunya dua laut. Wiktionary memberi arti “pertemuan, majelis”.',
			kindEvidence: L(1570),
			sources: [L(1570), w],
			confidence: 'high'
		},
		{
			id: 'jma-majmuah',
			lemma: 'مَجْمُوعَة',
			kind: 'isim-maful',
			pattern: 'مَفْعُولَة',
			verbForm: 1,
			glossId: 'kelompok; kumpulan (hal-hal yang dikumpulkan)',
			link: 'Bentuk feminin dari مَجْمُوع, hal yang dikumpulkan. Lane mencatat مَجْمُوعَة sebagai “kumpulan hal-hal yang dihimpun” (dalam keterangan جُمْعَة); Wiktionary memberi arti “kelompok”.',
			sources: [L(1558), w],
			confidence: 'medium'
		},
		{
			id: 'jma-jamiyyah',
			lemma: 'جَمْعِيَّة',
			kind: 'isim-mansub',
			pattern: 'فَعْلِيَّة',
			glossId: 'perkumpulan; organisasi; asosiasi',
			link: 'Kata bernisbah (bentuk feminin ـِيَّة) yang oleh Wiktionary didaftarkan di bawah جَمْع, dengan arti “klub, perkumpulan, perhimpunan, korporasi, organisasi, majelis”.',
			register: 'msa',
			note: 'Arti ini hanya tercatat di Wiktionary.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'jma-ijtimaiy',
			lemma: 'اِجْتِمَاعِيّ',
			kind: 'isim-mansub',
			pattern: 'اِفْتِعَالِيّ',
			glossId: 'yang berkaitan dengan masyarakat atau kelompok; sosial',
			link: 'Kata bernisbah dari اِجْتِمَاع: yang berkaitan dengan pertemuan dan kehidupan bersama. Wiktionary mencatat arti “yang berkaitan dengan komunitas, kelompok, masyarakat, atau korporasi; sosial”.',
			register: 'msa',
			note: 'Arti ini hanya tercatat di Wiktionary.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'jma-jumuah',
			lemma: 'جُمُعَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعُلَة',
			glossId: 'hari Jumat',
			link: 'Lane mencatat يَوْمُ الجُمُعَةِ dan menyebutnya dinamai demikian karena orang berkumpul pada hari itu; Ibnu Fāris juga menyebut penamaan itu dari berkumpulnya orang. Lane mencatat pula bentuk جُمْعَة dan جُمَعَة dalam logat lain. Penjelasan keagamaan kata ini hanya dari sisi bahasa.',
			awaitsUstadz: true,
			sources: [L(1558), maqayisRef(1, 480, 'جمع'), w],
			confidence: 'medium'
		}
	]
};
