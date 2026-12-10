import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('brk', 'برك');
const L = (entry: number) => lane('ub0', entry);
const M = (page: number) => maqayisRef(1, page, 'برك');

/**
 * ب ر ك: menetap atau tetap di tempat (unta yang berlutut dan menempel ke tanah); berkah menurut
 * al-Khalīl dalam Maqāyīs ialah penambahan dan pertumbuhan. Akar sehat: wazan dibaca dari lema.
 */
export const brk: RootFamily = {
	root: 'برك',
	slug: 'brk',
	core: {
		short:
			'Menetap atau tetap di tempat, seperti unta yang berlutut dan menempel ke tanah. Menurut Ibnu Fāris cabang-cabangnya saling berdekatan, dan berkah menurut al-Khalīl ialah penambahan dan pertumbuhan.',
		id: 'Ibnu Fāris menyebut akar ب ر ك satu asal (أصل واحد), yaitu ثبات الشيء (tetapnya sesuatu), yang bercabang menjadi cabang-cabang yang saling berdekatan. Contoh pertamanya adalah برك البعير يبرك بروكا, unta menderum. Dalam entri itu ia mengutip al-Khalīl: البركة من الزيادة والنماء (berkah adalah penambahan dan pertumbuhan) dan التبريك: أن تدعو بالبركة (tabrīk ialah mendoakan berkah). Lane memuat بَرَكَ untuk unta yang berlutut dan menempelkan dadanya ke tanah, lalu mencatat arti turunannya (Lane menandainya sebagai arti turunan) bahwa sesuatu menjadi kokoh, tetap, atau bertahan di tempatnya. Untuk بَرَكَة Lane mencatat arti pertama: kebaikan dari Allah, pertambahan, dan kelimpahan; juga “kelanjutan kebaikan yang dianugerahkan Allah” (kata Lane mengutip Kull). Menurut Lane, Az mengaitkan بَارِكْ عَلَى مُحَمَّدٍ dengan بَرَكَ pada unta, dan Lane mengutip S (Ṣiḥāḥ) bahwa بِرْكَة (kolam) konon dinamai demikian karena air bertahan di dalamnya. Wiktionary mencatat akar ini “terkait berkah”. Kata keagamaan seperti بَرَكَة dan تَبَارَكَ dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ثَبَاتُ الشَّيْءِ',
		quotes: [
			maqayis(1, 227, 'برك', 'الباء والراء والكاف أصل واحد، وهو ثبات الشيء'),
			laneQuote('ub0', 752, 'He lay down, or kneeled and lay down, upon his breast'),
			laneQuote('ub0', 765, 'increase; accession; redundance; abundance, or plenty'),
			wiktQuote('brk', 'برك', 'related to blessing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'brk-baraka',
			lemma: 'بَرَكَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berlutut dan menempelkan dada ke tanah (unta); menetap, tetap di tempatnya',
			link: 'Kata kerja dasar dan arti pertama akar ini. Lane mencatat بَرَكَ untuk unta yang berlutut dan menempelkan dadanya ke tanah, lalu, sebagai arti turunan menurut Lane, sesuatu yang kokoh atau tetap di tempat. Ibnu Fāris membuka entrinya dengan برك البعير يبرك بروكا dan menjadikan ثبات الشيء asal kata-katanya.',
			sources: [L(752), verb('برك-1'), M(227)],
			confidence: 'high'
		},
		{
			id: 'brk-buruk',
			lemma: 'بُرُوك',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'hal berlutut dan menempelkan dada ke tanah (unta)',
			link: 'Lane mencatatnya sebagai maṣdar بَرَكَ pada unta; Wiktionary mendaftarkannya sebagai salah satu maṣdar kata kerja dasar.',
			kindEvidence: L(752),
			sources: [L(752), verb('برك-1'), M(227)],
			confidence: 'high'
		},
		{
			id: 'brk-barraka',
			lemma: 'بَرَّكَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'berlutut (unta) menurut Lane; membuat (unta) berlutut menurut data kata kerja Wiktionary; mendoakan keberkahan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti “membuat berlutut” dari data kata kerja Wiktionary mengikuti arah itu, tetapi Lane mencatat بَرَّكَ untuk unta dengan arti yang sama dengan بَرَكَ, yaitu berlutut (tidak membuat berlutut), sehingga kedua sumber tidak sejalan. Lane juga mencatat بَرَّكْتُ عَلَيْهِ sebagai mengucapkan kepadanya doa berkah (بَارَكَ ٱللّٰهَ عَلَيْكَ); arah wazan tidak diterangkan Lane untuk arti kedua itu.',
			awaitsUstadz: true,
			sources: [L(753), L(752), verb('برك-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'brk-tabrik',
			lemma: 'تَبْرِيك',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'hal mendoakan berkah',
			awaitsUstadz: true,
			link: 'Maṣdar بَرَّكَ. Lane mencatat تَبْرِيك sebagai mendoakan berkah bagi seseorang, dan Ibnu Fāris menyebut kutipan dari al-Khalīl: والتبريك: أن تدعو بالبركة.',
			sources: [L(753), M(230), verb('برك-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'brk-baraka-bless',
			lemma: 'بَارَكَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'memberkahi; mendoakan keberkahan; menyetujui; tekun pada sesuatu',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan terhadap pihak lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat بَارَكَ اللّٰهُ فِيكَ (dan لَكَ, عَلَيْكَ), yaitu Allah menaruh atau memberimu بَرَكَة. Lane juga mencatat بَارَكَ عَلَيْهِ sebagai tekun terhadap sesuatu; Ibnu Fāris mengutip Ya‘qūb: يقال: برك فلان على الأمر وبارك، جميعا: إذا واظب عليه (tekun padanya), yang searah dengan asal ثبات (tetap). Arti “menyetujui” hanya ada di data kata kerja Wiktionary.',
			awaitsUstadz: true,
			sources: [L(754), verb('بارك-III-1', true), M(229)],
			confidence: 'high'
		},
		{
			id: 'brk-mubarak',
			lemma: 'مُبَارَك',
			kind: 'isim-maful',
			pattern: 'مُفَاعَل',
			verbForm: 3,
			glossId: 'yang diberkahi; yang banyak kebaikannya',
			link: 'Yang dikenai perbuatan بَارَكَ. Lane menerangkan مُبَارَك pada asalnya مُبَارَك فِيهِ, diberkahi atau diberi بَرَكَة; Lane juga mencatat arti “banyak kebaikan” (Ksh dan Bd) dan “banyak manfaat” (Bd).',
			awaitsUstadz: true,
			kindEvidence: verb('بارك-III-1', true),
			sources: [L(781), verb('بارك-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'brk-tabaraka',
			lemma: 'تَبَارَكَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'menjadi sangat berkah dan tinggi (hanya dipakai tentang Allah)',
			link: 'Lane mencatat bahwa menurut Zj تَبَارَكَ adalah تَفَاعَلَ dari البَرَكَة; perbandingan dengan تَبَاعَدَ dari بَاعَدَ ada di kurung siku Lane, yaitu tambahan Lane. Lane mengumpulkan beberapa tafsir: suci dan jauh dari kekurangan (K); sangat tinggi dan dimuliakan (Abu-l-‘Abbās); berlimpah kebaikan (Bd); kekal, dari berlututnya burung di air (Bd), dan menurut Bd kata ini hanya dipakai tentang Allah. Ibnu Fāris menulis {تبارك الله} تمجيد وتجليل (pujian dan pengagungan), lalu menambahkan bahwa ia ditafsirkan dengan تعالى الله; teksnya tidak memisahkan siapa yang berkata. Bentuk VI (تَفَاعَلَ) sering menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti تَبَارَكَ di sumber tidak jelas mengikuti arah itu: menurut S dalam Lane, تَبَارَكَ sama dengan بَارَكَ, seperti تَقَاتَلَ terhadap قَاتَلَ, hanya saja تَبَارَكَ tidak berobjek; Lane tidak menyebut arti saling. Menurut Lth dalam Lane, ia ungkapan pengagungan dan pemuliaan.',
			awaitsUstadz: true,
			sources: [L(757), verb('تبارك-VI-1', true), M(231)],
			confidence: 'medium'
		},
		{
			id: 'brk-tabarraka',
			lemma: 'تَبَرَّكَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengharap berkah dari sesuatu; menganggapnya pertanda baik',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat تَبَرَّكَ بِهِ sebagai sama dengan تَيَمَّنَ بِهِ; dalam kurung siku Lane menambahkan bahwa arti yang sangat sering adalah mencari berkah dengan perantaraan sesuatu, dan contohnya تَبَرَّكَ بِاسْمِ اللّٰهِ. Arti itu searah dengan “berusaha mendapat”.',
			awaitsUstadz: true,
			sources: [L(756), verb('تبرك-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'brk-tabarruk',
			lemma: 'تَبَرُّك',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'hal mengharap berkah',
			link: 'Maṣdar تَبَرَّكَ menurut data kata kerja Wiktionary. Lane menyebut تَبَرُّك hanya dalam keterangan di kurung siku, bahwa kamus KL menerangkannya sebagai memiliki atau menjadi diberkahi.',
			awaitsUstadz: true,
			sources: [verb('تبرك-V-1', true), L(756)],
			confidence: 'medium'
		},
		{
			id: 'brk-abraka',
			lemma: 'أَبْرَكَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menderumkan unta, membuatnya berlutut',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), dan arti di sumber mengikuti arah itu: Lane mencatat أَبْرَكَهُ sebagai membuat unta berlutut dan menempelkan dadanya ke tanah, dan Ibnu Fāris mengutip al-Khalīl أبركت الناقة فبركت. Lane menyebut bentuk ini jarang; yang lebih lazim أَنَخْتُهُ.',
			sources: [L(755), M(228)],
			confidence: 'high'
		},
		{
			id: 'brk-barik',
			lemma: 'بَارِك',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berlutut; unta yang menderum; yang tetap di tempatnya (Lane)',
			link: 'Pelaku بَرَكَ. Lane mencatat بَارِك sebagai satuan dari بَرْك (sekumpulan unta yang berlutut), dan Ibnu Fāris mengutip al-Khalīl: الواحد بارك، والأنثى باركة. Lane juga mencatat بَارِك sebagai padanan بُرَكٌ, yang tetap di sesuatu (IAar, K).',
			sources: [L(759), L(762), verb('برك-1'), M(227)],
			confidence: 'high'
		},
		{
			id: 'brk-mabruk',
			lemma: 'مَبْرُوك',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'belum bersumber',
			link: 'Data kata kerja Wiktionary hanya mendaftarkannya sebagai partisip pasif kata kerja dasar بَرَكَ (berlutut). Sumber akar ini tidak memberi arti tersendiri untuk مَبْرُوك, sehingga arti yang lazim dipakai kini tidak dimuat di sini.',
			note: 'Sumber tidak menyebut arti مَبْرُوك; jangan membacanya sebagai “yang diberkahi” hanya dari data ini. Arti kata ini belum bersumber.',
			sources: [verb('برك-1')],
			confidence: 'low'
		},
		{
			id: 'brk-birkah',
			lemma: 'بِرْكَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'kolam atau tempat penampungan air; cara berlutut (unta)',
			link: 'Lane mencatat arti pertama بِرْكَة: cara berlutut unta di dada, kata benda yang sepola dengan رِكْبَة dan جِلْسَة; lalu حَوْض, yaitu tempat penampungan air yang digali di tanah. Ibnu Fāris mengutip al-Khalīl: البركة شبه حوض يحفر في الأرض. Hubungannya dengan inti: konon, menurut S (Ṣiḥāḥ) dalam Lane, kolam itu dinamai demikian karena air bertahan di dalamnya.',
			sources: [L(764), M(230)],
			confidence: 'high'
		},
		{
			id: 'brk-barakah',
			lemma: 'بَرَكَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'berkah; kebaikan dari Allah yang bertambah dan berlanjut',
			link: 'Lane mencatat: kebaikan atau keberuntungan dari Allah (Fr, K); pertambahan dan kelimpahan (S, Msb, K); kelanjutan kebaikan yang dianugerahkan Allah pada sesuatu (Kull); dan kekokohan atau kelanjutan yang disertai pertambahan (Ham). Ibnu Fāris mengutip al-Khalīl: البركة من الزيادة والنماء. Jadi arti “menetap” dan “bertambah” sama-sama ada di sumber.',
			awaitsUstadz: true,
			sources: [L(765), M(230), w],
			confidence: 'high'
		},
		{
			id: 'brk-mabrak',
			lemma: 'مَبْرَك',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat unta berlutut',
			link: 'Isim tempat dari بَرَكَ. Lane mencatat مَبْرَك sebagai tempat unta berlutut; Ibnu Fāris menyebut مبرك الإبل: وهو الموضع الذي تبرك فيه، والجمع مبارك. Arah “tempat” sesuai wazan مَفْعَل.',
			kindEvidence: L(780),
			sources: [L(780), M(228)],
			confidence: 'high'
		},
		{
			id: 'brk-barik-food',
			lemma: 'بَرِيك',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'diberkahi; (makanan) yang mengandung berkah',
			link: 'Lane mencatat بَرِيك bermakna مُبَارَك فِيهِ (K) dan طَعَامٌ بَرِيك sebagai makanan yang diberkahi (S). Ibnu Fāris mengutip Abū Zayd طعام بريك، أي ذو بركة. Jenisnya belum ditentukan karena pola فَعِيل ambigu dan sumber tidak menyebut jenisnya.',
			sources: [L(781), M(231)],
			confidence: 'medium'
		},
		{
			id: 'brk-ibtaraka',
			lemma: 'اِبْتَرَكَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId:
				'menjatuhkan dada ke tanah; bergegas dan bersungguh-sungguh (dalam berlari); berlutut lalu bertempur',
			link: 'Lane mencatat اِبْتَرَكَ sebagai orang yang menjatuhkan dadanya ke tanah atau ke sesuatu yang lain (S). Keterangan “seperti unta berlutut” dan “atau ke sesuatu yang lain” ada dalam kurung siku Lane, yaitu tambahan Lane sendiri. Lane lalu mencatat arti bergegas dan bersungguh-sungguh dalam berlari (S, K). Ibnu Fāris menyebut وقد ابتركوا في الحرب: إذا جثوا على الركب ثم اقتتلوا ابتراكا, dan ابترك الفرس في عدوه, أي اجتهد. Sumber tidak menerangkan arah wazan untuk arti-arti ini.',
			sources: [L(758), M(229)],
			confidence: 'medium'
		},
		{
			id: 'brk-barakaa',
			lemma: 'بَرَاكَاء',
			kind: 'belum-ditentukan',
			glossId: 'keteguhan di medan perang',
			link: 'Lane mencatat بَرَاكَاء sebagai keteguhan dalam perang (IDrd, S) dan juga usaha bersungguh-sungguh, dari البُرُوك; atau jatuh berlutut dalam pertempuran lalu bertarung (K). Ibnu Fāris menyebutnya اسم dari ابتركوا في الحرب. Arti ini searah dengan asal ثبات (tetap).',
			sources: [L(771), M(229)],
			confidence: 'high'
		}
	]
};
