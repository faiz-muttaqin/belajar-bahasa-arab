import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('nzm', 'نظم');
const L = (entry: number) => lane('un1', entry);
const M = maqayisRef(5, 443, 'نظم');

/** ن ظ م: merangkai dan menyusun sesuatu hingga tertata. */
export const nzm: RootFamily = {
	root: 'نظم',
	slug: 'nzm',
	core: {
		short: 'Merangkai dan menyusun sesuatu, seperti manik-manik pada benang, hingga tertata rapi.',
		id: 'Ibnu Fāris menyebut akar ن ظ م sebagai asal yang menunjukkan تأليف شيء (menyusun atau menghimpun sesuatu). Contohnya نظمت الخرز نظما (merangkai manik-manik) dan نظمت الشعر وغيره (menggubah syair dan lainnya). Ia juga menyebut النظام sebagai الخيط يجمع الخرز, benang yang menghimpun manik-manik. Lane mencatat نَظَمَ sebagai melubangi dan menyimpul tali, serta merangkai manik-manik. Untuk اِنْتَظَمَ, Lane mencatat arti tentang urusan atau bahasa yang “tersusun dengan benar atau teratur”. Wiktionary mencatat makna akar ini sebagai kata-kata yang berkaitan dengan menata, penataan, keteraturan, atau gubahan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَأْلِيفُ شَيْءٍ',
		quotes: [
			maqayis(5, 443, 'نظم', 'النون والظاء والميم: أصل يدل على تأليف شيء وتأليفه'),
			maqayis(5, 443, 'نظم', 'ونظمت الخرز نظما، ونظمت الشعر وغيره.'),
			maqayis(5, 443, 'نظم', 'والنظام: الخيط يجمع الخرز.'),
			laneQuote('un1', 247, 'He strung beads.'),
			wiktQuote(
				'nzm',
				'نظم',
				'forms words related to organizing, organization, arrangement, orderliness or composition'
			)
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nzm-nazama',
			lemma: 'نَظَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'merangkai (manik-manik); menyusun; menggubah (syair)',
			link: 'Ibnu Fāris menyebut asal akar ini menyusun sesuatu (تأليف شيء); contoh pertamanya merangkai manik-manik pada benang: نظمت الخرز نظما. Ia lalu memakai kata yang sama untuk menggubah syair (نظمت الشعر). Lane mencatat نَظَمَ sebagai melubangi dan menyimpul tali, serta merangkai manik-manik.',
			sources: [L(247), verb('نظم-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'nzm-nazzama',
			lemma: 'نَظَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengatur; menertibkan; mengorganisasi; menyetel (alat musik)',
			link: 'Bentuk II (فَعَّلَ). Arti di sini bersumber data kata kerja Wiktionary: mengatur, menertibkan, mengorganisasi, dan menyetel alat musik. Lane dan Maqāyīs tidak memuat bentuk II, jadi hubungannya dengan arti merangkai tidak dijelaskan sumber.',
			sources: [verb('نظم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-intazama',
			lemma: 'اِنْتَظَمَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi teratur; tersusun rapi; (arti lain) menembus',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini menyatakan keadaan menjadi demikian. Lane mencatat اِنْتَظَمَ untuk urusan (dan, dalam kurung siku Lane, bahasa) sebagai menjadi tersusun dengan benar atau teratur, dan arti lain menembus seseorang. Data kata kerja Wiktionary mencatat arti yang sama, dan arti “menguasai”.',
			sources: [L(248), verb('انتظم-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'nzm-nazm',
			lemma: 'نَظْم',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId:
				'perangkaian; penyusunan; gubahan syair; (hal yang dirangkai) untaian mutiara dan manik-manik',
			link: 'Data kata kerja Wiktionary mencatatnya sebagai maṣdar نَظَمَ. Lane mencatatnya sebagai hal-hal yang dirangkai, yaitu mutiara dan manik-manik. Ibnu Fāris memakai kata kerja yang sama untuk merangkai manik-manik dan menggubah syair.',
			kindEvidence: verb('نظم-1'),
			sources: [L(249), verb('نظم-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'nzm-nizam',
			lemma: 'نِظَام',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'benang pengikat manik-manik; tatanan; aturan; cara atau kebiasaan',
			link: 'Ibnu Fāris menyebutnya الخيط يجمع الخرز, benang yang menghimpun manik-manik. Lane mencatat, dalam kurung siku, tolok ukur untuk mengatur sesuatu, lalu arti kiasan: penopang atau dasar sesuatu, dan cara atau kebiasaan dalam bertindak. Wiktionary mencatat “tatanan” dan “sejenis tali tempat manik-manik dirangkai”. Jenisnya dipilih dari kandidat pola berdasarkan arti benda itu.',
			kindEvidence: L(250),
			sources: [L(250), M, w],
			confidence: 'high'
		},
		{
			id: 'nzm-tanzim',
			lemma: 'تَنْظِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengaturan; penataan; pengorganisasian',
			link: 'Maṣdar dari نَظَّمَ. Data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk II, dan Wiktionary mencantumkannya pada rumus bentuk II akar ini. Lane dan Maqāyīs tidak memuatnya.',
			sources: [verb('نظم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-munazzim',
			lemma: 'مُنَظِّم',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang mengatur; pengatur',
			link: 'Isim fā‘il dari نَظَّمَ. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk II; Lane dan Maqāyīs tidak memuatnya.',
			sources: [verb('نظم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-munazzam',
			lemma: 'مُنَظَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang teratur; yang diatur; yang ditata',
			link: 'Isim maf‘ūl dari نَظَّمَ. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk II; Lane dan Maqāyīs tidak memuatnya.',
			kindEvidence: verb('نظم-II-1', true),
			sources: [verb('نظم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-nazim',
			lemma: 'نَاظِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penggubah syair; yang merangkai',
			link: 'Isim fā‘il dari نَظَمَ. Wiktionary mencatat arti “penggubah syair”, dan data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk I. Lane tidak memuat kata ini secara terpisah.',
			sources: [verb('نظم-1'), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-nazzam',
			lemma: 'نَظَّام',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'penggubah banyak syair',
			link: 'Pola فَعَّال menyatakan pelaku yang banyak atau sering melakukan. Lane mencatat نَظَّام sebagai penggubah banyak bait atau banyak syair, dan Wiktionary mencatatnya sebagai penggubah syair.',
			sources: [L(251), w],
			confidence: 'high'
		},
		{
			id: 'nzm-manzum',
			lemma: 'مَنْظُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dirangkai atau disusun; yang digubah menjadi syair',
			link: 'Isim maf‘ūl dari نَظَمَ. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk I, dengan arti kata kerja menyusun dan menggubah syair atau musik.',
			sources: [verb('نظم-1')],
			confidence: 'medium'
		},
		{
			id: 'nzm-intizam',
			lemma: 'اِنْتِظَام',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'keteraturan; keadaan menjadi tersusun rapi',
			link: 'Maṣdar dari اِنْتَظَمَ. Data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk VIII, dengan arti menjadi teratur. Lane mencatat arti kata kerjanya, bukan maṣdar ini.',
			sources: [verb('انتظم-VIII-1', true), L(248), w],
			confidence: 'medium'
		},
		{
			id: 'nzm-muntazim',
			lemma: 'مُنْتَظِم',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang teratur; yang tertib',
			link: 'Isim fā‘il dari اِنْتَظَمَ. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk VIII dengan arti “teratur”; Lane tidak memuat kata ini secara terpisah.',
			sources: [verb('انتظم-VIII-1', true), w],
			confidence: 'medium'
		}
	]
};
