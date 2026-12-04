import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('aln', 'علن');
const L = (entry: number) => lane('u_E0', entry);
const M = () => maqayisRef(4, 111, 'علن');

/** ع ل ن: menampakkan sesuatu secara terbuka, sehingga terang-terangan dan diketahui umum. */
export const aln: RootFamily = {
	root: 'علن',
	slug: 'aln',
	core: {
		short: 'Menampakkan sesuatu secara terbuka, sehingga terang-terangan dan diketahui umum.',
		id: 'Ibnu Fāris menyebut akar ع ل ن sebagai asal yang sahih: ia menunjukkan إِظْهَار الشَّيْء (menampakkan sesuatu), الإِشَارَة (menunjuk), dan ظُهُورُهُ (sesuatu menjadi tampak). Ia memberi contoh عَلَنَ الأَمْرُ يَعْلُنُ, “urusan itu menjadi terang”, أَعْلَنْتُهُ أَنَا, “aku menampakkannya”, dan المُعَالَنَة sebagai padanan العِلَان. Wiktionary menyebutnya terkait dengan “keterbukaan (publisitas)”. Lane menaruh arti “urusan itu menjadi terbuka, nyata, diketahui umum” pada kata kerja dasar, dan “aku menampakkannya, menyiarkannya” pada bentuk IV. Dari makna ini bercabang kata kerja yang menjadi terbuka, kata kerja yang membuat terbuka, kata benda keterbukaan, dan sifat yang terbuka. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِظْهَارُ الشَّيْءِ',
		quotes: [
			maqayis(4, 111, 'علن', 'العين واللام والنون أصل صحيح يدل على إظهار الشيء'),
			laneQuote('u_E0', 2808, 'overt, open, manifest, public'),
			wiktQuote('aln', 'علن', 'related to publicity')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'aln-alana',
			lemma: 'عَلَنَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjadi terbuka; terang-terangan; diketahui umum (tentang suatu perkara)',
			link: 'Arti pokok akar ini. Ibnu Fāris menulis عَلَنَ الأَمْرُ يَعْلُنُ, “urusan itu menjadi tampak”. Lane mencatatnya sebagai “urusan, perkara, atau peristiwa itu menjadi terbuka, nyata, diketahui umum, tersiar”, dengan maṣdar عُلُون; Lane juga mencatat bentuk عَلِنَ (maṣdar عَلَن) dan عَلُنَ, serta عَلَانِيَة untuk ketiganya.',
			sources: [L(2808), verb('علن-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'aln-alana-announce',
			lemma: 'عَلَنَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengumumkan; menyiarkan',
			link: 'Data kata kerja Wiktionary mencatat pemakaian transitif bentuk I ini sebagai “membuat jadi diketahui umum, mengumumkan”, dengan maṣdar عَلْن. Lane memakai bentuk IV, أَعْلَنَ, untuk arti itu, dan mencatat bahwa bacaan عَلَنْتُهُ di satu cetakan Qāmūs keliru; yang benar عَلَّنْتُهُ (bentuk II). Lema ini hanya tercatat di satu sumber.',
			sources: [verb('علن-2'), L(2808), L(2811), w],
			confidence: 'low'
		},
		{
			id: 'aln-alana-iii',
			lemma: 'عَالَنَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bertindak terang-terangan terhadap seseorang; berterus terang kepada',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap orang lain atau timbal balik. Lane menyamakan عَالَنْتُهُمْ بِالأَمْرِ dengan جَاهَرْتُهُمْ بِهِ, “aku bersikap terbuka kepada mereka dalam urusan itu”, dan mencatat arti saling menyatakan apa yang ada dalam hati.',
			sources: [L(2810), w],
			confidence: 'high'
		},
		{
			id: 'aln-alana-iv',
			lemma: 'أَعْلَنَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengumumkan; menyiarkan; menyatakan secara terbuka',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat suatu urusan menjadi terbuka. Ibnu Fāris menulis وَأَعْلَنْتُهُ أَنَا di samping عَلَنَ الأَمْرُ. Lane mencatat أَعْلَنْتُهُ sebagai “aku menampakkannya, menyingkapkannya, menyiarkannya”.',
			sources: [L(2811), verb('أعلن-IV-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'aln-i-talana',
			lemma: 'اِعْتَلَنَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi terbuka; menjadi diketahui umum',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan menjadi demikian dengan sendirinya. Lane mencatat bahwa اِعْتَلَنَ berarti sama dengan عَلَنَ, dan Wiktionary mencatat arti “menjadi terbuka”.',
			sources: [L(2808), L(2812), w],
			confidence: 'medium'
		},
		{
			id: 'aln-istalana',
			lemma: 'اِسْتَعْلَنَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'berusaha menampakkan atau mengumumkan',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau berusaha mendapatkan sesuatu. Lane mencatat اِسْتَعْلَنَ (dari TA) dengan arti kira-kira “berusaha agar dirinya diketahui umum”, dan اِسْتِعْلَان (dari KL) sebagai “keinginan menyingkapkan atau menyiarkan”. Pada entri kata kerja dasar Lane juga menyebut اِسْتَعْلَنَ dengan arti sama dengan عَلَنَ, dan menambahkan bahwa untuk arti itu ia tidak mengetahui sandaran selain pemakaian masa kini. Wiktionary mencatat “berusaha menampakkan”.',
			sources: [L(2813), L(2808), w],
			confidence: 'low'
		},
		{
			id: 'aln-alan',
			lemma: 'عَلَن',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'keterbukaan; terang-terangan',
			link: 'Maṣdar dari عَلِنَ menurut Lane, yang mencatat عَلَن di antara maṣdar kata kerja dasar. Wiktionary memberi arti “umum, terbuka”.',
			kindEvidence: L(2808),
			sources: [L(2808), verb('علن-1'), w],
			confidence: 'high'
		},
		{
			id: 'aln-alaniyah',
			lemma: 'عَلَانِيَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالِيَة',
			glossId: 'keterbukaan; terang-terangan; lawan dari rahasia',
			link: 'Lane mencatat عَلَانِيَة sebagai maṣdar kata kerja dasar menurut K dan TA, tetapi sebagai kata benda biasa menurut Msb, dengan arti “keterbukaan”, lawan سِرّ (rahasia). Karena sumbernya berbeda pendapat, jenis katanya tidak ditetapkan.',
			sources: [L(2818), L(2808), verb('علن-1'), w],
			confidence: 'high'
		},
		{
			id: 'aln-ilan',
			lemma: 'إِعْلَان',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengumuman; perbuatan mengumumkan',
			link: 'Maṣdar dari أَعْلَنَ. Data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk IV, dan Lane menyebutnya di samping مُعَالَنَة dengan arti “bertindak terbuka”.',
			sources: [verb('أعلن-IV-1', true), L(2810), w],
			confidence: 'high'
		},
		{
			id: 'aln-mulan',
			lemma: 'مُعْلِن',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang mengumumkan',
			link: 'Pelaku أَعْلَنَ: yang membuat sesuatu menjadi terbuka. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk IV.',
			sources: [verb('أعلن-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'aln-mulan-pass',
			lemma: 'مُعْلَن',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang diumumkan; yang dinyatakan terbuka',
			link: 'Yang dikenai perbuatan أَعْلَنَ. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk IV.',
			kindEvidence: verb('أعلن-IV-1', true),
			sources: [verb('أعلن-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'aln-mualanah',
			lemma: 'مُعَالَنَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'sikap terbuka terhadap orang lain; saling menyatakan isi hati',
			link: 'Maṣdar dari عَالَنَ. Ibnu Fāris menulis وَالعِلَان: المُعَالَنَة. Lane menyamakannya dengan مُجَاهَرَة, “bertindak terbuka terhadap orang lain”, dan mencatat arti saling menyatakan apa yang ada dalam hati.',
			sources: [L(2810), M(), w],
			confidence: 'high'
		},
		{
			id: 'aln-alin-act',
			lemma: 'عَالِن',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'terbuka; nyata; diketahui umum (tentang suatu perkara)',
			link: 'Lane mencatat عَالِن sebagai partisip عَلَنَ yang dipakai untuk urusan, perkara, atau peristiwa yang terbuka, nyata, dan tersiar; عَلِن dan عَلِين berarti sama.',
			sources: [L(2821)],
			confidence: 'medium'
		},
		{
			id: 'aln-alin',
			lemma: 'عَلِن',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِل',
			glossId: 'terbuka; umum; diketahui umum',
			link: 'Sifat sesuatu yang berada dalam keadaan terbuka. Lane mencatatnya sebagai partisip عَلِنَ dan menyamakannya dengan عَالِن. Wiktionary mencatatnya sebagai kata sifat “umum, terbuka”.',
			kindEvidence: verb('علن-1'),
			sources: [L(2815), verb('علن-1'), w],
			confidence: 'medium'
		},
		{
			id: 'aln-ulanah',
			lemma: 'عُلَنَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَلَة',
			glossId: 'orang yang membuka rahasianya sendiri; orang yang tidak menyimpan rahasia',
			link: 'Lane mencatatnya sebagai orang yang membuka rahasianya, atau orang yang tidak mau menyimpan rahasia, jadi sesuatu yang cenderung menampakkan. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(2816)],
			confidence: 'medium'
		},
		{
			id: 'aln-ilan-iii',
			lemma: 'عِلَان',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'sikap terbuka terhadap orang lain',
			link: 'Maṣdar dari عَالَنَ, sepadan dengan مُعَالَنَة. Ibnu Fāris menulis وَالعِلَان: المُعَالَنَة, dan Lane mencatat عِلَان sebagai maṣdar عَالَنْتُ.',
			kindEvidence: L(2810),
			sources: [L(2810), M()],
			confidence: 'high'
		},
		{
			id: 'aln-allana',
			lemma: 'عَلَّنَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menampakkan; menyiarkan',
			link: 'Bentuk II (فَعَّلَ). Lane menyamakan عَلَّنْتُهُ dengan أَعْلَنْتُهُ, “aku menampakkannya, menyiarkannya”, dengan maṣdar تَعْلِين.',
			sources: [L(2809), L(2811)],
			confidence: 'medium'
		}
	]
};
