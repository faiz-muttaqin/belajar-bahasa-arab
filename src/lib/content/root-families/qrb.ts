import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qrb', 'قرب');
const L = (entry: number) => lane('uq0', entry);

/**
 * ق ر ب: dekat. Akar sehat. Ibnu Fāris menyebut satu asal (lawan jauh), lalu menyebut “qiyās lain”
 * (menghimpun dan memuat) yang dikaitkan sebagian orang dengan القربة dan قراب السيف.
 */
export const qrb: RootFamily = {
	root: 'قرب',
	slug: 'qrb',
	core: {
		short: 'Dekat, lawan jauh; dari situ kerabat, mendekati, dan mendekatkan diri.',
		id: 'Ibnu Fāris menyebut akar ق ر ب sebagai asal yang sahih yang menunjukkan خلاف البعد, lawan dari jauh. Lane memberi arti dasar قَرُبَ sebagai menjadi dekat, lawan بَعُدَ. Wiktionary menyebutnya terkait “kedekatan”. Dari makna dekat bercabang kedekatan (قُرْب), hubungan kekerabatan (قَرَابَة), yang dekat (قَرِيب), mendekatkan (قَرَّبَ), mendekati (قَارَبَ), dan mendekat (اِقْتَرَبَ). Ibnu Fāris juga mengutip pendapat orang lain bahwa قِرْبَة (kantong kulit) dan قِرَاب السَّيْف (sarung pedang) berasal dari “qiyās lain”, yaitu menghimpun dan memuat sesuatu; ia tidak menyambungkannya dengan makna dekat, sehingga cabang itu diberi nomor sense sendiri. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ البُعْدِ',
		senses: [
			'dekat, kerabat, mendekat',
			'menghimpun dan memuat (menurut pendapat yang dikutip Ibnu Fāris)'
		],
		quotes: [
			maqayis(5, 80, 'قرب', 'القاف والراء والباء أصل صحيح يدل على خلاف البعد.'),
			laneQuote('uq0', 406, 'It, and he, was, or became, near'),
			wiktQuote('qrb', 'قرب', 'related to nearness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qrb-qaruba',
			lemma: 'قَرُبَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'dekat; menjadi dekat; mendekat',
			link: 'Kata kerja dasar akar ini: berada dekat atau menjadi dekat, lawan بَعُدَ menurut Lane. Ibnu Fāris menjelaskan bahwa akar ini menunjukkan lawan dari jauh.',
			senseIndex: 0,
			sources: [L(406), verb('قرب-1'), maqayisRef(5, 80, 'قرب'), w],
			confidence: 'high'
		},
		{
			id: 'qrb-aqraba',
			lemma: 'أَقْرَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'hampir melahirkan; mengisi (wadah) hampir penuh',
			link: 'Bentuk IV (أَفْعَلَ) di sini menyatakan mendekati suatu keadaan. Lane mencatat أَقْرَبَتْ untuk perempuan, kuda betina, atau kambing betina yang dekat dengan waktu melahirkan, dan أَقْرَبَ untuk mengisi wadah hampir penuh; data kata kerja Wiktionary memuat kedua arti itu. Ibnu Fāris menulis أقربت الشاة, دنا نتاجها, yaitu waktu beranaknya sudah dekat.',
			senseIndex: 0,
			sources: [L(409), verb('أقرب-IV-1', true), maqayisRef(5, 81, 'قرب'), w],
			confidence: 'medium'
		},
		{
			id: 'qrb-qurb',
			lemma: 'قُرْب',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'kedekatan; keadaan dekat',
			link: 'Kata benda dari قَرُبَ. Lane mencatat قُرْب sebagai maṣdar, lawan بُعْد, dan terutama sebagai kedekatan dalam hal tempat.',
			kindEvidence: L(406),
			senseIndex: 0,
			sources: [L(414), L(406), verb('قرب-1'), w],
			confidence: 'high'
		},
		{
			id: 'qrb-qurba-prep',
			lemma: 'قُرْبَ',
			kind: 'belum-ditentukan',
			glossId: 'dekat; di dekat',
			link: 'Wiktionary mencatat قُرْبَ sebagai kata depan. Lane, dari Sībawaih, mencatat bahwa قُرْب lebih dapat dipakai sebagai keterangan tempat daripada بُعْد, misalnya إِنَّ قُرْبَكَ زَيْدًا, “Zaid ada di dekatmu”.',
			note: 'Ini kata قُرْب yang dibaca naṣb (berakhiran fathah) karena dipakai sebagai keterangan tempat. Fathah akhir adalah tanda i‘rab, bukan bagian pola, sehingga pola tidak ditulis; jenisnya tidak ada dalam taksonomi sehingga dibiarkan belum ditentukan.',
			senseIndex: 0,
			sources: [L(414), w],
			confidence: 'medium'
		},
		{
			id: 'qrb-qarabah',
			lemma: 'قَرَابَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'hubungan kekerabatan; kekerabatan',
			link: 'Kerabat adalah orang yang dekat. Ibnu Fāris menyebut فُلَان ذُو قَرَابَتِي: orang yang dekat denganmu dari segi rahim. Lane mencatat قَرَابَة sebagai kata yang pada asalnya maṣdar قَرُبَ, dengan arti hubungan kekerabatan.',
			kindEvidence: L(428),
			senseIndex: 0,
			sources: [L(428), L(406), maqayisRef(5, 80, 'قرب'), verb('قرب-2'), w],
			confidence: 'high'
		},
		{
			id: 'qrb-qarib',
			lemma: 'قَرِيب',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'dekat; yang dekat; kerabat',
			link: 'Sifat dari makna dekat. Lane mencatat قَرِيب sebagai dekat dalam hal tempat, dan juga dalam hal waktu, dan menyebut bahwa ia dapat dipakai untuk tunggal, jamak, laki-laki, dan perempuan. Lane juga mencatat arti kerabat (jamak أَقْرِبَاء; أَقَارِب dipakai searti, meski menurut Lane pada asalnya jamak أَقْرَب), dan dalam arti itu kata ini menerima bentuk perempuan قَرِيبَة; Ibnu Fāris menulis فلان قريبي.',
			kindEvidence: L(427),
			note: 'Data kata kerja Wiktionary mencatat قَرِيب sebagai isim fā‘il dari قَرُبَ; di sini jenisnya dibaca sebagai sifat karena Lane membahasnya sebagai sifat (epithet) yang tidak menerima ة, seperti sifat berpola فَعُول.',
			senseIndex: 0,
			sources: [L(427), verb('قرب-1'), maqayisRef(5, 80, 'قرب'), w],
			confidence: 'medium'
		},
		{
			id: 'qrb-aqrab',
			lemma: 'أَقْرَب',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih dekat; paling dekat',
			link: 'Bentuk perbandingan dari قَرِيب. Lane mencatat “nearer, and nearest”, dalam hal tempat dan waktu.',
			kindEvidence: L(437),
			senseIndex: 0,
			sources: [L(437), w],
			confidence: 'high'
		},
		{
			id: 'qrb-qarraba',
			lemma: 'قَرَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendekatkan; membawa dekat',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat sesuatu dekat. Lane mencatat arti “ia membuat dia atau benda itu menjadi dekat, mendekatkannya”.',
			senseIndex: 0,
			sources: [L(407), verb('قرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrb-taqrib',
			lemma: 'تَقْرِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pendekatan; mendekatkan',
			link: 'Maṣdar dari قَرَّبَ. Lane menyebut تَقْرِيب sebagai maṣdar bentuk II, dan juga sebagai istilah untuk menyatakan kedekatan.',
			senseIndex: 0,
			sources: [L(407), verb('قرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrb-qaraba',
			lemma: 'قَارَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'mendekati; hampir (mencapai sesuatu)',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap pihak lain: berada dekat dengan sesuatu. Lane mencatat قَارَبْتُهُ, “aku dekat dengannya”, lawan بَاعَدْتُهُ, dan قَارَبَ أَنْ يَمْتَلِئَ, “hampir penuh”.',
			senseIndex: 0,
			sources: [L(408), verb('قارب-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrb-taqarraba',
			lemma: 'تَقَرَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mendekatkan diri; berusaha mendekat',
			link: 'Bentuk V (تَفَعَّلَ) sering bermakna melakukan sesuatu pada diri sendiri atau berusaha: mendekatkan diri. Lane mencatat تَقَرَّبَ sebagai mendekatkan diri dengan kasih sayang dan persahabatan, atau berusaha mendapat kedekatan dengan seseorang.',
			senseIndex: 0,
			sources: [L(410), w],
			confidence: 'high'
		},
		{
			id: 'qrb-taqaraba',
			lemma: 'تَقَارَبَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling mendekat; menjadi berdekatan',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تَقَارَبُوا: mereka menjadi dekat satu sama lain.',
			senseIndex: 0,
			sources: [L(411), verb('تقارب-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrb-iqtaraba',
			lemma: 'اِقْتَرَبَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mendekat; semakin dekat (kepada)',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini bermakna sama dengan bentuk dasar: menjadi dekat. Lane mencatat bahwa اِقْتَرَبُوا dan تَقَارَبُوا tampaknya berarti sama.',
			senseIndex: 0,
			sources: [L(411), L(412), verb('اقترب-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrb-iqtirab',
			lemma: 'اِقْتِرَاب',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pendekatan; proses mendekat',
			link: 'Maṣdar dari اِقْتَرَبَ, tercatat dalam data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [verb('اقترب-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qrb-qurban',
			lemma: 'قُرْبَان',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَان',
			glossId: 'persembahan yang didekatkan kepada Allah; teman dekat raja',
			link: 'Lane mencatat قُرْبَان sebagai sesuatu yang dipakai untuk mendekatkan diri kepada Allah, dan sebagai teman dekat seorang raja. Ibnu Fāris menyebut kedua arti itu: sesuatu yang didekatkan kepada Allah, dan قُرْبَان الْمَلِك, para menteri dan teman duduknya. Penjelasan keagamaan kata ini hanya dari sisi bahasa.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(423), maqayisRef(5, 81, 'قرب'), w],
			confidence: 'medium'
		},
		{
			id: 'qrb-qirbah',
			lemma: 'قِرْبَة',
			kind: 'isim-jamid',
			pattern: 'فِعْلَة',
			glossId: 'kantong kulit untuk air',
			link: 'Nama benda: wadah kulit untuk air. Ibnu Fāris menyebut bahwa sebagian orang mengaitkan namanya dengan “qiyās lain”, yaitu menghimpun dan memuat sesuatu, bukan dengan makna dekat.',
			kindEvidence: L(418),
			senseIndex: 1,
			sources: [L(418), maqayisRef(5, 81, 'قرب')],
			confidence: 'medium'
		},
		{
			id: 'qrb-qirab',
			lemma: 'قِرَاب',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'sarung pedang',
			link: 'Ibnu Fāris menyebut قِرَاب السَّيْف, sarung pedang, sebagai kata yang dikaitkan sebagian orang dengan “qiyās lain”, yaitu menghimpun dan memuat sesuatu. Lane mencatat arti sarung (غِمْد atau جَفْن) pedang atau pisau, dengan jamak قُرُبٌ dan أَقْرِبَةٌ. Lane juga mencatat arti lain untuk قِرَاب, yaitu maṣdar dari قَارَبَ dalam arti dekat.',
			kindEvidence: L(426),
			note: 'Pola فِعَال itu ambigu; jenis dipilih berdasarkan Lane, yang menyebut arti sarung pedang sebagai kata benda tersendiri.',
			senseIndex: 1,
			sources: [L(426), maqayisRef(5, 81, 'قرب')],
			confidence: 'medium'
		}
	]
};
