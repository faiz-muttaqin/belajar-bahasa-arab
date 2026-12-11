import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_H0', entry);
const M = maqayisRef(2, 91, 'حكم');
const W = wikt('hkm', 'حكم');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ح ك م: mencegah dan menahan. Ibnu Fāris: satu asal, المنع. Dari situ memutuskan perkara (mencegah
 * kezaliman), kekang kuda, dan kebijaksanaan (yang mencegah dari kebodohan). Akar sehat: wazan dibaca
 * dari lema.
 */
export const hkm: RootFamily = {
	root: 'حكم',
	slug: 'hkm',
	core: {
		short:
			'Mencegah dan menahan: dari situ memutuskan perkara, memerintah, kekang, dan kebijaksanaan.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد), yaitu المنع, mencegah, dan yang pertama ialah الحكم, المنع من الظلم, mencegah dari kezaliman; حكمة الدابة, kekang hewan tunggangan, disebut demikian karena menahannya; dan والحكمة هذا قياسها لأنها تمنع من الجهل, “hikmah mengikuti qiyās ini karena ia mencegah dari kebodohan”. Lane mencatat حَكَمَهُ sebagai “ia mencegah dan menahannya dari berbuat jahat”, dan حُكْم sebagai arti asalnya pencegahan atau penahanan, lalu putusan hukum. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan memutuskan perkara, kebijaksanaan, dan memerintah. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْمَنْعُ',
		quotes: [
			maqayis(2, 91, 'حكم', 'الحاء والكاف والميم أصل واحد، وهو المنع'),
			maqayis(2, 91, 'حكم', 'وأول ذلك الحكم، وهو المنع من الظلم'),
			laneQuote('u_H0', 2008, 'He prevented, restrained, or withheld, him'),
			wiktQuote('hkm', 'حكم', 'related to judging, wisdom, or ruling')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hkm-hakama',
			lemma: 'حَكَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memutuskan perkara; memerintah; mencegah; menahan',
			link: 'Kata kerja dasar akar ini. Lane mencatat حَكَمَهُ sebagai arti asal “ia mencegah dan menahannya dari berbuat jahat atau dari yang ia inginkan”. Ibnu Fāris menulis أول ذلك الحكم وهو المنع من الظلم dan حكمت الدابة, “aku menahan hewan itu dengan kekang”. Data kata kerja Wiktionary memberi arti memerintah, memutuskan, dan mengekang.',
			sources: [L(2008), verb('حكم-1'), verb('حكم-2'), M, W],
			confidence: 'high'
		},
		{
			id: 'hkm-hukm',
			lemma: 'حُكْم',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'putusan; hukum; kekuasaan memutuskan',
			link: 'Maṣdar حَكَمَ. Lane mencatat حُكْمٌ sebagai arti asal pencegahan atau penahanan, lalu putusan hakim, dan menurut al-Azharī, putusan yang adil; ia juga sepadan dengan حُكُومَة. Ibnu Fāris menulis أول ذلك الحكم, “yang pertama ialah الحكم”.',
			kindEvidence: L(2016),
			sources: [L(2016), L(2008), verb('حكم-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'hkm-hukumah',
			lemma: 'حُكُومَة',
			kind: 'masdar',
			pattern: 'فُعُولَة',
			glossId: 'pemerintahan; wewenang memutuskan',
			link: 'Lane menyebut حُكُومَةٌ sebagai maṣdar حَكَمَ dan dipakai sebagai kata benda biasa, jamaknya حُكُومَات, dan juga wewenang memutuskan perkara. As (kutipan Lane) menyebut arti asalnya mengembalikan seseorang dari berbuat salah.',
			kindEvidence: L(2021),
			sources: [L(2021), L(2008), verb('حكم-1')],
			confidence: 'high'
		},
		{
			id: 'hkm-hukumah-msa',
			lemma: 'حُكُومَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعُولَة',
			glossId: 'pemerintah (lembaga)',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “pemerintah” (government) untuk حُكُومَة; arti lembaga ini tidak dicatat Lane, yang memberi arti wewenang memutuskan.',
			note: 'Hanya dari Wiktionary.',
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'hkm-hakim',
			lemma: 'حَاكِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'hakim; penguasa; penengah',
			link: 'Pelaku حَكَمَ. Lane mencatat حَاكِمٌ sebagai orang yang memutuskan perkara, hakim atau penengah di antara orang, dan penguasa atau gubernur. Menurut As (kutipan Lane) disebut demikian karena ia mencegah dari berbuat zalim.',
			sources: [L(2022), verb('حكم-1')],
			confidence: 'high'
		},
		{
			id: 'hkm-hakam',
			lemma: 'حَكَم',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'hakim; penengah',
			link: 'Lane menyamakan حَكَمٌ dengan حَاكِمٌ, hakim atau penengah, dan menyebut الحَكَمُ sebagai salah satu nama Allah. Halaman Appendix Wiktionary memberi arti “penengah”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2017), L(2022), W],
			confidence: 'high'
		},
		{
			id: 'hkm-hikmah',
			lemma: 'حِكْمَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'kebijaksanaan; ilmu yang mencegah dari kebodohan',
			link: 'Ibnu Fāris menulis والحكمة هذا قياسها لأنها تمنع من الجهل, “hikmah mengikuti qiyās ini karena ia mencegah dari kebodohan”. Lane mencatat حِكْمَة arti asalnya sebagai yang mencegah dari tingkah yang bodoh, dan arti yang paling umum, kebijaksanaan atau ilmu. Halaman Appendix memberi arti “kebijaksanaan; pepatah”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(2018), M, W],
			confidence: 'high'
		},
		{
			id: 'hkm-hakamah',
			lemma: 'حَكَمَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'kekang (bagian dari kendali kuda)',
			link: 'Ibnu Fāris menulis وسميت حكمة الدابة لأنها تمنعها, “kekang hewan disebut حكمة karena menahannya”. Lane mencatat حَكَمَةٌ sebagai sejenis kekang yang membuat hewan mudah dikendalikan, dan حِكْمَة dari kata itu.',
			note: 'Ibnu Fāris menulis kata ini tanpa harakat; harakat mengikuti Lane (حَكَمَة). Jenis tidak ditetapkan.',
			sources: [L(2019), M],
			confidence: 'high'
		},
		{
			id: 'hkm-hakim-sifat',
			lemma: 'حَكِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			verbForm: 1,
			glossId: 'bijaksana; yang memiliki hikmah',
			link: 'Sifat dari حَكُمَ. Lane mencatat حَكِيمٌ sebagai yang berilmu, dan arti yang paling umum yang memiliki hikmah, atau yang mengerjakan urusan dengan kokoh dan tepat. Data kata kerja Wiktionary mencatat حَكِيم sebagai bentuk pelaku حَكُمَ. Halaman Appendix memberi arti “bijaksana”.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' الحَكِيم juga salah satu nama Allah.',
			kindEvidence: verb('حكم-3'),
			sources: [L(2020), verb('حكم-3'), W],
			confidence: 'high'
		},
		{
			id: 'hkm-mahkamah',
			lemma: 'مَحْكَمَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'tempat memutuskan perkara; pengadilan',
			link: 'Lane mencatat مَحْكَمَةٌ dalam kurung siku sebagai tempat menghakimi, pengadilan. Halaman Appendix Wiktionary memberi arti “pengadilan”. مَفْعَلَة pada umumnya nama tempat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan.',
			kindEvidence: L(2025),
			sources: [L(2025), W],
			confidence: 'high'
		},
		{
			id: 'hkm-hakkama',
			lemma: 'حَكَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjadikan sebagai hakim; menyerahkan keputusan kepada',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat حكّمهُ sebagai “ia menjadikannya hakim”, atau menyerahkan keputusan kepadanya. Ibnu Fāris menulis وحكم فلان في كذا إذا جعل أمره إليه. Data kata kerja Wiktionary memberi arti menunjuk sebagai hakim atau penguasa. Artinya sejalan dengan arah itu.',
			sources: [L(2009), verb('حكم-II-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'hkm-hakama-iii',
			lemma: 'حَاكَمَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'mengajukan ke hakim; mengadili',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat حاكمهُ إِلَى الحَاكِمِ (maṣdar مُحَاكَمَة) sebagai “ia memanggilnya ke hakim dan berperkara dengannya”. Halaman Appendix Wiktionary memberi arti mengadili dan menginterogasi.',
			sources: [L(2010), W],
			confidence: 'high'
		},
		{
			id: 'hkm-ahkama',
			lemma: 'أَحْكَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengokohkan; mengekang; menguasai dengan baik',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Ibnu Fāris menulis حكمت الدابة وأحكمتها, dan حكمت السفيه وأحكمته إذا أخذت على يديه, “aku menahan orang bodoh”. Lane menunjuk أَحْكَمَ ke bentuk I dan mencatat مُحْكَم, dijadikan kokoh. Data kata kerja Wiktionary memberi arti mengencangkan, menguasai, dan mahir.',
			sources: [L(2011), verb('أحكم-IV-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'hkm-muhkam',
			lemma: 'مُحْكَم',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang dibuat kokoh dan rapi',
			link: 'Pasif أَحْكَمَ. Lane mencatat مُحْكَمٌ untuk bangunan yang dibuat kokoh, kuat, dan padat. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl bentuk IV. Ibnu Fāris memakai المحكم untuk orang berpengalaman yang dikaitkan dengan hikmah.',
			note: 'Lane juga memakai مُحْكَم untuk ayat Qur’an yang maknanya terjaga; penjelasan itu tidak dibahas di sini.',
			kindEvidence: L(2024),
			sources: [L(2024), verb('أحكم-IV-1', true), M],
			confidence: 'high'
		},
		{
			id: 'hkm-tahakkama',
			lemma: 'تَحَكَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'bertindak sesuka hati; menguasai; mendominasi',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berlagak (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تحكّم فِيهِ sebagai “ia memutuskan menurut pendapatnya sendiri”, atau berlagak punya wewenang menghakimi. Data kata kerja Wiktionary memberi arti berbuat sesuka hati, menguasai, dan memerintah.',
			sources: [L(2012), verb('تحكم-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'hkm-tahakama',
			lemma: 'تَحَاكَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling membawa perkara ke hakim; berperkara',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تحاكموا إِلَى الحَاكِمِ sebagai “mereka saling memanggil ke hakim dan berperkara”. Halaman Appendix Wiktionary memberi arti saling membawa ke hakim.',
			sources: [L(2013), W],
			confidence: 'high'
		}
	]
};
