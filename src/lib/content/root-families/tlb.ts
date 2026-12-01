import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('tlb', 'طلب');
const L = (entry: number) => lane('u_T0', entry);

/** ط ل ب: mencari sesuatu karena menginginkannya; dari situ meminta, menuntut, pencari, dan yang dicari. */
export const tlb: RootFamily = {
	root: 'طلب',
	slug: 'tlb',
	core: {
		short: 'Mencari sesuatu karena menginginkannya; dari situ meminta, menuntut, dan pencari.',
		id: 'Ibnu Fāris menyebut akar ط ل ب sebagai satu asal yang menunjukkan ابتغاء الشيء, yaitu mencari atau menginginkan sesuatu, dengan contoh طَلَبْتُ الشَّيْءَ أَطْلُبُهُ طَلَبًا. Lane memberi arti pertama yang sama: mencari, menginginkan, menuntut, atau meminta sesuatu. Wiktionary menggolongkannya sebagai terkait “melihat, mencari, menelusuri, memperoleh”. Dari makna inti ini bercabang kata-kata tentang meminta dan menuntut hak, memenuhi permintaan, pencari (termasuk pelajar), dan yang dicari. Satu pemakaian lain dalam Lane dan Ibnu Fāris adalah air atau padang rumput yang jauh sehingga hanya didapat dengan mencari. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ابْتِغَاءُ الشَّيْءِ',
		quotes: [
			maqayis(3, 417, 'طلب', 'الطاء واللام والباء أصل واحد يدل على ابتغاء الشيء.'),
			laneQuote('u_T0', 657, 'He sought it, desired it, demanded it, or asked for it'),
			wiktQuote('tlb', 'طلب', 'Related to looking, seeking, searching out, obtaining')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'tlb-talaba',
			lemma: 'طَلَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mencari; menginginkan; meminta',
			link: 'Kata kerja dasar yang menjadi inti akar: mencari sesuatu karena menginginkannya. Lane mencatat arti mencari, menginginkan, menuntut, dan meminta; Ibnu Fāris memberi contoh طَلَبْتُ الشَّيْءَ.',
			sources: [L(657), verb('طلب-1'), maqayisRef(3, 417, 'طلب'), w],
			confidence: 'high'
		},
		{
			id: 'tlb-talaba-iii',
			lemma: 'طَالَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menuntut; meminta sesuatu dari seseorang sebagai haknya',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang diarahkan kepada orang lain. Lane mencatat arti mencari atau menuntut sesuatu dari seseorang sebagai haknya, misalnya menuntut utang (طَالَبَهُ بِالدَّيْنِ).',
			sources: [L(659), verb('طالب-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'tlb-atlaba',
			lemma: 'أَطْلَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memenuhi apa yang dicari seseorang; membuat seseorang harus mencari',
			link: 'Lane mencatat dua arti yang berlawanan untuk bentuk IV (أَفْعَلَ): memenuhi apa yang dicari orang, dan membuatnya harus mencari. Ibnu Fāris menyebut keduanya (أَسْعَفْتُهُ بِهِ dan أَحْوَجْتُهُ إِلَى الطَّلَبِ).',
			sources: [L(660), maqayisRef(3, 418, 'طلب'), verb('أطلب-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tlb-tatallaba',
			lemma: 'تَطَلَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId:
				'mencari berulang-ulang atau dengan sungguh-sungguh; (masa kini) memerlukan, mensyaratkan',
			link: 'Bentuk V (تَفَعَّلَ) umumnya menyatakan perbuatan yang dilakukan dengan usaha. Lane mencatat arti mencari sesuatu berulang kali atau dengan sungguh-sungguh. Arti memerlukan atau mensyaratkan adalah pemakaian masa kini yang dicatat data kata kerja Wiktionary; Lane tidak mencatatnya.',
			sources: [L(661), verb('تطلب-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tlb-talab',
			lemma: 'طَلَب',
			kind: 'masdar',
			pattern: 'فَعَل',
			verbForm: 1,
			glossId: 'pencarian; permintaan; tuntutan',
			link: 'Kata benda dari طَلَبَ. Lane menyebutnya salah satu maṣdar طَلَبَ, dan Ibnu Fāris memakainya pada طَلَبْتُ الشَّيْءَ أَطْلُبُهُ طَلَبًا.',
			kindEvidence: L(657),
			sources: [L(657), L(665), maqayisRef(3, 417, 'طلب'), verb('طلب-1')],
			confidence: 'high'
		},
		{
			id: 'tlb-tilab',
			lemma: 'طِلَاب',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'tuntutan; permintaan',
			link: 'Lane mencatatnya sebagai maṣdar dari طَالَبَ, di samping مُطَالَبَة.',
			kindEvidence: L(659),
			sources: [L(659), verb('طالب-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tlb-mutalabah',
			lemma: 'مُطَالَبَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'tuntutan; penagihan',
			link: 'Maṣdar dari طَالَبَ. Lane menjelaskan bahwa مُطَالَبَة dipakai untuk menuntut sesuatu yang nyata, misalnya uang atau utang.',
			sources: [L(659), verb('طالب-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'tlb-matlab',
			lemma: 'مَطْلَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat atau waktu mencari; yang dicari',
			link: 'Lane mencatat arti tempat atau waktu mencari, dan menyebutnya pula maṣdar طَلَبَ. Arti “yang dicari” dicatat Lane pada entri مَطْلُوب. Ibnu Fāris mencatat ungkapan هَذَا مَطْلَبِي tanpa menjelaskannya.',
			kindEvidence: L(674),
			sources: [L(674), L(676), maqayisRef(3, 417, 'طلب'), verb('طلب-1')],
			confidence: 'medium'
		},
		{
			id: 'tlb-talib',
			lemma: 'طَالِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pencari; penuntut; pelajar',
			link: 'Pelaku طَلَبَ: yang mencari atau menuntut. Lane mencatat bahwa kata ini juga dipakai untuk طَالِبُ عِلْمٍ, yaitu pencari ilmu atau pelajar. Lane mencatat jamaknya طُلَّاب dan طَلَبَة.',
			sources: [L(673), verb('طلب-1')],
			confidence: 'high'
		},
		{
			id: 'tlb-talibah',
			lemma: 'طَالِبَة',
			kind: 'isim-fail',
			pattern: 'فَاعِلَة',
			verbForm: 1,
			glossId: 'pencari atau penuntut perempuan',
			link: 'Bentuk perempuan dari طَالِب. Lane mencatat طَالِبَة untuk perempuan dengan jamak طَالِبَات dan طَوَالِب.',
			kindEvidence: L(673),
			note: 'Dalam pemakaian masa kini طَالِبَة juga berarti pelajar perempuan, mengikuti pemakaian طَالِب untuk pelajar; Lane tidak menyebut arti itu tersendiri.',
			sources: [L(673)],
			confidence: 'medium'
		},
		{
			id: 'tlb-matlub',
			lemma: 'مَطْلُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dicari; yang dituntut',
			link: 'Yang dikenai perbuatan طَلَبَ. Lane mencatat arti dicari, diinginkan, atau dituntut.',
			sources: [L(676), verb('طلب-1')],
			confidence: 'high'
		},
		{
			id: 'tlb-mutlib',
			lemma: 'مُطْلِب',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'jauh (tentang air atau padang rumput) sehingga hanya didapat dengan mencari',
			link: 'Lane dan Ibnu Fāris menyebut أَطْلَبَ untuk air dan padang rumput yang jauh, sehingga orang harus mencarinya. Ini pemakaian khusus yang bercabang dari arti “membuat orang harus mencari”.',
			sources: [L(675), maqayisRef(3, 418, 'طلب'), verb('أطلب-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tlb-talub',
			lemma: 'طَلُوب',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'yang banyak atau sering mencari',
			link: 'Lane menyatakan طَلُوب bermakna mencari, menginginkan, atau menuntut, dan semua bentuk ini bersifat intensif: banyak atau sering. Lane juga mencatat بِئْر طَلُوب, sumur yang airnya jauh.',
			kindEvidence: L(670),
			sources: [L(670)],
			confidence: 'medium'
		},
		{
			id: 'tlb-tallab',
			lemma: 'طَلَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'pencari yang gigih; yang banyak mencari',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatat طَلَّاب di antara bentuk intensif طَلُوب, dengan jamak طَلَّابُون.',
			sources: [L(670), L(672)],
			confidence: 'medium'
		},
		{
			id: 'tlb-talibah-hajat',
			lemma: 'طَلِبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِلَة',
			glossId: 'sesuatu yang dicari atau diminta; keperluan',
			link: 'Lane mencatat طَلِبَة umumnya sebagai sesuatu yang dicari, diinginkan, atau diminta, dan juga sebagai keperluan. Lane juga menyebutnya salah satu maṣdar طَلَبَ menurut sumber yang dirujuknya. Ibnu Fāris mencatat ungkapan هَذِهِ طَلِبَتِي.',
			note: 'Pola فَعِلَة tidak dikenal pengklasifikasi dan sumber memberi dua pembacaan (maṣdar atau “yang dicari”), jadi jenisnya belum ditentukan.',
			sources: [L(668), L(657), maqayisRef(3, 417, 'طلب')],
			confidence: 'medium'
		}
	]
};
