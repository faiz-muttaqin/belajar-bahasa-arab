import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('slm', 'سلم');
const L = (entry: number) => lane('us0', entry);

/** س ل م: selamat dari cacat dan bahaya; dari situ damai, salam, berserah diri. */
export const slm: RootFamily = {
	root: 'سلم',
	slug: 'slm',
	core: {
		short: 'Selamat dari cacat dan bahaya; dari situ salam, damai, dan berserah diri.',
		id: 'Ibnu Fāris menyebut bagian terbesar akar س ل م berkisar pada kesehatan dan keselamatan: seseorang selamat dari cacat dan gangguan. Ia menambahkan bahwa الإسلام berarti الانقياد (tunduk), karena orang yang tunduk selamat dari penolakan dan pembangkangan. Wiktionary menggolongkannya sebagai “terkait keselamatan, keamanan; damai; berserah; menyerah”. Dari “selamat” ini bercabang salam, damai, penyerahan diri, dan nama tangga yang “menyampaikan” orang ke tempat tujuannya dengan selamat. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الصِّحَّة وَالْعَافِيَة',
		quotes: [
			maqayis(3, 90, 'سلم', 'السين واللام والميم معظم بابه من الصحة والعافية'),
			maqayis(3, 90, 'سلم', 'ومن الباب أيضا الإسلام، وهو الانقياد'),
			laneQuote('us0', 2106, 'Safety, security, immunity, or freedom'),
			wiktQuote('slm', 'سلم', 'related to safety, security; peace; submission; surrender')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'slm-salima',
			lemma: 'سَلِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'selamat; terbebas dari bahaya atau cacat',
			link: 'Arti dasarnya terhindar dari cacat dan bahaya, sesuai makna inti keselamatan.',
			sources: [L(2087), verb('سلم-1'), w],
			confidence: 'high'
		},
		{
			id: 'slm-sallama',
			lemma: 'سَلَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyelamatkan; menyerahkan; memberi salam',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat selamat. Dari situ menyerahkan dengan selamat dan memberi salam, yaitu mengucapkan harapan selamat.',
			sources: [L(2088), verb('سلم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'slm-aslama',
			lemma: 'أَسْلَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menyerahkan diri; tunduk',
			link: 'Menurut Ibnu Fāris, الإسلام adalah الانقياد (tunduk) karena yang tunduk selamat dari penolakan dan pembangkangan.',
			awaitsUstadz: true,
			sources: [L(2090), maqayisRef(3, 90, 'سلم'), w],
			confidence: 'medium'
		},
		{
			id: 'slm-istaslama',
			lemma: 'اِسْتَسْلَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menyerah; pasrah',
			link: 'Bentuk X (اِسْتَفْعَلَ). Lane menyamakannya dengan أَسْلَمَ dalam arti tunduk dan berserah.',
			sources: [L(2094), w],
			confidence: 'medium'
		},
		{
			id: 'slm-salamah',
			lemma: 'سَلَامَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'keselamatan',
			link: 'Maṣdar yang paling lazim dari سَلِمَ.',
			kindEvidence: L(2087),
			sources: [L(2087), L(2109), w],
			confidence: 'high'
		},
		{
			id: 'slm-salam',
			lemma: 'سَلَام',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'keselamatan; kedamaian; salam',
			link: 'Lane mencatat arti pertamanya sama dengan سَلَامَة: bebas dari cacat dan bahaya. Ucapan salam mengandung harapan agar penerima selamat.',
			kindEvidence: L(2087),
			awaitsUstadz: true,
			sources: [L(2087), L(2106), w],
			confidence: 'high'
		},
		{
			id: 'slm-silm',
			lemma: 'سِلْم',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'damai; perdamaian',
			link: 'Keadaan tanpa pertikaian, sehingga kedua pihak selamat. Lane mencatatnya sebagai salah satu maṣdar dari سَلِمَ dan arti “peace, or reconciliation”.',
			kindEvidence: L(2087),
			sources: [L(2087), L(2097), w],
			confidence: 'medium'
		},
		{
			id: 'slm-taslim',
			lemma: 'تَسْلِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penyerahan; penyampaian salam',
			link: 'Maṣdar dari سَلَّمَ.',
			sources: [L(2088), verb('سلم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'slm-islam',
			lemma: 'إِسْلَام',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penyerahan diri; Islam',
			link: 'Maṣdar dari أَسْلَمَ. Lane mencatatnya sebagai sebutan umum bagi agama Islam.',
			awaitsUstadz: true,
			sources: [L(2116), maqayisRef(3, 90, 'سلم')],
			confidence: 'high'
		},
		{
			id: 'slm-salim',
			lemma: 'سَالِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'selamat; utuh; tak bercacat',
			link: 'Pelaku keadaan سَلِمَ: yang selamat.',
			sources: [L(2114), verb('سلم-1')],
			confidence: 'high'
		},
		{
			id: 'slm-muslim',
			lemma: 'مُسْلِم',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'orang yang berserah diri; Muslim',
			link: 'Pelaku أَسْلَمَ: yang berserah diri. Lane juga mencatatnya sebagai sebutan pemeluk Islam.',
			awaitsUstadz: true,
			sources: [L(2119), w],
			confidence: 'high'
		},
		{
			id: 'slm-salim-sifat',
			lemma: 'سَلِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'selamat; sehat; tak bercacat',
			link: 'Sifat yang melekat: tidak cacat. Lane menyamakannya dengan سَالِم; jenisnya dipilih dari kandidat pola berdasarkan arti itu.',
			kindEvidence: L(2108),
			sources: [L(2108), w],
			confidence: 'medium'
		},
		{
			id: 'slm-aslam',
			lemma: 'أَسْلَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih selamat; paling selamat',
			link: 'Bentuk perbandingan dari “selamat”.',
			kindEvidence: L(2115),
			sources: [L(2115), w],
			confidence: 'high'
		},
		{
			id: 'slm-sullam',
			lemma: 'سُلَّم',
			kind: 'isim-jamid',
			pattern: 'فُعَّل',
			glossId: 'tangga',
			link: 'Nama benda. Lane mengutip penjelasan bahwa tangga dinamai demikian karena ia “menyampaikan” orang ke tempat yang dituju, dan orang berharap selamat dengannya. Ibnu Fāris juga menyebut tangga sebagai kata yang berkaitan dengan السلامة, karena orang yang turun lewatnya diharapkan selamat.',
			kindEvidence: L(2113),
			sources: [L(2113), maqayisRef(3, 91, 'سلم')],
			confidence: 'medium'
		},
		{
			id: 'slm-islamiy',
			lemma: 'إِسْلَامِيّ',
			kind: 'isim-mansub',
			pattern: 'إِفْعَالِيّ',
			glossId: 'islami; berkaitan dengan Islam',
			link: 'Kata bernisbah dari إِسْلَام.',
			sources: [L(2117)],
			confidence: 'high'
		},
		{
			id: 'slm-silmiy',
			lemma: 'سِلْمِيّ',
			kind: 'isim-mansub',
			pattern: 'فِعْلِيّ',
			glossId: 'damai',
			link: 'Kata bernisbah dari سِلْم: yang bersifat damai.',
			sources: [w],
			confidence: 'high'
		}
	]
};
