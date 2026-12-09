import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('nzl', 'نزل');
const L = (entry: number) => lane('un1', entry);
const M = maqayisRef(5, 417, 'نزل');

/**
 * ن ز ل: turun, lalu singgah dan tempat singgah. Akar sehat: pola dibaca dari lema, dan jenis dari
 * pola yang ambigu ditetapkan lewat kindEvidence atau dibiarkan belum ditentukan.
 */
export const nzl: RootFamily = {
	root: 'نزل',
	slug: 'nzl',
	core: {
		short:
			'Turun: sesuatu turun dan jatuh; terkait dengannya singgah dan tempat singgah, menurunkan, dan yang menimpa.',
		id: 'Ibnu Fāris menyebut akar ن ز ل sebagai kata yang sahih yang menunjukkan هبوط شيء ووقوعه, turunnya sesuatu dan jatuhnya. Contohnya نزل المطر من السماء, hujan turun dari langit, dan النازلة, kesulitan berat yang turun menimpa. Dalam entri yang sama ia mendaftar النزال في الحرب, kedua pihak saling turun dalam pertempuran, النزيل, tamu, dan النزل, apa yang disiapkan bagi tamu. Lane mencatat arti pertama kata kerja dasarnya sebagai turun lalu berhenti, singgah, atau menetap di suatu tempat. Wiktionary menggolongkan akar ini sebagai terkait “turun” (descending) dan “menumpang atau singgah” (lodging). Kata-kata yang dicatat sumber-sumber itu dan terkait dengan makna turun meliputi menurunkan, tempat singgah dan kedudukan, tamu, serta kesukaran yang menimpa. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'هُبُوط شَيْءٍ وَوُقُوعُه',
		quotes: [
			maqayis(5, 417, 'نزل', 'النون والزاء واللام كلمة صحيحة تدل على هبوط شيء ووقوعه'),
			laneQuote(
				'un1',
				140,
				'He alighted, descended and stopped or sojourned or abode or lodged or settled, in the place'
			),
			wiktQuote('nzl', 'نزل', 'Related to descending')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nzl-nazala',
			lemma: 'نَزَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'turun; singgah; berhenti dan menetap di suatu tempat',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris memberi contoh نزل المطر من السماء نزولا, hujan turun dari langit. Lane mencatat arti pertama: turun lalu berhenti, singgah, atau menetap di suatu tempat, dan juga susu domba betina (الشاة) yang turun ke ambingnya.',
			sources: [L(140), M, verb('نزل-1'), w],
			confidence: 'high'
		},
		{
			id: 'nzl-nuzul',
			lemma: 'نُزُول',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'hal turun; turunnya sesuatu',
			link: 'Maṣdar dari نَزَلَ. Ibnu Fāris memakai نزولا pada نزل المطر من السماء نزولا, hujan turun dari langit; data kata kerja Wiktionary dan halaman akar Wiktionary mendaftarkan نُزُول sebagai maṣdar kata kerja dasar.',
			kindEvidence: verb('نزل-1'),
			sources: [M, verb('نزل-1'), wikt('nzl', 'نزل', 'bagian ar-verb forms, I-vn-head')],
			confidence: 'high',
			note: 'Lane juga mencatat نُزُول sebagai jamak نَازِل, “yang turun”.'
		},
		{
			id: 'nzl-nazil',
			lemma: 'نَازِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang turun; yang singgah',
			link: 'Pelaku نَزَلَ. Lane menulis نَازِل dengan arti turun atau singgah (dalam kurung siku Lane), dengan jamak نُزُول dan نُزَّال (menurut TA). Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk I.',
			kindEvidence: verb('نزل-1'),
			sources: [L(149), verb('نزل-1')],
			confidence: 'high'
		},
		{
			id: 'nzl-manzil',
			lemma: 'مَنْزِل',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat singgah; rumah; tempat tinggal',
			link: 'Tempat turun dan singgah. Lane mencatat: tempat turun lalu berhenti, singgah, atau menetap; tempat bermukim, kediaman, tempat musafir turun di padang pasir, dan dār (rumah); atau, menurut para fukaha, lebih kecil dari dār dan lebih besar dari bayt. Ibnu Fāris mengutip Ibnu al-A‘rābī: على نزلاتهم, yakni di tempat-tempat singgah mereka (منازلهم). Wiktionary mencatat arti rumah.',
			kindEvidence: L(151),
			sources: [L(151), M, w],
			confidence: 'high'
		},
		{
			id: 'nzl-manzilah',
			lemma: 'مَنْزِلَة',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعِلَة',
			glossId: 'kedudukan; tingkat; pangkat terhormat',
			link: 'Lane mencatat arti pertama مَنْزِلَة sebagai ruas yang ditempuh dalam perjalanan (menurut TA), lalu, bila dipakai bebas, kedudukan, tingkat, pangkat yang terhormat, dan keadaan yang sedang dialami seseorang. Wiktionary mencatat arti pangkat. Di entri kata kerja dasar Lane mencatat نَزَلَ مَنْزِلَ كَذَا, menempati tempat atau kedudukan sesuatu, dan merujuk ke مَنْزِلَة.',
			sources: [L(152), L(140), w],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola مَفْعِلَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'nzl-anzala',
			lemma: 'أَنْزَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menurunkan; menempatkan seseorang sebagai tamu',
			link: 'Bentuk IV. Data kata kerja Wiktionary mencatat arti “membuat turun”. Lane mencatat أَنْزَلَهُ sebagai menempatkan seseorang sebagai tamunya atau memberinya perlindungan, dan أَنْزَلَتْ untuk unta betina yang air susunya turun ke ambing.',
			sources: [L(142), verb('أنزل-IV-1', true), w],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Data kata kerja Wiktionary juga mencatat arti “mewahyukan”; arti itu istilah keagamaan dan menunggu tinjauan ustadz.'
		},
		{
			id: 'nzl-inzal',
			lemma: 'إِنْزَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penurunan; hal menurunkan',
			link: 'Maṣdar أَنْزَلَ menurut data kata kerja Wiktionary: hal membuat sesuatu turun.',
			sources: [verb('أنزل-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'nzl-istanzala',
			lemma: 'اِسْتَنْزَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menjadikan sesuatu atau seseorang turun',
			link: 'Lane (menurut Miṣbāḥ) mencatat اِسْتَنْزَلَهُ sebagai membuat seseorang atau sesuatu turun; ia mengutip dari Bayḍāwī اِسْتَنْزَلَهُ عَنْ رَأْيِهِ, yang diterjemahkan Lane dalam kurung siku: berusaha membuatnya melepaskan pendapatnya.',
			sources: [L(144)],
			confidence: 'medium'
		},
		{
			id: 'nzl-tanzil',
			lemma: 'تَنْزِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penurunan; penataan sesuatu pada tempatnya',
			link: 'Maṣdar نَزَّلَ menurut data kata kerja Wiktionary. Ibnu Fāris menjelaskan التنزيل sebagai ترتيب الشيء ووضعه منزله, menata sesuatu dan menaruhnya pada tempatnya. Wiktionary juga mencatat frasa اَلتَّنْزِيل الْعَزِيز di antara kata benda akar ini.',
			sources: [M, verb('نزل-II-1', true), wikt('nzl', 'نزل', 'frasa اَلتَّنْزِيل الْعَزِيز')],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Kata ini juga istilah dalam bacaan keagamaan; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'nzl-nazzala',
			lemma: 'نَزَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menurunkan; (arti MSA) mengunduh',
			link: 'Bentuk II. Data kata kerja Wiktionary mencatat arti “menurunkan, membawa turun” dan, di arti modern, “mengunduh”. Ibnu Fāris tidak menyebut kata kerja ini, tetapi maṣdarnya, تَنْزِيل, ia jelaskan sebagai menaruh sesuatu pada tempatnya.',
			sources: [verb('نزل-II-1', true), w],
			register: 'msa',
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Data kata kerja Wiktionary juga mencatat arti “mewahyukan”; arti itu istilah keagamaan dan menunggu tinjauan ustadz. Arti “mengunduh” bersumber Wiktionary saja.'
		},
		{
			id: 'nzl-nazala-iii',
			lemma: 'نَازَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'turun untuk bertarung dengan seseorang; bertempur; bentrok',
			link: 'Bentuk III. Lane mencatat نَازَلَهُ sebagai turun bersama lawan, masing-masing menghadapi yang lain, dalam perang atau pertempuran. Ibnu Fāris menyebut النزال في الحرب sebagai kedua pihak saling turun; data kata kerja Wiktionary mencatat arti turun dari kendaraan untuk bertarung.',
			sources: [L(141), M, verb('نازل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'nzl-munazalah',
			lemma: 'مُنَازَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'hal saling turun untuk bertarung; pertempuran saling berhadapan',
			link: 'Lane mencatat مُنَازَلَة sebagai maṣdar (inf. n.) نَازَلَهُ, bersama نِزَالٌ; data kata kerja Wiktionary mendaftarkannya sebagai maṣdar bentuk III.',
			sources: [L(141), verb('نازل-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'nzl-nizal',
			lemma: 'نِزَال',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'hal saling turun untuk bertarung; pertempuran',
			link: 'Lane mencatat نِزَال sebagai maṣdar (inf. n.) نَازَلَهُ, bersama مُنَازَلَة. Ibnu Fāris menyebut النزال في الحرب: أن يتنازل الفريقان, kedua pihak saling turun dalam perang.',
			kindEvidence: L(141),
			sources: [L(141), M, verb('نازل-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'nzl-tanazala',
			lemma: 'تَنَازَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'turun berangsur; merendahkan diri; melepaskan; berhenti dari sesuatu',
			link: 'Bentuk VI. Lane mencatat تَنَازَلَ pertama sebagai turun sedikit demi sedikit, lalu merendahkan diri kepada seseorang, melepaskan kerajaan (turun takhta), dan berhenti dari sesuatu. Ibnu Fāris memakai bentuk ini pada أن يتنازل الفريقان, kedua pihak saling turun dalam perang. Data kata kerja Wiktionary mencatat arti melepaskan, menyerahkan, dan mengundurkan diri.',
			sources: [L(143), M, verb('تنازل-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'nzl-nuzul-food',
			lemma: 'نُزُل',
			kind: 'belum-ditentukan',
			pattern: 'فُعُل',
			glossId: 'jamuan yang disiapkan bagi tamu',
			link: 'Ibnu Fāris menyebut والنزل: ما يهيأ للنزيل, apa yang disiapkan bagi tamu. Lane mencatat نُزُل sebagai makanan yang disiapkan untuk tamu (menurut Miṣbāḥ).',
			sources: [L(146), M],
			confidence: 'medium',
			note: 'Salinan Maqāyīs tanpa harakat; harakat نُزُل mengikuti Lane. Lane juga memuat نُزْل, “makanan atau bekal di tempat singgah”, dan salinan Maqāyīs tanpa harakat menulis وطعام ذو نزل ونزل. Wiktionary hanya memuat نَزْل, “penginapan”, kata berharakat lain.'
		},
		{
			id: 'nzl-nazil-guest',
			lemma: 'نَزِيل',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'tamu; orang yang menumpang',
			link: 'Orang yang turun lalu singgah di rumah orang lain. Ibnu Fāris menyebut النزيل: الضيف, tamu, dan mengutip bait yang menyebut hak نزيل القوم; Lane mencatat arti tamu (menurut Ṣiḥāḥ, Mughrib, Miṣbāḥ, dan Qāmūs). Wiktionary mencatat arti orang yang menumpang.',
			sources: [L(148), M, w],
			confidence: 'high'
		},
		{
			id: 'nzl-nazilah',
			lemma: 'نَازِلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'malapetaka; kesulitan berat yang menimpa',
			link: 'Ibnu Fāris menyebut النازلة: الشديدة من شدائد الدهر تنزل, kesulitan berat dari kesulitan zaman yang turun menimpa. Lane mencatat arti musibah atau kesusahan berat yang menimpa manusia (menurut Ṣiḥāḥ, Miṣbāḥ, dan Qāmūs) dan juga arti lelehan lendir, dengan jamak نَوَازِل. Wiktionary mencatat arti malapetaka.',
			sources: [L(150), M, w],
			confidence: 'high',
			note: 'Jenis belum ditentukan karena pola فَاعِلَة ambigu dan sumber tidak menetapkannya.'
		}
	]
};
