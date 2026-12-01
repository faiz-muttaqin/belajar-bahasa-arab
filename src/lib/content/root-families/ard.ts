import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ard', 'عرض');
const L = (entry: number) => lane('u_E0', entry);

/**
 * ع ر ض: lebar. Artikel Lane panjang (43 entri); di sini dipilih cabang yang paling berguna dan
 * punya sumber jelas. Ibnu Fāris menyatakan seluruh bab ini kembali ke satu asal.
 */
export const ard: RootFamily = {
	root: 'عرض',
	slug: 'ard',
	core: {
		short: 'Lebar, lawan panjang; dari situ memperlihatkan sisi, menghadang, dan berpaling.',
		id: 'Ibnu Fāris menyebut akar ع ر ض sebagai bab yang banyak cabangnya, tetapi semuanya kembali ke satu asal: العرض الذي يخالف الطول, yaitu lebar, lawan panjang. Lane mencatat hal serupa: عَرْض sebagai lebar, lawan طُول, yang menjadi sumber turunan kata-kata lain dalam artikel ini. Wiktionary menyebutnya terkait “menjadi lebar”. Dari lebar ini, menurut Ibnu Fāris, bercabang memperlihatkan sisi atau lebar sesuatu (عَرَضَ: memperlihatkan, menyajikan), sesuatu yang membentang melintang (اِعْتَرَضَ: menghadang), memalingkan sisi (أَعْرَضَ: berpaling), serta menyodorkan satu hal berhadapan dengan hal lain (عَارَضَ: menandingi, menentang). Karena artikelnya panjang, hanya sebagian cabang yang dimuat di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'العَرْض الَّذِي يُخَالِف الطُّول',
		quotes: [
			maqayis(4, 269, 'عرض', 'وهي مع كثرتها ترجع إلى أصل واحد، وهو العرض الذي يخالف الطول.'),
			laneQuote('u_E0', 1001, 'Breadth; width'),
			wiktQuote('ard', 'عرض', 'related to being wide')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ard-aruda',
			lemma: 'عَرُضَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi lebar',
			link: 'Kata kerja dasar untuk makna inti: sesuatu menjadi lebar. Ibnu Fāris menyebut عرض الشيء يعرض عرضا، فهو عريض, dan Lane mencatat “ia menjadi lebar”.',
			sources: [L(993), verb('عرض-2'), maqayisRef(4, 269, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-arada',
			lemma: 'عَرَضَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memperlihatkan; menyajikan; tampak; terjadi',
			link: 'Ibnu Fāris menyebut عَرَضَ الْمَتَاعَ, memperlihatkan barang, seakan-akan ia memperlihatkan lebarnya (عَرْضَهُ). Lane menjelaskan عَرَضَ sebagai sesuatu yang tampak, secara harfiah “ia memperlihatkan lebarnya”. Data Wiktionary mencatat arti “tampak, terjadi, menunjukkan, menyajikan”.',
			sources: [L(993), verb('عرض-1'), maqayisRef(4, 270, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-ard',
			lemma: 'عَرْض',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'lebar; pemaparan',
			link: 'Lane menjelaskan عَرْض sebagai lebar, lawan طُول, dan menyebutnya sumber turunan kata-kata lain dalam artikel ini. Data Wiktionary mencatatnya sebagai maṣdar dari عَرَضَ.',
			kindEvidence: verb('عرض-1'),
			sources: [L(1001), verb('عرض-1'), maqayisRef(4, 269, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-arid',
			lemma: 'عَرِيض',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'lebar; luas',
			link: 'Sifat dari makna inti. Lane mencatat عَرِيض sebagai “lebar”, dengan jamak عِرَاض, dan data Wiktionary mencatatnya sebagai isim fā‘il dari عَرُضَ.',
			kindEvidence: L(1019),
			sources: [L(1019), verb('عرض-2'), w],
			confidence: 'high'
		},
		{
			id: 'ard-marud',
			lemma: 'مَعْرُوض',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diperlihatkan; yang disajikan',
			link: 'Yang dikenai perbuatan عَرَضَ: hal yang diperlihatkan atau disodorkan.',
			sources: [verb('عرض-1'), w],
			confidence: 'high'
		},
		{
			id: 'ard-arid-actor',
			lemma: 'عَارِض',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang tampak; yang muncul; awan yang membentang',
			link: 'Pelaku perbuatan عَرَضَ. Ibnu Fāris menyebut bahwa العارض berasal dari العرض, lebar, dan Lane menjelaskannya sebagai sesuatu yang memperlihatkan lebarnya atau sisinya, dan sekumpulan awan yang tampak membentang di ufuk.',
			sources: [L(1025), verb('عرض-1'), maqayisRef(4, 272, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-maridh',
			lemma: 'مَعْرِض',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat sesuatu tampak atau diperlihatkan',
			link: 'Pola مَفْعِل menamai tempat perbuatan: tempat عَرَضَ, yaitu tempat sesuatu tampak, diperlihatkan, atau terjadi. Lane mencatat مَعْرِض juga sebagai tempat menjual budak atau hewan.',
			note: 'Sumber yang dipakai di sini tidak mencatat arti modern “pameran”.',
			kindEvidence: L(1028),
			sources: [L(1028)],
			confidence: 'high'
		},
		{
			id: 'ard-arrada',
			lemma: 'عَرَّضَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'melebarkan; menyodorkan; menawarkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya lebar. Ibnu Fāris dan Lane mencatat عَرَّضَهُ sebagai menjadikannya lebar. Data Wiktionary mencatat pula arti “menyodorkan satu hal berhadapan dengan hal lain; menawarkan”.',
			sources: [L(994), verb('عرض-II-1', true), maqayisRef(4, 270, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-taridh',
			lemma: 'تَعْرِيض',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'ucapan secara tidak langsung; sindiran',
			link: 'Maṣdar dari عَرَّضَ. Lane mencatat تَعْرِيض sebagai berbicara tidak langsung atau berselubung, lawan تَصْرِيح. Ibnu Fāris menyebut مَعَارِيض الكَلَام, ucapan yang keluar dengan arti selain makna lahirnya.',
			sources: [L(994), verb('عرض-II-1', true), maqayisRef(4, 274, 'عرض'), w],
			confidence: 'medium'
		},
		{
			id: 'ard-aarada',
			lemma: 'أَعْرَضَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'berpaling; menjauh (dari)',
			link: 'Bentuk IV (أَفْعَلَ). Lane mencatat أَعْرَضَ عَنْهُ sebagai ia berpaling darinya, secara harfiah mengambil sisi lain dari sisi tempat sesuatu itu berada. Ibnu Fāris menyebut bahwa ia memalingkan sisinya (ولاه عرضه). Wiktionary mencatat arti “berpaling”.',
			sources: [L(996), maqayisRef(4, 272, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-itarada',
			lemma: 'اِعْتَرَضَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menghadang; menghalangi; menentang',
			link: 'Bentuk VIII (اِفْتَعَلَ). Ibnu Fāris menyebut عَرَضْتُ أَعْوَادًا بَعْضَهَا عَلَى بَعْضٍ وَاعْتَرَضَتْ هِيَ: batang-batang itu saling melintang. Lane mencatat اِعْتَرَضَ عَلَيْهِ sebagai menentang atau melawannya. Data Wiktionary memberi arti “menghalangi, merintangi”.',
			sources: [L(999), verb('اعترض-VIII-1', true), maqayisRef(4, 271, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-muaaradah',
			lemma: 'مُعَارَضَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'penentangan; perbuatan menandingi atau membalas setimpal',
			link: 'Maṣdar dari عَارَضَ: Lane mencatat عارضه, inf. n. مُعَارَضَة, “ia menentangnya”. Untuk arti menandingi, Ibnu Fāris menyebut bahwa المعارضة diturunkan dari عَارَضْتُهُ مِثْلَ مَا صَنَعَ, berbuat kepadanya seperti yang ia perbuat; Lane mencatat dari situ pula arti tukar-menukar barang.',
			sources: [L(995), maqayisRef(4, 272, 'عرض')],
			confidence: 'high'
		},
		{
			id: 'ard-itiradh',
			lemma: 'اِعْتِرَاض',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'penghalangan; penentangan',
			link: 'Maṣdar dari اِعْتَرَضَ menurut data kata kerja Wiktionary, yang memberi arti “menghalangi, merintangi”. Lane mencatat اِعْتَرَضَ عَلَيْهِ sebagai menentangnya.',
			sources: [verb('اعترض-VIII-1', true), L(999)],
			confidence: 'medium'
		},
		{
			id: 'ard-taarada',
			lemma: 'تَعَارَضَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bertentangan; saling berhadapan',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تَعَارَضَا: mereka saling menentang. Data Wiktionary memberi arti “bertentangan, tidak sejalan”.',
			sources: [L(998), verb('تعارض-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ard-aarada-oppose',
			lemma: 'عَارَضَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menentang; menandingi; menyamai',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap pihak lain. Ibnu Fāris menyebut عَارَضْتُهُ مِثْلَ مَا صَنَعَ, “aku berbuat kepadanya seperti yang ia perbuat”, seakan-akan lebar perbuatan yang satu setara dengan lebar perbuatan yang lain. Lane mencatat dua arti yang berlawanan: menentang dan menyamai.',
			sources: [L(995), maqayisRef(4, 272, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-istaarada',
			lemma: 'اِسْتَعْرَضَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta diperlihatkan; meninjau satu per satu',
			link: 'Bentuk X (اِسْتَفْعَلَ) berarti meminta. Lane mencatat اِسْتَعْرَضَهُ sebagai meminta orang memperlihatkan apa yang dimilikinya. Untuk kata dasarnya Ibnu Fāris menyebut عرض الجند, pasukan dilewatkan di hadapanmu untuk dilihat. Contoh bentuk X pada Ibnu Fāris (استعرض الخوارج الناس) berarti lain, yaitu membunuh tanpa pilih-pilih, dan tidak dimuat di sini.',
			sources: [L(1000), verb('استعرض-X-1', true), maqayisRef(4, 270, 'عرض'), w],
			confidence: 'high'
		},
		{
			id: 'ard-arad',
			lemma: 'عَرَض',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'sesuatu yang menimpa atau terjadi (misalnya penyakit)',
			link: 'Ibnu Fāris menyebut bahwa kejadian zaman seperti sakit dinamai عَرَض karena ia datang menyilang (يَعْتَرِض) dan mengenai seseorang. Lane mencatatnya sebagai sesuatu yang menimpa seseorang, misalnya penyakit.',
			kindEvidence: L(1004),
			sources: [L(1004), maqayisRef(4, 276, 'عرض'), w],
			confidence: 'medium'
		},
		{
			id: 'ard-ird',
			lemma: 'عِرْض',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'kehormatan seseorang; nama baik',
			link: 'Lane mencatat عِرْض sebagai kehormatan atau nama baik seseorang yang dijaga dari cela. Ibnu Fāris menyebut bahwa sebagian orang membacanya sebagai ḥasab (kehormatan leluhur) seseorang dan sebagian sebagai dirinya, dan menyatakan bahwa apa pun yang dimaksud, kata ini termasuk dalam bab العرض yang telah ia jelaskan.',
			kindEvidence: L(1003),
			sources: [L(1003), maqayisRef(4, 273, 'عرض'), w],
			confidence: 'medium'
		}
	]
};
