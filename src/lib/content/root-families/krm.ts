import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uk1', entry);
const M1 = maqayisRef(5, 171, 'كرم');
const M2 = maqayisRef(5, 172, 'كرم');
const W = wikt('krm', 'كرم');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ك ر م: menurut Ibnu Fāris satu asal yang sahih dengan dua bab: kemuliaan (pada sesuatu atau pada
 * akhlak) dan, bab lain, kalung dan pohon anggur. Akar sehat: wazan dibaca dari lema.
 */
export const krm: RootFamily = {
	root: 'كرم',
	slug: 'krm',
	core: {
		short:
			'Kemuliaan: mulia dan bernilai pada dirinya atau pada akhlak, dan dari situ murah hati dan menghormati.',
		id: 'Ibnu Fāris menyebut akar ini sebagai asal yang sahih yang punya dua bab (أصل صحيح له بابان). Bab pertama ialah شرف في الشيء في نفسه أو شرف في خلق من الأخلاق, kemuliaan pada sesuatu itu sendiri atau pada salah satu akhlak: رجل كريم, فرس كريم, dan نبات كريم, tumbuhan yang baik; ia juga menulis bahwa الكرم dalam akhlak ialah memaafkan kesalahan orang yang bersalah. Bab lain ialah الكرم sebagai kalung, dan الكرم sebagai anggur, karena butirnya tersusun rapat. Lane mencatat كَرُمَ sebagai bernilai tinggi, mulia, dan berharga, serta كَرِيم sebagai murah hati, terhormat, dan mulia lawan لَئِيم. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan kemuliaan. Karena Ibnu Fāris memisahkan dua bab, cabang di bawah diberi nomor asal menurut urutannya: Asal ke-1 untuk kemuliaan, Asal ke-2 untuk kalung dan anggur. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَرَفٌ فِي الشَّيْءِ أَوْ فِي خُلُقٍ',
		senses: ['kemuliaan, kedermawanan, penghormatan', 'kalung; pohon anggur'],
		quotes: [
			maqayis(5, 171, 'كرم', 'الكاف والراء والميم أصل صحيح له بابان'),
			maqayis(5, 172, 'كرم', 'والكرم في الخلق يقال هو الصفح عن ذنب المذنب'),
			laneQuote('uk1', 62, 'Generous; liberal; honourable: noble; high-born; contr. of لَئِيمٌ'),
			wiktQuote('krm', 'كرم', 'Related to nobility')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'krm-karuma',
			lemma: 'كَرُمَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'mulia; berharga; murah hati',
			link: 'Kata kerja dasar akar ini (فَعُلَ, sifat yang melekat). Lane mencatat كَرُمَ sebagai “bernilai tinggi, mulia, berharga”, dan secara kiasan tanah yang subur. Data kata kerja Wiktionary memberi arti menjadi mulia, murah hati, dan berharga.',
			senseIndex: 0,
			sources: [L(52), verb('كرم-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'krm-karam',
			lemma: 'كَرَم',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'kemuliaan; kemurahan hati',
			link: 'Maṣdar كَرُمَ. Lane menulis inf. n. كَرَمٌ untuk كَرُمَ, dan memakai كَرَمٌ untuk “mutu yang baik” pada kuda. Ibnu Fāris menulis bahwa الكرم dalam akhlak ialah الصفح عن ذنب المذنب, “memaafkan kesalahan orang yang bersalah”.',
			kindEvidence: L(52),
			senseIndex: 0,
			sources: [L(52), L(59), verb('كرم-1'), M2],
			confidence: 'high'
		},
		{
			id: 'krm-karamah',
			lemma: 'كَرَامَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kehormatan; martabat',
			link: 'Maṣdar كَرُمَ menurut data kata kerja Wiktionary (maṣdar كَرَم، كَرَمَة، كَرَامَة). Lane menyebut كَرَامَةٌ sebagai kata benda dari كَرَّمْتُهُ, sepadan dengan تَكْرِمَة.',
			note: 'Lane juga mencatat كَرَامَة sebagai istilah untuk keajaiban para wali; arti keagamaan itu tidak dibahas di sini dan menunggu tinjauan ustadz.',
			kindEvidence: verb('كرم-1'),
			senseIndex: 0,
			sources: [verb('كرم-1'), L(65), W],
			confidence: 'high'
		},
		{
			id: 'krm-karim',
			lemma: 'كَرِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			verbForm: 1,
			glossId: 'mulia; dermawan; terhormat',
			link: 'Sifat dari كَرُمَ. Lane mencatat كَرِيمٌ sebagai murah hati, dermawan, terhormat, dan berdarah mulia (lawan لَئِيم), serta untuk kuda yang baik keturunannya dan benda yang berharga. Ibnu Fāris menyebut رجل كريم, فرس كريم, dan نبات كريم.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' الكَرِيم juga salah satu nama Allah.',
			kindEvidence: verb('كرم-1'),
			senseIndex: 0,
			sources: [L(62), verb('كرم-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'krm-akram',
			lemma: 'أَكْرَم',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'lebih mulia; paling mulia',
			link: 'Lane mencatat أَكْرَمُ dalam arti كَرِيم, misalnya dalam أَكْرَمُهُمْ أَبًا, “yang paling mulia ayahnya di antara mereka”.',
			note: 'Lane mencatat أَكْرَم memakai arti sifat biasa (كَرِيم), bukan hanya perbandingan; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(64)],
			confidence: 'medium'
		},
		{
			id: 'krm-karrama',
			lemma: 'كَرَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memuliakan; menghormati',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat كَرَّمَهُ sebagai “ia memuliakannya” dan juga memandang tinggi seekor kuda. Data kata kerja Wiktionary memberi arti menyebut mulia, menghormati, dan meninggikan. Artinya sejalan dengan arah itu: menjadikan sesuatu mulia.',
			senseIndex: 0,
			sources: [L(53), verb('كرم-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'krm-takrim',
			lemma: 'تَكْرِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penghormatan; pemuliaan',
			link: 'Maṣdar كَرَّمَ. Lane mencatat تَكْرِمَةٌ sebagai sepadan dengan تَكْرِيمٌ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			senseIndex: 0,
			sources: [L(65), verb('كرم-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'krm-akrama',
			lemma: 'أَكْرَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menghormati; memuliakan; menjamu',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat أَكْرَمَهُ sebagai “ia memperlakukannya dengan hormat dan santun”. Data kata kerja Wiktionary memberi arti memuliakan dan menghormati; halaman Appendix menyebut juga membuat orang merasa nyaman.',
			senseIndex: 0,
			sources: [L(54), verb('أكرم-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'krm-ikram',
			lemma: 'إِكْرَام',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penghormatan; jamuan yang ramah',
			link: 'Maṣdar أَكْرَمَ. Data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV, dan halaman Appendix memberi arti keramahan menjamu dan sambutan yang ramah.',
			senseIndex: 0,
			sources: [verb('أكرم-IV-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'krm-mukram',
			lemma: 'مُكْرَم',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang dihormati; yang dimuliakan',
			link: 'Pasif أَكْرَمَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk IV).',
			kindEvidence: verb('أكرم-IV-1', true),
			senseIndex: 0,
			sources: [verb('أكرم-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'krm-takarrama',
			lemma: 'تَكَرَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjaga diri dari (yang hina); berusaha bermurah hati',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau menampakkan diri sebagai (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat تَكَرَّمَ sebagai “ia berusaha atau memaksa diri bermurah hati”, dan تَكَرَّمَ عَنْهُ sebagai menjauhkan diri darinya karena merasa lebih mulia; Wiktionary mencatat arti menunjukkan sisi dermawan. Kedua arti sejalan dengan arah itu.',
			senseIndex: 0,
			sources: [L(55), W],
			confidence: 'high'
		},
		{
			id: 'krm-karama-iii',
			lemma: 'كَارَمَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bersaing dalam kedermawanan; memperlakukan dengan murah hati',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain atau bersaing (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Data kata kerja Wiktionary dan halaman Appendix memberi arti bersaing dalam kemurahan hati atau memperlakukan dengan murah hati.',
			senseIndex: 0,
			sources: [verb('كارم-III-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'krm-makrumah',
			lemma: 'مَكْرُمَة',
			kind: 'belum-ditentukan',
			glossId: 'sifat atau perbuatan yang mulia',
			link: 'Lane mencatat مَكْرُمَةٌ sebagai sifat atau perbuatan yang mulia dan terhormat, dengan jamak مَكَارِم, “keunggulan”, dan مَكْرَمَةٌ (dengan fatḥah) sebagai sarana meraih kehormatan.',
			note: 'Pola مَفْعُلَة tidak dikenal pengklasifikasi; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(68), L(66)],
			confidence: 'medium'
		},
		{
			id: 'krm-karm',
			lemma: 'كَرْم',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'kalung; pohon anggur',
			link: 'Ibnu Fāris menulis والأصل الآخر الكرم وهي القلادة, “asal yang lain ialah الكرم, yaitu kalung”, dan وأما الكرم فالعنب أيضا, “adapun الكرم ialah juga anggur”, karena butirnya tersusun rapat. Lane mencatat إِبْنُ الكَرْمِ sebagai tandan anggur.',
			note: 'Ibnu Fāris menaruhnya pada bab terpisah dari kemuliaan; jenis tidak ditetapkan. Wiktionary menduga akar ini dipakai karena anggur cocok untuk minuman fermentasi, tetapi itu dugaan tentang sejarah dan tidak dipakai di sini.',
			senseIndex: 1,
			sources: [M2, L(58)],
			confidence: 'medium'
		}
	]
};
