import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hrs', 'حرس');
const L = (entry: number) => lane('u_H0', entry);

/** ح ر س: menjaga; Ibnu Fāris menyebut dua asal, yaitu menjaga dan zaman. */
export const hrs: RootFamily = {
	root: 'حرس',
	slug: 'hrs',
	core: {
		short:
			'Menjaga; dari situ penjaga, penjagaan, dan kewaspadaan. Ibnu Fāris menyebut dua asal: menjaga dan zaman.',
		id: 'Ibnu Fāris menyebut akar ح ر س sebagai dua asal: pertama الحفظ (menjaga), kedua زمان (zaman). Dalam daftar ini, asal pertama memberi hampir semua kata: menjaga, penjaga, pasukan pengawal, dan menjaga diri dari sesuatu. Ibnu Fāris juga membahas حريسة الجبل: menurutnya itu kambing yang kemalaman sebelum pulang ke kandangnya, seakan-akan ia dijaga di sana. Ia mengutip Abū ‘Ubaidah bahwa sebagian orang mengartikannya pencurian itu sendiri (حَرَسَ, mencuri), dan berkata bahwa bila itu sahih, arti tersebut dekat dengan bab ini karena pencuri mengamati sesuatu seakan menjaganya sampai ia dapat mengambilnya; tetapi tafsiran pertama ia nilai lebih sahih. Lane mencatat arti mencuri itu sebagai kiasan, dipakai secara ironis. Rincian asal kedua tidak ada di salinan Maqāyīs yang dipakai; kata tentang zaman dan usia panjang di bawah ini berdasarkan Wiktionary. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْحِفْظ',
		senses: ['menjaga', 'zaman'],
		quotes: [
			maqayis(2, 38, 'حرس', 'الحاء والراء والسين أصلان: أحدهما الحفظ والآخر زمان'),
			laneQuote('u_H0', 849, 'He guarded, kept, preserved, or took care of'),
			wiktQuote('hrs', 'حرس', 'related to guarding')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hrs-harasa',
			lemma: 'حَرَسَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjaga; memelihara',
			link: 'Arti dasarnya sesuai asal pertama menurut Ibnu Fāris, yaitu الحفظ. Lane mencatat contoh doa حَرَسَهُ اللَّهُ مِنَ البَلَاءِ, semoga Allah menjaganya dari bencana.',
			senseIndex: 0,
			sources: [L(849), verb('حرس-1'), maqayisRef(2, 38, 'حرس'), w],
			confidence: 'high'
		},
		{
			id: 'hrs-harasa-saraqa',
			lemma: 'حَرَسَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mencuri (terutama ternak di waktu malam)',
			link: 'Bentuk yang sama dengan حَرَسَ “menjaga”, tetapi dengan arti mencuri; Lane menandainya sebagai kiasan yang dipakai secara ironis. Ibnu Fāris berkata bahwa arti ini, bila sahih, dekat dengan bab ini, karena pencuri mengamati sesuatu seakan menjaganya sampai ia dapat mengambilnya; ia sendiri menilai tafsiran “yang dijaga” lebih sahih.',
			note: 'Kata yang sama dengan “menjaga”; bedakan dari konteks.',
			senseIndex: 0,
			sources: [L(849), verb('حرس-2'), maqayisRef(2, 38, 'حرس'), w],
			confidence: 'medium'
		},
		{
			id: 'hrs-ihtarasa',
			lemma: 'اِحْتَرَسَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berhati-hati terhadap; menjaga diri dari',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering memberi makna perbuatan yang kembali kepada pelakunya: menjaga dirinya. Lane mencatat arti menjaga diri terhadap seseorang, sepadan dengan تَحَفَّظَ مِنْهُ.',
			senseIndex: 0,
			sources: [L(852), verb('احترس-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hrs-hirasah',
			lemma: 'حِرَاسَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			verbForm: 1,
			glossId: 'penjagaan; pemeliharaan',
			link: 'Maṣdar dari حَرَسَ menurut Lane dan data kata kerja Wiktionary. Lane juga mencatat contoh أَدَامَ حِرَاسَتَهُ, semoga Allah terus menjaganya. Ada pula pendapat (Miṣbāḥ, dicatat Lane) bahwa حِرَاسَة adalah kata benda, bukan maṣdar.',
			kindEvidence: L(849),
			senseIndex: 0,
			sources: [L(849), L(856), verb('حرس-1'), w],
			confidence: 'high'
		},
		{
			id: 'hrs-ihtiras',
			lemma: 'اِحْتِرَاس',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'kewaspadaan; sikap berhati-hati',
			link: 'Maṣdar dari اِحْتَرَسَ menurut data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [verb('احترس-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hrs-haris',
			lemma: 'حَارِس',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penjaga; pengawal',
			link: 'Pelaku حَرَسَ: yang menjaga. Lane mencatat arti penjaga dan menambahkan bahwa kata ini juga dipakai secara ironis untuk pencuri.',
			senseIndex: 0,
			sources: [L(858), verb('حرس-1'), w],
			confidence: 'high'
		},
		{
			id: 'hrs-haras',
			lemma: 'حَرَس',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'para penjaga; pasukan pengawal',
			link: 'Menurut Lane, حَرَس dipakai sebagai kata kumpulan untuk para pengawal seorang penguasa. Ibnu Fāris menyebut الحرس sebagai الحُرَّاس. Wiktionary memberi arti “penjaga”.',
			kindEvidence: L(858),
			senseIndex: 0,
			sources: [L(858), maqayisRef(2, 38, 'حرس'), w],
			confidence: 'medium'
		},
		{
			id: 'hrs-harasiy',
			lemma: 'حَرَسِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعَلِيّ',
			glossId: 'seorang pengawal',
			link: 'Menurut Lane, حَرَسِيّ ialah bentuk satuan dari حَرَس, yaitu satu orang pengawal.',
			senseIndex: 0,
			sources: [L(855), L(858)],
			confidence: 'high'
		},
		{
			id: 'hrs-harisah',
			lemma: 'حَرِيسَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId:
				'yang dijaga; (kiasan) ternak yang dicuri di waktu malam; tembok batu untuk kandang ternak',
			link: 'Lane mencatat arti pertama “yang dijaga” dan arti kiasan benda curian, terutama kambing atau domba yang dicuri di gunung pada malam hari. Ibnu Fāris memberi dua tafsiran حريسة الجبل: kambing yang kemalaman di gunung seakan dijaga di sana (yang ia nilai lebih sahih), atau pencurian itu sendiri.',
			note: 'Pola فَعِيلَة bisa menjadi beberapa jenis kata. Lane (melalui TA) membacanya bermakna pasif, tetapi jenisnya tidak ditetapkan di sini.',
			senseIndex: 0,
			sources: [L(857), maqayisRef(2, 38, 'حرس'), maqayisRef(2, 39, 'حرس'), w],
			confidence: 'medium'
		},
		{
			id: 'hrs-muhtaras',
			lemma: 'مُحْتَرَس',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'yang diwaspadai; yang harus dijaga diri darinya',
			link: 'Lane menandainya sebagai pasif dari bentuk VIII. Lane mencatat peribahasa مُحْتَرَسٌ مِنْ مِثْلِهِ وَهُوَ حَارِسٌ: orang yang kita waspadai ternyata penjaga.',
			kindEvidence: L(859),
			senseIndex: 0,
			sources: [L(859), verb('احترس-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'hrs-mahrus',
			lemma: 'مَحْرُوس',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dijaga',
			link: 'Yang dikenai perbuatan حَرَسَ. Data kata kerja Wiktionary mendaftarkannya sebagai isim maf‘ūl. Ibnu Fāris mengutip penjelasan ahli bahasa bahwa الحريسة هي المحروسة.',
			senseIndex: 0,
			sources: [verb('حرس-1'), maqayisRef(2, 39, 'حرس')],
			confidence: 'medium'
		},
		{
			id: 'hrs-hars',
			lemma: 'حَرْس',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'zaman; masa',
			link: 'Ibnu Fāris menyebut zaman sebagai asal kedua akar ini; kata-katanya tidak dimuat di salinan Maqāyīs yang dipakai. Wiktionary mencatat حَرْس dengan arti “masa, zaman”.',
			note: 'Lane mencatat حَرْس hanya sebagai maṣdar “menjaga” dan “mencuri”. Arti “zaman” bersandar pada Wiktionary. Pola فَعْل bisa menjadi beberapa jenis kata.',
			senseIndex: 1,
			sources: [maqayisRef(2, 38, 'حرس'), w],
			confidence: 'low'
		},
		{
			id: 'hrs-harisa',
			lemma: 'حَرِسَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'berumur panjang',
			link: 'Data kata kerja Wiktionary mencatat arti berumur panjang untuk حَرِسَ. Kata ini dikaitkan dengan asal kedua (zaman) hanya berdasarkan arti itu; sumber tidak menjelaskan hubungannya.',
			senseIndex: 1,
			sources: [verb('حرس-3'), w],
			confidence: 'low'
		},
		{
			id: 'hrs-ahras',
			lemma: 'أَحْرَس',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'sangat tua',
			link: 'Wiktionary mencatat أَحْرَس dengan arti “sangat tua”, dan data kata kerjanya mendaftarkannya pada tempat isim fā‘il dari حَرِسَ, berumur panjang.',
			note: 'Pola أَفْعَل bisa isim tafḍīl atau ṣifah, jadi jenisnya belum ditentukan.',
			senseIndex: 1,
			sources: [verb('حرس-3'), w],
			confidence: 'low'
		}
	]
};
