import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt } from './sources.js';

const L = (entry: number) => lane('ub0', entry);
const M = maqayisRef(1, 327, 'بيع');
const W = wikt('bya', 'بيع');

/**
 * ب ي ع: menjual, dan menurut Ibnu Fāris juga membeli (kedua arah jual beli). Akar lemah (huruf
 * kedua ي): wazan ditulis eksplisit, tidak dibaca dari lema. Sumber: halaman Appendix Wiktionary,
 * artikel Lane (ub0), Maqāyīs, dan data kata kerja Wiktionary.
 */
export const bya: RootFamily = {
	root: 'بيع',
	slug: 'bya',
	core: {
		short:
			'Menjual dan membeli: tukar-menukar harta, dan dari situ pembeli, penjual, dan janji setia.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد) dengan makna بيع الشيء, yaitu menjual sesuatu, dan menambahkan bahwa pembelian kadang juga disebut بيع, “maknanya satu”; ia mencontohkan بعت الشيء بيعا dan أبعته untuk menawarkan sesuatu untuk dijual. Lane mencatat بَاعَهُ dengan dua arti yang berlawanan, “ia menjualnya” dan “ia membelinya”, dan menyebut arti pokok بَيْع sebagai tukar-menukar harta. Halaman Appendix Wiktionary merangkum akar ini sebagai kata yang berkaitan dengan menjual. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'بَيْعُ الشَّيْءِ',
		quotes: [
			maqayis(1, 327, 'بيع', 'الباء والياء والعين أصل واحد، وهو بيع الشيء، وربما سمي الشرى بيعا'),
			laneQuote('ub0', 2147, 'has two contr. significacations: He sold it: and he bought it')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'bya-baa',
			lemma: 'بَاعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjual; (juga) membeli',
			link: 'Kata kerja dasar akar ini. Lane mencatat بَاعَهُ (مضارع يَبِيعُ) dengan dua arti yang berlawanan: “ia menjualnya” dan “ia membelinya”; Ibnu Fāris menulis بعت الشيء بيعا dan mengatakan pembelian kadang juga disebut بيع. Data kata kerja Wiktionary memberi arti menjual.',
			sources: [L(2147), verb('باع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'bya-bay',
			lemma: 'بَيْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'penjualan; jual beli; tukar-menukar harta',
			link: 'Maṣdar بَاعَ. Lane menulis inf. n. بَيْعٌ untuk بَاعَهُ dan menjelaskan arti pokoknya sebagai tukar-menukar harta; secara kiasan ia berarti akad jual beli, dan juga barang yang dijual atau dibeli (jamak بُيُوع).',
			kindEvidence: L(2147),
			sources: [L(2154), L(2147), verb('باع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'bya-mabi',
			lemma: 'مَبِيع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dijual; yang dibeli (barang jualan)',
			link: 'Pasif بَاعَ. Lane mencatat مَبِيعٌ sebagai “yang dijual, dan yang dibeli”, dan juga sebagai maṣdar yang menyimpang (bentuk teraturnya مَبَاعٌ). Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl بَاعَ.',
			sources: [L(2162), verb('باع-1'), W],
			confidence: 'high'
		},
		{
			id: 'bya-baii',
			lemma: 'بَائِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penjual; (juga) pembeli',
			link: 'Pelaku بَاعَ. Lane mencatat بَائِعٌ sebagai “yang menjual, dan yang membeli”, dengan arti menjual lebih terang bila kata ini dipakai tanpa keterangan; jamaknya بَاعَةٌ. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(2161), verb('باع-1')],
			confidence: 'high'
		},
		{
			id: 'bya-bayyaa',
			lemma: 'بَيَّاع',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'penjual (yang banyak menjual atau membeli); pedagang',
			link: 'Lane mencatat بَيَّاعٌ sebagai orang yang banyak menjual atau membeli, dan halaman Appendix Wiktionary mencantumkannya dengan arti “penjual”. Pola فَعَّال pada umumnya menyatakan yang banyak atau menjadikan perbuatan itu pekerjaannya (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(2160),
			sources: [L(2160), W],
			confidence: 'high'
		},
		{
			id: 'bya-bayaah',
			lemma: 'بَيَاعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَة',
			glossId: 'barang dagangan',
			link: 'Lane mencatat بَيَاعَةٌ sebagai barang dagangan (kutipan Lth, Ṣiḥāḥ, Qāmūs), dengan jamak بِيَاعَاتٌ, sebagaimana بَيْعٌ juga dapat berarti barang yang dijual.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2158)],
			confidence: 'medium'
		},
		{
			id: 'bya-bayah',
			lemma: 'بَيْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'janji setia; pengukuhan akad dengan menjabat tangan',
			link: 'Lane mencatat بَيْعَةٌ sebagai satu kali jual beli, lalu sebagai jabat tangan dua pihak yang berakad untuk meneguhkan jual beli, dan dari situ janji setia dan ketaatan (مُبَايَعَة). Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Penjelasan keagamaan atau kenegaraan tentang janji setia tidak dibahas di sini. Jenis tidak ditetapkan oleh sumber.',
			awaitsUstadz: true,
			sources: [L(2155), W],
			confidence: 'high'
		},
		{
			id: 'bya-bayaa-iii',
			lemma: 'بَايَعَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berjual beli dengan seseorang; berjanji setia kepada seseorang',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menulis بَايَعْتُهُ sebagai bentuk dari البَيْع, dan بَايَعَا berarti keduanya saling menjual dan membeli. Data kata kerja Wiktionary memberi arti berjanji setia kepada seseorang dan membuat akad dengannya.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			sources: [L(2148), verb('بايع-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'bya-mubayaah',
			lemma: 'مُبَايَعَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'jual beli timbal balik; pengambilan janji setia',
			link: 'Maṣdar بَايَعَ. Lane menulis inf. n. مُبَايَعَةٌ dan بِيَاعٌ untuk بَايَعْتُهُ, dan menyebut مُبَايَعَة dalam penjelasan بَيْعَة sebagai tindakan berjanji setia.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			kindEvidence: L(2148),
			sources: [L(2148), L(2155), verb('بايع-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'bya-abaaa-iv',
			lemma: 'أَبَاعَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menawarkan untuk dijual',
			link: 'Ibnu Fāris menulis فإن عرضته للبيع قلت أبعته, “bila engkau menawarkannya untuk dijual, engkau berkata أبعته”. Lane menyebut اباعهُ sebagai ragam dialek yang tampaknya hanya berarti menjual, atau menawarkan untuk dijual. Data kata kerja Wiktionary memberi arti menawarkan untuk dijual. Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti menawarkan sesuai dengan arah itu.',
			sources: [L(2147), verb('أباع-IV-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'bya-tabayaa-vi',
			lemma: 'تَبَايَعَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berjual beli; bertransaksi',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menulis تَبَايَعَا sebagai “keduanya saling menjual dan membeli”, dan data kata kerja Wiktionary memberi arti bertransaksi.',
			sources: [L(2148), L(2150), verb('تبايع-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'bya-tabayu',
			lemma: 'تَبَايُع',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'jual beli timbal balik; transaksi',
			link: 'Maṣdar تَبَايَعَ. Lane menyebut التَّبَايُعُ sebagai bentuk dari البَيْع yang sama artinya dengan المُبَايَعَة, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk VI.',
			sources: [L(2148), verb('تبايع-VI-1', true)],
			confidence: 'high'
		},
		{
			id: 'bya-ibtaa',
			lemma: 'اِبْتَاعَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'membeli',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti membeli (untuk diri sendiri) sejalan. Lane mencatat ابتاعهُ sebagai “ia membelinya”, sama dengan بَاعَهُ dalam arti membeli. Data kata kerja Wiktionary memberi arti membeli.',
			sources: [L(2147), verb('ابتاع-VIII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'bya-mubtaa',
			lemma: 'مُبْتَاع',
			kind: 'belum-ditentukan',
			glossId: 'yang dibeli; pembeli',
			link: 'Lane menjelaskan مُبْتَاعٌ dengan merujuk مَبِيع, dan menyebutnya sepadan dengan مَبِيعٌ dalam arti “yang dibeli”. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il dan isim maf‘ūl اِبْتَاعَ.',
			note: 'Bentuk isim fā‘il dan isim maf‘ūl bentuk VIII sama (مُبْتَاع), sehingga jenisnya tidak ditetapkan di sini.',
			sources: [L(2162), L(2164), verb('ابتاع-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'bya-inbaa',
			lemma: 'اِنْبَاعَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'laku terjual; mudah dijual',
			link: 'Bentuk VII (اِنْفَعَلَ) pada umumnya menyatakan akibat atau “menjadi” dari perbuatan bentuk I (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat اِنْبَاعَ sebagai “ia laku dijual; mudah terjual”, seperti pasif بَاعَهُ. Data kata kerja Wiktionary memberi arti “dijual”.',
			sources: [L(2151), verb('انباع-VII-1', true), W],
			confidence: 'high'
		}
	]
};
