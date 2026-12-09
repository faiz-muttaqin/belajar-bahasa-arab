import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('lff', 'لفف');
const L = (entry: number) => lane('ul1', entry);
/** Ibnu Fāris menulis akar ganda ini dengan dua huruf: entrinya berjudul (لف). */
const M = maqayisRef(5, 207, 'لفف', 'لف');

/**
 * ل ف ف: melilit, membungkus. Akar ganda (huruf kedua dan ketiga sama): lema bertasydid diterima
 * validator tetapi wazannya tidak terbaca, jadi pola dilewati dan jenis ditetapkan lewat
 * kindEvidence atau dibiarkan belum ditentukan. Lane menulis akarnya لف, dan Maqāyīs
 * memberi judul entri (لف).
 */
export const lff: RootFamily = {
	root: 'لفف',
	slug: 'lff',
	core: {
		short:
			'Melilit: sesuatu melilit atau membelit pada sesuatu; terkait dengannya membungkus, pembungkus, dan yang terhimpun atau berbelit.',
		id: 'Ibnu Fāris menyebut akar ل ف (entrinya di Maqāyīs berjudul dua huruf; akar ل ف ف) sebagai asal yang sahih yang menunjukkan تلوي شيء على شيء, sesuatu melilit pada sesuatu. Contohnya لففت عمامتي على رأسي, aku melilitkan serbanku pada kepalaku, dan الألفاف, pepohonan yang saling melilit. Dari makna melilit ia mencantumkan juga orang yang kedua pahanya saling mendekat karena gemuk, seolah-olah saling melilit (الألف), dan orang yang lidahnya seolah melilit. Lane mencatat arti pertama kata kerja dasarnya sebagai melipat, atau lebih tepat membungkus atau menggulung, sesuatu pada sesuatu yang lain. Wiktionary menggolongkan akar ini sebagai terkait “berputar mengelilingi” (turning around). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَلَوِّي شَيْءٍ عَلَى شَيْءٍ',
		quotes: [
			maqayis(5, 207, 'لفف', 'اللام والفاء أصل صحيح يدل على تلوي شيء على شيء', 'لف'),
			laneQuote(
				'ul1',
				157,
				'He folded, or rather wrapped; folded up, or rather wrapped up, or rolled up, a thing in another thing.'
			),
			wiktQuote('lff', 'لفف', 'related to turning around')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'lff-laffa',
			lemma: 'لَفَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'melilit; membungkus; menggulung sesuatu pada sesuatu yang lain',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut لففت الشيء بالشيء لفا dan لففت عمامتي على رأسي, melilitkan sesuatu pada sesuatu. Lane mencatat arti pertama sebagai melipat, atau lebih tepat membungkus atau menggulung, sesuatu pada sesuatu yang lain. Ibnu Fāris juga menyebut ولففته حقه, aku menahan haknya.',
			kindEvidence: L(157),
			sources: [L(157), M, w],
			confidence: 'high',
			note: 'Wiktionary mencatat banyak arti untuk kata kerja dasar ini, antara lain melilit, memutar, membungkus, dan mengelilingi.'
		},
		{
			id: 'lff-laff',
			lemma: 'لَفّ',
			kind: 'masdar',
			verbForm: 1,
			glossId: 'hal melilit atau membungkus',
			link: 'Maṣdar kata kerja dasar. Ibnu Fāris memakai لفا pada لففت الشيء بالشيء لفا, dan halaman akar Wiktionary menulis لَفّ sebagai maṣdar kata kerja dasar. Lane mencatat juga istilah ilmu balāghah لَفٌّ وَنَشْرٌ (menurut TA).',
			kindEvidence: wikt('lff', 'لفف', 'bagian ar-verb forms, I-vn-head'),
			sources: [M, wikt('lff', 'لفف', 'bagian ar-verb forms, I-vn-head'), L(160)],
			confidence: 'high'
		},
		{
			id: 'lff-laffafa',
			lemma: 'لَفَّفَ',
			kind: 'fiil',
			verbForm: 2,
			glossId: 'membungkus; menyelimuti; membedong',
			link: 'Bentuk II. Data kata kerja Wiktionary mencatat arti membungkus, menyelubungi, mengelilingi, dan membedong (swaddle); halaman akar Wiktionary mencatat bentuk II dengan arti membungkus, menyelubungi, dan mengelilingi.',
			kindEvidence: verb('لفف-II-1', true),
			sources: [verb('لفف-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'lff-talfif',
			lemma: 'تَلْفِيف',
			kind: 'masdar',
			verbForm: 2,
			glossId: 'hal membungkus; pembungkusan',
			link: 'Maṣdar لَفَّفَ menurut data kata kerja Wiktionary.',
			kindEvidence: verb('لفف-II-1', true),
			sources: [verb('لفف-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'lff-talaffafa',
			lemma: 'تَلَفَّفَ',
			kind: 'fiil',
			verbForm: 5,
			glossId: 'membungkus diri; terbungkus',
			link: 'Bentuk V. Lane merujuk bentuk V ke bentuk VIII dan mencatat untuk اِلْتَفَّ, bersama تَلَفَّفَ: membungkus diri dengan pakaian (menurut KL dan PS). Data kata kerja dan halaman akar Wiktionary mencatat arti terbungkus atau membungkus diri.',
			kindEvidence: verb('تلفف-V-1', true),
			sources: [verb('تلفف-V-1', true), L(158), L(159), w],
			confidence: 'medium'
		},
		{
			id: 'lff-iltaffa',
			lemma: 'اِلْتَفَّ',
			kind: 'fiil',
			verbForm: 8,
			glossId: 'membungkus diri dengan pakaian; (tumbuhan) saling berbelit dan lebat',
			link: 'Bentuk VIII. Lane mencatat اِلْتَفَّ sebagai membungkus diri dengan pakaian, sama dengan اِشْتَمَلَ (menurut Miṣbāḥ), dan untuk tumbuhan: saling berbelit, satu bagian tersangkut pada yang lain, atau lebat. Ibnu Fāris memakai bentuk ini pada كأنه التف بهم, seolah ia melilit mereka, dan pada الألفاف: الشجر يلتف بعضه ببعض, pepohonan yang saling melilit. Wiktionary mencatat bentuk VIII dengan arti menggeliat, melilitkan diri, dan membelok.',
			kindEvidence: L(159),
			sources: [L(159), M, w],
			confidence: 'high'
		},
		{
			id: 'lff-lifafah',
			lemma: 'لِفَافَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'pembalut; pembungkus; selubung',
			link: 'Sesuatu yang membungkus. Lane mencatat لِفَافَة sebagai pembalut kaki atau telapak kaki dan sejenisnya (menurut Ṣiḥāḥ dan Qāmūs), dan juga sebagai selubung buah atau sekam dan sejenisnya, dengan jamak لَفَائِف. Wiktionary mencatat arti bedung atau pembungkus.',
			sources: [L(164), w],
			confidence: 'high',
			note: 'Jenis belum ditentukan karena pola فِعَالَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'lff-lafif',
			lemma: 'لَفِيف',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kumpulan orang yang terhimpun dari berbagai suku; yang terkumpul',
			link: 'Ibnu Fāris menyebut واللفيف: ما اجتمع من الناس من قبائل شتى, orang yang terhimpun dari berbagai suku. Dalam entri yang sama ia menyebut ومن لف لفهم, orang yang bergabung kepada suatu kaum, “seolah-olah ia melilit mereka”. Wiktionary mencatat arti terkumpul dan kelompok.',
			sources: [M, w],
			confidence: 'high',
			note: 'Jenis belum ditentukan karena pola فَعِيل ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'lff-lafifah',
			lemma: 'لَفِيفَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'seuntai rambut (menurut Lane); bedung, pembungkus (menurut Wiktionary)',
			link: 'Lane mencatat لَفِيفَة hanya sebagai seuntai rambut, خُصْلَة (menurut Ṣiḥāḥ). Wiktionary mencatat arti bedung atau pembungkus. Kedua arti itu berbeda; sumber tidak menjelaskan hubungan arti seuntai rambut dengan makna melilit.',
			sources: [L(165), w],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola فَعِيلَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'lff-malfuf',
			lemma: 'مَلْفُوف',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعُول',
			glossId: 'kubis',
			link: 'Halaman akar Wiktionary mendaftarkan مَلْفُوف di antara kata benda akar ini dengan arti kubis. Wiktionary tidak menjelaskan hubungannya; polanya مَفْعُول bisa dibaca “yang dikenai perbuatan”, tetapi sumber tidak menyatakannya.',
			sources: [w],
			register: 'msa',
			confidence: 'medium',
			note: 'Hanya Wiktionary yang mencatat kata ini; Lane dan Maqāyīs tidak memuatnya.'
		},
		{
			id: 'lff-milaff',
			lemma: 'مِلَفّ',
			kind: 'belum-ditentukan',
			glossId: 'berkas; map arsip',
			link: 'Halaman akar Wiktionary mendaftarkan مِلَفّ dengan arti “file”. Sumber tidak menjelaskan hubungannya dengan makna melilit atau membungkus.',
			register: 'msa',
			sources: [w],
			confidence: 'low',
			note: 'Hanya Wiktionary yang mencatat kata ini. Pelajaran juga memakai bentuk مَلَفّ (berharakat fatḥah); bentuk itu tidak tertulis di sumber akar ini, yang menulis مِلَفّ (kasrah).'
		},
		{
			id: 'lff-alaff',
			lemma: 'أَلَفّ',
			kind: 'belum-ditentukan',
			glossId:
				'orang yang kedua pahanya saling mendekat karena gemuk; orang yang tak fasih; orang yang berat dan lamban',
			link: 'Ibnu Fāris menyebut الألف: الذي تدانى فخذاه من سمنه, orang yang kedua pahanya saling mendekat karena gemuk, “seolah-olah keduanya melilit”; untuk orang yang tak fasih, ألف, “seolah lidahnya melilit”; dan untuk orang yang berat lagi lamban. Wiktionary mencatat arti berperawakan berat, lamban, dan gemuk.',
			sources: [M, w],
			confidence: 'medium',
			note: 'Teks Maqāyīs tanpa harakat; harakat أَلَفّ mengikuti Wiktionary. Jenis belum ditentukan karena polanya tidak dikenal pengklasifikasi.'
		},
		{
			id: 'lff-alfaf',
			lemma: 'أَلْفَاف',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَال',
			glossId: 'pepohonan yang saling berbelit dan lebat',
			link: 'Ibnu Fāris menyebut الألفاف: الشجر يلتف بعضه ببعض, pepohonan yang sebagian melilit sebagian lainnya, dan mengutip satu ayat Al-Qur’an untuk kata ini. Lane mencatat untuk اِلْتَفَّ arti lebat dan rapat bagi kumpulan pohon.',
			sources: [M, L(159)],
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Ibnu Fāris mengutip ayat Al-Qur’an untuk kata ini; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz. Pola أَفْعَال adalah pola jamak; jenis belum ditentukan.'
		}
	]
};
