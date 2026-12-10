import type { RootFamily } from '#lib/domain/roots/types.js';
import {
	lane,
	laneQuote,
	maqayis,
	maqayisRef,
	verb,
	wikt,
	wiktLemma,
	wiktQuote
} from './sources.js';

const wVerbs = wikt('wkl', 'وكل', 'bagian ar-verb forms');
const wTerms = wikt('wkl', 'وكل', 'daftar kata benda');
const wWakil = wiktLemma('wkl', 'وكيل');
const wTawakkul = wiktLemma('wkl', 'توكل');
const wMutawakkil = wiktLemma('wkl', 'متوكل');
const L = (entry: number) => lane('uw1', entry);
const M = maqayisRef(6, 136, 'وكل');

/**
 * و ك ل: bersandar pada orang lain dalam urusan, atau menyerahkan urusan kepadanya. Akar lemah
 * (و di awal): pola ditulis eksplisit, tidak dibaca dari lema. Artikel Lane pendek, sehingga banyak
 * butir bersandar juga pada Maqāyīs, data kata kerja Wiktionary, dan entri lema Wiktionary.
 */
export const wkl: RootFamily = {
	root: 'وكل',
	slug: 'wkl',
	core: {
		short:
			'Bersandar pada orang lain dalam urusan, atau menyerahkan urusan kepadanya. Ibnu Fāris menyebut tawakal (التوكل منه) dan wakil (karena urusan diserahkan kepadanya) dalam entri yang sama.',
		id: 'Ibnu Fāris menyebut akar و ك ل sebagai asal yang sahih (أصل صحيح) yang menunjukkan اعتماد غيرك في أمرك, yakni bersandar pada orang lain dalam urusanmu. Dari situ ia menyebut الوكلة dan الوكل, orang yang lemah; التوكل منه, yaitu إظهار العجز في الأمر والاعتماد على غيرك (menampakkan ketidakmampuan dalam suatu urusan dan bersandar pada orang lain); dan وسمي الوكيل لأنه يوكل إليه الأمر, yakni wakil dinamai demikian karena urusan diserahkan kepadanya. Lane memuat وَكَلَهُ إِلَى رَأْيِهِ (membiarkannya pada pendapatnya), وَكَّلَهُ بِشَىْءٍ (menunjuknya sebagai wakil untuk suatu urusan), dan تَوَكَّلَ عَلَيْهِ (bersandar kepadanya); artikel Lane akar ini pendek. Wiktionary mencatat akar ini “terkait keagenan atau kepercayaan”. Kata keagamaan seperti تَوَكُّل dan الوَكِيل dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'اعْتِمَادُ غَيْرِكَ فِي أَمْرِكَ',
		quotes: [
			maqayis(6, 136, 'وكل', 'الواو والكاف واللام: أصل صحيح يدل على اعتماد غيرك في أمرك'),
			laneQuote('uw1', 326, 'He relied upon him'),
			laneQuote('uw1', 332, 'A commissioned agent; a factor; a deputy'),
			wiktQuote('wkl', 'وكل', 'related to agency or trust')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wkl-wakala',
			lemma: 'وَكَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menyerahkan urusan kepada; membiarkan seseorang pada dirinya atau pendapatnya',
			link: 'Kata kerja dasar akar ini. Lane mencatat وَكَلَهُ إِلَى رَأْيِهِ, membiarkannya pada pendapatnya, dan وَكَلْتُهُ إِلَى نَفْسِهِ, membiarkannya pada dirinya sendiri dan tidak mengurus urusannya (Msb). Wiktionary mencatat arti bentuk I: menyerahkan atau menugaskan, dan menyebut juga arti mempercayai atau bersandar pada. Ini searah dengan اعتماد غيرك في أمرك menurut Ibnu Fāris.',
			sources: [L(324), M, wVerbs, wTawakkul],
			confidence: 'high'
		},
		{
			id: 'wkl-wakkala',
			lemma: 'وَكَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menunjuk sebagai wakil; memberi kuasa atas suatu urusan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber searah dengan itu, yaitu menjadikan seseorang sebagai wakil. Lane mencatat وَكَّلَهُ بِشَىْءٍ sebagai menunjuknya sebagai wakil atau agen dengan pengelolaan sesuatu. Data kata kerja Wiktionary mencatat arti memberi kuasa dan menempatkan seseorang sebagai penanggung jawab.',
			sources: [L(325), verb('وكل-II-1', true), wVerbs],
			confidence: 'high'
		},
		{
			id: 'wkl-tawkil',
			lemma: 'تَوْكِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penunjukan sebagai wakil; pemberian kuasa',
			link: 'Maṣdar وَكَّلَ menurut data kata kerja Wiktionary, yang menerangkan kata kerjanya sebagai memberi kuasa atau menjadikan seseorang wakil (termasuk memberi surat kuasa).',
			sources: [verb('وكل-II-1', true), L(325)],
			confidence: 'medium'
		},
		{
			id: 'wkl-awkala',
			lemma: 'أَوْكَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menyerahkan; menugaskan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); sumber hanya mencatat artinya, yaitu menyerahkan atau menugaskan, tanpa menerangkan arah wazan. Data kata kerja Wiktionary mencatat “menyerahkan”, dan baris ar-verb forms di Wiktionary “menyerahkan, menugaskan”. Lane tidak menyebut bentuk ini.',
			sources: [verb('أوكل-IV-1', true), wVerbs],
			confidence: 'medium'
		},
		{
			id: 'wkl-wakala-mutual',
			lemma: 'وَاكَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId:
				'bersandar pada seseorang, sebagaimana ia bersandar pada kita; menelantarkan urusannya dengan bersandar pada orang lain',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan terhadap pihak lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), dan arti pertama di sumber (واكلت الرجل) mengikuti arah itu; arti kedua (واكل فلان) tidak berobjek dan tidak menyatakan arah itu. Ibnu Fāris menyebut وواكلت الرجل: اتكلت عليه واتكل عليك, “aku bersandar padanya dan ia bersandar padamu”, dan وواكل فلان: ضيع أمره متكلا على غيره, orang itu menelantarkan urusannya dengan bersandar pada orang lain. Wiktionary mencatat arti bentuk III: mempercayai, dan saling mempercayai.',
			sources: [M, wVerbs],
			confidence: 'medium'
		},
		{
			id: 'wkl-tawakkala',
			lemma: 'تَوَكَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId:
				'bersandar kepada; mengandalkan; menjadi wakil atau bertanggung jawab atas suatu urusan',
			link: 'Lane mencatat تَوَكَّلَ عَلَيْهِ sebagai bersandar dan percaya kepadanya (S, Msb), tunduk kepadanya (K), lalu تَوَكَّلَ بِالأَمْرِ sebagai menjadi penanggung jawab atas pengelolaan urusan, dan تَوَكَّلَ فِي أَمْرٍ sebagai menjadi wakil. Ibnu Fāris menyebut التوكل منه: إظهار العجز في الأمر والاعتماد على غيرك. Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris): arti “menjadi wakil” dan “bertanggung jawab” dapat dibaca searah, tetapi sumber tidak menyatakan arah wazan untuk arti “bersandar”. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(326), verb('توكل-V-1', true), M, wTawakkul],
			confidence: 'high'
		},
		{
			id: 'wkl-tawakkul',
			lemma: 'تَوَكُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'hal bersandar atau menyerahkan urusan kepada pihak lain',
			link: 'Maṣdar تَوَكَّلَ: Wiktionary mendaftarkannya demikian (maṣdar bentuk V), dan data kata kerja Wiktionary juga. Ibnu Fāris menyebut التوكل منه: إظهار العجز في الأمر والاعتماد على غيرك. Wiktionary tidak memberi arti tersendiri; artinya mengikuti arti kata kerjanya. Maṣdar bentuk V (تَفَعُّل) mengikuti kata kerjanya, yang sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “bersandar” dari sumber tidak dinyatakan mengikuti arah itu, sehingga arah itu tidak dipaksakan di sini. Penjelasan keagamaannya (tawakal) menunggu ustadz.',
			awaitsUstadz: true,
			sources: [wTawakkul, verb('توكل-V-1', true), M],
			confidence: 'high'
		},
		{
			id: 'wkl-mutawakkil',
			lemma: 'مُتَوَكِّل',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId:
				'yang bersandar; (istilah Islam menurut Wiktionary) yang menaruh kepercayaannya kepada Allah',
			link: 'Pelaku تَوَكَّلَ. Wiktionary mencatat مُتَوَكِّل sebagai partisip aktif تَوَكَّلَ, dengan label bidang Islam dan arti “yang menaruh kepercayaannya kepada Allah”. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [wMutawakkil, verb('توكل-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wkl-ittakala',
			lemma: 'اِتَّكَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'bersandar pada; mengandalkan',
			link: 'Lane mencatat اِتَّكَلَ عَلَيْهِ sebagai sama dengan تَوَكَّلَ عَلَيْهِ, yaitu bersandar kepadanya, dan menyebut مُتَّكَلٌ sebagai maṣdarnya. Ibnu Fāris menyebut اتكل عليك dalam penjelasan واكلت الرجل. Wiktionary mencatat arti bentuk VIII: bersandar pada, dan mempercayai.',
			sources: [L(326), L(328), M, wVerbs],
			confidence: 'high'
		},
		{
			id: 'wkl-tawakala',
			lemma: 'تَوَاكَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bergantung; menelantarkan atau meninggalkan (menurut Lane)',
			link: 'Lane mencatat تَوَاكَلَهُ sebagai meninggalkannya, sama dengan تَرَكْتُهُ. Data kata kerja Wiktionary mencatat arti saling bergantung dan saling tidak peduli. Kedua arti itu berbeda; sumber tidak menyatukannya dan tidak menerangkan arah wazan تَفَاعَلَ.',
			sources: [L(327), verb('تواكل-VI-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wkl-wakil',
			lemma: 'وَكِيل',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'wakil; agen; yang diserahi urusan; (menurut Lane juga) saksi',
			link: 'Ibnu Fāris menyebut وسمي الوكيل لأنه يوكل إليه الأمر, wakil dinamai demikian karena urusan diserahkan kepadanya. Lane mencatat وَكِيل sebagai wakil, agen, atau pengganti yang ditunjuk, dan sebagai saksi (شَهِيد, menurut Jel). Wiktionary mencatat arti wakil, perwakilan, dan utusan, dengan jamak وُكَلَاء. Penjelasan keagamaannya (Asmaul Husna) menunggu ustadz.',
			awaitsUstadz: true,
			note: 'Jenis belum ditentukan karena pola فَعِيل ambigu dan sumber tidak menyebut jenisnya.',
			sources: [L(332), M, wWakil, wTerms],
			confidence: 'high'
		},
		{
			id: 'wkl-wikalah',
			lemma: 'وِكَالَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'belum bersumber',
			link: 'Wiktionary mencantumkan وِكَالَة sebagai kata benda akar ini tanpa arti tersendiri; Wiktionary hanya menandai akar ini “terkait keagenan atau kepercayaan”; arti kata ini sendiri belum bersumber. Jenisnya belum ditentukan karena pola فِعَالَة ambigu.',
			note: 'Lane mencatat وَكَالَة (berharakat fatḥah) hanya dalam sebutan دَارُ الوَكَالَةِ, jamaknya وَكَائِل, dan mengartikannya dengan kata Inggris “factory”; Lane tidak menerangkannya lebih jauh. Sumber tidak menyatakan apakah ini kata yang sama dengan وِكَالَة di sini.',
			sources: [wTerms],
			confidence: 'low'
		},
		{
			id: 'wkl-wakal',
			lemma: 'وَكَل',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'orang yang lemah, yang menyerahkan urusannya kepada orang lain',
			link: 'Lane mencatat وَكَل sebagai laki-laki yang tidak berdaya dan menyerahkan urusannya kepada orang lain (S). Ibnu Fāris menyebut الوكلة، والوكل: الرجل الضعيف; arti ini searah dengan asal “bersandar pada orang lain”.',
			sources: [L(329), M],
			confidence: 'high'
		},
		{
			id: 'wkl-wukul',
			lemma: 'وُكُول',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'hal membiarkan atau menyerahkan (seseorang) pada dirinya atau pendapatnya',
			link: 'Lane mencatat وُكُول, di samping وَكْل, sebagai maṣdar وَكَلَ.',
			kindEvidence: L(324),
			sources: [L(324)],
			confidence: 'medium'
		},
		{
			id: 'wkl-muttakal',
			lemma: 'مُتَّكَل',
			kind: 'masdar',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'hal bersandar pada sesuatu',
			link: 'Lane menyebut مُتَّكَل dipakai sebagai maṣdar اِتَّكَلَ. Wazan مُفْتَعَل juga dipakai untuk isim maf‘ūl dan isim makān; jenis maṣdar di sini mengikuti keterangan Lane.',
			kindEvidence: L(328),
			sources: [L(328)],
			confidence: 'medium'
		},
		{
			id: 'wkl-muwakkil',
			lemma: 'مُوَكِّل',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang menunjuk atau memberi kuasa kepada wakil',
			link: 'Pelaku وَكَّلَ. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk II tanpa arti tersendiri; artinya diturunkan dari arti kata kerjanya.',
			sources: [verb('وكل-II-1', true)],
			confidence: 'low'
		},
		{
			id: 'wkl-muwakkal',
			lemma: 'مُوَكَّل',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang diberi kuasa',
			link: 'Yang dikenai perbuatan وَكَّلَ. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif bentuk II tanpa arti tersendiri; artinya diturunkan dari arti kata kerjanya.',
			kindEvidence: verb('وكل-II-1', true),
			sources: [verb('وكل-II-1', true)],
			confidence: 'low'
		}
	]
};
