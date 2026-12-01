import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('kbr', 'كبر');
const L = (entry: number) => lane('uk0', entry);

/** ك ب ر: lawan dari kecil; dari situ besar, tua, agung, dan membesarkan diri. */
export const kbr: RootFamily = {
	root: 'كبر',
	slug: 'kbr',
	core: {
		short:
			'Besar, lawan dari kecil; dari situ tua, terpandang, membesarkan, dan menyombongkan diri.',
		id: 'Ibnu Fāris menyebut akar ك ب ر sebagai asal yang sahih yang menunjukkan خلاف الصغر, yaitu lawan dari kecil. Dalam entrinya ia menyebut kata untuk yang besar, bagian terbesar suatu urusan, usia lanjut (الهرم), kebesaran (العظمة), dan menganggap sesuatu besar (استعظمته). Lane memberi arti besar dalam tubuh, usia, dan kedudukan; Wiktionary menggolongkannya “terkait besar, luas, tua, agung”. Dari “besar” ini, menurut sumber-sumber itu, bercabang tua, terpandang, membesarkan sesuatu, dan membesarkan diri hingga menjadi sombong. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ الصِّغَر',
		quotes: [
			maqayis(5, 153, 'كبر', 'الكاف والباء والراء أصل صحيح يدل على خلاف الصغر'),
			laneQuote(
				'uk0',
				99,
				'Great [in body, or corporeal substance, and in estimation or rank or dignity'
			),
			wiktQuote('kbr', 'كبر', 'related to being big, large, old, great')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'kbr-kabura',
			lemma: 'كَبُرَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi besar; bertambah usia; menjadi terpandang',
			link: 'Arti dasarnya sesuai makna inti. Lane mencatat arti menjadi besar dalam tubuh, usia, dan kedudukan, lawan dari صَغُرَ.',
			sources: [L(79), verb('كبر-1'), maqayisRef(5, 153, 'كبر'), w],
			confidence: 'high'
		},
		{
			id: 'kbr-kabbara',
			lemma: 'كَبَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membesarkan; mengagungkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat besar. Lane mencatat arti membesarkan dan menghormati, dan juga arti mengucapkan اللّٰهُ أَكْبَر.',
			awaitsUstadz: true,
			sources: [L(80), verb('كبر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'kbr-kaabara',
			lemma: 'كَابَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bersaing mengungguli; menentang; membantah',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap orang lain. Lane mencatat arti bersaing dengan seseorang untuk menjadi lebih unggul, lalu menentang atau membantahnya.',
			sources: [L(81), w],
			confidence: 'medium'
		},
		{
			id: 'kbr-akbara',
			lemma: 'أَكْبَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menganggap besar',
			link: 'Bentuk IV (أَفْعَلَ) di sini berarti memandang sesuatu demikian: menganggapnya besar. Ibnu Fāris mencatat أكبرت الشيء sebagai استعظمته.',
			sources: [L(82), verb('أكبر-IV-1', true), maqayisRef(5, 154, 'كبر'), w],
			confidence: 'high'
		},
		{
			id: 'kbr-takabbara',
			lemma: 'تَكَبَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'membesarkan diri; bersikap sombong',
			link: 'Bentuk V (تَفَعَّلَ) umumnya menyatakan perbuatan yang kembali kepada pelakunya: membesarkan dirinya. Lane menyamakannya dengan تَعَظَّمَ, bersikap angkuh.',
			sources: [L(83), verb('تكبر-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'kbr-istakbara',
			lemma: 'اِسْتَكْبَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap besar; menyombongkan diri',
			link: 'Bentuk X (اِسْتَفْعَلَ). Lane menyamakannya dengan أَكْبَرَ, menganggap besar, dan juga dengan تَكَبَّرَ, bersikap angkuh.',
			sources: [L(82), L(83), verb('استكبر-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'kbr-kabira',
			lemma: 'كَبِرَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi dewasa atau tua; lanjut usia',
			link: 'Lane mencatat كَبِرَ (يَكْبَرُ) dengan arti menjadi dewasa penuh, tua, atau lanjut usia. Lane membedakannya dari كَبُرَ dan mencatat bahwa keduanya kadang dipakai secara keliru, yang satu menggantikan yang lain.',
			sources: [L(79)],
			confidence: 'medium'
		},
		{
			id: 'kbr-takbir',
			lemma: 'تَكْبِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbuatan membesarkan; pengucapan اللّٰهُ أَكْبَر',
			link: 'Maṣdar dari كَبَّرَ. Lane mencatat arti membuat sesuatu besar, dan juga mengucapkan اللّٰهُ أَكْبَر.',
			awaitsUstadz: true,
			sources: [L(80), verb('كبر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'kbr-takabbur',
			lemma: 'تَكَبُّر',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kesombongan; sikap membesarkan diri',
			link: 'Maṣdar dari تَكَبَّرَ menurut data kata kerja Wiktionary. Lane mencatat كِبْر sebagai kata benda dari التَّكَبُّر.',
			sources: [verb('تكبر-V-1', true), L(87), w],
			confidence: 'medium'
		},
		{
			id: 'kbr-kibar',
			lemma: 'كِبَر',
			kind: 'masdar',
			pattern: 'فِعَل',
			verbForm: 1,
			glossId: 'kebesaran; usia lanjut',
			link: 'Lane mencatatnya sebagai salah satu maṣdar كَبُرَ, bersama كُبْر dan كَبَارَة. Lane juga mencatatnya sebagai maṣdar كَبِرَ, menjadi tua, dan mencantumkannya di antara kata untuk usia tua.',
			kindEvidence: L(90),
			sources: [L(90), L(79), L(92), verb('كبر-1')],
			confidence: 'medium'
		},
		{
			id: 'kbr-kabrah',
			lemma: 'كَبْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'usia tua; usia lanjut',
			link: 'Menurut Ibnu Fāris, الكبر juga berarti الهرم, usia lanjut, dan ia mencatat ungkapan وعلت فلانا كبرة bila seseorang menjadi tua. Lane mencatat كَبْرَة sebagai kata benda dari كَبِرَ.',
			note: 'Pola فَعْلَة bisa menjadi beberapa jenis kata dan sumber tidak menetapkan satu jenis.',
			sources: [L(92), maqayisRef(5, 154, 'كبر'), w],
			confidence: 'high'
		},
		{
			id: 'kbr-kibr',
			lemma: 'كِبْر',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'kebesaran; keangkuhan; bagian terbesar dari sesuatu',
			link: 'Ibnu Fāris menyebut الكبر sebagai bagian terbesar dari suatu urusan dan sebagai العظمة. Lane mencatat arti kebesaran, keangkuhan, dan bagian terbesar, dan menyebutnya kata benda dari التَّكَبُّر.',
			note: 'Pola فِعْل bisa menjadi beberapa jenis kata dan sumber tidak menetapkan satu jenis.',
			sources: [L(87), maqayisRef(5, 153, 'كبر'), maqayisRef(5, 154, 'كبر'), w],
			confidence: 'high'
		},
		{
			id: 'kbr-kibriya',
			lemma: 'كِبْرِيَاء',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلِيَاء',
			glossId: 'keagungan; keangkuhan',
			link: 'Lane menyamakannya dengan كِبْر, dan Ibnu Fāris menyebut الكبر العظمة وكذلك الكبرياء. Wiktionary mencatat arti “keagungan, keangkuhan”.',
			note: 'Pola فِعْلِيَاء tidak dikenal pengklasifikasi, jadi jenisnya belum ditentukan.',
			awaitsUstadz: true,
			sources: [L(87), L(96), maqayisRef(5, 154, 'كبر'), w],
			confidence: 'medium'
		},
		{
			id: 'kbr-kabir',
			lemma: 'كَبِير',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'besar (tubuh, usia, atau kedudukan); tua',
			link: 'Sifat yang melekat: besar. Ibnu Fāris menyebutnya sebagai kata untuk yang besar (هو كبير). Lane mencatat arti besar dalam tubuh dan kedudukan, lawan صَغِير, dan arti tua atau dewasa.',
			kindEvidence: verb('كبر-1'),
			note: 'Data kata kerja Wiktionary mendaftarkannya pada tempat isim fā‘il dari كَبُرَ. Pola فَعِيل punya beberapa kemungkinan jenis, dan jenis ini dipilih dari data kata kerja itu.',
			awaitsUstadz: true,
			sources: [L(99), verb('كبر-1'), maqayisRef(5, 153, 'كبر'), w],
			confidence: 'medium'
		},
		{
			id: 'kbr-kabirah',
			lemma: 'كَبِيرَة',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيلَة',
			glossId: 'besar (bentuk perempuan); dosa besar',
			link: 'Bentuk perempuan dari كَبِير. Lane mencatat pemakaiannya sebagai kata sifat yang berfungsi seperti kata benda, untuk dosa besar yang dilarang oleh syariat.',
			kindEvidence: L(100),
			note: 'Arti “dosa besar” dijelaskan hanya secara bahasa; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(100), w],
			confidence: 'medium'
		},
		{
			id: 'kbr-akbar',
			lemma: 'أَكْبَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih besar; terbesar; lebih tua; tertua',
			link: 'Bentuk perbandingan dari “besar”. Lane mencatat arti lebih besar dan terbesar, serta lebih tua dan tertua; bentuk perempuannya كُبْرَى.',
			kindEvidence: L(104),
			awaitsUstadz: true,
			sources: [L(104), w],
			confidence: 'high'
		},
		{
			id: 'kbr-mutakabbir',
			lemma: 'مُتَكَبِّر',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang membesarkan diri; yang sombong',
			link: 'Pelaku تَكَبَّرَ. Lane menerangkan pemakaiannya untuk manusia dan untuk Allah, dengan penjelasan yang berbeda; penjelasan itu menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			sources: [L(83), L(110), verb('تكبر-V-1', true), w],
			confidence: 'medium'
		}
	]
};
