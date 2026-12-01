import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ksr', 'كسر');
const L = (entry: number) => lane('uk0', entry);

/** ك س ر: memecahkan dan meremukkan sesuatu; dari situ patah, pecahan, dan kekalahan. */
export const ksr: RootFamily = {
	root: 'كسر',
	slug: 'ksr',
	core: {
		short: 'Memecahkan atau mematahkan sesuatu; dari situ patah, pecahan, dan kekalahan.',
		id: 'Ibnu Fāris menyebut akar ك س ر sebagai satu asal yang sahih yang menunjukkan هشم الشيء وهضمه, yaitu memecahkan dan meremukkan sesuatu. Contohnya كَسَرْتُ الشَّيْءَ أَكْسِرُهُ كَسْرًا, dan الكِسْرَة yang ia sebut sebagai potongan dari yang pecah. Wiktionary menggolongkannya sebagai “terkait memecah”. Dari “memecahkan” ini bercabang yang patah, kepingan, dan tempat patahnya sesuatu. Lane mencatat bahwa arti kiasan seperti kekalahan, pecahan dalam hitungan, dan lipatan adalah pemakaian kiasan atas arti ini. Ibnu Fāris menyebut bahwa كِسْرَى adalah nama asing yang diarabkan dan tidak termasuk akar ini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'هَشْمُ الشَّيْءِ وَهَضْمُهُ',
		quotes: [
			maqayis(5, 180, 'كسر', 'الكاف والسين والراء أصل صحيح يدل على هشم الشيء وهضمه.'),
			maqayis(5, 180, 'كسر', 'والكسرة: القطعة من المكسور.'),
			laneQuote('uk0', 541, 'A piece of a broken thing'),
			wiktQuote('ksr', 'كسر', 'Related to breaking')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ksr-kasara',
			lemma: 'كَسَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memecahkan; mematahkan; mengalahkan',
			link: 'Arti dasarnya memecahkan dan mematahkan, sesuai makna inti. Lane juga mencatat arti kiasan “mengalahkan”, dan Wiktionary mencatat arti istilah “mengucapkan huruf dengan kasrah”.',
			sources: [L(532), verb('كسر-1'), maqayisRef(5, 180, 'كسر'), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kassara',
			lemma: 'كَسَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memecah menjadi banyak keping; memecah-mecah',
			link: 'Menurut Lane, tasydid pada bentuk II (فَعَّلَ) menunjukkan banyaknya perbuatan atau banyaknya objek: memecahkan berkali-kali atau menjadi banyak keping. Wiktionary mencatat pula arti istilah “mengubah menjadi jamak taksir”.',
			sources: [L(533), verb('كسر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ksr-takassara',
			lemma: 'تَكَسَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'pecah berkeping-keping; hancur',
			link: 'Menurut Lane, bentuk V (تَفَعَّلَ) adalah bentuk akibat dari كَسَّرَ: sesuatu yang pecah menjadi banyak keping atau berkali-kali.',
			sources: [L(535), verb('تكسر-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ksr-inkasara',
			lemma: 'اِنْكَسَرَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'patah; pecah; terkalahkan',
			link: 'Menurut Lane, bentuk VII (اِنْفَعَلَ) adalah bentuk akibat dari كَسَرَ: sesuatu yang patah atau pecah. Lane dan Wiktionary mencatat pula arti kiasan “terkalahkan”.',
			sources: [L(536), verb('انكسر-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kasr',
			lemma: 'كَسْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'perbuatan memecahkan atau mematahkan',
			link: 'Maṣdar dari كَسَرَ. Lane mencatat كَسْرٌ sebagai maṣdar كَسَرَهُ, dan Ibnu Fāris menyebutkan كَسَرْتُ الشَّيْءَ أَكْسِرُهُ كَسْرًا.',
			kindEvidence: L(532),
			sources: [L(532), verb('كسر-1'), maqayisRef(5, 180, 'كسر'), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kasr-fraction',
			lemma: 'كَسْر',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'pecahan dalam hitungan; bagian yang tidak utuh',
			link: 'Lane mencatat arti ini sebagai pemakaian kiasan: pecahan atau bagian yang patah dari satu bilangan utuh, seperti setengah atau sepersepuluh. Sumber yang dikutip tidak menetapkan jenis katanya untuk arti ini.',
			sources: [L(538), w],
			confidence: 'medium'
		},
		{
			id: 'ksr-taksir',
			lemma: 'تَكْسِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemecahan berkeping-keping',
			link: 'Maṣdar dari كَسَّرَ. Dalam tata bahasa, جَمْعُ التَّكْسِير adalah jamak yang susunan bentuk tunggalnya berubah (Lane mencatatnya sebagai istilah kiasan).',
			sources: [L(533), L(550), verb('كسر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ksr-inkisar',
			lemma: 'اِنْكِسَار',
			kind: 'masdar',
			pattern: 'اِنْفِعَال',
			verbForm: 7,
			glossId: 'patahnya sesuatu; kehancuran',
			link: 'Maṣdar dari اِنْكَسَرَ. Lane mencatat pemakaian كَسَرْتُهُ اِنْكِسَارًا dan اِنْكَسَرَ كَسْرًا, yaitu dua maṣdar yang saling menggantikan karena artinya sama.',
			sources: [L(532), L(536), verb('انكسر-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kisrah',
			lemma: 'كِسْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'potongan atau pecahan dari sesuatu yang pecah',
			link: 'Ibnu Fāris menyebutnya sebagai القطعة من المكسور, potongan dari yang pecah. Lane mencatat contoh كِسْرَةٌ مِنْ الخُبْزِ, sepotong roti yang dipatahkan. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(541), maqayisRef(5, 180, 'كسر'), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kasrah',
			lemma: 'كَسْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'kekalahan; kasrah (nama harakat dalam tata bahasa)',
			link: 'Lane mencatat arti “kekalahan” sebagai pemakaian kiasan dari “dipatahkan”. Dalam tata bahasa, كَسْرَة adalah nama tanda bunyi vokal kasrah. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(540), L(538), w],
			confidence: 'medium'
		},
		{
			id: 'ksr-kusarah',
			lemma: 'كُسَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'serpihan atau pecahan kecil yang lepas dari sesuatu',
			link: 'Lane mencatat arti “apa yang pecah dari sesuatu dan jatuh”, misalnya serpihan kaca atau kayu bakar. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(545), w],
			confidence: 'medium'
		},
		{
			id: 'ksr-kasir',
			lemma: 'كَسِير',
			kind: 'isim-maful',
			pattern: 'فَعِيل',
			glossId: 'yang patah; yang pecah',
			link: 'Menurut Lane, كَسِير berarti sama dengan مَكْسُور, dan Lane (mengutip Mughrib dan Miṣbāḥ) menyebut bahwa كَسِير pada kata شَاة كَسِير adalah pola فَعِيل yang bermakna مَفْعُول: domba yang kakinya patah.',
			kindEvidence: L(547),
			sources: [L(547), w],
			confidence: 'high'
		},
		{
			id: 'ksr-kasir-fail',
			lemma: 'كَاسِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memecahkan; elang yang melipat sayapnya',
			link: 'Pelaku كَسَرَ. Lane mencatat arti kiasan “elang yang melipat sayapnya sebelum hinggap”, dan Ibnu Fāris mencontohkan عُقَاب كَاسِر dalam kaitan burung yang melipat kedua sayapnya.',
			sources: [L(548), verb('كسر-1'), maqayisRef(5, 180, 'كسر'), w],
			confidence: 'high'
		},
		{
			id: 'ksr-maksur',
			lemma: 'مَكْسُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipecahkan; yang patah',
			link: 'Yang dikenai perbuatan كَسَرَ. Lane menyamakannya dengan كَسِير, dan mencatat arti kiasan “cambuk yang lemah”.',
			sources: [L(552), L(547), verb('كسر-1'), w],
			confidence: 'high'
		},
		{
			id: 'ksr-maksir',
			lemma: 'مَكْسِر',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat patahnya sesuatu',
			link: 'Lane mencatatnya sebagai “tempat patahnya sesuatu”. Ibnu Fāris mencontohkan عُود صُلْب المَكْسِر, kayu yang kuat pada tempat patahnya, yang kebaikannya diketahui dengan mematahkannya. Lane menambahkan arti kiasan: keadaan batin seseorang yang diuji.',
			kindEvidence: L(551),
			sources: [L(551), maqayisRef(5, 180, 'كسر'), w],
			confidence: 'medium'
		},
		{
			id: 'ksr-mukassar',
			lemma: 'مُكَسَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dipecah-pecah; yang dihancurkan',
			link: 'Isim maf‘ūl dari كَسَّرَ (bentuk II): Lane mencatat مُكَسَّر sebagai partisip pasif bentuk II. Lane juga mencatat arti kiasan, lembah yang lekuk-lekuknya (كُسُور) dialiri air.',
			kindEvidence: L(553),
			sources: [L(553), verb('كسر-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'ksr-munkasir',
			lemma: 'مُنْكَسِر',
			kind: 'isim-fail',
			pattern: 'مُنْفَعِل',
			verbForm: 7,
			glossId: 'yang patah; yang hancur; (kiasan) lesu',
			link: 'Pelaku اِنْكَسَرَ. Lane mencatat arti kiasan “terlihat lesu”, misalnya رَأَيْتُهُ مُنْكَسِرًا.',
			sources: [L(555), verb('انكسر-VII-1', true), w],
			confidence: 'medium'
		}
	]
};
