import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('us0', entry);
const M = maqayisRef(3, 136, 'سجل');

/**
 * س ج ل: mencurahkan setelah penuh. Dari ember besar (سَجْل) dan lomba menimba air (مُسَاجَلَة)
 * Ibnu Fāris menurunkan pula tulisan yang dicatat (سِجِلّ). Tidak ada halaman Appendix Wiktionary
 * untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const sjl: RootFamily = {
	root: 'سجل',
	slug: 'sjl',
	core: {
		short:
			'Tercurah setelah penuh; dari situ ember besar, saling mengimbangi, sesuatu yang diberikan kepada semua orang, dan catatan tertulis.',
		id: 'Ibnu Fāris menyebut akar س ج ل sebagai satu asal yang menunjukkan انْصِبَاب شَيْء بَعْدَ امْتِلَائِهِ, yaitu sesuatu yang tercurah setelah penuh. Contoh pertamanya adalah السَّجْل, ember besar. Lane membuka artikelnya dengan سَجَلَ المَاءَ, yaitu menuang air tanpa henti. Dari situ Ibnu Fāris menautkan المُسَاجَلَة (saling bersaing, yang asalnya dari menimba dengan ember), الشَّيْء المُسْجَل (yang tercurah kepada semua orang), dan السِّجِلّ (tulisan yang mengumpulkan banyak tulisan dan makna), yang menurutnya berasal dari السَّجْل dan المُسَاجَلَة. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'انْصِبَابُ الشَّيْءِ بَعْدَ امْتِلَائِهِ',
		quotes: [
			maqayis(3, 136, 'سجل', 'السين والجيم واللام أصل واحد يدل على انصباب شيء بعد امتلائه.'),
			laneQuote('us0', 442, 'He poured out, or forth, the water')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sjl-sajala',
			lemma: 'سَجَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menuang atau mencurahkan (air) tanpa henti',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut سجلت الماء فانسجل untuk air yang dicurahkan; Lane mencatat arti menuang air terus-menerus.',
			sources: [L(442), M],
			confidence: 'high'
		},
		{
			id: 'sjl-insajala',
			lemma: 'اِنْسَجَلَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'tercurah; mengalir keluar (air)',
			link: 'Bentuk VII (اِنْفَعَلَ) menyatakan akibat dari perbuatan: air yang dituang pun tercurah. Ibnu Fāris menyebut فانسجل sebagai akibat dari سجلت الماء.',
			sources: [L(447), M],
			confidence: 'high'
		},
		{
			id: 'sjl-sajl',
			lemma: 'سَجْل',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'ember besar berisi air; seember penuh',
			link: 'Contoh pertama Ibnu Fāris untuk makna inti: السَّجْل, ember besar (الدلو العظيمة); ia juga mengutip al-Khalīl: ملء الدلو, isi penuh sebuah ember. Lane mencatat arti ember berisi air, ember besar yang penuh, dan seember penuh.',
			note: 'Lane juga mencatat سَجْل sebagai maṣdar سَجَلَ dalam arti menuang.',
			kindEvidence: L(448),
			sources: [L(448), L(442), M],
			confidence: 'high'
		},
		{
			id: 'sjl-sijal',
			lemma: 'سِجَال',
			kind: 'belum-ditentukan',
			pattern: 'فِعَال',
			glossId:
				'ember-ember berisi air (jamak سَجْل); dalam الحَرْبُ سِجَالٌ: silih berganti menang dan kalah',
			link: 'Jamak سَجْل menurut Lane. Lane mengutip (TA) bahwa ungkapan الحَرْبُ سِجَالٌ berasal dari dua orang yang menimba air bergantian dengan dua ember; Ibnu Fāris menjelaskannya sebagai saling bertanding, kadang begini dan kadang begitu.',
			sources: [L(448), L(444), M],
			confidence: 'high'
		},
		{
			id: 'sjl-sajala-iii',
			lemma: 'سَاجَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bersaing mengimbangi; berlomba',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane mencatat arti bersaing dengannya, asalnya dalam menimba air: masing-masing mengeluarkan dalam embernya yang sepadan dengan milik lawannya.',
			sources: [L(444), M],
			confidence: 'high'
		},
		{
			id: 'sjl-musajalah',
			lemma: 'مُسَاجَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'persaingan saling mengimbangi',
			link: 'Maṣdar bentuk III dari سَاجَلَ. Ibnu Fāris mendefinisikan المُسَاجَلَة sebagai المُفَاخَرَة (saling membanggakan diri), dan menyebut asalnya dari ember (الدِّلَاء).',
			sources: [L(444), M],
			confidence: 'high'
		},
		{
			id: 'sjl-asjala',
			lemma: 'أَسْجَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi seember penuh; mengisi penuh bak minum ternak (الحَوْض)',
			link: 'Bentuk IV (أَفْعَلَ). Lane mencatat arti memberinya seember penuh (سَجْل) dan mengisi penuh bak minum ternak (الحَوْض).',
			sources: [L(445)],
			confidence: 'medium'
		},
		{
			id: 'sjl-musjal',
			lemma: 'مُسْجَل',
			kind: 'belum-ditentukan',
			pattern: 'مُفْعَل',
			glossId: 'yang dibolehkan bagi semua orang; tidak dilarang bagi siapa pun',
			link: 'Ibnu Fāris menyebut الشَّيْء المُسْجَل sebagai yang diberikan kepada semua orang, “seolah-olah tercurah begitu saja”. Lane mencatat arti yang sama, dan juga kata kerjanya pada bentuk IV: أَسْجَلَ لَهُمُ الأَمْرَ, menjadikan urusan itu bebas bagi mereka.',
			sources: [L(459), L(445), M],
			confidence: 'high'
		},
		{
			id: 'sjl-sajjala',
			lemma: 'سَجَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: '(hakim) menulis putusan dalam سِجِلّ; mencatat; (MSA) mendaftarkan',
			link: 'Bentuk II (فَعَّلَ). Lane mencatat arti “menulis سِجِلّ” untuk hakim, yaitu mencatat putusannya. Data Wiktionary memberi arti mendaftarkan dan mencatat.',
			sources: [L(443), verb('سجل-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'sjl-tasjil',
			lemma: 'تَسْجِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: '(hakim) penulisan putusan dalam سِجِلّ; pencatatan; (MSA) pendaftaran',
			link: 'Maṣdar bentuk II dari سَجَّلَ. Lane mencatat تَسْجِيل sebagai maṣdar سَجَّلَ.',
			sources: [L(443), verb('سجل-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'sjl-musajjal',
			lemma: 'مُسَجَّل',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dicatat; yang didaftarkan',
			link: 'Yang dikenai perbuatan سَجَّلَ. Data Wiktionary mendaftarnya sebagai participle pasif dari kata kerja ini.',
			kindEvidence: verb('سجل-II-1', true),
			register: 'msa',
			sources: [verb('سجل-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'sjl-tasajala',
			lemma: 'تَسَاجَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bersaing; saling mengimbangi',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تساجلوا sebagai saling bersaing, asalnya dalam menimba air; Ibnu Fāris menyebut إذا تساجل الرجلان, yaitu dua orang yang saling berebut dan masing-masing ingin mengalahkan yang lain.',
			sources: [L(446), M],
			confidence: 'high'
		},
		{
			id: 'sjl-musajjil',
			lemma: 'مُسَجِّل',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang mencatat; yang mendaftarkan',
			link: 'Pelaku perbuatan سَجَّلَ. Data Wiktionary mendaftarnya sebagai participle aktif dari kata kerja ini.',
			register: 'msa',
			sources: [verb('سجل-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'sjl-sijill',
			lemma: 'سِجِلّ',
			kind: 'belum-ditentukan',
			pattern: 'فِعِلّ',
			glossId: 'tulisan; gulungan atau lembar yang ditulisi; catatan putusan hakim',
			link: 'Ibnu Fāris menyebut السِّجِلّ berasal dari السَّجْل dan المُسَاجَلَة, karena ia tulisan yang mengumpulkan banyak tulisan dan makna. Lane mencatat arti tulisan, lembar yang ditulisi, dan catatan putusan hakim.',
			note: 'Lane juga mencatat beberapa arti lain yang tidak dimuat di sini.',
			sources: [L(450), M],
			confidence: 'high'
		}
	]
};
