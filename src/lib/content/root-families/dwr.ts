import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('dwr', 'دور');
const M = (page: number) => maqayisRef(2, page, 'دور');
/** Baris kata benda biasa di halaman akar Wiktionary, yang memberi glos benda (bukan turunan kata kerja). */
const noun = (word: string) => wikt('dwr', 'دور', `daftar Nouns and adjectives, baris ${word}`);

/**
 * د و ر: mengitari dan berputar. Tidak ada artikel Lane untuk akar ini. Akar lemah (huruf tengah
 * و): pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const dwr: RootFamily = {
	root: 'دور',
	slug: 'dwr',
	core: {
		short:
			'Mengitari dan berputar; dari situ putaran, lingkaran, dan pusing. Ibnu Fāris juga memasukkan دارة dan دار ke bab ini.',
		id: 'Ibnu Fāris menyebut akar د و ر sebagai satu asal yang menunjukkan إحداق الشيء بالشيء من حواليه: sesuatu mengelilingi sesuatu dari sekelilingnya. Contoh pertamanya دار يدور دورانا. Wiktionary menggolongkannya sebagai “terkait berputar mengelilingi” (circling). Dari putaran ini bercabang lingkaran, pusing (kepala yang berputar), dan memutar sesuatu; arti “mengelola” pada أَدَارَ dicatat Wiktionary tanpa penjelasan kaitannya. Kata الدار (rumah) juga ia masukkan ke bab ini: menurutnya asalnya دارة, tanah datar yang dikelilingi gunung. Huruf tengah و menjadi alif pada دَارَ, sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِحْدَاقُ الشَّيْءِ بِالشَّيْءِ مِنْ حَوَالَيْهِ',
		quotes: [
			maqayis(2, 310, 'دور', 'الدال والواو والراء أصل واحد يدل على إحداق الشيء بالشيء من حواليه'),
			maqayis(2, 311, 'دور', 'والدارة: أرض سهلة تدور بها جبال'),
			wiktQuote('dwr', 'دور', 'related to circling')
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dwr-dara',
			lemma: 'دَارَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berputar; berkeliling; beredar',
			link: 'Kata kerja dasar akar ini: berputar mengelilingi. Ibnu Fāris menyebut دار يدور دورانا. Data kata kerja Wiktionary mencatat arti berputar, berkeliling, beredar (misalnya kabar yang menyebar), dan berbelok arah. Huruf و di tengah menjadi alif.',
			sources: [verb('دار-1'), M(310), w],
			confidence: 'high'
		},
		{
			id: 'dwr-dawr',
			lemma: 'دَوْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'putaran',
			link: 'Maṣdar dari دَارَ menurut data kata kerja Wiktionary; Wiktionary memberi glos “round”.',
			kindEvidence: verb('دار-1'),
			sources: [verb('دار-1'), w],
			confidence: 'medium',
			note: 'Arti “peran” atau “giliran” yang mungkin muncul di pelajaran tidak tercatat di sumber akar ini.'
		},
		{
			id: 'dwr-dawaran',
			lemma: 'دَوَرَان',
			kind: 'masdar',
			pattern: 'فَعَلَان',
			glossId: 'perputaran; peredaran',
			link: 'Maṣdar dari دَارَ. Ibnu Fāris memakainya dalam contoh دار يدور دورانا, dan data kata kerja Wiktionary mendaftarkannya sebagai maṣdar.',
			kindEvidence: verb('دار-1'),
			sources: [verb('دار-1'), M(310), w],
			confidence: 'high'
		},
		{
			id: 'dwr-dair',
			lemma: 'دَائِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berputar; yang beredar',
			link: 'Pelaku دَارَ: yang berputar. Huruf و di tengah menjadi hamzah pada bentuk pelaku akar lemah ini.',
			sources: [verb('دار-1')],
			confidence: 'medium'
		},
		{
			id: 'dwr-dar',
			lemma: 'دَار',
			kind: 'isim-jamid',
			glossId: 'rumah; (menurut Ibnu Fāris) kabilah',
			link: 'Wiktionary mencatat arti rumah. Ibnu Fāris menyebut asal الدار adalah دارة, tanah datar yang dikelilingi gunung; ia juga mencatat الدار sebagai kabilah, dan الداري sebagai orang yang menetap di rumahnya.',
			kindEvidence: noun('دَار'),
			sources: [noun('دَار'), M(311)],
			confidence: 'high'
		},
		{
			id: 'dwr-darah',
			lemma: 'دَارَة',
			kind: 'isim-jamid',
			glossId: 'tanah datar yang dikelilingi gunung; vila; sirkuit',
			link: 'Ibnu Fāris menyebutnya أرض سهلة تدور بها جبال, tanah datar yang gunung-gunung berputar mengelilinginya, dan menyebut bahwa asal الدار adalah دارة. Wiktionary mencatat arti vila dan sirkuit.',
			kindEvidence: noun('دَارَة'),
			sources: [M(311), noun('دَارَة')],
			confidence: 'medium'
		},
		{
			id: 'dwr-dairah',
			lemma: 'دَائِرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'lingkaran; pusaran bulu (pada leher kuda)',
			link: 'Wiktionary mencatat arti lingkaran. Ibnu Fāris menyebut الدائرة في حلق الفرس, pusaran bulu pada leher kuda yang “berputar”, dan دارت بهم الدوائر, keadaan buruk yang mengepung mereka. Jenisnya belum ditentukan karena pola فَاعِلَة ambigu dan sumber tidak menetapkannya.',
			sources: [M(311), w],
			confidence: 'high'
		},
		{
			id: 'dwr-duwar',
			lemma: 'دُوَار',
			kind: 'belum-ditentukan',
			pattern: 'فُعَال',
			glossId: 'pusing; vertigo',
			link: 'Ibnu Fāris memasukkan الدوار في الرأس, pusing di kepala, ke bab ini: kepala terasa berputar, dan ia menyebut يقال دير به وأدير به. Wiktionary mencatat arti vertigo. Jenisnya belum ditentukan karena pola فُعَال ambigu.',
			sources: [M(311), w],
			confidence: 'high'
		},
		{
			id: 'dwr-dawwara',
			lemma: 'دَوَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memutar; membulatkan; membuat bundar',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat berputar, membuat bundar. Data kata kerja Wiktionary mencatat kedua arti itu.',
			sources: [verb('دور-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'dwr-adara',
			lemma: 'أَدَارَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memutar; menjalankan; mengelola',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu melakukan perbuatan dasarnya: membuat berputar. Data kata kerja Wiktionary mencatat arti memutar dan menjalankan atau mengelola; sumber tidak menjelaskan alihan arti dari memutar ke mengelola. Ibnu Fāris menyebut أدير به, dibuat pusing.',
			sources: [verb('أدار-IV-1', true), M(311), w],
			confidence: 'high'
		},
		{
			id: 'dwr-idarah',
			lemma: 'إِدَارَة',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengelolaan; pemutaran',
			link: 'Maṣdar dari أَدَارَ menurut data kata kerja Wiktionary. Pola dasarnya إِفْعَال; huruf و pada akar lemah ini dibuang dan ة ditambahkan sebagai pengganti (kaidah umum sharaf, bukan keterangan sumber akar ini).',
			kindEvidence: verb('أدار-IV-1', true),
			sources: [verb('أدار-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'dwr-mudir',
			lemma: 'مُدِير',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'pengelola; yang menjalankan; yang memutar',
			link: 'Pelaku أَدَارَ: yang mengelola atau memutar.',
			sources: [verb('أدار-IV-1', true)],
			confidence: 'medium',
			note: 'Arti jabatan seperti “direktur” tidak tercatat di sumber akar ini.'
		},
		{
			id: 'dwr-mudar',
			lemma: 'مُدَار',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang diputar; yang dikelola',
			link: 'Yang dikenai perbuatan أَدَارَ. Data kata kerja Wiktionary mendaftarkannya sebagai participle pasif bentuk IV.',
			kindEvidence: verb('أدار-IV-1', true),
			sources: [verb('أدار-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'dwr-madar',
			lemma: 'مَدَار',
			kind: 'belum-ditentukan',
			glossId: 'orbit',
			link: 'Wiktionary hanya memberi glos “orbit”. Dibaca dari makna inti sebagai lintasan sesuatu berputar mengelilingi; ini penafsiran proyek, bukan keterangan sumber. Jenisnya belum ditentukan.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'dwr-istadara',
			lemma: 'اِسْتَدَارَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menjadi bundar; berbalik; mengelilingi',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan menjadi atau mengusahakan keadaan dasarnya: menjadi bundar. Data kata kerja Wiktionary mencatat menjadi bundar, berbalik, dan mengelilingi.',
			sources: [verb('استدار-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'dwr-dawri',
			lemma: 'دَوْرِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعْلِيّ',
			glossId: 'berkala; berkaitan dengan patroli',
			link: 'Kata bernisbah dari دَوْر: yang berulang berputar. Wiktionary mencatat arti “periodical” dan “patrol related”.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'dwr-dawrah',
			lemma: 'دَوْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'putaran; perputaran',
			link: 'Wiktionary mencatat arti “rotation”, putaran atau perputaran, sejalan dengan makna inti berputar. Jenisnya belum ditentukan karena pola فَعْلَة ambigu dan sumber tidak menetapkannya.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'dwr-mustadir',
			lemma: 'مُسْتَدِير',
			kind: 'isim-fail',
			pattern: 'مُسْتَفْعِل',
			verbForm: 10,
			glossId: 'yang bundar; yang melingkar',
			link: 'Pelaku اِسْتَدَارَ: yang menjadi bundar. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk X.',
			sources: [verb('استدار-X-1', true)],
			confidence: 'medium'
		}
	]
};
