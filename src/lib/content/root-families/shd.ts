import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('shd', 'شهد');
const L = (entry: number) => lane('u$0', entry);
const M = (page: number) => maqayisRef(3, page, 'شهد');

/**
 * ش ه د: kehadiran, pengetahuan, dan pemberitahuan menurut Ibnu Fāris; dari situ bersaksi,
 * menyaksikan, saksi, dan tempat orang hadir. Akar sehat: wazan dibaca validator. Kata ibadah
 * (شَهَادَة, شَهِيد, تَشَهُّد, istisyhād) hanya dijelaskan secara bahasa dan menunggu ustadz.
 */
export const shd: RootFamily = {
	root: 'شهد',
	slug: 'shd',
	core: {
		short:
			'Kehadiran, pengetahuan, dan pemberitahuan; dari situ bersaksi, menyaksikan, saksi, dan tempat orang hadir.',
		id: 'Ibnu Fāris menyebut akar ش ه د sebagai asal yang menunjukkan حضور (kehadiran), علم (pengetahuan), dan إعلام (pemberitahuan), dan menurutnya tidak ada cabangnya yang keluar dari yang disebutkan itu; الشهادة menghimpun ketiganya, dan المشهد adalah tempat hadirnya orang banyak. Lane mencatat arti utama شَهِدَ (menurut L): ia memberitahukan apa yang disaksikannya dengan mata; lalu ia menyatakan apa yang diketahuinya, memberi kesaksian. Wiktionary menggolongkan akar ini sebagai “terkait menyaksikan”. Ibnu Fāris menempatkan الشَّهْد (madu dalam sarangnya) di luar asal ini (ومما شذ عن هذا الأصل), dan kata itu di bawah diberi catatan sama. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْحُضُور وَالْعِلْم وَالْإِعْلَام',
		quotes: [
			maqayis(
				3,
				221,
				'شهد',
				'الشين والهاء والدال أصل يدل على حضور وعلم وإعلام، لا يخرج شيء من فروعه عن الذي ذكرناه'
			),
			laneQuote(
				'u$0',
				1825,
				'Information of what one has witnessed, or seen or beheld with his eye'
			),
			wiktQuote('shd', 'شهد', 'related to witnessing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shd-shahida',
			lemma: 'شَهِدَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bersaksi; memberi kesaksian; menyatakan apa yang diketahui',
			link: 'Ibnu Fāris menyebut يقال شهد يشهد شهادة. Menurut Lane (dari L), arti utamanya: ia memberitahukan apa yang disaksikannya dengan mata; lalu ia menyatakan apa yang diketahuinya dan memberi kesaksian. Data kata kerja Wiktionary mencatat arti memberi kesaksian, menegaskan, dan mengesahkan.',
			sources: [M(221), L(1815), verb('شهد-2')],
			confidence: 'high'
		},
		{
			id: 'shd-shahida-hadir',
			lemma: 'شَهِدَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'hadir di; menyaksikan; mengalami sendiri',
			link: 'Ibnu Fāris memasukkan حضور (kehadiran) ke dalam asal ini. Lane mencatat شَهِدَهُ dengan maṣdar شُهُود sebagai “ia hadir di sana” (tempat atau pertemuan), dan شَهِدَهُ dengan maṣdar شَهَادَة sebagai “ia melihatnya dengan mata”. Data kata kerja Wiktionary mencatat arti menyaksikan, mengalami sendiri, dan hadir.',
			sources: [M(221), L(1815), verb('شهد-1')],
			confidence: 'high'
		},
		{
			id: 'shd-shahadah',
			lemma: 'شَهَادَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kesaksian; pemberitahuan tentang apa yang disaksikan',
			link: 'Ibnu Fāris menyebut الشهادة sebagai kata yang menghimpun kehadiran, pengetahuan, dan pemberitahuan. Lane menulisnya sebagai maṣdar شَهِدَ dan mengartikannya “pemberitahuan tentang apa yang disaksikan dengan mata” (arti utama menurut L), serta “pernyataan tentang apa yang diketahui”. Lane mencatat arti lain: sumpah, dan kematian di jalan agama Allah. Penjelasan ini hanya secara bahasa.',
			kindEvidence: L(1815),
			awaitsUstadz: true,
			sources: [M(221), L(1825), L(1815), verb('شهد-2'), w],
			confidence: 'high',
			note: 'Arti “ijazah, sertifikat” hanya dicatat Wiktionary (pemakaian masa kini).'
		},
		{
			id: 'shd-shahid',
			lemma: 'شَاهِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'saksi; orang yang hadir',
			link: 'Pelaku شَهِدَ. Lane mencatat arti “orang yang memberitahukan apa yang disaksikannya dengan mata”, “orang yang menyatakan apa yang diketahuinya”, dan “yang hadir”. Ibnu Fāris menyebut arti lisan dan malaikat untuk الشاهد, serta arti lain: cairan pada kepala bayi yang baru lahir, jamaknya الشهود.',
			sources: [M(221), L(1828), verb('شهد-1')],
			confidence: 'high'
		},
		{
			id: 'shd-shahid-martyr',
			lemma: 'شَهِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'saksi; orang yang gugur di jalan Allah',
			link: 'Lane menulis شَهِيدٌ sepadan dengan شَاهِدٌ, dan mencatat arti orang yang terbunuh di jalan agama Allah. Ibnu Fāris dan Lane menyebut beberapa alasan penamaan itu (menurut sebagian, karena malaikat rahmat hadir padanya; menurut yang lain, karena ia jatuh ke tanah, yang disebut الشاهدة). Lane mencatat الشَّهِيدُ juga sebagai nama Allah; penjelasannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [M(221), L(1824), L(1828)],
			confidence: 'high',
			note: 'Pola فَعِيل ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'shd-shuhud',
			lemma: 'شُهُود',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'kehadiran; hal menyaksikan',
			link: 'Lane mencatat شُهُود sebagai maṣdar شَهِدَهُ, “ia hadir di sana”, dan juga sebagai jamak شَاهِد yang menurut Lane asalnya maṣdar.',
			kindEvidence: verb('شهد-1'),
			sources: [L(1815), L(1828), verb('شهد-1'), w],
			confidence: 'high'
		},
		{
			id: 'shd-mashhad',
			lemma: 'مَشْهَد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat orang hadir atau berkumpul; pertemuan; adegan',
			link: 'Ibnu Fāris menyebut والمشهد: محضر الناس, tempat hadirnya orang banyak. Lane mencatat arti “tempat orang hadir atau berkumpul” dan, dalam kurung siku tambahan Lane sendiri: iring-iringan jenazah, tempat seorang syahid gugur atau dimakamkan, dan rupa lahiriah seseorang. Arti “adegan” hanya dicatat Wiktionary.',
			kindEvidence: L(1830),
			sources: [M(221), L(1830), w],
			confidence: 'high'
		},
		{
			id: 'shd-shahada-iii',
			lemma: 'شَاهَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'melihat dengan mata; menyaksikan; mengamati',
			link: 'Lane menulis شَاهَدَهُ sebagai padanan شَهِدَهُ, “ia menyaksikan atau melihatnya dengan mata”, dengan maṣdar مُشَاهَدَة. Halaman akar Wiktionary mencatat “menonton, melihat”, dan data kata kerja Wiktionary menambahkan memeriksa dan mengamati.',
			sources: [L(1815), verb('شاهد-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shd-mushahid',
			lemma: 'مُشَاهِد',
			kind: 'isim-fail',
			pattern: 'مُفَاعِل',
			verbForm: 3,
			glossId: 'yang menyaksikan; penonton',
			link: 'Pelaku شَاهَدَ. Halaman akar Wiktionary menuliskannya sebagai partisip aktif bentuk III dengan arti “penonton”, dan data kata kerja Wiktionary mendaftarkannya.',
			register: 'msa',
			sources: [verb('شاهد-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'shd-mushahadah',
			lemma: 'مُشَاهَدَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'penyaksian; hal melihat dengan mata',
			link: 'Maṣdar شَاهَدَ. Lane mencatat مُشَاهَدَة sebagai maṣdar شاهده dan menyebut, menurut Msb, bahwa شَهَادَة dikatakan sebagai kata benda dari المُشَاهَدَة.',
			sources: [L(1815), L(1825), verb('شاهد-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shd-ashhada',
			lemma: 'أَشْهَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadikan seseorang saksi; mengambil saksi; menghadirkan seseorang',
			link: 'Lane mencatat أَشْهَدْتُهُ عَلَى كَذَا sebagai “aku menjadikannya saksi atas hal itu” dan أَشْهَدَهُ sebagai “ia menghadirkannya”. Data kata kerja Wiktionary mencatat arti memanggil saksi.',
			sources: [L(1818), verb('أشهد-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'shd-istashhada',
			lemma: 'اِسْتَشْهَدَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta kesaksian; mengutip sebagai bukti',
			link: 'Lane mencatat اِسْتَشْهَدَهُ sebagai “ia meminta orang itu menyatakan apa yang disaksikannya atau memberi kesaksian”, dan, dalam kurung siku, “ia mengutip bait syair sebagai bukti arti sebuah kata”. Data kata kerja Wiktionary mencatat memanggil saksi, mengutip, dan menegaskan.',
			sources: [L(1820), verb('استشهد-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shd-istishhad',
			lemma: 'اِسْتِشْهَاد',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'permintaan kesaksian; pengutipan sebagai bukti; hal gugur sebagai syahid',
			link: 'Maṣdar اِسْتَشْهَدَ menurut data kata kerja Wiktionary dan halaman akarnya. Data kata kerja Wiktionary memuat dua bentuk X: اِسْتَشْهَدَ (memanggil saksi, mengutip) dan اُسْتُشْهِدَ (gugur sebagai syahid), dengan maṣdar yang sama. Lane mencatat اُسْتُشْهِدَ sebagai “ia terbunuh sebagai syahid di jalan agama Allah”. Penjelasan ini hanya secara bahasa.',
			awaitsUstadz: true,
			sources: [verb('استشهد-X-1', true), verb('استشهد-X-2', true), L(1820), w],
			confidence: 'medium'
		},
		{
			id: 'shd-tashahhud',
			lemma: 'تَشَهُّد',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'pembacaan tasyahud dalam shalat',
			link: 'Lane mencatat التَّشَهُّد dalam shalat sebagai pembacaan rangkaian kata yang dimulai dengan التَّحِيَّاتُ لِلّٰهِ, dinamai demikian karena di dalamnya ada kata أَشْهَدُ. Lane mencatat pula تَشَهَّدَ sebagai “ia mencari kematian syahid”. Penjelasan ini hanya secara bahasa.',
			awaitsUstadz: true,
			sources: [L(1819), verb('تشهد-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'shd-mashhud',
			lemma: 'مَشْهُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang disaksikan; yang dihadiri banyak orang',
			link: 'Yang dikenai perbuatan شَهِدَ. Lane mencatat مَجْلِسٌ مَشْهُودٌ, tempat pertemuan yang dihadiri banyak orang (kurung siku Lane), dan يَوْمٌ مَشْهُودٌ, hari yang dihadiri banyak orang. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif شَهِدَ.',
			sources: [L(1834), verb('شهد-1')],
			confidence: 'high'
		},
		{
			id: 'shd-shahd',
			lemma: 'شَهْد',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'madu dalam sarangnya; madu',
			link: 'Ibnu Fāris menyebut الشهد: العسل في شمعها (madu dalam lilin sarangnya) di antara kata yang menyimpang dari asal ini (ومما شذ عن هذا الأصل), jamaknya الشهاد. Lane mencatat arti madu, atau madu dalam sarangnya, dengan bacaan شَهْد dan شُهْد.',
			kindEvidence: L(1821),
			sources: [M(222), L(1821), w],
			confidence: 'high',
			note: 'Jenis isim jamid dipilih karena Lane menyebutnya sebagai nama bahan; pola فَعْل ambigu.'
		}
	]
};
