import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, wikt, wiktQuote } from './sources.js';

const w = wikt('mrr', 'مرر');
/** Lane menulis akar ini م ر (artikel um0 dengan 31 entri; artikel um1 dengan 2 entri tidak dipakai). */
const L = (entry: number) => lane('um0', entry);
/** Ibnu Fāris judul entri dua huruf (مر) untuk akar مرر. */
const M = (page: number) => maqayisRef(5, page, 'مرر', 'مر');

/**
 * م ر ر: dua asal menurut Ibnu Fāris, berlalunya sesuatu dan lawan manis (pahit). Akar ganda
 * (huruf kedua dan ketiga sama): lema bertasydid (مَرَّ, مُرّ, أَمَرّ, مَمَرّ, اِسْتَمَرَّ) tidak
 * punya wazan yang terbaca otomatis. Pola dilewati, jenis ditetapkan lewat kindEvidence atau
 * dibiarkan belum ditentukan.
 */
export const mrr: RootFamily = {
	root: 'مرر',
	slug: 'mrr',
	core: {
		short:
			'Dua asal: berlalunya sesuatu, dan lawan manis (pahit); dari yang kedua juga tali yang dipintal kuat.',
		id: 'Ibnu Fāris menyebut akar م ر (entrinya di Maqāyīs berjudul dua huruf; akar م ر ر) punya dua asal yang sahih: yang pertama menunjukkan مضي شيء (berlalunya sesuatu), yang kedua خلاف الحلاوة والطيب (lawan manis dan baik, yaitu pahit). Asal pertama memberi مر الشيء يمر إذا مضى (sesuatu berlalu), awan yang berlalu, dan لقيته مرة sebagai ungkapan untuk waktu yang telah berlalu. Asal kedua memberi أمر الشيء (sesuatu menjadi pahit), dan di bagian ini ia memasukkan pula أمررت الحبل (memintal tali), المرير (tali yang dipintal), المريرة (القوة منه: untai tali itu, atau kekuatannya; juga عزة النفس, keteguhan jiwa) dan المرار (pohon pahit), lalu menyebut “semua ini satu qiyās”. Halaman akar Wiktionary memisahkan dua akar م ر ر: yang satu “terkait berlalu, lewat”, yang lain “terkait pahit”. Cabang di bawah diberi nomor asal; kata yang tidak disebut Ibnu Fāris diberi nomor menurut bagian halaman Wiktionary tempat kata itu tercantum atau menurut Lane. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مُضِيّ شَيْءٍ وَخِلَاف الْحَلَاوَة',
		senses: ['berlalu, lewat', 'pahit, lawan manis dan baik'],
		quotes: [
			maqayis(
				5,
				270,
				'مرر',
				'الميم والراء أصلان صحيحان، يدل أحدهما على مضي شيء، والآخر على خلاف الحلاوة والطيب',
				'مر'
			),
			maqayis(5, 270, 'مرر', 'أمر الشيء يمر ومر، إذا صار مرا', 'مر'),
			laneQuote('um0', 219, 'He, or it, passed; passed by, or beyond; went; went on; proceeded;'),
			laneQuote('um0', 229, 'Bitter; (S, A, Msb, K;) contr. of حُلْوٌ;'),
			wiktQuote('mrr', 'مرر', 'related to passing, going by'),
			wiktQuote('mrr', 'مرر', 'related to being bitter')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mrr-marra',
			lemma: 'مَرَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'berlalu; lewat; melewati',
			link: 'Kata kerja dasar asal pertama. Ibnu Fāris menyebut مر الشيء يمر إذا مضى (sesuatu berlalu) dan مر السحاب (awan berlalu). Lane mencatat مَرَّ sebagai “ia berlalu, lewat, pergi” (sepadan جَازَ، ذَهَبَ، مَضَى), dengan maṣdar مَرّ dan مُرُور. Lane mencatat juga bentuk مَرَّ yang berarti “menjadi pahit” (di bawah أَمَرَّ).',
			kindEvidence: L(219),
			senseIndex: 0,
			sources: [M(270), L(219), w],
			confidence: 'high'
		},
		{
			id: 'mrr-murur',
			lemma: 'مُرُور',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'hal berlalu; hal lewat',
			link: 'Maṣdar مَرَّ. Lane menyebut مُرُور, di samping مَرّ dan مَمَرّ, sebagai maṣdar kata kerja itu. Halaman akar Wiktionary mencantumkannya.',
			kindEvidence: L(219),
			senseIndex: 0,
			sources: [L(219), w],
			confidence: 'high'
		},
		{
			id: 'mrr-mamarr',
			lemma: 'مَمَرّ',
			kind: 'isim-makan-zaman',
			glossId: 'tempat lewat; lorong',
			link: 'Lane mencatat مَمَرّ sebagai “tempat مُرُور”, yaitu tempat berlalu, dengan contoh قَعَدْتُ عَلَى مَمَرِّهِ (aku duduk di tempat ia lewat); Lane mencatat juga bahwa kata ini maṣdar. Halaman akar Wiktionary mencatat arti “peralihan, lorong”.',
			kindEvidence: L(244),
			senseIndex: 0,
			sources: [L(244), L(219), w],
			confidence: 'high'
		},
		{
			id: 'mrr-marrah',
			lemma: 'مَرَّة',
			kind: 'belum-ditentukan',
			glossId: 'satu kali; sekali; satu perbuatan',
			link: 'Ibnu Fāris menyebut لقيته مرة ومرتين sebagai ungkapan untuk waktu yang telah berlalu (زمان قد مر), dan berkata يجمعون المرة على المر (mereka menjamakkan المرة menjadi المر). Lane mencatat مَرَّة sebagai “satu kali” (sepadan تَارَة) dan “satu perbuatan”, dengan jamak مَرَّات dan مِرَار.',
			senseIndex: 0,
			sources: [M(270), L(230), w],
			confidence: 'high'
		},
		{
			id: 'mrr-amarra-pass',
			lemma: 'أَمَرَّ',
			kind: 'fiil',
			verbForm: 4,
			glossId: 'melewatkan; menjalankan sesuatu melewati (sesuatu)',
			link: 'Lane mencatat bentuk IV sebagai “ia membuatnya lewat, berlalu”, misalnya أَمْرَرْتُ السِّكِّينَ عَلَى حَلْقِ الشَّاةِ, “aku melewatkan pisau di atas leher kambing”. Lane mencatat dua arti lain untuk lema yang sama, memintal tali dengan kuat dan menjadi pahit; yang kedua ada di cabang berikutnya.',
			kindEvidence: L(222),
			senseIndex: 0,
			sources: [L(222), w],
			confidence: 'high'
		},
		{
			id: 'mrr-istamarra',
			lemma: 'اِسْتَمَرَّ',
			kind: 'fiil',
			verbForm: 10,
			glossId: 'berlalu; berlangsung terus; berlanjut',
			link: 'Lane menyebut اِسْتَمَرَّ sepadan dengan مَرَّ (“berlalu”), dan juga “berjalan dalam satu jalur yang sama; berlanjut dalam keadaan yang sama”. Dalam kurung siku Lane menambahkan bahwa tampaknya kata ini berarti pula “menjadi terpintal kuat” dan, secara kiasan, “menjadi kuat seperti tali yang terpintal kuat”.',
			kindEvidence: L(225),
			senseIndex: 0,
			sources: [L(225), L(219), w],
			confidence: 'high'
		},
		{
			id: 'mrr-mustamirr',
			lemma: 'مُسْتَمِرّ',
			kind: 'isim-fail',
			verbForm: 10,
			glossId: 'yang berlangsung terus; berkesinambungan',
			link: 'Lane mencatat مُسْتَمِرّ sebagai partisip aktif bentuk X, dengan contoh عَادَةٌ مُسْتَمِرَّةٌ, “kebiasaan yang berlaku terus, tidak berubah”.',
			kindEvidence: L(249),
			senseIndex: 0,
			sources: [L(249), L(225)],
			confidence: 'medium'
		},
		{
			id: 'mrr-marrara',
			lemma: 'مَرَّرَ',
			kind: 'fiil',
			verbForm: 2,
			glossId: 'membuat sesuatu pahit',
			link: 'Bentuk II untuk asal kedua. Lane mencatat مَرَّرَهُ sebagai “ia membuatnya pahit” (S, K); menurut Msb, bentuk dasar مَرَّهُ bermakna sama dan bentuk II bermakna lebih kuat.',
			kindEvidence: L(220),
			senseIndex: 1,
			sources: [L(220), w],
			confidence: 'high',
			note: 'Halaman akar Wiktionary mencantumkan bentuk II di bagian akar pertama (berlalu) tanpa glos; arti membuat pahit dan nomor asal di sini mengikuti Lane.'
		},
		{
			id: 'mrr-amarra-bitter',
			lemma: 'أَمَرَّ',
			kind: 'fiil',
			verbForm: 4,
			glossId: 'menjadi pahit',
			link: 'Kata kerja asal kedua. Ibnu Fāris menyebut أمر الشيء يمر ومر، إذا صار مرا (sesuatu menjadi pahit). Lane mencatat امرّ sebagai “menjadi pahit” (Ks, Th, S, dan lainnya), juga مَرَّ, dengan maṣdar مَرَارَة, dan أَمَرَّهُ sebagai “membuatnya pahit” (IAar, S).',
			kindEvidence: L(222),
			senseIndex: 1,
			sources: [M(270), L(222), L(220)],
			confidence: 'high'
		},
		{
			id: 'mrr-murr',
			lemma: 'مُرّ',
			kind: 'belum-ditentukan',
			glossId: 'pahit',
			link: 'Asal kedua. Ibnu Fāris merumuskannya sebagai خلاف الحلاوة والطيب, lawan manis dan baik. Lane mencatat مُرّ sebagai “pahit”, lawan حُلْو, dengan bentuk perempuan مُرَّة dan padanan مَرِير dan مُمِرّ. Lane juga mencatat arti kiasan seperti “kehidupan yang pahit” (عَيْشٌ مُرٌّ).',
			senseIndex: 1,
			sources: [M(270), L(229), w],
			confidence: 'high'
		},
		{
			id: 'mrr-mararah',
			lemma: 'مَرَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَة',
			glossId: 'kepahitan; kantong empedu',
			link: 'Asal kedua. Lane menulis مَرَارَة sebagai kata benda yang berarti “kepahitan”, dan, dalam kurung siku, “kantong empedu”, yaitu wadah المِرَّة (menurut S); Lane juga mencatatnya sebagai maṣdar “menjadi pahit”. Halaman akar Wiktionary mencatat “kantong empedu; kepahitan”.',
			senseIndex: 1,
			sources: [L(235), L(222), w],
			confidence: 'high',
			note: 'Pola فَعَالَة ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'mrr-mirrah',
			lemma: 'مِرَّة',
			kind: 'belum-ditentukan',
			glossId: 'empedu',
			link: 'Asal kedua menurut halaman akar Wiktionary, yang mencatat arti “empedu”. Lane mencatat المِرَّة sebagai salah satu cairan tubuh (menurut M, Miṣbāḥ, dan Qāmūs), yang dalam kurung siku ia artikan empedu, yaitu apa yang ada di dalam المَرَارَة (menurut Ṣiḥāḥ). Entri Lane yang sama memuat arti lain kata ini: tindakan berlalu (kata benda dari مَرَّ), pilinan tali yang kuat, kekuatan, dan satu untai tali.',
			senseIndex: 1,
			sources: [w, L(232), L(235)],
			confidence: 'high',
			note: 'Lema yang sama punya beberapa arti di Lane; hanya arti empedu yang diurai di sini.'
		},
		{
			id: 'mrr-marir',
			lemma: 'مَرِير',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'tali yang dipintal kuat; tekad; pahit',
			link: 'Ibnu Fāris memasukkan المرير, tali yang dipintal, ke asal kedua, dan المريرة sebagai القوة dari tali itu (untainya atau kekuatannya) serta keteguhan jiwa, dengan penegasan “semua ini satu qiyās”. Lane mencatat مَرِير sebagai tali yang ramping, panjang, dan dipintal kuat, lalu, secara kiasan, “orang yang kuat” dan “tekad”; Lane juga menyebutnya padanan مُرّ (pahit). Wiktionary mencatat “gigih; pahit”.',
			senseIndex: 1,
			sources: [M(270), L(234), L(229), w],
			confidence: 'high',
			note: 'Pola فَعِيل ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'mrr-amarr',
			lemma: 'أَمَرّ',
			kind: 'isim-tafdil',
			glossId: 'lebih pahit; lebih kuat pintalannya',
			link: 'Lane mencatat أَمَرّ sebagai “lebih pahit, paling pahit” (bentuk perempuan مُرَّى), dengan contoh هٰذَا أَمَرُّ مِنْ ذَا, dan, dalam kurung siku, “lebih kuat pintalannya”. Halaman akar Wiktionary mencatat “lebih kokoh; lebih pahit”.',
			kindEvidence: L(243),
			senseIndex: 1,
			sources: [L(243), w],
			confidence: 'high'
		},
		{
			id: 'mrr-murar',
			lemma: 'مُرَار',
			kind: 'isim-jamid',
			pattern: 'فُعَال',
			glossId: 'sejenis pohon yang pahit',
			link: 'Ibnu Fāris menyebut والمرار: شجر مر, pohon yang pahit, di asal kedua. Lane mencatat مُرَار sebagai sejenis pohon pahit; kata kolektif, dengan kata satuan مُرَارَة.',
			kindEvidence: L(233),
			senseIndex: 1,
			sources: [M(270), L(233)],
			confidence: 'high',
			note: 'Jenis isim jamid dipilih karena Lane menyebutnya sebagai kata kolektif nama pohon; pola فُعَال ambigu.'
		},
		{
			id: 'mrr-mumarr',
			lemma: 'مُمَرّ',
			kind: 'belum-ditentukan',
			glossId: 'tali yang dipintal kuat',
			link: 'Ibnu Fāris menyebut أمررت الحبل: فتلته، وهو ممر (aku memintal tali itu, dan tali itu مُمَرّ) dan والمر: شدة الفتل (pintalan yang kuat) di asal kedua. Lane mencatat مُمَرّ sebagai tali atau benang yang dipintal kuat, dan secara kiasan orang atau kuda yang kuat bentuknya.',
			senseIndex: 1,
			sources: [M(270), L(245), L(222)],
			confidence: 'high'
		}
	]
};
