import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('whd', 'وحد');
const L = (entry: number) => lane('uw0', entry);
/** Entri Maqāyīs dimulai di hlm. 90; kalimat والواحد: المنفرد ada di hlm. 91. */
const M90 = maqayisRef(6, 90, 'وحد');
const M91 = maqayisRef(6, 91, 'وحد');

/**
 * و ح د: sendirian, tunggal, satu. Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak
 * dibaca dari lema. Kata keagamaan (الوَاحِد، الأَحَد، التَّوْحِيد) dijelaskan secara bahasa saja.
 */
export const whd: RootFamily = {
	root: 'وحد',
	slug: 'whd',
	core: {
		short:
			'Sendirian, terpisah, tunggal (Ibnu Fāris: الانفراد); akar ini memuat kata untuk satu, seorang diri, yang tiada tandingannya, dan bersatu.',
		id: 'Ibnu Fāris menyebut akar و ح د satu asal (أصل واحد) yang menunjukkan الانفراد, yaitu menyendiri atau berdiri sendiri. Contoh pertamanya adalah الوحدة, lalu واحد قبيلته, orang yang tidak ada yang semisalnya di antara kaumnya, dan الواحد yang ia artikan المنفرد (yang sendirian). Wiktionary menggolongkan akar ini sebagai “terkait bilangan satu”. Lane memuat arti sendirian dan terpisah dari yang lain, bilangan satu, dan orang yang tiada tandingannya. Di bawah akar ini sumber-sumber itu memuat kata bilangan “satu”, sifat sendirian, keadaan sendiri, dan kata kerja yang menjadikan sesuatu satu atau bersatu. Kata keagamaan seperti الوَاحِد dan التَّوْحِيد dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الِانْفِرَادُ',
		quotes: [
			maqayis(6, 90, 'وحد', 'الواو والحاء والدال: أصل واحد يدل على الانفراد.'),
			maqayis(6, 91, 'وحد', 'والواحد: المنفرد.'),
			laneQuote(
				'uw0',
				240,
				'The state of being alone, or apart from others; solitariness; solitude.'
			),
			wiktQuote('whd', 'وحد', 'Related to number one.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'whd-wahada',
			lemma: 'وَحَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menyendiri; sendirian; terpisah dari yang lain',
			link: 'Kata kerja dasar yang sejalan dengan الانفراد di Maqāyīs. Lane mencatat وَحَدَ sebagai menjadi sendirian, terpisah dari yang lain, atau sendirian tanpa seorang pun yang menemaninya dengan berbincang; Lane juga mencatat ragam وَحِدَ dan وَحُدَ dengan atribusi sumbernya. Wiktionary menulis arti “menjadi tunggal, sendirian, unik”.',
			sources: [L(230), verb('وحد-1'), M90, w],
			confidence: 'high'
		},
		{
			id: 'whd-wahid',
			lemma: 'وَاحِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'satu (bilangan pertama); tunggal; seorang diri',
			link: 'Ibnu Fāris mengartikan الواحد sebagai المنفرد, yang sendirian, dan menyebut واحد قبيلته untuk orang yang tidak ada yang semisalnya di kaumnya. Lane mencatat وَاحِد sebagai “satu”, bilangan pertama, dan juga orang atau benda yang sendirian; arti aslinya, kata Lane mengutip ar-Rāghib, adalah sesuatu yang tidak terbagi-bagi. Halaman Wiktionary mendaftarkan وَاحِد dengan glos “satu”, dan memberi glos yang sama untuk partisip aktif bentuk I tanpa menulis bentuk Arabnya.',
			awaitsUstadz: true,
			sources: [L(245), M90, M91, w],
			confidence: 'high',
			note: 'Lane juga mencatat الوَاحِد sebagai nama sifat bagi Allah; penjelasan keagamaannya menunggu ustadz. Dalam pemakaian lazim, kata ini adalah kata bilangan “satu”.'
		},
		{
			id: 'whd-ahad',
			lemma: 'أَحَد',
			kind: 'belum-ditentukan',
			glossId: 'seorang; satu',
			link: 'Lane menyebut أَحَد di artikel akar ini sebagai padanan وَحِيد (orang yang sendirian), dan mencatat (dari K) bahwa وَاحِد sepadan dengan أَحَد; menurut Msb yang dikutip Lane, keduanya dapat saling menggantikan sebagai sifat bagi Allah dan dalam beberapa kata bilangan, sedangkan dalam kebanyakan pemakaian lain berbeda. Lane juga mencatat pendapat sebagian ahli bahasa bahwa أَحَد asalnya وَحَد, sedangkan Az menolak mengatakan رَجُلٌ أَحَدٌ karena أَحَد adalah sifat bagi Allah saja.',
			awaitsUstadz: true,
			sources: [L(244), L(245)],
			confidence: 'medium',
			note: 'Lane membahas أَحَد di artikel akar أ ح د tersendiri; di sini hanya dicatat hubungan yang disebut Lane pada artikel وحد. Penjelasan keagamaannya menunggu ustadz.'
		},
		{
			id: 'whd-wahid-adj',
			lemma: 'وَحِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'sendirian; seorang diri; kesepian',
			link: 'Lane mencatat وَحِيد sebagai orang yang sendirian, terpisah dari yang lain, dan menjelaskan رَجُلٌ وَحِيدٌ sebagai orang yang tidak punya seorang pun untuk menemaninya berbincang. Wiktionary menulis arti “sendirian”.',
			sources: [L(244), w],
			confidence: 'high',
			note: 'Pola فَعِيل ambigu; sumber tidak menetapkan jenisnya.'
		},
		{
			id: 'whd-awhad',
			lemma: 'أَوْحَد',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'yang tiada tandingannya; tunggal',
			link: 'Lane mencatat فُلَانٌ أَوْحَدُ أَهْلِ زَمَانِهِ, orang itu yang tiada bandingannya di antara orang-orang zamannya, dan لَسْتُ فِي هٰذَا الأَمْرِ بِأَوْحَدَ, aku tidak sendirian dalam urusan ini. Wiktionary menulis arti “unik, tunggal”, dan data kata kerja Wiktionary mencatatnya sebagai partisip aktif وَحَدَ.',
			sources: [L(245), verb('وحد-1'), w],
			confidence: 'medium',
			note: 'Pola أَفْعَل ambigu (tafḍīl atau ṣifah); sumber tidak menetapkan jenisnya.'
		},
		{
			id: 'whd-wahdah',
			lemma: 'وَحْدَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'kesendirian; hal sendirian; kesatuan',
			link: 'Ibnu Fāris menyebut الوحدة sebagai contoh pertama asal الانفراد. Lane mencatat وَحْدَة sebagai keadaan sendirian dan terpisah dari yang lain, serta menyebutnya salah satu maṣdar وَحَدَ. Wiktionary menulis arti “kesatuan”.',
			kindEvidence: L(230),
			sources: [L(240), L(230), M90, w],
			confidence: 'high'
		},
		{
			id: 'whd-wahd',
			lemma: 'وَحْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kesendirian; (dalam وَحْدَهُ) seorang diri',
			link: 'Lane menyebut وَحْد salah satu maṣdar وَحَدَ, dan menjelaskan رَأَيْتُهُ وَحْدَهُ sebagai “aku melihatnya sendirian”. Ibnu Fāris dan Lane sama-sama mencatat bahwa وحده hanya menjadi mudhāf ilaih (kata kedua dalam iḍāfah) dalam ungkapan tertentu seperti نَسِيجُ وَحْدِهِ, yang menurut Lane berarti orang yang tiada bandingannya, dan menurut Ibnu Fāris maksudnya tidak ada yang lain yang ditenun bersamanya karena sangat berharga (لا ينسج غيره لنفاسته), sebuah perumpamaan.',
			kindEvidence: L(230),
			sources: [L(237), L(230), M90, M91, verb('وحد-1'), w],
			confidence: 'high'
		},
		{
			id: 'whd-hidah',
			lemma: 'حِدَة',
			kind: 'masdar',
			glossId: 'kesendirian; (dalam عَلَى حِدَتِهِ) tersendiri, terpisah',
			link: 'Lane menyebut حِدَة salah satu maṣdar وَحَدَ dan mencatat ungkapan هٰذَا عَلَى حِدَتِهِ, “ini berdiri sendiri”, serta فَعَلَهُ مِنْ ذَاتِ حِدَتِهِ, “ia melakukannya atas kehendaknya sendiri”. Menurut atribusi S dan L di Lane, ة pada حِدَة adalah pengganti و yang terpotong dari awal kata.',
			kindEvidence: L(230),
			sources: [L(236), L(237), L(230), verb('وحد-1'), w],
			confidence: 'high'
		},
		{
			id: 'whd-wahdaniyyah',
			lemma: 'وَحْدَانِيَّة',
			kind: 'belum-ditentukan',
			glossId: 'keesaan; sifat tunggal',
			link: 'Lane mencatat وَحْدَانِيَّة sebagai keesaan Allah, sepadan dengan أَحْدِيَّة (menurut Msb). Wiktionary menulis arti “hal menjadi unik”. Wiktionary mendaftarkannya bersama وَحْدَانِيّ di bawah وَحْدَة; Lane menyebut وَحْدَانِيّ kata bernisbah dari الوَحْدَة.',
			awaitsUstadz: true,
			sources: [L(241), L(242), w],
			confidence: 'medium',
			note: 'Penjelasan keagamaannya menunggu ustadz; jenis belum ditentukan.'
		},
		{
			id: 'whd-wahdani',
			lemma: 'وَحْدَانِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعْلَانِيّ',
			glossId:
				'tunggal; terasing; (menurut Lane) orang yang menyendiri dalam pendapat keagamaannya',
			link: 'Lane menyebutnya kata bernisbah dari الوَحْدَة, dengan ا dan ن tambahan untuk menguatkan makna, dan mengartikannya sebagai orang yang menyendiri dalam pendapat keagamaannya, terpisah dari kebanyakan orang beriman. Wiktionary menulis arti “tunggal, terasing”.',
			awaitsUstadz: true,
			kindEvidence: L(242),
			sources: [L(242), w],
			confidence: 'medium',
			note: 'Arti menurut Lane menyangkut pendapat keagamaan; penjelasannya menunggu ustadz.'
		},
		{
			id: 'whd-wahhada',
			lemma: 'وَحَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjadikan satu; menyatukan; menyebut sesuatu satu',
			link: 'Lane mencatat وَحَّدَهُ sebagai menjadikannya satu atau menyebutnya satu, seperti ثَنَّاهُ dan ثَلَّثَهُ untuk bilangan lain. Lane juga mencatat arti menyatakan Allah itu satu. Wiktionary menulis arti “menyatukan, menjadikan satu, menyeragamkan”.',
			awaitsUstadz: true,
			sources: [L(231), verb('وحد-II-1', true), w],
			confidence: 'high',
			note: 'Arti yang menyangkut Allah dijelaskan hanya secara bahasa; penjelasan keagamaannya menunggu ustadz.'
		},
		{
			id: 'whd-tawhid',
			lemma: 'تَوْحِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId:
				'penyatuan; hal menjadikan satu; (tentang Allah, secara bahasa) pernyataan bahwa Allah itu satu',
			link: 'Maṣdar وَحَّدَ: Lane menulis وَحَّدَهُ dengan maṣdar تَوْحِيد, dan data kata kerja Wiktionary mencatat hal yang sama. Lane juga mencatat التَّوْحِيد sebagai keyakinan kepada Allah semata dalam keesaan-Nya.',
			awaitsUstadz: true,
			sources: [L(231), verb('وحد-II-1', true)],
			confidence: 'high',
			note: 'Penjelasan keagamaannya menunggu ustadz.'
		},
		{
			id: 'whd-tawahhada',
			lemma: 'تَوَحَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menyendiri; sendirian; bersendirian dalam suatu urusan',
			link: 'Lane mencatat تَوَحَّدَ sebagai sepadan dengan وَحَدَ, tetap sendirian dan terpisah dari yang lain. Lane juga mencatat تَوَحَّدَ بِالأَمْرِ, sendirian dalam suatu urusan tanpa ada yang ikut serta, dan تَوَحَّدَ بِرَأْيِهِ, sendirian dalam pendapatnya. Data kata kerja Wiktionary menambahkan arti “menjadi satu, bersatu”.',
			sources: [L(230), L(233), verb('توحد-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'whd-mutawahhid',
			lemma: 'مُتَوَحِّد',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'penyendiri; orang yang menyendiri',
			link: 'Lane mencatat رَجُلٌ مُتَوَحِّدٌ sebagai orang yang tetap sendirian, terpisah, tidak bergaul dan tidak duduk bersama orang lain. Halaman Wiktionary memberi glos “terasing, sendirian, unik” untuk partisip aktif bentuk V tanpa menulis bentuk Arabnya.',
			sources: [L(244), verb('توحد-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'whd-ittahada',
			lemma: 'اِتَّحَدَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi satu; bersatu',
			link: 'Lane, dalam tambahannya sendiri (kurung siku), memberi arti menjadi satu dan اِتَّحَدَ مَعَهُ, menjadi satu dengannya dalam kepentingan dan sebagainya; dari KT dan KL ia mencatat arti beberapa benda, dua atau lebih, menjadi satu. Wiktionary menulis arti “bersatu”. Data kata kerja Wiktionary mencatat arti bersatu, bergabung, dan menjadi satu kesatuan.',
			sources: [L(234), verb('اتحد-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'whd-ittihad',
			lemma: 'اِتِّحَاد',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'persatuan; hal bersatu',
			link: 'Maṣdar اِتَّحَدَ menurut data kata kerja Wiktionary. Halaman Wiktionary memberi glos “persatuan” untuk maṣdar bentuk VIII tanpa menulis bentuk Arabnya.',
			sources: [verb('اتحد-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'whd-muttahid',
			lemma: 'مُتَّحِد',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang bersatu',
			link: 'Partisip aktif اِتَّحَدَ menurut data kata kerja Wiktionary. Halaman Wiktionary memberi glos “bersatu” untuk partisip aktif bentuk VIII tanpa menulis bentuk Arabnya.',
			sources: [verb('اتحد-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'whd-awhada',
			lemma: 'أَوْحَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'membiarkan seseorang sendirian; menjadikannya tiada bandingannya; (tentang domba betina) melahirkan seekor saja',
			link: 'Lane mencatat beberapa arti: أَوْحَدَهُ لِلأَعْدَاءِ, ia membiarkannya sendirian menghadapi musuh; أَوْحَدَهُ, menjadikannya tiada bandingannya di zamannya; dan أَوْحَدَتْ untuk domba betina yang melahirkan seekor anak saja.',
			sources: [L(232)],
			confidence: 'medium'
		}
	]
};
