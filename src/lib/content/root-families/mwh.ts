import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('um1', entry);

/**
 * م و ه: air (الموه, dasar bentuk الماء menurut Ibnu Fāris); dari situ memberi air, menyepuh, dan
 * berair. Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema. Tidak ada
 * halaman Appendix Wiktionary dan artikel Lane sangat pendek: sumbernya juga entri lema Wiktionary,
 * Maqāyīs, dan data kata kerja Wiktionary.
 */
export const mwh: RootFamily = {
	root: 'موه',
	slug: 'mwh',
	core: {
		short: 'Air; dari situ memberi air, menyepuh dengan perak atau emas, dan berair.',
		id: 'Ibnu Fāris menyebut akar م و ه sebagai satu asal yang sahih, dan menyatakan bahwa kata-katanya bercabang darinya, yaitu الموه: asal bentuk الماء (air), yang taṣghīr-nya مُوَيْه. Ia mengutip pendapat (قالوا) bahwa ini bukti hamzah pada الماء adalah pengganti هاء. Dari air itu ia mencatat موهت الشيء dalam dua arti: seakan-akan memberinya minum air, dan melapisinya dengan perak atau emas, seakan-akan lapisan itu dipandang seperti air yang diminumkan kepadanya. Lane mencatat مَوَّهَ sebagai menyepuh dengan perak atau emas dan أَمَاهَ sebagai mengeluarkan air dengan menggali. Entri Wiktionary untuk ماء memberi keterangan yang berbeda: kata itu dikatakan ditafsir ulang pada bentuk jamaknya seakan-akan berakar م و ه, dan dari situ muncul kata kerja مَاهَ. Akar ini lemah (huruf tengah و), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Pada مَاء huruf ه tidak tampak (ditulis hamzah). Ibnu Fāris memasukkannya ke akar ini, dan Wiktionary mencatat bahwa bentuk jamaknya dibaca seakan-akan dari akar ini, sehingga ia dicantumkan sebagai cabang. Artikel Lane untuk akar ini sangat pendek (dua entri), jadi banyak butir bersandar pada Ibnu Fāris dan Wiktionary. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'المَوْه: أَصْلُ بِنَاءِ المَاءِ',
		quotes: [
			maqayis(
				5,
				286,
				'موه',
				'الميم والواو والهاء أصل صحيح واحد، ومنه يتفرع كلمه، وهي الموه: أصل بناء الماء'
			),
			laneQuote('um1', 306, 'He silvered or gilded')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mwh-maa',
			lemma: 'مَاء',
			kind: 'isim-jamid',
			glossId: 'air',
			link: 'Ibnu Fāris menyebut الموه sebagai asal bentuk الماء dan menyebut taṣghīr-nya مُوَيْه. Wiktionary memberi arti air dan cairan, dan menerangkan bahwa مَاء ditafsir ulang pada jamaknya seakan-akan berakar م و ه.',
			kindEvidence: wiktLemma('mwh', 'ماء'),
			note: 'Wazan tidak dicantumkan karena Ibnu Fāris dan Wiktionary menerangkan asal bentuknya secara berbeda; jenisnya dipilih karena Wiktionary mencatatnya sebagai kata benda. Jamak lain menurut Wiktionary: أَمْوَاه dan أَمْوَاء.',
			sources: [wiktLemma('mwh', 'ماء'), maqayisRef(5, 286, 'موه')],
			confidence: 'high'
		},
		{
			id: 'mwh-miyah',
			lemma: 'مِيَاه',
			kind: 'belum-ditentukan',
			glossId: 'air (bentuk jamak)',
			link: 'Wiktionary mencatat مِيَاه sebagai jamak مَاء (air, cairan), dan dalam entri مَاء menyebutnya jamak yang cukup lazim. Dalam keterangan asal مَاء, Wiktionary menyebut penafsiran ulang pada bentuk jamak (tanpa menunjuk jamak yang mana) sebagai sebab kata itu dibaca berakar م و ه. Ibnu Fāris tidak menyebut bentuk jamak ini.',
			note: 'Jamak bukan salah satu jenis kata dalam daftar ini, jadi jenisnya dibiarkan belum ditentukan. Jamak lain menurut Wiktionary: أَمْوَاه dan أَمْوَاء.',
			sources: [wiktLemma('mwh', 'مياه'), wiktLemma('mwh', 'ماء')],
			confidence: 'medium'
		},
		{
			id: 'mwh-mawh',
			lemma: 'مَوْه',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'keluarnya atau banyaknya air (maṣdar مَاهَ); menurut Ibnu Fāris, bentuk dasar الماء',
			link: 'Ibnu Fāris menyebut الموه sebagai asal bentuk الماء. Wiktionary mencatatnya sebagai maṣdar مَاهَ bentuk I.',
			kindEvidence: wiktLemma('mwh', 'موه'),
			sources: [wiktLemma('mwh', 'موه'), verb('ماه-1'), maqayisRef(5, 286, 'موه')],
			confidence: 'high'
		},
		{
			id: 'mwh-maha',
			lemma: 'مَاهَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengeluarkan air (sumur); berair banyak; kemasukan air (kapal)',
			link: 'Data kata kerja Wiktionary mencatat tiga arti: sumur yang mengeluarkan air, sumur yang berair banyak, dan kapal yang kemasukan air. Ibnu Fāris menyebut مَاهَتِ السَّفِينَةُ, air masuk ke dalam kapal.',
			sources: [verb('ماه-1'), maqayisRef(5, 287, 'موه'), wiktLemma('mwh', 'ماء')],
			confidence: 'high'
		},
		{
			id: 'mwh-mawwaha',
			lemma: 'مَوَّهَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyepuh dengan perak atau emas; memoles kebohongan agar tampak benar; mengelabui',
			link: 'Bentuk II (فَعَّلَ). Ibnu Fāris mencatat موهت الشيء dalam dua arti: seakan-akan memberinya minum air, dan melapisinya dengan perak atau emas, seakan-akan lapisan itu dipandang seperti air yang diminumkan kepada benda itu. Lane mencatat arti menyepuh, lalu memoles kebohongan agar tampak benar, dan mengelabui.',
			sources: [L(306), maqayisRef(5, 286, 'موه')],
			confidence: 'high'
		},
		{
			id: 'mwh-amaha',
			lemma: 'أَمَاهَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengeluarkan air (dengan menggali); membuat air melimpah',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian. Lane mencatat: penggali mengeluarkan air dengan kerjanya, atau Allah membuat air sumur melimpah. Ibnu Fāris menyebut وأماهت الأرض, tanah yang airnya merembes keluar.',
			sources: [L(307), maqayisRef(5, 287, 'موه')],
			confidence: 'high'
		},
		{
			id: 'mwh-amha',
			lemma: 'أَمْهَى',
			kind: 'belum-ditentukan',
			glossId: 'sampai ke air yang banyak',
			link: 'Lane mencatatnya bersama أَمَاهَ (“as also”) dalam arti sampai ke air yang banyak, mengutip “AA”. Ibnu Fāris menyebut أمهيته dalam arti memberinya minum (سقيته), dikatakan untuk pisau. Urutan huruf kata ini (م ه ى) berbeda dari akar م و ه, dan kedua sumber tidak menerangkan wazannya.',
			note: 'Wazan dan jenis dibiarkan belum ditentukan karena sumber tidak menyebutnya dan susunan hurufnya tidak mengikuti akar. Hanya Lane dan Ibnu Fāris yang menyebutnya; data kata kerja Wiktionary tidak memuatnya.',
			sources: [L(307), maqayisRef(5, 287, 'موه')],
			confidence: 'low'
		},
		{
			id: 'mwh-muwayh',
			lemma: 'مُوَيْه',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'air sedikit (bentuk pengecilan مَاء)',
			link: 'Ibnu Fāris menyebut مُوَيْه sebagai taṣghīr الماء. Wiktionary mencatatnya di antara kata terkait مَاء dengan arti air sedikit.',
			sources: [maqayisRef(5, 286, 'موه'), wiktLemma('mwh', 'ماء')],
			confidence: 'high'
		},
		{
			id: 'mwh-maiyy',
			lemma: 'مَائِيّ',
			kind: 'isim-mansub',
			glossId: 'yang berkaitan dengan air',
			link: 'Nisbah dari مَاء. Ibnu Fāris menyebut bahwa nisbah ke ماء adalah مائي dan ماوي, dan Wiktionary mencatat مَائِيّ dan مَاوِيّ sebagai kata turunan مَاء dengan arti aquatic (berkaitan dengan air).',
			kindEvidence: maqayisRef(5, 287, 'موه'),
			note: 'Wazan tidak dicantumkan; jenisnya mengikuti keterangan nisbah Ibnu Fāris, sedangkan Wiktionary mendaftarkannya sebagai kata turunan مَاء. Bentuk مَاوِيّ disebut kedua sumber itu tetapi tidak dijadikan cabang tersendiri.',
			sources: [wiktLemma('mwh', 'ماء'), maqayisRef(5, 287, 'موه')],
			confidence: 'medium'
		},
		{
			id: 'mwh-maih',
			lemma: 'مَائِه',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berair; yang mengeluarkan air',
			link: 'Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il dari مَاهَ bentuk I, tanpa arti tersendiri; artinya mengikuti arti kata kerja itu.',
			sources: [verb('ماه-1')],
			confidence: 'low'
		}
	]
};
