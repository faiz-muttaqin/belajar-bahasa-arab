import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sghr', 'صغر');
const L = (entry: number) => lane('u_S0', entry);

/** ص غ ر: sedikit atau kecil dan hina (قلة وحقارة) menurut Ibnu Fāris; akar ini memuat kecil, muda, menganggap kecil, dan merendahkan. */
export const sghr: RootFamily = {
	root: 'صغر',
	slug: 'sghr',
	core: {
		short: 'Sedikit atau kecil dan hina; dari situ kecil, muda, menganggap kecil, dan merendahkan.',
		id: 'Ibnu Fāris menyebut akar ص غ ر sebagai asal yang sahih yang menunjukkan قلة وحقارة, yaitu sedikit atau kecil dan hina. Contohnya الصِّغَر sebagai lawan الكِبَر, الصَّغِير sebagai lawan الكَبِير, dan الصَّاغِر, orang yang rela diperlakukan zalim (الراضي بالضيم). Lane memisahkan صِغَر untuk kekecilan tubuh dan usia dari صَغَارَة untuk kekecilan kedudukan. Wiktionary menggolongkannya sebagai terkait “kekecilan dan kemudaan”, dan mencatat ك ب ر sebagai lawannya. Dari makna ini bercabang kata untuk kecil, muda, membuat kecil, menganggap kecil, dan merendahkan atau menghinakan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'قِلَّةٌ وَحَقَارَةٌ',
		quotes: [
			maqayis(3, 290, 'صغر', 'الصاد والغين والراء أصل صحيح يدل على قلة وحقارة.'),
			maqayis(3, 290, 'صغر', 'والصاغر: الراضي بالضيم صغرا وصغارا.'),
			laneQuote('u_S0', 824, 'was, or became, small, or little'),
			wiktQuote('sghr', 'صغر', 'related to smallness and youngness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sghr-saghura',
			lemma: 'صَغُرَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi kecil; masih kanak-kanak',
			link: 'Kata kerja dasar akar ini, berpola فَعُلَ yang lazim untuk sifat. Lane mencatat arti menjadi kecil, dan untuk manusia belum balig. Lane juga mencatat arti kecil dalam kedudukan.',
			sources: [L(824), verb('صغر-1'), maqayisRef(3, 290, 'صغر'), w],
			confidence: 'high'
		},
		{
			id: 'sghr-saghghara',
			lemma: 'صَغَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuat kecil; merendahkan; mengubah kata menjadi bentuk kecil (taṣghīr)',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat kecil. Lane mencatat arti membuat kecil, merendahkan seseorang di mata orang lain, dan mengubah kata benda menjadi bentuk taṣghīr.',
			sources: [L(825), verb('صغر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'sghr-asghara',
			lemma: 'أَصْغَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengecilkan; merendahkan',
			link: 'Lane merujukkan bentuk IV (أَفْعَلَ) ke صَغَّرَ untuk arti membuat kecil, dan mencatat tanah yang menumbuhkan tanaman kecil. Ibnu Fāris menyebut أَصْغَرَتِ النَّاقَةُ untuk rintihan rindu unta betina yang rendah; Lane menambahkan bahwa rintihan itu kepada anaknya.',
			sources: [L(826), maqayisRef(3, 290, 'صغر'), verb('أصغر-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'sghr-tasaghara',
			lemma: 'تَصَاغَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'menjadi kecil; menjadi hina; merasa diri hina',
			link: 'Bentuk VI (تَفَاعَلَ) sering menyatakan menampakkan atau menjadikan diri demikian. Lane mencatat arti mengecil karena kehinaan atau rasa takut, menjadi hina, dan merasa diri tidak berarti.',
			sources: [L(827), w],
			confidence: 'medium'
		},
		{
			id: 'sghr-istasghara',
			lemma: 'اِسْتَصْغَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap kecil; menganggap hina atau masih muda',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan menganggap sesuatu demikian. Lane mencatat arti menganggap sesuatu kecil, atau hina, atau muda.',
			sources: [L(828), w],
			confidence: 'high'
		},
		{
			id: 'sghr-sighar',
			lemma: 'صِغَر',
			kind: 'masdar',
			pattern: 'فِعَل',
			verbForm: 1,
			glossId: 'kekecilan (ukuran dan usia)',
			link: 'Lane mencatat صِغَر sebagai maṣdar صَغُرَ, lawan كِبَر, untuk kekecilan tubuh dan usia.',
			kindEvidence: L(824),
			sources: [L(824), verb('صغر-1'), maqayisRef(3, 290, 'صغر'), w],
			confidence: 'high'
		},
		{
			id: 'sghr-saghaarah',
			lemma: 'صَغَارَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			verbForm: 1,
			glossId: 'kekecilan dalam kedudukan',
			link: 'Lane mencatat صَغَارَة sebagai maṣdar صَغُرَ untuk kekecilan dalam kedudukan atau martabat, berbeda dari صِغَر.',
			kindEvidence: L(824),
			sources: [L(824), verb('صغر-1'), w],
			confidence: 'medium'
		},
		{
			id: 'sghr-saghar',
			lemma: 'صَغَار',
			kind: 'masdar',
			pattern: 'فَعَال',
			verbForm: 1,
			glossId: 'kehinaan; kerendahan',
			link: 'Lane mencatat arti kehinaan, kerendahan, dan kecil dalam kedudukan. Ibnu Fāris memakainya pada الصَّاغِر, orang yang rela diperlakukan zalim (صُغْرًا وَصَغَارًا; harakat menurut Lane, karena salinan Maqāyīs yang dipakai tidak berharakat).',
			kindEvidence: verb('صغر-1'),
			sources: [L(829), L(824), verb('صغر-1'), maqayisRef(3, 290, 'صغر')],
			confidence: 'medium'
		},
		{
			id: 'sghr-tasghir',
			lemma: 'تَصْغِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengecilan; bentuk kecil suatu kata (taṣghīr)',
			link: 'Maṣdar dari صَغَّرَ. Lane menyebut تَصْغِير juga sebagai bentuk kecil kata benda, yang dipakai untuk menyatakan kecil, kasih sayang, dekat, atau celaan.',
			sources: [L(825), verb('صغر-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'sghr-istisghar',
			lemma: 'اِسْتِصْغَار',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'menganggap kecil; meremehkan',
			link: 'Maṣdar beraturan dari اِسْتَصْغَرَ; sumber yang dikutip mencatat kata kerjanya, bukan maṣdar ini secara tersendiri. Wiktionary mencantumkan arti menganggap kecil dan meremehkan untuk bentuk X akar ini.',
			sources: [L(828), w],
			confidence: 'medium'
		},
		{
			id: 'sghr-saghir',
			lemma: 'صَغِير',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'kecil; muda',
			link: 'Sifat yang melekat: kecil, lawan كَبِير. Lane mencatat arti kecil dalam tubuh, kedudukan, dan usia, dan untuk manusia anak yang belum balig. Jenisnya dipilih dari kandidat pola berdasarkan arti sifat itu.',
			kindEvidence: L(835),
			sources: [L(835), maqayisRef(3, 290, 'صغر'), w],
			confidence: 'high'
		},
		{
			id: 'sghr-saghirah',
			lemma: 'صَغِيرَة',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيلَة',
			glossId: 'kecil (bentuk perempuan); dosa kecil',
			link: 'Lane mencatat bentuk perempuan صَغِيرٌ memakai ة, dan صَغِيرَة yang dipakai untuk dosa sebagai kata benda dengan jamak صَغَائِر. Wiktionary mencatat arti dosa kecil dan kesalahan kecil.',
			awaitsUstadz: true,
			note: 'Arti “dosa kecil” dijelaskan hanya secara bahasa; penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: L(835),
			sources: [L(835), L(836), w],
			confidence: 'medium'
		},
		{
			id: 'sghr-asghar',
			lemma: 'أَصْغَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih kecil; paling kecil; lebih muda',
			link: 'Bentuk perbandingan dari “kecil”. Lane mencatat arti lebih kecil dan terkecil, dalam tubuh, kedudukan, dan usia, dengan bentuk perempuan صُغْرَى.',
			kindEvidence: L(839),
			sources: [L(839), w],
			confidence: 'high'
		},
		{
			id: 'sghr-saghir-fail',
			lemma: 'صَاغِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'hina; yang rela menerima kehinaan',
			link: 'Pelaku صَغُرَ dalam arti hina. Ibnu Fāris mengartikan الصَّاغِر sebagai orang yang rela diperlakukan zalim; Lane mencatat arti hina dan rela menerima kehinaan atau kezaliman.',
			sources: [L(838), verb('صغر-1'), maqayisRef(3, 290, 'صغر')],
			confidence: 'high'
		},
		{
			id: 'sghr-sughayyir',
			lemma: 'صُغَيِّر',
			kind: 'tashghir',
			pattern: 'فُعَيِّل',
			glossId: 'kecil (bentuk kecil dari صَغِير)',
			link: 'Lane mencatatnya sebagai bentuk taṣghīr dari صَغِير, jadi kata “kecil” yang dikecilkan lagi.',
			sources: [L(837), L(835)],
			confidence: 'medium'
		}
	]
};
