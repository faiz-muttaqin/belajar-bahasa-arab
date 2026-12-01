import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ghfr', 'غفر');
const L = (entry: number) => lane('ug0', entry);

/** غ ف ر: menutup, menyelubungi; dari situ ampunan (dosa yang ditutup). */
export const ghfr: RootFamily = {
	root: 'غفر',
	slug: 'ghfr',
	core: {
		short: 'Menutup dan menyelubungi; dari situ ampunan, yaitu dosa yang ditutup.',
		id: 'Makna inti akar غ ف ر adalah menutup atau menyelubungi. Ibnu Fāris menyebut bagian terbesar bab ini berkisar pada ستر (menutup), lalu mencatat beberapa kata yang menyimpang darinya. Lane menyebut “menutup” sebagai makna utama kata kerja غَفَرَ. Makna “mengampuni” dibaca sebagai pemakaian kiasan: dosa yang ditutup tidak lagi tampak dan tidak ditagih. Pembacaan ini adalah asosiasi makna menurut kitab-kitab itu, bukan klaim sejarah bahasa.',
		keyAr: 'السَّتْر',
		quotes: [
			maqayis(
				4,
				384,
				'غفر',
				'الغين والفاء والراء عظم بابه الستر، ثم يشذ عنه ما يذكر. فالغفر: الستر.'
			),
			laneQuote('ug0', 841, 'He covered, veiled, concealed, or hid, it'),
			wiktQuote('ghfr', 'غفر', 'related to covering, concealing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ghfr-ghafara',
			lemma: 'غَفَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menutup; mengampuni (dosa)',
			link: 'Arti dasarnya menutup sesuatu. Dipakai untuk dosa, kata kerja ini berarti menutup dosa itu, yaitu mengampuninya.',
			sources: [L(841), verb('غفر-2'), verb('غفر-1'), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-istaghfara',
			lemma: 'اِسْتَغْفَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memohon ampunan',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya bermakna meminta. Di sini yang diminta adalah agar dosa ditutup atau diampuni.',
			sources: [L(847), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-ghafr',
			lemma: 'غَفْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'menutup; mengampuni (kata benda dari perbuatan)',
			link: 'Kata benda dari perbuatan غَفَرَ: perbuatan menutup, dan dalam pemakaian dosa, mengampuni.',
			kindEvidence: L(841),
			sources: [L(841), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-maghfirah',
			lemma: 'مَغْفِرَة',
			kind: 'masdar',
			pattern: 'مَفْعِلَة',
			glossId: 'ampunan',
			link: 'Hasil dari perbuatan menutup dosa: ampunan. Lane mencatatnya sebagai kata benda dari غَفَرَ لَهُ ذَنْبَهُ.',
			kindEvidence: L(841),
			sources: [L(841), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-ghufran',
			lemma: 'غُفْرَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId: 'ampunan',
			link: 'Kata benda dari perbuatan yang sama dengan مَغْفِرَة: dosa yang ditutup.',
			kindEvidence: L(841),
			sources: [L(841), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-istighfar',
			lemma: 'اِسْتِغْفَار',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'permohonan ampunan',
			link: 'Kata benda dari اِسْتَغْفَرَ: perbuatan meminta agar dosa ditutup.',
			awaitsUstadz: true,
			sources: [L(847), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-ghafir',
			lemma: 'غَافِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang menutup dan mengampuni',
			link: 'Pelaku perbuatan غَفَرَ: yang menutup dosa.',
			awaitsUstadz: true,
			sources: [L(865), verb('غفر-1')],
			confidence: 'high'
		},
		{
			id: 'ghfr-maghfur',
			lemma: 'مَغْفُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diampuni; yang ditutup dosanya',
			link: 'Yang dikenai perbuatan غَفَرَ: orang atau dosa yang ditutup. Kata مُغْفُور (dengan ُ di awal) di Lane berarti getah pohon, kata lain.',
			sources: [verb('غفر-1'), w],
			confidence: 'medium'
		},
		{
			id: 'ghfr-ghaffar',
			lemma: 'غَفَّار',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'sangat pengampun; berulang kali mengampuni',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane menyebutnya sifat yang bersifat intensif untuk Allah: banyak menutup dan mengampuni dosa.',
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(865), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-ghafur',
			lemma: 'غَفُور',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'Maha Pengampun; sangat pengampun',
			link: 'Pola فَعُول termasuk bentuk intensif. Lane menyebut غَفُور dan غَفَّار sebagai bentuk intensif dari غَافِر.',
			kindEvidence: L(865),
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(865), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-mighfar',
			lemma: 'مِغْفَر',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'penutup kepala yang dipakai di bawah atau pada helm',
			link: 'Pola مِفْعَل menamai alat. Alat ini menutup kepala dan leher prajurit.',
			sources: [L(870), w],
			confidence: 'high'
		},
		{
			id: 'ghfr-ghifarah',
			lemma: 'غِفَارَة',
			kind: 'isim-jamid',
			pattern: 'فِعَالَة',
			glossId: 'secarik kain penutup kepala',
			link: 'Nama benda: secarik kain yang dipakai menutup kepala atau bagian kerudung. Lane juga mencatatnya sebagai nama lain مِغْفَر.',
			kindEvidence: L(861),
			sources: [L(861), w],
			confidence: 'medium'
		},
		{
			id: 'ghfr-ghuffarah',
			lemma: 'غُفَّارَة',
			kind: 'isim-jamid',
			pattern: 'فُعَّالَة',
			glossEn: 'coat, mantle',
			link: 'Nama pakaian penutup tubuh. Hubungannya dengan makna inti (menutup) disebut oleh Wiktionary hanya dengan menaruhnya dalam daftar akar ini.',
			kindEvidence: w,
			sources: [w],
			confidence: 'low'
		},
		{
			id: 'ghfr-ghufrah',
			lemma: 'غُفْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'penutup; sesuatu yang dipakai untuk menutup',
			link: 'Lane menerangkannya langsung sebagai “a cover”. Jenisnya (kata benda perbuatan atau nama benda) belum ditentukan.',
			sources: [L(855), w],
			confidence: 'medium'
		},
		{
			id: 'ghfr-ghafar',
			lemma: 'غَفَر',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'bulu halus yang menutupi kulit atau permukaan',
			link: 'Nama benda: bulu halus. Ibnu Fāris memasukkan kata serupa, bulu halus pada kain, ke dalam bab “menutup” karena bulu itu menutupi permukaan kain.',
			kindEvidence: L(853),
			sources: [L(853), maqayisRef(4, 384, 'غفر'), w],
			confidence: 'medium'
		}
	]
};
