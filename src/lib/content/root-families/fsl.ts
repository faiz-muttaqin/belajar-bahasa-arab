import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('fsl', 'فصل');
const L = (entry: number) => lane('uf0', entry);

/** ف ص ل: memisahkan dan membedakan sesuatu dari sesuatu; dari situ sekat, sendi, perincian, dan penyapihan. */
export const fsl: RootFamily = {
	root: 'فصل',
	slug: 'fsl',
	core: {
		short: 'Memisahkan dan membedakan sesuatu dari sesuatu; dari situ sekat, sendi, dan perincian.',
		id: 'Ibnu Fāris menyebut akar ف ص ل sebagai kata yang sahih yang menunjukkan تمييز الشيء من الشيء وإبانته عنه: membedakan sesuatu dari sesuatu dan memisahkannya. Lane membuka entrinya dengan arti memisahkan dan membagi sesuatu dari yang lain. Wiktionary menggolongkannya “terkait pelepasan, pemisahan”, dan pada halaman akar و ص ل (menyambung) Wiktionary mendaftarkan ف ص ل sebagai lawannya. Dari makna ini, menurut sumber-sumber itu, bercabang sekat dan bagian, sendi tempat dua tulang bertemu, perincian, menyapih anak dari ibunya, dan memutuskan perkara antara dua pihak. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَمْيِيزُ الشَّيْءِ مِنَ الشَّيْءِ وَإِبَانَتُهُ عَنْهُ',
		quotes: [
			maqayis(4, 505, 'فصل', 'الفاء والصاد واللام كلمة صحيحة تدل على تمييز الشيء من الشيء وإبانته'),
			laneQuote('uf0', 1310, 'He separated, or divided'),
			wiktQuote('fsl', 'فصل', 'related to shedding, separation')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fsl-fasala',
			lemma: 'فَصَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memisahkan; menyapih; memutuskan perkara; pergi meninggalkan suatu tempat',
			note: 'Dalam arti memisahkan, mudhari‘-nya يَفْصِلُ dengan maṣdar فَصْل; dalam arti pergi meninggalkan tempat, Lane dan data Wiktionary memberi يَفْصُلُ dengan maṣdar فُصُول.',
			link: 'Arti dasarnya memisahkan atau membagi, sesuai makna inti. Lane mencatat arti turunannya: menyapih anak dari ibunya, memutuskan perkara antara dua pihak, dan keluar dari suatu tempat. Data kata kerja Wiktionary memisahkannya menjadi beberapa entri menurut arti itu.',
			sources: [L(1310), verb('فصل-1'), verb('فصل-2'), verb('فصل-3'), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-fassala',
			lemma: 'فَصَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memerinci; membagi menjadi bagian-bagian yang jelas',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan perbuatan yang dilakukan berulang atau menyeluruh. Lane mencatat arti membuat sesuatu terdiri atas bagian-bagian yang berbeda, membagi kambing menjadi anggota badan, dan menjelaskan secara rinci.',
			sources: [L(1311), verb('فصل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fsl-faasala',
			lemma: 'فَاصَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berpisah dari rekan atau mitra',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap atau bersama orang lain. Lane mencatat arti berpisah dari mitra dengan persetujuannya.',
			sources: [L(1312), verb('فاصل-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-infasala',
			lemma: 'اِنْفَصَلَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'terpisah; terlepas',
			link: 'Bentuk VII (اِنْفَعَلَ) umumnya bermakna pasif atau menjadi demikian dengan sendirinya: menjadi terpisah. Lane mencatat arti menjadi terpisah atau terbagi.',
			sources: [L(1313), verb('انفصل-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fsl-iftasala',
			lemma: 'اِفْتَصَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menyapih; memindahkan pohon kurma dari tempat tumbuhnya',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane mencatatnya searti dengan فَصَلَ dalam arti menyapih, dan mencatat اِفْتَصَلَ النَّخْلَةَ عَنْ مَوْضِعِهَا, memindahkan pohon kurma dari tempatnya. Ibnu Fāris memakai kata ini untuk anak unta yang lepas dari induknya (إذا افتصل عن أمه).',
			sources: [L(1314), L(1310), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-fasl',
			lemma: 'فَصْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemisahan; sekat; bagian (misalnya musim atau bagian bab)',
			link: 'Lane mencatatnya sebagai maṣdar فَصَلَ. Sebagai kata benda, Lane memberi arti sekat antara dua benda, tempat sendi, pembagian tahun menjadi musim (فُصُولُ السَّنَةِ), dan bagian dari sebuah bab.',
			kindEvidence: L(1310),
			note: 'Dalam bahasa modern kata ini juga lazim berarti “kelas”. Arti itu tidak ada di sumber yang dikutip di sini.',
			sources: [L(1310), L(1315), verb('فصل-1'), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-tafsil',
			lemma: 'تَفْصِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perincian; penjelasan terperinci',
			link: 'Maṣdar dari فَصَّلَ. Lane mencatat arti menjelaskan sesuatu secara rinci hingga terang (sama dengan تَبْيِين), dan potongan pakaian.',
			sources: [L(1311), verb('فصل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fsl-infisal',
			lemma: 'اِنْفِصَال',
			kind: 'masdar',
			pattern: 'اِنْفِعَال',
			verbForm: 7,
			glossId: 'perpisahan; keterlepasan',
			link: 'Maṣdar dari اِنْفَصَلَ menurut data kata kerja Wiktionary.',
			sources: [verb('انفصل-VII-1', true), L(1310), w],
			confidence: 'high'
		},
		{
			id: 'fsl-fisal',
			lemma: 'فِصَال',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'penyapihan',
			link: 'Lane mencatatnya sebagai maṣdar atau kata benda dari فَصَلَ dalam arti menyapih bayi dari ibunya.',
			kindEvidence: L(1317),
			sources: [L(1317), L(1310), verb('فصل-2'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-fasil',
			lemma: 'فَصِيل',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'anak unta yang telah disapih',
			link: 'Menurut Lane, anak unta yang telah disapih dari induknya. Ibnu Fāris menulis: الفصيل ولد الناقة إذا افتصل عن أمه.',
			note: 'Pola فَعِيل bisa menjadi beberapa jenis kata dan sumber tidak menetapkan satu jenis.',
			sources: [L(1318), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-fasilah',
			lemma: 'فَصِيلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'kerabat terdekat; cabang; golongan (faksi)',
			link: 'Lane mencatat arti pertama sepotong daging dari paha atau anggota badan, lalu kerabat terdekat seseorang, yang dikatakan berasal dari arti pertama itu. Wiktionary memberi arti “cabang, faksi”.',
			note: 'Pola فَعِيلَة bisa menjadi beberapa jenis kata dan sumber tidak menetapkan satu jenis.',
			sources: [L(1319), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-mafsil',
			lemma: 'مَفْصِل',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'sendi; tempat bertemunya dua tulang',
			link: 'Isim makān: tempat dua bagian bertemu dan terpisah. Lane mencatat arti tempat bertemunya dua tulang. Ibnu Fāris menulis والمفاصل: مفاصل العظام, sendi-sendi tulang.',
			kindEvidence: L(1325),
			sources: [L(1325), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-mifsal',
			lemma: 'مِفْصَل',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'lidah (kiasan)',
			link: 'Pola مِفْعَل menamai alat. Lane mencatat المِفْصَل sebagai lidah, yang diserupakan dengan alat; Ibnu Fāris menulis: والمفصل: اللسان، لأن به تفصل الأمور وتميز, karena dengannya perkara dipisahkan dan dibedakan.',
			sources: [L(1326), maqayisRef(4, 505, 'فصل')],
			confidence: 'medium'
		},
		{
			id: 'fsl-faasil',
			lemma: 'فَاصِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memisahkan; pemisah',
			link: 'Pelaku فَصَلَ. Lane mencatat arti yang memisahkan atau membuat sekat, dan contoh كَلَامٌ فَاصِلٌ, ucapan yang membedakan dengan tegas, serta حُكْمٌ فَاصِلٌ, putusan yang tegas.',
			sources: [L(1321), verb('فصل-1'), w],
			confidence: 'high'
		},
		{
			id: 'fsl-munfasil',
			lemma: 'مُنْفَصِل',
			kind: 'isim-fail',
			pattern: 'مُنْفَعِل',
			verbForm: 7,
			glossId: 'yang terpisah; yang terlepas',
			link: 'Pelaku اِنْفَصَلَ menurut data kata kerja Wiktionary: yang terpisah atau terlepas.',
			sources: [verb('انفصل-VII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-mufassal',
			lemma: 'مُفَصَّل',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang diperinci; (kalung) yang diselingi manik pemisah',
			link: 'Isim maf‘ūl dari فَصَّلَ menurut data kata kerja Wiktionary. Lane mencatat عِقْدٌ مُفَصَّلٌ, kalung yang di antara setiap dua mutiaranya diselipkan manik lain sebagai pemisah.',
			kindEvidence: verb('فصل-II-1', true),
			awaitsUstadz: true,
			note: 'Lane juga mencatat المُفَصَّل sebagai nama bagian Al-Qur’an; penjelasan di sini hanya secara bahasa dan menunggu ustadz.',
			sources: [L(1327), verb('فصل-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-faasilah',
			lemma: 'فَاصِلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId:
				'manik pemisah di antara dua manik lain; (kiasan) kata penutup ayat atau kalimat bersajak',
			link: 'Berpola sama dengan bentuk perempuan فَاصِل. Lane mencatat arti manik yang menjadi sekat di antara dua manik lain pada untaian, dan dari situ, secara kiasan, kata penutup ayat atau klausa bersajak (jamaknya فَوَاصِل).',
			awaitsUstadz: true,
			note: 'Pola فَاعِلَة itu ambigu; Lane memberi arti kata benda tanpa menyebut jenisnya.',
			sources: [L(1323), w],
			confidence: 'medium'
		},
		{
			id: 'fsl-faysal',
			lemma: 'فَيْصَل',
			kind: 'belum-ditentukan',
			pattern: 'فَيْعَل',
			glossId: 'pemutus; hakim; arbiter',
			link: 'Lane mencatat arti pemisahan yang tuntas antara dua pihak, lalu kiasan untuk hakim yang memutuskan perkara. Ibnu Fāris menulis: والفيصل: الحاكم.',
			note: 'Pola فَيْعَل tidak dikenal pengklasifikasi, jadi jenisnya belum ditentukan.',
			sources: [L(1322), maqayisRef(4, 505, 'فصل'), w],
			confidence: 'medium'
		}
	]
};
