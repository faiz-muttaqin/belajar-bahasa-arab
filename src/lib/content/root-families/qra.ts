import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qra', 'قرء');
const L = (entry: number) => lane('uq0', entry);
/** Maqāyīs membahas akar ini di bawah judul قري. */
const M = (page: number) => maqayisRef(5, page, 'قرء', 'قري');

/**
 * ق ر ء: mengumpulkan menurut Ibnu Fāris dan Lane; akar ini juga memuat melafalkan dan membaca. Akar berhamzah: pola ditulis eksplisit,
 * tidak dibaca dari lema. Lane menulis akar ini قرأ, Maqāyīs membahasnya di bawah قري.
 */
export const qra: RootFamily = {
	root: 'قرء',
	slug: 'qra',
	core: {
		short:
			'Mengumpulkan sesuatu; akar ini juga memuat melafalkan dan membaca, pembaca, dan penelaahan.',
		id: 'Ibnu Fāris membahas akar ini dalam bab ق ر + huruf lemah (قري), yang menurutnya asal yang sahih yang menunjukkan جمع واجتماع, yaitu mengumpulkan dan berkumpul. Ia menambahkan bahwa bila bab ini dihamzahkan, ia sama dengan arti pertama itu. Lane memberi arti pertama قَرَأَ الشَّيْءَ “mengumpulkan sesuatu” dan menambahkan dalam kurung siku bahwa ini tampaknya umumnya dianggap arti dasar; arti membaca dan melafalkan dicatat sesudahnya. Wiktionary memberi empat kelompok makna: membaca, melafalkan, memanggil; menyatukan dan mengumpulkan; menelaah dan mengingat kembali; serta waktu yang berulang. Akar ini memuat kata untuk membaca, pembaca, pengajaran bacaan, dan penelaahan; hubungan arti membaca dengan arti mengumpulkan tidak dijelaskan untuk semua kata itu oleh sumber-sumber tersebut. Kata قَرْء dalam sumber berarti waktu dan dua arti lain yang berlawanan; Ibnu Fāris menyebut kata itu مشكلة (rumit). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'جَمْعٌ وَاجْتِمَاعٌ',
		quotes: [
			maqayis(5, 78, 'قرء', 'القاف والراء والحرف المعتل أصل صحيح يدل على جمع واجتماع.', 'قري'),
			maqayis(5, 79, 'قرء', 'وإذا همز هذا الباب كان هو والأول سواء.', 'قري'),
			laneQuote('uq0', 385, 'He collected together the thing'),
			wiktQuote(
				'qra',
				'قرء',
				'related to drawing together, matching, collecting, joining together pieces'
			)
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qra-qaraa',
			lemma: 'قَرَأَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membaca; melafalkan; mengumpulkan',
			link: 'Lane mencatat arti pertamanya “mengumpulkan sesuatu”, lalu “membaca” dan “melafalkan”. Lane mengutip pendapat bahwa membaca berarti melafalkan kata-kata secara tersambung. Ini asosiasi menurut Lane, bukan penetapan asal kata.',
			sources: [L(385), verb('قرأ-1'), M(79), w],
			confidence: 'high'
		},
		{
			id: 'qra-qaraa-iii',
			lemma: 'قَارَأَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membaca bersama seseorang, saling mengajar',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan dengan orang lain. Lane mencatat arti membaca atau belajar bersama seseorang, masing-masing mengajar yang lain.',
			sources: [L(387), w],
			confidence: 'medium'
		},
		{
			id: 'qra-aqraa',
			lemma: 'أَقْرَأَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengajari seseorang membaca atau melafalkan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat orang lain melakukan perbuatan. Lane mencatat arti guru membuat muridnya membaca, yaitu mengajarinya membaca.',
			sources: [L(388), verb('أقرأ-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'qra-istaqraa',
			lemma: 'اِسْتَقْرَأَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menelaah; menyelidiki; meminta seseorang membaca',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau berusaha mendapatkan sesuatu. Lane mencatat arti menyelidiki keadaan benda-benda untuk mengetahui sifatnya, dan juga menyelidiki sebuah buku untuk menemukan sesuatu. Lane juga mencatat اِسْتَقْرَأَهُ: meminta seseorang membaca atau melafalkan.',
			sources: [L(391), verb('استقرأ-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qra-qiraah',
			lemma: 'قِرَاءَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			verbForm: 1,
			glossId: 'bacaan; membaca',
			link: 'Lane mencatatnya sebagai maṣdar قَرَأَ dalam arti membaca atau melafalkan sebuah tulisan.',
			kindEvidence: L(385),
			sources: [L(385), verb('قرأ-1'), w],
			confidence: 'high'
		},
		{
			id: 'qra-iqraa',
			lemma: 'إِقْرَاء',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengajaran bacaan',
			link: 'Maṣdar dari أَقْرَأَ. Lane mencatatnya sebagai maṣdar dalam arti mengajari seseorang membaca.',
			sources: [L(388), verb('أقرأ-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qra-istiqraa',
			lemma: 'اِسْتِقْرَاء',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'penelaahan; penyelidikan',
			link: 'Maṣdar dari اِسْتَقْرَأَ. Wiktionary mencantumkannya di antara kata-kata akar ini, dan data kata kerja Wiktionary mengartikannya menelaah dan menyelidiki.',
			sources: [verb('استقرأ-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qra-quran',
			lemma: 'قُرْآن',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَان',
			glossId: 'bacaan; Al-Qur’an',
			link: 'Lane mencatat pendapat sebagian ahli bahwa kata ini pada asalnya maṣdar قَرَأْتُ, yaitu mengumpulkan atau membaca, lalu secara konvensional dipakai sebagai nama Kitab Allah yang diturunkan kepada Nabi Muhammad (rumusan Lane). Lane dan Ibnu Fāris juga mengutip alasan penamaan karena kitab itu “mengumpulkan” isinya.',
			awaitsUstadz: true,
			note: 'Lane juga mencatat pendapat lain bahwa kata ini nama diri dan tidak diturunkan dari قَرَأْتُ, jadi jenis katanya belum ditentukan. Penjelasan di sini hanya bahasa; tinjauan keagamaan menunggu ustadz.',
			sources: [L(396), L(385), M(79)],
			confidence: 'medium'
		},
		{
			id: 'qra-qari',
			lemma: 'قَارِئ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pembaca; yang membaca',
			link: 'Pelaku قَرَأَ. Lane mencatat arti orang yang membaca atau melafalkan.',
			sources: [L(400), verb('قرأ-1')],
			confidence: 'high'
		},
		{
			id: 'qra-maqru',
			lemma: 'مَقْرُوء',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dibaca',
			link: 'Yang dikenai perbuatan قَرَأَ. Lane mencatat صَحِيفَةٌ مَقْرُوءَةٌ, tulisan yang dibaca.',
			sources: [L(404), verb('قرأ-1')],
			confidence: 'high'
		},
		{
			id: 'qra-qarra',
			lemma: 'قَرَّاء',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'pembaca yang baik; orang yang pandai membaca',
			link: 'Pola فَعَّال umumnya menyatakan perbuatan yang banyak atau berulang. Lane mencatat arti pembaca atau pelafal yang baik, dan menyebutnya tidak memiliki jamak taksir.',
			awaitsUstadz: true,
			sources: [L(398)],
			confidence: 'medium'
		},
		{
			id: 'qra-muqri',
			lemma: 'مُقْرِئ',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'pengajar bacaan; yang mengajari orang membaca atau melafalkan',
			link: 'Pelaku أَقْرَأَ: yang membuat atau mengajari orang lain membaca. Lane mencatat kata yang sama juga dipakai untuk perempuan yang sedang haid atau suci, yaitu arti lain dari akar yang sama.',
			awaitsUstadz: true,
			sources: [L(402), verb('أقرأ-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qra-qar',
			lemma: 'قَرْء',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'waktu; masa haid atau masa suci',
			link: 'Lane mencatat tiga arti: haid, masa suci dari haid (dua arti yang berlawanan), dan waktu, serta menyebut arti waktu sebagai arti dasar menurut sebagian ahli. Ibnu Fāris mencatat bahwa قَرْء adalah waktu, kadang bagi suci dan kadang bagi haid, dan menyebut kata ini مشكلة.',
			awaitsUstadz: true,
			note: 'Kata ini memuat perbedaan pendapat para ahli menurut Lane. Penjelasan di sini hanya bahasa; jenis katanya belum ditentukan karena Lane menyebut maṣdar dan nama benda sekaligus.',
			sources: [L(392), M(79)],
			confidence: 'medium'
		}
	]
};
