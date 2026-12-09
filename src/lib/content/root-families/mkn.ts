import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('mkn', 'مكن');
const L = (entry: number) => lane('um1', entry);
/** Entri Maqāyīs: telur ḍabb di hlm. 343, sarang burung di hlm. 344. */
const M343 = maqayisRef(5, 343, 'مكن');
const M344 = maqayisRef(5, 344, 'مكن');

/**
 * م ك ن: kemantapan, kekuatan, dan kemampuan menurut Wiktionary dan Lane; Ibnu Fāris hanya
 * menyebut satu kata (telur ḍabb dan sarang burung). Akar sehat: pola dibaca dari lema.
 * Kata مَكَان (tempat) tidak tertulis di sumber akar ini sehingga tidak dimasukkan.
 */
export const mkn: RootFamily = {
	root: 'مكن',
	slug: 'mkn',
	core: {
		short:
			'Kekuatan, kemantapan, dan kemampuan menguasai, termasuk memungkinkan dan mungkin (Wiktionary, Lane). Ibnu Fāris hanya menyebut kata lain: telur ḍabb.',
		id: 'Ibnu Fāris menyebut akar م ك ن sebagai satu kata (كلمة واحدة), yaitu المكن, telur ḍabb (الضب), dengan ضب مكون dan المكنات, sarang burung. Wiktionary menggolongkan akar ini sebagai “terkait kekuatan dan kuasa”. Lane memuat مَكَّنَهُ: memberinya tempat dan memantapkannya, serta membuatnya berkuasa dan mampu atas sesuatu; أَمْكَنَهُ: memungkinkannya, atau sesuatu menjadi mungkin baginya; تَمَكَّنَ: menetap, mantap, dan menguasai; serta مُكْنَة: kekuatan dan kemampuan. Dua kelompok itu, telur dan sarang di satu sisi, kekuatan dan kemantapan di sisi lain, tidak dihubungkan oleh sumber; karena itu cabang diberi nomor (ke-1 untuk telur dan sarang menurut Ibnu Fāris, ke-2 untuk kemantapan, kekuatan, dan kemampuan menurut Wiktionary dan Lane), dan keduanya tidak dibaca sebagai turunan satu sama lain. Pembagian dua kelompok ini dibuat penyusun, bukan pembagian asal oleh Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'المَكْنُ: بَيْضُ الضَّبِّ',
		senses: [
			'telur dan sarang (Ibnu Fāris)',
			'kekuatan, kemantapan, dan kemampuan (Wiktionary, Lane)'
		],
		quotes: [
			maqayis(5, 343, 'مكن', 'الميم والكاف والنون كلمة واحدة. المكن: بيض الضب.'),
			maqayis(5, 344, 'مكن', 'والمكنات: أوكار الطير'),
			laneQuote(
				'um1',
				200,
				'He made him to have mastery, or dominion, or ascendancy, or authority, and power, over a thing'
			),
			wiktQuote('mkn', 'مكن', 'related to might, power')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mkn-makuna',
			lemma: 'مَكُنَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi kuat atau berkuasa; punya pengaruh',
			link: 'Kata kerja dasar menurut Wiktionary: “memiliki kekuatan”. Data kata kerja Wiktionary mencatat arti menjadi kuat atau berkuasa dan punya pengaruh, dengan maṣdar مَكَانَة. Lane tidak memuat bentuk dasar ini; entrinya dimulai dari bentuk II.',
			senseIndex: 1,
			sources: [verb('مكن-1'), w],
			confidence: 'medium'
		},
		{
			id: 'mkn-makanah',
			lemma: 'مَكَانَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			verbForm: 1,
			glossId: 'kedudukan; martabat yang tinggi',
			link: 'Lane mencatat مَكَانَة sebagai kebesaran dan kedudukan tinggi di sisi sultan (menurut Msb), atau tempat yang terhormat di sisi seorang raja (menurut K). Wiktionary dan data kata kerja Wiktionary mencatatnya sebagai maṣdar kata kerja dasar.',
			senseIndex: 1,
			kindEvidence: verb('مكن-1'),
			sources: [L(208), verb('مكن-1'), w],
			confidence: 'high'
		},
		{
			id: 'mkn-makin',
			lemma: 'مَكِين',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kokoh; kuat; berkuasa',
			link: 'Wiktionary mencatat مَكِين sebagai sifat bergloss “kokoh, kuat”, dengan jamak مُكَنَاء, dan data kata kerja Wiktionary menaruhnya sebagai partisip aktif مَكُنَ.',
			senseIndex: 1,
			sources: [w, verb('مكن-1')],
			confidence: 'medium',
			note: 'Pola فَعِيل ambigu; sumber tidak menetapkan jenisnya. Hanya sumber Wiktionary yang memuat kata ini.'
		},
		{
			id: 'mkn-makkana',
			lemma: 'مَكَّنَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi tempat dan memantapkan; memberi kuasa; memungkinkan',
			link: 'Lane mencatat مَكَّنَهُ sebagai memberinya tempat dan memantapkannya (menurut Jel dan Bd), dan مَكَّنَهُ مِنْ شَيْءٍ sebagai membuatnya berkuasa dan mampu atas sesuatu. Wiktionary menulis arti “memberdayakan”, dan data kata kerja Wiktionary menambahkan “memberi kemungkinan”.',
			senseIndex: 1,
			sources: [L(200), verb('مكن-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mkn-tamkin',
			lemma: 'تَمْكِين',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemberian kuasa atau kemampuan; hal memantapkan',
			link: 'Maṣdar مَكَّنَ menurut data kata kerja Wiktionary.',
			note: 'Hanya data kata kerja Wiktionary yang memuat bentuk ini; artinya disusun dari arti مَكَّنَ.',
			senseIndex: 1,
			sources: [verb('مكن-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'mkn-amkana',
			lemma: 'أَمْكَنَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memungkinkan; membuat sanggup; (tentang sesuatu) mungkin atau mudah bagi seseorang',
			link: 'Lane mencatat أَمْكَنَهُ مِنْ شَيْءٍ sebagai membuat sesuatu berada dalam kuasa atau jangkauannya, dan أَمْكَنَهُ sebagai sesuatu yang berada dalam jangkauannya, mungkin dan dapat dilakukan baginya, atau menjadi mudah baginya (menurut Msb). Wiktionary menulis arti “memberdayakan”, dan data kata kerja Wiktionary menambahkan “mungkin bagi seseorang”.',
			senseIndex: 1,
			sources: [L(201), L(200), verb('أمكن-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mkn-yumkin',
			lemma: 'يُمْكِنُ',
			kind: 'fiil',
			pattern: 'يُفْعِلُ',
			verbForm: 4,
			glossId: 'mungkin (bagi seseorang); memungkinkan',
			link: 'Bentuk mudhāri‘ أَمْكَنَ menurut data kata kerja Wiktionary, yang menulis arti “mungkin bagi seseorang”; arti itu sejalan dengan catatan Lane bahwa أَمْكَنَهُ berarti sesuatu menjadi mungkin atau mudah baginya.',
			senseIndex: 1,
			sources: [verb('أمكن-IV-1', true), L(201)],
			confidence: 'medium'
		},
		{
			id: 'mkn-imkan',
			lemma: 'إِمْكَان',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'kemungkinan; hal memungkinkan',
			link: 'Maṣdar أَمْكَنَ menurut data kata kerja Wiktionary.',
			senseIndex: 1,
			sources: [verb('أمكن-IV-1', true)],
			confidence: 'medium',
			note: 'Hanya data kata kerja Wiktionary yang memuat bentuk ini; artinya disusun dari arti أَمْكَنَ.'
		},
		{
			id: 'mkn-mumkin',
			lemma: 'مُمْكِن',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang mungkin; yang memungkinkan',
			link: 'Partisip aktif أَمْكَنَ menurut data kata kerja Wiktionary. Arti “mungkin” mengikuti arti أَمْكَنَ, “mungkin bagi seseorang”.',
			senseIndex: 1,
			sources: [verb('أمكن-IV-1', true)],
			confidence: 'medium',
			note: 'Hanya data kata kerja Wiktionary yang memuat bentuk ini; artinya disusun dari arti أَمْكَنَ.'
		},
		{
			id: 'mkn-tamakkana',
			lemma: 'تَمَكَّنَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menetap dengan mantap; menguasai; mampu',
			link: 'Lane mencatat تَمَكَّنَ sebagai sepadan dengan اِسْتَقَرَّ (menurut Msb): menetap dan menjadi mantap di tempatnya, dan untuk manusia terutama dalam kewenangan dan kekuasaan. Lane juga mencatat تَمَكَّنَ مِنْ شَيْءٍ sebagai menguasai sesuatu dan mampu memanfaatkannya. Wiktionary menulis arti “memperoleh kuasa”.',
			senseIndex: 1,
			sources: [L(202), verb('تمكن-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mkn-tamakkun',
			lemma: 'تَمَكُّن',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kemantapan; penguasaan',
			link: 'Maṣdar تَمَكَّنَ menurut data kata kerja Wiktionary. Lane mencatat مَكِنَة sebagai sepadan dengan تَمَكُّن (menurut Sh dan TA).',
			note: 'Lane memakai kata ini sebagai padanan مَكِنَة tanpa mengartikannya; artinya disusun dari arti تَمَكَّنَ.',
			senseIndex: 1,
			sources: [verb('تمكن-V-1', true), L(205)],
			confidence: 'medium'
		},
		{
			id: 'mkn-mutamakkin',
			lemma: 'مُتَمَكِّن',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang mantap; yang menguasai; yang mampu',
			link: 'Partisip aktif تَمَكَّنَ menurut data kata kerja Wiktionary. Lane mencatat جَلَسَ مُتَمَكِّنًا sebagai duduk dengan sikap mantap, seperti bersila.',
			senseIndex: 1,
			sources: [L(209), verb('تمكن-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'mkn-istamkana',
			lemma: 'اِسْتَمْكَنَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menjadi mantap; berkuasa atas sesuatu',
			link: 'Lane menyebut اِسْتَمْكَنَ sepadan dengan تَمَكَّنَ مِنْ شَيْءٍ, menguasai sesuatu, dan mencatat arti menjadi kokoh; menurut dugaan Lane sendiri kata ini kadang dipakai untuk tanaman yang berakar kuat. Wiktionary menulis arti “mendapat pijakan; memperoleh kuasa”.',
			senseIndex: 1,
			sources: [L(203), L(202), w],
			confidence: 'high'
		},
		{
			id: 'mkn-muknah',
			lemma: 'مُكْنَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kekuatan; kemampuan',
			link: 'Lane mencatat مُكْنَة (dengan ḍammah, menurut Msb dan TA) sebagai kekuatan, kemampuan, dan tenaga. Wiktionary mendaftarkannya tanpa glos tersendiri, sebaris dengan مَكِنَة yang diberi glos “power”.',
			senseIndex: 1,
			sources: [L(204), w],
			confidence: 'high',
			note: 'Pola فُعْلَة ambigu; sumber tidak menetapkan jenisnya.'
		},
		{
			id: 'mkn-makinah',
			lemma: 'مَكِنَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِلَة',
			glossId: 'kemampuan; kemantapan; (jamak مَكِنَات) tempat menetap',
			link: 'Lane mencatat مَكِنَة sebagai sepadan dengan تَمَكُّن (menurut Sh dan TA) dan النَّاسُ عَلَى مَكِنَاتِهِمْ sebagai orang-orang berada di tempat menetap mereka (مَقَارِّهِمْ, menurut IAar). Wiktionary menulis arti “kekuasaan”. Ibnu Fāris menyebut المكنات, sarang burung, tetapi tidak menghubungkannya dengan arti ini.',
			senseIndex: 1,
			sources: [L(205), w, M344],
			confidence: 'medium',
			note: 'Pola فَعِلَة tidak dikenal pengklasifikasi; jenis belum ditentukan. Lane dan Ibnu Fāris tidak menyatakan hubungan antara arti “tempat menetap” dan “sarang”.'
		},
		{
			id: 'mkn-makn',
			lemma: 'مَكْن',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'telur ḍabb (الضب)',
			link: 'Ibnu Fāris menulis المكن: بيض الضب, telur ḍabb, sebagai kata pokok akar ini. Data kata kerja Wiktionary mencatat مَكْن sebagai maṣdar مَكِنَ yang berarti bertelur atau menyimpan telur di perut.',
			senseIndex: 0,
			sources: [M343, verb('مكن-2')],
			confidence: 'medium',
			note: 'Pola فَعْل ambigu (maṣdar atau kata benda); sumber tidak menetapkan jenisnya. Salinan Maqāyīs tidak berharakat; harakat مَكْن mengikuti data kata kerja Wiktionary.'
		},
		{
			id: 'mkn-makina',
			lemma: 'مَكِنَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bertelur atau menyimpan telur di perut (tentang belalang dan sejenisnya)',
			link: 'Data kata kerja Wiktionary mencatat مَكِنَ sebagai entri kata kerja tersendiri dengan arti ini, dan partisip aktifnya مَكُون. Ibnu Fāris menulis وضب مكون di samping المكن, telur ḍabb, tanpa menjelaskan artinya.',
			senseIndex: 0,
			sources: [verb('مكن-2'), M343],
			confidence: 'medium'
		}
	]
};
