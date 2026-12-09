import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uw1', entry);
const M = maqayisRef(6, 134, 'وقع');

/**
 * و ق ع: jatuhnya sesuatu (السقوط); dari situ terjadi, tempat jatuh, menjatuhkan, menandatangani,
 * dan menanti kapan sesuatu terjadi. Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak
 * dibaca dari lema. Tidak ada halaman Appendix Wiktionary; sumbernya Lane, Maqāyīs, data kata kerja
 * Wiktionary, dan entri lema Wiktionary (موقع, توقيع, وقع).
 */
export const wqa: RootFamily = {
	root: 'وقع',
	slug: 'wqa',
	core: {
		short:
			'Jatuhnya sesuatu; dari situ sesuatu terjadi, tempat jatuhnya, menjatuhkan, membubuhkan tanda tangan, dan menanti kapan sesuatu terjadi.',
		id: 'Ibnu Fāris menyebut akar و ق ع satu asal (أصل واحد) yang menjadi tempat kembali cabang-cabangnya, dan menunjukkan jatuhnya sesuatu (سقوط شيء). Ia menyebut وقع الشيء وقوعا فهو واقع, lalu الوقعة: صدمة الحرب (benturan dalam perang), مواقع الغيث: مساقطه (tempat hujan jatuh), وموقعة الطائر (tempat burung hinggap), dan توقعت الشيء: انتظرته متى يقع (menanti sesuatu kapan jatuh atau terjadi). Sesudah menyebut ووقع الغيث: سقط متفرقا (hujan jatuh terpencar), ia berkata ومنه التوقيع dalam dua arti: bekas luka di punggung unta, dan apa yang ditambahkan pada tulisan setelah selesai. Lane mencatat وَقَعَ sebagai terjadi, berlangsung, atau terwujud; entri Wiktionary untuk وَقَعَ memberi arti jatuh dan terjadi. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'سُقُوطُ شَيْء',
		quotes: [
			maqayis(6, 133, 'وقع', 'الواو والقاف والعين أصل واحد يرجع إليه فروعه'),
			maqayis(6, 134, 'وقع', 'يقال: وقع الشيء وقوعا فهو واقع'),
			laneQuote('uw1', 283, 'The thing, or affair, [fell, befell,] happened; took place')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wqa-waqaa',
			lemma: 'وَقَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'jatuh; terjadi; berlangsung; menimpa',
			link: 'Kata kerja dasar. Ibnu Fāris menyebut وقع الشيء وقوعا dan menyatakan bahwa akar ini menunjukkan jatuhnya sesuatu. Lane mencatat وَقَعَ الأَمْرُ: urusan itu terjadi atau berlangsung, dan وَقَعَ عَلَيْهِ: jatuh ke atasnya atau menimpanya. Data kata kerja Wiktionary mencatat arti jatuh, terlintas di pikiran, dan hinggap (burung).',
			sources: [L(283), M, verb('وقع-1'), wiktLemma('wqa', 'وقع')],
			confidence: 'high'
		},
		{
			id: 'wqa-wuqu',
			lemma: 'وُقُوع',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'jatuhnya; terjadinya',
			link: 'Ibnu Fāris menyebut وقع الشيء وقوعا. Data kata kerja Wiktionary mencatat وُقُوع sebagai maṣdar وَقَعَ (jatuh), dan entri Wiktionary untuk وَقَعَ memuat pula arti terjadi untuk kata kerja yang sama.',
			kindEvidence: verb('وقع-1'),
			sources: [M, verb('وقع-1'), wiktLemma('wqa', 'وقع')],
			confidence: 'high'
		},
		{
			id: 'wqa-waqi',
			lemma: 'وَاقِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang jatuh; yang terjadi; kenyataan',
			link: 'Isim fā‘il dari وَقَعَ: Ibnu Fāris menyebut وقع الشيء وقوعا فهو واقع. Lane mencatat وَاقِع sebagai yang benar-benar terjadi, lalu kejadian, fakta, kasus, dan فِي الوَاقِعِ (dalam kenyataan).',
			sources: [M, L(293), verb('وقع-1')],
			confidence: 'high'
		},
		{
			id: 'wqa-waq',
			lemma: 'وَقْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'jatuhnya; hantaman atau pukulan; kejadian',
			link: 'Wiktionary mencatat وَقْع sebagai maṣdar وَقَعَ bentuk I dengan arti jatuh, hantaman, pukulan, dan kejadian.',
			kindEvidence: wiktLemma('wqa', 'وقع'),
			note: 'Hanya Wiktionary yang menyebut kata ini sebagai maṣdar dengan arti di atas. Ibnu Fāris memakai وقعا sebagai maṣdar وقعت الحديدة (menajamkan besi dengan memukulnya), dan menyebut الوقع dalam beberapa arti lain yang harakatnya tidak tertulis di salinan; semuanya tidak dijadikan cabang di sini.',
			sources: [wiktLemma('wqa', 'وقع'), verb('وقع-2')],
			confidence: 'medium'
		},
		{
			id: 'wqa-waqah',
			lemma: 'وَقْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'serangan; benturan dalam peperangan',
			link: 'Ibnu Fāris menyebut الوقعة: صدمة الحرب. Lane mencatat وَقْعَة sebagai serangan atau benturan dalam pertempuran, atau yang dilakukan berulang kali (menurut K).',
			note: 'Pola فَعْلَة dapat berupa maṣdar atau kata benda, dan sumber tidak menyebut jenisnya, sehingga jenisnya tidak ditetapkan.',
			sources: [L(290), M],
			confidence: 'high'
		},
		{
			id: 'wqa-waqiah',
			lemma: 'وَقِيعَة',
			kind: 'masdar',
			pattern: 'فَعِيلَة',
			glossId: 'perbuatan menjelek-jelekkan seseorang di belakangnya; fitnah',
			link: 'Lane mencatat وَقَعَ فِيهِ dengan maṣdar وَقِيعَة: ia membicarakan keburukannya di belakangnya atau memfitnahnya. Ibnu Fāris menyebut ووقع فلان في فلان. Data kata kerja Wiktionary mencatat arti yang sama.',
			note: 'Lane memuat entri terpisah وَقِيعَة dengan arti lain (gumpalan wol untuk mengoles ter pada unta yang berkudis), yang tidak dimaksud di sini.',
			kindEvidence: L(283),
			sources: [L(283), M, verb('وقع-3')],
			confidence: 'high'
		},
		{
			id: 'wqa-mawqi',
			lemma: 'مَوْقِع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat jatuhnya sesuatu; tempat atau lokasi; saat terjadinya sesuatu; situs web',
			link: 'Ibnu Fāris menyebut مواقع الغيث (tempat hujan jatuh) dan موقعة الطائر (tempat burung hinggap). Wiktionary mencatat مَوْقِع sebagai isim makān dari وَقَعَ dengan arti tempat, lokasi, waktu jatuhnya sesuatu, dan tempat jatuhnya benda. Lane mencatat مَوْقِعُ إِثْمٍ: kesempatan (secara harfiah tempat) jatuh ke dalam dosa.',
			note: 'Arti situs web (internet) hanya ada di Wiktionary dan merupakan pemakaian masa kini.',
			kindEvidence: wiktLemma('wqa', 'موقع'),
			sources: [wiktLemma('wqa', 'موقع'), L(295), M],
			confidence: 'medium'
		},
		{
			id: 'wqa-waqqaa',
			lemma: 'وَقَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menandatangani; membubuhkan catatan pada tulisan; mendaftarkan',
			link: 'Lane mencatat وَقَّعَ فِي الكِتَابِ: menurut tambahan Lane sendiri (kurung siku), pemakaian yang lazim pada masanya adalah menandatangani tulisan, sedangkan pada masa sebelumnya (pascaklasik) berarti menambahkan sesuatu pada tulisan yang sudah selesai agar berlaku. Ibnu Fāris menyebut التوقيع sebagai apa yang ditambahkan pada tulisan setelah selesai. Wiktionary menambahkan arti menyesuaikan, mengatur, dan mendaftarkan.',
			sources: [L(284), M, verb('وقع-II-1', true), wiktLemma('wqa', 'وقع')],
			confidence: 'high'
		},
		{
			id: 'wqa-tawqi',
			lemma: 'تَوْقِيع',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId:
				'tanda tangan; catatan yang dibubuhkan pada tulisan sesudah selesai; bekas luka di punggung unta',
			link: 'Maṣdar وَقَّعَ menurut Lane. Ibnu Fāris menyebut dua arti التوقيع: bekas luka di punggung unta (أثر الدبر بظهر البعير), dan apa yang ditambahkan pada tulisan setelah selesai. Lane menyatakan bahwa arti kedua dikatakan sebagai istilah Islam, bukan bahasa Arab lama (TA). Wiktionary memberi arti tanda tangan.',
			sources: [L(284), M, wiktLemma('wqa', 'توقيع')],
			confidence: 'high'
		},
		{
			id: 'wqa-muwaqqi',
			lemma: 'مُوَقِّع',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang menandatangani; penandatangan',
			link: 'Wiktionary mencatat مُوَقِّع sebagai isim fā‘il وَقَّعَ (menandatangani) dengan arti penandatangan.',
			sources: [wiktLemma('wqa', 'موقع'), verb('وقع-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wqa-muwaqqa',
			lemma: 'مُوَقَّع',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang ditandatangani; yang tercatat atau terdaftar',
			link: 'Wiktionary mencatat مُوَقَّع sebagai isim maf‘ūl وَقَّعَ dengan arti tercatat, terdaftar, dan bertanda tangan.',
			note: 'Lane juga memuat مُوَقَّع dengan arti lain (teruji, berpengalaman), yang tidak dimaksud di sini.',
			kindEvidence: wiktLemma('wqa', 'موقع'),
			sources: [wiktLemma('wqa', 'موقع'), verb('وقع-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wqa-awqaa',
			lemma: 'أَوْقَعَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjatuhkan; menimpakan; menjadikan sesuatu terjadi',
			link: 'Lane mencatat أَوْقَعَ الأَمْرَ: ia menjadikan urusan itu terjadi atau terlaksana, dan أَوْقَعَهُ: ia menjatuhkannya ke dalam jerat. Ibnu Fāris menyebut وأوقع به. Data kata kerja Wiktionary mencatat arti menjatuhkan dan menjerumuskan.',
			sources: [L(286), M, verb('أوقع-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'wqa-iqa',
			lemma: 'إِيقَاع',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penjatuhan; penimpaan; (musik) irama',
			link: 'Lane mencatat إِيقَاع sebagai maṣdar أَوْقَعَ, dan menyebutnya dalam musik sebagai irama (kadens).',
			note: 'Pola dasarnya إِفْعَال; huruf و pada akar lemah ini berubah menjadi ي karena didahului kasrah (kaidah umum sharaf, bukan keterangan sumber akar ini).',
			kindEvidence: L(286),
			sources: [L(286), L(294), verb('أوقع-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'wqa-tawaqqaa',
			lemma: 'تَوَقَّعَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menanti; memperkirakan; mengharapkan',
			link: 'Ibnu Fāris menyebut وتوقعت الشيء: انتظرته متى يقع (aku menanti sesuatu kapan ia terjadi). Lane mencatat تَوَقَّعَهُ: ia mengharapkan atau menanti terjadinya.',
			sources: [L(287), M, verb('توقع-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'wqa-tawaqqu',
			lemma: 'تَوَقُّع',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'penantian; perkiraan; harapan',
			link: 'Data kata kerja Wiktionary mencatat تَوَقُّع sebagai maṣdar تَوَقَّعَ; artinya mengikuti arti kata kerja itu.',
			sources: [verb('توقع-V-1', true)],
			confidence: 'medium'
		}
	]
};
