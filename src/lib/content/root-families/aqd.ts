import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_E0', entry);
const M1 = maqayisRef(4, 86, 'عقد');
const M2 = maqayisRef(4, 87, 'عقد');
const M3 = maqayisRef(4, 88, 'عقد');
const W = wikt('aqd', 'عقد');
const NOTE_USTADZ =
	'Penjelasan keagamaan atau hukum menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ع ق د: mengikat dengan kuat. Ibnu Fāris: satu asal yang menunjuk pada شد وشدة وثوق (ikatan, kekuatan,
 * keteguhan), yang menjadi pokok semua cabang. Akar sehat: wazan dibaca dari lema.
 */
export const aqd: RootFamily = {
	root: 'عقد',
	slug: 'aqd',
	core: {
		short: 'Mengikat dengan kuat: ikatan, simpul, janji dan kontrak, dan keyakinan yang teguh.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد) yang menunjuk pada شد وشدة وثوق, mengikat, kekuatan, dan keteguhan, dan kepadanya semua cabang bab ini kembali: عقدت الحبل أعقده عقدا, “aku mengikat tali”, العقدة, simpul; عاقدته مثل عاهدته, “aku berjanji dengannya”, dan العقد, janji atau akad; العقدة في البيع: إيجابه, penetapan dalam jual beli; اعتقد الشيء, صلب, “menjadi kokoh”; dan عقد القلادة, ikatan kalung. Lane mencatat عَقَدَ الحَبْلَ sebagai “ia mengikat tali, menyimpulnya dengan kuat”, lawan حَلَّهُ, melepas. Halaman Appendix Wiktionary memberi dua baris makna: berkaitan dengan mengikat atau menyatukan, dan berkaitan dengan percaya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَدٌّ وَشِدَّةٌ وَثُوقٌ',
		quotes: [
			maqayis(4, 86, 'عقد', 'العين والقاف والدال أصل واحد يدل على شد وشدة وثوق'),
			maqayis(4, 86, 'عقد', 'وعقدت الحبل أعقده عقدا'),
			laneQuote('u_E0', 2266, 'I united with him in a contract, a compact, a covenant'),
			wiktQuote('aqd', 'عقد', 'related to knotting or bringing together')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'aqd-aqada',
			lemma: 'عَقَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengikat; menyimpul; membuat perjanjian',
			link: 'Kata kerja dasar akar ini. Lane mencatat عَقَدَ الحَبْلَ (مضارع يَعْقِدُ) sebagai “ia mengikat tali, menyimpulnya dengan kuat”, lawan حَلَّ. Ibnu Fāris menulis عقدت الحبل أعقده عقدا. Data kata kerja Wiktionary memberi arti mengikat dan menyimpulkan, serta menyepakati akad.',
			sources: [L(2264), verb('عقد-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqd',
			lemma: 'عَقْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'ikatan; akad; kontrak; perjanjian',
			link: 'Maṣdar عَقَدَ. Lane menulis inf. n. عَقْدٌ untuk عَقَدَ الحَبْلَ. Ibnu Fāris menulis وعاقدته مثل عاهدته, وهو العقد والجمع عقود, “aku berjanji dengannya, itulah العقد, jamaknya عقود”, dan والعقدة في البيع: إيجابه, penetapan dalam jual beli. Halaman Appendix Wiktionary memberi arti “perjanjian”.',
			kindEvidence: L(2264),
			sources: [L(2273), L(2264), verb('عقد-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'aqd-maqud',
			lemma: 'مَعْقُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diikat; yang disepakati',
			link: 'Pasif عَقَدَ. Lane mencatat مَعْقُودٌ sebagai tali yang terikat atau tersimpul kuat, dan juga jual beli atau kontrak yang telah selesai dan ditetapkan. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl.',
			sources: [L(2292), verb('عقد-1')],
			confidence: 'high'
		},
		{
			id: 'aqd-uqdah',
			lemma: 'عُقْدَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'simpul; ikatan; (kiasan) masalah yang rumit',
			link: 'Ibnu Fāris menulis وتلك هي العقدة, “itulah simpul”. Lane mencatat عُقْدَةٌ sebagai simpul atau ikatan, jamaknya عُقَد. Halaman Appendix Wiktionary memberi arti simpul, sambungan, buku, masalah, dan teka-teki.',
			note: 'Arti “masalah” dan “teka-teki” hanya dari Wiktionary. Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2277), M1, W],
			confidence: 'high'
		},
		{
			id: 'aqd-iqd',
			lemma: 'عِقْد',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'kalung; untaian manik',
			link: 'Lane mencatat عِقْدٌ sebagai kalung atau tali tempat manik-manik dirangkai, jamaknya عُقُود. Ibnu Fāris menulis وعقد القلادة ما يكون طوار العنق, “ikatan kalung ialah yang melingkari leher”. Halaman Appendix Wiktionary memberi arti “kalung”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2274), M2, W],
			confidence: 'high'
		},
		{
			id: 'aqd-maqid',
			lemma: 'مَعْقِد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat ikatan atau sambungan',
			link: 'Lane mencatat مَعْقِدٌ sebagai tempat عَقْد, tempat mengikat sesuatu, jamaknya مَعَاقِد. Ibnu Fāris menulis والمعاقد: مواضع العقد من النظام, “tempat-tempat ikatan pada untaian”. Halaman Appendix Wiktionary memberi arti “tempat sesuatu diikat; simpul; sambungan”.',
			kindEvidence: L(2287),
			sources: [L(2287), M2, W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqid',
			lemma: 'عَقِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'pihak dalam perjanjian; (makanan) yang dikentalkan',
			link: 'Lane mencatat عَقِيدٌ sebagai sepadan dengan مُعَاقِد, pihak yang bersepakat dalam akad. Ibnu Fāris menulis والعقيد: طعام يعقد بعسل, dan عسل عقيد, madu yang mengental. Halaman Appendix Wiktionary memberi arti “pihak akad; mengental”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2281), M1, W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqid-msa',
			lemma: 'عَقِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kolonel',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “kolonel” untuk عَقِيد; arti ini tidak dicatat Lane atau Ibnu Fāris.',
			note: 'Hanya dari Wiktionary. Jenis tidak ditetapkan oleh sumber.',
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'aqd-aqidah',
			lemma: 'عَقِيدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'pendirian yang diyakini teguh; keyakinan',
			link: 'Lane mencatat عَقِيدَة dalam kurung siku sebagai pendirian yang diyakini hati dengan teguh, jamaknya عَقَائِد. Halaman Appendix Wiktionary memberi arti “akidah, doktrin, keyakinan”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2282), W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqqada',
			lemma: 'عَقَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyimpul berkali-kali; merumitkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan mengulang atau membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menjelaskan عقّد dengan merujuk bentuk I, bersifat intensif atau berulang, dengan contoh عَقَّدُوا النَّوَاصِىَ, “mereka mengikat jambul kuda dengan simpul-simpul”. Data kata kerja Wiktionary memberi arti menghubungkan dengan simpul dan merumitkan. Artinya sejalan dengan arah itu.',
			sources: [L(2265), verb('عقد-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-taqid',
			lemma: 'تَعْقِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perumitan; kerumitan',
			link: 'Maṣdar عَقَّدَ. Lane menulis inf. n. تَعْقِيدٌ untuk عقّدهُ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II. Halaman Appendix memberi arti keruwetan dan kerumitan.',
			sources: [L(2267), verb('عقد-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqada-iii',
			lemma: 'عَاقَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berjanji dengan seseorang; membuat akad dengan',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat عَاقَدْتُهُ عَلَى كَذَا (maṣdar مُعَاقَدَة) sebagai “aku bersatu dengannya dalam akad atau janji tentang hal itu”. Ibnu Fāris menulis وعاقدته مثل عاهدته.',
			sources: [L(2266), M1, W],
			confidence: 'high'
		},
		{
			id: 'aqd-taaqada',
			lemma: 'تَعَاقَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berjanji; membuat kontrak',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تعاقدوا sebagai “mereka bersatu dalam akad atau perjanjian di antara mereka”. Data kata kerja Wiktionary memberi arti menandatangani dan menyepakati.',
			sources: [L(2269), verb('تعاقد-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-inqada',
			lemma: 'اِنْعَقَدَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'terikat; terbentuk; terselenggara (rapat, akad)',
			link: 'Bentuk VII (اِنْفَعَلَ) pada umumnya menyatakan akibat atau pasif dari bentuk I (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat انعقد untuk tali yang menjadi terikat, dan untuk jual beli atau akad yang menjadi selesai dan sah. Data kata kerja Wiktionary memberi arti terikat, terbentuk, dan terselenggara (untuk pertemuan).',
			note: 'Arti “terselenggara (pertemuan)” hanya dari Wiktionary.',
			sources: [L(2270), verb('انعقد-VII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-taaqqada',
			lemma: 'تَعَقَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi rumit; kusut; membeku',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menyamakan تعقّد dengan انعقد yang lebih intensif atau berulang. Data kata kerja Wiktionary memberi arti menjadi rumit, kusut, dan mengental.',
			sources: [L(2268), L(2270), verb('تعقد-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-iqtaqada',
			lemma: 'اِعْتَقَدَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'meyakini dengan teguh; berpendapat',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اعتقد كَذَا sebagai “ia memantapkan hatinya pada hal itu”, yaitu mempercayainya dengan teguh. Ibnu Fāris menulis واعتقد الشيء: صلب, “sesuatu menjadi kokoh”. Data kata kerja Wiktionary memberi arti mempercayai dan berpendapat.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			sources: [L(2271), verb('اعتقد-VIII-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'aqd-itiqad',
			lemma: 'اِعْتِقَاد',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'keyakinan; kepercayaan yang teguh',
			link: 'Maṣdar اِعْتَقَدَ. Lane menyebut اِعْتِقَاد sepadan dengan عَقِيدَة, dan halaman Appendix Wiktionary memuatnya sebagai maṣdar bentuk VIII dengan arti keyakinan dan kepercayaan.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			sources: [L(2282), verb('اعتقد-VIII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'aqd-aqad',
			lemma: 'أَعْقَد',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang lebih rumit; (hewan) yang ekornya melingkar; pelit',
			link: 'Lane mencatat أَعْقَدُ sebagai serigala, anjing, atau domba jantan yang ekornya berpilin. Ibnu Fāris menulis لئيم أعقد, “orang kikir yang tidak mudah tabiatnya”, dan والأعقد من التيوس والظباء: الذي في قرنه عقدة, “kambing dan rusa yang bertanduk berbuku”. Halaman Appendix Wiktionary memberi arti “lebih rumit atau sulit”.',
			note: 'Pola أَفْعَل di sini menunjukkan keadaan atau sifat, bukan perbandingan, dalam arti-arti Lane dan Ibnu Fāris; jenis tidak ditetapkan.',
			sources: [L(2286), M3, W],
			confidence: 'high'
		}
	]
};
