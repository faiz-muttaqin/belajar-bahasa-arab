import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ud0', entry);
const M1 = maqayisRef(2, 288, 'دفع');
const W = wikt('dfa', 'دفع');

/**
 * د ف ع: menyingkirkan dengan dorongan. Ibnu Fāris: satu asal yang masyhur, تنحية الشيء. Dari situ
 * mendorong, menolak, membayar (menyerahkan), dan membela. Akar sehat: wazan dibaca dari lema.
 */
export const dfa: RootFamily = {
	root: 'دفع',
	slug: 'dfa',
	core: {
		short: 'Mendorong dan menyingkirkan: mendorong, menolak, membela, dan (kiasan) membayar.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal yang masyhur (أصل واحد مشهور) dengan makna تنحية الشيء, menyingkirkan sesuatu dari tempatnya: دفعت الشيء أدفعه دفعا; ودافع الله عنه السوء دفاعا, “Allah menolak keburukan darinya”; الدفعة dari hujan atau darah, dan الدفاع, banjir besar, semuanya diturunkan dari satu bagian mendorong bagian lain. Ia juga menyebut المدفع sebagai orang miskin yang ditolak saat meminta, dan unta yang mulia yang selalu ditunda pemakaiannya. Lane mencatat دَفَعَهُ sebagai mendorong, menolak, menyingkirkannya dengan kekuatan. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan mendorong ke belakang atau ke depan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَنْحِيَةُ الشَّيْءِ',
		quotes: [
			maqayis(2, 288, 'دفع', 'الدال والفاء والعين أصل واحد مشهور، يدل على تنحية الشيء'),
			maqayis(2, 288, 'دفع', 'يقال دفعت الشيء أدفعه دفعا'),
			laneQuote('ud0', 867, 'An instrument for impelling, propelling, or repelling'),
			wiktQuote('dfa', 'دفع', 'related to pushing back or forth')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dfa-dafaa',
			lemma: 'دَفَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mendorong; menolak; menyingkirkan; (kiasan) membayar',
			link: 'Kata kerja dasar akar ini. Lane mencatat دَفَعَهُ (مضارع يَدْفَعُ) sebagai “ia mendorongnya, menolaknya, dan menyingkirkannya dari tempatnya dengan kekuatan”. Ibnu Fāris menulis دفعت الشيء أدفعه دفعا. Data kata kerja Wiktionary memberi arti membayar, mendorong, dan menyingkirkan.',
			note: 'Arti “membayar” hanya dari data kata kerja Wiktionary; Lane dan Ibnu Fāris menguraikan arti mendorong dan menolak.',
			sources: [L(850), verb('دفع-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-dafa-masdar',
			lemma: 'دَفْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'dorongan; penolakan; pembayaran',
			link: 'Maṣdar دَفَعَ. Lane menulis inf. n. دَفْعٌ, دَفَاعٌ, dan مَدْفَعٌ untuk دَفَعَهُ, dan data kata kerja Wiktionary serta halaman Appendix mencatat دَفْع sebagai maṣdar.',
			kindEvidence: L(850),
			sources: [L(857), L(850), verb('دفع-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-dafi',
			lemma: 'دَافِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mendorong; yang menolak; pendorong',
			link: 'Pelaku دَفَعَ. Lane mencatat دَافِعٌ sebagai partisip aktif دَفَعَ, “yang menolak”, dan data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(864), verb('دفع-1')],
			confidence: 'high'
		},
		{
			id: 'dfa-madfu',
			lemma: 'مَدْفُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang didorong; yang dibayarkan',
			link: 'Pasif دَفَعَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk I).',
			sources: [verb('دفع-1')],
			confidence: 'medium'
		},
		{
			id: 'dfa-dafah',
			lemma: 'دَفْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sekali dorong; satu dorongan',
			link: 'Lane mencatat دَفْعَةٌ sebagai satu dorongan, satu kali menyingkirkan. Halaman Appendix Wiktionary memberi arti “dorongan, sekali dorong”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(858), W],
			confidence: 'high'
		},
		{
			id: 'dfa-dufah',
			lemma: 'دُفْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'curahan sekaligus (hujan, darah, aliran)',
			link: 'Lane mencatat دُفْعَةٌ sebagai jumlah yang tercurah sekaligus, dari kantong atau bejana, hujan, darah, atau banjir. Ibnu Fāris menulis والدفعة من المطر والدم وغيره, “الدفعة dari hujan, darah, dan lainnya”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(859), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-dufaa',
			lemma: 'دُفَّاع',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّال',
			glossId: 'bagian utama yang mengalir deras (banjir atau ombak)',
			link: 'Lane mencatat دُفَّاعٌ sebagai bagian utama yang mengalir sekaligus atau deras dari ombak dan banjir. Ibnu Fāris menulis وأما الدفاع فالسيل العظيم, “الدفاع ialah banjir besar”, dan menjelaskan bahwa semuanya diturunkan dari satu bagian mendorong bagian lain.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(863), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-madfa',
			lemma: 'مَدْفَع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'saluran air',
			link: 'Lane mencatat مَدْفَعٌ sebagai saluran tempat air mengalir (jamak مَدَافِع). Halaman Appendix Wiktionary memberi arti “aliran air”.',
			kindEvidence: L(866),
			sources: [L(866), W],
			confidence: 'high'
		},
		{
			id: 'dfa-midfa',
			lemma: 'مِدْفَع',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'alat pendorong; yang kuat mendorong',
			link: 'Lane menulis dalam kurung siku bahwa arti pokok مِدْفَعٌ ialah alat untuk mendorong atau menolak; ia juga kata sifat yang kuat mendorong. Halaman Appendix Wiktionary memberi arti “yang mendorong atau menolak”. مِفْعَل pada umumnya nama alat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan.',
			note: 'Ibnu Fāris memakai المدفع untuk arti lain (orang miskin yang ditolak; unta yang dimuliakan).',
			kindEvidence: L(867),
			sources: [L(867), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-midfa-msa',
			lemma: 'مِدْفَع',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'meriam',
			register: 'msa',
			link: 'Lane mencatat dalam kurung siku bahwa dalam bahasa Arab masa kini مِدْفَعٌ berarti meriam, dan halaman Appendix Wiktionary memberi arti “meriam”.',
			kindEvidence: L(867),
			sources: [L(867), W],
			confidence: 'high'
		},
		{
			id: 'dfa-dafuu',
			lemma: 'دَفُوع',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'yang kuat atau sering mendorong dan menolak',
			link: 'Lane mencatat دَفُوعٌ, bersama مِدْفَعٌ, sebagai yang banyak atau keras mendorong dan menolak. Pola فَعُول pada umumnya menyatakan yang kuat atau berulang melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			kindEvidence: L(861),
			sources: [L(861), W],
			confidence: 'high'
		},
		{
			id: 'dfa-daffaa',
			lemma: 'دَفَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendorong sekuat-kuatnya; memaksa menuju sesuatu',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek atau menekankan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat دفّعهُ إِلَى كَذَا sebagai “ia memaksanya menuju hal itu”. Halaman Appendix Wiktionary menuliskan bentuk II dengan arti memaksa. Artinya sejalan dengan arah itu.',
			sources: [L(851), W],
			confidence: 'high'
		},
		{
			id: 'dfa-dafaa-iii',
			lemma: 'دَافَعَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membela; menangkis; mencegah; menunda',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat مُدَافَعَة sebagai berusaha mendorong atau menolak orang lain. Ibnu Fāris menulis ودافع الله عنه السوء دفاعا. Data kata kerja Wiktionary memberi arti membela, menangkis, dan menghalangi.',
			sources: [L(852), verb('دافع-III-1', true), M1, W],
			confidence: 'high'
		},
		{
			id: 'dfa-difaa',
			lemma: 'دِفَاع',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'pembelaan; pertahanan',
			link: 'Maṣdar دَافَعَ menurut data kata kerja Wiktionary (bersama مُدَافَعَة). Ibnu Fāris menulis ودافع الله عنه السوء دفاعا.',
			kindEvidence: verb('دافع-III-1', true),
			sources: [verb('دافع-III-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'dfa-tadafaa',
			lemma: 'تَدَافَعَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling mendorong; (ucapan) saling bertentangan',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تدافعوا sebagai “mereka saling mendorong atau menolak”, dan قَوْلٌ مُتَدَافِعٌ secara kiasan sebagai ucapan yang bagian-bagiannya saling bertentangan. Data kata kerja Wiktionary memberi arti saling mendorong.',
			sources: [L(854), L(873), verb('تدافع-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dfa-indafaa',
			lemma: 'اِنْدَفَعَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'terdorong; menyerbu; bergegas; mulai',
			link: 'Bentuk VII (اِنْفَعَلَ) pada umumnya menyatakan akibat atau pasif dari bentuk I (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat اندفع sebagai pasif-akibat دَفَعَهُ, “ia terdorong, tersingkir dari tempatnya”. Data kata kerja Wiktionary memberi arti menerjang dan memulai.',
			sources: [L(855), verb('اندفع-VII-1', true), W],
			confidence: 'high'
		}
	]
};
