import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('rhm', 'رحم');
const L = (entry: number) => lane('ur0', entry);

/** ر ح م: kelembutan hati, kasih dan belas kasih; dari situ rahmat, kerabat, dan rahim. */
export const rhm: RootFamily = {
	root: 'رحم',
	slug: 'rhm',
	core: {
		short: 'Kelembutan dan belas kasih; dari situ rahmat dan kekerabatan.',
		id: 'Ibnu Fāris menyebut akar ر ح م sebagai satu asal yang menunjuk pada kelembutan, kasih, dan belas kasih (الرقة والعطف والرأفة). Dari situ ia menjelaskan رَحِمَهُ (merasa iba lalu mengasihi), الرحم sebagai hubungan kekerabatan, lalu rahim perempuan yang dinamai dari kekerabatan itu. Lane menempatkan “rahim” sebagai arti utama رَحِم menurut sebagian sumber. Dua pembacaan ini tidak sama urutannya, dan keduanya dicatat di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الرِّقَّة وَالْعَطْف وَالرَّأْفَة',
		quotes: [
			maqayis(2, 497, 'رحم', 'الراء والحاء والميم أصل واحد يدل على الرقة والعطف والرأفة.'),
			laneQuote('ur0', 894, 'Mercy, pity, or compassion'),
			wiktQuote('rhm', 'رحم', 'relating to mercy')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rhm-rahima',
			lemma: 'رَحِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'mengasihani; menyayangi',
			link: 'Merasa iba terhadap seseorang dan condong berbuat baik kepadanya, sesuai makna inti kelembutan dan belas kasih.',
			sources: [L(883), verb('رحم-1'), w],
			confidence: 'high'
		},
		{
			id: 'rhm-rahhama',
			lemma: 'رَحَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendoakan agar dirahmati',
			link: 'Bentuk II dipakai untuk mengucapkan رَحِمَكَ اللّٰهُ kepada seseorang.',
			sources: [L(884), verb('رحم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'rhm-tarahama',
			lemma: 'تَرَاحَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling mengasihi',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik: saling berbelas kasih.',
			sources: [L(886), w],
			confidence: 'high'
		},
		{
			id: 'rhm-istarhama',
			lemma: 'اِسْتَرْحَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memohon dikasihani',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta: meminta belas kasih.',
			sources: [L(887), w],
			confidence: 'high'
		},
		{
			id: 'rhm-rahmah',
			lemma: 'رَحْمَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'kasih sayang; rahmat; belas kasih',
			link: 'Kata benda dari رَحِمَ: kelembutan hati yang mendorong berbuat baik. Lane mencatatnya sebagai maṣdar yang dipakai pula sebagai nama.',
			kindEvidence: L(894),
			awaitsUstadz: true,
			sources: [L(894), w],
			confidence: 'high'
		},
		{
			id: 'rhm-ruhm',
			lemma: 'رُحْم',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'kasih sayang; rahmat',
			link: 'Maṣdar lain dari رَحِمَ, sama artinya dengan رَحْمَة.',
			kindEvidence: L(894),
			sources: [L(894), w],
			confidence: 'high'
		},
		{
			id: 'rhm-marhamah',
			lemma: 'مَرْحَمَة',
			kind: 'masdar',
			pattern: 'مَفْعَلَة',
			glossId: 'kasih sayang; belas kasih',
			link: 'Maṣdar mīmī dari رَحِمَ, sama artinya dengan رَحْمَة.',
			kindEvidence: L(894),
			sources: [L(894), w],
			confidence: 'high'
		},
		{
			id: 'rhm-rahim',
			lemma: 'رَحِم',
			kind: 'isim-jamid',
			pattern: 'فَعِل',
			glossId: 'rahim; hubungan kekerabatan',
			link: 'Ibnu Fāris menjelaskan رحم sebagai hubungan kekerabatan, lalu rahim perempuan dinamai dari itu karena dari rahim lahir anak yang dikasihani. Lane mencatat “rahim” sebagai arti utama menurut sebagian sumber, jadi urutannya diperselisihkan.',
			kindEvidence: L(892),
			sources: [L(892), maqayisRef(2, 497, 'رحم'), w],
			confidence: 'medium'
		},
		{
			id: 'rhm-raahim',
			lemma: 'رَاحِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mengasihi',
			link: 'Pelaku perbuatan رَحِمَ.',
			sources: [L(904), verb('رحم-1')],
			confidence: 'high'
		},
		{
			id: 'rhm-marhum',
			lemma: 'مَرْحُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikasihani; almarhum',
			link: 'Yang dikenai perbuatan رَحِمَ. Arti “almarhum” adalah pemakaian umum masa kini yang dicatat Lane.',
			sources: [L(908), verb('رحم-1')],
			confidence: 'high'
		},
		{
			id: 'rhm-rahim-attr',
			lemma: 'رَحِيم',
			kind: 'mubalaghah',
			pattern: 'فَعِيل',
			glossId: 'Maha Penyayang; sangat pengasih',
			link: 'Lane, mengutip Baiḍāwī, menyebut الرحمن dan الرحيم sebagai nama yang dibentuk untuk menyatakan makna yang kuat dari رَحِمَ, seperti العليم dari عَلِمَ.',
			kindEvidence: L(898),
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(898), w],
			confidence: 'medium'
		},
		{
			id: 'rhm-rahman',
			lemma: 'رَحْمَان',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعْلَان',
			glossId: 'Maha Pengasih',
			link: 'Lane menggolongkannya dalam kelompok kata sifat yang menyatakan keadaan batin seperti غَضْبَانُ dan عَطْشَانُ, tetapi untuk Allah dibaca menurut makna akhirnya, yaitu perbuatan berbuat baik.',
			kindEvidence: L(898),
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(898), w],
			confidence: 'medium'
		},
		{
			id: 'rhm-arham',
			lemma: 'أَرْحَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih/paling penyayang',
			link: 'Bentuk perbandingan dari makna “penyayang”. Lane mencatat أَرْحَمُ الرَّاحِمِينَ sebagai ungkapan untuk Allah.',
			kindEvidence: L(905),
			awaitsUstadz: true,
			sources: [L(905)],
			confidence: 'high'
		}
	]
};
