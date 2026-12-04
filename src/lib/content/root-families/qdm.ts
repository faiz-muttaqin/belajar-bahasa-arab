import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qdm', 'قدم');
const L = (entry: number) => lane('uq1', entry);
const M = (page: number) => maqayisRef(5, page, 'قدم');

/**
 * ق د م: mendahului dan berada di depan. Ibnu Fāris menaruh satu kata (القَدُوم) di luar asal ini;
 * kaki, yang lama, dan yang maju dibaca sebagai cabang dari satu makna inti.
 */
export const qdm: RootFamily = {
	root: 'قدم',
	slug: 'qdm',
	core: {
		short: 'Mendahului dan berada di depan; dari situ maju, tiba, kaki, dan yang lama.',
		id: 'Ibnu Fāris menyebut akar ق د م sebagai asal yang sahih: ia menunjukkan سَبْق dan رَعْف (di entri رعف ia menulis bahwa akar itu menunjukkan سَبْق dan تَقَدُّم, mendahului dan berada di depan), lalu cabang-cabang yang berdekatan keluar dari situ. Ia memasukkan القِدَم, lawan الحُدُوث (yang baru terjadi): sesuatu disebut قَدِيم bila zamannya sudah lampau, dan asal ungkapannya, menurut Ibnu Fāris, adalah مَضَى فُلَانٌ قُدُمًا, “orang itu terus maju, tidak singgah dan tidak berbalik”. Ia juga memasukkan قَدِمَ مِنْ سَفَرِهِ (tiba dari perjalanan), أَقْدَمَ عَلَى الشَّيْءِ (maju mengerjakan sesuatu), dan مقدمة الجيش (barisan terdepan pasukan; Lane menulisnya مُقَدَّمَة). Tentang قَدَم manusia ia menulis bahwa kata itu “mungkin” dinamai demikian karena menjadi alat untuk maju dan mendahului. Satu kata ia tempatkan di luar asal ini, yaitu القَدُوم (beliung). Wiktionary mencatat tiga arti: mendahului, tampil atau tiba, dan tua atau purba. Lane menyusun artikelnya menurut bentuk kata kerja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'سَبْقٌ وَرَعْفٌ',
		senses: ['mendahului; berada di depan', 'di luar asal ini menurut Ibnu Fāris (القَدُوم, alat)'],
		quotes: [
			maqayis(5, 65, 'قدم', 'القاف والدال والميم أصل صحيح يدل على سبق ورعف'),
			laneQuote('uq1', 62, 'He became before the people'),
			wiktQuote('qdm', 'قدم', 'to precede, come before')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qdm-qadama',
			lemma: 'قَدَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mendahului; berada di depan',
			link: 'Arti pokok akar ini. Lane mencatat قَدَمَ القَوْمَ sebagai “ia berada di depan kaum itu”, yaitu mendahului dan memimpin mereka, dan menyamakannya dengan سَبَقَهُمْ. Ibnu Fāris membuka entrinya dengan سَبْق.',
			senseIndex: 0,
			sources: [L(62), verb('قدم-1'), M(65)],
			confidence: 'high'
		},
		{
			id: 'qdm-qadima',
			lemma: 'قَدِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'datang; tiba (dari perjalanan)',
			link: 'Ibnu Fāris memasukkan قَدِمَ مِنْ سَفَرِهِ (tiba dari perjalanannya) ke dalam asal yang sama. Lane menaruh قَدِمَ البَلَدَ “tiba di kota” di antara arti kata kerja dasar, dengan maṣdar قُدُوم dan مَقْدَم.',
			senseIndex: 0,
			sources: [L(62), verb('قدم-2'), M(65)],
			confidence: 'high'
		},
		{
			id: 'qdm-qaduma',
			lemma: 'قَدُمَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'tua; lama; purba',
			link: 'Ibnu Fāris menjelaskan القِدَم sebagai lawan الحُدُوث dan menyebut sesuatu قَدِيم bila zamannya sudah lampau. Lane menulis قَدُمَ dengan arti “ia tua”, dalam entri تَقَادَمَ.',
			senseIndex: 0,
			sources: [L(66), verb('قدم-3'), M(65)],
			confidence: 'high'
		},
		{
			id: 'qdm-qaddama',
			lemma: 'قَدَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendahulukan; mengedepankan; menyuguhkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: menaruh sesuatu di depan. Lane mencatat “ia mengedepankan, menyodorkan”, قَدَّمَ لَهُ طَعَامًا “ia menyuguhkan makanan kepadanya”, dan “ia mendahulukannya atas yang lain”, dengan maṣdar تَقْدِيم. Data kata kerja Wiktionary juga mencatat “memperkenalkan (seseorang)”.',
			senseIndex: 0,
			sources: [L(63), verb('قدم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-aqdama',
			lemma: 'أَقْدَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'berani; maju dengan berani (mengerjakan sesuatu)',
			link: 'Lane mencatat “ia berani” dan أَقْدَمَ عَلَى الأَمْرِ “ia maju dengan berani menghadapi urusan itu”, dan pada seruan kepada kuda أَقْدِمْ, “majulah dengan berani”. Ibnu Fāris menyebut seruan itu seolah-olah memerintahkan الإِقْدَام.',
			senseIndex: 0,
			sources: [L(64), verb('أقدم-IV-1', true), M(66), w],
			confidence: 'high'
		},
		{
			id: 'qdm-taqaddama',
			lemma: 'تَقَدَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'maju; mendahului; berada di depan',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menjadi demikian dengan sendirinya, seperti pasif dari قَدَّمَ: menjadi berada di depan. Lane mencatat “ia berada di depan, mendahului”, lawan تَأَخَّرَ, dan “ia maju, melangkah ke depan”.',
			senseIndex: 0,
			sources: [L(65), verb('تقدم-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-qadam',
			lemma: 'قَدَم',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'kaki (dari mata kaki ke bawah)',
			link: 'Ibnu Fāris menulis bahwa kaki manusia “mungkin” dinamai قَدَم karena ia alat untuk maju dan mendahului. Lane mencatat arti “kaki manusia, dari mata kaki ke bawah”, dan ungkapan فُلَانٌ عَلَى قَدَمِ فُلَانٍ, “si anu penerus si anu”.',
			kindEvidence: L(69),
			senseIndex: 0,
			sources: [L(69), M(66)],
			confidence: 'high'
		},
		{
			id: 'qdm-qidam',
			lemma: 'قِدَم',
			kind: 'masdar',
			pattern: 'فِعَل',
			glossId: 'ketuaan; kelamaan; zaman purba',
			link: 'Maṣdar dari قَدُمَ. Ibnu Fāris membuka bagian ini dengan القِدَم sebagai lawan الحُدُوث. Lane mencatat arti “ketuaan, kekunoan” dan “keberadaan atau masa tanpa permulaan”.',
			kindEvidence: verb('قدم-3'),
			awaitsUstadz: true,
			note: 'Lane juga mencatat pemakaian kata ini bagi Allah (tanpa permulaan). Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			senseIndex: 0,
			sources: [L(70), verb('قدم-3'), M(65)],
			confidence: 'high'
		},
		{
			id: 'qdm-qadim',
			lemma: 'قَدِيم',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'lama; kuno; purba',
			link: 'Sifat sesuatu yang berada dalam keadaan lama. Ibnu Fāris menyebut sesuatu قَدِيم bila zamannya sudah lampau. Lane mencatat “kuno, tua, yang tidak diberi permulaan” dan مَالٌ قَدِيم, “harta lama”. Data Wiktionary mencatatnya sebagai partisip aktif قَدُمَ.',
			kindEvidence: verb('قدم-3'),
			awaitsUstadz: true,
			note: 'Lane juga mencatat pemakaian kata ini sebagai sebutan bagi Allah. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			senseIndex: 0,
			sources: [L(74), verb('قدم-3'), M(65)],
			confidence: 'high'
		},
		{
			id: 'qdm-muqaddim',
			lemma: 'مُقَدِّم',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang mendahulukan; yang mengedepankan',
			link: 'Pelaku قَدَّمَ, yang mengedepankan sesuatu. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk II. Sumber yang dikutip tidak menjabarkan arti khususnya sebagai kata tersendiri.',
			awaitsUstadz: true,
			note: 'Bentuk ber-al, المُقَدِّم, juga dikenal sebagai nama dalam daftar Asmaul Husna. Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			senseIndex: 0,
			sources: [verb('قدم-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qdm-muqaddam',
			lemma: 'مُقَدَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang didahulukan; yang di depan; kepala atau pemimpin',
			link: 'Yang dikenai perbuatan قَدَّمَ: yang ditaruh di depan. Lane mencatatnya sebagai “pemimpin, kepala, pengarah, pengelola” dan, dalam logika, bagian pertama suatu proposisi. Lane juga mencatat مُقَدَّمَة sebagai barisan terdepan pasukan.',
			kindEvidence: verb('قدم-II-1', true),
			senseIndex: 0,
			sources: [L(79), verb('قدم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-muqaddimah',
			lemma: 'مُقَدِّمَة',
			kind: 'isim-fail',
			pattern: 'مُفَعِّلَة',
			verbForm: 2,
			glossId: 'pangkal pembahasan; premis (dalam logika)',
			link: 'Berpola isim fā‘il perempuan dari قَدَّمَ. Lane mencatatnya sebagai dasar tempat suatu penyelidikan atau pembuktian bertumpu, dan sebagai proposisi yang menjadi bagian silogisme. Sumber yang dikutip tidak menjelaskan mengapa bentuk pelaku yang dipakai.',
			note: 'Arti “pengantar” (kata pengantar buku) tidak tercatat dalam sumber yang dipegang proyek ini.',
			senseIndex: 0,
			sources: [L(80)],
			confidence: 'medium'
		},
		{
			id: 'qdm-taqaddum',
			lemma: 'تَقَدُّم',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kemajuan; perbuatan maju atau mendahului',
			link: 'Maṣdar dari تَقَدَّمَ. Ia memuat arti “berada di depan, mendahului” dan “maju, menjadi lebih tinggi kedudukannya” yang dicatat Lane pada kata kerjanya.',
			senseIndex: 0,
			sources: [L(65), verb('تقدم-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-qadum',
			lemma: 'قَدُوم',
			kind: 'isim-jamid',
			pattern: 'فَعُول',
			glossId: 'beliung; kapak tukang kayu untuk menarah atau membentuk',
			link: 'Ibnu Fāris menaruh kata ini di luar asal ق د م (مِمَّا شَذَّ عَنْ هَذَا الأَصْلِ). Karena itu ia tidak dibaca sebagai cabang dari makna mendahului. Lane mencatatnya sebagai alat tukang kayu untuk menebas atau membentuk kayu.',
			kindEvidence: M(66),
			senseIndex: 1,
			sources: [L(73), M(66)],
			confidence: 'medium'
		},
		{
			id: 'qdm-miqdam',
			lemma: 'مِقْدَام',
			kind: 'mubalaghah',
			pattern: 'مِفْعَال',
			glossId: 'sangat berani; pemberani menghadapi musuh',
			link: 'Lane mencatatnya sebagai “sangat berani, gagah” terhadap musuh, dan mencatat مِقْدَامَة dengan arti yang sama. Ia berhubungan dengan أَقْدَمَ, maju dengan berani. Jenisnya dipilih dari kandidat pola berdasarkan arti “sangat” itu.',
			kindEvidence: L(78),
			note: 'Salinan digital Lane menulis kunci entri مَقْدَامٌ dan bentuk sampingannya مَقْدَامَةٌ, keduanya dengan fathah; di entri yang sama مِقْدَامَة tertulis dengan kasrah sebagai rujukan silang.',
			senseIndex: 0,
			sources: [L(78)],
			confidence: 'medium'
		},
		{
			id: 'qdm-qiddam',
			lemma: 'قُدَّام',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّال',
			glossId: 'tempat yang di depan; bagian depan',
			link: 'Lane mencatatnya sebagai “tempat yang berada di depan”. Ibnu Fāris menyebut bahwa kata ini kadang dibuat bentuk taṣghīr-nya (قديديمة). Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(75), M(65)],
			confidence: 'medium'
		},
		{
			id: 'qdm-qadim-active',
			lemma: 'قَادِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang datang; yang tiba',
			link: 'Pelaku قَدِمَ: yang tiba dari perjalanan. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif kata kerja itu. Ibnu Fāris menulis يُقَالُ القُدَّام: القَادِمُونَ مِنْ سَفَرٍ, “mereka yang datang dari perjalanan”, dan mengutip Ibnu Durayd bahwa قَادِم الإِنْسَان adalah kepalanya.',
			senseIndex: 0,
			sources: [verb('قدم-2'), M(65), M(66)],
			confidence: 'medium'
		},
		{
			id: 'qdm-qudum',
			lemma: 'قُدُوم',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'kedatangan; tibanya (dari perjalanan)',
			link: 'Maṣdar dari قَدِمَ. Lane mencatat قُدُوم dan مَقْدَم sebagai maṣdar قَدِمَ البَلَدَ, “ia tiba di kota”, dan قُدُوم juga sebagai maṣdar قَدَمَ, mendahului.',
			kindEvidence: L(62),
			senseIndex: 0,
			sources: [L(62), verb('قدم-2')],
			confidence: 'high'
		},
		{
			id: 'qdm-taqdim',
			lemma: 'تَقْدِيم',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbuatan mendahulukan atau mengedepankan; penyajian',
			link: 'Maṣdar dari قَدَّمَ. Lane menyebutnya sebagai maṣdar قَدَّمَهُ عَلَى غَيْرِهِ, “ia mendahulukannya atas yang lain”, dan menyebut تَقْدِمَة sebagai maṣdar lain kata kerja itu.',
			senseIndex: 0,
			sources: [L(63), verb('قدم-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-mutaqaddim',
			lemma: 'مُتَقَدِّم',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang di depan; yang terdahulu; yang maju',
			link: 'Pelaku تَقَدَّمَ. Lane mencatatnya sebagai “yang mendahului, yang berada di depan yang lain” dan مُتَقَدِّمٌ فِي الأُمُورِ, “yang terdepan dalam urusan”.',
			senseIndex: 0,
			sources: [L(81), verb('تقدم-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdm-taqadama',
			lemma: 'تَقَادَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'menjadi lama; menjadi tua',
			link: 'Bentuk VI (تَفَاعَلَ). Lane menerjemahkan تَقَادَمَ paling tepat sebagai “ia menjadi tua”, dan menyandingkannya dengan قَدُمَ, “ia tua”.',
			senseIndex: 0,
			sources: [L(66), verb('تقادم-VI-1', true), w],
			confidence: 'high'
		}
	]
};
