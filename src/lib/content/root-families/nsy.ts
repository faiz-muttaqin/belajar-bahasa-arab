import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('un1', entry);
const M1 = maqayisRef(5, 421, 'نسي');
const M2 = maqayisRef(5, 422, 'نسي');
const W = wikt('nsy', 'نسي');

/**
 * ن س ي: lupa. Menurut Ibnu Fāris dua asal yang sahih: mengabaikan atau tidak mengingat (إغفال) dan
 * meninggalkan (ترك). Akar lemah (huruf ketiga ي): wazan ditulis eksplisit. Artikel Lane untuk akar
 * ini hanya memuat empat entri (entri kata kerja dasar tidak ada di salinan korpus), sehingga cabang
 * bertumpu pada Ibnu Fāris, Wiktionary, dan data kata kerja.
 */
export const nsy: RootFamily = {
	root: 'نسي',
	slug: 'nsy',
	core: {
		short: 'Lupa: tidak mengingat sesuatu; menurut Ibnu Fāris juga meninggalkan.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal yang sahih (أصلان صحيحان): yang satu menunjuk pada إغفال الشيء, mengabaikan atau tidak mengingat sesuatu (نسيت الشيء إذا لم تذكره نسيانا), dan yang lain pada ترك شيء, meninggalkan sesuatu. Ia mencatat bahwa النسي mungkin dari asal pertama (barang rongsokan yang tertinggal dari tempat singgah para pengembara), dan النسا, urat paha, sebagai kata yang menyimpang dari kedua asal. Lane memuat hanya empat entri untuk akar ini: تَنَاسَاهُ (berpura-pura lupa, atau lupa) dan النَّسَا. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan melupakan. Karena Lane tipis, cabang di bawah bertumpu pada Ibnu Fāris, Wiktionary, dan data kata kerja, dan sebagian besar berkepercayaan sedang. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِغْفَالُ الشَّيْءِ، وَتَرْكُ الشَّيْءِ',
		senses: ['lupa; tidak mengingat', 'meninggalkan'],
		quotes: [
			maqayis(5, 421, 'نسي', 'النون والسين والياء أصلان صحيحان'),
			maqayis(5, 421, 'نسي', 'فالأول نسيت الشيء، إذا لم تذكره، نسيانا'),
			laneQuote('un1', 187, 'He pretended that he had forgotten it'),
			wiktQuote('nsy', 'نسي', 'Related to forgetting')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nsy-nasiya',
			lemma: 'نَسِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'lupa; tidak mengingat',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menulis نسيت الشيء إذا لم تذكره نسيانا, “aku melupakan sesuatu bila aku tidak mengingatnya”. Data kata kerja Wiktionary memberi arti lupa, dan Lane memakai نَسِيَهُ untuk menjelaskan تَنَاسَاهُ.',
			note: 'Ibnu Fāris juga menaruh arti “meninggalkan” (asal ke-2) pada kata kerja ini; arti itu tidak dipisahkan di sini.',
			senseIndex: 0,
			sources: [verb('نسي-1'), M1, L(187), W],
			confidence: 'high'
		},
		{
			id: 'nsy-nisyan',
			lemma: 'نِسْيَان',
			kind: 'masdar',
			pattern: 'فِعْلَان',
			glossId: 'kelupaan; lupa',
			link: 'Maṣdar نَسِيَ. Ibnu Fāris menulis نسيت الشيء ... نسيانا, dan data kata kerja Wiktionary serta halaman Appendix (I-vn-head) mencatat نِسْيَان sebagai maṣdar.',
			kindEvidence: verb('نسي-1'),
			senseIndex: 0,
			sources: [verb('نسي-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'nsy-nasy',
			lemma: 'نَسْي',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'lupa',
			link: 'Maṣdar نَسِيَ menurut data kata kerja Wiktionary dan halaman Appendix (I-vn-head).',
			kindEvidence: verb('نسي-1'),
			senseIndex: 0,
			sources: [verb('نسي-1'), W],
			confidence: 'medium'
		},
		{
			id: 'nsy-nasin',
			lemma: 'نَاسٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang lupa',
			link: 'Pelaku نَسِيَ menurut data kata kerja Wiktionary (isim fā‘il bentuk I).',
			senseIndex: 0,
			sources: [verb('نسي-1')],
			confidence: 'medium'
		},
		{
			id: 'nsy-mansiyy',
			lemma: 'مَنْسِيّ',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang terlupakan',
			link: 'Pasif نَسِيَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk I).',
			note: 'Wazan مَفْعُول di sini berbentuk مَنْسِيّ karena huruf ketiga lemah.',
			kindEvidence: verb('نسي-1'),
			senseIndex: 0,
			sources: [verb('نسي-1')],
			confidence: 'medium'
		},
		{
			id: 'nsy-nasiyy',
			lemma: 'نَسِيّ',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'barang rongsokan yang tertinggal dari tempat singgah',
			link: 'Ibnu Fāris menulis والنسي: ما سقط من منازل المرتحلين من رذال أمتعتهم, “yang jatuh atau tertinggal dari tempat singgah para pengembara, dari barang-barang mereka yang tak berharga”, dan menyebut النسي mungkin dari asal “lupa”. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Hubungan dengan makna “lupa” adalah dugaan Ibnu Fāris (وممكن, “mungkin”). Jenis tidak ditetapkan.',
			senseIndex: 0,
			sources: [M1, W],
			confidence: 'medium'
		},
		{
			id: 'nsy-nassa',
			lemma: 'نَسَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membuat lupa',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Data kata kerja Wiktionary memberi arti membuat lupa, dan halaman Appendix menuliskan bentuk II akar ini. Artinya sejalan dengan arah itu.',
			senseIndex: 0,
			sources: [verb('نسى-II-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'nsy-ansa',
			lemma: 'أَنْسَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat lupa atau lalai',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Data kata kerja Wiktionary memberi arti membuat lupa atau lalai, dan halaman Appendix menuliskan bentuk IV akar ini.',
			senseIndex: 0,
			sources: [verb('أنسى-IV-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'nsy-tanasa',
			lemma: 'تَنَاسَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berpura-pura lupa; berusaha melupakan',
			link: 'Bentuk VI (تَفَاعَلَ), selain bermakna timbal balik, sering menyatakan berpura-pura (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تَنَاسَاهُ sebagai “ia berpura-pura telah lupa”, dan juga “ia melupakannya”, atau memaksa dirinya mengusir hal itu dari pikirannya. Data kata kerja Wiktionary memberi arti berusaha melupakan.',
			senseIndex: 0,
			sources: [L(187), verb('تناسى-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'nsy-nasa',
			lemma: 'النَّسَا',
			kind: 'isim-jamid',
			glossId: 'urat paha (urat sciatic)',
			link: 'Lane mencatat النَّسَا sebagai bagian urat di paha yang memanjang ke betis. Ibnu Fāris menulis ومما شذ عن الأصلين النسا: عرق, “yang menyimpang dari kedua asal ialah النسا, sebuah urat”.',
			note: 'Ibnu Fāris menyatakan kata ini keluar dari kedua asal; ia tidak dikaitkan dengan makna “lupa”.',
			kindEvidence: L(188),
			sources: [L(188), M2],
			confidence: 'high'
		}
	]
};
