import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('shra', 'شرع');
const L = (entry: number) => lane('u$0', entry);
const M = maqayisRef(3, 262, 'شرع');

/**
 * ش ر ع: jalan yang terbuka, terutama jalan menuju air; dari situ masuk, memulai, jalan, aturan, dan layar.
 * Akar sehat (tanpa و ي ء).
 */
export const shra: RootFamily = {
	root: 'شرع',
	slug: 'shra',
	core: {
		short:
			'Jalan yang terbuka, terutama menuju air; dari situ memasuki, memulai, jalan raya, aturan, dan layar.',
		id: 'Ibnu Fāris menyebut akar ش ر ع sebagai satu asal (أصل واحد) yang ia rumuskan sebagai شيء يفتح في امتداد يكون فيه, sesuatu yang dibuka dalam suatu bentangan. Contoh pertamanya الشريعة, tempat air yang didatangi orang yang minum (مورد الشاربة الماء); ia berkata الشرعة dalam agama dan الشريعة dibentuk dari arti itu. Contoh lain: أشرعت الرمح نحوه (mengarahkan tombak ke arahnya), أشرعت طريقا (membuka dan menembuskan jalan), dan الإبل الشروع (unta yang masuk ke air dan puas minum). Setelah itu, katanya, “dibawa” ke asal tersebut segala sesuatu yang diulurkan, ke atas maupun tidak, seperti الشرع yaitu tali-tali dan شراع السفينة, layar kapal. Lane memuat شَرَعَ sebagai hewan masuk ke air dan minum, lalu masuk ke dalam suatu urusan dan memulainya, lalu membuat jalan menjadi jelas, dan شَرَعَ لَهُمْ sebagai menetapkan aturan bagi mereka. Wiktionary mencatat dua baris makna: terkait hukum dan legislasi, dan terkait jalan atau rute. Kata keagamaan seperti شَرِيعَة dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَيْءٌ يُفْتَحُ فِي امْتِدَادٍ يَكُونُ فِيهِ',
		quotes: [
			maqayis(3, 262, 'شرع', 'الشين والراء والعين أصل واحد، وهو شيء يفتح في امتداد يكون فيه.'),
			maqayis(3, 262, 'شرع', 'من ذلك الشريعة، وهي مورد الشاربة الماء.'),
			laneQuote('u$0', 714, 'A watering-place; a resort of drinkers'),
			wiktQuote('shra', 'شرع', 'forms words related to law and legislation'),
			wiktQuote('shra', 'شرع', 'forms words related to way, route')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shra-sharaa',
			lemma: 'شَرَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId:
				'masuk ke air untuk minum; memulai (suatu urusan); membuka atau menetapkan jalan atau aturan',
			link: 'Lane mencatat arti pertama hewan memasuki air dan minum, lalu “memasuki sebuah urusan”, yaitu memulainya; ia juga mencatat membuat jalan menjadi jelas, dan شَرَعَ لَهُمْ sebagai menetapkan aturan bagi mereka (searti سَنَّ). Ibnu Fāris mencatat أشرعت طريقا, membuka dan menembuskan jalan, dan berkata ia dapat juga dikatakan شرعت. Data kata kerja Wiktionary memisahkan dua entri: “menetapkan jalan atau hukum” dan “masuk ke air, memulai”.',
			sources: [L(699), verb('شرع-1'), verb('شرع-2'), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-shuruu',
			lemma: 'شُرُوع',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'hal memulai; hal masuk (ke air atau ke suatu urusan)',
			link: 'Lane mencatat شُرُوعٌ sebagai maṣdar شَرَعَ, dan menambahkan dalam kurung siku bahwa bentuk ini lebih lazim daripada شَرْعٌ. Pemakaiannya pada entri Lane: hewan memasuki air, dan seseorang memasuki lalu memulai suatu urusan. Data kata kerja Wiktionary mencatatnya sebagai maṣdar arti “memulai”.',
			kindEvidence: L(699),
			sources: [L(699), verb('شرع-2'), w],
			confidence: 'high'
		},
		{
			id: 'shra-shar',
			lemma: 'شَرْع',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'jalan yang terang; (kemudian) jalan agama dan hukum Allah (syarak)',
			link: 'Lane mencatat شَرْعٌ pada dasarnya maṣdar, lalu dipakai sebagai nama jalan yang terang dan terbuka, dan kemudian, menurut al-Rāghib (dalam Tāj al-‘Arūs), secara kiasan untuk jalan agama dari Allah, searti شَرِيعَةٌ. Penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: L(699),
			awaitsUstadz: true,
			sources: [L(703), L(699), verb('شرع-1'), w],
			confidence: 'high'
		},
		{
			id: 'shra-shariah',
			lemma: 'شَرِيعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId:
				'tempat air yang didatangi untuk minum; (kemudian) jalan agama dan hukum Allah (syariat)',
			link: 'Ibnu Fāris menyebut الشريعة sebagai مورد الشاربة الماء, tempat orang yang minum mendatangi air, dan berkata bahwa الشرعة dalam agama dan الشريعة dibentuk dari arti itu. Lane mencatat arti pertama sebagai tempat minum, lalu, dari situ, الدِّين, hukum agama dari Allah; menurut Msb karena jelasnya. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(714), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-shari-road',
			lemma: 'شَارِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId:
				'yang masuk ke air atau ke suatu urusan; jalan raya; jalan besar yang dilalui orang banyak',
			link: 'Pelaku شَرَعَ. Lane mencatat شَارِعٌ pertama sebagai yang memasuki air untuk minum, lalu yang memasuki suatu urusan. Sebagai kata benda, Lane mencatat “jalan raya” (S, O), jalan yang dimasuki orang banyak secara bersama-sama; dalam kurung siku Lane menambahkan bahwa pada masanya شَارِعٌ lazim berarti tiap jalan besar yang menjadi lintasan umum.',
			sources: [L(718), verb('شرع-1'), verb('شرع-2'), w],
			confidence: 'high'
		},
		{
			id: 'shra-mashru',
			lemma: 'مَشْرُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: '(tentang tombak) yang diarahkan; (jalan) yang dimasuki orang banyak',
			link: 'Isim maf‘ūl dari شَرَعَ menurut data kata kerja Wiktionary. Lane mencatat رِمَاحٌ مَشْرُوعَةٌ sebagai tombak-tombak yang diarahkan, dan طَرِيقٌ شَارِعٌ sebagai jalan yang dimasuki orang banyak, yang menurut Msb bermakna مَشْرُوعٌ. Lane juga mencatat مَشْرُوعٌ sebagai maṣdar searti شُرُوعٌ (TA), dan entrinya sendiri merujuk ke شَارِعٌ dan ke entri شَرَعَ.',
			note: 'Arti “proyek” dan “yang disyariatkan” yang lazim di pelajaran tidak tercatat di sumber akar ini.',
			sources: [L(724), L(718), L(699), verb('شرع-1'), w],
			confidence: 'medium'
		},
		{
			id: 'shra-sharraa',
			lemma: 'شَرَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'membukakan atau memperjelas jalan; menggiring ternak ke tempat minum; memasang layar pada kapal',
			link: 'Lane merujukkan شَرَّعَ ke entri bentuk I untuk beberapa artinya, seperti membuat unta masuk ke air, mengarahkan tombak, dan memperjelas jalan, lalu mencatat شَرَّعَ السَّفِينَةَ sebagai memasang layar (شِرَاع) pada kapal. Data kata kerja Wiktionary mencatat arti “menandai atau menunjukkan jalan dengan jelas, membuka jalan, menggiring ternak ke tempat minum yang paling mudah”.',
			sources: [L(700), L(699), verb('شرع-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shra-tashri',
			lemma: 'تَشْرِيع',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId:
				'hal membukakan atau memperjelas jalan; hal menggiring ternak ke air; hal memasang layar pada kapal',
			link: 'Maṣdar dari شَرَّعَ. Lane mencatat تَشْرِيع sebagai membawa unta ke tempat minum tanpa menimba, dan sebagai memasang layar pada kapal.',
			note: 'Arti “perundang-undangan” yang lazim di pelajaran tidak tercatat di sumber akar ini.',
			sources: [L(699), L(700), verb('شرع-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'shra-shiraa',
			lemma: 'شِرَاع',
			kind: 'belum-ditentukan',
			pattern: 'فِعَال',
			glossId: 'layar kapal',
			link: 'Ibnu Fāris menyebut شراع السفينة sebagai yang ممدود في علو, diulurkan ke atas, dan ia mencatat leher unta diserupakan dengannya. Lane mencatat شِرَاع kapal sebagai layar, dinamai demikian karena ia dinaikkan (يُشْرَعُ, yakni يُرْفَعُ) di atas kapal; secara kiasan juga leher unta.',
			sources: [L(711), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-shirah-din',
			lemma: 'شِرْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'jalan agama; kebiasaan',
			link: 'Ibnu Fāris berkata bahwa الشرعة dalam agama dibentuk dari arti الشريعة, tempat air yang didatangi. Lane mencatat شِرْعَةٌ merujuk ke شَرِيعَةٌ, dan juga berarti kebiasaan (TA); ia mengutip فُلَانٌ يَشْتَرِعُ شِرْعَتَهُ sebagai orang itu mengadakan, menganut, atau mengikuti jalan agamanya (keterangan dalam kurung siku Lane). Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(707), L(702), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-shirah-watar',
			lemma: 'شِرْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'tali busur; dawai (alat musik petik)',
			link: 'Ibnu Fāris memasukkan الشرع, yaitu tali-tali (الأوتار) dengan tunggal شرعة, ke dalam kata yang dibawa pada asal tersebut sebagai sesuatu yang diulurkan. Lane mencatat شِرْعَةٌ sebagai tali atau dawai, menurut sebagian yang masih terentang pada busur atau pada ‘ūd.',
			sources: [L(707), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-ashraa',
			lemma: 'أَشْرَعَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'mengarahkan (tombak) kepada seseorang; membuka (pintu) ke arah jalan; membuka dan menembuskan jalan',
			link: 'Ibnu Fāris mencatat أشرعت الرمح نحوه إشراعا, mengarahkan tombak ke arahnya, dan أشرعت طريقا, membuka dan menembuskan jalan. Lane mencatat أَشْرَعَ الْبَابَ إِلَى الطَّرِيقِ sebagai membuka pintu ke jalan, dan membawa ternak ke tempat minum.',
			sources: [L(699), L(701), M, w],
			confidence: 'high'
		},
		{
			id: 'shra-ishtaraa',
			lemma: 'اِشْتَرَعَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menetapkan aturan; mengadakan hal baru; menempuh jalan (agama)',
			awaitsUstadz: true,
			link: 'Data kata kerja Wiktionary mencatat arti “membuat undang-undang” dan “mengadakan hal baru, menciptakan”. Lane mencatat فُلَانٌ يَشْتَرِعُ شِرْعَتَهُ, yang ia jelaskan dalam kurung siku sebagai orang itu mengadakan, menganut, atau mengikuti jalan agamanya.',
			sources: [L(702), verb('اشترع-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shra-sharii',
			lemma: 'شَرْعِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعْلِيّ',
			glossId: 'yang berkaitan dengan agama atau hukum; sesuai hukum',
			link: 'Kata bernisbah dari شَرْع. Lane memuatnya dalam kurung siku sebagai “yang berkaitan dengan agama atau hukum”, dan “yang sesuai dengan agama atau hukum; sah”. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(709), w],
			confidence: 'medium'
		},
		{
			id: 'shra-mashraah',
			lemma: 'مَشْرَعَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'tempat air untuk minum; tempat turun ke air',
			link: 'Lane menyebut مَشْرَعَة sebagai searti شَرِيعَةٌ: tempat minum yang didatangi orang untuk minum dan menimba air. Lane menambahkan, menurut al-Azharī dan Msb, bahwa istilah itu hanya dipakai orang Arab untuk tempat air yang tetap dan terlihat, seperti air sungai.',
			kindEvidence: L(714),
			sources: [L(714), L(722), w],
			confidence: 'high'
		}
	]
};
