import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_0', entry);
const M = maqayisRef(2, 362, 'ذهب');
const W = wikt('dhhb', 'ذهب');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ذ ه ب: menurut Ibnu Fāris satu asal yang menunjuk pada keindahan dan kemilau (emas) dan satu asal
 * lain, perginya sesuatu. Akar sehat: wazan dibaca dari lema.
 */
export const dhhb: RootFamily = {
	root: 'ذهب',
	slug: 'dhhb',
	core: {
		short: 'Dua asal: emas (keindahan dan kemilau) dan pergi (perginya sesuatu).',
		id: 'Ibnu Fāris menyebut akar ini sebagai asal kecil (أصيل) yang menunjuk pada حسن ونضارة, keindahan dan kesegaran: الذهب, emas, dan semua yang disepuh dengannya (مذهب); ia menyebut الذهبة, hujan lebat, sebagai bagian bab ini karena dengannya bumi dan tumbuhan menjadi segar. Ia menambahkan bahwa tersisa asal lain: ذهاب الشيء, perginya sesuatu, مضيه: ذهب يذهب ذهابا وذهوبا. Lane mencatat ذَهَبَ sebagai pergi, dan ذَهَب sebagai emas, dan مَذْهَب sebagai tempat atau waktu pergi, jalan, dan, kiasan, keyakinan atau ajaran. Halaman Appendix Wiktionary memberi dua baris makna: berkaitan dengan pergi, dan berkaitan dengan emas. Karena Ibnu Fāris memisahkan dua asal, cabang di bawah diberi nomor asal menurut urutannya: Asal ke-1 untuk emas dan keindahan, Asal ke-2 untuk pergi. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'حُسْنٌ وَنَضَارَةٌ، وَذَهَابُ الشَّيْءِ',
		senses: ['emas; keindahan dan kemilau', 'pergi; perginya sesuatu'],
		quotes: [
			maqayis(2, 362, 'ذهب', 'الذال والهاء والباء أصيل يدل على حسن ونضارة'),
			maqayis(2, 362, 'ذهب', 'وبقي أصل آخر، وهو ذهاب الشيء: مضيه'),
			laneQuote('u_0', 545, 'He gilded it; did it over with gold'),
			wiktQuote('dhhb', 'ذهب', 'related to going'),
			wiktQuote('dhhb', 'ذهب', 'related to gold')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dhhb-dhahab-emas',
			lemma: 'ذَهَب',
			kind: 'isim-jamid',
			glossId: 'emas',
			link: 'Asal ke-1. Ibnu Fāris menulis الذهب معروف, “emas itu dikenal”, dan menyebut semua yang disepuh emas sebagai مذهب. Lane mencatat ذَهَبٌ sebagai kata dengan arti yang sudah dikenal, emas, dan sinonim تِبْر menurut beberapa ahli; satuannya ذَهَبَة.',
			kindEvidence: L(548),
			senseIndex: 0,
			sources: [L(548), M, W],
			confidence: 'high'
		},
		{
			id: 'dhhb-dhihbah',
			lemma: 'ذِهْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'hujan (lebat)',
			link: 'Ibnu Fāris menulis فأما الذهبة فمطر جود, “adapun الذهبة ialah hujan lebat”, dan menaruhnya dalam bab emas karena hujan membuat bumi dan tumbuhan segar. Lane mencatat ذِهْبَةٌ sebagai hujan, atau hujan lemah, atau hujan deras.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(550), M],
			confidence: 'high'
		},
		{
			id: 'dhhb-dhahhaba',
			lemma: 'ذَهَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyepuh dengan emas',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat ذهّبهُ (maṣdar تَذْهِيب) sebagai “ia menyepuhnya dengan emas”, dan data kata kerja Wiktionary memberi arti menyepuh emas. Artinya sejalan dengan arah itu.',
			senseIndex: 0,
			sources: [L(545), verb('ذهب-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhhb-mudhahhab',
			lemma: 'مُذَهَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang disepuh emas',
			link: 'Pasif ذَهَّبَ. Lane menyamakan مُذَهَّبٌ dengan مُذْهَبٌ, “disepuh atau dilapisi emas”, dan Ibnu Fāris menulis وكل شيء مموه بذهب فهو مذهب. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl bentuk II.',
			kindEvidence: verb('ذهب-II-1', true),
			senseIndex: 0,
			sources: [L(557), L(560), verb('ذهب-II-1', true), M],
			confidence: 'high'
		},
		{
			id: 'dhhb-dhahabi',
			lemma: 'ذَهَبِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعَلِيّ',
			glossId: 'keemasan; dari emas',
			link: 'Nisbah dari ذَهَب. Halaman Appendix Wiktionary mencantumkannya dengan arti “keemasan” sebagai kata turunan akar ini.',
			note: 'Hanya dari Wiktionary; Lane dan Ibnu Fāris tidak menguraikannya.',
			kindEvidence: W,
			senseIndex: 0,
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'dhhb-dhahaba',
			lemma: 'ذَهَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'pergi; berlalu; hilang',
			link: 'Kata kerja dasar asal ke-2. Lane mencatat ذَهَبَ (مضارع يَذْهَبُ) sebagai pergi atau berlalu. Ibnu Fāris menulis ذهب يذهب ذهابا وذهوبا. Data kata kerja Wiktionary memberi arti pergi, meninggalkan, dan menghilang.',
			senseIndex: 1,
			sources: [L(543), verb('ذهب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'dhhb-dhahab-masdar',
			lemma: 'ذَهَاب',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'kepergian; perjalanan pergi',
			link: 'Maṣdar ذَهَبَ. Lane menulis inf. n. ذَهَابٌ (juga ذُهُوبٌ dan مَذْهَبٌ) untuk ذَهَبَ. Halaman Appendix Wiktionary mencantumkannya sebagai maṣdar bentuk I dengan arti perjalanan atau keberangkatan.',
			kindEvidence: L(543),
			senseIndex: 1,
			sources: [L(543), verb('ذهب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'dhhb-dhahib',
			lemma: 'ذَاهِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang pergi; yang berlalu',
			link: 'Pelaku ذَهَبَ. Lane mencatat ذَاهِبٌ sebagai “pergi, berjalan, atau berlalu”, dan data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			senseIndex: 1,
			sources: [L(555), verb('ذهب-1'), W],
			confidence: 'high'
		},
		{
			id: 'dhhb-madhhab',
			lemma: 'مَذْهَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat atau waktu pergi; jalan; (kiasan) aliran atau ajaran',
			link: 'Lane mencatat مَذْهَبٌ sebagai maṣdar ذَهَبَ, tempat dan waktu pergi, dan jalan yang dilalui; secara kiasan jalan atau cara bertindak, dan keyakinan atau ajaran. Halaman Appendix Wiktionary memberi arti “mazhab, ajaran, jalan”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Lane menandai arti “ajaran” sebagai arti kiasan.',
			kindEvidence: L(556),
			senseIndex: 1,
			sources: [L(556), W],
			confidence: 'high'
		},
		{
			id: 'dhhb-adhhaba',
			lemma: 'أَذْهَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menghilangkan; menyingkirkan',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Data kata kerja Wiktionary memberi arti membuat pergi, menghilangkan, dan menyingkirkan. Lane menyebut اذهبهُ (maṣdar إِذْهَاب) juga dalam arti menyepuh dengan emas.',
			note: 'Arti “menyepuh” dicatat Lane dan Wiktionary untuk bentuk ini; ia dekat dengan asal pertama.',
			sources: [L(545), verb('أذهب-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhhb-idhhab',
			lemma: 'إِذْهَاب',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penghilangan; penyingkiran',
			link: 'Maṣdar أَذْهَبَ. Lane menulis inf. n. إِذْهَابٌ untuk اذهبهُ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV.',
			sources: [L(545), verb('أذهب-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'dhhb-mudhhab',
			lemma: 'مُذْهَب',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang disepuh emas; (jamak مَذَاهِب, menurut Lane) kulit atau tali yang disepuh emas',
			link: 'Lane mencatat مُذْهَبٌ sebagai “disepuh atau dilapisi emas”, dan sebagai bentuk tunggal مَذَاهِب, yang menurut Lane berarti kulit bersepuh emas, tali bersepuh emas, atau kain berhias. مَذَاهِب di sini bukan jamak مَذْهَب, “aliran”, yang kata lain. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl bentuk IV (menyepuh).',
			kindEvidence: verb('أذهب-IV-2', true),
			senseIndex: 0,
			sources: [L(557), verb('أذهب-IV-2', true)],
			confidence: 'medium'
		}
	]
};
