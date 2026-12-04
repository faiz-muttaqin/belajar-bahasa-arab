import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hsn', 'حسن');
const L = (entry: number) => lane('u_H0', entry);

/** ح س ن: baik dan indah, lawan buruk dan jelek (Ibnu Fāris: ضد القبح). */
export const hsn: RootFamily = {
	root: 'حسن',
	slug: 'hsn',
	core: {
		short:
			'Baik dan indah, lawan buruk dan jelek; dari situ memperbaiki, berbuat baik, dan menilai baik.',
		id: 'Ibnu Fāris menyebut akar ح س ن sebagai satu asal: الْحُسْن adalah ضد القبح, lawan jelek. Contohnya رجل حسن (laki-laki yang baik rupanya) dan امرأة حسناء. Ia menambahkan المحاسن sebagai lawan المساوي (keburukan, cela), dan menyatakan bahwa tidak ada lagi dalam bab itu selain ini. Wiktionary mencatat “terkait kebaikan”. Lane memberi arti حُسْن sebagai kebaikan atau keindahan, lawan قُبْح, dan arti kata kerja حَسُنَ sebagai memiliki sifat itu. Dari sini bercabang membuat sesuatu baik atau indah (حَسَّنَ), berbuat baik (أَحْسَنَ), menjadi baik (تَحَسَّنَ), dan menganggap baik (اِسْتَحْسَنَ). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ضِدُّ الْقُبْحِ',
		quotes: [
			maqayis(2, 57, 'حسن', 'الحاء والسين والنون أصل واحد. فالحسن ضد القبح.'),
			laneQuote('u_H0', 1252, 'Goodness, or goodliness,'),
			wiktQuote('hsn', 'حسن', 'Related to goodness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hsn-hasuna',
			lemma: 'حَسُنَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi baik; menjadi indah; menyenangkan',
			link: 'Kata kerja dasar akar ini. Lane mencatatnya sebagai “ia memiliki sifat حُسْن”: baik, umumnya indah, elok, dan menyenangkan. Wiktionary memberi arti menjadi baik, menyenangkan, dan indah.',
			sources: [L(1245), verb('حسن-1'), maqayisRef(2, 57, 'حسن'), w],
			confidence: 'high'
		},
		{
			id: 'hsn-hassana',
			lemma: 'حَسَّنَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memperbaiki; memperindah',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya baik atau indah. Lane mencatat حسّنه sebagai “ia menjadikannya حَسَن” dan “ia mempercantiknya”, dengan maṣdar تَحْسِين.',
			sources: [L(1246), verb('حسن-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-ahsana',
			lemma: 'أَحْسَنَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'berbuat baik; melakukan dengan baik; menguasai (suatu keahlian)',
			link: 'Bentuk IV (أَفْعَلَ) di sini berarti melakukan perbuatan yang حَسَن. Lane mencatat “ia berbuat baik”, أَحْسَنْتُ إِلَيْهِ (aku berbuat baik kepadanya), dan arti kiasan “ia mengetahui atau menguasainya dengan baik”. Lane juga mencatat bahwa dalam arti tak berobjek, أَحْسَنَ searti dengan حَسُنَ.',
			sources: [L(1248), verb('أحسن-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-tahassana',
			lemma: 'تَحَسَّنَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi baik; membaik; mempercantik diri',
			link: 'Bentuk V (تَفَعَّلَ). Lane mencatat تحسّن sebagai searti حَسُنَ, dan juga “ia mempercantik diri”. Wiktionary memberi arti membaik.',
			sources: [L(1249), verb('تحسن-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-istahsana',
			lemma: 'اِسْتَحْسَنَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap baik; menyetujui; menyukai',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya menyatakan menganggap atau mencari: menilai sesuatu sebagai حَسَن. Lane mencatat استحسنه sebagai “ia menganggapnya baik, menyetujuinya, menyukainya”.',
			sources: [L(1251), verb('استحسن-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-husn',
			lemma: 'حُسْن',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'kebaikan; keindahan',
			link: 'Lane mencatat حُسْنٌ sebagai maṣdar حَسُنَ, dengan arti kebaikan atau keindahan, lawan قُبْح. Ibnu Fāris merumuskannya الحسن ضد القبح.',
			kindEvidence: L(1245),
			sources: [L(1245), L(1252), verb('حسن-1'), maqayisRef(2, 57, 'حسن'), w],
			confidence: 'high'
		},
		{
			id: 'hsn-hasan',
			lemma: 'حَسَن',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'baik; indah; bagus',
			link: 'Lane mencatat حَسَنٌ sebagai sifat: yang memiliki sifat حُسْن, baik atau indah. Ibnu Fāris memakainya dalam رجل حسن, laki-laki yang baik rupanya.',
			note: 'Lane mengutip (TA) bahwa konon inilah satu-satunya sifat berwazan فَعَل selain بَطَل. Lane menyebutnya sifat, tetapi pola فَعَل di daftar proyek hanya berkandidat maṣdar atau isim jamid, jadi jenisnya dibiarkan belum ditentukan; data Wiktionary mencatatnya sebagai isim fā‘il bentuk I.',
			sources: [L(1253), verb('حسن-1'), maqayisRef(2, 57, 'حسن'), w],
			confidence: 'high'
		},
		{
			id: 'hsn-hasanah',
			lemma: 'حَسَنَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'kebaikan; perbuatan baik',
			link: 'Lane mencatat حَسَنَةٌ sebagai bentuk feminin حَسَنٌ, dan sebagai kata benda “perbuatan baik, kebaikan”, lawan سَيِّئَة. Pemakaiannya dalam teks keagamaan tidak dibahas di sini.',
			note: 'Jenis kata belum ditentukan oleh sumber; penjelasan teologis menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(1257), w],
			confidence: 'high'
		},
		{
			id: 'hsn-ahsan',
			lemma: 'أَحْسَن',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih baik; terbaik; lebih indah',
			link: 'Lane mencatat الأَحْسَنُ sebagai bentuk perbandingan dan tertinggi dari حُسْن, misalnya هُوَ الأَحْسَنُ, “ia yang lebih baik atau yang terbaik”.',
			kindEvidence: L(1267),
			sources: [L(1267), w],
			confidence: 'high'
		},
		{
			id: 'hsn-ihsan',
			lemma: 'إِحْسَان',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'berbuat baik; kebaikan',
			link: 'Maṣdar dari أَحْسَنَ. Lane mencatat الإِحْسَانُ sebagai lawan إِسَآءَة (berbuat buruk), dan sebagai berbuat sesuatu yang حَسَن. Penjelasan lebih jauh tentang istilah ini dalam kitab-kitab agama tidak dibahas di sini.',
			note: 'Hanya arti bahasa yang dicatat; makna istilah keagamaan menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(1248), verb('أحسن-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-tahsin',
			lemma: 'تَحْسِين',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbaikan; pemerindahan',
			link: 'Maṣdar dari حَسَّنَ menurut Lane dan data kata kerja Wiktionary.',
			sources: [L(1269), L(1246), verb('حسن-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-tahassun',
			lemma: 'تَحَسُّن',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perbaikan; membaiknya',
			link: 'Maṣdar dari تَحَسَّنَ menurut data kata kerja Wiktionary.',
			sources: [verb('تحسن-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hsn-istihsan',
			lemma: 'اِسْتِحْسَان',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'penilaian baik; persetujuan',
			note: 'Hanya arti bahasa; pemakaiannya sebagai istilah usul fikih tidak dibahas di sini.',
			link: 'Maṣdar dari اِسْتَحْسَنَ menurut data kata kerja Wiktionary. Lane memakainya dalam ucapan ahli nahwu صَرْفُ هٰذَا اسْتِحْسَانٌ وَالْمَنْعُ قِيَاسٌ: menjadikan kata ini munṣarif (bertanwin) adalah hal yang dianggap baik, sedangkan mencegahnya sesuai qiyās.',
			sources: [L(1251), verb('استحسن-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hsn-husna',
			lemma: 'حُسْنَى',
			kind: 'isim-tafdil',
			pattern: 'فُعْلَى',
			glossId: 'yang terbaik (bentuk feminin)',
			link: 'Lane mencatat الحُسْنَى sebagai bentuk feminin الأَحْسَنُ, lawan السُّوْءَى. Lane juga mencatat pemakaiannya dalam ungkapan keagamaan; penjelasan di sini hanya dari sisi bahasa.',
			note: 'Hanya arti bahasa; ungkapan keagamaan yang memuat kata ini menunggu ustadz.',
			kindEvidence: L(1267),
			awaitsUstadz: true,
			sources: [L(1267), L(1258)],
			confidence: 'medium'
		},
		{
			id: 'hsn-mustahsan',
			lemma: 'مُسْتَحْسَن',
			kind: 'isim-maful',
			pattern: 'مُسْتَفْعَل',
			verbForm: 10,
			glossId: 'yang dianggap baik; yang disetujui',
			link: 'Yang dikenai perbuatan اِسْتَحْسَنَ menurut data kata kerja Wiktionary.',
			kindEvidence: verb('استحسن-X-1', true),
			sources: [verb('استحسن-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hsn-muhsin',
			lemma: 'مُحْسِن',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang berbuat baik',
			link: 'Pelaku أَحْسَنَ. Lane mencatat مُحْسِنٌ sebagai “yang melakukan sesuatu yang حَسَن”.',
			sources: [L(1272), verb('أحسن-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsn-mahasin',
			lemma: 'مَحَاسِن',
			kind: 'belum-ditentukan',
			pattern: 'مَفَاعِل',
			glossId: 'bagian yang indah (pada tubuh); keindahan dan kebaikan (lawan keburukan)',
			link: 'Lane mencatat مَحَاسِنُ sebagai tempat atau bagian yang indah pada tubuh. Ibnu Fāris menulis: والمحاسن من الإنسان وغيره ضد المساوي, kebaikan lawan keburukan. Wiktionary menandainya hanya berbentuk jamak.',
			note: 'Kata ini berbentuk jamak; kategori jenis kata tidak mencakup jamak, jadi dibiarkan belum ditentukan.',
			sources: [L(1276), maqayisRef(2, 58, 'حسن'), w],
			confidence: 'high'
		},
		{
			id: 'hsn-hasnaa',
			lemma: 'حَسْنَاء',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَاء',
			glossId: 'perempuan yang cantik',
			link: 'Lane menyebut حَسْنَآءُ sebagai bentuk feminin untuk perempuan, dan Ibnu Fāris memberi contoh رجل حسن وامرأة حسناء. Lane mencatat bahwa bentuk maskulin padanannya, أَحْسَنُ, tidak dipakai untuk laki-laki dalam arti ini.',
			sources: [L(1253), maqayisRef(2, 57, 'حسن'), w],
			confidence: 'high'
		}
	]
};
