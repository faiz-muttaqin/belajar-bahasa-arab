import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M = maqayisRef(2, 432, 'ركب');
const W = wikt('rkb', 'ركب');

/**
 * ر ك ب: naik di atas sesuatu, yaitu menaiki kendaraan; dari situ lutut (yang menonjol di atas),
 * perahu dan tunggangan, serta (bentuk II) menumpukkan dan menyusun. Akar sehat: wazan dibaca dari lema.
 * Sumber: halaman Appendix Wiktionary, artikel Lane (ur0), Maqāyīs, dan data kata kerja Wiktionary.
 */
export const rkb: RootFamily = {
	root: 'ركب',
	slug: 'rkb',
	core: {
		short: 'Naik di atas sesuatu: menaiki tunggangan atau kendaraan, dan dari situ menumpuk dan menyusun.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal yang teratur (أصل واحد مطرد منقاس) dengan makna علو شيء شيئا, yaitu sesuatu berada di atas sesuatu yang lain. Ia mencontohkan ركب ركوبا, “ia menaiki”, ركاب (hewan tunggangan), ركب (rombongan penunggang), ركبة الإنسان (lutut manusia, yang ia sebut tinggi di atas bagian di bawahnya), dan رواكب الشحم (lapisan lemak yang bertumpuk di punuk). Lane mencatat رَكِبَهُ sebagai “sama dengan عَلَاهُ”, yaitu berada di atas atau menaikinya, dan بَعْضُهُ بَعْضًا untuk sesuatu yang bertumpuk. Halaman Appendix Wiktionary merangkum akar ini sebagai kata yang berkaitan dengan menaiki, melakukan (perbuatan), dan memukul dengan lutut. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'عُلُوُّ شَيْءٍ شَيْئًا',
		quotes: [
			maqayis(2, 432, 'ركب', 'الراء والكاف والباء أصل واحد مطرد منقاس، وهو علو شيء شيئا'),
			laneQuote('ur0', 2353, 'I. q. عَلَاهُ'),
			wiktQuote('rkb', 'ركب', 'forms words related to riding, perpetrate, commiting, striking with/on the knee')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rkb-rakiba',
			lemma: 'رَكِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menaiki; mengendarai; naik (ke kapal atau kendaraan)',
			link: 'Kata kerja dasar akar ini. Lane mencatat رَكِبَهُ sebagai “sama dengan عَلَاهُ”, dengan contoh رَكِبْتُ الدَّابَّةَ, “aku menaiki hewan tunggangan”, dan رَكِبْتُ السَّفِينَةَ dalam kurung siku, “aku naik ke kapal”. Ibnu Fāris menulis ركب ركوبا. Data kata kerja Wiktionary memberi arti “menaiki; naik ke atas kapal; terlibat dalam suatu urusan”.',
			sources: [L(2353), verb('ركب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'rkb-rakaba-lutut',
			lemma: 'رَكَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memukul lutut seseorang; memukul dengan lutut',
			link: 'Ibnu Fāris menulis ركبت الرجل أركبه, “bila aku memukul lututnya atau memukulnya dengan lututku”, dan menaruhnya dalam entri yang sama dengan lutut (ركبة). Data kata kerja Wiktionary mencatat رَكَبَ (مضارع يَرْكُبُ) dengan arti memukul lutut seseorang atau memukul dengan lutut.',
			sources: [verb('ركب-2'), M],
			confidence: 'high'
		},
		{
			id: 'rkb-rukub',
			lemma: 'رُكُوب',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'menaiki; perbuatan naik (ke atas tunggangan atau kendaraan)',
			link: 'Maṣdar رَكِبَ. Lane menulis inf. n. رُكُوبٌ untuk رَكِبَهُ, dan Ibnu Fāris menulis ركب ركوبا يركب. Halaman Appendix Wiktionary mencatatnya sebagai maṣdar bentuk I.',
			kindEvidence: L(2353),
			sources: [L(2353), verb('ركب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'rkb-rakib',
			lemma: 'رَاكِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penunggang; yang menaiki; penumpang',
			link: 'Pelaku رَكِبَ. Lane mencatat رَاكِبٌ sebagai “yang menaiki, atau penunggang”, dan memuat kutipan bahwa menurut sebagian ahli bahasa kata ini khusus untuk penunggang unta; bila diidafatkan ia dapat berarti penunggang unta, keledai, kuda, atau bagal. Ibnu Fāris menyebut الركب sebagai القوم الركبان, “kaum penunggang”.',
			sources: [L(2378), verb('ركب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'rkb-markub',
			lemma: 'مَرْكُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dinaiki; tunggangan',
			link: 'Pasif رَكِبَ. Data kata kerja Wiktionary mencatat مَرْكُوب sebagai isim maf‘ūl رَكِبَ, dan halaman Appendix menuliskannya sebagai isim maf‘ūl bentuk I. Lane memakai kata ini untuk hewan yang ditunggangi, “ridden”, dalam penjelasan رَكُوبٌ.',
			sources: [verb('ركب-1'), W, L(2370)],
			confidence: 'medium'
		},
		{
			id: 'rkb-markab',
			lemma: 'مَرْكَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat menaiki; kendaraan; hewan tunggangan; kapal atau perahu',
			link: 'Lane mencatat مَرْكَبٌ sebagai maṣdar رَكِبَ dan juga isim tempat, “tempat menaiki”, lalu “segala sesuatu yang dinaiki dan membawa penumpangnya”: hewan tunggangan, kapal atau perahu, pelana, dan kendaraan yang dipikul unta. Jamaknya مَرَاكِب. Ibnu Fāris memakai kata yang sama dalam arti lain, yaitu “asal dan tempat tumbuh”: هو كريم المركب, “asalnya mulia”.',
			note: 'Arti “asal” (kiasan) ada pada Ibnu Fāris dan Lane (مُرَكَّب); arti “kapal” adalah arti Lane. Jenis dipilih dari pernyataan Lane bahwa kata ini juga isim tempat.',
			kindEvidence: L(2383),
			sources: [L(2383), W, M],
			confidence: 'high'
		},
		{
			id: 'rkb-rikab',
			lemma: 'رِكَاب',
			kind: 'belum-ditentukan',
			pattern: 'فِعَال',
			glossId: 'unta atau hewan tunggangan untuk bepergian',
			link: 'Ibnu Fāris menulis والركاب: المطي, “ركاب ialah hewan tunggangan”, dengan satuan راحلة, dan زيت ركابي, “minyak zaitun yang dibawa dari Syam di atas ركاب”. Lane mencatat رِكَابٌ sebagai unta yang dipakai orang bepergian, yang tidak punya bentuk tunggal tersendiri.',
			note: 'Pola فِعَال ambigu (maṣdar, jamak, kata benda); sumber tidak menetapkan jenisnya.',
			sources: [L(2369), M],
			confidence: 'high'
		},
		{
			id: 'rkb-rakb',
			lemma: 'رَكْب',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'rombongan penunggang (unta) dalam perjalanan',
			link: 'Ibnu Fāris menulis والركب: القوم الركبان, “rombongan para penunggang”. Lane menjelaskan رَكْب dengan merujuk رَاكِب, dan menyebut رَكَبَة dan أُرْكُوب sebagai kelompok penunggang unta yang lebih kecil atau lebih besar daripada رَكْب.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [M, L(2378), L(2365)],
			confidence: 'medium'
		},
		{
			id: 'rkb-rukbah',
			lemma: 'رُكْبَة',
			kind: 'isim-jamid',
			glossId: 'lutut',
			link: 'Lutut dikaitkan dengan makna inti karena letaknya tinggi di atas bagian di bawahnya: Ibnu Fāris menulis ومن الباب ركبة الإنسان وهي عالية على ما هي فوقه. Lane mencatat رُكْبَةٌ sebagai kata dengan arti yang sudah dikenal, yaitu sendi antara paha bawah dan betis.',
			kindEvidence: L(2363),
			sources: [L(2363), M],
			confidence: 'high'
		},
		{
			id: 'rkb-rakkab',
			lemma: 'رَكَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang banyak menunggang; penunggang ulung',
			link: 'Lane mencatat رَكَّابٌ untuk seseorang yang banyak menunggang, “penunggang ulung”, dan secara kiasan رَكَّابٌ لِلْأُمُورِ, orang yang menguasai urusan. Pola فَعَّال pada umumnya menyatakan yang banyak atau terbiasa melakukan perbuatan itu (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan.',
			kindEvidence: L(2375),
			sources: [L(2375)],
			confidence: 'medium'
		},
		{
			id: 'rkb-rakkaba',
			lemma: 'رَكَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyusun; merakit; memasang; menaikkan seseorang ke atas tunggangan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat رَكَّبَهُ sebagai menaruh satu bagian di atas bagian lain, dan juga meminjamkan kuda untuk berperang dengan bagi hasil. Data kata kerja Wiktionary memberi arti merakit atau menyusun, dan menaikkan seseorang ke atas tunggangan. Artinya sejalan dengan arah itu.',
			sources: [L(2354), verb('ركب-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'rkb-tarkib',
			lemma: 'تَرْكِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penyusunan; perakitan; susunan',
			link: 'Maṣdar رَكَّبَ. Lane menulis inf. n. تَرْكِيبٌ untuk رَكَّبَهُ, dan menjelaskannya dalam kurung siku sebagai menaruh satu bagian di atas bagian lain, menyusun. Data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			sources: [L(2354), verb('ركب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'rkb-murakkab',
			lemma: 'مُرَكَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang disusun; yang tersusun; senyawa',
			link: 'Pasif رَكَّبَ. Lane mencatat مُرَكَّبٌ dalam kurung siku sebagai “yang ditaruh satu bagian di atas bagian lain, dipasang pada sesuatu, tersusun”, dengan contoh permata pada cincin, dan sebagai kiasan “asal”. Dalam penggunaan lain Lane juga mencatat orang yang dipinjami kuda untuk berperang.',
			note: 'Arti “senyawa” dan arti modern tidak ada di sumber ini dan tidak dipakai di sini.',
			kindEvidence: verb('ركب-II-1', true),
			sources: [L(2385), verb('ركب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'rkb-arkaba',
			lemma: 'أَرْكَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menyediakan tunggangan bagi seseorang; (anak kuda) sudah layak ditunggangi',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat atau memberi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat اركبهُ sebagai memberi atau menetapkan hewan untuk ditunggangi, dan اركب untuk anak kuda yang sudah waktunya ditunggangi; Ibnu Fāris menulis وأركب المهر: حان أن يركب. Arti pertama sejalan dengan arah itu; arti anak kuda tidak berobjek.',
			sources: [L(2355), M, W],
			confidence: 'high'
		},
		{
			id: 'rkb-tarakkaba',
			lemma: 'تَرَكَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'tersusun; terpasang (satu bagian di atas bagian lain)',
			link: 'Lane mencatat تركّب sebagai “satu bagian ditaruh di atas bagian lain”, dengan contoh تركّب الفَصُّ فِى الخَاتَمِ, “permata terpasang pada cincin”, dan تركّب النَّصْلُ فِى السَّهْمِ, “mata panah terpasang pada tangkai”. Artinya mengikuti رَكَّبَ.',
			sources: [L(2356), W],
			confidence: 'high'
		},
		{
			id: 'rkb-tarakaba',
			lemma: 'تَرَاكَبَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'bertumpuk; saling menumpuk',
			link: 'Lane mencatat تراكب السَّحَابُ, “awan bertumpuk di atas satu sama lain”, dan menyamakan رَكِبَ بَعْضُهُ بَعْضًا dengan تراكب, mis. lemak yang tersusun berlapis. Arti ini dekat dengan makna inti “sesuatu di atas sesuatu”.',
			sources: [L(2357), L(2353), W],
			confidence: 'high'
		},
		{
			id: 'rkb-irtakaba',
			lemma: 'اِرْتَكَبَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'melakukan (perbuatan buruk); naik ke atas',
			link: 'Lane mencatat اِرْتَكَبَهُ sebagai variasi رَكِبَهُ, “menaikinya”, dan data kata kerja Wiktionary memberi arti melakukan (perbuatan buruk) dan naik ke atas kendaraan. Wiktionary menaruh arti “melakukan” pada kata ini; Lane tidak menguraikannya terpisah.',
			note: 'Arti “melakukan perbuatan buruk” bersumber data kata kerja Wiktionary; Lane tidak menguraikannya terpisah dan Ibnu Fāris tidak menyebut bentuk ini.',
			sources: [verb('ارتكب-VIII-1', true), L(2353), L(2358), W],
			confidence: 'medium'
		},
		{
			id: 'rkb-irtikab',
			lemma: 'اِرْتِكَاب',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'perbuatan melakukan (kejahatan atau pelanggaran)',
			link: 'Maṣdar اِرْتَكَبَ menurut data kata kerja Wiktionary dan halaman Appendix.',
			sources: [verb('ارتكب-VIII-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'rkb-murtakib',
			lemma: 'مُرْتَكِب',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'pelaku (suatu perbuatan, terutama yang buruk)',
			link: 'Pelaku اِرْتَكَبَ menurut data kata kerja Wiktionary dan halaman Appendix.',
			sources: [verb('ارتكب-VIII-1', true), W],
			confidence: 'medium'
		}
	]
};
