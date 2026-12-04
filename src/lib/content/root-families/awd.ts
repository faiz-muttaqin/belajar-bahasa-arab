import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('awd', 'عود');
const L = (entry: number) => lane('u_E0', entry);

/**
 * ع و د: kembali dan mengulang; Ibnu Fāris memisahkan satu asal lagi, yaitu kayu.
 * Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const awd: RootFamily = {
	root: 'عود',
	slug: 'awd',
	core: {
		short: 'Kembali dan mengulang. Ibnu Fāris menyebut satu asal lagi, yaitu kayu.',
		id: 'Ibnu Fāris menyebut dua asal sahih untuk akar ع و د. Asal pertama menunjukkan تثنية في الأمر, yaitu melakukan sesuatu untuk kedua kalinya: ia mengutip Al-Khalīl bahwa الْعَوْد adalah mengulang perkara setelah permulaannya, “ia memulai lalu kembali (عَادَ)”. Dari asal ini ia memasukkan الْعِيَادَة (menjenguk orang sakit), الْمَعَاد (tempat tujuan akhir), الْعَادَة (kebiasaan), dan الْعِيد (hari berkumpul; menurut Ibnu Fāris paling tepat dinamai demikian karena kembali setiap tahun). Asal kedua adalah الْعُود sebagai جنس من الخشب, jenis kayu. Wiktionary mencatat “terkait kembali”. Lane membuka entri dengan arti kembali, lalu mengulang, menjenguk, dan membiasakan. Kata dari asal kedua tidak dibaca sebagai turunan dari “kembali”, maka cabang diberi nomor asal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَثْنِيَةٌ فِي الْأَمْرِ',
		senses: ['kembali, mengulang', 'kayu'],
		quotes: [
			maqayis(4, 181, 'عود', 'العين والواو والدال أصلان صحيحان، يدل أحدهما على تثنية في الأمر'),
			maqayis(4, 181, 'عود', 'والآخر جنس من الخشب'),
			laneQuote('u_E0', 3388, 'He, or it, returned to it'),
			wiktQuote('awd', 'عود', 'Related to returning, to coming back')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'awd-aada',
			lemma: 'عَادَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'kembali; mengulang; menjadi (lagi)',
			link: 'Kata kerja dasar akar ini. Lane mencatat عَادَ إِلَيْهِ sebagai “ia kembali kepadanya”, lalu “mengulang” (بَدَأَ ثُمَّ عَادَ, ia memulai lalu mengulang) dan “menjadi”. Ibnu Fāris mengutip Al-Khalīl: الْعَوْد adalah mengulang perkara setelah permulaan.',
			senseIndex: 0,
			sources: [L(3388), verb('عاد-1'), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-aada-visit',
			lemma: 'عَادَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjenguk (orang sakit)',
			link: 'Lane mencatat عُدْتُهُ sebagai “aku menjenguknya”, umumnya orang sakit, dan menambahkan dalam kurung siku arti harfiah “aku datang kepadanya berkali-kali”. Ibnu Fāris menaruh الْعِيَادَة, أن تعود مريضا, dalam asal pertama. Wiktionary dan data kata kerja memberi arti menjenguk orang sakit sebagai kata kerja tersendiri.',
			senseIndex: 0,
			sources: [L(3388), verb('عاد-2'), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-aada-iv',
			lemma: 'أَعَادَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengembalikan; mengulang',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian: membuat sesuatu kembali. Lane mencatat اعاده sebagai “ia mengembalikannya ke tempatnya” dan “ia mengulanginya untuk kedua kalinya”.',
			senseIndex: 0,
			sources: [L(3391), verb('أعاد-IV-1', true), maqayisRef(4, 182, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-aawada',
			lemma: 'عَاوَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'kembali berulang kali; mengulangi; melanjutkan',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang terarah kepada sesuatu atau seseorang. Lane mencatat مُعَاوَدَة sebagai “kembali ke urusan semula” dan عاوده sebagai “ia kembali kepadanya berkali-kali”.',
			senseIndex: 0,
			sources: [L(3390), verb('عاود-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'awd-iataada',
			lemma: 'اِعْتَادَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'terbiasa; membiasakan diri',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku: membiasakan diri. Lane mencatat اعتاده sebagai “ia menjadi terbiasa kepadanya” atau menjadikannya kebiasaan, dan Ibnu Fāris menyebut اِعْتِيَاد الرَّجُل dan التَّعَوُّد dalam asal yang sama.',
			senseIndex: 0,
			sources: [L(3394), verb('اعتاد-VIII-1', true), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-istaada',
			lemma: 'اِسْتَعَادَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta agar kembali atau diulang; mendapatkan kembali',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya menyatakan meminta atau mencari. Lane mencatat استعاده sebagai “ia memintanya kembali” dan “ia memintanya mengulang sesuatu”. Arti “mendapatkan kembali” berasal dari data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [L(3395), verb('استعاد-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'awd-awwada',
			lemma: 'عَوَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membiasakan seseorang pada sesuatu',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain menjadi demikian: membuat orang terbiasa. Lane mencatat عوّده إِيَّاهُ sebagai “ia membiasakannya kepadanya”, misalnya membiasakan anjingnya berburu.',
			senseIndex: 0,
			sources: [L(3389), w],
			confidence: 'medium'
		},
		{
			id: 'awd-awd',
			lemma: 'عَوْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kembali; pengulangan',
			link: 'Lane mencatat عَوْدٌ sebagai maṣdar عَادَ, bersama عَوْدَة dan مَعَاد. Ibnu Fāris mengutip Al-Khalīl: الْعَوْد adalah تثنية الأمر عودا بعد بدء, mengulang perkara setelah permulaan.',
			kindEvidence: L(3388),
			senseIndex: 0,
			sources: [L(3388), L(3398), verb('عاد-1'), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-awdah',
			lemma: 'عَوْدَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'kembali; satu kali kembali',
			link: 'Lane mencatat عَوْدَةٌ sebagai maṣdar عَادَ, juga maṣdar untuk satu kali (nomina unitatis). Ibnu Fāris menulis: والعودة: المرة الواحدة, “sekali”.',
			kindEvidence: L(3388),
			senseIndex: 0,
			sources: [L(3388), L(3402), verb('عاد-1'), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-iaadah',
			lemma: 'إِعَادَة',
			kind: 'masdar',
			pattern: 'إِفَالَة',
			verbForm: 4,
			glossId: 'pengembalian; pengulangan',
			link: 'Maṣdar dari أَعَادَ menurut data kata kerja Wiktionary.',
			note: 'Asalnya إِعْوَاد (إِفْعَال); huruf و dibuang dan diganti ة di akhir, sehingga tampak sebagai إِفَالَة.',
			kindEvidence: verb('أعاد-IV-1', true),
			senseIndex: 0,
			sources: [verb('أعاد-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'awd-taawwada',
			lemma: 'تَعَوَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'terbiasa; membiasakan diri',
			link: 'Bentuk V (تَفَعَّلَ). Lane mencatat تعوّده, dan تعوّد الكلب الصيد (anjing itu terbiasa berburu), sebagai searti اِعْتَادَ. Ibnu Fāris menyebut التَّعَوُّد bersama اِعْتِيَاد الرَّجُل.',
			senseIndex: 0,
			sources: [L(3394), L(3392), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-itiyad',
			lemma: 'اِعْتِيَاد',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pembiasaan; kebiasaan',
			link: 'Maṣdar dari اِعْتَادَ menurut data kata kerja Wiktionary. Ibnu Fāris menyebut اِعْتِيَاد الرَّجُل di antara kata dari asal pertama.',
			senseIndex: 0,
			sources: [verb('اعتاد-VIII-1', true), maqayisRef(4, 181, 'عود')],
			confidence: 'medium'
		},
		{
			id: 'awd-maad-return',
			lemma: 'مَعَاد',
			kind: 'masdar',
			pattern: 'مَفْعَل',
			glossId: 'kembali',
			link: 'Lane mencatat مَعَادٌ sebagai maṣdar عَادَ dan menerangkan bahwa asalnya مَعْوَدٌ. Data kata kerja Wiktionary mendaftarkannya di antara maṣdar عَاد.',
			kindEvidence: L(3388),
			senseIndex: 0,
			sources: [L(3388), L(3414), verb('عاد-1'), w],
			confidence: 'high'
		},
		{
			id: 'awd-maad-place',
			lemma: 'مَعَاد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat kembali; tempat tujuan akhir',
			link: 'Lane mencatat مَعَادٌ sebagai “tempat yang dituju seseorang atau sesuatu untuk kembali”, padanan مَرْجِع dan مَصِير. Ibnu Fāris menulis: الْمَعَاد كل شيء إليه المصير. Lane juga mencatat pemakaian khusus الْمَعَاد untuk الآخِرَة; penjelasannya di sini hanya dari sisi bahasa.',
			note: 'Pemakaian الْمَعَاد untuk kehidupan akhirat adalah istilah keagamaan; di sini hanya dicatat arti bahasa dari kamus.',
			kindEvidence: L(3414),
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(3414), maqayisRef(4, 181, 'عود'), verb('عاد-1'), w],
			confidence: 'high'
		},
		{
			id: 'awd-iyadah',
			lemma: 'عِيَادَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'kunjungan kepada orang sakit; menjenguk',
			link: 'Lane mencatat عِيَادَةٌ sebagai maṣdar عُدْتُهُ, “aku menjenguknya”. Ibnu Fāris menyebut: ومن الباب العيادة: أن تعود مريضا.',
			note: 'Arti “klinik” (tempat praktik dokter) tidak tercatat di Lane, Maqāyīs, atau halaman akar Wiktionary yang disimpan, jadi tidak dicantumkan sebagai arti.',
			kindEvidence: L(3388),
			senseIndex: 0,
			sources: [L(3388), verb('عاد-2'), maqayisRef(4, 181, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-aadah',
			lemma: 'عَادَة',
			kind: 'belum-ditentukan',
			glossId: 'kebiasaan; adat',
			link: 'Lane mencatat عَادَةٌ sebagai “kebiasaan, tata cara”, dan menyebut disebut demikian karena orang kembali kepadanya berkali-kali. Ibnu Fāris mengartikannya الدربة (pembiasaan) dan sikap terus-menerus pada sesuatu.',
			note: 'Wazan dan jenis kata ini tidak ditetapkan oleh sumber yang dikutip.',
			senseIndex: 0,
			sources: [L(3401), maqayisRef(4, 182, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-aaid',
			lemma: 'عَائِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang kembali; yang menjenguk (orang sakit)',
			link: 'Pelaku عَادَ. Lane mencatat عَائِدٌ sebagai orang yang menjenguk orang sakit, dan juga setiap orang yang datang berkali-kali kepada orang lain. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il عَادَ.',
			senseIndex: 0,
			sources: [L(3411), verb('عاد-1'), verb('عاد-2'), w],
			confidence: 'high'
		},
		{
			id: 'awd-muid',
			lemma: 'مُعِيد',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang mengulang; yang mengembalikan',
			link: 'Pelaku أَعَادَ. Lane mencatat مُعِيدٌ untuk orang yang cakap melakukan sesuatu karena sudah terbiasa, dan mencatat pemakaian الْمُبْدِئُ الْمُعِيدُ untuk Allah. Ibnu Fāris menulis: والله تعالى المبدئ المعيد، وذلك أنه أبدأ الخلق ثم يعيدهم (dikutip apa adanya).',
			note: 'Penjelasan di sini hanya arti bahasa; makna sebagai nama Allah menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(3416), verb('أعاد-IV-1', true), maqayisRef(4, 181, 'عود')],
			confidence: 'medium'
		},
		{
			id: 'awd-eid',
			lemma: 'عِيد',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'hari raya; perayaan yang berulang',
			link: 'Lane mencatat عِيدٌ, asalnya عِوْدٌ, sebagai hari pertemuan atau perayaan berkala yang disebut demikian karena kembali setiap tahun, atau karena orang kembali kepadanya. Ibnu Fāris menyebut dua kemungkinan asal kata: dari عَادَ (mereka kembali kepadanya) atau karena ia kembali setiap tahun, dan menganggap yang kedua lebih kuat.',
			note: 'Jenis kata belum ditetapkan; sumber hanya menerangkan arti dan asal katanya.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(3400), maqayisRef(4, 183, 'عود'), w],
			confidence: 'high'
		},
		{
			id: 'awd-ud',
			lemma: 'عُود',
			kind: 'isim-jamid',
			pattern: 'فُعْل',
			glossId: 'kayu; ranting; kayu gaharu; ‘ūd (alat musik petik)',
			link: 'Ini kata dari asal kedua menurut Ibnu Fāris, yaitu kayu: الْعُود adalah كل خشبة دقت, setiap batang kayu yang ramping (ada pula yang berkata: setiap batang kayu), dan juga yang dipakai untuk pengasapan. Lane mencatat arti kayu, tongkat, ranting, kayu gaharu, dan alat musik ‘ūd. Kata ini tidak dibaca sebagai turunan dari “kembali”.',
			kindEvidence: L(3399),
			senseIndex: 1,
			sources: [L(3399), maqayisRef(4, 183, 'عود'), w],
			confidence: 'high'
		}
	]
};
