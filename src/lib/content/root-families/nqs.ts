import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('nqs', 'نقص');
const L = (entry: number) => lane('un0', entry);
const M = () => maqayisRef(5, 470, 'نقص');

/**
 * ن ق ص: berkurang, lawan bertambah. Akar sehat: wazan dibaca validator. Ibnu Fāris menyebutnya
 * satu kata (كلمة واحدة) dan menyatakan seluruh babnya kembali ke makna itu.
 */
export const nqs: RootFamily = {
	root: 'نقص',
	slug: 'nqs',
	core: {
		short:
			'Berkurang, lawan bertambah; dari situ pengurangan, kekurangan, yang kurang atau tidak lengkap, dan cela.',
		id: 'Ibnu Fāris menyebut ن ق ص sebagai satu kata (كلمة واحدة), yaitu النقص: خلاف الزيادة (lawan penambahan), dan menyatakan bahwa tempat kembali seluruh bab ini adalah hal itu. Ia menyebut نقص الشيء (sesuatu berkurang), نقصته أنا (aku mengurangkannya) dan منقوص (yang dikurangi), serta النقيصة, yaitu العيب (cela), sesuatu yang membuat berkurang. Lane mencatat نَقَصَ yang tak berobjek sebagai “kehilangan sesuatu, berkurang, menyusut, menjadi kurang atau tidak lengkap setelah utuh atau sempurna”. Wiktionary menggolongkan akar ini sebagai “terkait pengurangan” dan mencatat akar lawannya: ز ي د, ك م ل, dan ت م م. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'النَّقْص: خِلَاف الزِّيَادَة',
		quotes: [
			maqayis(5, 470, 'نقص', 'النون والقاف والصاد كلمة واحدة، هي النقص: خلاف الزيادة'),
			maqayis(5, 470, 'نقص', 'ومرجع الباب كله إلى هذا'),
			laneQuote('un0', 1446, 'It lost somewhat, decreased, diminished, lessened, wasted, waned,'),
			wiktQuote('nqs', 'نقص', 'related to decrement')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nqs-naqasa',
			lemma: 'نَقَصَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berkurang; mengurangi',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut ونقص الشيء، ونقصته أنا, sesuatu berkurang dan aku mengurangkannya. Lane mencatat dua pemakaian: tak berobjek, “ia berkurang, menyusut, menjadi kurang”; dan berobjek, نَقَصَهُ, “ia mengurangi, memotong, atau membuatnya kurang setelah utuh”, serta نَقَصَهُ حَقَّهُ, “ia mengurangi haknya”. Data kata kerja Wiktionary mencatat arti mengurangi, berkurang, dan kekurangan.',
			sources: [M(), L(1446), verb('نقص-1'), w],
			confidence: 'high'
		},
		{
			id: 'nqs-naqs',
			lemma: 'نَقْص',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kekurangan; pengurangan; ketidaklengkapan',
			link: 'Ibnu Fāris merumuskan makna akar ini dengan kata itu: هي النقص: خلاف الزيادة. Lane menyebutnya maṣdar نَقَصَ (menurut MS, maṣdar kata kerja berobjek), dan, dalam kurung siku tambahan Lane, kata benda yang berarti kehilangan atau penyusutan serta cacat dan ketidaklengkapan setelah utuh. Lane mencatat pula arti “kelemahan akal” (M, TA). Halaman akar Wiktionary menuliskannya sebagai maṣdar bentuk I.',
			kindEvidence: L(1446),
			sources: [M(), L(1446), L(1453), verb('نقص-1'), w],
			confidence: 'high'
		},
		{
			id: 'nqs-nuqsan',
			lemma: 'نُقْصَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId: 'kekurangan; penyusutan; jumlah yang hilang',
			link: 'Maṣdar نَقَصَ menurut Lane (S, M, A, Mgh, Msb, K), yaitu maṣdar kata kerja tak berobjek menurut MS. Lane juga mencatat arti jumlah yang hilang dari sesuatu yang berkurang, misalnya نُقْصَانُهُ كَذَا وَكَذَا, “jumlah yang hilang darinya sekian”. Halaman akar Wiktionary mencatatnya sebagai maṣdar bentuk I.',
			kindEvidence: L(1446),
			sources: [L(1446), L(1454), verb('نقص-1'), w],
			confidence: 'high'
		},
		{
			id: 'nqs-naqis',
			lemma: 'نَاقِص',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang kurang; tidak lengkap',
			link: 'Lane mencatat نَاقِص sebagai partisip aktif نَقَصَ, dan memberi contoh dirham yang kurang timbangannya (Msb). Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk I.',
			sources: [L(1456), verb('نقص-1')],
			confidence: 'high',
			note: 'Lane mencatat dalam kurung siku istilah tata bahasa فِعْلٌ نَاقِصٌ, kata kerja tak lengkap.'
		},
		{
			id: 'nqs-manqus',
			lemma: 'مَنْقُوص',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikurangi; yang dikurangkan',
			link: 'Yang dikenai perbuatan نَقَصَهُ. Ibnu Fāris menulis ونقصته أنا، وهو منقوص, dan Lane mencatatnya sebagai partisip pasif نَقَصَهُ (A, K).',
			sources: [M(), L(1458), verb('نقص-1')],
			confidence: 'high'
		},
		{
			id: 'nqs-naqisah',
			lemma: 'نَقِيصَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'cela; cacat; kekurangan',
			link: 'Ibnu Fāris menyebut والنقيصة: العيب, cela, yaitu sesuatu pada diri orang yang menjadikannya kurang. Lane mencatat نَقِيصَة sebagai cacat, kekurangan, atau kesalahan (sepadan عَيْب), dan juga sebagai maṣdar نَقَصَ (M); sebagai kata benda dari تَنَقَّصَهُ ia berarti menuduh seseorang punya cela.',
			sources: [M(), L(1455), L(1446), w],
			confidence: 'high',
			note: 'Pola فَعِيلَة ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'nqs-manqasah',
			lemma: 'مَنْقَصَة',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعَلَة',
			glossId: 'cela; kekurangan',
			link: 'Lane menulis مَا فِيهِ نَقِيصَةٌ وَمَنْقَصَةٌ, “tidak ada cela atau kekurangan padanya”, dengan jamak مَنَاقِص. Dalam kurung siku Lane menilai مَنْقَصَة tampaknya sepadan dengan نَقِيصَة, dengan arti utama yang mungkin “penyebab نَقْص”. Wiktionary mencatat “keadaan cacat”.',
			sources: [L(1455), L(1457), w],
			confidence: 'medium',
			note: 'Pola مَفْعَلَة ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'nqs-nuqasah',
			lemma: 'نُقَاصَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'jumlah yang kurang; ketidaksempurnaan',
			link: 'Halaman akar Wiktionary mencatat arti “jumlah yang hilang, ketidaksempurnaan”. Lane tidak memuat kata ini di entri akar ini.',
			sources: [w],
			confidence: 'medium',
			note: 'Hanya satu sumber (Wiktionary).'
		},
		{
			id: 'nqs-naqqasa',
			lemma: 'نَقَّصَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengurangi; membuat kurang',
			link: 'Lane mencatat نَقَّصَهُ sebagai bermakna sama dengan نَقَصَهُ, tetapi menurut Msb bentuk ini lemah dan tidak muncul dalam bahasa yang fasih (bentuk نَقَصَ-lah yang ada di Al-Qur’an).',
			sources: [L(1446), L(1447), w],
			confidence: 'medium'
		},
		{
			id: 'nqs-anqasa',
			lemma: 'أَنْقَصَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengurangi',
			link: 'Lane menyebut أَنْقَصَهُ bermakna sama dengan نَقَصَهُ (M, Msb, K), tetapi menurut Msb bentuk ini lemah dan tidak muncul dalam bahasa yang fasih.',
			sources: [L(1446), L(1448), w],
			confidence: 'medium'
		},
		{
			id: 'nqs-tanqis',
			lemma: 'تَنْقِيص',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengurangan',
			link: 'Lane menyebut تَنْقِيص sebagai maṣdar نَقَّصَهُ, bentuk yang menurut Msb lemah.',
			sources: [L(1446)],
			confidence: 'medium'
		},
		{
			id: 'nqs-tanaqqasa',
			lemma: 'تَنَقَّصَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mencela seseorang dengan menyebut kekurangannya',
			link: 'Lane mencatat تَنَقَّصَهُ sebagai “ia menisbatkan cacat atau kekurangan kepadanya”, yaitu mencelanya, menuduhnya bercela, dan menjatuhkan nama baiknya (S, A, K); Lane juga menyebut تَنَقَّصَ sepadan dengan نَقَصَ tak berobjek (TK), dan تَنَقَّصَهُ sebagai “ia mengambil darinya sedikit demi sedikit” (M, TA).',
			sources: [L(1449), L(1446), w],
			confidence: 'medium'
		},
		{
			id: 'nqs-intaqasa',
			lemma: 'اِنْتَقَصَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berkurang; mengurangi; mengurangi hak seseorang',
			link: 'Lane menyebut اِنْتَقَصَ bermakna sama dengan نَقَصَ tak berobjek, dan اِنْتَقَصَهُ sama dengan نَقَصَهُ, misalnya اِنْتَقَصَ حَقَّهُ, “ia mengurangi haknya”; menurut sebagian (M, TA), اِنْتَقَصَهُ berarti “ia mengambil darinya sedikit demi sedikit”.',
			sources: [L(1446), L(1451), w],
			confidence: 'medium'
		},
		{
			id: 'nqs-tanaqasa',
			lemma: 'تَنَاقَصَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berkurang sedikit demi sedikit',
			link: 'Lane menyebut تَنَاقَصَ bermakna sama dengan نَقَصَ tak berobjek (TA) dan, dalam kurung siku tambahan Lane sendiri, “berkurang sedikit demi sedikit, lawan تَزَايَدَ”. Halaman akar dan data kata kerja Wiktionary mencatat arti berkurang bertahap, menurun, dan menyusut.',
			sources: [L(1446), L(1450), verb('تناقص-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'nqs-istanqasa',
			lemma: 'اِسْتَنْقَصَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta pengurangan harga; menisbatkan kekurangan kepada seseorang, merendahkannya',
			link: 'Lane mencatat اِسْتَنْقَصَ الثَّمَنَ sebagai “pembeli meminta pengurangan harga”, dan menyebut اِسْتَنْقَصَهُ sebagai salah satu kata yang dipakai untuk menisbatkan cacat kepada seseorang (lihat تَنَقَّصَ). Data kata kerja Wiktionary mencatat arti merendahkan.',
			sources: [L(1452), L(1449), verb('استنقص-X-1', true)],
			confidence: 'high'
		}
	]
};
