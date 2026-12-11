import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('us0', entry);
const M = maqayisRef(3, 102, 'سمع');
const W = wikt('smaa', 'سمع');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * س م ع: mendengar. Menurut Ibnu Fāris satu asal: إيناس الشيء بالأذن, menyadari sesuatu lewat telinga.
 * Akar sehat: wazan dibaca dari lema.
 */
export const smaa: RootFamily = {
	root: 'سمع',
	slug: 'smaa',
	core: {
		short:
			'Mendengar: menyadari sesuatu lewat telinga; dari situ pendengaran, yang didengar, dan nama baik.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد), yaitu إيناس الشيء بالأذن, menyadari sesuatu lewat telinga, bagi manusia dan setiap yang bertelinga: سمعت الشيء سمعا. Ia menambahkan السمع yang berarti الذكر الجميل (nama baik, ketenaran: ذهب سمعه في الناس), المسمعة sebagai penyanyi perempuan, dan المسمع, “seperti telinga bagi timba”, yaitu gelang tempat tali; ia mencatat السمع yang berarti anak serigala dari hyena sebagai kata yang menyimpang. Lane mencatat سَمِعَهُ sebagai “ia mendengarnya”, dengan maṣdar سَمْع, سِمْع, dan سَمَاع. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan mendengar. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِينَاسُ الشَّيْءِ بِالْأُذُنِ',
		quotes: [
			maqayis(3, 102, 'سمع', 'السين والميم والعين أصل واحد، وهو إيناس الشيء بالأذن'),
			maqayis(3, 102, 'سمع', 'والسمع: الذكر الجميل'),
			laneQuote('us0', 2283, 'He heard it'),
			wiktQuote('smaa', 'سمع', 'related to hearing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'smaa-samia',
			lemma: 'سَمِعَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'mendengar',
			link: 'Kata kerja dasar akar ini. Lane mencatat سَمِعَهُ (مضارع يَسْمَعُ) sebagai “ia mendengarnya”. Ibnu Fāris menulis سمعت الشيء سمعا. Data kata kerja Wiktionary memberi arti mendengar, mendengar tentang, dan mendengar dari.',
			sources: [L(2283), verb('سمع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'smaa-sam',
			lemma: 'سَمْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pendengaran; perbuatan mendengar',
			link: 'Maṣdar سَمِعَ. Lane menulis inf. n. سَمْعٌ (juga سِمْعٌ dan سَمَاعٌ) untuk سَمِعَهُ, dan halaman Appendix Wiktionary mencantumkannya sebagai maṣdar dan kata benda “pendengaran”. Ibnu Fāris menulis والسمع: الذكر الجميل untuk arti lain, nama baik.',
			kindEvidence: L(2283),
			sources: [L(2290), L(2283), verb('سمع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'smaa-samaa',
			lemma: 'سَمَاع',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'pendengaran; kabar yang didengar; mendengarkan',
			link: 'Lane menyebut سَمَاعٌ sebagai maṣdar سَمِعَ dan sepadan dengan سَمْع, dan juga sepadan dengan إِسْمَاع. Ibnu Fāris menulis ويقال سماع بمعنى استمع, “سماع dengan arti mendengarkan”. Halaman Appendix mencantumkan سَمَاع sebagai maṣdar bentuk I.',
			kindEvidence: L(2283),
			sources: [L(2300), L(2283), verb('سمع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'smaa-samiu',
			lemma: 'سَامِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mendengar',
			link: 'Pelaku سَمِعَ. Lane mencatat سَامِعٌ sebagai “mendengar, mendengarkan”, sepadan dengan سَمِيعٌ, seperti عَالِمٌ dengan عَلِيمٌ. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(2307), verb('سمع-1'), W],
			confidence: 'high'
		},
		{
			id: 'smaa-samiu-sifat',
			lemma: 'سَمِيع',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'yang mendengar (dengan baik)',
			link: 'Lane menyebut سَمِيعٌ sepadan dengan سَامِعٌ, dan mengutip Az bahwa ia, seperti عَلِيمٌ dan قَدِيرٌ, kebanyakan berarti yang mendengar. Halaman Appendix Wiktionary memberi arti “Yang Maha Mendengar (bagi Allah)”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' السَّمِيع juga salah satu nama Allah.',
			kindEvidence: L(2307),
			sources: [L(2307), L(2302), W],
			confidence: 'high'
		},
		{
			id: 'smaa-masmu',
			lemma: 'مَسْمُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang didengar',
			link: 'Pasif سَمِعَ. Data kata kerja Wiktionary mencatat مَسْمُوع sebagai isim maf‘ūl, dan Lane memuat مَسْمُوعَات, “hal-hal yang didengar”.',
			sources: [verb('سمع-1'), L(2316)],
			confidence: 'medium'
		},
		{
			id: 'smaa-sumah',
			lemma: 'سُمْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'nama baik; reputasi; (agar didengar orang)',
			link: 'Ibnu Fāris menulis والسمع: الذكر الجميل, “nama baik”, dan قد ذهب سمعه في الناس, “namanya sudah tersebar”. Lane mencatat سُمْعَةٌ sepadan dengan تَسْمِيع, dengan contoh فَعَلَهُ رِئَآءً وَسُمْعَةً, “ia melakukannya agar dilihat dan didengar orang”. Halaman Appendix Wiktionary memberi arti “reputasi”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2293), M, W],
			confidence: 'high'
		},
		{
			id: 'smaa-masmau',
			lemma: 'مَسْمَع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat mendengar; jangkauan pendengaran',
			link: 'Lane mencatat مَسْمَعٌ sebagai tempat orang mendengar, dengan contoh هُوَ مِنِّى بِمَرْأًى وَمَسْمَعٍ, “ia ada di tempat aku melihat dan mendengarnya”, dan juga salah satu maṣdar سَمِعَ.',
			kindEvidence: L(2311),
			sources: [L(2311), L(2283)],
			confidence: 'medium'
		},
		{
			id: 'smaa-mismau',
			lemma: 'مِسْمَع',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'alat pendengar; (timba) gelang tempat tali',
			link: 'Lane mencatat مِسْمَعٌ sebagai alat pendengaran, dan secara kiasan gelang di tengah timba (غَرْب) tempat tali supaya timba seimbang, “karena dibandingkan dengan telinga”. Ibnu Fāris menulis والمسمع: كالأذن للغرب. مِفْعَل pada umumnya nama alat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(2314),
			sources: [L(2314), M],
			confidence: 'high'
		},
		{
			id: 'smaa-musmiah',
			lemma: 'مُسْمِعَة',
			kind: 'isim-fail',
			pattern: 'مُفْعِلَة',
			verbForm: 4,
			glossId: 'penyanyi perempuan',
			link: 'Ibnu Fāris menulis والمسمعة: المغنية, “penyanyi perempuan”. Lane mencatat مُسْمِعَةٌ sebagai penyanyi perempuan, dan secara bentuk ia bentuk perempuan isim fā‘il أَسْمَعَ, “yang memperdengarkan”.',
			kindEvidence: verb('أسمع-IV-1', true),
			sources: [L(2313), M],
			confidence: 'high'
		},
		{
			id: 'smaa-sammaa',
			lemma: 'سَمَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memperdengarkan; membuat orang mendengar',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menyebut تَسْمِيع (maṣdar سمّع) sepadan dengan إِسْمَاع, “membuat orang mendengar”. Data kata kerja Wiktionary memberi arti memperdengarkan, melafalkan, dan mencemarkan nama. Artinya sejalan dengan arah itu.',
			sources: [L(2284), verb('سمع-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'smaa-asmaa',
			lemma: 'أَسْمَعَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memperdengarkan; memberi tahu',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اسمعهُ (maṣdar إِسْمَاع) sebagai “ia membuatnya mendengar” dan “ia memberitahunya”. Data kata kerja Wiktionary memberi arti memperdengarkan dan memberi tahu.',
			sources: [L(2285), verb('أسمع-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'smaa-tasammaa',
			lemma: 'تَسَمَّعَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mencuri dengar; menyimak diam-diam',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau melakukan dengan upaya (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menulis تَسَمَّعَ (juga اِسَّمَّعَ) sepadan dengan سَمِعَ. Data kata kerja Wiktionary memberi arti menyimak, mendengarkan, dan mencuri dengar.',
			sources: [L(2286), verb('تسمع-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'smaa-tasamaa',
			lemma: 'تَسَامَعَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling mendengar kabar; terdengar luas',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تسامع بِهِ النَّاسُ sebagai “orang-orang mendengar tentangnya satu dari yang lain”. Data kata kerja Wiktionary memberi arti diketahui orang.',
			sources: [L(2287), verb('تسامع-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'smaa-istamaa',
			lemma: 'اِسْتَمَعَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mendengarkan; menyimak',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang dilakukan dengan sungguh atau mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menyebut اِسْتَمَعَ sepadan dengan سَمِعَ, dan Ibnu Fāris menulis ويقال سماع بمعنى استمع. Data kata kerja Wiktionary memberi arti mendengarkan dengan seksama.',
			sources: [L(2288), verb('استمع-VIII-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'smaa-sammaah',
			lemma: 'سَمَّاعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّالَة',
			glossId: 'alat dengar (stetoskop, pengeras suara, headphone)',
			link: 'Halaman Appendix Wiktionary memberi arti “stetoskop; pengeras suara; headphone; earpiece”. Lane memuat سَمَّاعَةٌ hanya sebagai salah satu sifat telinga yang peka mendengar, dalam daftar sifat أُذُنٌ.',
			note: 'Arti alat adalah arti masa kini dari Wiktionary; Lane mencatat arti telinga yang peka. Jenis tidak ditetapkan.',
			register: 'msa',
			sources: [W, L(2307)],
			confidence: 'low'
		}
	]
};
