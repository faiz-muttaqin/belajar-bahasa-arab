import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('khyr', 'خير');
const L = (entry: number) => lane('ux0', entry);

/** خ ي ر: kebaikan dan pilihan; Ibnu Fāris mengembalikannya ke kecenderungan dan kasih sayang. */
export const khyr: RootFamily = {
	root: 'خير',
	slug: 'khyr',
	core: {
		short:
			'Kebaikan dan pilihan: apa yang dicenderungi orang; dari kecenderungan itu juga kata untuk memilih.',
		id: 'Ibnu Fāris menulis bahwa asal خ ي ر adalah العطف والميل (condong dan cenderung kepada sesuatu), lalu kata-kata lain dibawa kepadanya. الخير adalah lawan الشر, karena setiap orang cenderung kepadanya dan berpihak kepada pemiliknya. Dari kecenderungan itu ia menaruh الخيرة dan الخيار (pilihan), الخير dalam arti kemurahan hati, dan الاستخارة, yaitu meminta yang terbaik dari dua perkara. Lane, mengutip ar-Rāghib, mencatat خَيْر sebagai sesuatu yang diinginkan semua orang; lawannya شَرّ (menurut Ṣiḥāḥ, Asās, dan Miṣbāḥ). Ia juga mencatat اِخْتَارَ sebagai memilih atau mengutamakan. Wiktionary menulis dua keterangan untuk akar ini: membentuk kata yang terkait kebaikan, dan kata yang terkait pilihan atau seleksi. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْعَطْفُ وَالْمَيْلُ',
		quotes: [
			maqayis(2, 232, 'خير', 'الخاء والياء والراء أصله العطف والميل، ثم يحمل عليه.'),
			laneQuote('ux0', 2151, 'a thing that all desire'),
			wiktQuote('khyr', 'خير', 'forms words related to goodness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'khyr-khara',
			lemma: 'خَارَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memilih; mengutamakan; menjadi baik atau kaya; mengungguli',
			link: 'Lane mencatat arti pertama, menurut Qāmūs dan Tāj al-‘Arūs: menjadi pemilik kebaikan; dalam kurung siku, sebagai tambahannya sendiri, ia menambahkan menjadi baik dan berbuat baik. Lane juga mencatat خَارَهُ عَلَى صَاحِبِهِ, mengutamakannya atas temannya. Wiktionary memisahkan dua entri: memilih atau mengutamakan, dan menjadi kaya atau mengungguli seseorang.',
			sources: [L(2143), verb('خار-3'), verb('خار-4'), w],
			confidence: 'high'
		},
		{
			id: 'khyr-khayyara',
			lemma: 'خَيَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi pilihan; mempersilakan memilih',
			link: 'Lane mencatat arti: ia memberinya pilihan di antara dua hal. Dalam entri kata kerja dasar, Lane juga mencatat خَيَّرَهُ bersama خَارَهُ عَلَى صَاحِبِهِ untuk arti mengutamakannya atas temannya, dengan maṣdar تَخْيِير.',
			sources: [L(2144), L(2143), verb('خير-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khyr-khayara',
			lemma: 'خَايَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bersaing dalam kebaikan; berlomba melebihi orang lain dalam kebaikan',
			link: 'Lane mencatat: ia bersaing dengannya dalam kebaikan atau keunggulan pada suatu hal, lalu mengunggulinya. Ibnu Fāris juga menyebut خَايَرْتُ فُلَانًا فَخِرْتُهُ.',
			sources: [L(2145), maqayisRef(2, 232, 'خير'), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-takhayyara',
			lemma: 'تَخَيَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'memilih; (tanpa objek) diberi pilihan',
			link: 'Lane mencatat dua pemakaian: tanpa objek, ia diberi pilihan (فَتَخَيَّرَ setelah خَيَّرَهُ); dengan objek, ia memilih, sebagai padanan اِخْتَارَهُ.',
			sources: [L(2147), L(2144), L(2149), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-ikhtara',
			lemma: 'اِخْتَارَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'memilih; menyeleksi; mengutamakan',
			link: 'Lane mencatat arti: ia memilih, menyeleksi, atau mengutamakannya. Ibnu Fāris memberi contoh اِخْتَرْ بَنِي فُلَانٍ رَجُلًا, “pilihlah dari Bani fulan seorang laki-laki”, dan menyebut maṣdarnya خِيرَة.',
			sources: [
				L(2149),
				verb('اختار-VIII-1', true),
				maqayisRef(2, 232, 'خير'),
				maqayisRef(2, 233, 'خير'),
				w
			],
			confidence: 'high'
		},
		{
			id: 'khyr-ikhtiyar',
			lemma: 'اِخْتِيَار',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pemilihan; pilihan',
			link: 'Maṣdar اِخْتَارَ menurut data kata kerja Wiktionary. Lane mencatat خِيَار sebagai kata benda dari الاِخْتِيَار, yaitu pilihan atau opsi, dan mengutip Miṣbāḥ bahwa خِيَرَة sinonim dengan خِيَار dan اِخْتِيَار.',
			sources: [verb('اختار-VIII-1', true), L(2156), L(2163), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-istakhara',
			lemma: 'اِسْتَخَارَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta pilihan yang terbaik; memohon kebaikan',
			link: 'Menurut Ibnu Fāris, الاستخارة adalah meminta yang terbaik dari dua perkara bagimu. Lane mencatat arti: ia meminta خِيرَة, dan dari Asās: اِسْتَخَرْتُ اللّٰهَ فِيهِ فَخَارَ لِي, “aku meminta kepada Allah yang lebih baik dari dua hal, lalu Dia memilihkannya untukku”. Wiktionary mencatat “mencari yang terbaik; meminta petunjuk”.',
			awaitsUstadz: true,
			note: 'Dijelaskan secara bahasa saja; makna istilah ibadahnya menunggu tinjauan ustadz.',
			sources: [L(2150), verb('استخار-X-1', true), maqayisRef(2, 232, 'خير'), w],
			confidence: 'high'
		},
		{
			id: 'khyr-istikharah',
			lemma: 'اِسْتِخَارَة',
			kind: 'masdar',
			verbForm: 10,
			glossId: 'permintaan agar dipilihkan yang terbaik',
			link: 'Ibnu Fāris menulis: الاستخارة, yaitu engkau meminta yang terbaik dari dua perkara bagimu. Data kata kerja Wiktionary mencatatnya sebagai maṣdar اِسْتَخَارَ.',
			kindEvidence: verb('استخار-X-1', true),
			awaitsUstadz: true,
			note: 'Dijelaskan secara bahasa saja; makna istilah ibadahnya menunggu tinjauan ustadz.',
			sources: [verb('استخار-X-1', true), maqayisRef(2, 232, 'خير')],
			confidence: 'medium'
		},
		{
			id: 'khyr-khayr',
			lemma: 'خَيْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kebaikan; hal yang baik; kekayaan; (dalam perbandingan) lebih baik',
			link: 'Kata yang paling dikenal dari akar ini. Ibnu Fāris menulis الخير: خلاف الشر, karena setiap orang cenderung kepadanya. Lane mencatat arti kebaikan yang diinginkan semua orang, lawan شَرّ, dan, dalam kurung siku sebagai keterangannya sendiri, menambahkan bahwa semula ia berupa maṣdar. Lane juga mencatat arti kekayaan, dan pemakaian untuk perbandingan seperti هٰذَا خَيْرٌ مِنْ هٰذَا, “ini lebih baik daripada ini”.',
			kindEvidence: L(2143),
			sources: [L(2151), L(2143), maqayisRef(2, 232, 'خير'), verb('خار-3'), w],
			confidence: 'high'
		},
		{
			id: 'khyr-khayrah',
			lemma: 'خَيْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: '(perempuan) yang baik; sesuatu yang baik',
			link: 'Lane mencatatnya sebagai bentuk perempuan خَيْر yang dipakai sebagai sifat, dengan jamak خَيْرَات; dalam kurung siku, sebagai keterangannya sendiri, ia menambahkan pemakaian sebagai benda: hal baik atau perbuatan baik. Ibnu Fāris menulis رجل خير وامرأة خيرة: فاضلة (yang utama), lalu امرأة خيرة في جمالها وميسمها, perempuan yang baik dalam kecantikan dan rupanya; salinannya tidak berharakat, sehingga sebagian bisa dibaca خَيِّر dan خَيِّرَة.',
			sources: [L(2154), maqayisRef(2, 232, 'خير'), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-khayyir',
			lemma: 'خَيِّر',
			kind: 'belum-ditentukan',
			glossId: 'yang baik; pemilik kebaikan',
			link: 'Lane merujuknya ke entri خَيْر: رَجُلٌ خَيِّرٌ, laki-laki pemilik kebaikan; menurut al-Laith dan Qāmūs, خَيِّر berarti unggul dalam kesalehan. Wiktionary mencantumkannya di antara kata benda akar ini.',
			sources: [L(2165), L(2151), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-akhyar',
			lemma: 'أَخْيَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih baik; terbaik',
			link: 'Lane mencatat هُوَ أَخْيَرُ مِنْكَ, “dia lebih baik daripadamu”. Menurut Miṣbāḥ yang dikutip Lane, bentuk dengan hamzah ini adalah dialek Bani ‘Āmir, sedangkan orang Arab lain membuang hamzah dan memakai خَيْر.',
			kindEvidence: L(2151),
			sources: [L(2167), L(2151), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-khiyar',
			lemma: 'خِيَار',
			kind: 'belum-ditentukan',
			pattern: 'فِعَال',
			glossId: 'pilihan; hak memilih; yang terbaik dari sesuatu (dalam kurung siku Lane)',
			link: 'Lane mencatatnya sebagai kata benda dari الاِخْتِيَار, yaitu pilihan atau opsi, dan juga sebagai jamak خَيْر dalam pemakaian sifat. Ibnu Fāris menulis الخيرة: الخيار. Lane juga mencatat istilah jual beli yang memakainya, misalnya خِيَارُ الشَّرْطِ, yaitu hak memilih untuk mengembalikan barang yang dibeli bila salah satu pihak mensyaratkannya. Lane juga mencatat خِيَار sebagai yang terbaik dari sesuatu (dalam entri مُخْتَار, dalam kurung siku sebagai keterangannya sendiri), dan خِيَارُ المَالِ, yang unggul dari unta atau sejenisnya (menurut Miṣbāḥ dan Qāmūs), di entri خَيْر.',
			note: 'Lane (dari Ṣiḥāḥ, Mughrib, Qāmūs) menyebutnya kata benda dari الاِخْتِيَار; data kata kerja Wiktionary mendaftarkannya sebagai maṣdar bentuk VIII. Jenis belum ditentukan. Lane juga mencatat خِيَار, sejenis mentimun, sebagai kata yang diarabkan (menurut Mughrib; menurut Ṣiḥāḥ bukan kata Arab), dan menambahkan dalam kurung siku bahwa asalnya Persia; kata itu tidak termasuk keluarga akar ini.',
			sources: [
				L(2163),
				L(2171),
				L(2151),
				maqayisRef(2, 232, 'خير'),
				verb('اختار-VIII-1', true),
				w
			],
			confidence: 'high'
		},
		{
			id: 'khyr-khirah',
			lemma: 'خِيرَة',
			kind: 'belum-ditentukan',
			glossId:
				'pilihan; keadaan yang menjadi hasil memohon kepada Allah agar dipilihkan yang lebih baik dalam suatu urusan',
			link: 'Lane mencatat dua pemakaian: kata benda dari خَارَ اللّٰهُ لَكَ, yaitu keadaan yang menjadi hasil bagi orang yang memohon agar Allah memilihkan yang lebih baik dalam suatu urusan; dan, menurut al-Laith, pilihan atau opsi. Ibnu Fāris menyebut خِيرَة sebagai maṣdar اِخْتَارَ.',
			awaitsUstadz: true,
			note: 'Dijelaskan secara bahasa saja; makna istilah ibadahnya menunggu tinjauan ustadz.',
			sources: [L(2155), L(2163), maqayisRef(2, 233, 'خير'), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-khiyarah',
			lemma: 'خِيَرَة',
			kind: 'belum-ditentukan',
			glossId: 'yang dipilih; sesuatu atau seseorang yang dipilih',
			link: 'Lane mencatatnya sebagai kata benda dari اِخْتَارَ: sesuatu atau seseorang yang dipilih. Contoh Lane: هٰذِهِ خِيَرَتِي, “inilah yang kupilih”. Lane menyebut خِيَرَة lebih dikenal daripada خِيرَة.',
			sources: [L(2156), L(2149), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-ikhtiyariyy',
			lemma: 'اِخْتِيَارِيّ',
			kind: 'isim-mansub',
			glossId: 'berkaitan dengan pilihan atau kehendak',
			link: 'Bentuk bernisbah dari اِخْتِيَار. Arti itu ada dalam kurung siku Lane, jadi tambahan Lane sendiri: berkaitan dengan kehendak atau pilihan; Lane mencatat صِفَة اِخْتِيَارِيَّة (arti “sifat yang bergantung pada kehendak” adalah keterangan Lane dalam kurung siku) sebagai lawan خِلْقِيَّة, menurut Miṣbāḥ.',
			kindEvidence: L(2168),
			sources: [L(2168), w],
			confidence: 'medium'
		},
		{
			id: 'khyr-mukhtar',
			lemma: 'مُخْتَار',
			kind: 'isim-maful',
			verbForm: 8,
			glossId: 'yang dipilih; terpilih; juga: yang memilih',
			link: 'Bentuknya sama untuk pelaku dan yang dikenai. Lane mencatatnya sebagai isim fā‘il اِخْتَارَ, yang memilih, dan sebagai isim maf‘ūl, yang dipilih, diseleksi, atau diutamakan.',
			kindEvidence: L(2171),
			sources: [L(2171), verb('اختار-VIII-1', true)],
			confidence: 'high'
		}
	]
};
