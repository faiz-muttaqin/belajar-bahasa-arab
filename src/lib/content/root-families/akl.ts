import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_A0', entry);
const M1 = maqayisRef(1, 122, 'ءكل', 'أكل');
const M3 = maqayisRef(1, 124, 'ءكل', 'أكل');
const W = wikt('akl', 'ءكل');

/**
 * أ ك ل (Wiktionary: ء ك ل): makan. Ibnu Fāris menyebut satu kata pokok dengan arti التنقص
 * (berkurang, terkikis), dan cabangnya banyak. Akar berhamzah: wazan ditulis eksplisit; Lane menulis
 * akar ini tanpa tanda hamza.
 */
export const akl: RootFamily = {
	root: 'ءكل',
	slug: 'akl',
	core: {
		short:
			'Makan: memakan, apa yang dimakan, memberi makan, dan (kiasan) menggerogoti atau mengikis.',
		id: 'Ibnu Fāris menyebut akar أ ك ل sebagai bab yang banyak cabangnya, dengan satu kata pokok yang artinya التنقص, berkurang atau terkikis; kemudian ia menguraikan الأكل (makan), الأكلة (sekali makan), الأكول (yang banyak makan), المأكل (yang dimakan, seperti المطعم), الأكيل (teman makan), dan arti kiasan seperti الأكال (gatal), ائتكلت النار (api berkobar), dan بأسنانه أكل, giginya aus. Lane mencatat أَكَلَهُ sebagai “ia memakannya” (makanan), dengan maṣdar أَكْل dan مَأْكَل, dan menguraikan juga arti kiasan menggerogoti dan mengikis. Halaman Appendix Wiktionary memberi dua baris makna: berkaitan dengan makanan dan makan, dan, dari situ, berkaitan dengan menggerogoti, karat, dan gatal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'التَّنَقُّصُ',
		quotes: [
			maqayis(
				1,
				122,
				'ءكل',
				'الهمزة والكاف واللام باب تكثر فروعه، والأصل كلمة واحدة، ومعناها التنقص',
				'أكل'
			),
			maqayis(1, 122, 'ءكل', 'ويقال: رجل أكول كثير الأكل', 'أكل'),
			laneQuote('u_A0', 1053, 'He asked, or begged, of him to assign to him the thing'),
			wiktQuote('akl', 'ءكل', 'related to food and eating')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'akl-akala',
			lemma: 'أَكَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'makan; memakan; (kiasan) menghabiskan',
			link: 'Kata kerja dasar akar ini. Lane mencatat أَكَلَهُ (مضارع يَأْكُلُ) sebagai “ia memakannya”, yaitu makanan. Data kata kerja Wiktionary memberi arti makan, menghabiskan (sumber daya), dan menggerogoti atau mengikis.',
			sources: [L(1047), verb('أكل-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-akl',
			lemma: 'أَكْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'makan; perbuatan makan',
			link: 'Maṣdar أَكَلَ. Lane menulis inf. n. أَكْلٌ dan مَأْكَلٌ untuk أَكَلَهُ; Ibnu Fāris mengutip الخليل bahwa الأكل معروف, “makan itu sudah dikenal”.',
			kindEvidence: L(1047),
			sources: [L(1047), verb('أكل-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-akil',
			lemma: 'آكِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang makan; pemakan',
			link: 'Pelaku أَكَلَ. Lane mencatat آكِلٌ sebagai “yang makan, atau pemakan”, jamaknya أَكَلَة, dan data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(1073), verb('أكل-1')],
			confidence: 'high'
		},
		{
			id: 'akl-maakul',
			lemma: 'مَأْكُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimakan',
			link: 'Pasif أَكَلَ. Data kata kerja Wiktionary mencatat مَأْكُول sebagai isim maf‘ūl, dan Lane menyamakannya dengan أَكِيل, “yang dimakan”.',
			sources: [L(1082), verb('أكل-1')],
			confidence: 'high'
		},
		{
			id: 'akl-maakal',
			lemma: 'مَأْكَل',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat atau waktu makan; makanan',
			link: 'Lane mencatat مَأْكَلٌ sebagai maṣdar أَكَلَ dan juga tempat dan waktu makan. Ibnu Fāris menulis والمأكل ما يؤكل كالمطعم, “المأكل ialah yang dimakan, seperti المطعم”. Halaman Appendix mencantumkannya dengan arti tempat atau waktu makan.',
			kindEvidence: L(1076),
			sources: [L(1076), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-ukul',
			lemma: 'أُكُل',
			kind: 'belum-ditentukan',
			pattern: 'فُعُل',
			glossId: 'yang dimakan; buah (hasil)',
			link: 'Lane mencatat أُكُلٌ (dan أُكْلٌ, bentuk ringkasnya) sebagai “yang dimakan”. Halaman Appendix Wiktionary memberi arti “makanan; buah”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1057), W],
			confidence: 'high'
		},
		{
			id: 'akl-aklah',
			lemma: 'أَكْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sekali makan; satu kali makan hingga kenyang',
			link: 'Ibnu Fāris mengutip الخليل: الأكلة مرة, “الأكلة ialah satu kali”. Lane mencatat أَكْلَةٌ sebagai satu kali makan sampai kenyang; Halaman Appendix mencantumkannya sebagai “sebuah makanan”.',
			note: 'Lane dan Wiktionary tidak menyebutnya maṣdar tunggal secara jelas; jenis tidak ditetapkan.',
			sources: [L(1058), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-uklah',
			lemma: 'أُكْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'sesuap makanan',
			link: 'Ibnu Fāris menulis والأكلة اسم كاللقمة, “الأكلة ialah nama seperti suapan”. Lane mencatat أُكْلَةٌ sebagai sesuap makanan, dengan contoh أَكَلْتُ أُكْلَةً وَاحِدَةً, “aku makan satu suap”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1059), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-akul',
			lemma: 'أَكُول',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'yang banyak makan; rakus',
			link: 'Lane mencatat رَجُلٌ أَكُولٌ sebagai orang yang banyak makan, bersama أُكَلَة, أَكِيل, dan أَكَّال. Ibnu Fāris menulis ويقال: رجل أكول كثير الأكل. Pola فَعُول pada umumnya menyatakan yang kuat atau banyak melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(1067),
			sources: [L(1067), M1, W],
			confidence: 'high'
		},
		{
			id: 'akl-akkala',
			lemma: 'أَكَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi makan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat أَكَّلَ (maṣdar تَأْكِيل) sebagai “ia membuatnya makan sesuatu”, dan data kata kerja Wiktionary memberi arti memberi makan. Artinya sejalan dengan arah itu.',
			sources: [L(1048), verb('أكل-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'akl-akala-iii',
			lemma: 'آكَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'makan bersama seseorang',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan bersama atau diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat آكلهُ (maṣdar مُؤَاكَلَة) sebagai “ia makan bersamanya”, dan data kata kerja Wiktionary memberi arti makan bersama.',
			sources: [L(1049), verb('آكل-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'akl-akila',
			lemma: 'أَكِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'terkikis; aus; menggerogoti',
			link: 'Lane mencatat أَكَلٌ sebagai maṣdar أَكِلَ, dengan contoh فِى أَسْنَانِهِ أَكَلٌ, “gigi-giginya aus karena usia”, dan أَكِلٌ sebagai partisipnya. Ibnu Fāris menulis وبأسنانه أكل أي متأكلة, “giginya aus”. Data kata kerja Wiktionary memberi arti terkikis (to erode).',
			sources: [L(1055), verb('أكل-2'), M3, W],
			confidence: 'high'
		},
		{
			id: 'akl-ukal',
			lemma: 'أُكَال',
			kind: 'belum-ditentukan',
			pattern: 'فُعَال',
			glossId: 'pengikisan atau pembusukan anggota tubuh; gatal',
			link: 'Lane mencatat أُكَالٌ secara kiasan sebagai pembusukan atau pengikisan anggota tubuh atau luka, karena bagian-bagiannya saling memakan. Ibnu Fāris menulis والأكال: الحكاك, “الأكال ialah gatal”, dan halaman Appendix mencantumkannya untuk unta betina yang gatal.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1065), M3, W],
			confidence: 'high'
		},
		{
			id: 'akl-taakkala',
			lemma: 'تَأَكَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'terkikis; berkobar; habis termakan',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تأكّل untuk pedang, perak yang meleleh, dan petir yang berkilau, dan Ibnu Fāris menulis والجمرة تتأكل, “bara berkobar”. Data kata kerja Wiktionary memberi arti habis termakan dan terkikis.',
			sources: [L(1051), verb('تأكل-V-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'akl-iktakala',
			lemma: 'اِئْتَكَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berkobar (api); mengikis',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Ibnu Fāris menulis ويقال: ائتكلت النار إذا اشتد التهابها, “api itu berkobar kuat”, dan ائتكل الرجل إذا اشتد غضبه. Data kata kerja Wiktionary memberi arti mengikis.',
			sources: [L(1052), verb('ائتكل-VIII-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'akl-istaakala',
			lemma: 'اِسْتَأْكَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta diberi sebagai nafkah; (kiasan) merampas harta orang lemah',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat استأكلهُ الشَّىْءَ sebagai “ia memintanya menetapkan sesuatu sebagai nafkah atau makanannya”, dan secara kiasan يَسْتَأْكِلُ الضُّعَفَآءَ, “ia mengambil dan menghabiskan harta orang lemah”.',
			sources: [L(1053), W],
			confidence: 'high'
		}
	]
};
