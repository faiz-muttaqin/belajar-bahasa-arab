import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('jrb', 'جرب');
const L = (entry: number) => lane('uj0', entry);
const M = (page: number) => maqayisRef(1, page, 'جرب');

/**
 * ج ر ب: dua asal menurut Ibnu Fāris (yang terhampar polos dan di atasnya muncul yang sejenis;
 * dan yang memuat sesuatu). Kata percobaan (جَرَّبَ, تَجْرِبَة) tidak disebut di entri Maqāyīs
 * dan tidak diberi nomor asal. Akar sehat: wazan dibaca validator.
 */
export const jrb: RootFamily = {
	root: 'جرب',
	slug: 'jrb',
	core: {
		short:
			'Dua asal menurut Ibnu Fāris: yang terhampar polos lalu ditumbuhi yang sejenis (kudis, langit, tanah garapan), dan yang memuat sesuatu (kantong); kata “mencoba” dicatat Lane tanpa dihubungkan ke dua asal itu.',
		id: 'Ibnu Fāris menyebut akar ج ر ب punya dua asal. Yang pertama adalah sesuatu yang terhampar polos (الشيء البسيط) dan di atasnya muncul sesuatu seperti tumbuhan dari jenisnya sendiri: ia menyebut الجرب (kudis, yang tumbuh di kulit dari jenis kulit itu), langit yang disebut الجرباء (bintang-bintangnya diserupakan dengan kudis orang yang berkudis), dan الجربة (tanah garapan terbuka, القراح). Yang kedua adalah sesuatu yang memuat sesuatu: الجراب (kantong), جراب البئر (rongga sumur dari atas sampai bawah), dan kata yang tertulis الجربة (tanpa harakat di salinan) untuk kawanan keledai liar (العانة من الحمير), yang ia kaitkan karena ada pengumpulan. Wiktionary menggolongkan akar ini sebagai “terkait menggaruk”. Kata جَرَّبَ (mencoba, menguji) dan تَجْرِبَة (percobaan) tidak ada di entri Maqāyīs; Lane mencatatnya sebagai bentuk II dan maṣdar-nya tanpa menghubungkannya dengan dua asal itu. Karena itu cabang “percobaan” di bawah tidak diberi nomor asal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		senses: ['yang terhampar polos, ditumbuhi yang sejenis', 'yang memuat sesuatu'],
		quotes: [
			maqayis(
				1,
				449,
				'جرب',
				'الجيم والراء والباء أصلان: أحدهما الشيء البسيط يعلوه كالنبات من جنسه، والآخر شيء يحوي شيئا.'
			),
			laneQuote('uj0', 607, 'a certain disease, (A,) well known;'),
			wiktQuote('jrb', 'جرب', 'related to scratching')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'jrb-jariba',
			lemma: 'جَرِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'terkena kudis (جَرَب); menjadi berkudis',
			link: 'Kata kerja bentuk I yang artinya berpusat pada جَرَب (asal pertama). Lane mencatat bahwa unta, manusia, atau hewan lain yang terkena penyakit جَرَب disebut جَرِبَ. Data kata kerja Wiktionary memberi arti “berkudis”; halaman akar Wiktionary menambahkan “berkarat”, dan Lane mencatat karat pada pedang sebagai arti kiasan kata جَرَب.',
			senseIndex: 0,
			sources: [L(601), verb('جرب-1'), M(449), w],
			confidence: 'high'
		},
		{
			id: 'jrb-jarab',
			lemma: 'جَرَب',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'kudis; penyakit kulit yang dikenal pada unta dan manusia',
			link: 'Asal pertama. Ibnu Fāris menyebut الجرب sebagai hal yang sudah dikenal (وهو معروف), yaitu sesuatu yang tumbuh di kulit dari jenis kulit itu. Lane menyebutnya penyakit yang dikenal dan maṣdar جَرِبَ, serta mencatat arti kiasan karat pada pedang serta cela atau kekurangan.',
			kindEvidence: L(601),
			senseIndex: 0,
			sources: [M(449), L(607), L(601), w],
			confidence: 'high'
		},
		{
			id: 'jrb-ajrab',
			lemma: 'أَجْرَب',
			kind: 'sifah-musyabbahah',
			pattern: 'أَفْعَل',
			glossId: 'berkudis; kudisan (unta atau manusia)',
			link: 'Asal pertama. Ibnu Fāris memberi contoh بعير أجرب, unta yang berkudis, dengan jamak جربى. Lane mencatat arti “terkena جَرَب” untuk unta dan manusia, dengan bentuk perempuan جَرْبَاء dan padanan جَرِب. Jenis dipilih dari kenyataan bahwa Lane menyajikannya sebagai sifat (pola أَفْعَل ambigu).',
			kindEvidence: L(620),
			senseIndex: 0,
			sources: [M(449), L(620), w],
			confidence: 'high'
		},
		{
			id: 'jrb-jarbaa',
			lemma: 'جَرْبَاء',
			kind: 'belum-ditentukan',
			glossId: 'langit (sebutan kiasan); tanah yang ditimpa kekeringan',
			link: 'Asal pertama. Ibnu Fāris menyebut bahwa orang menamai langit الجرباء karena bintang-bintangnya diserupakan dengan kudis si penderita. Lane mencatat arti itu (langit, “seolah dikudisi bintang”) dan أَرْضٌ جَرْبَاءُ, tanah yang ditimpa kekeringan, sebagai arti kiasan.',
			senseIndex: 0,
			sources: [M(449), L(620)],
			confidence: 'high'
		},
		{
			id: 'jrb-jirbah',
			lemma: 'جِرْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'ladang; sebidang tanah garapan terbuka',
			link: 'Asal pertama. Ibnu Fāris menyebut الجربة: القراح dan menilainya sejalan dengan asal itu karena tanah terbuka itu polos dan yang tumbuh di atasnya berasal darinya. Ia juga menyebut pendapat Abū ‘Ubayd bahwa الجربة adalah المزرعة (ladang). Lane mencatat arti ladang (tempat bercocok tanam) dan tanah seperti yang disebut قَرَاح.',
			senseIndex: 0,
			sources: [M(449), L(609)],
			confidence: 'high'
		},
		{
			id: 'jrb-jarib',
			lemma: 'جَرِيب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'satuan luas tanah (sebidang yang ditabur satu takaran benih); juga takaran gandum',
			link: 'Ibnu Fāris tidak menyebut kata ini. Lane menyebutnya padanan جِرْبَة (ladang). Di entrinya sendiri Lane mencatat takaran gandum lebih dahulu, lalu, dengan keterangan “dari situ”, sebidang tanah sebanyak yang ditabur dengan takaran benih itu. Wiktionary mencatat “pembagian lahan pertanian”.',
			sources: [L(617), L(609), w],
			confidence: 'high',
			note: 'Lane mencatat juga arti lembah.'
		},
		{
			id: 'jrb-jiraab',
			lemma: 'جِرَاب',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'kantong atau wadah, terutama untuk bekal perjalanan',
			link: 'Asal kedua. Ibnu Fāris menyebut الجراب sebagai sesuatu yang dikenal dan جراب البئر sebagai rongga sumur dari atas sampai bawah. Lane mencatat arti kantong bekal musafir atau wadah untuk bekal dan barang, serta, secara kiasan, sarung pedang. Lane menegaskan bacaannya جِرَاب, bukan جَرَاب.',
			kindEvidence: L(616),
			senseIndex: 1,
			sources: [M(450), L(616)],
			confidence: 'high',
			note: 'Jenis isim jamid dipilih karena Lane menyebutnya sebagai nama wadah; pola فِعَال ambigu.'
		},
		{
			id: 'jrb-jarraba',
			lemma: 'جَرَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mencoba; menguji; mengetahui lewat percobaan atau pengalaman',
			link: 'Lane mencatat arti “ia mencoba, menguji, membuktikan lewat percobaan atau pengalaman” di bentuk II, dan bentuk pasif جُرِّبَ فِي الأُمُورِ sebagai menjadi berpengalaman dalam urusan (kurung siku Lane). Ibnu Fāris tidak menyebut kata ini dan Lane tidak menghubungkannya dengan arti kudis atau wadah, sehingga cabang ini tidak diberi nomor asal.',
			sources: [L(602), verb('جرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jrb-tajribah',
			lemma: 'تَجْرِبَة',
			kind: 'masdar',
			pattern: 'تَفْعِلَة',
			verbForm: 2,
			glossId: 'percobaan; ujian',
			link: 'Menurut Lane, تَجْرِبَة adalah maṣdar جَرَّبَ (menurut M, A, K) atau, menurut Msb, kata benda biasa darinya; jamaknya تَجَارِب. Wiktionary mencatat “uji, percobaan”.',
			kindEvidence: L(621),
			sources: [L(621), L(602), verb('جرب-II-1', true), w],
			confidence: 'high',
			note: 'Pola تَفْعِلَة tidak dikenal pengklasifikasi; jenis maṣdar bersandar pada Lane.'
		},
		{
			id: 'jrb-tajrib',
			lemma: 'تَجْرِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengujian; hal mencoba',
			link: 'Maṣdar جَرَّبَ yang beraturan. Lane menyebut تَجْرِيبٌ sebagai maṣdar di samping تَجْرِبَة; Wiktionary mencatat “eksperimen”.',
			sources: [L(602), verb('جرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jrb-mujarrib',
			lemma: 'مُجَرِّب',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'penguji; orang yang berpengalaman dalam urusan',
			link: 'Pelaku جَرَّبَ. Lane menulis مُجَرِّبٌ sebagai “orang yang berpengalaman dalam urusan”, dan memberi مُجَرَّبٌ sebagai padanannya. Wiktionary mencatat “penguji”.',
			sources: [L(623), verb('جرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jrb-mujarrab',
			lemma: 'مُجَرَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang telah diuji; berpengalaman dan sifat-sifatnya telah diketahui',
			link: 'Yang dikenai perbuatan جَرَّبَ. Lane mencatat arti “orang yang telah diuji dalam urusan dan sifat-sifatnya telah diketahui”, dan bahwa orang Arab pada umumnya memakai bentuk ini daripada مُجَرِّب. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif bentuk II.',
			kindEvidence: verb('جرب-II-1', true),
			sources: [L(623), verb('جرب-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'jrb-tajarraba',
			lemma: 'تَجَرَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'diuji; dicoba',
			link: 'Data kata kerja Wiktionary dan halaman akarnya mencatat arti “diuji, dicoba” untuk bentuk V. Lane tidak memuat bentuk ini di entri akar ini.',
			sources: [verb('تجرب-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'jrb-jarib-sifah',
			lemma: 'جَرِب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِل',
			glossId: 'berkudis',
			link: 'Asal pertama. Lane menulis جَرِبٌ sebagai padanan أَجْرَبُ, “terkena جَرَب”, untuk unta dan manusia, dengan bentuk perempuan جَرِبَة. Halaman akar Wiktionary mencatat arti “berkudis”.',
			senseIndex: 0,
			sources: [L(620), L(608), w],
			confidence: 'high',
			note: 'Pola فَعِل ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'jrb-ajraba',
			lemma: 'أَجْرَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'untanya terkena kudis; mendapati untanya berkudis',
			link: 'Lane mencatat bentuk IV sebagai “untanya terkena جَرَب”, dan, dalam kurung siku, “atau ia mendapatinya demikian”; halaman akar Wiktionary mencatat “memiliki ternak berkudis; menulari dengan kudis”. Bentuk ini tetap berpusat pada kudis, asal pertama.',
			senseIndex: 0,
			sources: [L(603), w],
			confidence: 'high'
		},
		{
			id: 'jrb-tajribi',
			lemma: 'تَجْرِيبِيّ',
			kind: 'isim-mansub',
			pattern: 'تَفْعِيلِيّ',
			glossId: 'bersifat percobaan; eksperimental; empiris',
			link: 'Halaman akar Wiktionary mencantumkan تَجْرِيبِيّ di bawah تَجْرِيب dengan arti “empiris, eksperimental”. Sumber lain tidak memuatnya.',
			register: 'msa',
			sources: [w],
			confidence: 'medium',
			note: 'Arti masa kini; hanya satu sumber (Wiktionary).'
		},
		{
			id: 'jrb-mujrib',
			lemma: 'مُجْرِب',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'orang yang untanya terkena kudis',
			link: 'Lane mencatat مُجْرِبٌ sebagai orang yang untanya terkena جَرَب, dan mengutip peribahasa أَكْذَبُ مِنْ مُجْرِبٍ (lebih pendusta daripada pemilik unta berkudis; salinan Lane tertulis أَكْدَبُ).',
			senseIndex: 0,
			sources: [L(622)],
			confidence: 'medium'
		}
	]
};
