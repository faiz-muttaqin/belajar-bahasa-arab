import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('rkz', 'ركز');
const L = (entry: number) => lane('ur0', entry);
const M = maqayisRef(2, 433, 'ركز');
const M2 = maqayisRef(2, 434, 'ركز');

/** ر ك ز: menancapkan sesuatu ke tempatnya. Ibnu Fāris menyebut satu asal lagi: bunyi. */
export const rkz: RootFamily = {
	root: 'ركز',
	slug: 'rkz',
	core: {
		short:
			'Menancapkan sesuatu ke dalam sesuatu hingga tetap di tempatnya. Ibnu Fāris menyebut satu asal lagi: bunyi.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar ر ك ز (الراء والكاف والزاء أصلان). Asal pertama adalah إثبات شيء في شيء يذهب سفلا, yaitu menetapkan sesuatu di dalam sesuatu ke arah bawah. Contohnya ركزت الرمح (menancapkan tombak), مركز الجند (tempat yang ditetapkan bagi pasukan), dan ارتكز الرجل على قوسه (bertumpu pada busurnya). Ia juga memasukkan الركاز, harta yang terpendam, dan menyebut sebagian orang mengartikannya sebagai barang tambang. Asal kedua hanya ia sebut dengan satu kata, صوت (bunyi); salinan yang dipakai proyek tidak memuat contohnya. Lane mencatat رِكْز sebagai suara pelan. Wiktionary mencatat makna akar ini sebagai berkaitan dengan menancapkan ke tanah. Karena itu cabang di bawah diberi nomor asal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِثْبَاتُ شَيْءٍ فِي شَيْءٍ',
		senses: ['menancapkan dan menetapkan sesuatu di tempatnya', 'bunyi, suara pelan'],
		quotes: [
			maqayis(
				2,
				433,
				'ركز',
				'الراء والكاف والزاء أصلان: أحدهما إثبات شيء في شيء يذهب سفلا، والآخر صوت.'
			),
			maqayis(2, 433, 'ركز', 'ومركز الجند: الموضع الذي ألزموه.'),
			laneQuote('ur0', 2392, 'He stuck, or fixed, a spear'),
			laneQuote('ur0', 2396, 'A sound: (Fr, TA:) or a low sound'),
			wiktQuote('rkz', 'ركز', 'related to sticking into the ground')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rkz-rakaza',
			lemma: 'رَكَزَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId:
				'menancapkan (tombak, tongkat) ke tanah; menanamkan ke dalam tanah; mengubur (harta)',
			link: 'Arti pokoknya menancapkan sesuatu ke dalam tanah sehingga tegak dan tetap, sesuai asal pertama menurut Ibnu Fāris: ركزت الرمح ركزا. Lane mencatat juga arti mengubur harta, dan “Allah menetapkan logam di gunung-gunung”.',
			senseIndex: 0,
			sources: [L(2392), verb('ركز-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'rkz-rakkaza',
			lemma: 'رَكَّزَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menancapkan dengan kuat; (menurut Wiktionary) memusatkan; memfokuskan',
			link: 'Lane mencatat رَكَّزَ sebagai padanan رَكَزَ, menancapkan atau menetapkan tombak ke tanah, dengan maṣdar تَرْكِيز. Arti “memusatkan, memfokuskan” hanya dicatat Wiktionary dan data kata kerja Wiktionary; sumber tidak menjelaskan hubungannya dengan arti menancapkan.',
			senseIndex: 0,
			sources: [L(2392), L(2393), verb('ركز-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'rkz-arkaza',
			lemma: 'أَرْكَزَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menemukan rikaz (harta atau barang tambang); (tentang tambang) berisi banyak hasil',
			link: 'Dari kata الركاز. Ibnu Fāris menyebut وأركز الرجل: وجد الركاز, lalu menambahkan bahwa bila hal itu benar, pemakaiannya bersifat pinjaman (مستعار). Lane mencatat أَرْكَزَ sebagai menemukan رِكَاز dan, untuk tambang, mengandung رِكَاز.',
			senseIndex: 0,
			sources: [L(2394), M2, w],
			confidence: 'medium'
		},
		{
			id: 'rkz-irtakaza',
			lemma: 'اِرْتَكَزَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'tertancap; menetap di tempatnya; bertumpu pada',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini menyatakan keadaan menjadi tertancap. Lane mencatat tombak yang menjadi tertancap di tanah, lalu arti kiasan menetap di tempat tinggal, dan bertumpu pada busur dengan ujungnya di tanah. Ibnu Fāris memberi contoh ارتكز الرجل على قوسه.',
			senseIndex: 0,
			sources: [L(2395), verb('ارتكز-VIII-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'rkz-rakz',
			lemma: 'رَكْز',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'penancapan; perbuatan menancapkan',
			link: 'Lane mencatatnya sebagai maṣdar رَكَزَ. Wiktionary juga mencatatnya sebagai maṣdar bentuk I.',
			kindEvidence: L(2392),
			senseIndex: 0,
			sources: [L(2392), verb('ركز-1'), w],
			confidence: 'high'
		},
		{
			id: 'rkz-tarkiz',
			lemma: 'تَرْكِيز',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penancapan; (menurut Wiktionary) pemusatan; konsentrasi',
			link: 'Maṣdar dari رَكَّزَ. Lane mencatatnya sebagai maṣdar رَكَّزَ dalam arti menancapkan. Arti “pemusatan, konsentrasi” dicatat Wiktionary untuk رَكَّزَ.',
			senseIndex: 0,
			sources: [L(2392), verb('ركز-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'rkz-irtikaz',
			lemma: 'اِرْتِكَاز',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'keadaan tertancap atau bertumpu; perbuatan bertumpu pada',
			link: 'Maṣdar dari اِرْتَكَزَ. Data kata kerja Wiktionary mencatat arti “bertumpu, berdasar pada”; Lane dan Maqāyīs tidak memuat maṣdar ini.',
			senseIndex: 0,
			sources: [verb('ارتكز-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'rkz-markaz',
			lemma: 'مَرْكَز',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId:
				'tempat sesuatu ditancapkan; tempat yang tetap; tempat tinggal; pos pasukan; pusat (lingkaran)',
			link: 'Isim makān: tempat perbuatan رَكَزَ. Lane mencatatnya sebagai tempat tombak atau benda lain ditancapkan tegak, tempat yang tetap, lalu arti kiasan tempat tinggal seseorang dan pos pasukan; arti “pusat lingkaran” juga dicatat Lane. Ibnu Fāris memberi contoh مركز الجند: الموضع الذي ألزموه. Jenisnya dipilih dari kandidat pola berdasarkan arti “tempat” itu.',
			kindEvidence: L(2403),
			senseIndex: 0,
			sources: [L(2403), M, w],
			confidence: 'high'
		},
		{
			id: 'rkz-murakkaz',
			lemma: 'مُرَكَّز',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang ditancapkan dengan kuat; (menurut Wiktionary) yang dipusatkan',
			link: 'Isim maf‘ūl dari رَكَّزَ. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk II; Lane dan Maqāyīs tidak memuatnya.',
			kindEvidence: verb('ركز-II-1', true),
			senseIndex: 0,
			sources: [verb('ركز-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'rkz-rakiz',
			lemma: 'رَاكِز',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang teguh atau tetap di tempatnya',
			link: 'Isim fā‘il dari رَكَزَ. Lane mencatat رَاكِز sebagai sesuatu yang teguh atau tetap (menurut Mgh), dan sebagai arti kiasan عِزُّهُمْ رَاكِزٌ, kemuliaan mereka berdiri teguh.',
			senseIndex: 0,
			sources: [L(2402), verb('ركز-1')],
			confidence: 'medium'
		},
		{
			id: 'rkz-markuz',
			lemma: 'مَرْكُوز',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ditancapkan; (kiasan) yang tertanam kuat',
			link: 'Isim maf‘ūl dari رَكَزَ. Lane mencatat إِنَّهُ مَرْكُوزٌ فِي الْعُقُولِ sebagai arti kiasan: hal itu tertanam kuat dalam akal.',
			senseIndex: 0,
			sources: [L(2404), verb('ركز-1')],
			confidence: 'medium'
		},
		{
			id: 'rkz-rikaz',
			lemma: 'رِكَاز',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'barang tambang (logam atau bijih); harta terpendam',
			link: 'Ibnu Fāris memasukkan الركاز ke dalam asal pertama: harta yang terpendam di masa jahiliah, karena pemiliknya menancapkan atau mengubur (ركزه) harta itu. Ia menyebut bahwa sebagian orang mengartikannya sebagai barang tambang. Lane mencatat dua arti itu: logam atau barang tambang dan harta terpendam, dan menyebut arti logam sebagai yang utama. Jenisnya dipilih dari kandidat pola berdasarkan arti benda itu.',
			kindEvidence: L(2398),
			senseIndex: 0,
			sources: [L(2398), M, M2, w],
			confidence: 'medium'
		},
		{
			id: 'rkz-rikz',
			lemma: 'رِكْز',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'suara pelan; (juga) orang yang berakal, penyantun, dan dermawan',
			link: 'Dari asal kedua, bunyi (صوت): Lane mencatat رِكْز sebagai suara atau suara pelan. Lane juga mencatat arti lain yang terpisah: orang yang berakal, penyantun, dan dermawan. Jenisnya dipilih dari kandidat pola berdasarkan arti itu.',
			kindEvidence: L(2396),
			senseIndex: 1,
			sources: [L(2396), M, w],
			confidence: 'medium'
		},
		{
			id: 'rkz-rikzah',
			lemma: 'رِكْزَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'keteguhan akal; kekuatan pikiran (arti kiasan)',
			link: 'Lane menandai arti ini sebagai kiasan: keteguhan akal, dan contohnya seseorang yang “tidak kulihat memiliki رِكْزَة”. Wiktionary mencatat “firmity”, keteguhan. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(2397), w],
			confidence: 'medium'
		},
		{
			id: 'rkz-rakizah',
			lemma: 'رَكِيزَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'tiang penyangga; penopang (Wiktionary); barang tambang (Lane)',
			link: 'Wiktionary mencatat arti “tiang pikulan, tiang penyangga; penopang, dasar”. Lane mencatat arti lain: رَكِيزَة sama dengan رِكَاز, yaitu logam atau barang tambang, dan menurut satu pendapat رِكَاز adalah jamaknya. Lane juga menyebutnya sama dengan مَرْكَز, tanpa menjelaskan dalam arti yang mana. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(2401), L(2398), w],
			confidence: 'low'
		}
	]
};
