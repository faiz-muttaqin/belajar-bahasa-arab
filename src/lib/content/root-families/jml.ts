import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uj0', entry);
const M = maqayisRef(1, 481, 'جمل');
const W = wikt('jml', 'جمل');

/**
 * ج م ل: menurut Ibnu Fāris dua asal: mengumpulkan dan besarnya bentuk (jumlah, unta), serta keindahan.
 * Akar sehat: wazan dibaca dari lema.
 */
export const jml: RootFamily = {
	root: 'جمل',
	slug: 'jml',
	core: {
		short: 'Dua asal: mengumpulkan dan besar bentuknya (jumlah, unta), serta keindahan (jamāl).',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal (أصلان). Asal ke-1 menunjuk pada berkumpul dan besarnya bentuk (تجمع وعظم الخلق): أجملت الشيء, “aku mengumpulkannya menjadi satu”, هذه جملة الشيء, “ini keseluruhannya”, dan ia menduga الجمل, unta, dari sini karena besar bentuknya; tali yang tebal dan الجمالي, orang yang besar bentuknya, juga ia kaitkan ke sini. Asal ke-2 menunjuk pada kebaikan atau keindahan (حسن): الجمال, lawan keburukan (ضد القبح), dan رجل جميل. Lane memuat keduanya, juga جَمَلَ sebagai melelehkan lemak dan جَمِيل sebagai lemak yang meleleh, yang menurut kutipan Lane dari Abū l-‘Alā’ menjadi asal sebutan “indah” karena kecantikan orang tampak ketika ia gemuk. Halaman Appendix Wiktionary memuat tiga kelompok: berkaitan dengan unta, dengan penjumlahan, dan dengan keindahan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَجَمُّعٌ وَعِظَمُ الْخَلْقِ، وَحُسْنٌ',
		senses: ['mengumpulkan; besar bentuknya; unta', 'keindahan; kebaikan'],
		quotes: [
			maqayis(1, 481, 'جمل', 'الجيم والميم واللام أصلان: أحدهما تجمع وعظم الخلق، والآخر حسن'),
			maqayis(1, 481, 'جمل', 'والأصل الآخر الجمال، وهو ضد القبح'),
			laneQuote('uj0', 1583, 'He collected a thing'),
			wiktQuote('jml', 'جمل', 'related to camels'),
			wiktQuote('jml', 'جمل', 'related to summing, total'),
			wiktQuote('jml', 'جمل', 'related to beauty')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jml-jamala',
			lemma: 'جَمَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengumpulkan; melelehkan lemak',
			link: 'Lane mencatat جَمَلَ (مضارع يَجْمُلُ) sebagai “ia mengumpulkan (sesuatu)”, dan juga melelehkan lemak. Data kata kerja Wiktionary memberi arti menjumlahkan atau meringkas.',
			note: 'Arti “melelehkan lemak” menurut Lane dihubungkan dengan جَمِيل; bukan arti yang paling sering dipakai.',
			senseIndex: 0,
			sources: [L(1580), verb('جمل-1'), W],
			confidence: 'high'
		},
		{
			id: 'jml-ajmala',
			lemma: 'أَجْمَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjumlahkan; meringkas; menyebut secara keseluruhan',
			link: 'Ibnu Fāris menulis أجملت الشيء, “aku mengumpulkannya”, dan أجملته حصلته, “aku menghimpunnya”. Lane mencatat اجمل sebagai mengumpulkan sesuatu, menjumlahkan hitungan, dan meringkas ucapan lalu menguraikannya. Data kata kerja Wiktionary memberi arti menjumlahkan dan meringkas. Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “menjadikan satu jumlah” sejalan.',
			senseIndex: 0,
			sources: [L(1583), verb('أجمل-IV-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'jml-mujmal',
			lemma: 'مُجْمَل',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang diringkas; yang bersifat umum dan belum dirinci',
			link: 'Pasif أَجْمَلَ. Lane mencatat مُجْمَلٌ sebagai isim maf‘ūl bentuk IV, dengan arti asal “mencakup banyak hal tanpa diurai”. Halaman Appendix Wiktionary mencantumkan IV-pp dengan arti “ringkasan”.',
			note: 'Lane menyebut arti istilah para ahli hukum (membutuhkan penjelasan); itu tidak dibahas di sini.',
			kindEvidence: L(1609),
			senseIndex: 0,
			sources: [L(1609), verb('أجمل-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'jml-jumlah',
			lemma: 'جُمْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'keseluruhan; jumlah; (tata bahasa) kalimat',
			link: 'Ibnu Fāris menulis وهذه جملة الشيء, “ini keseluruhan sesuatu”. Lane mencatat جُمْلَةٌ sebagai satu untai tali tebal, dan dari situ keseluruhan atau himpunan sesuatu. Halaman Appendix Wiktionary memberi arti “keseluruhan; kelompok; kalimat”.',
			note: 'Arti “kalimat” (tata bahasa) hanya dari Wiktionary. Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 0,
			sources: [L(1592), M, W],
			confidence: 'high'
		},
		{
			id: 'jml-jamal',
			lemma: 'جَمَل',
			kind: 'isim-jamid',
			glossId: 'unta (jantan dewasa)',
			link: 'Lane mencatat جَمَلٌ sebagai kata dengan arti yang sudah dikenal, yaitu unta jantan, dan secara umum dipakai untuk unta; jamaknya أَجْمَال dan جِمَال. Ibnu Fāris menduga الجمل dari asal pertama “karena besar bentuknya”, dan menulis tali tebal serta الجمالي, orang bertubuh besar, juga dari asal itu.',
			note: 'Hubungan dengan makna “mengumpulkan dan besar bentuk” adalah dugaan Ibnu Fāris (ويجوز, “boleh jadi”).',
			kindEvidence: L(1589),
			senseIndex: 0,
			sources: [L(1589), M, W],
			confidence: 'high'
		},
		{
			id: 'jml-jammal',
			lemma: 'جَمَّال',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'pemilik atau pengurus unta',
			link: 'Lane mencatat جَمَّالٌ sebagai pemilik atau pengurus unta, dan جَمَّالَة sebagai kumpulannya. Halaman Appendix Wiktionary memberi arti “pengemudi unta”.',
			note: 'Pola فَعَّال di sini menunjukkan pekerjaan, bukan makna “banyak”; jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(1605), W],
			confidence: 'high'
		},
		{
			id: 'jml-jamula',
			lemma: 'جَمُلَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'indah; elok; pantas',
			link: 'Kata kerja dasar asal ke-2. Lane mencatat جَمَالٌ sebagai maṣdar جَمُلَ, dengan arti keindahan atau kebaikan. Data kata kerja Wiktionary memberi arti indah, elok, dan pantas.',
			senseIndex: 1,
			sources: [L(1595), verb('جمل-2'), W],
			confidence: 'high'
		},
		{
			id: 'jml-jamal-keindahan',
			lemma: 'جَمَال',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'keindahan; keelokan',
			link: 'Maṣdar جَمُلَ menurut Lane. Lane mencatat جَمَالٌ sebagai keindahan, baik rupa maupun perbuatan atau akhlak, dan Ibnu Fāris menulis الجمال, وهو ضد القبح, “keindahan, lawan keburukan”.',
			kindEvidence: L(1595),
			senseIndex: 1,
			sources: [L(1595), verb('جمل-2'), M, W],
			confidence: 'high'
		},
		{
			id: 'jml-jamil',
			lemma: 'جَمِيل',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			verbForm: 1,
			glossId: 'indah; elok; baik',
			link: 'Sifat dari جَمُلَ. Lane mencatat جَمِيلٌ sebagai indah, elok, dan baik rupa atau perbuatannya; Lane juga mencatatnya semula berarti lemak yang meleleh. Ibnu Fāris menulis رجل جميل, dan mengutip Ibn Qutaybah bahwa asalnya dari الجميل, lemak yang dicairkan.',
			note: 'Asal dari “lemak yang meleleh” adalah penjelasan yang dikutip Ibnu Fāris dan Lane, bukan sesuatu yang pasti.',
			kindEvidence: verb('جمل-2'),
			senseIndex: 1,
			sources: [L(1598), verb('جمل-2'), M, W],
			confidence: 'high'
		},
		{
			id: 'jml-ajmal',
			lemma: 'أَجْمَل',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih indah; paling indah',
			link: 'Lane mencatat أَجْمَلُ sebagai “lebih dan paling جَمِيل”, dan halaman Appendix Wiktionary mencantumkannya sebagai “lebih indah”.',
			kindEvidence: L(1608),
			senseIndex: 1,
			sources: [L(1608), W],
			confidence: 'high'
		},
		{
			id: 'jml-jammala',
			lemma: 'جَمَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mempercantik; menghias',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat جمّل sebagai “ia menghias orang lain”, dengan peribahasa إِذَا لَمْ يُجَمِّلْكَ مَالُكَ لَمْ يُجْدِ عَلَيْكَ جَمَالُكَ. Data kata kerja Wiktionary memberi arti mempercantik. Artinya sejalan dengan arah itu.',
			senseIndex: 1,
			sources: [L(1581), verb('جمل-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'jml-jamala-iii',
			lemma: 'جَامَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bersikap santun kepada; berbasa-basi dengan baik',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat جاملهُ sebagai “ia membujuknya dengan tutur kata atau sikap yang baik” atau bergaul dengannya dengan baik. Data kata kerja Wiktionary memberi arti bersikap santun kepada seseorang.',
			senseIndex: 1,
			sources: [L(1582), verb('جامل-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'jml-mujamalah',
			lemma: 'مُجَامَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'sikap santun; basa-basi; sopan santun',
			link: 'Maṣdar جَامَلَ. Lane menulis inf. n. مُجَامَلَةٌ untuk جاملهُ. Halaman Appendix Wiktionary memberi arti kesantunan, sopan santun, dan sanjungan.',
			note: 'Arti “sanjungan” hanya dari Wiktionary.',
			kindEvidence: L(1582),
			senseIndex: 1,
			sources: [L(1582), verb('جامل-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'jml-tajammala',
			lemma: 'تَجَمَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mempercantik diri; berusaha tampak baik',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau menampakkan diri sebagai (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تجمّل sebagai “ia menghias dirinya” dan juga berusaha menampakkan yang جَمِيل, baik dalam rupa maupun perilaku.',
			senseIndex: 1,
			sources: [L(1584), verb('تجمل-V-1', true), W],
			confidence: 'high'
		}
	]
};
