import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M1 = maqayisRef(2, 393, 'رسم');
const M2 = maqayisRef(2, 394, 'رسم');
const W = wikt('rsm', 'رسم');

/**
 * ر س م: menurut Ibnu Fāris dua asal: bekas atau jejak (الأثر) dan sejenis gaya jalan unta
 * (الرسيم). Dari asal pertama: gambar, tanda, cap. Akar sehat: wazan dibaca dari lema.
 */
export const rsm: RootFamily = {
	root: 'رسم',
	slug: 'rsm',
	core: {
		short:
			'Jejak dan bekas: dari situ menggambar, menandai, dan mencap; menurut Ibnu Fāris ada asal lain, gaya jalan unta.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal (أصلان): الأثر, bekas atau jejak, dan ضرب من السير, sejenis cara berjalan. Asal ke-1: الرسم أثر الشيء, bekas sesuatu; ترسمت الدار, “aku mengamati bekas-bekas rumah”; ناقة رسوم yang jejak telapaknya membekas di tanah; الثوب المرسم, kain yang bergaris; dan الروسم, alat cap. Asal ke-2: الرسيم, cara berjalan unta (رسم يرسم). Lane memuat arti pokok yang sama: رَسَمَ الدَّارَ, hujan yang meninggalkan bekas rumah menempel di tanah, dan dalam kurung siku رَسَمَ yang sering berarti menandai, mencap, menggambar, dan menguraikan. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan menggambar atau menulis. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْأَثَرُ',
		senses: ['bekas, jejak, tanda, gambar', 'gaya jalan unta (الرسيم)'],
		quotes: [
			maqayis(2, 393, 'رسم', 'الراء والسين والميم أصلان: أحدهما الأثر، والآخر ضرب من السير'),
			maqayis(2, 393, 'رسم', 'فالأول الرسم: أثر الشيء'),
			laneQuote('ur0', 1335, 'The act of marking, or stamping'),
			wiktQuote('rsm', 'رسم', 'related to drawing or writing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rsm-rasama',
			lemma: 'رَسَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menggambar; menandai; mencatat',
			link: 'Kata kerja dasar asal ke-1. Lane mencatat رَسَمَ الدَّارَ sebagai hujan yang meninggalkan bekas rumah, dan dalam kurung siku رَسَمَ yang sering berarti menandai atau mencap, menggambar, menelusuri, merencanakan, dan menguraikan. Data kata kerja Wiktionary memberi arti menggambar, melukis, dan mencatat.',
			note: 'Arti menggambar dan menguraikan dalam kurung siku adalah tambahan Lane sendiri.',
			senseIndex: 0,
			sources: [L(1334), verb('رسم-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'rsm-rasm',
			lemma: 'رَسْم',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'gambar; jejak; bekas; penggambaran',
			link: 'Maṣdar رَسَمَ. Lane menulis inf. n. رَسْمٌ untuk رَسَمَ, dan Ibnu Fāris menulis الرسم أثر الشيء, “jejak sesuatu”. Halaman Appendix Wiktionary mencantumkannya sebagai maṣdar bentuk I.',
			kindEvidence: L(1339),
			senseIndex: 0,
			sources: [L(1339), verb('رسم-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'rsm-rassam',
			lemma: 'رَسَّام',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'orang yang menggurat atau mengukir gambar atau tulisan',
			link: 'Lane mencatat رَسَّامٌ sebagai orang yang mengukir atau menggurat tulisan atau rancangan pada lempeng atau semacamnya. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Arti “pelukis” pada masa kini tidak dicatat sumber ini. Pola فَعَّال di sini menunjukkan pekerjaan, jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1343), W],
			confidence: 'medium'
		},
		{
			id: 'rsm-marsum',
			lemma: 'مَرْسُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang digambar; yang dicap atau disegel',
			link: 'Pasif رَسَمَ. Lane mencatat مَرْسُومٌ sebagai kitab atau tulisan yang dicap atau disegel, jamaknya مَرَاسِيم, dan data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl.',
			senseIndex: 0,
			sources: [L(1350), verb('رسم-1')],
			confidence: 'high'
		},
		{
			id: 'rsm-marasim',
			lemma: 'مَرَاسِم',
			kind: 'belum-ditentukan',
			glossId: 'tanda dan cap; (kiasan) perintah dan penetapan',
			link: 'Lane mencatat مَرَاسِمُ sebagai tanda, cap, dan bekas, dan dalam kurung siku, secara kiasan, perintah dan penetapan, kemungkinan singkatan مَرَاسِيم jamak مَرْسُوم.',
			note: 'Arti perintah dan penetapan adalah tambahan Lane dalam kurung siku. Jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1351)],
			confidence: 'medium'
		},
		{
			id: 'rsm-marasim-msa',
			lemma: 'مَرَاسِم',
			kind: 'belum-ditentukan',
			glossId: 'upacara; tata krama; protokol',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “upacara; tata krama; protokol; adat” untuk مَرَاسِم.',
			note: 'Arti ini hanya dari Wiktionary; Lane dan Ibnu Fāris tidak mencatatnya. Jenis tidak ditetapkan.',
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'rsm-rassama',
			lemma: 'رَسَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menandai; mencatat; menetapkan (jabatan)',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek atau mengulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat تَرْسِيم, maṣdar رَسَّمَ, sebagai menandai, mencap, menggambar banyak, menulis dengan baik, dan membuat kain bergaris. Data kata kerja Wiktionary memberi arti mencatat, menandai, dan menetapkan seseorang pada jabatan umum. Artinya sejalan dengan arah itu.',
			note: 'Arti “menetapkan pada jabatan” hanya dari Wiktionary.',
			senseIndex: 0,
			sources: [L(1335), verb('رسم-II-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'rsm-tarsim',
			lemma: 'تَرْسِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penandaan; pencapan; penetapan',
			link: 'Lane mencatat تَرْسِيمٌ dalam kurung siku sebagai maṣdar رَسَّمَ: tindakan menandai atau mencap, menggambar, menulis dengan baik, dan membuat kain bergaris. Data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			senseIndex: 0,
			sources: [L(1335), verb('رسم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'rsm-murassam',
			lemma: 'مُرَسَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang bergaris; (kain) bergaris-garis',
			link: 'Ibnu Fāris menulis والثوب المرسم: المخطط, “kain yang bergaris”, dalam bab bekas. Lane mencatat مُرَسَّمٌ sebagai kain bergaris atau bertanda garis halus. Data kata kerja Wiktionary mencatat مُرَسَّم sebagai isim maf‘ūl bentuk II.',
			kindEvidence: verb('رسم-II-1', true),
			senseIndex: 0,
			sources: [L(1349), verb('رسم-II-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'rsm-tarassama',
			lemma: 'تَرَسَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengamati bekas atau tanda dengan saksama',
			link: 'Ibnu Fāris menulis ترسمت الدار أي نظرت إلى رسومها, “aku mengamati bekas-bekas rumah”. Lane mencatat ترسّم sebagai memandang atau memeriksa jejak berulang kali untuk mengenalnya, juga untuk menentukan di mana menggali atau membangun. Arti ini tidak jelas mengikuti arah umum bentuk V (menerima atau menjadi) dan sumber tidak menyatakannya.',
			senseIndex: 0,
			sources: [L(1337), M1, W],
			confidence: 'high'
		},
		{
			id: 'rsm-irtasama',
			lemma: 'اِرْتَسَمَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'tergambar; tampak; menaati perintah',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku atau bersifat pasif (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat اِرْتِسَام, maṣdar اِرْتَسَمَ, sebagai tercap dan tergambar (dalam pikiran), dan secara kiasan menaati perintah: رَسَمْتُ لَهُ كَذَا فَٱرْتَسَمَ, “aku memerintahkan ini kepadanya dan ia menaatinya”. Data kata kerja Wiktionary memberi arti tampak dan tergambar.',
			note: 'Lane menyebut arti pasif utama اِرْتِسَام tampaknya muncul pasca-klasik.',
			senseIndex: 0,
			sources: [L(1338), verb('ارتسم-VIII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'rsm-rasim',
			lemma: 'رَسِيم',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'sejenis cara berjalan unta (lebih cepat daripada ذَمِيل)',
			link: 'Asal ke-2. Ibnu Fāris menulis وأما الأصل الآخر فالرسيم: ضرب من سير الإبل, “asal lain ialah الرسيم, sejenis cara berjalan unta”, dan رسم يرسم untuk kata kerjanya. Lane mencatat رَسِيمٌ sebagai cara berjalan unta yang melampaui ذَمِيل.',
			note: 'Lane menyebutnya dalam kurung siku sebagai maṣdar رَسَمَ; jenis tidak ditetapkan.',
			senseIndex: 1,
			sources: [L(1342), M2],
			confidence: 'high'
		},
		{
			id: 'rsm-rasum',
			lemma: 'رَسُوم',
			kind: 'belum-ditentukan',
			pattern: 'فَعُول',
			glossId: '(unta betina) yang bekas telapaknya membekas di tanah',
			link: 'Ibnu Fāris menulis وناقة رسوم: تؤثر في الأرض من شدة الوطء, “unta betina yang menimbulkan bekas di tanah karena kerasnya injakan”. Lane mencatat رَسُومٌ untuk unta betina yang menggurat tanah dengan kerasnya langkah, dan juga yang berjalan sehari semalam.',
			note: 'Ibnu Fāris menaruhnya di asal pertama (jejak); jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1341), M1],
			confidence: 'high'
		}
	]
};
