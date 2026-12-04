import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M1 = maqayisRef(2, 492, 'رجل');
const M2 = maqayisRef(2, 493, 'رجل');

/**
 * ر ج ل: kaki. Ibnu Fāris memisahkan kata “laki-laki” dari asal “kaki”, jadi akar ini punya dua sense.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const rjl: RootFamily = {
	root: 'رجل',
	slug: 'rjl',
	core: {
		short:
			'Kaki, dan dari situ berjalan dengan kaki; kata “laki-laki” menurut Ibnu Fāris tergolong menyimpang dari asal ini.',
		id: 'Ibnu Fāris menyebut bahwa sebagian besar bab ر ج ل menunjukkan anggota tubuh yang disebut رِجْل, yaitu kaki setiap yang berkaki. Dari situ ia menautkan الرَّجْل, yaitu الرَّجَّالَة (orang-orang yang berjalan kaki, disebut رَجْل karena mereka berjalan di atas kaki mereka), رَجُلٌ رَجِيلٌ (orang yang kuat berjalan), dan مِرْجَل (periuk, yang bila didirikan seolah-olah berdiri di atas kaki). Ia kemudian menyebut beberapa kata yang “menyimpang” dari asal itu, salah satunya الرَّجُل, yaitu satu orang dari kaum laki-laki. Karena itu cabang di bawah ini diberi nomor sense: kata رَجُل tidak dibaca sebagai turunan “kaki” menurut Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'العُضْوُ الَّذِي هُوَ رِجْل',
		senses: [
			'kaki dan berjalan dengan kaki',
			'laki-laki (kata yang menyimpang dari asal menurut Ibnu Fāris)'
		],
		quotes: [
			maqayis(2, 492, 'رجل', 'الراء والجيم واللام معظم بابه يدل على العضو الذي هو رجل كل ذي رجل.'),
			laneQuote('ur0', 721, 'The leg of a human being and of a bird')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rjl-rijl',
			lemma: 'رِجْل',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'kaki',
			link: 'Makna inti akar ini: anggota tubuh. Lane mencatatnya sebagai kaki manusia dan burung, dan menjelaskan رِجْلُ الإِنْسَانِ sebagai anggota yang dipakai manusia untuk berjalan.',
			senseIndex: 0,
			kindEvidence: L(721),
			sources: [L(721), M1],
			confidence: 'high'
		},
		{
			id: 'rjl-rajila',
			lemma: 'رَجِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'berjalan kaki',
			link: 'Orang yang berjalan dengan kakinya, tanpa tunggangan: Lane mencatat “ia berjalan kaki dalam perjalanan”. Ibnu Fāris menyebut الرَّجْل sebagai الرَّجَّالَة, orang-orang yang berjalan kaki, dan mereka disebut demikian karena berjalan di atas kaki mereka.',
			senseIndex: 0,
			sources: [L(714), verb('رجل-1'), M1],
			confidence: 'high'
		},
		{
			id: 'rjl-rajil',
			lemma: 'رَاجِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pejalan kaki; prajurit yang berjalan kaki',
			link: 'Pelaku perbuatan رَجِلَ: Lane mencatatnya sebagai orang yang berjalan kaki, lawan dari فَارِس (penunggang kuda).',
			senseIndex: 0,
			sources: [L(745), verb('رجل-1')],
			confidence: 'high'
		},
		{
			id: 'rjl-rujlah',
			lemma: 'رُجْلَة',
			kind: 'masdar',
			pattern: 'فُعْلَة',
			glossId: 'hal berjalan kaki; kekuatan berjalan kaki',
			link: 'Lane mencatatnya sebagai maṣdar رَجِلَ: perbuatan orang yang tidak memiliki tunggangan; dalam keterangan lain berarti kekuatan berjalan.',
			senseIndex: 0,
			note: 'Lane mencatat dua pendapat: maṣdar رَجِلَ (T, TA) atau kata benda biasa (al-Miṣbāḥ); jenis di sini mengikuti pendapat pertama.',
			kindEvidence: L(726),
			sources: [L(726)],
			confidence: 'medium'
		},
		{
			id: 'rjl-rajil-qawi',
			lemma: 'رَجِيل',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kuat berjalan; banyak dan baik berjalan kaki',
			link: 'Ibnu Fāris menyebut رَجُلٌ رَجِيلٌ وَذُو رُجْلَةٍ sebagai orang yang kuat berjalan. Lane menyamakannya dengan مَشَّاء (banyak berjalan).',
			senseIndex: 0,
			sources: [L(736), M1],
			confidence: 'high'
		},
		{
			id: 'rjl-rajjala',
			lemma: 'رَجَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyisir rambut; menata rambut',
			link: 'Bentuk II (فَعَّلَ). Lane mencatat رجّل الشَّعَرَ sebagai menyisir atau menata rambut, dan تَرْجِيل sebagai “menguatkan”. Ibnu Fāris menautkan رجلت الشعر dengan makna inti “seolah-olah ia dikuatkan”.',
			senseIndex: 0,
			sources: [L(715), verb('رجل-II-1', true), M2],
			confidence: 'medium'
		},
		{
			id: 'rjl-tarajjala',
			lemma: 'تَرَجَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'turun dari tunggangan lalu berjalan kaki',
			link: 'Bentuk V (تَفَعَّلَ). Lane mencatat arti “berjalan kaki setelah turun dari tunggangannya”, dan Ibnu Fāris menyebut ترجلت في البئر sebagai turun ke dalam sumur tanpa diulurkan dengan tali. Wiktionary juga mencatat arti “bersikap seperti laki-laki”.',
			senseIndex: 0,
			sources: [L(714), L(717), verb('ترجل-V-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'rjl-irtajala',
			lemma: 'اِرْتَجَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berpidato atau bersyair tanpa persiapan; berimprovisasi',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane merujuk arti pertamanya ke “berjalan kaki”, lalu mencatat (dari Ṣiḥāḥ, al-Miṣbāḥ, dan al-Qāmūs) arti memulai khutbah atau syair tanpa menyiapkannya lebih dahulu. Ibnu Fāris menyebut ارتجل الفرس sebagai kuda yang mencampur dua cara berlari. Kedua sumber itu tidak menerangkan hubungan arti berucap spontan dengan kaki.',
			senseIndex: 0,
			sources: [L(718), verb('ارتجل-VIII-1', true), M1],
			confidence: 'medium'
		},
		{
			id: 'rjl-irtijal',
			lemma: 'اِرْتِجَال',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'hal berucap tanpa persiapan; improvisasi',
			link: 'Maṣdar bentuk VIII dari اِرْتَجَلَ. Data kata kerja Wiktionary mencatatnya sebagai maṣdar, dan Ibnu Fāris memakainya untuk kuda yang mencampur dua cara berlari (ارتجل الفرس ارتجالا).',
			senseIndex: 0,
			sources: [verb('ارتجل-VIII-1', true), M1],
			confidence: 'medium'
		},
		{
			id: 'rjl-arjal',
			lemma: 'أَرْجَل',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang besar kakinya; hewan yang salah satu kaki belakangnya putih',
			link: 'Ibnu Fāris menyebut الأَرْجَل sebagai yang besar kakinya, dan sebagai hewan yang salah satu kakinya putih sedangkan kaki lainnya hitam. Lane mencatat arti yang sama.',
			senseIndex: 0,
			sources: [L(748), M1],
			confidence: 'high'
		},
		{
			id: 'rjl-mirjal',
			lemma: 'مِرْجَل',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'periuk atau kuali (tembaga) untuk memasak',
			link: 'Ibnu Fāris menyebut المِرْجَل مشتق dari makna kaki “karena bila didirikan seolah-olah ia ditegakkan di atas kaki”. Lane mencatat arti periuk tembaga, dan juga sisir.',
			senseIndex: 0,
			sources: [L(754), M2],
			confidence: 'medium'
		},
		{
			id: 'rjl-rajul',
			lemma: 'رَجُل',
			kind: 'isim-jamid',
			pattern: 'فَعُل',
			glossId: 'laki-laki; pria dewasa',
			link: 'Ibnu Fāris memasukkan الرَّجُل ke dalam kata yang “menyimpang” dari asal kaki, yaitu satu orang dari kaum laki-laki. Lane mencatatnya sebagai laki-laki, lawan dari اِمْرَأَة.',
			note: 'Jamaknya رِجَال menurut Lane.',
			senseIndex: 1,
			kindEvidence: L(723),
			sources: [L(723), M2],
			confidence: 'high'
		},
		{
			id: 'rjl-rujulah',
			lemma: 'رُجُولَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعُولَة',
			glossId: 'keadaan sebagai laki-laki; kejantanan',
			link: 'Lane merujuk رُجُولَة ke رُجْلَة dalam arti kedua: keadaan sebagai رَجُل, dan mengutip Ibnu Sīdah bahwa kata-kata ini tergolong maṣdar yang tidak punya kata kerja.',
			senseIndex: 1,
			sources: [L(738), L(726)],
			confidence: 'medium'
		},
		{
			id: 'rjl-rujayl',
			lemma: 'رُجَيْل',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'laki-laki kecil',
			link: 'Bentuk kecil (taṣghīr) dari رَجُل. Lane menyebutnya taṣghīr beraturan dari رَجُل.',
			senseIndex: 1,
			sources: [L(723), L(737)],
			confidence: 'high'
		}
	]
};
