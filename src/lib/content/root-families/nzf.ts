import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const M = maqayisRef(5, 443, 'نظف');

/**
 * ن ظ ف: bersih dan murni; dari situ kebersihan, membersihkan, dan membersihkan diri. Akar sehat:
 * wazan diperiksa terhadap lema. Tidak ada halaman Appendix Wiktionary dan Lane hanya memuat satu
 * entri rujuk-silang: sumbernya Maqāyīs, entri lema Wiktionary, dan data kata kerja Wiktionary.
 */
export const nzf: RootFamily = {
	root: 'نظف',
	slug: 'nzf',
	core: {
		short: 'Bersih dan murni; dari situ kebersihan, membersihkan, dan membersihkan diri.',
		id: 'Ibnu Fāris menyebut akar ن ظ ف sebagai satu kata (كلمة واحدة), yaitu شيء نظيف: sesuatu yang bersih dan murni (نقي), jelas kebersihannya. Ia menambahkan نظف ينظف (menjadi bersih), نظفته (aku membersihkannya), dan استنظفت ما عند فلان (aku mengambil semua yang ada pada si fulan sampai habis). Lane hanya memuat satu entri pendek untuk akar ini, bentuk X dengan rujukan ke entri lain tanpa arti sendiri, sehingga arti dalam daftar ini bersandar pada Ibnu Fāris, entri lema Wiktionary, dan data kata kerja Wiktionary. Wiktionary tidak punya halaman akar untuk ن ظ ف dan hanya memberi arti bersih untuk kata-katanya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَيْءٌ نَظِيفٌ: نَقِيٌّ',
		quotes: [
			maqayis(
				5,
				443,
				'نظف',
				'النون والظاء والفاء كلمة واحدة، وهي قولهم: شيء نظيف: نقي، بين النظافة.'
			)
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nzf-nazufa',
			lemma: 'نَظُفَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'bersih; menjadi bersih',
			link: 'Kata kerja dasar akar ini, berpola فَعُلَ yang lazim untuk keadaan: menjadi bersih. Ibnu Fāris menyebut نظف ينظف, dan Wiktionary mencatatnya sebagai kata kerja keadaan tak berobjek.',
			sources: [verb('نظف-1'), wiktLemma('nzf', 'نظف'), M],
			confidence: 'high'
		},
		{
			id: 'nzf-nazzafa',
			lemma: 'نَظَّفَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membersihkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat bersih. Ibnu Fāris menyebut ونظفته: نقيته, “aku membersihkannya”. Wiktionary mencatat arti membersihkan (transitif, kausatif).',
			sources: [verb('نظف-II-1', true), wiktLemma('nzf', 'نظف'), M],
			confidence: 'high'
		},
		{
			id: 'nzf-tanazzafa',
			lemma: 'تَنَظَّفَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi bersih; membersihkan diri',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan akibat atau perbuatan yang mengenai diri pelaku: membersihkan diri. Data kata kerja Wiktionary mencatat arti menjadi bersih dan membersihkan diri.',
			sources: [verb('تنظف-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'nzf-istanzafa',
			lemma: 'اِسْتَنْظَفَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'mengambil seluruh yang ada pada seseorang sampai habis',
			link: 'Ibnu Fāris menyebut استنظفت ما عند فلان, yang ia jelaskan dengan استوفيته وأخذته كله: aku mengambilnya sampai tuntas dan seluruhnya. Hubungan arti ini dengan bersih tidak diterangkan oleh Ibnu Fāris dalam entri itu.',
			note: 'Lane memuat entri bentuk X dengan ejaan اِسْنَنْظَفَ yang hanya merujuk ke entri lain; arti di sini bersumber Ibnu Fāris saja.',
			sources: [M],
			confidence: 'medium'
		},
		{
			id: 'nzf-nazafah',
			lemma: 'نَظَافَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kebersihan',
			link: 'Maṣdar dari نَظُفَ menurut Wiktionary. Ibnu Fāris memakai kata ini dalam penjelasan akar: شيء نظيف, sesuatu yang bersih dan jelas kebersihannya (بين النظافة).',
			kindEvidence: wiktLemma('nzf', 'نظافة'),
			sources: [wiktLemma('nzf', 'نظافة'), verb('نظف-1'), M],
			confidence: 'high'
		},
		{
			id: 'nzf-nazif',
			lemma: 'نَظِيف',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'bersih; murni',
			link: 'Sifat yang melekat: bersih. Ibnu Fāris menyebut شيء نظيف: نقي, sesuatu yang bersih dan murni. Wiktionary mencatat arti bersih dan murni.',
			kindEvidence: verb('نظف-1'),
			note: 'Pola فَعِيل punya beberapa kemungkinan jenis. Data kata kerja Wiktionary mendaftarkannya pada tempat isim fā‘il dari نَظُفَ, kata kerja keadaan; jenis ini dipilih dari data itu.',
			sources: [wiktLemma('nzf', 'نظيف'), verb('نظف-1'), M],
			confidence: 'high'
		},
		{
			id: 'nzf-anzaf',
			lemma: 'أَنْظَف',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih bersih; paling bersih',
			link: 'Bentuk perbandingan dari نَظِيف: Wiktionary mencatat أَنْظَف sebagai bentuk elatif (el) pada entri نَظِيف, bersama jamak نِظَاف dan نُظَفَاء.',
			kindEvidence: wiktLemma('nzf', 'نظيف'),
			note: 'Pola أَفْعَل punya dua kemungkinan jenis; jenis ini dipilih dari keterangan elatif Wiktionary. Hanya Wiktionary yang menyebutnya.',
			sources: [wiktLemma('nzf', 'نظيف')],
			confidence: 'medium'
		},
		{
			id: 'nzf-tanzif',
			lemma: 'تَنْظِيف',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pembersihan; perbuatan membersihkan',
			link: 'Maṣdar dari نَظَّفَ menurut Wiktionary. Ibnu Fāris menyebut ونظفته: نقيته، تنظيفا, “aku membersihkannya”, lalu menuliskan تنظيفا sebagai maṣdar-nya.',
			sources: [wiktLemma('nzf', 'تنظيف'), verb('نظف-II-1', true), M],
			confidence: 'high'
		},
		{
			id: 'nzf-tanazzuf',
			lemma: 'تَنَظُّف',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perbuatan membersihkan diri',
			link: 'Maṣdar dari تَنَظَّفَ menurut data kata kerja Wiktionary.',
			sources: [verb('تنظف-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'nzf-munazzif',
			lemma: 'مُنَظِّف',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang membersihkan; pembersih',
			link: 'Pelaku نَظَّفَ menurut data kata kerja Wiktionary: yang membersihkan.',
			sources: [verb('نظف-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'nzf-munazzaf',
			lemma: 'مُنَظَّف',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dibersihkan',
			link: 'Yang dikenai perbuatan نَظَّفَ menurut data kata kerja Wiktionary.',
			kindEvidence: verb('نظف-II-1', true),
			note: 'Pola مُفَعَّل punya beberapa kemungkinan jenis; jenis ini dipilih dari data kata kerja Wiktionary yang mendaftarkannya sebagai isim maf‘ūl.',
			sources: [verb('نظف-II-1', true)],
			confidence: 'medium'
		}
	]
};
