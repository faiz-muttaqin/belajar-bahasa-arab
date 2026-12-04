import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('akhr', 'ءخر');
const L = (entry: number) => lane('u_A0', entry);
/** Ibnu Fāris menulis judul entri dengan أ (أخر); akar di sini ditulis dengan ء seperti di Wiktionary. */
const M = () => maqayisRef(1, 70, 'ءخر', 'أخر');

/**
 * ء خ ر: lawan dari mendahului, yaitu berada di belakang atau kemudian. Akar berhamzah (huruf
 * pertama ء): pola ditulis eksplisit, tidak dibaca dari lema. Lane memakai judul اخر. Kata
 * keagamaan (الآخِر, الآخِرَة, المُؤَخِّر) hanya dijelaskan secara bahasa dan menunggu ustadz.
 */
export const akhr: RootFamily = {
	root: 'ءخر',
	slug: 'akhr',
	core: {
		short:
			'Lawan dari mendahului: berada di belakang atau kemudian; dari situ akhir, menunda, dan yang lain.',
		id: 'Ibnu Fāris menyebut akar ء خ ر sebagai satu asal yang menjadi tempat kembali semua cabangnya, yaitu خِلَاف التَّقَدُّم (lawan dari mendahului). Ia menyebut bahwa ini adalah analogi yang ia ambil dari al-Khalīl: الآخِر adalah lawan المُتَقَدِّم, dan الأُخُر adalah lawan القُدُم, sebagaimana مَضَى قُدُمًا (maju) dan تَأَخَّرَ أُخُرًا (mundur). Dari situ ia memasukkan آخِرَة الرَّحْل dan مُؤَخَّره (bagian belakang pelana, lawan قَادِمَة dan مُقَدَّمه), مُؤْخِر العَيْن (sudut luar mata), dan بِعْتُكَ بَيْعًا بِأَخِرَةٍ, “aku menjualnya kepadamu dengan penangguhan” (نَظِرَة). Ia mengutip Ibnu Durayd bahwa الآخَر adalah “yang mengikuti yang pertama”. Wiktionary menyebut akar ini terkait “akhir (penghabisan)”. Lane menyebut آخَر (lain) “asalnya berarti lebih belakang”. Lane menyebut أَخَّرَ sebagai lawan قَدَّمَ dan تَأَخَّرَ sebagai lawan تَقَدَّمَ. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ التَّقَدُّمِ',
		quotes: [
			maqayis(
				1,
				70,
				'ءخر',
				'الهمزة والخاء والراء أصل واحد إليه ترجع فروعه، وهو خلاف التقدم',
				'أخر'
			),
			laneQuote('u_A0', 406, 'The last; aftermost; hindmost'),
			wiktQuote('akhr', 'ءخر', 'related to termination')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'akhr-akhkhara',
			lemma: 'أَخَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengundurkan; menunda; menaruh di belakang',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya berada di belakang atau kemudian. Lane mencatat “ia menaruhnya di belakang, mengundurkannya, menundanya, menangguhkannya”, lawan قَدَّمَ, dengan maṣdar تَأْخِير.',
			sources: [L(390), verb('أخر-II-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'akhr-takhkhara',
			lemma: 'تَأَخَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mundur; terlambat; tertinggal di belakang; datang kemudian',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menjadi demikian dengan sendirinya, seperti pasif dari أَخَّرَ. Lane mencatat “ia mundur, tertinggal di belakang, terlambat”, lawan تَقَدَّمَ. Ibnu Fāris menulis تَأَخَّرَ أُخُرًا sebagai lawan مَضَى قُدُمًا.',
			sources: [L(391), verb('تأخر-V-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'akhr-istakhara',
			lemma: 'اِسْتَأْخَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'mundur; tertinggal di belakang',
			link: 'Lane mencatat bahwa اِسْتَأْخَرَ bersinonim dengan تَأَخَّرَ dan merujuk ke entri bentuk V. Hanya Lane yang dikutip untuk kata ini.',
			sources: [L(391), L(392)],
			confidence: 'medium'
		},
		{
			id: 'akhr-akhir',
			lemma: 'آخِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			glossId: 'yang terakhir; yang paling belakang; akhir',
			link: 'Lane mencatat آخِر sebagai sifat berwazan فَاعِل dengan arti “yang terakhir, yang paling belakang”, dan sebagai kata benda “ujung, akhir”, lawan أَوَّل. Ibnu Fāris menyebut الآخِر sebagai lawan المُتَقَدِّم. Sumber yang dikutip tidak mencatat kata kerja bentuk I-nya. Wiktionary mencatat “terakhir, penghabisan” dan “akhir, kesimpulan”.',
			kindEvidence: L(406),
			awaitsUstadz: true,
			note: 'Bentuk ber-al, الآخِر, juga dikenal sebagai nama dalam daftar Asmaul Husna; Lane mencatat pemakaiannya bagi Allah. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [L(406), M(), w],
			confidence: 'high'
		},
		{
			id: 'akhr-akhirah',
			lemma: 'آخِرَة',
			kind: 'isim-fail',
			pattern: 'فَاعِلَة',
			glossId:
				'yang terakhir; yang kemudian (bentuk perempuan آخِر); الآخِرَة: akhirat, kehidupan yang kemudian',
			link: 'Lane mencatat آخِرَة sebagai bentuk perempuan آخِر, dan, untuk الدَّارُ الآخِرَة, sebagai kata sifat dengan sifat kata benda yang dominan. Lane menerjemahkannya “negeri atau kehidupan yang kemudian, yang terakhir”, dan Ibnu Fāris menulis آخِرَة الرَّحْل untuk bagian belakang pelana. Jenisnya mengikuti آخِر, yang disebut Lane sifat berwazan فَاعِل; sumber yang dikutip tidak mencatat kata kerja bentuk I-nya.',
			kindEvidence: L(406),
			awaitsUstadz: true,
			note: 'Kata ini dipakai dalam konteks keagamaan. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [L(406), M()],
			confidence: 'medium'
		},
		{
			id: 'akhr-akhar',
			lemma: 'آخَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lain; yang lain; salah satu dari dua',
			link: 'Menurut Lane, آخَر berasal dari أَخَّرَ dalam arti تَأَخَّرَ dan asalnya berarti “lebih belakang”, lalu dipakai untuk “yang lain, selain yang pertama”. Ibnu Fāris mengutip Ibnu Durayd: الآخَر adalah yang mengikuti yang pertama. Bentuk perempuannya أُخْرَى. Jenisnya dipilih dari kandidat pola berdasarkan keterangan Lane tentang arti asalnya.',
			kindEvidence: L(405),
			sources: [L(405), M()],
			confidence: 'high'
		},
		{
			id: 'akhr-ukhra',
			lemma: 'أُخْرَى',
			kind: 'isim-tafdil',
			pattern: 'فُعْلَى',
			glossId: 'lain; yang lain (bentuk perempuan)',
			link: 'Menurut Lane, أُخْرَى adalah bentuk perempuan آخَر. Lane juga mencatat أُخْرَى القَوْمِ, “yang terakhir dari kaum itu”, dan Ibnu Fāris menulis أُخْرَى القَوْمِ dan أُخْرَيَاتِهِمْ untuk bagian paling belakang rombongan.',
			kindEvidence: L(405),
			sources: [L(405), M()],
			confidence: 'medium'
		},
		{
			id: 'akhr-akhir-adj',
			lemma: 'أَخِير',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'terakhir; yang paling akhir',
			link: 'Lane menaruh أَخِير di samping آخِر dengan arti “yang terakhir, yang paling belakang”. Wiktionary mencatat “terakhir, penghabisan, terbaru”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(406), L(403), w],
			confidence: 'high'
		},
		{
			id: 'akhr-ukhur',
			lemma: 'أُخُر',
			kind: 'belum-ditentukan',
			pattern: 'فُعُل',
			glossId: 'bagian belakang',
			link: 'Lane mencatat أُخُر sebagai bagian belakang, lawan قُدُم. Ibnu Fāris, mengutip al-Khalīl, menulis الأُخُر نَقِيض القُدُم: مَضَى قُدُمًا وَتَأَخَّرَ أُخُرًا. Wiktionary mencatat “bagian belakang”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(394), M(), w],
			confidence: 'medium'
		},
		{
			id: 'akhr-muakhkhir',
			lemma: 'مُؤَخِّر',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang mengundurkan atau menunda',
			link: 'Pelaku أَخَّرَ: yang menaruh sesuatu di belakang atau menundanya. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk II. Lane hanya mencatat bentuk ber-al sebagai nama Allah, lawan المُقَدِّم.',
			awaitsUstadz: true,
			note: 'Bentuk ber-al, المُؤَخِّر, juga dikenal sebagai nama dalam daftar Asmaul Husna; Lane mencatat pemakaiannya bagi Allah. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [verb('أخر-II-1', true), L(411)],
			confidence: 'high'
		},
		{
			id: 'akhr-muakhkhar',
			lemma: 'مُؤَخَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'bagian belakang; yang dibelakangkan',
			link: 'Yang dikenai perbuatan أَخَّرَ: yang ditaruh di belakang. Lane mencatatnya sebagai bagian belakang atau terakhir dari sesuatu, lawan مُقَدَّم, misalnya مُؤَخَّر رَأْسِهِ, “bagian belakang kepalanya”. Ibnu Fāris menulis مُؤَخَّر الرَّحْل sebagai lawan مُقَدَّمه.',
			kindEvidence: verb('أخر-II-1', true),
			sources: [L(410), verb('أخر-II-1', true), M()],
			confidence: 'high'
		},
		{
			id: 'akhr-muakhkharah',
			lemma: 'مُؤَخَّرَة',
			kind: 'belum-ditentukan',
			pattern: 'مُفَعَّلَة',
			glossId: 'bagian belakang pelana (Lane); pantat, bagian belakang tubuh (Wiktionary)',
			register: 'msa',
			link: 'Lane mencatat مُؤَخَّرَة di antara sebutan bagian belakang pelana, bersama آخِرَة. Wiktionary mencatat arti “pantat, bagian belakang tubuh”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(406), L(410), w],
			confidence: 'medium'
		},
		{
			id: 'akhr-takhir',
			lemma: 'تَأْخِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penundaan; pengunduran; penangguhan',
			link: 'Maṣdar dari أَخَّرَ. Lane mencatat تَأْخِير sebagai maṣdarnya. Wiktionary mencatat arti “penundaan, penangguhan”. Ibnu Fāris juga menulis بِعْتُكَ بَيْعًا بِأَخِرَةٍ, penjualan dengan penangguhan pembayaran (Lane 397).',
			sources: [L(390), L(397), verb('أخر-II-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'akhr-takhkhur',
			lemma: 'تَأَخُّر',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'keterlambatan; kemunduran',
			link: 'Maṣdar dari تَأَخَّرَ. Data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk V.',
			sources: [verb('تأخر-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'akhr-mutakhkhir',
			lemma: 'مُتَأَخِّر',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang terlambat; yang datang kemudian; yang belakangan',
			link: 'Pelaku تَأَخَّرَ: yang berada di belakang atau datang kemudian. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk V, dan Lane menunjuk ke kata kerjanya dengan arti “orang dari masa yang lebih kemudian”.',
			sources: [L(414), verb('تأخر-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'akhr-akhiran',
			lemma: 'أَخِيرًا',
			kind: 'belum-ditentukan',
			glossId: 'akhirnya; pada akhirnya; baru-baru ini',
			link: 'Lane mencatat جَاءَ أَخِيرًا di samping جَاءَ آخِرًا, “ia datang paling akhir”. Wiktionary mencatat arti “akhirnya, pada akhirnya, baru-baru ini”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(406), L(403), w],
			confidence: 'high'
		}
	]
};
