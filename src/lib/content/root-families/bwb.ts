import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ub0', entry);

/**
 * ب و ب: pintu atau tempat masuk, dan penjaga pintu; pemakaian lanjutan menurut Lane: bab dan golongan.
 * Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema. Tidak ada halaman
 * Appendix Wiktionary: sumbernya Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const bwb: RootFamily = {
	root: 'بوب',
	slug: 'bwb',
	core: {
		short:
			'Pintu atau tempat masuk, dan penjaga pintu; pemakaian lanjutan menurut Lane: bab, jenis atau golongan.',
		id: 'Ibnu Fāris menyebut akar ب و ب sebagai satu asal, yaitu ucapan تَبَوَّبْتُ بَوَّابًا, “aku mengangkat penjaga pintu”. Ia menambahkan bahwa alif pada الباب berasal dari و. Lane mendaftarkan بَابٌ sebagai pintu, gerbang, atau tempat masuk, lalu mencatat pemakaian lanjutan yang ia tandai kiasan: sarana untuk mencapai sesuatu (satu ilmu menjadi “pintu” bagi ilmu lain), jenis atau ragam, dan bab dalam sebuah buku. Akar ini memberi contoh akar lemah (huruf tengah و): Lane menulis bahwa بَابٌ pada asalnya بَوَبٌ, sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Sumber akar ini hanya Lane, Maqāyīs, dan data kata kerja Wiktionary; Wiktionary tidak punya halaman akar untuk ب و ب. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَبَوَّبْتُ بَوَّابًا',
		quotes: [
			maqayis(1, 314, 'بوب', 'الباء والواو والباء أصل واحد، وهو قولك تبوبت بوابا، أي اتخذت بوابا'),
			laneQuote('ub0', 1999, 'A door; a gate; a place of entrance')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'bwb-baba',
			lemma: 'بَابَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjadi penjaga pintu bagi seseorang',
			link: 'Lane mencatat بَابَ لَهُ, aorist يَبُوبُ, dengan arti menjadi penjaga pintu atau penjaga gerbang bagi seseorang, misalnya bagi seorang sultan. Arti ini sejalan dengan kalimat asal akar menurut Ibnu Fāris (mengangkat penjaga pintu).',
			note: 'Hanya Lane yang mencatat kata kerja bentuk I ini; data kata kerja Wiktionary tidak memuatnya.',
			sources: [L(1996)],
			confidence: 'medium'
		},
		{
			id: 'bwb-bawwaba',
			lemma: 'بَوَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'membagi ke dalam bab atau golongan; menggolongkan; (Wiktionary juga) memasang pintu',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat arti membagi benda ke dalam أَبْوَاب (jenis, bab, atau bagian) dan بَوَّبَ المُؤَلِّفُ كِتَابَهُ, penulis membagi kitabnya ke dalam bab-bab, dan menandai arti itu sebagai kiasan dari بَابٌ. Data kata kerja Wiktionary mencatat memasang pintu, membagi ke dalam bab, dan menggolongkan.',
			sources: [L(1997), verb('بوب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'bwb-tabawwaba',
			lemma: 'تَبَوَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengambil seorang penjaga pintu untuk dirinya',
			link: 'Bentuk V (تَفَعَّلَ) di sini menyatakan mengambil sesuatu untuk diri sendiri. Lane mencatat تَبَوَّبَ بَوَّابًا, ia mengambil penjaga pintu bagi dirinya. Ibnu Fāris menjadikan kalimat yang sama (تبوبت بوابا, “aku mengangkat penjaga pintu”) sebagai asal akar ini.',
			sources: [L(1998), maqayisRef(1, 314, 'بوب')],
			confidence: 'high'
		},
		{
			id: 'bwb-tabwib',
			lemma: 'تَبْوِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pembagian ke dalam bab atau golongan; penggolongan',
			link: 'Maṣdar dari بَوَّبَ menurut data kata kerja Wiktionary. Artinya mengikuti arti kata kerja itu.',
			sources: [verb('بوب-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'bwb-bab',
			lemma: 'بَاب',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'pintu; gerbang; tempat masuk; bab; golongan atau ragam',
			link: 'Lane menulis bahwa بَابٌ pada asalnya بَوَبٌ, dengan arti pokok pintu, gerbang, atau tempat masuk, serta benda yang menutupnya. Lane lalu mencatat pemakaian kiasan: sarana untuk mencapai sesuatu, jenis atau ragam, dan bab dalam sebuah buku (jamaknya أَبْوَاب). Ibnu Fāris menyebut bahwa alif pada الباب berasal dari و.',
			kindEvidence: L(1999),
			note: 'Lane menyebut wazan asalnya فَعَلٌ dan memberi arti kata benda; jenisnya dipilih dari kandidat pola berdasarkan arti itu. Jamaknya أَبْوَاب menurut Lane.',
			sources: [L(1999), maqayisRef(1, 314, 'بوب')],
			confidence: 'high'
		},
		{
			id: 'bwb-babah',
			lemma: 'بَابَة',
			kind: 'belum-ditentukan',
			glossId: 'cara; corak; macam',
			link: 'Lane mencatatnya sebagai kiasan: cara atau corak (padanan وَجْهٌ), dan menyebut bahwa بَابٌ punya arti yang serupa, “mungkin sama”. Lane juga mencatat بَابَاتُ الكِتَابِ, garis-garis tulisan sebuah buku atau bab-babnya.',
			note: 'Lane tidak menyebut wazan atau jenis kata ini, jadi keduanya dibiarkan belum ditentukan.',
			sources: [L(2000)],
			confidence: 'medium'
		},
		{
			id: 'bwb-biwabah',
			lemma: 'بِوَابَة',
			kind: 'isim-jamid',
			pattern: 'فِعَالَة',
			glossId: 'jabatan atau pekerjaan penjaga pintu',
			link: 'Lane mencatatnya sebagai jabatan atau pekerjaan penjaga pintu. Pada entri kata kerja بَابَ لَهُ, Lane menyebutnya bukan maṣdar dalam arti sebenarnya, melainkan kata benda (subst.), sehingga huruf و tidak berubah menjadi ي.',
			kindEvidence: L(1996),
			note: 'Lane menulis bahwa بِوَابَة adalah maṣdar-semu “bila ada kata kerja demikian”; jenisnya mengikuti keterangan Lane bahwa ia kata benda.',
			sources: [L(2002), L(1996)],
			confidence: 'medium'
		},
		{
			id: 'bwb-bawwab',
			lemma: 'بَوَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'penjaga pintu; penjaga gerbang',
			link: 'Pola فَعَّال menyatakan pelaku yang tetap atau berulang pada suatu pekerjaan. Lane mencatat arti penjaga pintu atau penjaga gerbang. Ibnu Fāris memakai kata ini dalam kalimat asal akar (تبوبت بوابا).',
			sources: [L(2003), maqayisRef(1, 314, 'بوب')],
			confidence: 'high'
		},
		{
			id: 'bwb-mubawwab',
			lemma: 'مُبَوَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dibagi ke dalam bab; tersusun menurut bab',
			link: 'Yang dikenai perbuatan بَوَّبَ menurut data kata kerja Wiktionary. Lane mencatat كِتَابٌ مُبَوَّبٌ, buku yang dibagi ke dalam bab-bab, dan أَبْوَابٌ مُبَوَّبَةٌ, jenis atau bab yang tersusun rapi; Lane menandai arti itu sebagai kiasan.',
			kindEvidence: verb('بوب-II-1', true),
			note: 'Pola مُفَعَّل punya beberapa kemungkinan jenis; jenis ini dipilih dari data kata kerja Wiktionary yang mendaftarkannya sebagai isim maf‘ūl.',
			sources: [L(2004), verb('بوب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'bwb-baubah',
			lemma: 'بَوْبَاة',
			kind: 'belum-ditentukan',
			glossId: 'gurun; padang tandus tanpa air',
			link: 'Lane mencatat arti gurun, atau gurun yang tidak berair (padanan فَلَاةٌ). Ibnu Fāris hanya menyebutnya sebagai nama tempat (مكان) dan mengutip satu bait al-Mutalammis. Tidak ada dari kedua sumber itu yang menjelaskan hubungan arti ini dengan pintu.',
			note: 'Dimasukkan karena Ibnu Fāris dan Lane menyebutnya di bawah akar ini; hubungannya dengan makna inti tidak dinyatakan oleh sumber.',
			sources: [L(2001), maqayisRef(1, 314, 'بوب')],
			confidence: 'low'
		}
	]
};
