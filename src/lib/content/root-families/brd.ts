import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('brd', 'برد');
const L = (entry: number) => lane('ub0', entry);

/** ب ر د: Ibnu Fāris memisahkan empat asal, jadi akar ini tidak punya satu inti tunggal. */
export const brd: RootFamily = {
	root: 'برد',
	slug: 'brd',
	core: {
		short: 'Dingin, lawan panas. Akar ini punya empat asal yang terpisah menurut Ibnu Fāris.',
		id: 'Ibnu Fāris tidak menyebut satu inti saja untuk akar ب ر د. Ia menyebut empat asal: pertama خلاف الحر (lawan panas, yaitu dingin), kedua السكون والثبوت (tenang dan tetap, termasuk tidur), ketiga الملبوس (yang dipakai, yaitu البُرْد sebagai pakaian), dan keempat الاضطراب والحركة (bergerak bolak-balik dan tidak diam, yang ia contohkan dengan بَرِيد العَسَاكِر karena utusan itu pergi dan datang). Wiktionary membagi halaman akar ini menjadi dua kelompok: “terkait dingin” dan “terkait mengikir”. Dalam daftar ini, asal pertama adalah yang paling banyak memberi kata turunan. Karena itu cabang di bawah diberi nomor asal, dan kata dari asal lain tidak dibaca sebagai turunan “dingin” menurut pembagian Ibnu Fāris. Kata yang hanya dicatat Lane atau Wiktionary dan tidak disebut Ibnu Fāris, seperti arti “mengikir”, tidak diberi nomor asal, kecuali بُرْدَة yang mengikuti بُرْد. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ الْحَرِّ',
		senses: [
			'dingin, lawan panas',
			'tenang, tetap, dan tidur',
			'pakaian (burdah)',
			'bergerak bolak-balik (utusan)'
		],
		quotes: [
			maqayis(
				1,
				241,
				'برد',
				'الباء والراء والدال أصول أربعة: أحدها خلاف الحر، والآخر السكون والثبوت، والثالث الملبوس، والرابع الاضطراب والحركة.'
			),
			maqayis(1, 241, 'برد', 'فأما الأول فالبرد خلاف الحر'),
			laneQuote('ub0', 613, 'Cold; coldness; chill; chilness; cool, as a subst.; coolness'),
			wiktQuote('brd', 'برد', 'related to coldness'),
			wiktQuote('brd', 'برد', 'related to paring off')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'brd-barada',
			lemma: 'بَرَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjadi dingin; mendingin',
			link: 'Arti dasarnya menjadi dingin, asal pertama menurut Ibnu Fāris yang berlawanan dengan panas: بَرَدَ فَهُوَ بَارِد. Lane mencatat bahwa kata kerja ini juga dipakai secara transitif, misalnya mendinginkan hati dengan seteguk minuman.',
			senseIndex: 0,
			sources: [L(607), verb('برد-1'), maqayisRef(1, 241, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-barada-thabata',
			lemma: 'بَرَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjadi tetap; (hak atau utang) menjadi tertanggung atas seseorang',
			link: 'Ibnu Fāris menyebut asal kedua, tenang dan tetap: بَرَدَ الشَّيْءُ berarti sesuatu itu tetap, dan بَرَدَ لِي عَلَى فُلَانٍ مِنَ المَالِ كَذَا berarti sejumlah harta menjadi tertanggung atas orang itu. Lane mencatat arti kiasan yang sama. Ibnu Fāris juga menyebut بَرَدَ الرَّجُلُ (orang itu mati), dan menyatakan arti itu mungkin berasal dari asal kedua atau dari asal pertama.',
			senseIndex: 1,
			sources: [L(607), maqayisRef(1, 243, 'برد'), w],
			confidence: 'medium'
		},
		{
			id: 'brd-barada-file',
			lemma: 'بَرَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengikir (besi dan sejenisnya)',
			link: 'Lane mencatat arti “mengikir besi dan sejenisnya dengan kikir (مِبْرَد)”. Wiktionary menaruh arti ini dalam kelompok tersendiri, terpisah dari “dingin”. Ibnu Fāris tidak menyebut kata kerja ini, tetapi menyebut kemungkinan bahwa المِبْرَد termasuk asal keempat.',
			sources: [L(607), verb('برد-3'), w],
			confidence: 'medium'
		},
		{
			id: 'brd-barrada',
			lemma: 'بَرَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendinginkan; menenangkan; (kiasan) menetapkannya sebagai kewajiban atas seseorang',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya dingin. Lane mencatat arti mendinginkan, dan mencatat arti kiasan “menjadikannya wajib atas seseorang” dan “melemahkannya”. Wiktionary mencatat arti “menenangkan” dan “menetapkan”.',
			senseIndex: 0,
			sources: [L(608), L(607), verb('برد-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'brd-tabrid',
			lemma: 'تَبْرِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pendinginan; penenangan',
			link: 'Maṣdar dari بَرَّدَ. Lane menyebut تَبْرِيد sebagai maṣdar بَرَّدَهُ; data kata kerja Wiktionary memberi arti “mendinginkan, menenangkan”.',
			senseIndex: 0,
			sources: [L(607), L(608), verb('برد-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'brd-abrada',
			lemma: 'أَبْرَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memasuki waktu yang dingin (akhir hari, sesudah panas reda)',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan memasuki keadaan atau waktu: memasuki waktu yang sejuk. Lane mencatat arti “memasuki bagian akhir hari” dan “memasuki musim sejuk”. Ibnu Fāris mencatat جَاءُوا مُبْرِدِينَ, mereka datang ketika panas sudah reda.',
			senseIndex: 0,
			sources: [L(609), maqayisRef(1, 242, 'برد')],
			confidence: 'medium'
		},
		{
			id: 'brd-ibtarada',
			lemma: 'اِبْتَرَدَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mandi atau membasuh diri dengan air dingin; minum air untuk menyejukkan diri',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan untuk diri sendiri: mendinginkan dirinya. Lane mencatat arti “membasuh diri dengan air dingin” dan “minum air untuk menyejukkan hati”.',
			senseIndex: 0,
			sources: [L(611), w],
			confidence: 'high'
		},
		{
			id: 'brd-bard',
			lemma: 'بَرْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'dingin; kedinginan (lawan panas)',
			link: 'Maṣdar dari بَرَدَ. Ibnu Fāris menyebut: الْبَرْدُ خِلَافُ الْحَرِّ. Lane mencatat arti kiasan “kenyamanan; kesenangan”.',
			kindEvidence: L(607),
			senseIndex: 0,
			sources: [L(613), L(607), verb('برد-1'), maqayisRef(1, 241, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-bard-nawm',
			lemma: 'بَرْد',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'tidur',
			link: 'Ibnu Fāris menyebut asal kedua dengan البَرْدُ النَّوْمُ, yaitu tidur. Lane mencatat arti ini sebagai pemakaian kiasan, dan juga arti “air liur”. Sumber yang dikutip tidak menetapkan jenis katanya untuk arti ini. Ibnu Fāris berdalil dengan sebuah ayat; penjelasan ayatnya menunggu ustadz.',
			awaitsUstadz: true,
			senseIndex: 1,
			sources: [L(613), maqayisRef(1, 243, 'برد')],
			confidence: 'medium'
		},
		{
			id: 'brd-burudah',
			lemma: 'بُرُودَة',
			kind: 'masdar',
			pattern: 'فُعُولَة',
			glossId: 'kedinginan; sifat dingin',
			link: 'Maṣdar dari بَرُدَ, kata kerja keadaan yang dicatat Lane dan Wiktionary untuk “menjadi dingin”. Lane menjadikannya lawan dari حَرَارَة (panas).',
			kindEvidence: L(607),
			senseIndex: 0,
			sources: [L(613), L(607), verb('برد-2'), w],
			confidence: 'high'
		},
		{
			id: 'brd-barid',
			lemma: 'بَارِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'dingin; sejuk; (kiasan) menyenangkan',
			link: 'Pelaku بَرَدَ: yang dingin. Ibnu Fāris menyebut بَرَدَ فَهُوَ بَارِد. Lane mencatat arti kiasan “sesuatu yang disukai”, misalnya عَيْش بَارِد, hidup yang mudah dan menyenangkan.',
			senseIndex: 0,
			sources: [L(630), verb('برد-1'), maqayisRef(1, 241, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-barud',
			lemma: 'بَرُود',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat dingin; sesuatu yang mendinginkan, seperti celak penyejuk mata',
			link: 'Lane mencatat bahwa بَرُود dan بُرَاد adalah bentuk penguat yang berarti sangat dingin. Lane juga mencatatnya sebagai “celak yang menyejukkan mata” dan “minuman yang menghilangkan panas dahaga”. Ibnu Fāris menyebut بَرَدَتْ عَيْنُهُ بِالبَرُودِ.',
			kindEvidence: L(630),
			senseIndex: 0,
			sources: [L(625), L(630), maqayisRef(1, 242, 'برد'), w],
			confidence: 'medium'
		},
		{
			id: 'brd-abrad',
			lemma: 'أَبْرَد',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih dingin; paling dingin',
			link: 'Bentuk perbandingan dari “dingin”. Lane mencatat bentuk dualnya الأَبْرَدَانِ sebagai pagi dan petang, yang dinamai demikian karena dinginnya. Ibnu Fāris menyebut الأَبْرَدَانِ sebagai طرفا النهار, kedua ujung siang.',
			kindEvidence: L(632),
			senseIndex: 0,
			sources: [L(632), maqayisRef(1, 242, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-barad',
			lemma: 'بَرَد',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'hujan es; butiran es dari awan',
			link: 'Lane mencatatnya sebagai “hujan es, butiran yang turun dari awan”. Ibnu Fāris menyebut سَحَاب بَرِد, awan yang mengandung butiran es, dalam asal pertama. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(615), maqayisRef(1, 242, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-burd',
			lemma: 'بُرْد',
			kind: 'belum-ditentukan',
			pattern: 'فُعْل',
			glossId: 'sejenis pakaian atau mantel bergaris; (بُرْدَا) kedua sayap belalang',
			link: 'Ibnu Fāris menaruhnya pada asal ketiga, yaitu yang dipakai: الْبُرْدُ مَعْرُوف. Ia juga menyebut بُرْدَا الجَرَادَةِ, kedua sayap belalang. Lane mencatat bahwa بُرْد adalah sejenis pakaian bergaris. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 2,
			sources: [L(614), maqayisRef(1, 243, 'برد'), w],
			confidence: 'high'
		},
		{
			id: 'brd-burdah',
			lemma: 'بُرْدَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'satu helai بُرْد; mantel hitam persegi empat yang agak kecil; pakaian bergaris',
			link: 'Ibnu Fāris tidak menyebut بُرْدَة sendiri; cabang ini ditaruh pada asal ketiga (yang dipakai) mengikuti بُرْد, karena Lane mencatat بُرْدَة sebagai satu helai dari بُرْد. Lane mencatat بُرْدَة sebagai satu helai dari بُرْد, menurut al-Layth sejenis كِسَاء hitam persegi empat yang agak kecil, dipakai orang badui, atau menurut pendapat lain pakaian bergaris. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 2,
			sources: [L(614), L(618)],
			confidence: 'medium'
		},
		{
			id: 'brd-barid-post',
			lemma: 'بَرِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'utusan pos; hewan yang disiapkan untuk membawa utusan; jarak antara dua pos',
			link: 'Ibnu Fāris menaruhnya pada asal keempat, bergerak bolak-balik dan tidak diam: بَرِيد العَسَاكِر karena ia datang dan pergi. Lane mencatat beberapa penjelasan nama itu, dan satu pendapat bahwa kata ini berasal dari bahasa Persia yang diarabkan. Wiktionary menaruhnya di antara kata serapan. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 3,
			sources: [L(626), maqayisRef(1, 243, 'برد'), w],
			confidence: 'medium'
		},
		{
			id: 'brd-mibrad',
			lemma: 'مِبْرَد',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'kikir (alat untuk mengikir)',
			link: 'Isim alat dari “mengikir”. Ibnu Fāris menyebut kemungkinan bahwa المِبْرَد termasuk asal keempat, karena tangan bergerak bolak-balik saat memakainya. Wiktionary menaruhnya dalam kelompok “terkait mengikir”. Lane mencatat arti kiasan “melukai dengan lisan”.',
			sources: [L(636), maqayisRef(1, 243, 'برد'), w],
			confidence: 'medium'
		}
	]
};
