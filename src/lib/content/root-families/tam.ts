import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_T0', entry);
const M1 = maqayisRef(3, 410, 'طعم');
const M2 = maqayisRef(3, 411, 'طعم');
const W = wikt('tam', 'طعم');

/**
 * ط ع م: mencicipi dan makan. Dari situ rasa, makanan, memberi makan, dan tempat makan.
 * Akar sehat: wazan dibaca dari lema.
 */
export const tam: RootFamily = {
	root: 'طعم',
	slug: 'tam',
	core: {
		short: 'Mencicipi dan makan: rasa, makanan, memberi makan, dan tempat makan.',
		id: 'Ibnu Fāris menyebut akar ini sebagai asal yang teratur dan berlaku umum (أصل مطرد منقاس) dalam تذوق الشيء, mencicipi sesuatu: طعمت الشيء طعما, “aku mencicipinya”; الطعام, yang dimakan; الإطعام, memberi makan; dan التطعم, mencicipi. Ia menambahkan arti kiasan, misalnya استطعمني الحديث, “ia memintaku bercerita”. Lane mencatat طَعِمَ sebagai makan dan mencicipi, dengan maṣdar طَعْم dan طَعَام, dan طَعْم sebagai rasa. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan menikmati rasa. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَذَوُّقُ الشَّيْءِ',
		quotes: [
			maqayis(3, 410, 'طعم', 'الطاء والعين والميم أصل مطرد منقاس في تذوق الشيء'),
			maqayis(3, 411, 'طعم', 'والتطعم: التذوق'),
			laneQuote('u_T0', 483, 'He ate it; namely, food'),
			wiktQuote('tam', 'طعم', 'related to savour')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'tam-taima',
			lemma: 'طَعِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'makan; mencicipi',
			link: 'Kata kerja dasar akar ini. Lane mencatat طَعِمَهُ (مضارع يَطْعَمُ) sebagai “ia memakannya”, yaitu makanan, dan طَعِمَ sebagai mencicipi. Ibnu Fāris menulis طعمت الشيء طعما dalam arti mencicipi.',
			sources: [L(483), verb('طعم-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'tam-tam',
			lemma: 'طَعْم',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'rasa; cita rasa',
			link: 'Maṣdar طَعِمَ. Lane menulis inf. n. طَعْمٌ dan طَعَامٌ untuk طَعِمَهُ, dan memakai طَعْمٌ sebagai kata benda: rasa, manis, pahit, dan yang di antaranya, pada makanan dan minuman. Wiktionary memberi arti “rasa”.',
			kindEvidence: L(483),
			sources: [L(491), L(483), verb('طعم-1'), W],
			confidence: 'high'
		},
		{
			id: 'tam-tuam',
			lemma: 'طَعَام',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'makanan',
			link: 'Ibnu Fāris menulis والطعام هو المأكول, “الطعام adalah yang dimakan”, dan menyebut sebagian ahli bahasa membatasinya pada gandum. Lane mencatat طَعَامٌ sebagai makanan apa saja, lawan شَرَاب (minuman), dan juga sebagai maṣdar طَعِمَ.',
			note: 'Lane mencatat طَعَام baik sebagai kata benda maupun maṣdar; jenis tidak ditetapkan.',
			sources: [L(497), M1, W],
			confidence: 'high'
		},
		{
			id: 'tam-taim',
			lemma: 'طَاعِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang makan; yang mencicipi; (kiasan) yang berkecukupan',
			link: 'Pelaku طَعِمَ. Lane mencatat طَاعِمٌ sebagai “yang makan, dan yang mencicipi”, dan secara kiasan orang yang keadaan makannya baik. Ibnu Fāris menulis ويقال رجل طاعم: حسن الحال في المطعم.',
			sources: [L(502), verb('طعم-1'), M2],
			confidence: 'high'
		},
		{
			id: 'tam-matum',
			lemma: 'مَطْعُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimakan; yang dicicipi',
			link: 'Pasif طَعِمَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk I).',
			sources: [verb('طعم-1')],
			confidence: 'medium'
		},
		{
			id: 'tam-matam',
			lemma: 'مَطْعَم',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat makan; tempat atau waktu makan',
			link: 'Lane mencatat مَطْعَمٌ sebagai tempat makan (dan waktunya), sepadan dengan مَأْكَل. Halaman Appendix Wiktionary memberi arti “tempat makan” (eatery).',
			note: 'Jenis dipilih dari pernyataan Lane bahwa kata ini nama tempat.',
			kindEvidence: L(503),
			sources: [L(503), W],
			confidence: 'medium'
		},
		{
			id: 'tam-matam-msa',
			lemma: 'مَطْعَم',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'restoran',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “eatery” untuk مَطْعَم; arti “restoran” adalah penggunaan masa kini yang tidak dicatat Lane.',
			note: 'Hanya dari Wiktionary.',
			kindEvidence: W,
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'tam-tuamah',
			lemma: 'طُعْمَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'sumber penghidupan; rezeki yang ditetapkan; (menurut Wiktionary) hidangan; umpan',
			link: 'Ibnu Fāris menulis والطعمة: المأكلة, “makanan atau sumber nafkah”, dengan contoh ضيعة yang dijadikan طعمة bagi seseorang, dan فلان خبيث الطعمة, “nafkahnya buruk”. Lane mencatat طُعْمَةٌ sebagai sarana penghidupan yang ditetapkan, misalnya tanah yang dihibahkan. Halaman Appendix Wiktionary memberi arti hidangan dan umpan.',
			note: 'Arti “umpan” dicatat Wiktionary dan Lane (untuk طُعْم), tidak dibahas Ibnu Fāris. Jenis tidak ditetapkan.',
			sources: [L(495), M2, W],
			confidence: 'high'
		},
		{
			id: 'tam-mitaam',
			lemma: 'مِطْعَام',
			kind: 'mubalaghah',
			pattern: 'مِفْعَال',
			glossId: 'yang banyak memberi makan; pemurah menjamu tamu',
			link: 'Ibnu Fāris menulis ورجل مطعام: كثير القرى, “orang yang banyak menjamu tamu”. Lane mencatat مِطْعَامٌ sebagai orang yang banyak memberi makan dan banyak menjamu tamu. Pola مِفْعَال pada umumnya menyatakan yang banyak melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(510),
			sources: [L(510), M2, W],
			confidence: 'high'
		},
		{
			id: 'tam-tamma',
			lemma: 'طَعَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mencangkok; memasukkan; memberi vaksin; memberi umpan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Data kata kerja Wiktionary memberi arti memasukkan, mencangkok, memvaksin, dan memberi umpan; Lane mencatat طعّم untuk tulang yang berisi sumsum, seolah “memberi makan”.',
			note: 'Arti “vaksin”, “mencangkok”, dan “umpan” hanya dari Wiktionary dan tidak diuraikan Lane atau Ibnu Fāris.',
			sources: [verb('طعم-II-1', true), L(484), W],
			confidence: 'medium'
		},
		{
			id: 'tam-tatim',
			lemma: 'تَطْعِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pencangkokan; pemberian vaksin',
			link: 'Maṣdar طَعَّمَ. Lane menulis inf. n. تَطْعِيمٌ untuk طعّم (tulang yang berisi sumsum), dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II dengan arti pencangkokan atau pemberian vaksin.',
			note: 'Arti “vaksin” hanya dari Wiktionary.',
			sources: [L(484), verb('طعم-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tam-taama-iii',
			lemma: 'طَاعَمَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'makan bersama seseorang',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada atau bersama orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat طَاعَمْتُهُ sebagai “aku makan bersamanya”, dan secara kiasan dua merpati yang saling menyuapkan paruh. Data kata kerja Wiktionary memberi arti makan bersama.',
			sources: [L(485), verb('طاعم-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'tam-atama',
			lemma: 'أَطْعَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi makan',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اطعمهُ sebagai “ia memberinya makan”. Ibnu Fāris menulis والإطعام يقع في كل ما يطعم, “memberi makan berlaku untuk segala yang dimakan”. Data kata kerja Wiktionary memberi arti memberi makan.',
			sources: [L(486), verb('أطعم-IV-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'tam-itam',
			lemma: 'إِطْعَام',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberian makan; jamuan',
			link: 'Maṣdar أَطْعَمَ. Lane menulis [inf. n. إِطْعَامٌ] dalam kurung siku untuk اطعمهُ, dan Ibnu Fāris menyebut الإطعام. Data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV.',
			sources: [L(486), verb('أطعم-IV-1', true), M2],
			confidence: 'high'
		},
		{
			id: 'tam-mutam',
			lemma: 'مُطْعَم',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang diberi makan; yang dicukupi rezekinya',
			link: 'Pasif أَطْعَمَ. Lane mencatat مُطْعَمٌ sebagai “yang diberi makan”, lalu secara kiasan yang dicukupi sarana hidupnya, dan Ibnu Fāris menulis وتقول هو مطعم إذا كان مرزوقا, “ia مطعم bila ia dikaruniai rezeki”.',
			kindEvidence: L(504),
			sources: [L(504), M2],
			confidence: 'high'
		},
		{
			id: 'tam-istatama',
			lemma: 'اِسْتَطْعَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta diberi makan; (kiasan) meminta diceritakan',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat استطعمهُ sebagai “ia memintanya memberinya makan”, dan secara kiasan meminta diceritakan sesuatu. Ibnu Fāris menulis فيقال: استطعمني فلان الحديث, “si fulan memintaku bercerita”.',
			sources: [L(490), M1, W],
			confidence: 'high'
		}
	]
};
