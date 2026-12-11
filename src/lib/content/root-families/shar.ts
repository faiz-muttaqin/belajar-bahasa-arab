import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u$0', entry);
const M1 = maqayisRef(3, 193, 'شعر');
const M2 = maqayisRef(3, 194, 'شعر');
const W = wikt('shar', 'شعر');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ش ع ر: menurut Ibnu Fāris dua asal yang dikenal: ketetapan (rambut) dan pengetahuan dan tanda
 * (mengetahui, syair, tanda pengenal). Akar sehat: wazan dibaca dari lema.
 */
export const shar: RootFamily = {
	root: 'شعر',
	slug: 'shar',
	core: {
		short: 'Dua asal: rambut, dan mengetahui serta tanda (menyadari, syair, semboyan).',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal yang dikenal (أصلان معروفان): yang satu menunjuk pada ثبات, ketetapan, dan yang lain pada علم وعلم, pengetahuan dan tanda. Asal ke-1: الشعر, rambut, الشعرة (satuan), الأشعر yang berambut panjang di kepala dan badan, dan الشعار, pakaian yang menempel pada tubuh “karena menyentuh rambut di kulit”. Asal ke-2: الشعار, tanda yang diserukan kaum dalam perang agar saling mengenali, dan الأصل قولهم شعرت بالشيء, “asalnya ucapan: aku menyadari sesuatu, bila aku mengetahuinya dan tanggap padanya”; الشاعر disebut demikian karena ia tanggap pada yang tidak ditangkap orang lain; dan المشاعر, tempat-tempat yang menjadi tanda. Lane mencatat شَعَرَ بِهِ sebagai mengetahui dan menyadarinya, شَعْر sebagai rambut, dan شَاعِر sebagai penyair. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan pengetahuan, kesadaran, atau rambut. Karena Ibnu Fāris memisahkan dua asal, cabang di bawah diberi nomor asal menurut urutannya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ثَبَاتٌ، وَعِلْمٌ وَعَلَمٌ',
		senses: ['rambut; yang berambut', 'mengetahui, menyadari, tanda, syair'],
		quotes: [
			maqayis(3, 193, 'شعر', 'الشين والعين والراء أصلان معروفان'),
			maqayis(3, 194, 'شعر', 'والأصل قولهم شعرت بالشيء، إذا علمته وفطنت له'),
			laneQuote('u$0', 1051, 'He made him to know'),
			wiktQuote('shar', 'شعر', 'Related to knowledge, awareness, or hair')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shar-shar',
			lemma: 'شَعْر',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'rambut; bulu',
			link: 'Asal ke-1. Ibnu Fāris menulis فالأول الشعر, معروف, “yang pertama ialah الشعر, yang dikenal”, jamaknya أشعار, satuannya شعرة. Lane mencatat شَعْرٌ dan شَعَرٌ sebagai dua ragam dialek untuk rambut.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(1055), M1, W],
			confidence: 'high'
		},
		{
			id: 'shar-sharah',
			lemma: 'شَعْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sehelai rambut',
			link: 'Lane menyebut شَعْرَةٌ dan شَعَرَةٌ sebagai bentuk satuan (nomen unitatis) dari شَعْر dan شَعَر. Ibnu Fāris menulis والواحدة شعرة, “satuannya شعرة”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(1060), M1],
			confidence: 'high'
		},
		{
			id: 'shar-ashar',
			lemma: 'أَشْعَر',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang berambut lebat; (arti lain) lebih berpengetahuan; lebih puitis',
			link: 'Ibnu Fāris menulis ورجل أشعر: طويل شعر الرأس والجسد, “laki-laki berambut panjang di kepala dan badan”. Lane mencatat أَشْعَرُ sebagai orang yang berambut banyak di badan, dan juga, untuk syair, “lebih puitis”, dan “lebih berpengetahuan”. Data kata kerja Wiktionary mencatat أَشْعَر sebagai bentuk pelaku شَعِرَ (berambut lebat).',
			note: 'Pola أَفْعَل di sini menunjukkan sifat atau perbandingan; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1080), verb('شعر-4'), M1, W],
			confidence: 'high'
		},
		{
			id: 'shar-shaara',
			lemma: 'شَعَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengetahui; menyadari; merasakan',
			link: 'Kata kerja dasar asal ke-2. Lane mencatat شَعَرَ بِهِ (مضارع يَشْعُرُ) sebagai mengetahui dan menyadarinya. Ibnu Fāris menulis والأصل قولهم شعرت بالشيء إذا علمته وفطنت له. Data kata kerja Wiktionary memberi arti mengetahui, menyadari, dan merasakan, serta, untuk شَعَرَ yang lain, menggubah syair.',
			senseIndex: 1,
			sources: [L(1048), verb('شعر-1'), M2, W],
			confidence: 'high'
		},
		{
			id: 'shar-shuur',
			lemma: 'شُعُور',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'kesadaran; pengetahuan akan sesuatu',
			link: 'Maṣdar شَعَرَ menurut data kata kerja Wiktionary. Lane menulis inf. n. شِعْر (juga شَعْر dan شَعَر) untuk شَعَرَ بِهِ, “mengetahui dan menyadari”.',
			kindEvidence: verb('شعر-1'),
			senseIndex: 1,
			sources: [verb('شعر-1'), L(1048)],
			confidence: 'medium'
		},
		{
			id: 'shar-shir',
			lemma: 'شِعْر',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'pengetahuan; (kemudian) syair; puisi',
			link: 'Lane mencatat شِعْرٌ sebagai maṣdar شَعَرَ dan kata benda dengan arti pengetahuan, dengan contoh لَيْتَ شِعْرِى, “andai aku tahu”. Data kata kerja Wiktionary memuat شِعْر juga sebagai maṣdar شَعَرَ dengan arti menggubah syair. Ibnu Fāris mengaitkan penyair dengan ketanggapan.',
			note: 'Arti “syair” adalah arti kata kerja شَعَرَ yang terpisah menurut data kata kerja Wiktionary; hubungannya dengan arti “pengetahuan” dijelaskan Ibnu Fāris lewat sebutan penyair.',
			kindEvidence: L(1057),
			senseIndex: 1,
			sources: [L(1057), verb('شعر-2'), M2],
			confidence: 'high'
		},
		{
			id: 'shar-shair',
			lemma: 'شَاعِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penyair',
			link: 'Pelaku شَعَرَ. Lane mencatat شَاعِرٌ sebagai penyair, “disebut demikian karena kecerdasannya atau karena ia tahu yang tidak diketahui orang lain”. Ibnu Fāris menulis وسمي الشاعر لأنه يفطن لما لا يفطن له غيره. Data kata kerja Wiktionary mencatat شَاعِر sebagai isim fā‘il.',
			senseIndex: 1,
			sources: [L(1078), verb('شعر-2'), M2],
			confidence: 'high'
		},
		{
			id: 'shar-shiar',
			lemma: 'شِعَار',
			kind: 'belum-ditentukan',
			pattern: 'فِعَال',
			glossId: 'semboyan; tanda pengenal; (menurut Ibnu Fāris) pakaian yang menempel di badan',
			link: 'Ibnu Fāris menulis والشعار: الذي يتنادى به القوم في الحرب ليعرف بعضهم بعضا, “semboyan yang diserukan kaum dalam perang agar saling mengenal”, dan والشعار: ما ولي الجسد من الثياب, “pakaian yang menempel pada tubuh”. Lane mencatat شِعَارٌ sebagai tanda kaum dalam perang atau perjalanan, seruan untuk saling mengenal.',
			note: 'Ibnu Fāris menaruh dua arti itu di dua asal yang berbeda. Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 1,
			sources: [L(1071), M1, M2, W],
			confidence: 'high'
		},
		{
			id: 'shar-mashar',
			lemma: 'مَشْعَر',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat yang menjadi tanda; tempat mengetahui sesuatu',
			link: 'Lane mencatat مَشْعَرٌ sepadan dengan مَعْلَمٌ, tempat yang dikenal sebagai tanda, dan darinya tempat-tempat pelaksanaan manasik. Ibnu Fāris menulis ومشاعر الحج: مواضع المناسك, سميت بذلك لأنها معالم الحج.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			kindEvidence: L(1082),
			senseIndex: 1,
			sources: [L(1082), M2],
			confidence: 'high'
		},
		{
			id: 'shar-shairah',
			lemma: 'شَعِيرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'tanda; ciri pengenal',
			link: 'Lane mencatat شَعِيرَةٌ sebagai tanda, dan jamaknya شَعَائِر. Ibnu Fāris menulis والشعيرة: واحدة الشعائر, وهي أعلام الحج وأعماله, “satuan dari الشعائر, yaitu tanda-tanda dan amalan haji”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 1,
			sources: [L(1074), M2],
			confidence: 'high'
		},
		{
			id: 'shar-ashara',
			lemma: 'أَشْعَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi tahu; membuat seseorang tahu',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اشعرهُ sebagai “ia membuatnya tahu”, dengan contoh اشعرهُ بِالأَمْرِ, “ia memberitahunya perkara itu”. Data kata kerja Wiktionary memberi arti memberi tahu dan memberi informasi. Ibnu Fāris juga menulis أشعر فلان فلانا شرا, “ia menimpakan keburukan kepadanya”.',
			senseIndex: 1,
			sources: [L(1051), verb('أشعر-IV-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'shar-ishar',
			lemma: 'إِشْعَار',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberitahuan; pengumuman',
			link: 'Maṣdar أَشْعَرَ. Lane menulis (inf. n. إِشْعَارٌ) untuk اشعرهُ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV dengan arti pemberitahuan.',
			senseIndex: 1,
			sources: [L(1051), verb('أشعر-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'shar-tasaara',
			lemma: 'تَشَاعَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berpura-pura menjadi penyair',
			link: 'Bentuk VI (تَفَاعَلَ), selain bermakna timbal balik, sering menyatakan berpura-pura (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تشاعر sebagai “ia berpura-pura menjadi penyair padahal bukan”, dan مُتَشَاعِر untuk pelakunya. Data kata kerja Wiktionary memberi arti yang sama.',
			senseIndex: 1,
			sources: [L(1053), verb('تشاعر-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'shar-istasara',
			lemma: 'اِسْتَشْعَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'merasakan; menyadari',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di data kata kerja Wiktionary, merasakan dan menyadari, tidak jelas mengikuti arah itu. Lane mencatat استشعرت البَقَرَةُ untuk sapi yang melenguh kepada anaknya untuk mengetahui keadaannya, yaitu berusaha mengetahui.',
			senseIndex: 1,
			sources: [L(1054), verb('استشعر-X-1', true), W],
			confidence: 'medium'
		}
	]
};
