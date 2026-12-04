import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ub0', entry);

/**
 * ب ي ت: tempat bernaung, tempat kembali, dan tempat berhimpun; dari situ rumah, bermalam, dan
 * perbuatan pada malam hari. Akar lemah (huruf tengah ي): pola ditulis eksplisit, tidak dibaca dari
 * lema. Tidak ada halaman Appendix Wiktionary: sumbernya Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const byt: RootFamily = {
	root: 'بيت',
	slug: 'byt',
	core: {
		short:
			'Tempat bernaung dan berhimpun; dari situ rumah, bermalam, dan perbuatan pada malam hari.',
		id: 'Ibnu Fāris menyebut akar ب ي ت sebagai satu asal, yaitu المأوى والمآب ومجمع الشمل: tempat bernaung, tempat kembali, dan tempat berhimpun. Dari asal itu ia menyebut بَيْت (rumah), بَيْت الشِّعْر (bait syair, disebut بيت secara perumpamaan karena menghimpun kata, huruf, dan makna menurut syarat tertentu, yaitu wazan), keluarga tanggungan seseorang dan orang-orang yang ia bermalam di tempat mereka, serta perbuatan yang bertalian dengan malam seperti بيّت الأمر (merencanakan sesuatu pada malam hari) dan البيات والتبييت (mendatangi musuh pada malam hari). Lane membuka entri dengan kata kerja بَاتَ, melewati atau memasuki malam, sebelum بَيْتٌ, kemah atau rumah. Akar ini memberi contoh akar lemah (huruf tengah ي): ي tampak pada بَيْت tetapi menjadi alif pada بَاتَ, sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Wiktionary tidak punya halaman akar untuk ب ي ت. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'المَأْوَى وَالمَآبُ وَمَجْمَعُ الشَّمْلِ',
		quotes: [
			maqayis(1, 324, 'بيت', 'الباء والياء والتاء أصل واحد، وهو المأوى والمآب ومجمع الشمل.'),
			laneQuote('ub0', 2106, 'A tent; properly, having more than one pole')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'byt-bata',
			lemma: 'بَاتَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'bermalam; melewati malam; menjadi',
			link: 'Lane menyebut dua arti. Yang lebih lazim: melakukan sesuatu atau berada dalam keadaan tertentu pada waktu malam, misalnya بِتُّ عِنْدَهُمْ, “aku bermalam di tempat mereka”. Yang kedua: dipakai seperti صَارَ, “menjadi”. Ibnu Fāris tidak membahas kata kerja ini langsung, tetapi menyebut بِيتَة dan بَيَّتَ yang bertalian dengan malam.',
			sources: [L(2101), verb('بات-1')],
			confidence: 'high'
		},
		{
			id: 'byt-bayyata',
			lemma: 'بَيَّتَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'merencanakan atau memutuskan sesuatu pada malam hari; menyerbu pada malam hari; mendirikan rumah',
			link: 'Bentuk II (فَعَّلَ). Lane mencatat arti pertama mendirikan بَيْت (kemah atau rumah), lalu mengerjakan atau memikirkan suatu urusan pada malam hari, dan menyerbu musuh pada malam hari. Ibnu Fāris menyebut بَيَّتَ الأَمْرَ sebagai merancangnya pada malam hari. Data kata kerja Wiktionary mencatat merencanakan dan menampung seseorang bermalam.',
			sources: [L(2102), verb('بيت-II-1', true), maqayisRef(1, 325, 'بيت')],
			confidence: 'high'
		},
		{
			id: 'byt-abata',
			lemma: 'أَبَاتَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat seseorang bermalam atau melewati malam',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan orang lain melakukan perbuatan. Lane mencatat: Allah membuat seseorang bermalam atau memasuki malam, dengan contoh أَبَاتَكَ اللّٰهُ حَسَنَةً.',
			sources: [L(2103)],
			confidence: 'medium'
		},
		{
			id: 'byt-baytutah',
			lemma: 'بَيْتُوتَة',
			kind: 'masdar',
			pattern: 'فَعْلُولَة',
			verbForm: 1,
			glossId: 'perbuatan bermalam; menginap',
			link: 'Lane mendaftarkannya sebagai maṣdar بَاتَ, bersama مَبِيتٌ, مَبَاتٌ, بَيْتٌ, dan بَيَاتٌ. Lane mengutip Laits bahwa البَيْتُوتَة berarti memasuki malam.',
			kindEvidence: L(2101),
			note: 'Wazan tidak disebut Lane; فَعْلُولَة adalah bacaan penyusun menurut susunan hurufnya (ب ي ت و ت). Jenis ditetapkan oleh keterangan Lane “inf. n.”.',
			sources: [L(2101)],
			confidence: 'medium'
		},
		{
			id: 'byt-mabit',
			lemma: 'مَبِيت',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat bermalam',
			link: 'Isim makān: tempat perbuatan. Lane (M, A) mencatat مَبِيتٌ sebagai tempat seseorang bermalam atau memasuki malam, dan Ibnu Fāris menjadikan tempat bernaung sebagai arti pokok akar.',
			kindEvidence: L(2113),
			note: 'Lane (pada entri بَاتَ) dan data kata kerja Wiktionary juga mendaftarkan مَبِيت sebagai maṣdar بَاتَ; di sini dipilih arti tempat menurut entri Lane khusus kata ini.',
			sources: [L(2113), L(2101), verb('بات-1')],
			confidence: 'high'
		},
		{
			id: 'byt-tabyit',
			lemma: 'تَبْيِيت',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbuatan merencanakan atau menyerbu pada malam hari',
			link: 'Maṣdar dari بَيَّتَ: Lane mencatat inf. n. تَبْيِيتٌ untuk arti memikirkan urusan pada malam hari dan menyerbu musuh pada malam hari. Ibnu Fāris menyebut البيات والتبييت sebagai mendatangi musuh pada malam hari, seakan-akan menangkapnya di rumahnya.',
			sources: [L(2102), verb('بيت-II-1', true), maqayisRef(1, 325, 'بيت')],
			confidence: 'high'
		},
		{
			id: 'byt-bayat',
			lemma: 'بَيَات',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'serangan mendadak pada malam hari',
			link: 'Lane mencatat arti mendatangi musuh pada malam hari dan menyerangnya selagi lengah. Ibnu Fāris menyebut البيات bersama التبييت dengan arti yang sama.',
			note: 'Lane menyebutnya kata benda (subst.) dari بَيَّتَ, sedangkan data kata kerja Wiktionary mendaftarkannya sebagai maṣdar بَاتَ; jenisnya dibiarkan belum ditentukan.',
			sources: [L(2109), maqayisRef(1, 325, 'بيت'), verb('بات-1')],
			confidence: 'medium'
		},
		{
			id: 'byt-bayt',
			lemma: 'بَيْت',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'rumah; kemah; tempat tinggal; (kiasan) bait syair, keluarga',
			link: 'Ibnu Fāris menyebut asal akar ini sebagai tempat bernaung, tempat kembali, dan tempat berhimpun. Lane mencatat arti kemah, juga rumah, kamar, dan tempat tinggal. Dari arti itu Lane dan Ibnu Fāris mencatat pemakaian kiasan: bait syair (karena menghimpun kata menurut aturan tertentu, seperti bagian kemah dirangkai), keluarga seseorang, dan keluarga terpandang.',
			kindEvidence: L(2106),
			note: 'Lane (pada entri بَاتَ) juga mencatat بَيْت sebagai maṣdar dalam arti menikah; di sini yang dibahas arti kata benda menurut entri بَيْتٌ. Jamaknya بُيُوت dan أَبْيَات menurut Lane.',
			sources: [L(2106), maqayisRef(1, 324, 'بيت'), maqayisRef(1, 325, 'بيت')],
			confidence: 'high'
		},
		{
			id: 'byt-buyayt',
			lemma: 'بُيَيْت',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'rumah kecil (bentuk pengecilan بَيْت)',
			link: 'Lane mencatatnya sebagai bentuk pengecilan (diminutif) dari بَيْتٌ, dan menyebut pelafalan lain بِيَيْتٌ.',
			sources: [L(2110)],
			confidence: 'medium'
		},
		{
			id: 'byt-bitah',
			lemma: 'بِيتَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'cara atau keadaan bermalam; bekal makanan semalam',
			link: 'Lane mencatatnya sebagai kata benda dari بَاتَ: cara dan keadaan seseorang bermalam, dan juga makanan atau bekal, misalnya مَا لَهُ بِيتَةُ لَيْلَةٍ, “ia tidak punya makanan untuk semalam”. Ibnu Fāris menyebut ما لفلان بيتة ليلة, yaitu apa yang dipakai seseorang untuk bermalam, berupa makanan dan lainnya.',
			note: 'Lane menyebutnya kata benda (subst.) dari بَاتَ; jenis yang lebih rinci dibiarkan belum ditentukan.',
			sources: [L(2108), maqayisRef(1, 325, 'بيت')],
			confidence: 'high'
		},
		{
			id: 'byt-bait',
			lemma: 'بَائِت',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang bermalam; yang melewati malam',
			link: 'Pelaku بَاتَ: Lane mencatatnya sebagai isim fā‘il dari bentuk I. Lane juga mencatat pemakaian بَائِتٌ untuk roti yang sudah semalam (basi), seperti بَيُّوتٌ.',
			sources: [L(2112), verb('بات-1'), L(2111)],
			confidence: 'high'
		},
		{
			id: 'byt-bayyut',
			lemma: 'بَيُّوت',
			kind: 'belum-ditentukan',
			glossId:
				'yang sudah bermalam (roti semalam; air yang dingin karena semalaman); urusan yang membuat orang berjaga malam',
			link: 'Lane mencatat arti yang sudah melewati satu malam, misalnya roti yang basi, atau air dan susu yang menjadi dingin karena semalaman di kantong kulit. Lane juga mencatat أَمْرٌ بَيُّوتٌ, urusan yang membuat orang bermalam dalam kecemasan atau duka. Ibnu Fāris menyebut البيوت sebagai air yang bermalam dan sebagai urusan yang dipikirkan pemiliknya sepanjang malam.',
			note: 'Lane tidak menyebut wazan atau jenis kata ini, jadi keduanya dibiarkan belum ditentukan.',
			sources: [L(2111), maqayisRef(1, 325, 'بيت')],
			confidence: 'medium'
		}
	]
};
