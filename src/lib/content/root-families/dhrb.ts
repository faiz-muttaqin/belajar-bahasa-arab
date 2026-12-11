import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_D0', entry);
const M1 = maqayisRef(3, 397, 'ضرب');
const M2 = maqayisRef(3, 398, 'ضرب');
const M3 = maqayisRef(3, 399, 'ضرب');
const W = wikt('dhrb', 'ضرب');
const NOTE_USTADZ = 'Penjelasan keagamaan atau hukum menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ض ر ب: memukul. Ibnu Fāris: satu asal, lalu dipakai secara kiasan dan perumpamaan (bepergian, jenis,
 * pajak, tanda, mencampur, menahan). Akar sehat: wazan dibaca dari lema.
 */
export const dhrb: RootFamily = {
	root: 'ضرب',
	slug: 'dhrb',
	core: {
		short: 'Memukul: dari situ pukulan, alat pemukul, bepergian, jenis, pajak, dan keguncangan.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal (أصل واحد) yang kemudian dipinjam dan dibawa ke arti lain (ثم يستعار ويحمل عليه). Asalnya: ضربت ضربا, “aku memukul”, dari situ dipinjam arti bepergian di bumi (الضرب في الأرض), الضرب sebagai bentuk atau jenis (الصنف), الضريب sebagai yang serupa, الضريبة sebagai tabiat atau yang “dipukulkan” kepada seseorang seperti jizyah dan pajak, أضرب عن الأمر, menahan diri, dan ضراب الفحل الناقة, pejantan menaiki betina. Lane mencatat ضَرَبَهُ sebagai memukul, dan memuat banyak arti turunan. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan memukul. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِيقَاعُ الضَّرْبِ بِغَيْرِهِ',
		quotes: [
			maqayis(3, 397, 'ضرب', 'الضاد والراء والباء أصل واحد، ثم يستعار ويحمل عليه'),
			maqayis(3, 398, 'ضرب', 'من ذلك ضربت ضربا، إذا أوقعت بغيرك ضربا'),
			laneQuote('u_D0', 318, 'He contended with him in beating, striking, smiting, or hitting'),
			wiktQuote('dhrb', 'ضرب', 'related to beating')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dhrb-daraba',
			lemma: 'ضَرَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memukul; memukulkan; (kiasan) bepergian di bumi',
			link: 'Kata kerja dasar akar ini. Lane mencatat ضَرَبَهُ (مضارع يَضْرِبُ) sebagai “ia memukulnya”. Ibnu Fāris menulis ضربت ضربا إذا أوقعت بغيرك ضربا, dan dari situ dipinjam arti الضرب في الأرض, bepergian. Data kata kerja Wiktionary memberi arti memukul, menembak, dan memainkan (alat musik).',
			note: 'Data kata kerja Wiktionary memuat beberapa kata kerja ضَرَبَ lain (mengalikan, berdenyut, mencampur) yang tidak diuraikan di sini.',
			sources: [L(316), verb('ضرب-1'), M2, W],
			confidence: 'high'
		},
		{
			id: 'dhrb-darb',
			lemma: 'ضَرْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemukulan; pukulan; (kiasan) jenis atau macam',
			link: 'Maṣdar ضَرَبَ. Lane menulis inf. n. ضَرْبٌ untuk ضَرَبَهُ, dan memakainya juga dalam arti isim maf‘ūl, “yang dipukul”. Ibnu Fāris menulis ويقال للصنف من الشيء: الضرب, “untuk jenis sesuatu dikatakan الضرب”, seolah dipukul menurut contoh yang lain.',
			kindEvidence: L(316),
			sources: [L(324), L(316), verb('ضرب-1'), M2],
			confidence: 'high'
		},
		{
			id: 'dhrb-darib',
			lemma: 'ضَارِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memukul; pemukul',
			link: 'Pelaku ضَرَبَ. Lane mencatat ضَارِبٌ sebagai “yang memukul, mengenai”, partisip aktif ضَرَبَ dalam semua artinya. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(334), verb('ضرب-1')],
			confidence: 'high'
		},
		{
			id: 'dhrb-madrub',
			lemma: 'مَضْرُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipukul',
			link: 'Pasif ضَرَبَ. Lane menyamakan ضَرِيبٌ dan ضَرْبٌ dengan مَضْرُوبٌ, “yang dipukul”, dan data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl.',
			sources: [L(346), L(331), verb('ضرب-1')],
			confidence: 'high'
		},
		{
			id: 'dhrb-darbah',
			lemma: 'ضَرْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sekali pukul; satu pukulan',
			link: 'Lane menyebut ضَرْبَةٌ dalam kurung siku sebagai bentuk satuan dari ضَرَبَ: satu pukulan atau hantaman. Halaman Appendix Wiktionary memberi arti “satu kali memukul”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(328), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-daribah',
			lemma: 'ضَرِيبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'pajak; beban yang ditetapkan; (juga) tabiat',
			link: 'Ibnu Fāris menulis والضريبة: ما يضرب على الإنسان من جزية وغيرها, “الضريبة ialah yang ‘dipukulkan’ atas seseorang berupa jizyah dan semacamnya”, dan السجية والطبيعة, tabiat, seolah-olah manusia dibentuk padanya. Lane mencatat ضَرِيبَةٌ sebagai yang dipukul dengan pedang. Halaman Appendix Wiktionary memberi arti “pajak”.',
			note: 'Lane mencatat arti pukulan pedang; arti “pajak” dari Ibnu Fāris dan Wiktionary. Jenis tidak ditetapkan.',
			sources: [M2, L(332), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-darib-mitsil',
			lemma: 'ضَرِيب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'yang serupa; yang sebanding',
			link: 'Ibnu Fāris menulis والضريب: المثل, “الضريب ialah yang serupa”, seolah keduanya “dipukul satu pukulan dan dibentuk satu bentukan”. Lane menyamakan ضَرِيبٌ dengan مَضْرُوبٌ. Halaman Appendix Wiktionary memberi arti “serupa”.',
			note: 'Lane dan Ibnu Fāris memberi arti yang berbeda untuk kata yang sama; jenis tidak ditetapkan.',
			sources: [M2, L(331), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-madrib',
			lemma: 'مَضْرِب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat atau waktu memukul',
			link: 'Lane mencatat مَضْرِبٌ sebagai tempat atau waktu, dan Ibnu Fāris menulis ومضرب السيف: المكان الذي يضرب به منه, “bagian pedang yang dipakai memukul”. Halaman Appendix Wiktionary memberi arti “tempat sesuatu dipukul”.',
			kindEvidence: L(339),
			sources: [L(339), M2, W],
			confidence: 'high'
		},
		{
			id: 'dhrb-midrab',
			lemma: 'مِضْرَب',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'alat pemukul',
			link: 'Lane mencatat مِضْرَبٌ sebagai benda yang dipakai memukul. مِفْعَل pada umumnya nama alat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan. Halaman Appendix Wiktionary memberi arti “alat untuk memukul sesuatu”.',
			kindEvidence: L(341),
			sources: [L(341), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-midrab-ud',
			lemma: 'مِضْرَاب',
			kind: 'isim-ala',
			pattern: 'مِفْعَال',
			glossId: 'alat pemukul; pemetik (alat musik petik)',
			link: 'Lane mencatat مِضْرَابٌ sebagai pemetik atau alat yang dipakai memukul atau memainkan kecapi (عُود), jamaknya مَضَارِيب. Halaman Appendix Wiktionary memberi arti “alat untuk memukul sesuatu”.',
			kindEvidence: L(345),
			sources: [L(345), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-darraba',
			lemma: 'ضَرَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memukul berulang kali; mencampur; menjahit berlapis',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan mengulang atau menekankan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menyebut ضرّب sebagai ragam ضَرَبَ dan memuat مُضَرَّب, kain yang dijahit berlapis kapas (kuilt). Data kata kerja Wiktionary memberi arti memukul keras atau berulang, mencampur, dan menimbulkan perselisihan. Artinya sejalan dengan arah mengulang.',
			sources: [L(317), L(343), verb('ضرب-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-daraba-iii',
			lemma: 'ضَارَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'saling memukul; bertempur; berdagang dengan modal orang lain',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain dan saling berbalas (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat ضاربهُ sebagai “ia bertanding memukul dengannya, saling memukul, dan berperang”. Data kata kerja Wiktionary memberi arti berkelahi dan berspekulasi.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Lane juga mencatat مُضَارِب sebagai orang yang berdagang dengan harta orang lain dengan bagi hasil.',
			sources: [L(318), L(347), verb('ضارب-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-adraba',
			lemma: 'أَضْرَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menahan diri dari; berpaling dari; (unta) dikawinkan',
			link: 'Ibnu Fāris menulis وأضرب فلان عن الأمر إذا كف, “si fulan berpaling dari urusan itu, menahan diri”, dan أضربت الناقة, pejantan dikawinkan dengan unta betina. Lane mencatat اضرب الفحلَ الناقةَ sebagai membuat pejantan menaiki betina. Data kata kerja Wiktionary memberi arti meninggalkan dan berpaling. Arti “menahan diri” tidak jelas mengikuti arah umum bentuk IV (membuat atau menjadikan).',
			sources: [L(319), verb('أضرب-IV-1', true), M3, W],
			confidence: 'high'
		},
		{
			id: 'dhrb-tadaraba',
			lemma: 'تَضَارَبَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling memukul; (kiasan) saling bertentangan',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تضاربوا sebagai “mereka saling memukul, berperang”. Data kata kerja Wiktionary memberi arti saling memukul dan bertentangan.',
			sources: [L(321), verb('تضارب-VI-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-idtaraba',
			lemma: 'اِضْطَرَبَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'bergolak; goyah; gelisah',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan timbal balik atau mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menjelaskan اضطرب dengan merujuk تضاربوا, saling memukul, dengan maṣdar اِضْطِرَاب, dan memuat مُضْطَرِب sebagai sesuatu yang bagian-bagiannya saling bertubrukan. Data kata kerja Wiktionary memberi arti gelisah dan bergejolak.',
			sources: [L(322), L(349), verb('اضطرب-VIII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'dhrb-idtirab',
			lemma: 'اِضْطِرَاب',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'kegoncangan; kekacauan; gangguan',
			link: 'Maṣdar اِضْطَرَبَ. Lane menulis inf. n. اِضْطِرَابٌ (dengan bentuk kecil ضُتَيْرِيب), dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk VIII dengan arti gangguan dan keguncangan.',
			sources: [L(322), verb('اضطرب-VIII-1', true)],
			confidence: 'high'
		}
	]
};
