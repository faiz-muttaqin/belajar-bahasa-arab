import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u$0', entry);
const M1 = maqayisRef(3, 267, 'شرب');
const M2 = maqayisRef(3, 268, 'شرب');
const W = wikt('shrb', 'شرب');

/**
 * ش ر ب: minum. Ibnu Fāris: satu asal yang teratur, الشرب المعروف, lalu yang mendekatinya secara kiasan.
 * Akar sehat: wazan dibaca dari lema.
 */
export const shrb: RootFamily = {
	root: 'شرب',
	slug: 'shrb',
	core: {
		short:
			'Minum: minum, minuman, tempat dan bagian minum, dan (kiasan) meresap atau bercampur warna.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal yang teratur dan berlaku umum (أصل واحد منقاس مطرد), yaitu الشرب المعروف, minum yang dikenal, lalu yang mendekatinya dibawa kepadanya secara kiasan dan perumpamaan: شربت الماء أشربه شربا; الشرب, kaum yang minum atau bagian air; المشرب, tempat dan arah minum; الشريب, teman minum; الإشراب, warna yang bercampur warna lain; dan أشرب فلان حب فلان, “cinta si fulan meresap ke hatinya”. Ia juga menyebut الشارب, kumis, dan menduga اشرأب (mengangkat leher) dari qiyās ini. Lane mencatat شَرِبَ sebagai minum, dengan maṣdar شُرْب dan شَرْب dan شِرْب. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan minum dan menyesap. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الشُّرْبُ الْمَعْرُوفُ',
		quotes: [
			maqayis(3, 267, 'شرب', 'الشين والراء والباء أصل واحد منقاس مطرد، وهو الشرب المعروف'),
			maqayis(3, 267, 'شرب', 'تقول: شربت الماء أشربه شربا'),
			laneQuote('u$0', 593, 'A single act of drinking'),
			wiktQuote('shrb', 'شرب', 'forms words relating to drinking, sipping')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shrb-shariba',
			lemma: 'شَرِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'minum',
			link: 'Kata kerja dasar akar ini. Lane mencatat شَرِبَ (مضارع يَشْرَبُ) sebagai “ia minum”, dan Ibnu Fāris menulis شربت الماء أشربه شربا. Data kata kerja Wiktionary memberi arti minum dan merokok.',
			note: 'Arti “merokok” hanya dari data kata kerja Wiktionary.',
			sources: [L(581), verb('شرب-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'shrb-shurb',
			lemma: 'شُرْب',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'minum; perbuatan minum',
			link: 'Maṣdar شَرِبَ. Lane menulis inf. n. شُرْبٌ dan شَرْبٌ untuk شَرِبَ, dan data kata kerja Wiktionary mencatat شُرْب sebagai maṣdar. Ibnu Fāris menulis شربا, وهو المصدر, “شرب ialah maṣdar”.',
			kindEvidence: L(590),
			sources: [L(590), L(581), verb('شرب-1'), M1],
			confidence: 'high'
		},
		{
			id: 'shrb-sharab',
			lemma: 'شَرَاب',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'minuman',
			link: 'Lane mencatat شَرَابٌ sebagai minuman dari cairan apa saja atau segala yang tidak dikunyah, jamaknya أَشْرِبَة. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(599), W],
			confidence: 'high'
		},
		{
			id: 'shrb-sharib',
			lemma: 'شَارِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang minum; peminum',
			link: 'Pelaku شَرِبَ. Lane mencatat شَارِبٌ sebagai “yang minum, peminum”, jamaknya شَارِبُونَ. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			note: 'Ibnu Fāris juga menyebut شارب الإنسان, kumis, sebagai arti lain kata yang sama.',
			sources: [L(608), verb('شرب-1'), M2],
			confidence: 'high'
		},
		{
			id: 'shrb-mashrub',
			lemma: 'مَشْرُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diminum; minuman',
			link: 'Pasif شَرِبَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk I).',
			sources: [verb('شرب-1')],
			confidence: 'medium'
		},
		{
			id: 'shrb-mashrab',
			lemma: 'مَشْرَب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat atau waktu minum; sumber minum',
			link: 'Lane mencatat مَشْرَبٌ sebagai nama tempat (dan waktu) minum, selain sebagai maṣdar, yaitu arah atau tempat orang datang untuk minum di sungai. Ibnu Fāris menulis والمشرب: الوجه الذي يشرب منه, ويكون موضعا ويكون مصدرا. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			kindEvidence: L(611),
			sources: [L(611), M1, W],
			confidence: 'high'
		},
		{
			id: 'shrb-sharbah',
			lemma: 'شَرْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sekali minum; seteguk',
			link: 'Lane mencatat شَرْبَةٌ sebagai satu kali minum, dan seteguk air yang diminum sekaligus. Ibnu Fāris memakai الشربة untuk air yang dikumpulkan di sekitar pohon kurma agar ia minum darinya.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(593), M1],
			confidence: 'high'
		},
		{
			id: 'shrb-shurbah',
			lemma: 'شُرْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kadar air yang menghilangkan dahaga; (kiasan) semburat warna',
			link: 'Lane mencatat شُرْبَةٌ sebagai jumlah air yang memuaskan dahaga, dan secara kiasan semburat warna yang bercampur warna lain, mis. فِيهِ شُرْبَةٌ مِنْ حُمْرَةٍ, “padanya ada semburat merah”. Ibnu Fāris menulis والإشراب: لون قد أشرب من لون.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(594), M1],
			confidence: 'high'
		},
		{
			id: 'shrb-shurabah',
			lemma: 'شُرَبَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَلَة',
			glossId: 'yang banyak minum',
			link: 'Lane mencatat شُرَبَةٌ, bersama شَرُوب dan شَرَّاب, sebagai orang yang banyak minum, dengan contoh رَجُلٌ أُكَلَةٌ شُرَبَةٌ, “laki-laki yang banyak makan dan minum”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(596), L(605)],
			confidence: 'medium'
		},
		{
			id: 'shrb-sharib-teman',
			lemma: 'شَرِيب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'teman minum; yang minum bersama',
			link: 'Ibnu Fāris menulis والشريب: الذي يشاربك, “الشريب ialah yang minum bersamamu”. Lane mencatat شَرِيبٌ sebagai orang yang minum bersama orang lain, dari pola فَعِيل dengan arti مُفَاعِل, dan juga sepadan dengan شَرَاب (minuman).',
			note: 'Lane mencatat dua arti yang berbeda; jenis tidak ditetapkan.',
			sources: [L(601), M1],
			confidence: 'high'
		},
		{
			id: 'shrb-sharaba-iii',
			lemma: 'شَارَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'minum bersama seseorang',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan bersama atau diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat شاربهُ (maṣdar مُشَارَبَة dan شِرَاب) sebagai “ia minum bersamanya”, dan juga memberi minum untanya bersama untanya.',
			sources: [L(583), W],
			confidence: 'high'
		},
		{
			id: 'shrb-sharraba',
			lemma: 'شَرَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi minum',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat شرّبهُ (maṣdar تَشْرِيب) sebagai “ia membuatnya minum air dan sebagainya”, dan data kata kerja Wiktionary memberi arti memberi minum dan membasahi. Artinya sejalan dengan arah itu.',
			sources: [L(582), verb('شرب-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'shrb-ashraba',
			lemma: 'أَشْرَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi minum; membuat meresap atau tercampur',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat أَشْرَبْتُ الإِبِلَ حَتَّى شَرِبَتْ sebagai “aku memberi minum unta sampai ia puas”. Ibnu Fāris menulis أشرب فلان حب فلان, “cinta si fulan meresap ke hatinya”, dan الإشراب, warna yang tercampur warna lain.',
			sources: [L(584), M1, W],
			confidence: 'high'
		},
		{
			id: 'shrb-tasharraba',
			lemma: 'تَشَرَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'meresap; menyerap',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تشرّب الثَّوْبُ العَرَقَ, “kain menyerap keringat”, dan الصِّبْغَ, “celupan”, seolah-olah ia meminumnya sedikit demi sedikit, dan menyebut تشرّب sepadan dengan شَرِبَ.',
			sources: [L(585), W],
			confidence: 'high'
		},
		{
			id: 'shrb-sharibah',
			lemma: 'شَارِبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'kaum yang tinggal di tepi sungai dan berhak atas airnya',
			link: 'Ibnu Fāris menulis والشاربة: القوم يكونون على ضفة نهر ولهم ماؤه, “kaum yang tinggal di tepi sungai dan memiliki airnya”. Lane mencatat شَارِبَةٌ sebagai kelompok yang tinggal di tepi sungai.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(609), M2],
			confidence: 'high'
		}
	]
};
