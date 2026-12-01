import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wda', 'وضع');
const L = (entry: number) => lane('uw1', entry);

/**
 * و ض ع: meletakkan, menurunkan. Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak
 * dibaca dari lema.
 */
export const wda: RootFamily = {
	root: 'وضع',
	slug: 'wda',
	core: {
		short: 'Meletakkan dan menurunkan sesuatu; dari situ tempat, pokok bahasan, dan kerendahan.',
		id: 'Ibnu Fāris menyebut akar و ض ع sebagai satu asal yang menunjukkan الخفض (merendahkan, menurunkan) dan الحط (meletakkan ke bawah), misalnya meletakkan sesuatu di tanah (dalam salinan kitab, kata للشيء setelah الخفض berada dalam kurung siku, yaitu tambahan penyunting cetakan). Lane memberi arti dasar وَضَعَ sebagai meletakkan atau menaruh sesuatu di suatu tempat, lawan رَفَعَ. Wiktionary menyebutnya terkait “meletakkan”. Dari meletakkan bercabang yang diletakkan (مَوْضُوع), tempat meletakkan (مَوْضِع), dan sifat rendah (وَضِيع) menurut Ibnu Fāris dan Lane, serta merendahkan diri (تَوَاضَعَ) menurut Lane. Lane juga mencatat pemakaian lain, misalnya menetapkan sebuah kata untuk suatu makna dan mengarang (memalsukan) ucapan atau syair. Huruf pertama و tampak pada وَضَعَ dan وَضْع, tetapi gugur pada bentuk mudhari‘ (يَضَعُ), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الخَفْضُ لِلشَّيْءِ وَحَطُّهُ',
		quotes: [
			maqayis(6, 117, 'وضع', 'الواو والضاد والعين: أصل واحد يدل على الخفض'),
			laneQuote('uw1', 230, 'He put it, or laid it'),
			wiktQuote('wda', 'وضع', 'related to putting')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wda-wadaa',
			lemma: 'وَضَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'meletakkan; menaruh; menurunkan; (perempuan) melahirkan',
			link: 'Kata kerja dasar akar ini: meletakkan sesuatu di suatu tempat atau menurunkannya dari tangan, lawan رَفَعَ menurut Lane. Ibnu Fāris dan Lane juga mencatat وَضَعَتِ المَرْأَةُ untuk perempuan yang melahirkan.',
			sources: [L(230), verb('وضع-1'), maqayisRef(6, 117, 'وضع'), w],
			confidence: 'high'
		},
		{
			id: 'wda-wad',
			lemma: 'وَضْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'peletakan; keadaan atau kedudukan sesuatu',
			link: 'Kata benda dari وَضَعَ. Data Wiktionary mencatatnya sebagai maṣdar, dan Ibnu Fāris menulis ووضعته بالأرض وضعا. Lane mencatat وَضْع sebagai salah satu dari sepuluh kategori (letak atau sikap tubuh), dan arti susunan atau bentuk sesuatu. Wiktionary memberi arti situasi atau keadaan dan bentuk jamak أَوْضَاع.',
			kindEvidence: verb('وضع-1'),
			sources: [L(235), verb('وضع-1'), maqayisRef(6, 117, 'وضع'), w],
			confidence: 'high'
		},
		{
			id: 'wda-wadi',
			lemma: 'وَاضِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang meletakkan; peletak',
			link: 'Pelaku perbuatan وَضَعَ, yaitu yang meletakkan atau menetapkan sesuatu.',
			sources: [verb('وضع-1')],
			confidence: 'high'
		},
		{
			id: 'wda-mawdu',
			lemma: 'مَوْضُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diletakkan; pokok pembahasan; subjek',
			link: 'Yang dikenai perbuatan وَضَعَ: hal yang diletakkan. Lane mencatat arti “subjek” (lawan مَحْمُول dalam logika) dan “pokok bahasan sebuah buku”, dan menandainya sebagai pemakaian kiasan. Arti lain yang dicatat Lane: salah satu cara berjalan hewan tunggangan, lawan مَرْفُوع.',
			note: 'Lane menandai arti “subjek” dan “pokok bahasan” sebagai kiasan (“assumed tropical”).',
			sources: [L(239), verb('وضع-1'), maqayisRef(6, 118, 'وضع'), w],
			confidence: 'high'
		},
		{
			id: 'wda-mawdi',
			lemma: 'مَوْضِع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat; letak; kedudukan',
			link: 'Pola مَفْعِل menamai tempat perbuatan: tempat meletakkan sesuatu. Lane mencatatnya sebagai “tempat yang semestinya bagi sesuatu” dan مَوْضِعُ سِرِّي, tempat menyimpan rahasia.',
			kindEvidence: L(238),
			sources: [L(238), verb('وضع-1'), w],
			confidence: 'high'
		},
		{
			id: 'wda-wadi-lowly',
			lemma: 'وَضِيع',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'rendah; hina; tidak berkedudukan',
			link: 'Ibnu Fāris menjelaskan الوضيع sebagai orang yang rendah (الدني), sejalan dengan makna asal “menurunkan”. Lane memberi arti “rendah, hina, tidak berpangkat atau bernilai”.',
			kindEvidence: L(237),
			sources: [L(237), maqayisRef(6, 118, 'وضع'), w],
			confidence: 'medium'
		},
		{
			id: 'wda-tawadaa',
			lemma: 'تَوَاضَعَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'merendahkan diri; bersikap rendah hati',
			link: 'Bentuk VI (تَفَاعَلَ), di sini bermakna menjadikan diri rendah: Lane mencatat “ia menjadi rendah, rendah hati, tunduk” atau “ia merendahkan dirinya”. Maknanya sejalan dengan makna inti “menurunkan”. Lane mencatat pula arti saling memasang taruhan, dan tanah yang lebih rendah daripada sekitarnya.',
			sources: [L(233), verb('تواضع-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wda-tawadu',
			lemma: 'تَوَاضُع',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'kerendahan hati; sikap rendah hati',
			link: 'Maṣdar dari تَوَاضَعَ. Wiktionary mencatat arti “kerendahan hati, sikap bersahaja” untuk maṣdar bentuk VI akar ini.',
			sources: [verb('تواضع-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wda-mutawadi',
			lemma: 'مُتَوَاضِع',
			kind: 'isim-fail',
			pattern: 'مُتَفَاعِل',
			verbForm: 6,
			glossId: 'yang rendah hati; (bukit) yang rendah',
			link: 'Pelaku perbuatan تَوَاضَعَ. Lane mencatat أَكَمَةٌ مُتَوَاضِعَةٌ, bukit yang rendah, sebagai pemakaian kiasan.',
			sources: [verb('تواضع-VI-1', true), L(241)],
			confidence: 'high'
		},
		{
			id: 'wda-muwadaah',
			lemma: 'مُوَاضَعَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'kesepakatan; penetapan istilah',
			link: 'Lane mencatat مُوَاضَعَة dalam istilah leksikologi sebagai sama dengan اِصْطِلَاح, penetapan istilah. Ini sejalan dengan pemakaian وَضَعَ لَفْظًا لِشَيْءٍ: menetapkan sebuah kata untuk suatu makna.',
			note: 'Lane menandai arti ini sebagai istilah leksikologi (“when used as a conv. term in lexicology”).',
			sources: [L(240), L(230)],
			confidence: 'medium'
		},
		{
			id: 'wda-wadda',
			lemma: 'وَضَّاع',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'pemalsu; pereka (ucapan atau syair)',
			link: 'Pola فَعَّال menyatakan pelaku yang banyak atau berulang melakukan perbuatan. Wiktionary memberi arti “pemalsu”; Lane mencatat pemakaian وَضَعَ untuk memalsukan sebuah kata atau mengarang syair atas nama orang lain.',
			sources: [w, L(230)],
			confidence: 'medium'
		}
	]
};
