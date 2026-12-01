import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, wikt, wiktQuote } from './sources.js';

const w = wikt('qwl', 'قول');
const L = (entry: number) => lane('uq1', entry);

/**
 * ق و ل: ucapan. Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const qwl: RootFamily = {
	root: 'قول',
	slug: 'qwl',
	core: {
		short: 'Ucapan; dari situ berkata dan yang dikatakan.',
		id: 'Ibnu Fāris menyebut akar ق و ل sebagai satu asal yang sahih dengan sedikit kata, yaitu القول: ucapan dari mulut. Wiktionary menyebutnya terkait “berkata”. Akar ini memberi contoh akar lemah: huruf tengahnya و tampak sebagai و pada قَوْل tetapi menjadi alif pada قَالَ, sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Dari ucapan ini bercabang pelaku ucapan, yang diucapkan, dan orang yang banyak bicara. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'القَوْل مِنَ النُّطْق',
		quotes: [
			maqayis(5, 41, 'قول', 'القاف والواو واللام أصل واحد صحيح يقل كلمه، وهو القول من النطق.'),
			laneQuote('uq1', 383, 'A saying; something said'),
			wiktQuote('qwl', 'قول', 'Related to saying.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qwl-qala',
			lemma: 'قَالَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berkata; mengatakan',
			link: 'Kata kerja dasar akar ini: mengucapkan sesuatu. Huruf و di tengah menjadi alif (ق-و-ل menjadi قَالَ).',
			sources: [L(380), maqayisRef(5, 41, 'قول'), w],
			confidence: 'high'
		},
		{
			id: 'qwl-taqawwala',
			lemma: 'تَقَوَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengada-adakan ucapan atas seseorang; berdusta atas',
			link: 'Bentuk V (تَفَعَّلَ) umumnya bermakna bersusah payah atau berpura-pura melakukan perbuatan: memaksakan ucapan yang tidak pernah dikatakan. Lane mencatat arti “berdusta atas seseorang” (تَقَوَّلَ عَلَيْهِ).',
			sources: [L(381), w],
			confidence: 'medium'
		},
		{
			id: 'qwl-qawl',
			lemma: 'قَوْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'ucapan; perkataan',
			link: 'Kata benda dari قَالَ. Ibnu Fāris menyebutkan قَالَ يَقُولُ قَوْلًا, yaitu maṣdar dari kata kerjanya.',
			kindEvidence: maqayisRef(5, 41, 'قول'),
			sources: [L(383), maqayisRef(5, 41, 'قول'), w],
			confidence: 'high'
		},
		{
			id: 'qwl-maqul',
			lemma: 'مَقُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikatakan',
			link: 'Yang dikenai perbuatan قَالَ. Dalam tata bahasa, مَقُولُ القَوْلِ berarti isi ucapan, kata atau kalimat yang diucapkan.',
			sources: [L(388), w],
			confidence: 'high'
		},
		{
			id: 'qwl-qawwal',
			lemma: 'قَوَّال',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'banyak bicara; pandai berbicara',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang: orang yang sangat banyak atau sangat baik dalam berucap.',
			sources: [L(387), w],
			confidence: 'high'
		}
	]
};
