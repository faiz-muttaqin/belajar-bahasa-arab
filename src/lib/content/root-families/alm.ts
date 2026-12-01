import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('alm', 'علم');
const L = (entry: number) => lane('u_E0', entry);

/** ع ل م: tanda yang membedakan sesuatu dari yang lain; dari situ mengetahui, ilmu, tanda, alam. */
export const alm: RootFamily = {
	root: 'علم',
	slug: 'alm',
	core: {
		short: 'Tanda yang membedakan sesuatu; dari situ mengetahui, ilmu, dan tanda.',
		id: 'Ibnu Fāris menyebut akar ع ل م sebagai satu asal yang sahih: bekas atau tanda pada sesuatu yang membuatnya berbeda dari yang lain. Ia menyebut العلامة (tanda), العلم (bendera, gunung sebagai penanda), dan العلم (ilmu, lawan kebodohan), dan menyatakan bahwa qiyās ilmu sama dengan qiyās tanda dan penanda. Wiktionary menggolongkan akar ini sebagai “terkait mengetahui dan pengetahuan” dan “terkait dunia”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'أَثَر بِالشَّيْءِ يَتَمَيَّزُ بِهِ عَنْ غَيْرِهِ',
		quotes: [
			maqayis(
				4,
				109,
				'علم',
				'العين واللام والميم أصل صحيح واحد، يدل على أثر بالشيء يتميز به عن غيره.'
			),
			maqayis(4, 110, 'علم', 'والعلم: نقيض الجهل، وقياسه قياس العلم والعلامة'),
			laneQuote('u_E0', 2768, 'He knew it'),
			wiktQuote('alm', 'علم', 'Relating to knowing and knowledge')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'alm-alima',
			lemma: 'عَلِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'mengetahui',
			link: 'Ibnu Fāris menyatakan العِلْم satu qiyās dengan العلامة (tanda). Hubungan yang lazim dipahami: mengetahui sesuatu berarti mengenali tandanya.',
			sources: [L(2768), verb('علم-1'), w],
			confidence: 'high'
		},
		{
			id: 'alm-allama',
			lemma: 'عَلَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengajar; membuat seseorang tahu',
			link: 'Bentuk II (فَعَّلَ) sering bermakna menyebabkan orang lain melakukan atau mengalami perbuatan: membuat orang lain tahu.',
			sources: [L(2769), verb('علم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'alm-aalama',
			lemma: 'أَعْلَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi tahu',
			link: 'Bentuk IV (أَفْعَلَ) menyatakan membuat orang lain mengetahui sesuatu: memberi kabar.',
			sources: [L(2771), w],
			confidence: 'medium'
		},
		{
			id: 'alm-taallama',
			lemma: 'تَعَلَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'belajar',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan akibat dari bentuk II. Lane menyebutnya bentuk akibat (muṭāwa‘ah) dari عَلَّمَ: diajari lalu menjadi tahu, yaitu belajar.',
			sources: [L(2772), w],
			confidence: 'high'
		},
		{
			id: 'alm-istaalama',
			lemma: 'اِسْتَعْلَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menanyakan; meminta supaya diberi tahu',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta: meminta keterangan.',
			sources: [L(2775), w],
			confidence: 'high'
		},
		{
			id: 'alm-ilm',
			lemma: 'عِلْم',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'ilmu; pengetahuan',
			link: 'Kata benda dari عَلِمَ. Lane mencatat bahwa bentuk ini aslinya maṣdar; dalam bahasa pasca-klasik dipakai sebagai nama bidang ilmu (jamak عُلُوم).',
			kindEvidence: L(2777),
			sources: [L(2777), verb('علم-1'), w],
			confidence: 'high'
		},
		{
			id: 'alm-taalim',
			lemma: 'تَعْلِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengajaran; pendidikan',
			link: 'Maṣdar dari عَلَّمَ: perbuatan membuat orang lain tahu.',
			sources: [verb('علم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'alm-ialam',
			lemma: 'إِعْلَام',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberitahuan; informasi; media',
			link: 'Maṣdar dari أَعْلَمَ: perbuatan memberi tahu. Arti “media” adalah pemakaian modern.',
			register: 'msa',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'alm-taallum',
			lemma: 'تَعَلُّم',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'belajar; proses belajar',
			link: 'Maṣdar dari تَعَلَّمَ.',
			sources: [L(2772), w],
			confidence: 'medium'
		},
		{
			id: 'alm-alim',
			lemma: 'عَالِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'orang yang mengetahui; ulama, ilmuwan',
			link: 'Pelaku perbuatan عَلِمَ: yang memiliki ilmu.',
			sources: [L(2795), verb('علم-1')],
			confidence: 'high'
		},
		{
			id: 'alm-maluum',
			lemma: 'مَعْلُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diketahui',
			link: 'Yang dikenai perbuatan عَلِمَ: hal yang diketahui.',
			sources: [L(2806), verb('علم-1')],
			confidence: 'high'
		},
		{
			id: 'alm-muallim',
			lemma: 'مُعَلِّم',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'guru; pengajar',
			link: 'Pelaku perbuatan عَلَّمَ: yang mengajar.',
			sources: [L(2805), verb('علم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'alm-mualam',
			lemma: 'مُعَلَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang diajar; yang diberi tanda',
			link: 'Yang dikenai perbuatan عَلَّمَ. Data Wiktionary juga mencatat arti “menandai” untuk عَلَّمَ, sehingga مُعَلَّم dapat berarti “yang diberi tanda”.',
			kindEvidence: L(2804),
			sources: [L(2804), verb('علم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'alm-alim-intensive',
			lemma: 'عَلِيم',
			kind: 'mubalaghah',
			pattern: 'فَعِيل',
			glossId: 'sangat berilmu; Maha Mengetahui',
			link: 'Lane menyamakan عَلِيم dengan عَالِم dan menyebutnya bentuk intensif: ilmunya mendalam dan melekat.',
			kindEvidence: L(2795),
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(2795), L(2787), w],
			confidence: 'medium'
		},
		{
			id: 'alm-aalam',
			lemma: 'أَعْلَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih berilmu; paling mengetahui',
			link: 'Bentuk perbandingan dari makna “berilmu”. Lane mencatatnya sebagai “more, and most, knowing”.',
			kindEvidence: L(2798),
			sources: [L(2798), w],
			confidence: 'high'
		},
		{
			id: 'alm-alamah',
			lemma: 'عَلَامَة',
			kind: 'isim-jamid',
			pattern: 'فَعَالَة',
			glossId: 'tanda',
			link: 'Nama benda: tanda yang membuat sesuatu dikenali. Kata ini paling dekat dengan makna inti menurut Ibnu Fāris.',
			kindEvidence: L(2788),
			sources: [L(2788), maqayisRef(4, 109, 'علم'), w],
			confidence: 'high'
		},
		{
			id: 'alm-alam',
			lemma: 'عَلَم',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'tanda; bendera; gunung sebagai penanda',
			link: 'Penanda yang menonjol sehingga mudah dikenali. Ibnu Fāris menyebut bendera dan gunung sebagai contoh penanda.',
			kindEvidence: L(2788),
			sources: [L(2778), L(2788), maqayisRef(4, 109, 'علم'), w],
			confidence: 'high'
		},
		{
			id: 'alm-aalam-world',
			lemma: 'عَالَم',
			kind: 'isim-jamid',
			pattern: 'فَاعَل',
			glossId: 'alam; dunia',
			link: 'Lane mengutip penjelasan bahwa kata ini pada mulanya nama bagi sesuatu yang dipakai untuk mengetahui, seperti خَاتَم bagi alat menyegel. Ibnu Fāris memberi penjelasan lain: setiap jenis makhluk adalah tanda pada dirinya. Wiktionary menaruhnya sebagai makna kedua akar ini.',
			note: 'Penjelasan asal kata ini milik sumber yang dikutip dan belum diperiksa lebih lanjut.',
			kindEvidence: L(2794),
			sources: [L(2794), w],
			confidence: 'medium'
		},
		{
			id: 'alm-ilmiy',
			lemma: 'عِلْمِيّ',
			kind: 'isim-mansub',
			pattern: 'فِعْلِيّ',
			glossId: 'ilmiah',
			link: 'Kata bernisbah dari عِلْم: yang berkaitan dengan ilmu.',
			sources: [L(2783), w],
			confidence: 'high'
		}
	]
};
