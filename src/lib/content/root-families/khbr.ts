import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('khbr', 'خبر');
const L = (entry: number) => lane('ux0', entry);

/**
 * خ ب ر: mengetahui, kabar. Ibnu Fāris memisahkan dua asal (pengetahuan; kelunakan dan kelimpahan),
 * jadi cabang diberi nomor asal.
 */
export const khbr: RootFamily = {
	root: 'خبر',
	slug: 'khbr',
	core: {
		short: 'Mengetahui keadaan sesuatu secara mendalam; dari situ kabar, pengalaman, dan ahli.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar خ ب ر. Asal pertama adalah العلم, pengetahuan, yaitu الخبر: العلم بالشيء, mengetahui sesuatu; asal kedua menunjukkan kelunakan dan kelimpahan (لين ورخاوة وغزر), dengan contoh الخبراء, tanah yang lunak. Lane memberi arti dasar خَبُرَ sebagai mengetahui, umumnya tentang keadaan dalam atau sebenarnya dari sesuatu, dan arti خَبَرَهُ sebagai mengujinya atau mencobanya. Wiktionary memberi makna akar ini sebagai sangat mengetahui atau akrab dengan sesuatu dan mengetahui kabar dari dalam. Dari asal pertama bercabang kabar (خَبَر), pengalaman (خِبْرَة), orang yang berpengetahuan (خَبِير), memberi tahu (أَخْبَرَ), dan menguji (اِخْتَبَرَ). Cabang dari asal kedua diberi nomor sense sendiri dan tidak dibaca sebagai turunan makna “mengetahui” menurut pembagian Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'العِلْم بِالشَّيْء',
		senses: ['mengetahui, kabar', 'lunak dan berlimpah; menggarap tanah'],
		quotes: [
			maqayis(2, 239, 'خبر', 'الخاء والباء والراء أصلان: فالأول العلم'),
			maqayis(2, 239, 'خبر', 'فالأول الخبر: العلم بالشيء.'),
			laneQuote('ux0', 73, 'He knew; or had, or possessed, knowledge'),
			wiktQuote('khbr', 'خبر', 'to be fully aware, well-acquainted')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'khbr-khabara',
			lemma: 'خَبَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengetahui secara mendalam; menguji; mengalami',
			link: 'Kata kerja dasar akar ini. Lane mencatat خَبَرَهُ sebagai mengetahuinya, umumnya tentang keadaan dalam atau sebenarnya, dan sebagai mengujinya. Data Wiktionary mencatat arti “mengalami, mengetahui dengan pengalaman” dan “menguji”.',
			senseIndex: 0,
			sources: [L(73), verb('خبر-2'), verb('خبر-1'), maqayisRef(2, 239, 'خبر'), w],
			confidence: 'high'
		},
		{
			id: 'khbr-khibrah',
			lemma: 'خِبْرَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'pengalaman; pengujian; pengetahuan',
			link: 'Kata benda dari خَبَرَ. Lane mencatat خِبْرَة sebagai maṣdar خَبَرَهُ (menguji, mencoba), atau menurut Miṣbāḥ sekadar kata benda; Lane juga mencatat arti “pengujian, bukti, percobaan” dan ungkapan لِى بِهِ خِبْرَةٌ, “aku mengetahuinya”. Ibnu Fāris menyebut لي بفلان خبرة وخبر, “aku mengenal fulan”, di bawah asal pertama. Data Wiktionary mendaftarkan خِبْرَة di antara maṣdar bentuk I.',
			note: 'Bentuk خُبْرَة (dengan ḍammah) dicatat Lane sebagai pengetahuan dan juga sebagai bagian daging atau kambing yang dibeli bersama dan dibagi; Ibnu Fāris menyebut arti terakhir sebagai kata yang menyimpang dari dua asal.',
			kindEvidence: L(73),
			senseIndex: 0,
			sources: [L(73), L(86), L(81), maqayisRef(2, 239, 'خبر'), verb('خبر-2'), verb('خبر-1'), w],
			confidence: 'high'
		},
		{
			id: 'khbr-khabar',
			lemma: 'خَبَر',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'kabar; berita; informasi; (tata bahasa) khabar',
			link: 'Lane mencatat خَبَر aslinya sebagai maṣdar dari خَبِرَهُ (mengetahuinya), lalu sebagai kata benda berarti informasi atau berita yang diceritakan dari orang lain. Jamaknya أَخْبَار. Wiktionary memberi arti “laporan, pesan, berita”.',
			note: 'Lane menambahkan, dalam kurung siku sebagai keterangannya sendiri, arti tata bahasa: خَبَر sebagai pasangan مُبْتَدَأ.',
			kindEvidence: L(83),
			senseIndex: 0,
			sources: [L(83), L(81), w],
			confidence: 'high'
		},
		{
			id: 'khbr-khabir',
			lemma: 'خَبِير',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'sangat mengetahui; berpengalaman; ahli',
			link: 'Sifat dari asal pertama. Lane menjelaskan خَبِير sebagai yang berpengetahuan, khususnya tentang hal-hal dalam. Ibnu Fāris menyebut الخبير sebagai nama Allah dan mengartikannya العالم بكل شيء; penjelasan keagamaannya menunggu ustadz. Wiktionary memberi arti “berpengalaman, berpengetahuan baik”. Lane juga mencatat arti lain, penggarap tanah, yang oleh Ibnu Fāris ditempatkan pada asal kedua.',
			kindEvidence: verb('خبر-3'),
			awaitsUstadz: true,
			note: 'Kata ini juga muncul sebagai nama Allah; penjelasan keagamaannya menunggu tinjauan ustadz. Di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(90), maqayisRef(2, 239, 'خبر'), verb('خبر-3'), w],
			confidence: 'high'
		},
		{
			id: 'khbr-khabir-actor',
			lemma: 'خَابِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mengetahui; yang menguji; yang berpengalaman',
			link: 'Pelaku perbuatan خَبَرَ. Lane mencatat خَابِر sebagai yang menguji atau mencoba sesuatu dan berpengalaman, dan sebagai sinonim خَبِير.',
			senseIndex: 0,
			sources: [L(93), verb('خبر-2')],
			confidence: 'high'
		},
		{
			id: 'khbr-makhbar',
			lemma: 'مَخْبَر',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعَل',
			glossId: 'keadaan batin sebenarnya (lawan penampilan lahir)',
			link: 'Lane menjelaskan مَخْبَر sebagai keadaan dalam atau hakikat sesuatu, lawan penampilan luarnya (مَنْظَر). Ini sejalan dengan makna inti: mengetahui keadaan dalam. Lane tidak menyebut jenis katanya.',
			senseIndex: 0,
			sources: [L(97)],
			confidence: 'medium'
		},
		{
			id: 'khbr-khabbara',
			lemma: 'خَبَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi kabar; memberitahu',
			link: 'Bentuk II (فَعَّلَ) di sini berarti membuat orang lain tahu. Lane menyebut خَبَّرَهُ sinonim أَخْبَرَهُ.',
			senseIndex: 0,
			sources: [L(76), verb('خبر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khbr-akhbara',
			lemma: 'أَخْبَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberitahu; mengabarkan; melaporkan',
			link: 'Bentuk IV (أَفْعَلَ) berarti menjadikan orang lain tahu. Lane mencatat أَخْبَرْتُهُ بِكَذَا, “aku memberitahunya tentang hal itu”. Data Wiktionary memberi arti “memberitahu, melaporkan”.',
			senseIndex: 0,
			sources: [L(76), verb('أخبر-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khbr-ikhbar',
			lemma: 'إِخْبَار',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberitahuan; pengabaran',
			link: 'Maṣdar dari أَخْبَرَ, sebagaimana Lane mencatat dalam entri bentuk IV.',
			senseIndex: 0,
			sources: [L(76), verb('أخبر-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'khbr-istakhbara',
			lemma: 'اِسْتَخْبَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menanyakan kabar; meminta keterangan',
			link: 'Bentuk X (اِسْتَفْعَلَ) berarti meminta. Lane mencatat اسْتَخْبَرَهُ sebagai meminta kabar atau berita darinya dan mencari tahu kabar.',
			senseIndex: 0,
			sources: [L(79), verb('استخبر-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khbr-ikhtabara',
			lemma: 'اِخْتَبَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menguji; mencoba; memeriksa',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini berarti menguji sesuatu untuk mengetahui keadaan sebenarnya. Lane mencatat bahwa اِخْتَبَرَ adalah bentuk yang lebih umum untuk arti “menguji” dari خَبَرَ, dan juga arti “mengetahui”.',
			senseIndex: 0,
			sources: [L(73), L(78), verb('اختبر-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khbr-mukhtabar',
			lemma: 'مُخْتَبَر',
			kind: 'isim-makan-zaman',
			pattern: 'مُفْتَعَل',
			glossId: 'laboratorium',
			link: 'Wiktionary mencatat arti “laboratorium”. Pola مُفْتَعَل dapat menamai tempat perbuatan, di sini perbuatan اِخْتَبَرَ (menguji). Jenisnya dipilih dari kandidat pola berdasarkan arti “laboratorium” itu. Lane hanya mencatat arti lain untuk kata ini, yaitu unta yang banyak dagingnya.',
			kindEvidence: w,
			register: 'msa',
			senseIndex: 0,
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'khbr-mukhabarah',
			lemma: 'مُخَابَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perjanjian menggarap tanah dengan bagi hasil',
			link: 'Lane dan Ibnu Fāris mencatat المُخَابَرَة sebagai مُزَارَعَة, menggarap tanah dengan upah sebagian hasil. Ibnu Fāris mengaitkannya dengan الخبير, penggarap tanah, yang menurutnya berasal dari asal kedua (kelunakan tanah), dan mencatat pendapat lain bahwa kata ini berasal dari nama Khaibar.',
			note: 'Data Wiktionary mencatat arti lain untuk bentuk III: berkirim surat, berunding. Arti itu tidak dicatat Lane atau Ibnu Fāris dan tidak berkaitan dengan asal kedua.',
			senseIndex: 1,
			sources: [L(75), maqayisRef(2, 239, 'خبر'), verb('خابر-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'khbr-khabraa',
			lemma: 'خَبْرَاء',
			kind: 'isim-jamid',
			pattern: 'فَعْلَاء',
			glossId: 'tanah lunak; dataran yang ditumbuhi pohon bidara',
			link: 'Contoh Ibnu Fāris untuk asal kedua: الخبراء, tanah yang lunak. Lane mencatatnya sebagai dataran atau tanah yang menumbuhkan pohon سِدْر (bidara).',
			kindEvidence: L(87),
			senseIndex: 1,
			sources: [L(87), maqayisRef(2, 239, 'خبر')],
			confidence: 'medium'
		},
		{
			id: 'khbr-ikhtibar',
			lemma: 'اِخْتِبَار',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pengujian; pemeriksaan; percobaan',
			link: 'Maṣdar dari اِخْتَبَرَ menurut data kata kerja Wiktionary, yang memberi arti “menguji, memeriksa, mencoba”.',
			senseIndex: 0,
			sources: [verb('اختبر-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'khbr-akhbar',
			lemma: 'أَخْبَار',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَال',
			glossId: 'kabar-kabar; berita',
			link: 'Jamak dari خَبَر menurut Lane (pl. أَخْبَارٌ, dan jamak dari jamak أَخَابِيرُ). Wiktionary mendaftarkannya di bawah خَبَر dengan arti “berita, informasi, laporan”.',
			senseIndex: 0,
			sources: [L(83), w],
			confidence: 'high'
		}
	]
};
