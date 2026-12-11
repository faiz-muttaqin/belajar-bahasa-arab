import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_E0', entry);
const M1 = maqayisRef(4, 205, 'عبد');
const M2 = maqayisRef(4, 206, 'عبد');
const M3 = maqayisRef(4, 207, 'عبد');
const W = wikt('abd', 'عبد');

/**
 * ع ب د: menurut Ibnu Fāris dua asal yang sahih, kerendahan dan ketundukan (hamba, ibadah) serta
 * kekuatan dan kegeraman. Akar sehat: wazan dibaca dari lema. Kata ibadah dijelaskan secara bahasa
 * dan menunggu ustadz.
 */
export const abd: RootFamily = {
	root: 'عبد',
	slug: 'abd',
	core: {
		short: 'Dua asal: kerendahan dan ketundukan (hamba, ibadah), serta kekuatan dan kegeraman.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal yang sahih (أصلان صحيحان) yang seolah berlawanan. Asal ke-1 menunjuk pada kelunakan dan kerendahan (لين وذل): العبد, hamba atau milik tuannya, عبد يعبد عبادة untuk beribadah kepada Allah, تعبد, المتعبد, dan hewan atau jalan yang sudah dijinakkan atau dilalui (المعبد). Asal ke-2 menunjuk pada kekerasan dan kekuatan (شدة وغلظ): العبدة, kekuatan dan kekokohan, dan العبد sebagai rasa jijik atau marah. Lane memuat arti pertama sebagai arti pokok (budak, penyembah) dan عَبِدَ sebagai marah atau menolak karena gengsi. Halaman Appendix Wiktionary memberi tiga baris makna: bekerja dan melayani, beribadah, dan ketaatan atau ketergantungan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'لِينٌ وَذُلٌّ، وَشِدَّةٌ وَغِلَظٌ',
		senses: [
			'kerendahan dan ketundukan: hamba, ibadah',
			'kekuatan dan kekerasan: kekokohan, rasa jijik atau marah'
		],
		quotes: [
			maqayis(4, 205, 'عبد', 'العين والباء والدال أصلان صحيحان، كأنهما متضادان'),
			maqayis(4, 205, 'عبد', 'فالأول العبد، وهو المملوك'),
			laneQuote('u_E0', 49, 'A male slave'),
			wiktQuote('abd', 'عبد', 'related to obedience, dependence')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'abd-abada',
			lemma: 'عَبَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'beribadah kepada; menyembah; mengabdi kepada',
			link: 'Kata kerja dasar asal ke-1. Lane mencatat عَبَدَ ٱللّٰهَ (مضارع يَعْبُدُ) sebagai beribadah, atau taat dengan rendah hati kepada Allah, dan kata kerja ini dipakai dalam arti itu hanya bila objeknya Allah, tuhan palsu, atau setan. Ibnu Fāris menulis عبد يعبد عبادة dan menyatakannya hanya untuk yang menyembah Allah.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(42), verb('عبد-1'), M2, W],
			confidence: 'high'
		},
		{
			id: 'abd-ibadah',
			lemma: 'عِبَادَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'ibadah; pengabdian; ketaatan yang disertai kerendahan',
			link: 'Maṣdar عَبَدَ. Lane mencatat عِبَادَةٌ sebagai ibadah atau pengabdian keagamaan, dan ketaatan yang disertai kerendahan atau ketundukan; menurut kutipan Lane arti pokok عُبُودِيَّة ialah kerendahan dan ketundukan.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			kindEvidence: L(65),
			senseIndex: 0,
			sources: [L(65), verb('عبد-1')],
			confidence: 'high'
		},
		{
			id: 'abd-ubudiyyah',
			lemma: 'عُبُودِيَّة',
			kind: 'belum-ditentukan',
			glossId: 'keadaan sebagai budak; perhambaan',
			link: 'Lane mencatat عُبُودِيَّةٌ sebagai keadaan atau kedudukan budak, dan juga dengan arti عِبَادَة. Data kata kerja Wiktionary memuatnya sebagai salah satu maṣdar عَبَدَ.',
			note: 'Pola فُعُولِيَّة tidak dikenal pengklasifikasi; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(68), verb('عبد-1')],
			confidence: 'high'
		},
		{
			id: 'abd-abd',
			lemma: 'عَبْد',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'budak; hamba; manusia sebagai hamba Penciptanya',
			link: 'Lane mencatat عَبْدٌ sebagai budak laki-laki (lawan حُرّ), juga hamba atau penyembah Allah, dan manusia karena ia dimiliki dan dipelihara Penciptanya. Ibnu Fāris menulis فالأول العبد وهو المملوك, “yang pertama ialah العبد, yaitu yang dimiliki”, dengan jamak العبيد, dan menjelaskan bahwa orang umum membedakan عباد الله dari العبيد yang dimiliki.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa. Lane menyebut عَبْد semula sifat yang dipakai sebagai kata benda; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(49), M1, W],
			confidence: 'high'
		},
		{
			id: 'abd-abid',
			lemma: 'عَابِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang beribadah; penyembah',
			link: 'Pelaku عَبَدَ. Lane mencatat عَابِدٌ sebagai orang yang beribadah atau taat dengan rendah hati kepada Allah, dan secara luas juga penyembah selain Allah; dalam entri عَبِدٌ Lane mencatat عَابِد yang jarang dipakai dengan arti marah atau jijik. Ibnu Fāris mengutip pendapat sebagian ahli bahasa bahwa عابد (tunggal) dan عبد (jamak) seperti خادم dan خدم.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(72), verb('عبد-1'), M2, W],
			confidence: 'high'
		},
		{
			id: 'abd-mabud',
			lemma: 'مَعْبُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang disembah',
			link: 'Pasif عَبَدَ menurut data kata kerja Wiktionary, dan halaman Appendix mencantumkannya sebagai kata turunan akar ini.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 0,
			sources: [verb('عبد-1'), W],
			confidence: 'medium'
		},
		{
			id: 'abd-ubayd',
			lemma: 'عُبَيْد',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'hamba kecil; juga nama diri',
			link: 'Lane menyebut عُبَيْدٌ sebagai bentuk kecil (taṣghīr) dari عَبْد, dan juga nama diri. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Lane juga mencatat عُبَيْد sebagai nama padang pasir yang tidak berair; itu bukan arti yang dibahas di sini.',
			senseIndex: 0,
			sources: [L(64), W],
			confidence: 'medium'
		},
		{
			id: 'abd-abbada',
			lemma: 'عَبَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjadikan hamba; memperbudak; menjinakkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat عبّدهُ sebagai menjadikannya budak, dan data kata kerja Wiktionary memberi arti memperbudak. Lane juga mencatat مُعَبَّد untuk unta yang dijinakkan. Artinya sejalan dengan arah itu.',
			senseIndex: 0,
			sources: [L(43), verb('عبد-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'abd-muabbad',
			lemma: 'مُعَبَّد',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dijinakkan; (jalan) yang sudah dilalui dan rata',
			link: 'Ibnu Fāris menulis والمعبد: الذلول, “yang jinak”, untuk unta, dan الطريق المعبد وهو المسلوك المذلل, “jalan yang dilalui dan telah dilunakkan”, serta mengaitkannya dengan asal pertama yang menunjukkan kerendahan. Lane mencatat مُعَبَّد untuk unta yang dijinakkan atau diolesi aspal.',
			kindEvidence: verb('عبد-II-1', true),
			senseIndex: 0,
			sources: [M2, L(77), verb('عبد-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'abd-taabbada',
			lemma: 'تَعَبَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengkhususkan diri beribadah; menjadikan diri hamba',
			link: 'Lane mencatat تعبّد sebagai ia menjadi atau menjadikan dirinya hamba Allah dan mengkhususkan diri pada amal ibadah. Ibnu Fāris menulis تعبد يتعبد تعبدا, bahwa المتعبد ialah yang menyendiri dalam ibadah, dan تعبد فلان فلانا berarti memperlakukannya seperti budak walau ia merdeka. Data kata kerja Wiktionary memberi arti memperbudak dan mengabdikan diri kepada Allah.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(45), verb('تعبد-V-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'abd-taabbud',
			lemma: 'تَعَبُّد',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'pemusatan diri dalam ibadah',
			link: 'Maṣdar تَعَبَّدَ. Ibnu Fāris menulis تعبد يتعبد تعبدا, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk V.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			senseIndex: 0,
			sources: [verb('تعبد-V-1', true), M2],
			confidence: 'high'
		},
		{
			id: 'abd-istabada',
			lemma: 'اِسْتَعْبَدَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memperbudak; menjadikan seseorang budak',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber, menjadikan seseorang budak, dekat dengan “memperlakukan sebagai”, bukan dengan “meminta”. Ibnu Fāris menulis واستعبدت فلانا: اتخذته عبدا, “aku menjadikannya budak”. Lane memasukkan اِسْتَعْبَدَ ke bagian عبّدهُ, “menjadikannya budak”.',
			senseIndex: 0,
			sources: [M2, L(43), verb('استعبد-X-1', true), W],
			confidence: 'high'
		},
		{
			id: 'abd-mabad',
			lemma: 'مَعْبَد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat ibadah',
			link: 'Lane mencatat مُتَعَبَّدٌ dan مَعْبَدٌ sebagai tempat yang diperuntukkan bagi ibadah atau amal kebaktian; dalam entri lain Lane menyebut مَعْبَد juga sebagai salah satu maṣdar عَبَدَ.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			kindEvidence: L(79),
			senseIndex: 0,
			sources: [L(79), L(74), W],
			confidence: 'medium'
		},
		{
			id: 'abd-abida',
			lemma: 'عَبِدَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'marah; merasa jijik atau enggan karena gengsi',
			link: 'Kata kerja dari asal ke-2. Lane mencatat عَبِدَ (مضارع يَعْبَدُ, maṣdar عَبَدٌ) sebagai marah, juga menolak atau merasa hina untuk melakukan sesuatu, dengan contoh syair al-Farazdaq yang memuat أَعْبَدُ أَنْ أَهْجُوَ كُلَيْبًا. Ibnu Fāris menyebut العبد di sini sebagai seperti الأنف dan الحمية, “rasa jijik dan gengsi”, dan menulis هو يعبد لهذا الأمر, “ia jijik atau marah terhadap urusan ini”.',
			senseIndex: 1,
			sources: [L(42), L(52), M3],
			confidence: 'high'
		},
		{
			id: 'abd-abadah',
			lemma: 'عَبَدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'kekuatan dan kekokohan; rasa jijik atau marah',
			link: 'Ibnu Fāris menulis والأصل الآخر العبدة وهي القوة والصلابة, “asal yang lain ialah العبدة, yaitu kekuatan dan kekokohan”, dengan contoh ثوب له عبدة, “kain yang tebal dan kuat”. Lane mencatat عَبَدَةٌ sebagai rasa jijik atau marah karena sesuatu yang memalukan, dan juga kekuatan, dengan contoh مَا لِثَوْبِكَ عَبَدَةٌ, “kainmu tidak kuat”.',
			note: 'Ejaan harakat عَبَدَة mengikuti Lane (عَبَدَةٌ); Ibnu Fāris tidak diberi harakat di salinan digital. Jenis tidak ditetapkan.',
			senseIndex: 1,
			sources: [L(54), M2],
			confidence: 'high'
		}
	]
};
