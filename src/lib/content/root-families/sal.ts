import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sal', 'سءل');
const L = (entry: number) => lane('us0', entry);
/** Ibnu Fāris menulis judul entri dengan أ (سأل); akar di sini ditulis dengan ء seperti di Wiktionary. */
const M = () => maqayisRef(3, 124, 'سءل', 'سأل');

/**
 * س ء ل: meminta dan bertanya. Akar berhamzah (huruf tengah ء): pola ditulis eksplisit,
 * tidak dibaca dari lema. Lane memakai judul سأل.
 */
export const sal: RootFamily = {
	root: 'سءل',
	slug: 'sal',
	core: {
		short: 'Meminta dan bertanya; dari situ pertanyaan, permintaan, peminta, dan yang ditanya.',
		id: 'Ibnu Fāris menyebut akar س ء ل sebagai satu kata (كَلِمَة وَاحِدَة) dengan contoh سَأَلَ يَسْأَلُ سُؤَالًا وَمَسْأَلَة. Ia tidak merumuskan maknanya dan hanya memberi contoh pemakaian itu. Wiktionary menyebutnya terkait “bertanya”, dan Lane menerangkan سَأَلَهُ sebagai bertanya kepadanya tentang sesuatu, atau meminta sesuatu darinya. Dari makna inti ini bercabang pertanyaan atau permintaan (سُؤَال, مَسْأَلَة), peminta atau penanya (سَائِل), yang ditanya (مَسْؤُول), dan orang yang banyak meminta (سُؤَلَة, سَأَّال). Huruf tengah ء ditulis berbeda menurut bentuknya (سَأَلَ, سُؤَال, مَسْؤُول, سَائِل, مَسْأَلَة), sehingga pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'السُّؤَالُ وَالمَسْأَلَةُ',
		quotes: [
			maqayis(3, 124, 'سءل', 'كلمة واحدة. يقال سأل يسأل سؤالا ومسألة.', 'سأل'),
			laneQuote(
				'us0',
				26,
				'He asked him such a thing; or asked him, interrogated him, questioned him'
			),
			wiktQuote('sal', 'سءل', 'related to asking')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sal-saala',
			lemma: 'سَأَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'bertanya; meminta; mengemis',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti bertanya kepada seseorang tentang sesuatu, dan arti meminta atau menuntut sesuatu (misalnya harta) darinya.',
			sources: [L(26), verb('سأل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'sal-saaala',
			lemma: 'سَاءَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menanyai; meminta pertanggungjawaban',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane menyebutnya seperti سَأَلَ dengan dua objek, dan data Wiktionary memberi arti menanyai atau meminta pertanggungjawaban.',
			sources: [verb('ساءل-III-1', true), L(27), w],
			confidence: 'high'
		},
		{
			id: 'sal-tasaala',
			lemma: 'تَسَاءَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bertanya; bertanya-tanya pada diri sendiri',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat arti mereka saling bertanya atau saling meminta, dan data Wiktionary menambahkan arti bertanya-tanya pada diri sendiri.',
			sources: [verb('تساءل-VI-1', true), L(30), w],
			confidence: 'high'
		},
		{
			id: 'sal-suaal',
			lemma: 'سُؤَال',
			kind: 'masdar',
			pattern: 'فُعَال',
			glossId: 'pertanyaan; permintaan',
			link: 'Maṣdar dari سَأَلَ. Ibnu Fāris menyebut سَأَلَ يَسْأَلُ سُؤَالًا. Lane menambahkan bahwa kata ini sering dipakai sebagai kata benda biasa, yaitu pertanyaan sebagai lawan jawaban, atau permintaan.',
			kindEvidence: L(35),
			sources: [L(35), L(26), verb('سأل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'sal-masalah',
			lemma: 'مَسْأَلَة',
			kind: 'masdar',
			pattern: 'مَفْعَلَة',
			glossId: 'pertanyaan; soal; hal yang diajukan untuk diputuskan',
			link: 'Maṣdar dari سَأَلَ menurut Lane dan Ibnu Fāris. Lane mencatat pemakaian kiasannya dengan arti “yang ditanyakan”: pertanyaan, soal, atau perkara yang diajukan untuk diputuskan.',
			kindEvidence: L(40),
			sources: [L(40), L(26), verb('سأل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'sal-suul',
			lemma: 'سُؤْل',
			kind: 'belum-ditentukan',
			pattern: 'فُعْل',
			glossId: 'permintaan; hal yang diminta',
			link: 'Lane menerangkan سُؤْل sebagai sesuatu yang diminta orang atau yang telah diminta seseorang. Lane juga mencatat bahwa pola فُعْل di sini dikatakan bermakna مَفْعُول.',
			note: 'Lane menyebut makna مَفْعُول, tetapi pola فُعْل itu ambigu dan jenisnya dibiarkan belum ditentukan. Kata ini muncul dalam ayat Al-Qur’an; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(31), w],
			confidence: 'medium'
		},
		{
			id: 'sal-sail',
			lemma: 'سَائِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang bertanya; yang meminta; peminta-minta',
			link: 'Pelaku dari سَأَلَ. Lane mencatat arti yang bertanya atau menuntut, dan juga orang miskin yang meminta sesuatu.',
			sources: [L(39), verb('سأل-1'), w],
			confidence: 'high'
		},
		{
			id: 'sal-masul',
			lemma: 'مَسْؤُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ditanya; yang dimintai; hal yang diminta',
			link: 'Yang dikenai perbuatan سَأَلَ. Lane menyebutnya isim maf‘ūl dari bentuk I, yang dipakai pula sebagai kata benda dengan arti hal yang diminta, seperti سُؤْل.',
			sources: [L(41), verb('سأل-1'), w],
			confidence: 'high'
		},
		{
			id: 'sal-sualah',
			lemma: 'سُؤَلَة',
			kind: 'mubalaghah',
			pattern: 'فُعَلَة',
			glossId: 'orang yang banyak bertanya atau meminta',
			link: 'Pola فُعَلَة menyatakan orang yang sering melakukan sesuatu. Ibnu Fāris menulis ورجل سؤلة: كثير السؤال, dan Lane menjadikannya kepala entri: seorang laki-laki yang banyak meminta.',
			kindEvidence: M(),
			sources: [L(34), M()],
			confidence: 'medium'
		},
		{
			id: 'sal-saaal',
			lemma: 'سَأَّال',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang banyak bertanya atau meminta',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane menyebut سُؤَلَة, orang yang banyak meminta, dan menyebut سَأَّال sebagai bentuk lain untuknya. Wiktionary mendaftarkannya sebagai kata sifat.',
			sources: [L(34), w],
			confidence: 'medium'
		},
		{
			id: 'sal-saul',
			lemma: 'سَؤُول',
			kind: 'belum-ditentukan',
			pattern: 'فَعُول',
			glossId: 'yang banyak bertanya atau meminta',
			link: 'Lane menyebut سَؤُول bersama سُؤَلَة dan سَأَّال sebagai orang yang banyak meminta. Wiktionary mendaftarkannya sebagai kata sifat.',
			note: 'Pola فَعُول itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(34), w],
			confidence: 'medium'
		},
		{
			id: 'sal-musaalah',
			lemma: 'مُسَاءَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'pemeriksaan dengan pertanyaan; permintaan pertanggungjawaban',
			link: 'Maṣdar dari سَاءَلَ menurut Lane dan data kata kerja Wiktionary, yang memberi arti menanyai atau meminta pertanggungjawaban.',
			sources: [L(27), verb('ساءل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'sal-tasaul',
			lemma: 'تَسَاؤُل',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'saling bertanya; bertanya-tanya',
			link: 'Maṣdar dari تَسَاءَلَ menurut data kata kerja Wiktionary.',
			sources: [verb('تساءل-VI-1', true)],
			confidence: 'medium'
		}
	]
};
