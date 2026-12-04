import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('mrd', 'مرض');
const L = (entry: number) => lane('um0', entry);
const M = maqayisRef(5, 311, 'مرض');

/** م ر ض: keluar dari batas sehat; dari situ penyakit, sakit, dan merawat orang sakit. */
export const mrd: RootFamily = {
	root: 'مرض',
	slug: 'mrd',
	core: {
		short: 'Keluar dari batas sehat; dari situ penyakit, orang sakit, dan perawatannya.',
		id: 'Ibnu Fāris menyebut akar م ر ض sebagai asal yang sahih, menunjukkan apa yang membuat manusia keluar dari حَدّ الصِّحَّة, batas sehat, dalam hal apa pun; dari situ العِلَّة (penyakit). Lane mencatat مَرَض sama dengan سُقْم (penyakit), lawan صِحَّة (sehat). Wiktionary menggolongkan akar ini sebagai “terkait sakit”. Dari “keluar dari batas sehat” bercabang jatuh sakit, orang sakit, membuat sakit, berpura-pura sakit, dan merawat orang sakit. Ibnu Fāris juga menyebut مَرَّضَ فِي الحَاجَةِ (hlm. 311), “kurang bersungguh-sungguh dalam keperluan”, dan menyatakan bahwa kata أَمْرَضَ dalam arti nyaris mencapai keperluan menyimpang dari kaidah akar ini (hlm. 312). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مَا يَخْرُجُ بِهِ الْإِنْسَانُ عَنْ حَدِّ الصِّحَّةِ',
		quotes: [
			maqayis(
				5,
				311,
				'مرض',
				'الميم والراء والضاد أصل صحيح يدل على ما يخرج به الإنسان عن حد الصحة في أي شيء كان'
			),
			laneQuote('um0', 349, 'Disease, disorder, distemper, sickness, illness, or malady'),
			wiktQuote('mrd', 'مرض', 'Related to sickness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mrd-marida',
			lemma: 'مَرِضَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'sakit; jatuh sakit',
			link: 'Kata kerja dasar akar ini: berada atau menjadi dalam keadaan مَرَض. Lane juga mencatat pemakaian kiasan, misalnya مَرِضَتِ العَيْنُ, mata menjadi lesu.',
			sources: [L(342), verb('مرض-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'mrd-maradda',
			lemma: 'مَرَّضَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'merawat orang sakit',
			link: 'Bentuk II (فَعَّلَ) umumnya menyatakan membuat sesuatu menjadi demikian, tetapi Lane mengutip Sībawayh bahwa di sini ia bermakna menghilangkan: merawat orang sakit untuk menghilangkan penyakitnya. Ibnu Fāris menulis وَمَرَّضَهُ: أَحْسَنَ القِيَامَ عَلَيْهِ فِي مَرَضِهِ. Lane juga mencatat مَرَّضَ فِي الأَمْرِ, lalai dalam suatu urusan (kiasan).',
			sources: [L(343), verb('مرض-II-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'mrd-amrada',
			lemma: 'أَمْرَضَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat sakit; menjadi berpenyakit',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu melakukan perbuatan dasarnya: membuat sakit. Lane mencatat arti “ia (Allah) menjadikannya مَرِيض” dan arti memiliki ternak yang berpenyakit; Ibnu Fāris menulis وَأَمْرَضَهُ: أَعَلَّهُ.',
			sources: [L(345), verb('أمرض-IV-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'mrd-tamarada',
			lemma: 'تَمَارَضَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berpura-pura sakit',
			link: 'Bentuk VI (تَفَاعَلَ) juga dipakai untuk berpura-pura melakukan atau mengalami sesuatu. Lane mencatat arti “ia berpura-pura memiliki مَرَض pada dirinya”.',
			sources: [L(347), verb('تمارض-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mrd-marad',
			lemma: 'مَرَض',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'penyakit; sakit',
			link: 'Maṣdar dari مَرِضَ; Lane menyebutnya maṣdar dan menyamakannya dengan سُقْم, lawan صِحَّة; jamaknya أَمْرَاض. Ibnu Fāris merumuskan: apa yang membuat manusia keluar dari batas sehat.',
			kindEvidence: L(342),
			sources: [L(349), L(342), M, w],
			confidence: 'high'
		},
		{
			id: 'mrd-marid',
			lemma: 'مَرِيض',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'sakit; orang sakit',
			link: 'Lane menulis bahwa مَرِيض berarti berada dalam keadaan مَرَض, dan Ibnu Fāris menyebut bentuk jamaknya مَرْضَى. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif مَرِضَ; untuk kata kerja keadaan seperti ini, jenis ṣifah musyabbahah dipilih dari kandidat pola berdasarkan arti “dalam keadaan sakit”.',
			kindEvidence: L(353),
			sources: [L(353), verb('مرض-1'), M, w],
			confidence: 'medium'
		},
		{
			id: 'mrd-mumarrid',
			lemma: 'مُمَرِّض',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'perawat; yang merawat orang sakit',
			link: 'Pelaku مَرَّضَ: yang merawat orang sakit. Wiktionary mencatatnya dengan arti “perawat”; arti sebagai sebutan pekerjaan itu bersifat modern dan hanya dari Wiktionary.',
			register: 'msa',
			sources: [verb('مرض-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'mrd-tamrid',
			lemma: 'تَمْرِيض',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perawatan orang sakit',
			link: 'Maṣdar dari مَرَّضَ; Lane menyebutnya maṣdar dari kata kerja itu.',
			sources: [L(343), verb('مرض-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'mrd-mumrid',
			lemma: 'مُمْرِض',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang membuat sakit; pemilik ternak yang berpenyakit',
			link: 'Pelaku أَمْرَضَ. Data kata kerja Wiktionary mencatat arti yang membuat sakit; Lane mencatat arti orang yang memiliki unta berpenyakit.',
			sources: [L(355), verb('أمرض-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'mrd-mimrad',
			lemma: 'مِمْرَاض',
			kind: 'mubalaghah',
			pattern: 'مِفْعَال',
			glossId: 'orang yang sering sakit',
			link: 'Pola مِفْعَال memberi makna banyak atau sering. Lane mencatatnya sebagai orang yang sering sakit; jenisnya dipilih dari kandidat pola berdasarkan arti “sering” itu.',
			kindEvidence: L(356),
			sources: [L(356)],
			confidence: 'medium'
		},
		{
			id: 'mrd-tamarud',
			lemma: 'تَمَارُض',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'berpura-pura sakit',
			link: 'Maṣdar dari تَمَارَضَ menurut data kata kerja Wiktionary.',
			sources: [verb('تمارض-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'mrd-imrad',
			lemma: 'إِمْرَاض',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'perbuatan membuat sakit',
			link: 'Maṣdar dari أَمْرَضَ menurut data kata kerja Wiktionary. Lane juga memakainya dalam إِمْرَاضُ الأَجْفَانِ, merendahkan kelopak mata dengan lesu (kiasan).',
			sources: [verb('أمرض-IV-1', true), L(345), w],
			confidence: 'high'
		},
		{
			id: 'mrd-murad',
			lemma: 'مُرَاض',
			kind: 'belum-ditentukan',
			pattern: 'فُعَال',
			glossId: 'penyakit yang menyerang buah-buahan dan merusaknya',
			link: 'Lane mencatatnya sebagai penyakit yang menyerang buah dan merusaknya, pemakaian khusus dari makna inti penyakit. Jenisnya belum ditentukan karena pola فُعَال ambigu dan Lane tidak menetapkannya.',
			sources: [L(352)],
			confidence: 'medium'
		}
	]
};
