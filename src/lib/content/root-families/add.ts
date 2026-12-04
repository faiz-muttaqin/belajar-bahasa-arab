import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('add', 'عدد');
/** Ibnu Fāris judul entri dua huruf (عد) untuk akar عدد. */
const M = (page: number) => maqayisRef(4, page, 'عدد', 'عد');

/**
 * ع د د: menghitung dan menyiapkan. Tidak ada artikel Lane untuk akar ini. Lema bertasydid yang
 * menutup dua radikal kembar (عَدَّ, أَعَدَّ, عُدَّة, ...) tidak punya wazan yang terbaca otomatis:
 * pola dilewati, jenis ditetapkan lewat kindEvidence atau dibiarkan belum ditentukan.
 */
export const add: RootFamily = {
	root: 'عدد',
	slug: 'add',
	core: {
		short: 'Menghitung dan menyiapkan; dari situ bilangan, persiapan, dan keragaman.',
		id: 'Ibnu Fāris menyebut akar ع د د (entrinya di Maqāyīs berjudul dua huruf, ع د) sebagai satu asal yang sahih dan tidak lepas dari dua hal: العد, yaitu menghitung (الإحصاء), dan الإعداد, yaitu menyiapkan sesuatu (تهيئة الشيء). Ia menyatakan bahwa semua cabang bab ini kembali pada dua makna itu. Wiktionary mencatat “terkait menghitung dan menyiapkan”. Dari “menghitung” bercabang bilangan, jumlah, dan menjadi banyak; dari “menyiapkan” bercabang persiapan dan kesiapan. Ibnu Fāris juga membahas العداد (kambuhnya rasa sakit orang tersengat pada waktu tertentu) sebagai kata yang waktunya seolah dihitung. Karena kedua makna itu satu asal menurut Ibnu Fāris, cabang di bawah tidak diberi nomor asal, tetapi kalimat penghubungnya menyebut jalur mana yang dimaksud. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْعَدّ وَالْإِعْدَاد',
		quotes: [
			maqayis(4, 29, 'عدد', 'العين والدال أصل صحيح واحد لا يخلو من العد الذي هو الإحصاء', 'عد'),
			maqayis(4, 29, 'عدد', 'يقال أعددت الشيء أعده إعدادا. واستعددت للشيء وتعددت له', 'عد'),
			wiktQuote('add', 'عدد', 'relating to counting and preparing')
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'add-adad',
			lemma: 'عَدَد',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'bilangan; jumlah; angka',
			link: 'Jalur “menghitung”. Ibnu Fāris menyebut العدد sebagai مقدار ما يعد, ukuran dari apa yang dihitung, sedangkan maṣdar dari عَدَّ adalah العد. Wiktionary mencatat arti bilangan, angka, dan kuantitas.',
			kindEvidence: M(29),
			sources: [M(29), w],
			confidence: 'high'
		},
		{
			id: 'add-adid',
			lemma: 'عَدِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'banyaknya jumlah (Ibnu Fāris); banyak, sering (Wiktionary)',
			link: 'Jalur “menghitung”. Ibnu Fāris menyebut والعديد: الكثرة, banyaknya, dengan contoh ما أكثر عديد بني فلان; Wiktionary mencatat “numerous, frequent”. Jenisnya belum ditentukan karena pola فَعِيل ambigu dan kedua sumber tidak menetapkannya.',
			sources: [M(29), w],
			confidence: 'medium'
		},
		{
			id: 'add-addada',
			lemma: 'عَدَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menghitung satu per satu; memperbanyak; meratap (perempuan, untuk orang mati)',
			link: 'Jalur “menghitung”. Bentuk II (فَعَّلَ) sering menyatakan perbuatan yang banyak atau berulang: menghitung satu per satu, memperbanyak. Data kata kerja Wiktionary juga mencatat arti meratapi orang mati; sumber tidak menjelaskan kaitannya dengan menghitung.',
			sources: [verb('عدد-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-tadid',
			lemma: 'تَعْدِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penghitungan satu per satu; ratapan',
			link: 'Maṣdar dari عَدَّدَ menurut data kata kerja Wiktionary.',
			sources: [verb('عدد-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-iadad',
			lemma: 'إِعْدَاد',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'persiapan; penyiapan',
			link: 'Jalur “menyiapkan”. Ibnu Fāris menyebut أعددت الشيء أعده إعدادا, “aku menyiapkan sesuatu”, dan الإعداد sebagai تهيئة الشيء. Wiktionary mencatat arti persiapan dan pengaturan.',
			sources: [M(29), verb('أعد-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'add-istiadad',
			lemma: 'اِسْتِعْدَاد',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'persiapan diri; kesiapan',
			link: 'Maṣdar dari اِسْتَعَدَّ (jalur “menyiapkan”). Ibnu Fāris hanya memuat kata kerjanya, واستعددت للشيء; maṣdar ini tercatat di data kata kerja Wiktionary. Wiktionary mencatat arti bersiap dan siap.',
			sources: [verb('استعد-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-taaddada',
			lemma: 'تَعَدَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi banyak; bertambah banyak',
			link: 'Jalur “menghitung”. Data kata kerja Wiktionary memberi arti “menjadi banyak; bertambah sering”. Ibnu Fāris menyebut mereka يتعددون على عشرة آلاف, yaitu jumlah mereka melebihi sepuluh ribu.',
			sources: [verb('تعدد-V-1', true), M(29), w],
			confidence: 'high'
		},
		{
			id: 'add-taaddud',
			lemma: 'تَعَدُّد',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'keberagaman; kemajemukan; banyaknya',
			link: 'Maṣdar dari تَعَدَّدَ. Wiktionary mencatat arti keanekaragaman, kemajemukan, dan banyaknya.',
			sources: [verb('تعدد-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-mutaaddid',
			lemma: 'مُتَعَدِّد',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'beragam; banyak macam; majemuk',
			link: 'Pelaku تَعَدَّدَ: yang menjadi banyak. Wiktionary mencatat arti “manifold, numerous, various, diverse”.',
			sources: [verb('تعدد-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-adda',
			lemma: 'عَدَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'menghitung; menganggap',
			link: 'Kata kerja dasar akar ini, jalur “menghitung”. Ibnu Fāris menyebut عددت الشيء أعده عدا, “aku menghitung sesuatu”, dan العد sebagai الإحصاء. Data kata kerja Wiktionary mencatat arti menghitung dan menganggap; halaman akar Wiktionary menambah menyebutkan satu per satu dan mengalkulasi; maṣdarnya عَدّ (“counting, enumeration”).',
			kindEvidence: verb('عد-1'),
			sources: [M(29), verb('عد-1'), w],
			confidence: 'high'
		},
		{
			id: 'add-adda-iv',
			lemma: 'أَعَدَّ',
			kind: 'fiil',
			verbForm: 4,
			glossId: 'menyiapkan; mempersiapkan',
			link: 'Jalur “menyiapkan”, bentuk IV (أَفْعَلَ). Ibnu Fāris menyebut أعددت الشيء أعده إعدادا dan الإعداد sebagai تهيئة الشيء. Wiktionary mencatat arti menyiapkan, mengatur, dan menyusun.',
			kindEvidence: verb('أعد-IV-1', true),
			sources: [M(29), verb('أعد-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'add-uddah',
			lemma: 'عُدَّة',
			kind: 'belum-ditentukan',
			glossId: 'perlengkapan; yang disiapkan untuk suatu keperluan',
			link: 'Jalur “menyiapkan”. Ibnu Fāris menyebut ومن الوجه الآخر العدة. ما أعد لأمر يحدث, “yang disiapkan untuk suatu urusan yang akan terjadi”. Wiktionary mencatat arti kesiapan dan perlengkapan. Jenisnya belum ditentukan karena sumber tidak menetapkannya. Teks Maqāyīs tanpa harakat; harakat mengikuti Wiktionary.',
			sources: [M(29), w],
			confidence: 'medium'
		},
		{
			id: 'add-iddah',
			lemma: 'عِدَّة',
			kind: 'belum-ditentukan',
			glossId: 'jumlah; beberapa',
			link: 'Jalur “menghitung”. Wiktionary mencatat arti “number; several”, jumlah dan beberapa. Ibnu Fāris menyebut ومن الباب العدة من العد, bahwa العدة termasuk bab ini dan berasal dari العد. Jenisnya belum ditentukan karena sumber tidak menetapkannya. Teks Maqāyīs tanpa harakat; harakat mengikuti Wiktionary.',
			sources: [M(30), w],
			confidence: 'medium'
		},
		{
			id: 'add-istaadda',
			lemma: 'اِسْتَعَدَّ',
			kind: 'fiil',
			verbForm: 10,
			glossId: 'bersiap; menyiapkan diri',
			link: 'Jalur “menyiapkan”, bentuk X (اِسْتَفْعَلَ). Ibnu Fāris menyebut واستعددت للشيء, “aku bersiap untuk sesuatu”. Data kata kerja Wiktionary: bersiap, menyiapkan diri; juga memperlengkapi.',
			kindEvidence: verb('استعد-X-1', true),
			sources: [M(29), verb('استعد-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'add-mustaid',
			lemma: 'مُسْتَعِدّ',
			kind: 'isim-fail',
			verbForm: 10,
			glossId: 'siap; cenderung atau rentan (terhadap sesuatu)',
			link: 'Pelaku اِسْتَعَدَّ: yang menyiapkan diri. Wiktionary mendaftarkannya sebagai participle aktif bentuk X dengan arti “ready, predisposed, susceptible”.',
			kindEvidence: verb('استعد-X-1', true),
			sources: [verb('استعد-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'add-add',
			lemma: 'عَدّ',
			kind: 'masdar',
			glossId: 'penghitungan',
			link: 'Jalur “menghitung”. Maṣdar dari عَدَّ: Ibnu Fāris menyebut فالعد: إحصاء الشيء, menghitung sesuatu; Wiktionary mencatat “counting, enumeration, calculation”.',
			kindEvidence: verb('عد-1'),
			sources: [M(29), verb('عد-1'), w],
			confidence: 'high'
		},
		{
			id: 'add-madud',
			lemma: 'مَعْدُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dihitung; terbilang, sedikit jumlahnya',
			link: 'Yang dikenai perbuatan عَدَّ. Ibnu Fāris menyebut والشيء معدود, “sesuatu itu dihitung”; Wiktionary mencatat “countable, limited in number, few”, dan data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif.',
			sources: [M(29), verb('عد-1'), w],
			confidence: 'medium'
		},
		{
			id: 'add-addad',
			lemma: 'عَدَّاد',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'alat penghitung; meteran',
			link: 'Jalur “menghitung”. Wiktionary mencatatnya dengan arti “counter, meter, measuring instrument” dan menandainya sebagai kata benda pelaku pekerjaan, sedangkan pola فَعَّال pada umumnya ṣīghat mubālaghah; kedua penanda ini tidak sejalan, jadi jenisnya dibiarkan belum ditentukan. Arti alat ukur itu bersifat modern.',
			register: 'msa',
			sources: [w],
			confidence: 'medium'
		}
	]
};
