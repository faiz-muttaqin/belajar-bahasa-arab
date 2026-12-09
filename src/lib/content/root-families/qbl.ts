import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qbl', 'قبل');
const L = (entry: number) => lane('uq1', entry);
const M = (page: number) => maqayisRef(5, page, 'قبل');

/**
 * ق ب ل: berhadapan, menghadap. Akar sehat (tanpa و ي ء); artikel Lane hanya tersimpan dari salinan uq1.
 */
export const qbl: RootFamily = {
	root: 'قبل',
	slug: 'qbl',
	core: {
		short:
			'Sesuatu berhadapan dengan sesuatu; dari situ bagian depan dan menghadap. “Menerima” didaftar Ibnu Fāris tanpa penjelasan hubungannya.',
		id: 'Ibnu Fāris menyebut akar ق ب ل sebagai satu asal yang sahih (أصل واحد صحيح) yang semua katanya menunjukkan مواجهة الشيء للشيء, yaitu sesuatu berhadapan dengan sesuatu, dan menurutnya kata-kata lain bercabang dari situ. Contoh pertamanya: القبل dari tiap-tiap benda adalah bagian depannya, lawan دبره, karena bagian depan itu menghadap (يقبل) sesuatu. Lane memuat قَابَلَهُ sebagai menghadapi atau berhadapan dengannya, dan قَبِلَ sebagai menerima dengan rela atau dengan persetujuan. Wiktionary mencatat akar ini terkait “depan” atau “penerimaan”. Ibnu Fāris mendaftar وقبلت الشيء قبولا tanpa menjelaskan hubungan “menerima” dengan “berhadapan”. Untuk قَبْل, “sebelum”, lawan بَعْد, Ibnu Fāris sendiri berkata bahwa kata itu mungkin menyimpang dari asal tersebut dan lebih dekat kepada penyimpangan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مُوَاجَهَةُ الشَّيْءِ لِلشَّيْءِ',
		quotes: [
			maqayis(5, 51, 'قبل', 'تدل كلمه كلها على مواجهة الشيء للشيء، ويتفرع بعد ذلك.'),
			maqayis(5, 51, 'قبل', 'فالقبل من كل شيء: خلاف دبره، وذلك أن مقدمه يقبل على الشيء.'),
			laneQuote('uq1', 6, 'He faced, or fronted, or was opposite to or over against, him, or it.'),
			wiktQuote('qbl', 'قبل', 'related to front or acceptance')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qbl-qabila',
			lemma: 'قَبِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menerima; menerima dengan rela',
			link: 'Lane mencatat قَبِلَ sebagai mengambil, menerima, atau mengakui dengan rela atau dengan persetujuan. Ibnu Fāris menyebut وقبلت الشيء قبولا di antara contoh akar ini tanpa menjelaskan hubungannya dengan makna inti.',
			sources: [L(5), verb('قبل-1'), M(52)],
			confidence: 'high'
		},
		{
			id: 'qbl-qabul',
			lemma: 'قَبُول',
			kind: 'masdar',
			pattern: 'فَعُول',
			glossId: 'penerimaan; persetujuan; (juga) keelokan',
			link: 'Maṣdar dari قَبِلَ: data kata kerja Wiktionary mencatat قَبُول dan قُبُول sebagai maṣdar-nya, dan Ibnu Fāris memakai قبولا dalam وقبلت الشيء قبولا. Lane mencatat “penerimaan yang baik, persetujuan”, dan juga “kemolekan, keanggunan”.',
			kindEvidence: verb('قبل-1'),
			sources: [L(18), verb('قبل-1'), M(52), w],
			confidence: 'high'
		},
		{
			id: 'qbl-qabil',
			lemma: 'قَابِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang menerima; yang dapat menerima sesuatu; (waktu) yang akan datang',
			link: 'Lane mencatat قَابِلٌ لِكَذَا sebagai peka terhadap atau dapat menerima sesuatu, dan عَامٌ قَابِلٌ sebagai tahun yang akan datang. Ibnu Fāris menyebut العام القابل: المقبل, dan القابلة: الليلة المقبلة. Untuk arti ini Ibnu Fāris menambahkan bahwa kata kerjanya tidak dipakai (ولا يقال منه فعل).',
			sources: [L(23), verb('قبل-1'), M(52)],
			confidence: 'high'
		},
		{
			id: 'qbl-qabiliyyah',
			lemma: 'قَابِلِيَّة',
			kind: 'isim-mansub',
			pattern: 'فَاعِلِيَّة',
			glossId: 'kemampuan menerima; kepekaan',
			link: 'Kata bernisbah dari قَابِل. Wiktionary mencatat arti “kecenderungan, daya terima”. Lane memuatnya dalam kurung siku sebagai “sifat dapat menerima; kepekaan”.',
			sources: [L(24), w],
			confidence: 'high'
		},
		{
			id: 'qbl-qabala',
			lemma: 'قَابَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berhadapan dengan; menghadapi; menemui; membalas',
			link: 'Lane mencatat قَابَلَهُ sebagai menghadapinya atau berada di hadapannya, dan قَابَلَ كَذَا بِكَذَا sebagai membalas sesuatu dengan sesuatu (kebaikan dengan kebaikan, keburukan dengan keburukan), serta membandingkan. Arti “menemui, bertemu” dicatat oleh data kata kerja Wiktionary.',
			sources: [L(6), verb('قابل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qbl-muqabalah',
			lemma: 'مُقَابَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'hal berhadapan atau bertemu; perbandingan',
			link: 'Maṣdar dari قَابَلَ menurut data kata kerja Wiktionary. Lane mencatat فِي مُقَابَلَةِ كَذَا sebagai “dibandingkan dengan sesuatu”.',
			sources: [L(29), verb('قابل-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'qbl-aqbala',
			lemma: 'أَقْبَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'datang menghadap; maju; menghampiri',
			link: 'Lane mencatat أَقْبَلَ sebagai datang dengan menghadap, maju ke depan, lawan أَدْبَرَ; dan أَقْبَلَ عَلَيْهِ sebagai mendekatinya atau mulai mengerjakannya. Ini sejalan dengan ucapan Ibnu Fāris bahwa bagian depan sesuatu “menghadap” (يقبل) kepada sesuatu.',
			sources: [L(7), verb('أقبل-IV-1', true), M(51), w],
			confidence: 'high'
		},
		{
			id: 'qbl-muqbil',
			lemma: 'مُقْبِل',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang datang; yang menghadap; (waktu) yang akan datang',
			link: 'Pelaku أَقْبَلَ menurut data kata kerja Wiktionary. Lane mencatat عَامٌ قَابِلٌ dan مُقْبِلٌ sebagai searti, yaitu tahun yang akan datang; Ibnu Fāris juga menyebut العام القابل: المقبل.',
			sources: [L(23), verb('أقبل-IV-1', true), M(52)],
			confidence: 'high'
		},
		{
			id: 'qbl-taqabala',
			lemma: 'تَقَابَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berhadapan; saling bertemu',
			link: 'Lane mencatat تَقَابَلُوا sebagai “mereka saling menghadapi atau saling berhadapan”. Data kata kerja Wiktionary menambahkan arti “bertemu, berkumpul” dan “dibandingkan”.',
			sources: [L(8), verb('تقابل-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qbl-istaqbala',
			lemma: 'اِسْتَقْبَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menghadap ke arah; menyambut; menemui',
			link: 'Lane mencatat اِسْتَقْبَلَهُ sebagai menghadapnya, menghadapkan wajah kepadanya, datang ke hadapannya, dan pergi menemuinya; juga melihat atau mengetahui sesuatu lebih dulu. Data kata kerja Wiktionary mencatat arti menerima (orang, siaran) dan menemui.',
			sources: [L(10), verb('استقبل-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qbl-mustaqbal',
			lemma: 'مُسْتَقْبَل',
			kind: 'isim-maful',
			pattern: 'مُسْتَفْعَل',
			verbForm: 10,
			glossId: 'yang dinantikan; yang diantisipasi; yang dimulai',
			link: 'Isim maf‘ūl dari اِسْتَقْبَلَ menurut data kata kerja Wiktionary. Lane mencatat مُسْتَقْبَلٌ dengan fatḥah pada ب sebagai “yang dinanti, diantisipasi, dimulai”.',
			kindEvidence: verb('استقبل-X-1', true),
			note: 'Arti “masa depan” yang lazim di pelajaran tidak tercatat di sumber akar ini.',
			sources: [L(30), verb('استقبل-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qbl-qabbala',
			lemma: 'قَبَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mencium',
			link: 'Wiktionary mencatat arti “mencium” untuk bentuk II dan memuat قُبْلَة sebagai kata benda “ciuman”. Lane tidak memuat قَبَّلَ sendiri; ia hanya mencatat ثَغْرٌ بَارِدُ المُقَبَّلِ, mulut yang dingin pada bagian yang dicium (terjemahan dalam kurung siku Lane). Sumber-sumber yang dipakai tidak menjelaskan hubungan arti ini dengan makna inti.',
			sources: [verb('قبل-II-1', true), L(28), w],
			confidence: 'medium'
		},
		{
			id: 'qbl-qiblah',
			lemma: 'قِبْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'arah yang dituju dan dihadapi; arah yang dihadapi dalam salat (kiblat)',
			link: 'Ibnu Fāris menyebut القبلة dinamai demikian karena manusia menghadap (إقبال) kepadanya dalam salat mereka, dan memberi contoh ما لفلان قبلة, yaitu sisi yang dituju dan dihadapi seseorang. Lane memuat ungkapan مَا لَهُ قِبْلَةٌ وَلَا دِبْرَةٌ dan merujukkannya ke artikel دبر. Penjelasan keagamaannya menunggu ustadz; di sini hanya dijelaskan secara bahasa.',
			awaitsUstadz: true,
			sources: [M(52), M(53), L(15)],
			confidence: 'medium'
		},
		{
			id: 'qbl-qabilah',
			lemma: 'قَبِيلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'suku; sekelompok orang dari satu ayah',
			link: 'Lane mencatat قَبِيلَة sebagai sekelompok orang dari satu ayah dan ibu (menurut al-Azharī), sedangkan قَبِيل adalah sekelompok orang dari beberapa leluhur. Ibnu Fāris menyebut قبائل الرأس, yaitu bagian-bagian (شعب) kepala yang disambung oleh الشؤون dan masing-masing menghadap (إقبال) yang lain, dan berkata bahwa dengan alasan itu قبائل العرب dinamai demikian.',
			sources: [L(22), M(53)],
			confidence: 'high'
		},
		{
			id: 'qbl-qubalah',
			lemma: 'قُبَالَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'arah di depan sesuatu; yang berhadapan dengannya',
			link: 'Lane mencatat قُبَالَتَهُ sebagai “di hadapannya, pada posisi menghadapnya” dan قُبَالَةٌ sebagai arah, titik, atau kawasan di depan sesuatu. Ini langsung sejalan dengan makna inti, yaitu berhadapan.',
			sources: [L(21)],
			confidence: 'medium'
		},
		{
			id: 'qbl-iqbal',
			lemma: 'إِقْبَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'hal datang menghadap; (juga) datangnya keberuntungan',
			link: 'Maṣdar dari أَقْبَلَ menurut data kata kerja Wiktionary. Lane mencatat إِقْبَالٌ sebagai maju atau datangnya keberuntungan, lawan إِدْبَارٌ, dan menyebut إِقْبَالَةٌ searti dengan إِقْبَالٌ.',
			sources: [L(7), L(26), verb('أقبل-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'qbl-maqbul',
			lemma: 'مَقْبُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diterima',
			link: 'Isim maf‘ūl dari قَبِلَ menurut data kata kerja Wiktionary dan halaman akar Wiktionary.',
			note: 'Hanya Wiktionary yang memuat bentuk ini.',
			sources: [verb('قبل-1'), w],
			confidence: 'medium'
		},
		{
			id: 'qbl-istiqbal',
			lemma: 'اِسْتِقْبَال',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'penyambutan; penerimaan (orang, siaran)',
			link: 'Maṣdar dari اِسْتَقْبَلَ menurut data kata kerja Wiktionary, yang mencatat arti kata kerjanya “menerima (orang, siaran), menemui”.',
			register: 'msa',
			note: 'Lane hanya memuat bentuk ini di dalam sebuah contoh (ٱسْتِقْبَالُكَ أَخَاكَ بِمَا لَيْسَ فِيهِ, menghadapi saudaramu dengan hal yang tidak ada padanya); arti “penyambutan” bersandar pada data kata kerja Wiktionary, dan “siaran” adalah arti masa kini.',
			sources: [verb('استقبل-X-1', true), L(10)],
			confidence: 'medium'
		},
		{
			id: 'qbl-qublah',
			lemma: 'قُبْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'ciuman',
			link: 'Wiktionary mendaftarkan قُبْلَة sebagai kata benda “ciuman”. Sumber lain yang dipakai tidak memuatnya dengan arti itu, dan hubungannya dengan makna inti tidak dijelaskan.',
			note: 'Hanya Wiktionary yang memuat kata ini; berbeda harakat dengan قِبْلَة.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'qbl-qabl',
			lemma: 'قَبْل',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'sebelum (lawan بَعْد)',
			link: 'Lane mencatat قَبْلُ sebagai “sebelum”, lawan بَعْدُ, kata keterangan waktu, menurut sebagian juga tempat dan kedudukan. Ibnu Fāris tidak memastikan hubungannya dengan makna inti: ia berkata kata ini mungkin menyimpang dari asal yang ia sebut, dan lebih dekat kepada penyimpangan itu; ia menyebut ada yang memaksakan penjelasan bahwa kata itu “menghadap waktu”.',
			sources: [L(11), M(54)],
			confidence: 'high'
		}
	]
};
