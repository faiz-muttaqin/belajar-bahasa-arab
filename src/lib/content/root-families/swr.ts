import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_S0', entry);
const M2 = maqayisRef(3, 320, 'صور');
const W = wikt('swr', 'صور');

/**
 * ص و ر: menurut Ibnu Fāris kata-katanya terpisah; hanya arti miring atau condong (صور يصور) yang ia
 * sebut teratur. Dua kelompok arti: miring dan rupa. Akar lemah (huruf kedua و): wazan ditulis eksplisit.
 */
export const swr: RootFamily = {
	root: 'صور',
	slug: 'swr',
	core: {
		short:
			'Dua kelompok arti: miring atau condong, dan rupa atau bentuk; menurut Ibnu Fāris kata-katanya terpisah.',
		id: 'Ibnu Fāris menulis bahwa akar ص و ر memuat banyak kata yang asalnya berbeda-beda (كلمات كثيرة متباينة الأصول) dan bukan bab qiyās. Satu-satunya yang ia sebut teratur ialah صور يصور إذا مال, “condong”, dan صرت الشيء أصوره وأصرته إذا أملته إليك, “aku mencondongkannya kepadaku”, dari situ تصور bagi yang tertusuk lalu condong dan jatuh. Selebihnya ia menyebutnya kata-kata yang berdiri sendiri: الصورة, صورة كل مخلوق yaitu هيئة خلقته, bentuk ciptaannya; الصور, kumpulan pohon kurma; الصوار, kawanan sapi liar, dan lain-lain. Lane memuat dua kelompok besar yang sama: صَارَهُ, memiringkan, dan صُورَة dengan kata kerja صوّر, membentuk. Halaman Appendix Wiktionary memberi dua baris makna: berkaitan dengan membungkuk dan kecenderungan, dan berkaitan dengan bentuk, rupa, dan gambar. Karena sumber tidak menarik satu makna inti, cabang di bawah dikelompokkan menurut dua kelompok arti itu (Asal ke-1 dan ke-2 di tampilan hanyalah pengelompokan itu, bukan pembagian asal oleh Ibnu Fāris). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مَيْلٌ، وَهَيْئَةُ الْخِلْقَةِ',
		senses: ['memiringkan; condong', 'rupa; bentuk; menggambarkan'],
		quotes: [
			maqayis(3, 319, 'صور', 'الصاد والواو والراء كلمات كثيرة متباينة الأصول'),
			maqayis(3, 320, 'صور', 'ومما ينقاس منه قولهم صور يصور، إذا مال'),
			laneQuote(
				'u_S0',
				1658,
				'He formed, fashioned, figured, shaped, sculptured, or pictured, him, or it'
			),
			wiktQuote('swr', 'صور', 'related to bending, inclination'),
			wiktQuote('swr', 'صور', 'related to form, appearance, images')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'swr-sara',
			lemma: 'صَارَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memiringkan; mencondongkan; (ke arah sesuatu)',
			link: 'Lane mencatat صَارَهُ (مضارع يَصُورُ) sebagai “ia membuatnya miring atau condong”, atau meruntuhkannya, dan Ibnu Fāris menulis صور يصور إذا مال, “condong”. Data kata kerja Wiktionary memberi arti membuat condong ke arah suatu bentuk.',
			note: 'Kata صَارَ يَصِيرُ yang berarti “menjadi” berasal dari akar lain (ص ي ر) dan tidak dibahas di sini.',
			senseIndex: 0,
			sources: [L(1657), verb('صار-2'), M2, W],
			confidence: 'high'
		},
		{
			id: 'swr-sawr',
			lemma: 'صَوْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemiringan; pencondongan',
			link: 'Maṣdar صَارَ يَصُورُ. Lane menulis inf. n. صَوْرٌ untuk صَارَهُ. Lane juga memuat صَوْرٌ sebagai pohon kurma kecil atau kumpulannya; Ibnu Fāris menyebut الصور sebagai kumpulan pohon kurma dan memisahkannya dari arti miring.',
			kindEvidence: L(1657),
			senseIndex: 0,
			sources: [L(1657), L(1664), verb('صار-2'), W],
			confidence: 'high'
		},
		{
			id: 'swr-sawrah',
			lemma: 'صَوْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'kecenderungan; rasa suka',
			link: 'Lane mencatat صَوْرَةٌ secara kiasan sebagai kecenderungan atau keinginan, dengan contoh أَرَى لَكَ إِلَيْهِ صَوْرَةً, “aku melihat engkau punya kecenderungan suka kepadanya”.',
			note: 'Jenis tidak ditetapkan oleh sumber. Kata yang sama (صَوْرَة) juga dibahas Lane sebagai arti lain, gatal di kepala.',
			senseIndex: 0,
			sources: [L(1668), W],
			confidence: 'medium'
		},
		{
			id: 'swr-aswar',
			lemma: 'أَصْوَر',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang condong (lehernya); yang miring',
			link: 'Lane mencatat أَصْوَرُ sebagai “yang condong”, dengan contoh رَجُلٌ أَصْوَرُ untuk laki-laki yang lehernya miring atau bengkok, dan هُوَ أَصْوَرُ إِلَى كَذَا, “ia memiringkan leher dan wajahnya ke arah itu”.',
			note: 'Pola أَفْعَل di sini menunjukkan sifat (cacat atau keadaan), bukan perbandingan; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1677), W],
			confidence: 'medium'
		},
		{
			id: 'swr-surah',
			lemma: 'صُورَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'bentuk; rupa; gambar',
			link: 'Lane mencatat صُورَةٌ sebagai bentuk, rupa, atau wujud (sinonim شَكْل dan مِثَال), keadaan lahiriah suatu benda, dan juga patung atau gambar. Ibnu Fāris menulis الصورة صورة كل مخلوق وهي هيئة خلقته, “bentuk setiap makhluk, yaitu rupa ciptaannya”, dan menyebut jamaknya صور.',
			note: 'Lane mencatat pula bahwa sebagian ulama membahas hukum membuat صُورَة; hal itu tidak dibahas di sini. Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 1,
			sources: [L(1669), M2, W],
			confidence: 'high'
		},
		{
			id: 'swr-sawwara',
			lemma: 'صَوَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membentuk; menggambar; melukis',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat صوّر sebagai membentuk, membuat rupa, atau memahat atau menggambar; data kata kerja Wiktionary memberi arti membentuk, menggambar, dan mengilustrasikan. Artinya sejalan dengan arah itu: membuat rupa pada sesuatu.',
			senseIndex: 1,
			sources: [L(1658), verb('صور-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'swr-taswir',
			lemma: 'تَصْوِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pembentukan rupa; penggambaran',
			link: 'Maṣdar صَوَّرَ. Lane menyebut تَصْوِيرٌ (dalam kurung siku, sebagai tambahan Lane) sebagai maṣdar صوّر, dan memuat jamaknya تَصَاوِير untuk patung dan gambar. Data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			senseIndex: 1,
			sources: [L(1658), L(1678), verb('صور-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'swr-musawwir',
			lemma: 'مُصَوِّر',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'pembentuk rupa; pemahat atau pelukis',
			link: 'Pelaku صَوَّرَ. Lane mencatat مُصَوِّرٌ sebagai pemahat dan pelukis, dan sebagai sifat bagi Allah, “Pembentuk segala yang ada”. Data kata kerja Wiktionary memuatnya sebagai isim fā‘il bentuk II.',
			awaitsUstadz: true,
			note: 'Penjelasan nama Allah menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 1,
			sources: [L(1679), verb('صور-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'swr-musawwar',
			lemma: 'مُصَوَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dibentuk; yang digambar; bergambar',
			link: 'Pasif صَوَّرَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk II); artinya mengikuti arti صَوَّرَ.',
			kindEvidence: verb('صور-II-1', true),
			senseIndex: 1,
			sources: [verb('صور-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'swr-tasawwara',
			lemma: 'تَصَوَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'terbentuk; membayangkan; menggambarkan dalam benak',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat تصوّر sebagai “menjadi berbentuk atau tergambar”, lalu تصوّر شَيْئًا sebagai membayangkan sesuatu, membentuk rupanya dalam pikiran. Data kata kerja Wiktionary memberi arti membayangkan, mengira. Artinya sejalan dengan arah “menjadi berbentuk”. Lane juga mencatat تصوّر sebagai arti lain, condong lalu jatuh (milik kelompok arti miring).',
			senseIndex: 1,
			sources: [L(1660), verb('تصور-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'swr-tasawwur',
			lemma: 'تَصَوُّر',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'bayangan dalam benak; konsep',
			link: 'Maṣdar تَصَوَّرَ menurut data kata kerja Wiktionary. Lane menambahkan dalam kurung siku bahwa تَصَوُّر dalam ilmu mantik berarti pembentukan gagasan atau konsepsi.',
			note: 'Arti “konsep” dalam kurung siku adalah tambahan Lane.',
			senseIndex: 1,
			sources: [verb('تصور-V-1', true), L(1660)],
			confidence: 'medium'
		},
		{
			id: 'swr-sayyir',
			lemma: 'صَيِّر',
			kind: 'belum-ditentukan',
			glossId: 'yang rupanya bagus',
			link: 'Ibnu Fāris menulis رجل صير إذا كان جميل الصورة, “laki-laki yang bagus rupanya”. Lane mencatat صَيِّرٌ sebagai “bagus rupanya”, dan halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 1,
			sources: [L(1674), M2, W],
			confidence: 'high'
		}
	]
};
