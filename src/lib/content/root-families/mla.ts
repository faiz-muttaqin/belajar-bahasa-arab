import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('mla', 'ملء');
const L = (entry: number) => lane('um0', entry);

/**
 * م ل ء: memenuhi, penuh. Akar berhamzah (ء): pola ditulis eksplisit, tidak dibaca dari lema.
 * Salinan Maqāyīs yang dipakai proyek tidak memuat entri akar ini, jadi sumbernya Wiktionary
 * (halaman Appendix dan data kata kerja) dan Lane. Lane menulis akarnya ملأ.
 */
export const mla: RootFamily = {
	root: 'ملء',
	slug: 'mla',
	core: {
		short:
			'Memenuhi: mengisi sesuatu sampai penuh; terkait dengannya penuh, takaran sepenuh, dan, secara kiasan, memuaskan mata.',
		id: 'Wiktionary menggolongkan akar م ل ء sebagai terkait “mengisi” (filling) dan mencatat dua kata kerja dasar: مَلَأَ, “mengisi”, dan مَلُؤَ, “terisi” (to be filled). Lane (yang menulis akarnya ملأ) memberi arti pertama مَلَأَ sebagai mengisi sebuah wadah; مِلْء adalah takaran yang dimuat wadah bila penuh, dan مَلْآن berarti penuh. Lane mencatat juga arti kiasan, seperti مَلَأَ العَيْنَ, memuaskan mata dengan keindahan rupa, dan menjadi penuh oleh amarah. Beberapa kata lain akar ini, seperti مَلَأ (majelis, para pemuka) dan مَلِيء (kaya, dapat dipercaya), dicatat Lane tanpa uraian lengkap tentang hubungannya dengan makna mengisi; hanya satu keterangan, dari TA, tentang مُلَآء (jamak مَلِيء dalam arti para pemuka): dinamai demikian karena kaya akan hal yang diperlukan. Salinan Maqāyīs yang dipakai di sini tidak memuat entri akar ini, sehingga inti bersandar pada Wiktionary dan Lane. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْمَلْء',
		quotes: [
			laneQuote('um0', 728, 'He filled (K;) a vessel &c.'),
			wiktQuote('mla', 'ملء', 'Related to filling')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mla-mala',
			lemma: 'مَلَأَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengisi; memenuhi',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti pertama: mengisi sebuah wadah; ia juga mencatat arti kiasan مَلَأَ العَيْنَ, memuaskan mata dengan keindahan rupa. Data kata kerja Wiktionary mencatat arti mengisi dan memuaskan (hati).',
			sources: [L(728), verb('ملأ-1'), w],
			confidence: 'high'
		},
		{
			id: 'mla-mal',
			lemma: 'مَلْء',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'hal mengisi; pengisian',
			link: 'Maṣdar مَلَأَ. Lane menulis inf. n. مَلْءٌ (menurut Ṣiḥāḥ dan Qāmūs), bersama مَلْأَةٌ dan مِلْأَةٌ; halaman akar Wiktionary mendaftarkan مَلْء pertama di antara maṣdar kata kerja dasar.',
			kindEvidence: L(728),
			sources: [L(728), verb('ملأ-1'), wikt('mla', 'ملء', 'bagian ar-verb forms, I-vn-head')],
			confidence: 'high'
		},
		{
			id: 'mla-mil',
			lemma: 'مِلْء',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'sepenuh; takaran yang dimuat sebuah wadah bila penuh',
			link: 'Lane mencatat مِلْء sebagai jumlah yang dimuat wadah bila penuh (menurut Ṣiḥāḥ dan Qāmūs), dengan contoh حَجَرٌ مِلْءُ الكَفِّ, batu sepenuh telapak tangan, dan أَعْطِهِ مِلْأَهُ, “berilah (cangkir) itu isi sepenuhnya”.',
			sources: [L(736)],
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Jenis belum ditentukan karena pola فِعْل ambigu dan Lane tidak menyebutnya maṣdar. Kata ini muncul dalam bacaan shalat; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'mla-mali',
			lemma: 'مَالِئ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mengisi; (kiasan) orang berwibawa yang rupanya memuaskan mata',
			link: 'Pelaku مَلَأَ menurut data kata kerja Wiktionary. Lane mencatat مَالِئ dalam arti kiasan (menurut TA): orang berwibawa yang penampilannya memuaskan mata, sejalan dengan مَلَأَ العَيْنَ.',
			kindEvidence: verb('ملأ-1'),
			sources: [verb('ملأ-1'), L(745)],
			confidence: 'high'
		},
		{
			id: 'mla-mamluu',
			lemma: 'مَمْلُوء',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diisi; penuh',
			link: 'Lane mencatat مَمْلُوءٌ sebagai partisip pasif مَلَأَ, “yang diisi” (menurut Ṣiḥāḥ); data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif.',
			sources: [L(747), verb('ملأ-1')],
			confidence: 'high'
		},
		{
			id: 'mla-malan',
			lemma: 'مَلْآن',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَان',
			glossId: 'penuh',
			link: 'Lane mencatat مَلْآنٌ (menurut Ṣiḥāḥ dan Qāmūs), muannas مَلْآنَة dan مَلْأَى, “penuh”, untuk wadah dan sejenisnya; secara kiasan مَلْآنٌ مِنَ الكَرَمِ, penuh kedermawanan. Halaman akar Wiktionary mendaftarkannya.',
			sources: [L(744), w],
			confidence: 'high',
			note: 'Jenis belum ditentukan karena pola فَعْلَان ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'mla-imtala',
			lemma: 'اِمْتَلَأَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi penuh; terisi',
			link: 'Bentuk VIII. Lane mencatat اِمْتَلَأَ untuk wadah yang menjadi penuh, dan secara kiasan untuk orang yang dipenuhi amarah (تملّأ غَيْظًا dan امتلأ). Halaman akar Wiktionary memuat bentuk VIII untuk kata kerja مَلُؤَ.',
			sources: [L(734), L(732), w],
			confidence: 'high'
		},
		{
			id: 'mla-tamalla',
			lemma: 'تَمَلَّأَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi penuh; kenyang',
			link: 'Bentuk V. Lane mencatat تملّأ مِنَ الطَّعَامِ وَالشَّرَابِ, menjadi penuh dengan makanan dan minuman (menurut Ṣiḥāḥ), dan secara kiasan تملّأ غَيْظًا, menjadi penuh dengan amarah. Data kata kerja Wiktionary mencatat arti menjadi penuh.',
			sources: [L(732), verb('تملأ-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mla-amlaa',
			lemma: 'أَمْلَأَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memenuhi; (kiasan) menarik busur sepenuhnya',
			link: 'Bentuk IV. Data kata kerja Wiktionary mencatat arti mengisi. Lane mencatat arti kiasan أَمْلَأَ النَّزْعَ فِى قَوْسِهِ, menarik busurnya sepenuh-penuhnya (menurut Ṣiḥāḥ dan Qāmūs).',
			sources: [verb('أملأ-IV-1', true), L(731)],
			confidence: 'high'
		},
		{
			id: 'mla-malla',
			lemma: 'مَلَّأَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengisi; melakukan sesuatu sampai batasnya',
			link: 'Bentuk II. Lane mencatat ملّأ sebagai bentuk lain مَلَأَ, “mengisi”, dengan maṣdar تَمْلِئَة, dan ملّأ فُرُوجَ فَرَسِهِ, memacu kudanya secepat-cepatnya dalam lari ḥuḍr (menurut TA). Data kata kerja Wiktionary mencatat arti mengisi atau mengerjakan sesuatu sampai batas akhir.',
			sources: [L(729), L(728), verb('ملأ-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'mla-malaa',
			lemma: 'مَالَأَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membantu dan menyetujui seseorang dalam suatu urusan',
			link: 'Bentuk III. Lane mencatat مالأهُ عَلَى الأَمْرِ: ia membantunya dan sependapat dengannya untuk melakukan urusan itu. Lane juga mencatat تَمَالَؤُوا عَلَى الأَمْرِ (bentuk VI): mereka sepakat atau bersekongkol untuk melakukan urusan itu. Sumber tidak menjelaskan hubungan arti ini dengan makna mengisi; data kata kerja Wiktionary mencatat arti membantu, mendukung, dan berpihak pada.',
			sources: [L(730), L(733), verb('مالأ-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mla-mumalaah',
			lemma: 'مُمَالَأَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'hal membantu dan bersepakat dengan seseorang dalam suatu urusan',
			link: 'Maṣdar مَالَأَ. Lane menulis inf. n. مُمَالَأَةٌ (menurut Ṣiḥāḥ); data kata kerja Wiktionary mendaftarkannya sebagai maṣdar bentuk III dengan arti membantu atau mendukung.',
			sources: [L(730), verb('مالأ-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'mla-mumtali',
			lemma: 'مُمْتَلِئ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang penuh; yang terisi',
			link: 'Pelaku اِمْتَلَأَ, yang menurut Lane berarti menjadi penuh; arti “yang penuh” diturunkan dari kata kerja itu. Lane hanya mencatat ungkapan شَابٌّ مُمْتَلِئٌ, yang ia artikan dalam kurung siku: pemuda pada puncak usianya.',
			sources: [L(749), L(734)],
			confidence: 'medium'
		},
		{
			id: 'mla-mala-assembly',
			lemma: 'مَلَأ',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'majelis; para pembesar; pemuka',
			link: 'Lane mencatat مَلَأٌ sebagai majelis (menurut Ibnu al-A‘rābī, Ṣiḥāḥ, dan Qāmūs) dan para pembesar atau pemuka (menurut Qāmūs), serta sebagai watak, yaitu watak yang kaya sifat yang diperlukan (menurut Tahdhīb). Hubungannya dengan makna mengisi tidak diuraikan. Keterangan TA di entri مَلِيء, bahwa para pemuka dinamai demikian karena kaya akan hal yang diperlukan, adalah tentang مُلَآء (jamak مَلِيء), kata lain.',
			sources: [L(737), L(742)],
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Kata ini juga muncul sebagai istilah dalam bacaan keagamaan; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'mla-malii',
			lemma: 'مَلِيء',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kaya; mampu; atau dapat dipercaya',
			link: 'Lane mencatat مَلِيء (menurut Ṣiḥāḥ dan Qāmūs) sebagai orang kaya, atau orang yang dapat dipercaya (menurut Ṣiḥāḥ), atau yang mampu dan dapat dipercaya dalam melunasi utang. Lane mencatat juga مَلُؤَ, “menjadi kaya”, dengan maṣdar مَلَاءَة dan مَلَاء; halaman akar Wiktionary mencatat dua maṣdar itu untuk kata kerja مَلُؤَ, “terisi”. Sumber tidak menjelaskan lebih jauh hubungan kaya dengan makna mengisi.',
			note: 'Halaman akar Wiktionary hanya disebut untuk maṣdar مَلَاءَة dan مَلَاء; lema مَلِيء tidak tertulis di halaman itu, jadi halaman itu tidak dijadikan sumber cabang.',
			sources: [L(742), L(728), L(740)],
			confidence: 'medium'
		},
		{
			id: 'mla-mulaah',
			lemma: 'مُلَاءَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId:
				'kain yang dililitkan pada badan (sejenis izār); (kiasan) pilek karena terlalu kenyang',
			link: 'Lane mencatat مُلَآءَة (menurut TA) sebagai sehelai kain yang dililitkan pada badan, sama dengan إِزَار, dan (secara kiasan, menurut Ṣiḥāḥ dan Qāmūs) sebagai pilek, زُكَام, yang menurut Asās disebabkan kekenyangan. Lane tidak menjelaskan mengapa kain itu bernama demikian.',
			sources: [L(743)],
			confidence: 'low',
			note: 'Arti kain tidak dijelaskan hubungannya dengan makna mengisi; hanya arti pilek yang disebut Lane sebagai akibat kekenyangan.'
		}
	]
};
