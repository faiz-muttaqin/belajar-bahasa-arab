import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qdy', 'قضي');
/** Hanya salinan uq1.xml yang disimpan untuk akar ini; Lane menulis akarnya قضى. */
const L = (entry: number) => lane('uq1', entry);
const M = maqayisRef(5, 99, 'قضي');

/**
 * ق ض ي: menuntaskan dan memutuskan. Akar lemah (huruf akhir ي): pola ditulis eksplisit hanya
 * bila yakin, tidak dibaca dari lema. Data kata kerja Wiktionary untuk akar ini memuat bentuk akar
 * lain (قاض-1 dan قوض dari ق و ض, قايض dari ق ي ض, أقض dan انقض dari ق ض ض); itu tidak dipakai di sini.
 * Kata keagamaan (قَضَاء، قَضَى) dijelaskan secara bahasa saja.
 */
export const qdy: RootFamily = {
	root: 'قضي',
	slug: 'qdy',
	core: {
		short:
			'Menuntaskan: menyelesaikan dan memutuskan suatu perkara dengan kokoh; dari situ putusan, hakim, dan menuntut hak.',
		id: 'Ibnu Fāris menyebut akar ق ض dengan huruf lemah (ق ض ي) sebagai asal yang sahih yang menunjukkan إحكام أمر وإتقانه وإنفاذه لجهته, mengokohkan suatu perkara, menyempurnakannya, dan melaksanakannya sampai ke arahnya. Dari situ ia menyebut القضاء sebagai الحكم, putusan, dan القاضي sebagai orang yang menetapkan dan melaksanakan putusan. Ia menambahkan bahwa المنية, kematian, dinamai قضاء karena merupakan urusan yang dilaksanakan atas manusia dan makhluk lain. Ia menutup entri dengan catatan bahwa bila kata dihamzahkan, maknanya berubah, misalnya القضأة, cacat. Lane (yang menulis akarnya قضى) mengutip Bayḍāwī: makna asal قَضَى adalah menyelesaikan sesuatu sampai tuntas, dengan ucapan atau dengan perbuatan. Wiktionary hanya menulis bahwa akar ini terkait “acquittal”, yang bisa berarti pembebasan dari tuntutan atau penunaian kewajiban. Dari situ bercabang memutuskan, hakim, perkara, melaksanakan, dan menuntut sesuatu yang menjadi hak. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِحْكَامُ أَمْرٍ وَإِتْقَانُهُ وَإِنْفَاذُهُ',
		quotes: [
			maqayis(
				5,
				99,
				'قضي',
				'القاف والضاد والحرف المعتل أصل صحيح يدل على إحكام أمر وإتقانه وإنفاذه'
			),
			laneQuote('uq1', 205, 'He finished a thing entirely, by word, or by deed.'),
			maqayis(5, 100, 'قضي', 'القضأة: العيب'),
			wiktQuote('qdy', 'قضي', 'related to acquittal')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qdy-qada',
			lemma: 'قَضَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menyelesaikan; memutuskan; menetapkan; mengadili; menunaikan',
			link: 'Kata kerja dasar akar ini. Lane mengutip Bayḍāwī: makna asalnya menyelesaikan sesuatu sampai tuntas, dengan ucapan atau perbuatan; Lane menambahkan dalam kurung siku bahwa ia berarti memutuskan, menetapkan, atau mengadili. Lane juga mencatat قَضَى عَلَيْهِ, menghakimi atau memutuskan atas seseorang (menurut Tāj al-‘Arūs), dan قَضَى, mencapai keperluannya (menurut Miṣbāḥ). Data kata kerja Wiktionary mencatat arti memutuskan, menetapkan, memerintahkan, dan menjatuhkan vonis; halaman akar Wiktionary juga mencatat menunaikan dan melunasi.',
			sources: [L(205), M, verb('قضى-1'), w],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Lane mengutip penggunaan Al-Qur’an dan ibadah untuk kata ini; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'qdy-qadaa',
			lemma: 'قَضَاء',
			kind: 'masdar',
			pattern: 'فَعَال',
			verbForm: 1,
			glossId: 'putusan; ketetapan; peradilan',
			link: 'Maṣdar قَضَى. Ibnu Fāris menyebut والقضاء: الحكم, putusan; ia juga menyebut kematian dinamai قضاء karena merupakan urusan yang dilaksanakan atas manusia. Lane mencatat قَضَاء sebagai istilah hukum yang berlawanan dengan أَدَاء, juga sebagai ketetapan, peraturan, atau putusan hakim, dan sebagai pelaksanaan jabatan hakim. Data kata kerja dan halaman akar Wiktionary mendaftarkannya sebagai maṣdar kata kerja dasar.',
			kindEvidence: verb('قضى-1'),
			sources: [L(212), M, verb('قضى-1'), wikt('qdy', 'قضي', 'bagian ar-verb forms, I-vn-head')],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Kata ini juga muncul dalam ungkapan keagamaan (misalnya qaḍā’ dan qadar); di sini hanya arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'qdy-qaadin',
			lemma: 'قَاضٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'hakim; yang memutuskan',
			link: 'Pelaku قَضَى. Ibnu Fāris menyebut ولذلك سمي القاضي قاضيا, karena itu hakim disebut قاضي, sebab ia menetapkan putusan dan melaksanakannya. Data kata kerja Wiktionary mencatat قَاضٍ sebagai partisip aktif.',
			kindEvidence: verb('قضى-1'),
			sources: [M, verb('قضى-1')],
			confidence: 'high'
		},
		{
			id: 'qdy-maqdiyy',
			lemma: 'مَقْضِيّ',
			kind: 'isim-maful',
			glossId: 'yang diputuskan; yang ditetapkan',
			link: 'Yang dikenai perbuatan قَضَى. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif kata kerja dasar.',
			kindEvidence: verb('قضى-1'),
			sources: [verb('قضى-1')],
			confidence: 'medium'
		},
		{
			id: 'qdy-qadiyyah',
			lemma: 'قَضِيَّة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'perkara; urusan; kasus; (logika) proposisi',
			link: 'Lane mencatat قَضِيَّة sebagai urusan, perkara, atau kejadian, dan menyatakan bahwa arti ini dikenal tetapi tidak ia temukan dalam tulisan klasik atau kamus mana pun, kecuali tersirat dalam penjelasan; juga sebagai perkara hukum, sebagai aturan umum (قَضِيَّة كُلِّيَّة), dan dalam logika sebagai proposisi. Wiktionary mencatat arti perkara. Sumber tidak menjelaskan hubungannya dengan makna memutuskan.',
			sources: [L(213), w],
			confidence: 'medium',
			note: 'Jenis belum ditentukan karena pola فَعِيلَة ambigu dan sumber tidak menetapkannya.'
		},
		{
			id: 'qdy-qaddaa',
			lemma: 'قَضَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'melaksanakan; menunaikan; menyelesaikan',
			link: 'Bentuk II. Data kata kerja Wiktionary mencatat arti melaksanakan, menunaikan, dan menyelesaikan; halaman akar Wiktionary mencatat bentuk II dengan arti melaksanakan.',
			sources: [verb('قضى-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qdy-qaada',
			lemma: 'قَاضَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menggugat; membawa ke hadapan hakim',
			link: 'Bentuk III. Lane mencatat قَاضَاهُ sebagai membawanya ke hadapan hakim (menurut Tāj al-‘Arūs). Data kata kerja Wiktionary mencatat arti menggugat dan membawa ke pengadilan.',
			sources: [L(206), verb('قاضى-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdy-muqadaah',
			lemma: 'مُقَاضَاة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'gugatan; hal membawa ke pengadilan',
			link: 'Maṣdar قَاضَى menurut data kata kerja Wiktionary; halaman akar Wiktionary menulisnya sebagai maṣdar bentuk III.',
			sources: [verb('قاضى-III-1', true), wikt('qdy', 'قضي', 'bagian ar-verb forms, III-vn-head')],
			confidence: 'medium'
		},
		{
			id: 'qdy-taqaddaa',
			lemma: 'تَقَضَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berlalu; habis; terlaksana',
			link: 'Bentuk V. Lane mencatat تقضّى sebagai bentuk lain اِنْقَضَى: berlalu, berakhir, atau terputus (menurut Qāmūs dan Tāj al-‘Arūs). Data kata kerja Wiktionary mencatat arti terlaksana dan berlalu.',
			sources: [L(209), verb('تقضى-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdy-inqada',
			lemma: 'اِنْقَضَى',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'berlalu; berakhir; habis',
			link: 'Bentuk VII. Lane mencatat اِنْقَضَى sebagai berlalu, berakhir, atau terputus (menurut Qāmūs dan Tāj al-‘Arūs). Data kata kerja Wiktionary mencatat arti berakhir dan berlalu; halaman akar Wiktionary menulis bentuk VII dengan arti menjadi selesai atau habis.',
			sources: [L(209), verb('انقضى-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdy-taqada',
			lemma: 'تَقَاضَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'menagih; menuntut pembayaran; berperkara',
			link: 'Bentuk VI. Lane mencatat تَقَاضَاهُ الدَّيْنَ sebagai menerima utang itu darinya (menurut Muḥkam dan Qāmūs). Di entri bentuk X Lane mencatat تَقَاضَيْتُهُ دَيْنِي, aku menagih piutangku kepadanya (menurut Mughrib). Data kata kerja Wiktionary mencatat arti berperkara melawan seseorang, serta menuntut atau menerima pembayaran, terutama upah atau uang yang terutang.',
			sources: [L(208), L(211), verb('تقاضى-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdy-iqtada',
			lemma: 'اِقْتَضَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menuntut; mensyaratkan; menuntut hak',
			link: 'Bentuk VIII. Lane mencatat اِقْتَضَى كَذَا sebagai mensyaratkan atau menuntut hal itu, termasuk menuntut kesimpulan atau akibatnya, dan اِقْتَضَاهُ حَقَّهُ, menuntut haknya darinya (menurut Muqaddimat al-Adab), serta اِقْتَضَيْتُ مِنْهُ حَقِّي, mengambil atau menerima hakku darinya (menurut Mughrib dan Miṣbāḥ). Data kata kerja Wiktionary mencatat arti menuntut dan mensyaratkan.',
			sources: [L(210), verb('اقتضى-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdy-muqtada',
			lemma: 'مُقْتَضَى',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'yang dituntut; tuntutan; apa yang ditunjukkan oleh suatu ungkapan',
			link: 'Yang dikenai perbuatan اِقْتَضَى menurut data kata kerja Wiktionary, yang mencatatnya sebagai partisip pasif bentuk VIII. Lane, dalam kurung siku sebagai keterangannya sendiri, mengartikan مُقْتَضَى sebagai tuntutan atau keharusan, dan mencatat مُقْتَضَى اللَّفْظِ sebagai apa yang ditunjukkan oleh suatu kata atau ungkapan (menurut al-Fārābī dan Miṣbāḥ).',
			kindEvidence: verb('اقتضى-VIII-1', true),
			sources: [L(214), verb('اقتضى-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qdy-iqtidaa',
			lemma: 'اِقْتِضَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'tuntutan; hal menuntut atau mensyaratkan',
			link: 'Maṣdar اِقْتَضَى menurut data kata kerja Wiktionary.',
			sources: [verb('اقتضى-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qdy-inqidaa',
			lemma: 'اِنْقِضَاء',
			kind: 'masdar',
			pattern: 'اِنْفِعَال',
			verbForm: 7,
			glossId: 'berlalunya; berakhirnya',
			link: 'Maṣdar اِنْقَضَى menurut data kata kerja Wiktionary.',
			sources: [verb('انقضى-VII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qdy-istaqda',
			lemma: 'اِسْتَقْضَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menuntut pembayaran haknya; menagih',
			link: 'Bentuk X. Lane mencatat اِسْتَقْضَيْتُهُ, aku menuntutnya menunaikan hakku atau piutangku (menurut Miṣbāḥ dan Qāmūs). Data kata kerja Wiktionary mencatat arti menuntut dan mengklaim.',
			sources: [L(211), verb('استقضى-X-1', true), w],
			confidence: 'high',
			note: 'Salinan Lane menulis اِسْتَقْضَيْتَهُ; artinya menunjukkan bacaan اِسْتَقْضَيْتُهُ.'
		}
	]
};
