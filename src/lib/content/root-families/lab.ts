import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ul0', entry);
const M1 = maqayisRef(5, 253, 'لعب');
const M2 = maqayisRef(5, 254, 'لعب');

/**
 * ل ع ب: bermain. Ibnu Fāris menyebut dua kata pokok, jadi akar ini punya dua sense: bermain dan air liur.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const lab: RootFamily = {
	root: 'لعب',
	slug: 'lab',
	core: {
		short:
			'Bermain; Ibnu Fāris menyebut satu kata pokok lain, air liur (لُعَاب), yang maknanya terpisah dari bermain.',
		id: 'Ibnu Fāris tidak menyebut satu inti saja untuk akar ل ع ب. Ia menyebut dua kata pokok yang menjadi sumber kata-kata lain: pertama اللَّعِب (bermain), yang menurutnya sudah dikenal, dan kedua اللُّعَاب (air liur): apa yang mengalir dari mulut anak kecil. Dari yang pertama ia menyebut التَّلْعَابَة (orang yang banyak bermain), المَلْعَب (tempat bermain), dan اللعبة (ditulis tanpa harakat: satu macam permainan, dan satu kali bermain). Dari yang kedua ia menyebut لعب الغلام (anak itu mengeluarkan air liur), لُعَابُ النَّحْلِ (madu), dan لُعَابُ الشَّمْسِ (fatamorgana). Ia juga mencatat pendapat lain bahwa asal bab ini adalah الذَّهَاب عَلَى غَيْرِ اسْتِقَامَةٍ, yaitu berjalan tidak lurus. Karena itu cabang di bawah ini diberi nomor sense, dan air liur tidak dibaca sebagai turunan “bermain”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'اللَّعِب',
		senses: ['bermain', 'air liur (لُعَاب)'],
		quotes: [
			maqayis(5, 253, 'لعب', 'اللام والعين والباء كلمتان منهما يتفرع كلمات.'),
			laneQuote('ul0', 431, 'Playing, sporting, gaming, jesting, or joking.'),
			laneQuote('ul0', 428, 'What flows from the mouth; slaver; drivel.')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'lab-laiba',
			lemma: 'لَعِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bermain; bersenda gurau',
			link: 'Kata kerja dasar sense pertama. Lane mencatat arti bermain, bergurau, dan bersenda gurau, lawan dari جَدَّ (bersungguh-sungguh). Ibnu Fāris menyebut اللَّعِب sebagai kata yang sudah dikenal.',
			senseIndex: 0,
			sources: [L(414), verb('لعب-1'), M1],
			confidence: 'high'
		},
		{
			id: 'lab-laib',
			lemma: 'لَاعِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pemain; yang bermain',
			link: 'Pelaku perbuatan لَعِبَ. Lane mencatatnya sebagai yang bermain, bergurau, atau berkelakar.',
			senseIndex: 0,
			sources: [L(431), verb('لعب-1')],
			confidence: 'high'
		},
		{
			id: 'lab-malab',
			lemma: 'مَلْعَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat bermain',
			link: 'Isim tempat. Ibnu Fāris mendefinisikan المَلْعَب sebagai مَكَان اللَّعِب (tempat bermain), dan Lane mencatat arti tempat bermain atau tempat permainan diadakan.',
			senseIndex: 0,
			kindEvidence: L(434),
			sources: [L(434), M1],
			confidence: 'high'
		},
		{
			id: 'lab-laib-masdar',
			lemma: 'لَعِب',
			kind: 'masdar',
			pattern: 'فَعِل',
			glossId: 'bermain; permainan',
			link: 'Kata benda dari لَعِبَ. Lane mencatat لَعِب sebagai bentuk maṣdar yang asli dan paling umum bagi لَعِبَ, bersama لِعْب dan لَعْب.',
			note: 'Lane mencatat pula لَعِب sebagai sifat: orang yang banyak bermain.',
			senseIndex: 0,
			kindEvidence: L(414),
			sources: [L(414), L(422), verb('لعب-1')],
			confidence: 'high'
		},
		{
			id: 'lab-labah',
			lemma: 'لَعْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'satu kali bermain; satu giliran dalam permainan',
			link: 'Ibnu Fāris menyebut اللعبة dua kali tanpa harakat: “macam dari bermain” dan “sekali dari bermain”. Lane membedakannya: لِعْبَة adalah cara bermain, sedangkan لَعْبَة (dan لُعْبَة) adalah satu giliran dalam permainan; menurut Tsa‘lab (Th) fatḥah lebih baik karena yang dimaksud satu kali.',
			senseIndex: 0,
			sources: [L(424), M1],
			confidence: 'high'
		},
		{
			id: 'lab-libah',
			lemma: 'لِعْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'cara bermain',
			link: 'Lane mencatat لِعْبَة sebagai cara atau gaya bermain, misalnya فُلَانٌ حَسَنُ اللِّعْبَةِ (orang itu bagus caranya bermain).',
			senseIndex: 0,
			sources: [L(426)],
			confidence: 'medium'
		},
		{
			id: 'lab-mulaabah',
			lemma: 'مُلَاعَبَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'bermain bersama; bersenda gurau dengan seseorang',
			link: 'Maṣdar bentuk III dari لَاعَبَ. Lane mencatat مُلَاعَبَة sebagai maṣdar لَاعَبَ, dan data kata kerja Wiktionary mendaftarkannya pula.',
			senseIndex: 0,
			sources: [L(414), verb('لاعب-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'lab-tilabah',
			lemma: 'تِلْعَابَة',
			kind: 'belum-ditentukan',
			pattern: 'تِفْعَالَة',
			glossId: 'orang yang banyak bermain',
			link: 'Ibnu Fāris menyebut التلعابة sebagai orang yang banyak bermain (الكثير اللعب). Lane mencatat تِلْعَابَة (S, K) di antara sejumlah kata dengan arti itu; pada bentuk sejenis, تِلِعَّابَة, Lane mengutip bahwa huruf ة menguatkan makna, seperti pada عَلَّامَة.',
			senseIndex: 0,
			sources: [L(422), M1],
			confidence: 'medium'
		},
		{
			id: 'lab-lubah',
			lemma: 'لُعْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'mainan; sesuatu yang dipakai untuk bermain',
			link: 'Lane mencatat arti sesuatu yang dipakai bermain, seperti catur atau dadu; juga orang yang dijadikan bahan senda gurau. Arti “boneka” disebut Lane dalam tanda kurung siku sebagai arti kini.',
			senseIndex: 0,
			sources: [L(425)],
			confidence: 'medium'
		},
		{
			id: 'lab-laab-mubalaghah',
			lemma: 'لَعَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'orang yang banyak bermain; orang yang pekerjaannya bermain',
			link: 'Pola فَعَّال menyatakan pelaku yang sangat banyak atau menjadikannya pekerjaan. Lane mencatat arti orang yang pekerjaannya bermain, dan menyamakannya dengan yang sangat banyak bermain.',
			senseIndex: 0,
			sources: [L(430), L(422)],
			confidence: 'high'
		},
		{
			id: 'lab-laaba',
			lemma: 'لَاعَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bermain dengan (seseorang); bersenda gurau dengannya',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain: bermain bersama seseorang. Lane mencatat لَاعَبْتُ الرَّجُلَ sebagai “aku bermain dengan orang itu”.',
			senseIndex: 0,
			sources: [L(414), verb('لاعب-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'lab-talaaba',
			lemma: 'تَلَاعَبَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'mempermainkan; bermain-main dengan',
			link: 'Bentuk VI (تَفَاعَلَ). Lane mencatat contoh لَعِبَتِ الرِّيحُ بِالمَنْزِلِ dan تَلَاعَبَت, yaitu angin “mempermainkan” tempat tinggal hingga jejaknya hilang. Wiktionary juga mencatat arti mengakali atau memanipulasi.',
			senseIndex: 0,
			sources: [L(414), verb('تلاعب-VI-1', true)],
			confidence: 'medium'
		},
		{
			id: 'lab-laaba-liur',
			lemma: 'لَعَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengeluarkan air liur (anak kecil)',
			link: 'Kata kerja sense kedua. Ibnu Fāris menyebut لعب الغلام يلعب untuk anak yang air liurnya mengalir; Lane mencatat arti ini di bagian terpisah dengan bentuk لَعَبَ (dan لَعِبَ menurut K).',
			note: 'Menurut Lane bentuk yang paling diakui untuk arti ini adalah لَعَبَ; لَعِبَ juga diriwayatkan (K).',
			senseIndex: 1,
			sources: [L(414), verb('لعب-2'), M2],
			confidence: 'high'
		},
		{
			id: 'lab-luab',
			lemma: 'لُعَاب',
			kind: 'isim-jamid',
			pattern: 'فُعَال',
			glossId: 'air liur; cairan yang mengalir dari mulut',
			link: 'Kata pokok kedua menurut Ibnu Fāris: apa yang mengalir dari mulut anak kecil. Ia menyebut pula لُعَابُ النَّحْلِ (madu) dan لُعَابُ الشَّمْسِ (fatamorgana, atau menurut pendapat lain sesuatu yang tampak seperti jaring laba-laba). Lane mencatat لُعَابُ الشَّمْسِ terutama sebagai benang halus yang tampak di udara saat panas terik dan mengutip al-Azharī yang menolak arti fatamorgana; salinan Lane yang disimpan menulis لُعَابُ النَّخْلِ, madu pohon kurma.',
			senseIndex: 1,
			kindEvidence: L(428),
			sources: [L(428), M2],
			confidence: 'high'
		}
	]
};
