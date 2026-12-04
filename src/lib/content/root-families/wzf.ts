import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uw1', entry);
const M = maqayisRef(6, 122, 'وظف');

/**
 * و ظ ف: menetapkan kadar sesuatu (Ibnu Fāris); kata-katanya mencakup jatah yang ditetapkan, tugas, dan pegawai. Akar lemah
 * (huruf pertama و): pola ditulis eksplisit, tidak dibaca dari lema. Tidak ada halaman Appendix
 * Wiktionary dan artikel Lane sangat pendek (tiga entri): sumbernya juga entri lema Wiktionary,
 * Maqāyīs, dan data kata kerja Wiktionary.
 */
export const wzf: RootFamily = {
	root: 'وظف',
	slug: 'wzf',
	core: {
		short:
			'Menetapkan kadar sesuatu (Ibnu Fāris); kata-katanya mencakup jatah yang ditetapkan, tugas, dan pegawai.',
		id: 'Ibnu Fāris menyebut akar و ظ ف sebagai satu kata yang menunjukkan تقدير شيء: menetapkan kadar sesuatu. Contohnya وظفت له, yang ia jelaskan sebagai menetapkan baginya tiap waktu sekian rezeki atau makanan. Arti itu, katanya, dipinjam (استعير) untuk عظم الساق, tulang betis, “seakan-akan sesuatu yang telah ditetapkan kadarnya”: pada kaki hewan itu adalah bagian di atas الرسغ sampai الساق. Lane mencatat وَظَّفَ عَلَيْهِ العَمَلَ (menugaskan pekerjaan kepadanya), وَظِيف (bagian kaki hewan itu), dan وَظِيفَة (jatah harian berupa makanan, bayaran cicilan yang ditetapkan pada waktunya, dan kadar pajak tanah). Entri lema Wiktionary وظيفة, موظف, dan توظيف memberi arti pekerjaan, jabatan, pegawai, dan mempekerjakan. Akar ini lemah (huruf pertama و), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Artikel Lane untuk akar ini sangat pendek, jadi arti pekerjaan dan pegawai bersandar pada Wiktionary. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَقْدِيرُ شَيْءٍ',
		quotes: [
			maqayis(6, 122, 'وظف', 'الواو والظاء والفاء: كلمة تدل على تقدير شيء.'),
			laneQuote('uw1', 253, 'A daily allowance, or portion, of food, or the like')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wzf-wazzafa',
			lemma: 'وَظَّفَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'menugaskan pekerjaan kepada seseorang; mempekerjakan; menetapkan (kadar atau jabatan)',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat وَظَّفَ عَلَيْهِ العَمَلَ, menugaskan pekerjaan kepadanya, dan وَظَّفَ عَلَيْهِمُ الخَرَاجَ, menetapkan kadar pajak atas mereka. Ibnu Fāris menyebut وظفت له, menetapkan baginya tiap waktu sekian rezeki atau makanan. Arti mempekerjakan dan memberi jabatan berasal dari Wiktionary.',
			sources: [L(251), verb('وظف-II-1', true), wiktLemma('wzf', 'وظف'), M],
			confidence: 'high'
		},
		{
			id: 'wzf-tawazzafa',
			lemma: 'تَوَظَّفَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mendapat pekerjaan; diangkat dalam suatu jabatan',
			link: 'Bentuk V (تَفَعَّلَ) di sini bentuk akibat (muṭāwa‘ah) dari وَظَّفَ. Data kata kerja Wiktionary mencatat arti mendapat pekerjaan dan diangkat ke suatu jabatan.',
			register: 'msa',
			sources: [verb('توظف-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wzf-tawzif',
			lemma: 'تَوْظِيف',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'hal mempekerjakan (perekrutan pegawai); pengangkatan ke jabatan',
			link: 'Maṣdar dari وَظَّفَ menurut Wiktionary, yang memberi arti mempekerjakan, penanaman modal, dan pengangkatan. Arti penanaman modal tidak dimasukkan ke arti cabang ini karena tidak ada sumber yang menjelaskan hubungannya dengan makna inti.',
			register: 'msa',
			sources: [wiktLemma('wzf', 'توظيف'), verb('وظف-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wzf-tawazzuf',
			lemma: 'تَوَظُّف',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perbuatan mendapat pekerjaan atau jabatan',
			link: 'Maṣdar dari تَوَظَّفَ menurut data kata kerja Wiktionary. Artinya mengikuti arti kata kerja itu.',
			register: 'msa',
			sources: [verb('توظف-V-1', true)],
			confidence: 'low'
		},
		{
			id: 'wzf-wazifah',
			lemma: 'وَظِيفَة',
			kind: 'isim-jamid',
			pattern: 'فَعِيلَة',
			glossId:
				'jatah harian (makanan); bagian atau bayaran yang ditetapkan; (Wiktionary) pekerjaan, jabatan, tugas',
			link: 'Lane mencatat arti jatah harian berupa makanan, lalu bayaran cicilan yang ditetapkan pada waktu tertentu, dan kadar pajak tanah yang ditetapkan. Ibnu Fāris menjelaskan akar ini dengan menetapkan tiap waktu sekian makanan. Wiktionary memberi arti pekerjaan, jabatan, tugas, dan gaji; hubungan arti-arti itu dengan “yang ditetapkan” tidak dinyatakan oleh sumber.',
			kindEvidence: L(253),
			note: 'Jenisnya dipilih dari kandidat pola berdasarkan arti kata benda di Lane. Jamaknya وَظَائِف dan وُظُف menurut Wiktionary.',
			sources: [L(253), wiktLemma('wzf', 'وظيفة'), M],
			confidence: 'high'
		},
		{
			id: 'wzf-wazif',
			lemma: 'وَظِيف',
			kind: 'isim-jamid',
			pattern: 'فَعِيل',
			glossId: 'bagian kaki hewan dari atas pergelangan sampai sendi betis',
			link: 'Ibnu Fāris menyebut arti pokok akar (menetapkan kadar) lalu menyatakan bahwa arti itu dipinjam untuk tulang betis, “seakan-akan sesuatu yang telah ditetapkan kadarnya”, yaitu bagian di atas الرسغ sampai الساق pada kaki hewan. Lane mencatat arti yang sama, dengan perincian bagian itu pada kuda dan unta.',
			kindEvidence: L(252),
			note: 'Jenisnya dipilih dari kandidat pola berdasarkan arti kata benda (anggota tubuh hewan) di Lane.',
			sources: [L(252), M],
			confidence: 'high'
		},
		{
			id: 'wzf-muwazzaf',
			lemma: 'مُوَظَّف',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'pegawai; pejabat; yang diberi tugas atau jabatan',
			link: 'Wiktionary mencatat مُوَظَّف sebagai isim maf‘ūl dari وَظَّفَ, yaitu yang ditugaskan, dan memberi arti pegawai, pejabat, dan pegawai negeri.',
			kindEvidence: wiktLemma('wzf', 'موظف'),
			note: 'Lane tidak memuat kata ini; artinya bersumber Wiktionary saja.',
			register: 'msa',
			sources: [wiktLemma('wzf', 'موظف'), verb('وظف-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wzf-muwazzif',
			lemma: 'مُوَظِّف',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang menugaskan; yang mempekerjakan',
			link: 'Pelaku وَظَّفَ menurut data kata kerja Wiktionary, tanpa arti tersendiri; artinya mengikuti arti kata kerja itu.',
			register: 'msa',
			sources: [verb('وظف-II-1', true)],
			confidence: 'low'
		}
	]
};
