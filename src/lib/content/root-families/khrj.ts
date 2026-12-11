import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ux0', entry);
const M1 = maqayisRef(2, 175, 'خرج');
const M2 = maqayisRef(2, 176, 'خرج');
const W = wikt('khrj', 'خرج');

/**
 * خ ر ج: menurut Ibnu Fāris dua asal: keluar atau menembus dari sesuatu (النفاذ), dan perbedaan dua
 * warna (hitam dan putih). Akar sehat: wazan dibaca dari lema.
 */
export const khrj: RootFamily = {
	root: 'خرج',
	slug: 'khrj',
	core: {
		short:
			'Keluar: keluar dari sesuatu, dan dari situ mengeluarkan, pengeluaran, dan pajak; asal lain: dua warna.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal (أصلان) dan mengakui keduanya mungkin dapat digabung, tetapi ia menempuh jalan yang lebih jelas. Asal ke-1 ialah النفاذ عن الشيء, menembus keluar dari sesuatu: خرج يخرج خروجا, الخراج والخرج sebagai upeti (karena harta yang dikeluarkan pemberinya), dan فلان خريج فلان, murid hasil didikan seseorang yang seolah-olah dikeluarkan dari kebodohan. Asal ke-2 ialah اختلاف لونين, perbedaan dua warna, hitam dan putih: الخرج, نعامة خرجاء, dan ظليم أخرج. Lane mencatat خَرَجَ sebagai pergi, datang, atau lewat ke luar, خُرُوج sebagai maṣdar, dan خَرْج sebagai pengeluaran harta. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan keluar. Karena Ibnu Fāris memisahkan dua asal, cabang di bawah diberi nomor asal menurut urutannya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'النَّفَاذُ عَنِ الشَّيْءِ، وَاخْتِلَافُ لَوْنَيْنِ',
		senses: ['keluar; mengeluarkan; pengeluaran', 'dua warna, hitam dan putih'],
		quotes: [
			maqayis(2, 175, 'خرج', 'الخاء والراء والجيم أصلان'),
			maqayis(2, 175, 'خرج', 'فالأول: النفاذ عن الشيء. والثاني: اختلاف لونين'),
			laneQuote('ux0', 499, 'Outgoings, disbursements, expenditure, or expenses'),
			wiktQuote('khrj', 'خرج', 'Related to going out, exiting')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'khrj-kharaja',
			lemma: 'خَرَجَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'keluar; pergi ke luar; muncul',
			link: 'Kata kerja dasar asal ke-1. Lane mencatat خَرَجَ (مضارع يَخْرُجُ) sebagai pergi, datang, lewat, atau keluar ke luar, dan Ibnu Fāris menulis خرج يخرج خروجا. Data kata kerja Wiktionary memberi arti keluar, meninggalkan, muncul.',
			senseIndex: 0,
			sources: [L(489), verb('خرج-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'khrj-khuruj',
			lemma: 'خُرُوج',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'keluar; kepergian; kemunculan',
			link: 'Maṣdar خَرَجَ. Lane menulis inf. n. خُرُوجٌ dan مَخْرَجٌ untuk خَرَجَ, dan Ibnu Fāris juga memakai الخروج untuk awan yang muncul. Halaman Appendix Wiktionary mencantumkannya sebagai maṣdar bentuk I.',
			kindEvidence: L(489),
			senseIndex: 0,
			sources: [L(507), L(489), verb('خرج-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'khrj-kharij',
			lemma: 'خَارِج',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang keluar; yang di luar; luar',
			link: 'Pelaku خَرَجَ. Lane mencatat خَارِجٌ sebagai yang pergi, datang, atau lewat ke luar, dan خَرُوجٌ serta خَرَّاجٌ sebagai bentuk yang bermakna intensif atau berulang. Halaman Appendix Wiktionary mencantumkan خَارِج sebagai kata turunan akar ini.',
			sources: [L(512), verb('خرج-1'), W],
			confidence: 'high'
		},
		{
			id: 'khrj-kharuj',
			lemma: 'خَرُوج',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'yang sering keluar',
			link: 'Lane mencatat خَرُوجٌ dalam arti intensif dari خَارِج, yang sering keluar, dan juga kuda yang mendahului dalam balapan. Pola فَعُول pada umumnya menyatakan yang kuat atau berulang melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan. Ibnu Fāris menulis والخروج: الناقة تخرج من الإبل, unta betina yang menyingkir dari kawanannya.',
			kindEvidence: L(512),
			senseIndex: 0,
			sources: [L(512), L(506), M2],
			confidence: 'high'
		},
		{
			id: 'khrj-makhruj',
			lemma: 'مَخْرُوج',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikeluari; (hari) yang orang keluar di dalamnya',
			link: 'Data kata kerja Wiktionary mencatat مَخْرُوج sebagai isim maf‘ūl خَرَجَ. Lane memakainya dalam يَوْمٌ مَخْرُوجٌ فِيهِ, “hari yang orang keluar pada saat itu”.',
			senseIndex: 0,
			sources: [verb('خرج-1'), L(522)],
			confidence: 'medium'
		},
		{
			id: 'khrj-makhraj',
			lemma: 'مَخْرَج',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat keluar; jalan keluar',
			link: 'Lane mencatat مَخْرَجٌ sebagai maṣdar خَرَجَ dan juga sebagai tempat keluar, pintu keluar, jamaknya مَخَارِج, dengan contoh وَجَدْتُ فِى الأَمْرِ مَخْرَجًا, “aku menemukan jalan keluar dari urusan itu”.',
			kindEvidence: L(519),
			senseIndex: 0,
			sources: [L(519)],
			confidence: 'medium'
		},
		{
			id: 'khrj-kharj',
			lemma: 'خَرْج',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'pengeluaran harta; belanja',
			link: 'Lane mencatat خَرْجٌ, semula maṣdar, sebagai pengeluaran dan biaya, harta yang keluar dari milik seseorang, lawan دَخْل. Ibnu Fāris menulis والخراج والخرج: الإتاوة لأنه مال يخرجه المعطي, “الخراج dan الخرج ialah pajak karena harta yang dikeluarkan pemberinya”.',
			note: 'Lane menyebut خَرْج juga sebagai bentuk lain خَرَاج (pajak) dan awan yang baru muncul. Jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(499), M1],
			confidence: 'high'
		},
		{
			id: 'khrj-kharaj',
			lemma: 'خَرَاج',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'pajak atau upeti atas tanah atau harta',
			link: 'Lane mencatat خَرَاجٌ sebagai sepadan dengan إِتَاوَة, yaitu pajak atau upeti yang diambil dari harta orang, pajak tanah, dan hasil dari tanah. Ibnu Fāris menulis bahwa الخراج الإتاوة karena ia harta yang dikeluarkan pemberinya.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(504), M1],
			confidence: 'high'
		},
		{
			id: 'khrj-khirrij',
			lemma: 'خِرِّيج',
			kind: 'isim-maful',
			glossId: 'orang yang dididik atau dilatih oleh seseorang; lulusan didikan',
			link: 'Ibnu Fāris menulis وفلان خريج فلان إذا كان يتعلم منه كأنه هو الذي أخرجه من حد الجهل, “si fulan murid fulan, seolah ia yang mengeluarkannya dari batas kebodohan”. Lane mencatat خِرِّيجٌ sebagai kata yang bermakna pasif: هُوَ خِرِّيجُ فُلَانٍ, “ia dididik dan dilatih oleh fulan dalam adab atau ilmu dan seni”.',
			note: 'Arti “lulusan” pada masa kini tidak dicatat sumber ini.',
			kindEvidence: L(511),
			senseIndex: 0,
			sources: [L(511), M1, M2],
			confidence: 'high'
		},
		{
			id: 'khrj-kharraja',
			lemma: 'خَرَّجَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengeluarkan; mendidik; menguraikan makna',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat خرّج sebagai kadang mirip أَخْرَجَ, dan secara kiasan menguraikan atau menjelaskan; data kata kerja Wiktionary memberi arti mengeluarkan, mengeluarkan paksa, dan menguraikan makna. Artinya sejalan dengan arah itu.',
			senseIndex: 0,
			sources: [L(490), verb('خرج-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'khrj-akhraja',
			lemma: 'أَخْرَجَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengeluarkan; mengusir',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اخرجهُ sebagai “ia membuatnya pergi, datang, atau keluar”. Data kata kerja Wiktionary memberi arti mengeluarkan, mengusir, dan menyingkirkan.',
			senseIndex: 0,
			sources: [L(492), verb('أخرج-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'khrj-ikhraj',
			lemma: 'إِخْرَاج',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengeluaran',
			link: 'Maṣdar أَخْرَجَ. Lane menulis [إِخْرَاجٌ] dalam kurung siku sebagai maṣdar اخرجهُ, dan data kata kerja Wiktionary serta halaman Appendix (IV-vn) memuatnya.',
			note: 'Arti modern seperti “penyutradaraan” tidak ada di sumber ini dan tidak dipakai.',
			senseIndex: 0,
			sources: [L(492), verb('أخرج-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'khrj-takharraja',
			lemma: 'تَخَرَّجَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'terurai dan terjelaskan (kiasan, untuk ucapan)',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat تخرّج secara kiasan sebagai “diuraikan dan dijelaskan” untuk suatu ucapan.',
			senseIndex: 0,
			sources: [L(493)],
			confidence: 'medium'
		},
		{
			id: 'khrj-takharraja-msa',
			lemma: 'تَخَرَّجَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'lulus (dari sekolah)',
			register: 'msa',
			link: 'Data kata kerja Wiktionary memberi arti lulus dari (sekolah) untuk تَخَرَّجَ. Arti ini dekat dengan arti خِرِّيج menurut Ibnu Fāris, murid hasil didikan seseorang, tetapi tidak dicatat Lane.',
			note: 'Arti “lulus” hanya dari Wiktionary.',
			senseIndex: 0,
			sources: [verb('تخرج-V-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'khrj-istakhraja',
			lemma: 'اِسْتَخْرَجَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'mengeluarkan (dengan upaya); mengekstrak',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau berusaha mendapatkan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber, mengeluarkan atau mengekstrak, dekat dengan “berusaha mengeluarkan”. Lane mencatat استخرج sepadan dengan اخرجهُ, dengan contoh اِسْتَخْرَجْتُ الشَّىْءَ مِنَ المَعْدِنِ, “aku mengeluarkan benda itu dari tambang”. Data kata kerja Wiktionary memberi arti mengekstrak.',
			senseIndex: 0,
			sources: [L(497), verb('استخرج-X-1', true), W],
			confidence: 'high'
		},
		{
			id: 'khrj-akhraj',
			lemma: 'أَخْرَج',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'berwarna dua, putih dan hitam (domba jantan, burung unta)',
			link: 'Asal ke-2. Ibnu Fāris menulis وأما الأصل الآخر: فالخرج لونان بين سواد وبياض; يقال نعامة خرجاء وظليم أخرج, “dua warna antara hitam dan putih; dikatakan burung unta betina خرجاء dan jantan أخرج”. Lane mencatat أَخْرَجُ sebagai domba jantan atau burung unta jantan berwarna dua, putih dan hitam.',
			note: 'Pola أَفْعَل di sini menunjukkan warna atau keadaan, bukan perbandingan; jenis tidak ditetapkan.',
			senseIndex: 1,
			sources: [L(518), M2],
			confidence: 'high'
		}
	]
};
