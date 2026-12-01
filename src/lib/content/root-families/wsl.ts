import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wsl', 'وصل');
const L = (entry: number) => lane('uw1', entry);

/**
 * و ص ل: menyambung sesuatu dengan sesuatu; dari situ sampai, hubungan, dan menyampaikan.
 * Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const wsl: RootFamily = {
	root: 'وصل',
	slug: 'wsl',
	core: {
		short: 'Menyambung sesuatu dengan sesuatu; dari situ sampai, hubungan, dan menyampaikan.',
		id: 'Ibnu Fāris menyebut akar و ص ل sebagai satu asal yang menunjukkan ضم شيء إلى شيء حتى يعلقه: menyatukan sesuatu dengan sesuatu sampai melekat. Ia menambahkan bahwa الوصل adalah lawan الهجران (pemutusan hubungan). Wiktionary mencatat “terkait menyambungkan sesuatu” dan mendaftarkan ف ص ل dan ق ط ع sebagai lawan akar ini. Lane memulai dengan arti sampai di tujuan, lalu arti menjalin hubungan erat. Dalam daftar ini, sampai dibaca sebagai bersambung dengan tempat atau orang yang dituju; sumber tidak menyatakannya secara eksplisit. Huruf pertama و hilang pada beberapa bentuk (misalnya صِلَة), sehingga pola kata ditulis eksplisit di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ضَمُّ شَيْءٍ إِلَى شَيْءٍ',
		quotes: [
			maqayis(6, 115, 'وصل', 'الواو والصاد واللام: أصل واحد يدل على ضم شيء إلى شيء حتى يعلقه'),
			laneQuote('uw1', 211, 'arrived at, came to, reached, attained'),
			wiktQuote('wsl', 'وصل', 'Related to linking things together')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wsl-wasala',
			lemma: 'وَصَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'sampai; tiba; menyambung; menjalin hubungan',
			link: 'Lane mencatat arti pertama sampai atau tiba, lalu menjalin hubungan erat, memberi, dan menyambung satu kata dengan kata berikutnya tanpa berhenti. Ibnu Fāris menyebut وصلته به وصلا, menyambungkannya dengan sesuatu.',
			sources: [L(211), verb('وصل-1'), verb('وصل-2'), maqayisRef(6, 115, 'وصل'), w],
			confidence: 'high'
		},
		{
			id: 'wsl-wassala',
			lemma: 'وَصَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyambungkan; menyampaikan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat arti menyambung berkali-kali, dan membuat sesuatu sampai kepada seseorang. Wiktionary mencatat arti menyambungkan dan mengantarkan.',
			sources: [L(212), verb('وصل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wsl-waasala',
			lemma: 'وَاصَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'melanjutkan tanpa terputus; menjalin hubungan erat',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap atau bersama orang lain. Lane mencatat arti menjalin hubungan erat dengan seseorang, dan وَاصَلَ الصِّيَامَ, melanjutkan puasa tanpa jeda; arti umum “melanjutkan tanpa terputus” berasal dari data Wiktionary. Lane juga mencatat وَاصَلَا sebagai lawan قَاطَعَا.',
			sources: [L(213), verb('واصل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wsl-awsala',
			lemma: 'أَوْصَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menyampaikan; mengantarkan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian: membuat sampai. Lane mencatat arti menyebabkan sampai, membawa, dan menyerahkan kepada seseorang.',
			sources: [L(214), verb('أوصل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wsl-tawassala',
			lemma: 'تَوَصَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berusaha mencapai; memperoleh jalan menuju',
			link: 'Bentuk V (تَفَعَّلَ) di sini menyatakan mengusahakan sesuatu (takalluf). Lane mencatat: ia berusaha dengan lemah lembut untuk memperoleh jalan atau kedekatan kepada seseorang, dan di entri bentuk I mencatat تَوَصَّلَ إِلَيْهِ searti dengan وَصَلَ إِلَيْهِ, sampai kepadanya.',
			sources: [L(215), L(211), verb('توصل-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-tawaasala',
			lemma: 'تَوَاصَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berhubungan; bersambung tanpa putus',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan. Wiktionary mencatat arti terikat dalam persahabatan dan bersambung berturut-turut.',
			sources: [verb('تواصل-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-ittasala',
			lemma: 'اِتَّصَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berhubungan dengan; bersambung dengan',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan akibat atau perbuatan yang mengenai diri pelaku (muṭāwa‘ah): menjadi tersambung. Lane mencatat اِتَّصَلَ بِهِ, “berhubungan dengannya”, dan menandainya pemakaian modern. Data kata kerja Wiktionary memberi arti berhubungan dengan dan menghubungi.',
			note: 'Asalnya اِوْتَصَلَ; huruf و melebur ke ت sehingga menjadi اِتَّصَلَ.',
			register: 'msa',
			sources: [L(216), verb('اتصل-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-wasl',
			lemma: 'وَصْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'penyambungan; persatuan (lawan perpisahan)',
			link: 'Lane mencatatnya sebagai maṣdar وَصَلَ dan sebagai persatuan, lawan فِرَاق atau فَصْل. Ibnu Fāris menyebut الوصل sebagai lawan الهجران.',
			kindEvidence: L(211),
			sources: [L(211), L(217), maqayisRef(6, 115, 'وصل'), w],
			confidence: 'high'
		},
		{
			id: 'wsl-wusul',
			lemma: 'وُصُول',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'kedatangan; sampainya',
			link: 'Maṣdar dari وَصَلَ dalam arti sampai, menurut data kata kerja Wiktionary.',
			kindEvidence: verb('وصل-2'),
			sources: [verb('وصل-2'), w],
			confidence: 'high'
		},
		{
			id: 'wsl-silah',
			lemma: 'صِلَة',
			kind: 'masdar',
			pattern: 'عِلَة',
			glossId: 'hubungan; pemberian; (tata bahasa) bagian penghubung',
			link: 'Lane mencatatnya sebagai maṣdar وَصَلَ, dan memberi arti hubungan, hadiah yang tidak perlu dibalas, serta bagian yang menyambung dalam tata bahasa. Lane menerangkan صِلَةُ الرَّحِمِ sebagai berbuat baik kepada kerabat.',
			kindEvidence: L(211),
			awaitsUstadz: true,
			note: 'Huruf و di awal hilang pada kata ini; wazannya عِلَة.',
			sources: [L(211), L(220), w],
			confidence: 'high'
		},
		{
			id: 'wsl-taushil',
			lemma: 'تَوْصِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penyambungan; penyampaian',
			link: 'Maṣdar dari وَصَّلَ menurut Lane dan data kata kerja Wiktionary.',
			sources: [L(212), verb('وصل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wsl-iishal',
			lemma: 'إِيصَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penyampaian; pengantaran',
			link: 'Maṣdar dari أَوْصَلَ menurut data kata kerja Wiktionary.',
			sources: [verb('أوصل-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-ittisal',
			lemma: 'اِتِّصَال',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'hubungan; kontak',
			link: 'Maṣdar dari اِتَّصَلَ menurut data kata kerja Wiktionary.',
			register: 'msa',
			sources: [verb('اتصل-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-wushlah',
			lemma: 'وُصْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'sambungan; alat penghubung; ikatan',
			link: 'Lane mencatat arti sarana penghubung atau pelekat. Wiktionary memberi arti “sambungan, ikatan, sendi”.',
			note: 'Data kata kerja Wiktionary (وصل-1) mendaftarkannya sebagai maṣdar وَصَلَ, sedangkan Lane dan halaman akar Wiktionary hanya memberi arti kata benda; jenisnya dibiarkan belum ditentukan.',
			sources: [L(221), verb('وصل-1'), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-waasil',
			lemma: 'وَاصِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang sampai; yang menyambung',
			link: 'Pelaku وَصَلَ menurut data kata kerja Wiktionary: yang sampai, atau yang menyambung.',
			sources: [verb('وصل-1'), verb('وصل-2'), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-muttasil',
			lemma: 'مُتَّصِل',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang bersambung; yang terhubung',
			link: 'Pelaku اِتَّصَلَ menurut data kata kerja Wiktionary. Lane memakai kata ini dalam istilah tata bahasa إِسْتِثْنَآءٌ مُتَّصِلٌ, yaitu pengecualian yang hal terkecualinya sejenis dengan asal pengecualiannya, lawan مُنْقَطِعٌ.',
			sources: [verb('اتصل-VIII-1', true), L(224), w],
			confidence: 'medium'
		},
		{
			id: 'wsl-mawsul',
			lemma: 'مَوْصُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang disambungkan; (tata bahasa) kata penghubung relatif seperti الَّذِي',
			link: 'Isim maf‘ūl dari وَصَلَ: yang disambung. Dalam tata bahasa, Lane mencatat مَوْصُول sebagai istilah untuk kata penghubung, misalnya الَّذِي dan مَنْ, yang harus disambung dengan صِلَة.',
			sources: [L(223), L(220), verb('وصل-1'), w],
			confidence: 'high'
		},
		{
			id: 'wsl-mawsil',
			lemma: 'مَوْصِل',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'sendi; tempat sambungan',
			link: 'Isim makān: tempat bertemunya dua bagian. Lane mencatat arti sendi atau tempat sambungan; Ibnu Fāris memberi contoh موصل البعير, bagian di antara bokong dan paha unta.',
			kindEvidence: L(222),
			note: 'Wiktionary juga mencatat nama kota الْمَوْصِل (Mosul) di bawah akar ini, tanpa menjelaskan hubungannya.',
			sources: [L(222), maqayisRef(6, 115, 'وصل'), w],
			confidence: 'medium'
		}
	]
};
