import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uk1', entry);
const M = maqayisRef(5, 188, 'كفي', 'كفا');

/**
 * ك ف ي: cukup, yaitu mencukupi dan menanggung urusan. Akar lemah (huruf ketiga ي): pola ditulis
 * eksplisit, tidak dibaca dari lema. Tidak ada halaman Appendix Wiktionary dan Lane menulis akar ini
 * sebagai كفى: sumbernya Lane, Maqāyīs (di bawah judul كفا), data kata kerja Wiktionary, dan entri
 * lema Wiktionary.
 */
export const kfy: RootFamily = {
	root: 'كفي',
	slug: 'kfy',
	core: {
		short: 'Cukup: mencukupi, menanggung urusan, dan menolak keburukan dari seseorang.',
		id: 'Ibnu Fāris menyebut akar ini, yang ia tulis كفا, sebagai asal yang sahih (أصل صحيح) yang menunjukkan الحَسْب الذي لا مستزاد فيه, yaitu kecukupan yang tidak perlu ditambah lagi. Ia menulis كفاك الشيء يكفيك, “sesuatu itu mencukupimu”, dan كفى كفاية bila seseorang menangani urusan, serta menyebut كافيك. Lane mencatat كَفَى sebagai mencukupi atau memuaskan, misalnya كَفَانِى فُلَانٌ الأَمْرَ, “si fulan mencukupiku dalam urusan itu”, yaitu dengan menanggung pelaksanaannya bila baik atau mencegahnya bila buruk, dan mencatat arti menolak dan menghalangi sesuatu dari seseorang. Entri Wiktionary untuk كفى memberi arti mencukupi, melindungi, dan menghindarkan. Akar ini akar lemah (huruf ketiga ي), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الحَسْبُ الَّذِي لَا مُسْتَزَادَ فِيهِ',
		quotes: [
			maqayis(
				5,
				188,
				'كفي',
				'الكاف والفاء والحرف المعتل أصل صحيح يدل على الحسب الذي لا مستزاد فيه',
				'كفا'
			),
			maqayis(5, 188, 'كفي', 'وقد كفى كفاية، إذا قام بالأمر.', 'كفا'),
			laneQuote('uk1', 142, 'He, or it, sufficed, or contented')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary', 'wiktionary-roots'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'kfy-kafa',
			lemma: 'كَفَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mencukupi; memadai; cukup bagi seseorang',
			link: 'Kata kerja dasar akar ini. Lane mencatat كَفَى sebagai “ia mencukupi atau memuaskan”, dan كَفَانِى فُلَانٌ الأَمْرَ sebagai si fulan menanggung urusan itu bagiku. Ibnu Fāris menulis كفاك الشيء يكفيك. Wiktionary memberi arti “cukup bagi seseorang”.',
			sources: [L(142), verb('كفى-1'), M, wiktLemma('kfy', 'كفى')],
			confidence: 'high'
		},
		{
			id: 'kfy-kafa-melindungi',
			lemma: 'كَفَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menolak dan menghalangi (keburukan) dari seseorang; melindungi',
			link: 'Lane mencatat كَفَى (مضارع يَكْفِي, maṣdar كِفَايَة) juga bermakna دَفَعَ dan مَنَعَ bila diikuti مِنْ. Dalam kurung siku Lane menambahkan contoh كَفَاهُ الشَّرَّ, “ia menolak keburukan darinya”, lalu “ia membelanya dan membebaskannya dari keburukan itu”, untuk Allah dan manusia. Wiktionary dan data kata kerja mencatat arti melindungi.',
			note: 'Contoh dalam kurung siku adalah tambahan Lane sendiri.',
			sources: [L(142), verb('كفى-1'), wiktLemma('kfy', 'كفى')],
			confidence: 'high'
		},
		{
			id: 'kfy-kifayah',
			lemma: 'كِفَايَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'kecukupan; sesuatu yang mencukupi; penanggungan urusan seseorang',
			link: 'Lane mencatat كِفَايَة sebagai maṣdar كَفَى, dan sebagai “kecukupan, cukup, sesuatu yang mencukupi dan memungkinkan orang mendapat yang ia cari”. قَامَ بِكِفَايَتِهِ berarti ia menanggung nafkahnya. Ibnu Fāris menulis كفى كفاية, “bila ia menangani urusan”. Wiktionary mencatat arti kecukupan dan kecakapan, dan bentuk ini juga dipakai sebagai keterangan “cukup”.',
			kindEvidence: L(142),
			sources: [L(144), L(142), verb('كفى-1'), M, wiktLemma('kfy', 'كفاية')],
			confidence: 'high'
		},
		{
			id: 'kfy-kafin',
			lemma: 'كَافٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mencukupi; memadai',
			link: 'Pelaku كَفَى. Ibnu Fāris menyebut وكافيك, “yang mencukupimu”. Data kata kerja Wiktionary mencatat كَافٍ sebagai isim fā‘il, dan entri Wiktionary memberi arti cukup, memadai, layak, dan cakap.',
			note: 'Arti “layak” dan “cakap” hanya dari Wiktionary. Entri Wiktionary كاف juga memuat kata lain, nama huruf ك, yang tidak dibahas di sini.',
			sources: [verb('كفى-1'), M, wiktLemma('kfy', 'كاف')],
			confidence: 'medium'
		},
		{
			id: 'kfy-iktafa',
			lemma: 'اِكْتَفَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'merasa cukup dengan sesuatu; puas dengan',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Lane mencatat اِكْتَفَى بِالشَّىْءِ sebagai “ia menjadi tercukupi oleh sesuatu itu sehingga tidak membutuhkan yang lain, atau puas dengannya”. Data kata kerja Wiktionary memberi arti “merasa cukup dengan”.',
			sources: [L(143), verb('اكتفى-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'kfy-iktifa',
			lemma: 'اِكْتِفَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'perasaan cukup dengan yang ada',
			link: 'Maṣdar اِكْتَفَى menurut data kata kerja Wiktionary, yang memberi arti merasa cukup dengan sesuatu.',
			sources: [verb('اكتفى-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'kfy-muktafin',
			lemma: 'مُكْتَفٍ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang merasa cukup; yang puas dengan yang ada',
			link: 'Pelaku اِكْتَفَى menurut data kata kerja Wiktionary (isim fā‘il bentuk VIII).',
			sources: [verb('اكتفى-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'kfy-kifyah',
			lemma: 'كِفْيَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'bekal makanan yang mencukupi',
			link: 'Ibnu Fāris menulis والكفية: القوت الكافي، والجمع كفى, “bekal makanan yang mencukupi”, jamaknya كفى (tanpa harakat, seperti di sumber).',
			note: 'Harakat lema adalah bacaan penulis dan harakat jamak tidak dipastikan; salinan OpenITI tidak berharakat dan Lane tidak memuat entri ini. Jenis tidak ditetapkan sumber.',
			sources: [M],
			confidence: 'low'
		},
		{
			id: 'kfy-akfa',
			lemma: 'أَكْفَى',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih atau paling mencukupi',
			link: 'أَفْعَل pada umumnya bentuk “lebih” atau “paling” (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menulis أَكْفَى dalam kurung siku sebagai “lebih dan paling memuaskan”, tambahan Lane sendiri dengan rujukan Mgh.',
			note: 'Lane hanya mencatatnya dalam satu kalimat pendek; arti itu tidak disertai contoh.',
			kindEvidence: L(145),
			sources: [L(145)],
			confidence: 'low'
		}
	]
};
