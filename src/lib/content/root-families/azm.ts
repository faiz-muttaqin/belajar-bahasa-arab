import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('azm', 'عظم');
const L = (entry: number) => lane('u_E0', entry);
const M = () => maqayisRef(4, 355, 'عظم');

/**
 * ع ظ م: besar dan kuat. Kata keagamaan (العَظِيم, عَظَمَة) hanya dijelaskan secara bahasa dan
 * menunggu tinjauan ustadz.
 */
export const azm: RootFamily = {
	root: 'عظم',
	slug: 'azm',
	core: {
		short: 'Besar dan kuat; dari situ agung, membesarkan, bagian terbesar, dan tulang.',
		id: 'Ibnu Fāris menyebut akar ع ظ م sebagai satu asal yang sahih: ia menunjukkan كِبَر وَقُوَّة (besar dan kuat). Contohnya عَظُمَ يَعْظُمُ, أَعْظَمْتُهُ وَاسْتَعْظَمْتُهُ (aku menganggapnya besar di mataku), مُعْظَم الشَّيْء (bagian terbanyak dari sesuatu), عَظَمَة الذِّرَاع (bagian tebal lengan bawah), dan العَظِيمَة (malapetaka yang berat). Ia juga memasukkan العَظْم (tulang) dan menulis bahwa tulang dinamai demikian karena kekuatan dan kerasnya. Lane mengutip al-Iṣbahānī bahwa عَظُمَ pada mulanya berarti besar pada tulangnya, lalu dipakai secara kiasan untuk apa pun yang besar. Wiktionary mencatat “terkait keagungan” dan menaruh عَظْم (tulang) di antara kata turunan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'كِبَرٌ وَقُوَّةٌ',
		quotes: [
			maqayis(4, 355, 'عظم', 'العين والظاء والميم أصل واحد صحيح يدل على كبر وقوة'),
			laneQuote('u_E0', 2048, 'primarily signifies He was, or became, great in his bone'),
			wiktQuote('azm', 'عظم', 'related to greatness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'azm-azuma',
			lemma: 'عَظُمَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'besar; menjadi besar; agung',
			link: 'Arti pokok akar ini: menjadi besar. Lane mencatatnya sebagai كَبُرَ, besar pada panjang, lebar, dan tebalnya, lalu kiasan “besar dalam kedudukan atau martabat”. Lane juga mengutip al-Iṣbahānī bahwa arti awalnya adalah besar pada tulangnya.',
			sources: [L(2048), verb('عظم-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azzama',
			lemma: 'عَظَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membesarkan; menghormati; memuliakan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya besar. Lane, dalam kurung siku, memberi “ia membuatnya besar”, lalu dari situ “ia menghormati atau memuliakannya”, dengan maṣdar تَعْظِيم. Ibnu Fāris menulis وَعَظَّمْتُهُ أَنَا.',
			sources: [L(2049), verb('عظم-II-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azama',
			lemma: 'أَعْظَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menganggap besar; membesarkan',
			link: 'Ibnu Fāris menulis bahwa bila sesuatu tampak besar di matamu, engkau berkata أَعْظَمْتُهُ atau اسْتَعْظَمْتُهُ. Lane menyamakan أَعْظَمَهُ dengan عَظَّمَهُ dan اسْتَعْظَمَهُ. Wiktionary mencatat “membuat lebih besar” dan “menganggap besar”.',
			sources: [L(2050), L(2049), L(2053), M(), w],
			confidence: 'medium'
		},
		{
			id: 'azm-tazzama',
			lemma: 'تَعَظَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'membesar-besarkan diri; bersikap sombong',
			link: 'Bentuk V (تَفَعَّلَ) umumnya bermakna menampakkan atau menjadikan diri demikian. Lane mencatat “ia menampakkan dirinya besar”, lalu “ia membesarkan diri, bersikap angkuh”. Wiktionary mencatat “bersikap sombong, membanggakan diri”.',
			sources: [L(2051), w],
			confidence: 'medium'
		},
		{
			id: 'azm-taazama',
			lemma: 'تَعَاظَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'membesar; menjadi gawat; bersikap sombong',
			link: 'Bentuk VI (تَفَاعَلَ) dapat menyatakan makin menjadi demikian atau menampakkan diri demikian. Data kata kerja Wiktionary mencatat “menjadi sombong” dan “bertambah besar, bertambah parah”. Lane menyamakannya dengan تَعَظَّمَ dalam arti bersikap sombong.',
			sources: [L(2052), verb('تعاظم-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'azm-istazama',
			lemma: 'اِسْتَعْظَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap besar; menganggap luar biasa',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan menganggap sesuatu demikian. Lane mencatat “ia menganggap atau menilainya عَظِيم” dan, dalam arti lain, “ia mengambil bagian terbesarnya”. Ibnu Fāris menulis أَعْظَمْتُهُ وَاسْتَعْظَمْتُهُ untuk sesuatu yang tampak besar di mata.',
			sources: [L(2053), verb('استعظم-X-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azm',
			lemma: 'عَظْم',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'tulang',
			link: 'Ibnu Fāris memasukkan العَظْم ke dalam asal ini dan menulis bahwa tulang dinamai demikian karena kekuatan dan kerasnya. Lane mencatatnya sebagai tulang hewan yang berdaging, dengan jamak عِظَام dan أَعْظُم. Wiktionary memasukkannya dalam daftar turunan.',
			kindEvidence: L(2054),
			sources: [L(2054), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azamah',
			lemma: 'عَظَمَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'kebesaran; keagungan; sikap membesar-besarkan diri; bagian tebal lengan bawah',
			link: 'Lane mencatat arti “membesar-besarkan diri, kesombongan” untuk manusia, yang umumnya tercela, dan “bagian tebal lengan bawah”. Ibnu Fāris juga menulis عَظَمَة الذِّرَاع: مُسْتَغْلَظُهَا. Wiktionary mencatat “keagungan, kesombongan”. Wiktionary mendaftarkannya sebagai maṣdar bentuk I. Di Lane عَظَمَة hanya tercatat sebagai maṣdar عَظَمَ, “memukul seseorang pada tulangnya”, bukan maṣdar عَظُمَ; karena itu jenisnya belum ditetapkan.',
			awaitsUstadz: true,
			note: 'Lane juga mencatat pemakaian kata ini sebagai sifat bagi Allah. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [L(2058), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-izam',
			lemma: 'عِظَم',
			kind: 'masdar',
			pattern: 'فِعَل',
			glossId: 'kebesaran; ukuran besar',
			link: 'Maṣdar dari عَظُمَ. Lane mencatat عِظَم sebagai maṣdarnya dan menyebutnya lawan صِغَر (kecil). Ibnu Fāris menyebut العِظَم sebagai maṣdar sesuatu yang عَظِيم.',
			kindEvidence: L(2048),
			sources: [L(2048), verb('عظم-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azim',
			lemma: 'عَظِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'besar; agung; berat atau gawat',
			link: 'Sifat sesuatu yang memiliki sifat yang ditunjukkan kata kerja عَظُمَ. Lane mencatat “besar”, “besar dalam kedudukan atau martabat”, lawan حَقِير (remeh), dan arti “berat, sulit, menyusahkan”. Data Wiktionary mencatatnya sebagai partisip aktif عَظُمَ.',
			kindEvidence: L(2063),
			awaitsUstadz: true,
			note: 'Bentuk ber-al, العَظِيم, juga dikenal sebagai nama dalam daftar Asmaul Husna; Lane mencatat pemakaiannya bagi Allah sebagai sinonim الكَبِير. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [L(2063), verb('عظم-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azimah',
			lemma: 'عَظِيمَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'malapetaka besar; musibah berat',
			link: 'Ibnu Fāris menulis وَهِيَ العَظِيمَة: النَّازِلَة المُلِمَّة الشَّدِيدَة, “malapetaka yang menimpa dengan berat”. Lane mencatatnya sebagai “musibah atau kemalangan yang berat”. Wiktionary mencatat “malapetaka”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(2066), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-azam-tafdil',
			lemma: 'أَعْظَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih besar; paling besar',
			link: 'Bentuk lebih dari عَظِيم. Wiktionary mencatatnya dengan arti “lebih besar” di bawah عَظِيم. Hanya satu sumber yang dikutip dan Lane tidak memberi entri tersendiri.',
			kindEvidence: wikt('azm', 'عظم', 'daftar kata, أَعْظَم “greater”'),
			sources: [w],
			confidence: 'low'
		},
		{
			id: 'azm-muzam',
			lemma: 'مُعْظَم',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'bagian terbesar; sebagian besar',
			link: 'Ibnu Fāris menulis وَمُعْظَمُ الشَّيْءِ: أَكْثَرُهُ, “bagian terbanyak dari sesuatu”. Lane mencatatnya sebagai bagian yang lebih besar atau utama dari sesuatu. Wiktionary mencantumkannya sebagai partisip pasif bentuk IV dengan arti “sebagian besar, mayoritas”.',
			kindEvidence: wikt('azm', 'عظم', 'baris ar-verb forms, IV-pp'),
			sources: [L(2071), M(), w],
			confidence: 'high'
		},
		{
			id: 'azm-tazim',
			lemma: 'تَعْظِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengagungan; penghormatan',
			link: 'Maṣdar dari عَظَّمَ. Lane mencatat تَعْظِيم sebagai maṣdarnya, dalam arti membesarkan dan menghormati.',
			sources: [L(2049), verb('عظم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'azm-muazzam',
			lemma: 'مُعَظَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang diagungkan; yang dihormati',
			link: 'Yang dikenai perbuatan عَظَّمَ: yang dibesarkan atau dihormati. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk II. Halaman akar Wiktionary memberi arti “dimuliakan, diagungkan” dan, sebagai kata tersendiri, “bertulang; mengeras menjadi tulang”.',
			kindEvidence: verb('عظم-II-1', true),
			sources: [verb('عظم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'azm-azmi',
			lemma: 'عَظْمِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعْلِيّ',
			glossId: 'yang berkaitan dengan tulang',
			link: 'Kata bernisbah dari عَظْم, “yang berkaitan dengan tulang”. Lane mencatat عَظْمِيّ sebagai nama merpati yang condong putih, yang, menurut TA yang dikutip Lane, tampaknya dinisbahkan kepada tulang karena putihnya.',
			sources: [L(2060), w],
			confidence: 'medium'
		}
	]
};
