import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('fdl', 'فضل');
const L = (entry: number) => lane('uf0', entry);
const M = maqayisRef(4, 508, 'فضل');

/**
 * ف ض ل: kelebihan, surplus. Akar sehat: pola dibaca dari lema; jenis dari pola yang ambigu
 * ditetapkan lewat kindEvidence atau dibiarkan belum ditentukan. Kata keagamaan dijelaskan secara
 * bahasa saja.
 */
export const fdl: RootFamily = {
	root: 'فضل',
	slug: 'fdl',
	core: {
		short:
			'Kelebihan: sesuatu yang melebihi atau tersisa; dari situ keutamaan, mengutamakan, dan memberi dengan murah hati.',
		id: 'Ibnu Fāris menyebut akar ف ض ل sebagai asal yang sahih yang menunjukkan زيادة في شيء, kelebihan pada sesuatu. Dari situ ia menyebut الفضل, kelebihan dan kebaikan, dan الإفضال, berbuat baik. Ia menyebut pula المتفضل, yang menurutnya berarti orang yang mengaku punya kelebihan atas sebayanya; arti kedua yang ia sebut untuk kata yang sama adalah المتوشح بثوبه, orang yang berpakaian dengan cara tawashshuh (Lane menerangkan التوشح sebagai menyampirkan sebagian pakaian di pundak). Lane mencatat arti pertama kata kerja dasarnya sebagai melebihi atau menjadi berlebih, kemudian arti tersisa, dan فَضْل sebagai kelebihan, lawan kekurangan. Wiktionary menggolongkan akar ini sebagai terkait “surplus, kelebihan” (surplus, excess). Dari kelebihan itu bercabang kelebihan dalam kebaikan (keutamaan, unggul), kelebihan yang diberikan (karunia, kemurahan), dan sisa. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'زِيَادَةٌ فِي شَيْءٍ',
		quotes: [
			maqayis(4, 508, 'فضل', 'الفاء والضاد واللام أصل صحيح يدل على زيادة في شيء'),
			laneQuote('uf0', 1400, 'It exceeded; or was, or became, redundant, or superfluous'),
			wiktQuote('fdl', 'فضل', 'Related to surplus, excess')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fdl-fadala',
			lemma: 'فَضَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'melebihi; berlebih; tersisa; mengungguli',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti pertama sebagai melebihi atau menjadi berlebih (زَادَ) dan, menurut Ṣiḥāḥ dan Miṣbāḥ, tersisa (بَقِيَ); dipakai pula berobjek: melebihi atau mengungguli seseorang. Data kata kerja Wiktionary mencatat arti tersisa dan melebihi atau mengungguli, terutama dalam kebajikan atau jasa.',
			sources: [L(1400), M, verb('فضل-1'), w],
			confidence: 'high',
			note: 'Lane mencatat tiga ragam harakat mudhari‘ untuk kata kerja ini; di sini hanya فَضَلَ yang dicantumkan.'
		},
		{
			id: 'fdl-fadl',
			lemma: 'فَضْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'kelebihan; keutamaan; karunia',
			link: 'Lane menyebut فَضْل maṣdar sekaligus kata benda biasa: kelebihan atau kelebihan jumlah, lawan نَقْص (kekurangan), dan sering berarti keunggulan. Ibnu Fāris menjelaskannya sebagai الزيادة والخير, kelebihan dan kebaikan. Lane juga mengutip ar-Rāghib: فَضْل bisa berupa kelebihan yang terpuji, seperti kelebihan ilmu, dan juga pemberian yang pemberiannya tidak wajib bagi pemberi.',
			kindEvidence: L(1407),
			sources: [L(1407), M, verb('فضل-1')],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Lane mengutip contoh penggunaan keagamaan untuk kata ini; di sini hanya arti bahasanya, penjelasan keagamaan (termasuk ungkapan fadhl Allah) menunggu tinjauan ustadz.'
		},
		{
			id: 'fdl-fadilah',
			lemma: 'فَضِيلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'keutamaan; sifat yang unggul',
			link: 'Lane mencatat فَضِيلَة sebagai keunggulan atau sifat yang unggul, lawan نَقِيصَة (kekurangan; menurut Ṣiḥāḥ dan Miṣbāḥ) dan lawan رَذِيلَة (kehinaan; menurut Muḥkam dan Qāmūs), atau tingkat keunggulan yang tinggi (menurut Qāmūs), dengan jamak فَضَائِل.',
			sources: [L(1415)],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola فَعِيلَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'fdl-fadlah',
			lemma: 'فَضْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sisa; bagian yang berlebih',
			link: 'Lane merujuk فَضْلَة ke فَضْل, bagian yang tersisa atau berlebih dari sesuatu, dan mencatat فَضْلَة dan فُضَالَة sebagai arti yang sama. Lane (kata penghubung “dalam istilah para ahli nahwu” ada dalam kurung siku) mencatat فَضْلَة sebagai unsur kalimat yang boleh dibuang, lawan عُمْدَة, menurut rujukan yang ia singkat I’Ak.',
			sources: [L(1409), L(1407)],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola فَعْلَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'fdl-fadil',
			lemma: 'فَاضِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang melebihi; yang berlebih; yang unggul',
			link: 'Pelaku فَضَلَ. Lane (dalam kurung siku) menyebutnya partisip aktif فَضَلَ, “melebihi”, dan mencatat: harta yang banyak sampai melebihi bekal pokok (menurut Tāj al-‘Arūs), serta orang yang memiliki keunggulan; secara istilah, orang yang berilmu. Data kata kerja Wiktionary mencatat فَاضِل sebagai partisip aktif.',
			kindEvidence: verb('فضل-1'),
			sources: [L(1419), verb('فضل-1')],
			confidence: 'high'
		},
		{
			id: 'fdl-mafdul',
			lemma: 'مَفْضُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dilampaui; yang dikalahkan',
			link: 'Yang dikenai perbuatan فَضَلَ. Lane (dalam kurung siku) menyebutnya partisip pasif فَضَلَ, yang dilampaui atau dikalahkan, dengan contoh ungkapan bahwa pada yang dilampaui kadang ada yang tidak ada pada yang melampaui. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif.',
			sources: [L(1426), verb('فضل-1')],
			confidence: 'high'
		},
		{
			id: 'fdl-afdal',
			lemma: 'أَفْضَل',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih utama; paling utama',
			link: 'Lane (dalam kurung siku) mencatat أَفْضَلُ sebagai “lebih unggul dan paling unggul”, muannas فُضْلَى, jamak أَفَاضِلُ. Dalam entri bentuk II Lane menerangkan, dalam kurung siku sebagai keterangannya sendiri, istilah nahwu اسم التفضيل (juga أَفْعَلُ التَّفْضِيلِ), kata benda atau sifat untuk perbandingan dan tingkat paling, yang beraturan berpola أَفْعَلُ.',
			kindEvidence: L(1421),
			sources: [L(1421), L(1401)],
			confidence: 'medium'
		},
		{
			id: 'fdl-fadhdhala',
			lemma: 'فَضَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengutamakan; lebih menyukai; menganggap lebih baik',
			link: 'Bentuk II. Lane mencatat فَضَّلَهُ عَلَى غَيْرِهِ sebagai menetapkan padanya kelebihan yang membedakannya dari yang lain, atau menilainya lebih utama dari yang lain, atau menjadikannya demikian (menurut Ṣiḥāḥ dan Miṣbāḥ); juga فضّل فِى العَطَاءِ, memberi sebagian orang lebih banyak daripada yang lain. Data kata kerja Wiktionary mencatat arti lebih menyukai, mengistimewakan, dan memuliakan.',
			sources: [L(1401), verb('فضل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fdl-tafdil',
			lemma: 'تَفْضِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'hal mengutamakan; penilaian lebih utama',
			link: 'Maṣdar فَضَّلَ. Lane menulis inf. n. تَفْضِيلٌ untuk bentuk II, dan data kata kerja Wiktionary mendaftarkannya sebagai maṣdar. Lane juga menerangkan, di entri bentuk II dan dalam kurung siku sebagai keterangannya sendiri, istilah nahwu اسم التفضيل.',
			sources: [L(1401), verb('فضل-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'fdl-afdala',
			lemma: 'أَفْضَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'berbuat baik kepada; memberi; mendapat untung; menyisakan',
			link: 'Bentuk IV. Lane mencatat أَفْضَلَ عَلَيْهِ sebagai berbuat baik kepadanya dan memberinya dari kemurahannya (menurut Ṣiḥāḥ, Miṣbāḥ, dan Qāmūs), dan أَفْضَلَ فِى تِجَارَتِهِ, mendapat untung dalam dagangannya (menurut al-Azharī dan Miṣbāḥ). Lane juga mencatat أَفْضَلْتُ مِنْهُ الشَّىْءَ, aku menyisakan sesuatu darinya (menurut Ṣiḥāḥ dan Qāmūs). Data kata kerja Wiktionary mencatat arti berbuat baik kepada, memberi, dan menganugerahkan.',
			sources: [L(1404), L(1403), verb('أفضل-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'fdl-ifdal',
			lemma: 'إِفْضَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'kemurahan; hal berbuat baik kepada seseorang',
			link: 'Ibnu Fāris menyebut والإفضال: الإحسان, berbuat baik. Lane mencatat إِفْضَال sebagai maṣdar bentuk IV (menurut Miṣbāḥ dan Tāj al-‘Arūs), dan data kata kerja Wiktionary mendaftarkannya sebagai maṣdar.',
			sources: [M, L(1404), verb('أفضل-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'fdl-tafaddala',
			lemma: 'تَفَضَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berkenan; bermurah hati memberi; mengaku punya kelebihan atas orang lain',
			link: 'Bentuk V. Lane mencatat تفضّل عَلَيْهِ dalam beberapa arti: menganggap diri lebih unggul darinya (menurut Qāmūs dan Tāj al-‘Arūs); atau searti dengan افضل عليه, yaitu berbuat baik kepadanya dan memberinya dari kemurahannya; atau mengaku punya keunggulan atas sebayanya (menurut Ṣiḥāḥ dan Qāmūs). Ibnu Fāris menyebut المتفضل sebagai orang yang mengaku punya kelebihan atas sebayanya, dan sebagai arti kedua kata yang sama, المتوشح بثوبه (orang yang berpakaian dengan cara tawashshuh). Data kata kerja Wiktionary mencatat arti berbaik hati, berkenan, dan sudi.',
			sources: [L(1404), M, verb('تفضل-V-1', true), w],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Ibnu Fāris mengutip satu ayat Al-Qur’an untuk kata ini; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'fdl-tafaddul',
			lemma: 'تَفَضُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kemurahan hati; hal berkenan memberi; hal menyampirkan pakaian di pundak',
			link: 'Maṣdar تَفَضَّلَ menurut data kata kerja Wiktionary. Lane mencatat التَّفَضُّلُ juga sebagai التَّوَشُّح, menyampirkan sebagian pakaian di pundak kiri dan menarik ujungnya di bawah lengan kanan (penjelasan dalam kurung siku Lane).',
			sources: [verb('تفضل-V-1', true), L(1404)],
			confidence: 'high'
		},
		{
			id: 'fdl-tafadala',
			lemma: 'تَفَاضَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berbeda dalam keutamaan; tidak sama keunggulannya',
			link: 'Bentuk VI. Data kata kerja Wiktionary mencatat arti berbeda dalam keunggulan. Lane mencatat التَّفَاضُلُ بَيْنَ القَوْمِ sebagai perbedaan keunggulan sebagian terhadap sebagian di antara kaum itu (menurut Tāj al-‘Arūs), dan الأَشْيَاءُ تَتَفَاضَلُ, benda-benda itu tidak sama keunggulannya; ia juga mencatat التَّفَاضُلُ, di entri bentuk III, sebagai saling berlomba dalam keunggulan.',
			sources: [verb('تفاضل-VI-1', true), L(1405), L(1402)],
			confidence: 'high'
		},
		{
			id: 'fdl-mifdal',
			lemma: 'مِفْضَال',
			kind: 'belum-ditentukan',
			pattern: 'مِفْعَال',
			glossId: 'orang yang banyak kelebihan dan kemurahannya',
			link: 'Lane mencatat رَجُلٌ مِفْضَالٌ sebagai orang yang memiliki banyak keunggulan, kebaikan, dan kedermawanan (menurut Qāmūs dan Tāj al-‘Arūs), dan اِمْرَأَةٌ مِفْضَالَةٌ عَلَى قَوْمِهَا, perempuan yang unggul dan dermawan terhadap kaumnya (menurut Ṣiḥāḥ dan Qāmūs).',
			sources: [L(1425)],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola مِفْعَال ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'fdl-fudulii',
			lemma: 'فُضُولِيّ',
			kind: 'isim-mansub',
			pattern: 'فُعُولِيّ',
			glossId: 'orang yang sibuk mengurusi hal yang bukan urusannya',
			link: 'Lane mencatat فُضُولِيّ sebagai kata bernisbah dari فُضُول, jamak فَضْل, yang dipakai sebagai tunggal: orang yang sibuk dengan hal yang tidak berkaitan dengannya (menurut ar-Rāghib, Mughrib, dan Miṣbāḥ). Lane juga mencatat dari kalangan ahli fikih: orang yang bukan wakil, wali, atau pemilik dalam suatu akad, dan, dalam arti lain, penjahit.',
			sources: [L(1417), L(1407)],
			confidence: 'medium',
			note: 'Lane menjelaskan bahwa فُضُول dipakai untuk kelebihan yang tidak baik, dan فُضُولِيّ dibentuk dari pemakaian itu.'
		}
	]
};
