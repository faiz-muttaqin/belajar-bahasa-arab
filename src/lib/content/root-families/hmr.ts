import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hmr', 'حمر');
const L = (entry: number) => lane('u_H0', entry);
const M = (page: number) => maqayisRef(2, page, 'حمر');

/**
 * ح م ر: warna merah. Ibnu Fāris menganggapnya satu asal, tetapi membolehkan dipisah menjadi dua:
 * merah, dan jenis hewan (keledai). Cabang diberi nomor asal.
 */
export const hmr: RootFamily = {
	root: 'حمر',
	slug: 'hmr',
	core: {
		short: 'Warna merah; Ibnu Fāris membolehkan satu asal lagi, yaitu keledai.',
		id: 'Ibnu Fāris menulis bahwa ح م ر adalah satu asal “menurut saya”, yaitu yang dikenal sebagai الحُمْرَة (kemerahan), tetapi boleh dijadikan dua asal: yang pertama itu, dan yang kedua جِنْس مِنَ الدَّوَابّ (sejenis hewan), yaitu الحِمَار (keledai). Dari asal pertama ia mencatat الحُمْرَة فِي الأَلْوَان, lalu ungkapan yang memakai kemerahan untuk menyatakan kehebatan (الشِّدَّة): مَوْتٌ أَحْمَر (kematian yang dahsyat), سَنَةٌ حَمْرَاء (tahun yang berat), dan حَمَارَّة untuk terik musim panas. Ia menjelaskan hal ini dengan kebiasaan penutur menyebut sesuatu dengan kemerahan bila mereka melebih-lebihkan sifatnya. Wiktionary hanya mencatat “terkait warna merah”, dan memasukkan حِمَار dalam daftar kata turunan. Lane menyusun arti kata kerja dasar dengan banyak arti lain, misalnya “mengupas tali kulit”, yang tidak dibahas Ibnu Fāris sebagai kata kerja (ia hanya menyebut hujan lebat yang mengupas tanah, غَيْث حِمِرّ, sebagai bentuk mubālaghah) dan tidak dimasukkan ke cabang di bawah. Cabang diberi nomor asal; kata dari asal kedua tidak dibaca sebagai turunan “merah”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الحُمْرَة فِي الأَلْوَان',
		senses: ['merah (الحُمْرَة)', 'keledai (الحِمَار)'],
		quotes: [
			maqayis(2, 101, 'حمر', 'الحاء والميم والراء أصل واحد عندي، وهو من الذي يعرف بالحمرة'),
			maqayis(2, 102, 'حمر', 'وأما الأصل الثاني فالحمار معروف'),
			laneQuote('u_H0', 2386, 'a well-known colour'),
			wiktQuote('hmr', 'حمر', 'Related to the color red.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hmr-ihmarra',
			lemma: 'اِحْمَرَّ',
			kind: 'fiil',
			pattern: 'اِفْعَلَّ',
			verbForm: 9,
			glossId: 'menjadi merah',
			link: 'Bentuk IX (اِفْعَلَّ) dipakai untuk menjadi berwarna atau bercacat tertentu: menjadi merah. Lane mencatat “ia menjadi merah” dengan maṣdar اِحْمِرَار. Lane dan Ibnu Fāris juga mencatat ungkapan اِحْمَرَّ البَأْسُ, “perang menjadi dahsyat”.',
			senseIndex: 0,
			sources: [L(2381), M(101), w],
			confidence: 'high'
		},
		{
			id: 'hmr-hammara',
			lemma: 'حَمَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memerahkan; mewarnai merah',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat merah. Lane mencatat “ia mewarnai sesuatu dengan warna merah” (menurut Msb), dengan maṣdar تَحْمِير. Data kata kerja Wiktionary juga mencatat arti “menyangrai” dan “menggoreng”.',
			senseIndex: 0,
			sources: [L(2377), verb('حمر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hmr-istahmara',
			lemma: 'اِسْتَحْمَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap seseorang seperti keledai (mudah ditipu)',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan menganggap sesuatu demikian. Data kata kerja Wiktionary mencatat arti “menyamakan dengan keledai”, jadi terkait dengan asal kedua, الحِمَار. Hanya satu sumber yang dikutip.',
			senseIndex: 1,
			sources: [verb('استحمر-X-1', true), w],
			confidence: 'low'
		},
		{
			id: 'hmr-ihmirar',
			lemma: 'اِحْمِرَار',
			kind: 'masdar',
			verbForm: 9,
			glossId: 'perihal menjadi merah; kemerahan',
			link: 'Maṣdar dari اِحْمَرَّ. Lane mencatatnya sebagai maṣdar bentuk IX itu. Wazannya اِفْعِلَال; jenisnya ditetapkan dari keterangan Lane itu.',
			kindEvidence: L(2381),
			senseIndex: 0,
			sources: [L(2381), w],
			confidence: 'high'
		},
		{
			id: 'hmr-muhmarr',
			lemma: 'مُحْمَرّ',
			kind: 'belum-ditentukan',
			pattern: 'مُفْعَلّ',
			verbForm: 9,
			glossId: 'yang menjadi merah; kemerah-merahan',
			link: 'Bentuk turunan dari اِحْمَرَّ yang dipakai pelajaran. Halaman Wiktionary mencantumkan bentuk IX pada baris ar-verb forms, tetapi tidak menuliskan kata ini secara terpisah; artinya disimpulkan dari اِحْمَرَّ, dan tidak ada sumber yang dipegang proyek yang menuliskan kata ini. Pengklasifikasi proyek belum mengenal pola مُفْعَلّ, sehingga jenisnya belum ditetapkan.',
			senseIndex: 0,
			sources: [wikt('hmr', 'حمر', 'baris ar-verb forms, bentuk IX')],
			confidence: 'low'
		},
		{
			id: 'hmr-muhammar',
			lemma: 'مُحَمَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dimerahkan; yang diwarnai merah',
			link: 'Yang dikenai perbuatan حَمَّرَ: yang dibuat merah. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk II, dan halaman akar mendaftarkannya sebagai kata sifat.',
			kindEvidence: verb('حمر-II-1', true),
			senseIndex: 0,
			sources: [verb('حمر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hmr-humrah',
			lemma: 'حُمْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kemerahan; warna merah',
			link: 'Inti asal pertama. Ibnu Fāris menulis الحُمْرَة فِي الأَلْوَان وَهِيَ مَعْرُوفَة, “kemerahan dalam warna, dan itu dikenal”. Lane mencatatnya sebagai warna yang dikenal, warna sesuatu yang disebut أَحْمَر, dan juga nama penyakit yang membuat bagian tubuh menjadi merah. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(2386), M(101), w],
			confidence: 'high'
		},
		{
			id: 'hmr-ahmar',
			lemma: 'أَحْمَر',
			kind: 'sifah-musyabbahah',
			pattern: 'أَفْعَل',
			glossId: 'merah; (tentang orang) berkulit putih',
			link: 'Sifat sesuatu yang berwarna merah, dengan bentuk perempuan حَمْرَاء. Ibnu Fāris menulis رَجُلٌ أَحْمَر dan membedakan jamak أَحَامِر (sebagai nama) dari حُمْر (sebagai sifat warna). Lane mencatat “merah, juga cokelat atau semacamnya” dan, untuk manusia, “putih (kulitnya)”. Jenisnya dipilih dari kandidat pola berdasarkan arti warna itu.',
			kindEvidence: L(2408),
			senseIndex: 0,
			sources: [L(2408), M(101), w],
			confidence: 'high'
		},
		{
			id: 'hmr-hamra',
			lemma: 'حَمْرَاء',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعْلَاء',
			glossId: 'merah (bentuk perempuan); juga: orang non-Arab; terik musim panas',
			link: 'Menurut Lane, حَمْرَاء adalah bentuk perempuan أَحْمَر. Ibnu Fāris mencatat الحَمْرَاء sebagai sebutan orang non-Arab dan menjelaskannya dengan keterangan bahwa الشُّقْرَة (warna pirang kemerahan) paling dominan pada mereka. Lane juga mencatat arti “terik panas musim panas”. Jenisnya dari keterangan Lane sebagai bentuk perempuan.',
			kindEvidence: L(2408),
			senseIndex: 0,
			sources: [L(2388), L(2408), L(2401), M(101), w],
			confidence: 'medium'
		},
		{
			id: 'hmr-hamarrah',
			lemma: 'حَمَارَّة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَّة',
			glossId: 'terik panas musim panas',
			link: 'Pemakaian kemerahan untuk menyatakan kehebatan sesuatu. Ibnu Fāris menulis bahwa untuk terik musim panas orang berkata حَمَارَّة, dan alasannya, menurutnya, adalah kebiasaan menyebut sesuatu dengan kemerahan bila melebih-lebihkan sifatnya. Lane mencatatnya sebagai “intensitas panas musim panas” dan bentuk yang jarang. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(2401), M(101)],
			confidence: 'medium'
		},
		{
			id: 'hmr-himar',
			lemma: 'حِمَار',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'keledai',
			link: 'Asal kedua menurut Ibnu Fāris, yang menulis الحِمَار مَعْرُوف dan mencatat jamak حَمِير, حُمُر, dan حُمُرَات. Lane mencatatnya sebagai hewan berkaki empat yang dikenal, baik yang jinak maupun yang liar. Kata ini dibaca terpisah dari makna “merah”. Wiktionary memasukkannya dalam daftar turunan akar.',
			kindEvidence: L(2391),
			senseIndex: 1,
			sources: [L(2391), M(102), w],
			confidence: 'high'
		},
		{
			id: 'hmr-himarah',
			lemma: 'حِمَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId:
				'keledai betina; batu besar; batu-batu yang ditegakkan di sekeliling kolam atau tempat pengintaian pemburu',
			link: 'Ibnu Fāris menulis الحِمَارَة: حِجَارَة تُنْصَبُ حَوْلَ البَيْتِ, jamaknya حَمَائِر, setelah menyebut الحِمَار sebagai sesuatu yang dipasang di sekeliling kolam agar airnya tidak mengalir keluar, tanpa menjelaskan hubungannya dengan arti hewan. Lane mencatat arti “batu besar” dan “batu yang ditegakkan di sekeliling kolam”, dan menyebut arti betina dari حِمَار. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 1,
			sources: [L(2394), L(2391), maqayisRef(2, 103, 'حمر'), M(102), w],
			confidence: 'low'
		},
		{
			id: 'hmr-tahmir',
			lemma: 'تَحْمِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemerahan; pewarnaan merah',
			link: 'Maṣdar dari حَمَّرَ. Lane mencatat تَحْمِير sebagai maṣdar حَمَّرَ, dan sebagai kata benda untuk jenis penyamakan kulit yang buruk.',
			senseIndex: 0,
			sources: [L(2377), L(2410), verb('حمر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hmr-ihmarra-xi',
			lemma: 'اِحْمَارَّ',
			kind: 'fiil',
			pattern: 'اِفْعَالَّ',
			glossId: 'menjadi merah; menurut satu pendapat: merah sementara, tidak menetap',
			link: 'Lane mencatat اِحْمَارَّ sebagai padanan اِحْمَرَّ, tetapi menurut satu pendapat yang ia kutip, اِحْمَرَّ berarti merah terus-menerus sedangkan اِحْمَارَّ merah sesaat, misalnya “sebentar merah, sebentar kuning”. Ini bentuk XI (اِفْعَالَّ), di luar bentuk 1 sampai 10 yang dipakai data ini, sehingga nomor bentuk tidak diisi.',
			kindEvidence: L(2381),
			senseIndex: 0,
			sources: [L(2381), L(2382), w],
			confidence: 'medium'
		}
	]
};
