import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('fal', 'فعل');
const L = (entry: number) => lane('uf0', entry);
const M = maqayisRef(4, 511, 'فعل');

/**
 * ف ع ل: berbuat, memunculkan sesuatu. Akar ini juga yang hurufnya dipakai sebagai nama pola
 * kata (فَعَلَ, فَاعِل, مَفْعُول), sehingga beberapa cabang adalah istilah tata bahasa.
 */
export const fal: RootFamily = {
	root: 'فعل',
	slug: 'fal',
	core: {
		short:
			'Berbuat, yaitu memunculkan sesuatu; dari situ perbuatan, pelaku, dan yang dikenai perbuatan.',
		id: 'Ibnu Fāris menyebut akar ف ع ل sebagai asal yang sahih, menunjukkan إِحْدَاث شَيْءٍ مِنْ عَمَلٍ وَغَيْرِهِ: memunculkan sesuatu, berupa pekerjaan atau selainnya. Lane mencatat فِعْل sebagai perbuatan atau tindakan, dan sebagai istilah ahli tata bahasa berarti kata kerja. Wiktionary menggolongkannya sebagai “terkait berbuat; melakukan tindakan”. Lane juga mencatat bahwa huruf ف ع ل menjadi unsur nama ukuran kaki bait syair (تَفْعِيل). Dari perbuatan ini bercabang pelaku, yang dikenai perbuatan, perbuatan antara dua pihak, dan perbuatan yang dibuat-buat. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِحْدَاثُ شَيْءٍ مِنْ عَمَلٍ وَغَيْرِهِ',
		quotes: [
			maqayis(4, 511, 'فعل', 'الفاء العين واللام أصل صحيح يدل على إحداث شيء من عمل وغيره'),
			laneQuote('uf0', 1534, 'A deed, or an action'),
			wiktQuote('fal', 'فعل', 'related to doing; performing actions')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fal-faala',
			lemma: 'فَعَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berbuat; melakukan; mengerjakan',
			link: 'Kata kerja dasar akar ini: melakukan sesuatu. Lane mencatat arti “ia melakukannya”, dan Ibnu Fāris menyebut فَعَلْتُ كَذَا أَفْعَلُهُ فَعْلًا. Bentuk mudhāri‘nya يَفْعَلُ menurut data kata kerja Wiktionary.',
			sources: [L(1528), verb('فعل-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'fal-faalla',
			lemma: 'فَعَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengaktifkan; mewujudkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat sesuatu aktif atau berlaku. Arti ini hanya dari data kata kerja Wiktionary dan bersifat modern; Lane mencatat maṣdar تَفْعِيل tetapi tidak mencatat kata kerjanya.',
			register: 'msa',
			sources: [verb('فعل-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fal-faala-iii',
			lemma: 'فَاعَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: '(dua pihak) berbuat bersama; bereaksi; membuat bereaksi',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap atau bersama pihak lain. Lane menulis bahwa, bila dipakai, bentuk ini tampaknya berarti dua pihak melakukan sesuatu bersama. Arti bereaksi dan membuat bereaksi hanya dari data kata kerja Wiktionary dan bersifat modern.',
			register: 'msa',
			sources: [L(1530), verb('فاعل-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fal-tafaala',
			lemma: 'تَفَاعَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berinteraksi; bereaksi',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan timbal balik. Data kata kerja Wiktionary mencatat arti berinteraksi, bereaksi, dan bergabung dengan sesuatu; sumber lain tidak mencatatnya.',
			register: 'msa',
			sources: [verb('تفاعل-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'fal-infaala',
			lemma: 'اِنْفَعَلَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'dikenai perbuatan; terpengaruh; tergerak',
			link: 'Bentuk VII (اِنْفَعَلَ) menyatakan akibat yang diterima dari perbuatan. Lane menyebutnya bentuk kuasi-pasif dari bentuk I: فَعَلْتُهُ فَٱنْفَعَلَ, “aku melakukannya, lalu terjadilah”. Data kata kerja Wiktionary mencatat arti terpengaruh dan tergerak.',
			sources: [L(1531), verb('انفعل-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fal-infial',
			lemma: 'اِنْفِعَال',
			kind: 'masdar',
			pattern: 'اِنْفِعَال',
			verbForm: 7,
			glossId: 'keadaan menerima akibat perbuatan; keterpengaruhan',
			link: 'Maṣdar dari اِنْفَعَلَ menurut data kata kerja Wiktionary. Lane menulis bahwa الاِنْفِعَال berarti menderita atau menerima akibat suatu perbuatan, baik akibat itu dimaksudkan maupun tidak.',
			sources: [L(1531), verb('انفعل-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fal-iftaala',
			lemma: 'اِفْتَعَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mengada-adakan; memalsukan; mereka-reka',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan melakukan sesuatu untuk diri sendiri atau dengan usaha. Lane mencatat اِفْتَعَلَ عَلَيْهِ كَذِبًا, “ia mengarang dusta terhadap orang itu”, dan الخطوط تُفْتَعَلُ, tulisan dipalsukan. Wiktionary mencatat arti mereka-reka dan memalsukan.',
			sources: [L(1532), verb('افتعل-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fal-fil',
			lemma: 'فِعْل',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'perbuatan; tindakan; (istilah tata bahasa) kata kerja',
			link: 'Lane mencatat فِعْل sebagai kata benda (ism) dari فَعَلَ: perbuatan atau tindakan; menurut satu pendapat yang ia kutip, kata ini lazim dipakai sebagai maṣdar. Sebagai istilah ahli tata bahasa, Lane menyebutnya yang menunjukkan makna dalam dirinya bersama salah satu dari tiga waktu, yakni kata kerja. Lane juga mencatat jamaknya فِعَال dan أَفْعَال, dan Ibnu Fāris menulis والفعال جمع فعل. Data kata kerja Wiktionary mendaftarkannya sebagai maṣdar.',
			kindEvidence: verb('فعل-1'),
			sources: [L(1534), L(1528), M, verb('فعل-1'), w],
			confidence: 'medium',
			note: 'Menurut Ibn Kemāl yang dikutip Lane, فِعْل telah lazim dipakai sebagai maṣdar, tetapi MF menilai pemakaian itu perlu dikaji. Jenis maṣdar di sini mengikuti data kata kerja Wiktionary, bukan Lane.'
		},
		{
			id: 'fal-fal',
			lemma: 'فَعْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'perbuatan; tindakan',
			link: 'Maṣdar dari فَعَلَ. Lane menulis “maṣdar bentuk I”.',
			kindEvidence: L(1533),
			sources: [L(1533), L(1528), verb('فعل-1'), w],
			confidence: 'high'
		},
		{
			id: 'fal-faal',
			lemma: 'فَعَال',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'perbuatan (baik atau buruk); kedermawanan',
			link: 'Lane mencatat dua penjelasan: perbuatan baik seperti kedermawanan, dan perbuatan seseorang secara khusus, baik atau buruk; ia juga menulis bahwa فَعَال adalah maṣdar. Ibnu Fāris menyebut الفَعَال، بفتح الفاء: الكرم وما يفعل من حسن.',
			kindEvidence: L(1541),
			sources: [L(1541), L(1528), M, verb('فعل-1')],
			confidence: 'high'
		},
		{
			id: 'fal-faalah',
			lemma: 'فَعْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'satu perbuatan; sekali berbuat',
			link: 'Lane menulis “satu فِعْل”, satu perbuatan. Ibnu Fāris menyebut كَانَتْ مِنْ فُلَانٍ فَعْلَةٌ حَسَنَةٌ أَوْ قَبِيحَةٌ, dari seseorang muncul satu perbuatan baik atau buruk. Jenisnya belum ditentukan karena pola فَعْلَة ambigu dan sumber tidak menetapkannya.',
			sources: [L(1535), M, w],
			confidence: 'high'
		},
		{
			id: 'fal-faail',
			lemma: 'فَاعِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pelaku; yang berbuat',
			link: 'Pelaku perbuatan فَعَلَ. Lane menulis “partisip aktif bentuk I”, yang berbuat, dan bila dipakai sebagai kata benda berarti pelaku.',
			sources: [L(1545), verb('فعل-1'), w],
			confidence: 'high',
			note: 'Arti istilah tata bahasa “subjek” tidak diuraikan di sumber akar ini.'
		},
		{
			id: 'fal-mafuul',
			lemma: 'مَفْعُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikerjakan; yang dikenai perbuatan',
			link: 'Yang dikenai perbuatan فَعَلَ. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif, dan halaman akar Wiktionary mencantumkan مَفْعُولٌ بِهِ tanpa arti.',
			sources: [verb('فعل-1'), w],
			confidence: 'medium',
			note: 'Arti istilah tata bahasa “objek” tidak diuraikan di sumber akar ini.'
		},
		{
			id: 'fal-faal-mubalaghah',
			lemma: 'فَعَّال',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang biasa berbuat; yang senantiasa berbuat',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatatnya dengan arti “yang biasa berbuat”, dengan contoh pemakaian dalam Al-Qur’an.',
			awaitsUstadz: true,
			note: 'Contoh Lane diambil dari ayat tentang Allah (فَعَّالٌ لِمَا يُرِيدُ). Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			sources: [L(1544), w],
			confidence: 'high'
		},
		{
			id: 'fal-tafil',
			lemma: 'تَفْعِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengaktifan; penguraian wazan bait syair',
			link: 'Maṣdar dari فَعَّلَ. Lane mencatat bahwa Ibnu Jinnī memakainya sebagai kinayah untuk menguraikan wazan bait syair, karena nama ukuran kakinya semua terdiri dari huruf ف ع ل. Arti pengaktifan hanya dari data kata kerja Wiktionary dan bersifat modern.',
			register: 'msa',
			sources: [L(1529), verb('فعل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'fal-mufaalah',
			lemma: 'مُفَاعَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perbuatan antara dua pihak (maṣdar bentuk III)',
			link: 'Maṣdar bentuk III menurut data kata kerja Wiktionary. Lane mencatat فِعَال sebagai perbuatan antara dua pihak, dan karena itu maṣdar فَاعَلَ.',
			sources: [verb('فاعل-III-1', true), L(1542), w],
			confidence: 'medium'
		},
		{
			id: 'fal-filiy',
			lemma: 'فِعْلِيّ',
			kind: 'isim-mansub',
			pattern: 'فِعْلِيّ',
			glossId: 'berkaitan dengan kata kerja',
			link: 'Kata bernisbah dari فِعْل. Lane mencatatnya sebagai “yang berkaitan dengan kata kerja”.',
			sources: [L(1538), w],
			confidence: 'high'
		}
	]
};
