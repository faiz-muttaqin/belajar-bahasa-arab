import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uq0', entry);
const M1 = maqayisRef(5, 17, 'قلب');
const M2 = maqayisRef(5, 18, 'قلب');
const W = wikt('qlb', 'قلب');

/**
 * ق ل ب: menurut Ibnu Fāris dua asal yang sahih: yang murni dan termulia dari sesuatu (jantung,
 * inti), dan membalikkan sesuatu dari satu sisi ke sisi lain. Akar sehat: wazan dibaca dari lema.
 */
export const qlb: RootFamily = {
	root: 'قلب',
	slug: 'qlb',
	core: {
		short:
			'Dua asal: yang murni dan termulia dari sesuatu (hati, jantung), dan membalikkan dari satu sisi ke sisi lain.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal yang sahih (أصلان صحيحان). Asal ke-1 menunjuk pada خالص شيء وشريفه, yang paling murni dan termulia dari sesuatu: القلب, jantung atau hati manusia, “disebut demikian karena yang paling murni dan tertinggi padanya”, dan عربي قلب, orang Arab murni. Asal ke-2 menunjuk pada رد شيء من جهة إلى جهة, memindahkan sesuatu dari satu sisi ke sisi lain: قلبت الثوب, قلبت الشيء كببته, dan القليب, sumur yang tanahnya dibalikkan saat digali. Lane mencatat قَلَبَهُ sebagai mengubah keadaannya atau membalikkannya, dan قَلْب sebagai jantung (sinonim فُؤَاد). Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan membalik dan menjungkirkan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خَالِصُ الشَّيْءِ، وَرَدُّ الشَّيْءِ مِنْ جِهَةٍ إِلَى جِهَةٍ',
		senses: [
			'yang murni dan termulia: hati, inti',
			'membalikkan; memindahkan dari satu sisi ke sisi lain'
		],
		quotes: [
			maqayis(5, 17, 'قلب', 'القاف واللام والباء أصلان صحيحان'),
			maqayis(5, 17, 'قلب', 'والآخر على رد شيء من جهة إلى جهة'),
			laneQuote('uq0', 1146, 'The heart; syn. فُؤَادٌ'),
			wiktQuote('qlb', 'قلب', 'related to turning, toppling')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qlb-qalb-hati',
			lemma: 'قَلْب',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'hati; jantung',
			link: 'Asal ke-1. Ibnu Fāris menulis فالأول القلب: قلب الإنسان وغيره, سمي لأنه أخلص شيء فيه وأرفعه, “yang pertama ialah القلب, jantung manusia dan lainnya, disebut demikian karena yang paling murni dan tertinggi padanya”. Lane mencatat قَلْبٌ sebagai jantung, sinonim فُؤَاد, dengan pendapat bahwa maknanya lebih khusus.',
			note: 'Kata قَلْب yang sama juga maṣdar قَلَبَ (membalik); jenis tidak ditetapkan. Penjelasan Ibnu Fāris tentang nama “jantung” adalah penjelasannya, bukan etimologi pasti.',
			senseIndex: 0,
			sources: [L(1146), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-qulb',
			lemma: 'قُلْب',
			kind: 'belum-ditentukan',
			pattern: 'فُعْل',
			glossId: 'yang murni (keturunan); inti pohon kurma',
			link: 'Ibnu Fāris menulis ويقولون: عربي قلب, “orang Arab murni”, dalam bab yang murni dan termulia, dan mengaitkan القلب dari gelang dengan قلب النخلة, inti pohon kurma. Lane mencatat قُلْبٌ secara kiasan sebagai inti atau bagian dalam pohon kurma (لُبّ، جُمَّار). Halaman Appendix Wiktionary memberi arti “berketurunan murni”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(1147), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-qalaba',
			lemma: 'قَلَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membalikkan; mengubah',
			link: 'Kata kerja dasar asal ke-2. Lane mencatat قَلَبَهُ (مضارع يَقْلِبُ) sebagai “ia mengubah keadaannya”, dan darinya membalikkannya, menjungkirkan, sehingga bagian atas jadi bagian bawah. Ibnu Fāris menulis وقلبت الشيء: كببته, “aku membalikkannya”. Data kata kerja Wiktionary memberi arti membalik dan mengubah.',
			senseIndex: 1,
			sources: [L(1141), verb('قلب-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-qalb-masdar',
			lemma: 'قَلْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pembalikan; perubahan',
			link: 'Maṣdar قَلَبَ. Lane menulis inf. n. قَلْبٌ untuk قَلَبَهُ, dan data kata kerja Wiktionary mencatat قَلْب sebagai maṣdar.',
			note: 'Kata قَلْب yang sama juga berarti hati atau jantung (lihat qlb-qalb-hati).',
			kindEvidence: L(1141),
			senseIndex: 1,
			sources: [L(1141), verb('قلب-1'), W],
			confidence: 'high'
		},
		{
			id: 'qlb-maqlub',
			lemma: 'مَقْلُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dibalikkan; terbalik',
			link: 'Pasif قَلَبَ. Lane mencatat مَقْلُوبٌ sebagai isim maf‘ūl قَلَبَ الشَّيْءَ, dengan contoh حَجَرٌ مَقْلُوبٌ, “batu yang terbalik”. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl.',
			senseIndex: 1,
			sources: [L(1168), verb('قلب-1')],
			confidence: 'high'
		},
		{
			id: 'qlb-qallaba',
			lemma: 'قَلَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membolak-balik; membalikkan berulang kali',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek atau mengulang dan menekankan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat قلّبهُ sebagai sama dengan قَلَبَهُ tetapi menunjukkan keseringan dan intensitas, dengan contoh قَلَّبْتُهُ بِيَدِى, “aku membolak-balikkannya dengan tanganku”. Ibnu Fāris menulis وقلبته بيدي تقليبا. Data kata kerja Wiktionary memberi arti membolak-balik.',
			senseIndex: 1,
			sources: [L(1141), L(1142), verb('قلب-II-1', true), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-taqlib',
			lemma: 'تَقْلِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pembolak-balikan',
			link: 'Maṣdar قَلَّبَ. Lane menulis inf. n. تَقْلِيبٌ untuk قَلَّبْتُهُ بِيَدِى (kutipan Ṣiḥāḥ), dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II. Ibnu Fāris menulis وقلبته بيدي تقليبا.',
			senseIndex: 1,
			sources: [L(1142), verb('قلب-II-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'qlb-aqlaba',
			lemma: 'أَقْلَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'sudah waktunya dibalik (roti); (Allah) memulangkan dari perjalanan',
			link: 'Ibnu Fāris menulis ويقال: أقلبت الخبزة إذا حان لها أن تقلب, “roti sudah waktunya dibalik”. Lane mencatat اقلب sebagai kata kerja tak berobjek untuk roti yang sudah waktunya dibalik, dan, dalam kurung siku, اقلبهُ untuk Allah yang memulangkan seseorang dari perjalanan. Arti pertama tidak jelas mengikuti arah umum bentuk IV (membuat atau menjadikan).',
			senseIndex: 1,
			sources: [L(1143), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-taqallaba',
			lemma: 'تَقَلَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'terbolak-balik; berbalik-balik',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تقلّب الشَّىْءُ ظَهْرًا لبِطْنٍ, “sesuatu berbalik berulang kali, punggung menjadi perut”, dan data kata kerja Wiktionary memberi arti terbalik dan terjungkir.',
			senseIndex: 1,
			sources: [L(1144), verb('تقلب-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'qlb-taqallub',
			lemma: 'تَقَلُّب',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perubahan; gejolak; naik turun',
			link: 'Maṣdar تَقَلَّبَ menurut data kata kerja Wiktionary. Lane menambahkan dalam kurung siku تَقَلُّبَات, “pasang surut nasib atau zaman”.',
			note: 'Arti “pasang surut nasib” adalah tambahan Lane dalam kurung siku.',
			senseIndex: 1,
			sources: [verb('تقلب-V-1', true), L(1165)],
			confidence: 'medium'
		},
		{
			id: 'qlb-inqalaba',
			lemma: 'اِنْقَلَبَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'berubah; terbalik; menjadi',
			link: 'Bentuk VII (اِنْفَعَلَ) pada umumnya menyatakan akibat atau pasif dari bentuk I (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat انقلب sebagai “pasif قَلَبْتُهُ”: berubah dari keadaannya, lalu terbalik atau terjungkir. Data kata kerja Wiktionary memberi arti terbalik, berubah, dan menjadi.',
			senseIndex: 1,
			sources: [L(1145), verb('انقلب-VII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'qlb-inqilab',
			lemma: 'اِنْقِلَاب',
			kind: 'masdar',
			pattern: 'اِنْفِعَال',
			verbForm: 7,
			glossId: 'perubahan total; pembalikan; kudeta (arti modern)',
			link: 'Maṣdar اِنْقَلَبَ. Lane menyebut اِنْقِلَاب sepadan dengan مُنْقَلَب, maṣdar انقلب, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk VII.',
			note: 'Arti modern “kudeta” tidak ada di sumber ini dan tidak dipakai.',
			senseIndex: 1,
			sources: [L(1145), verb('انقلب-VII-1', true)],
			confidence: 'high'
		},
		{
			id: 'qlb-qalib-sumur',
			lemma: 'قَلِيب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'sumur yang belum dilapisi; tanah yang digali dan dibalik',
			link: 'Ibnu Fāris menulis والقليب: البئر قبل أن تطوى, “sumur sebelum dilapisi batu”, dan menjelaskan disebut demikian karena seperti sesuatu yang dibalik: tanahnya dibalikkan saat digali. Lane mencatat قَلِيبٌ sebagai tanah yang dibalikkan, arti pokoknya, lalu sumur.',
			senseIndex: 1,
			sources: [L(1155), M1, W],
			confidence: 'high'
		},
		{
			id: 'qlb-qullab',
			lemma: 'قُلَّب',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّل',
			glossId: 'orang yang cekatan mengatur urusannya',
			link: 'Ibnu Fāris menulis والحول القلب: الذي يقلب الأمور ويحتال لها, “yang pandai membolak-balik urusan dan mencari siasat”. Lane mencatat رَجُلٌ قُلَّبٌ secara kiasan sebagai orang yang mengatur urusannya sesuka hati, dalam perjalanan atau pengurusan. Halaman Appendix Wiktionary memberi arti “cenderung berbalik”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 1,
			sources: [L(1157), M2, W],
			confidence: 'high'
		},
		{
			id: 'qlb-miqlab',
			lemma: 'مِقْلَب',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'alat besi untuk membalik tanah sebelum menanam',
			link: 'Lane mencatat مِقْلَبٌ sebagai alat besi yang dipakai membalikkan tanah sebelum ditanami. Halaman Appendix Wiktionary memberi arti cangkul. مِفْعَل pada umumnya nama alat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(1166),
			senseIndex: 1,
			sources: [L(1166), W],
			confidence: 'high'
		}
	]
};
