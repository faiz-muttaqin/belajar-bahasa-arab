import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('lqy', 'لقي');
/** Lane menulis akar ini dengan ى akhir (لقى); data tersimpan memakai ejaan Wiktionary (لقي). */
const L = (entry: number) => lane('ul1', entry);
/** Entri Maqāyīs dimulai di hlm. 260; asal kedua dan ketiga ada di hlm. 261. */
const M261 = maqayisRef(5, 261, 'لقي');

/**
 * ل ق ي: tiga asal menurut Ibnu Fāris (bengkok, bertemunya dua hal, melempar). Cabang yang
 * bersumber memakai dua asal terakhir. Akar lemah (huruf akhir ي): pola ditulis eksplisit.
 * Data kata kerja untuk لَاقَ (ل ي ق), تَأَلَّقَ dan اِئْتَلَقَ (أ ل ق) memuat akar lain dan
 * tidak dipakai di sini.
 */
export const lqy: RootFamily = {
	root: 'لقي',
	slug: 'lqy',
	core: {
		short:
			'Tiga asal menurut Ibnu Fāris: bengkok, bertemunya dua hal, dan melempar; cabang di sini terutama bertemu dan melempar.',
		id: 'Ibnu Fāris menyebut akar ل ق dengan huruf lemah (أصول ثلاثة) punya tiga asal: yang pertama menunjukkan kebengkokan (عوج), yang kedua bertemunya dua hal, dan yang ketiga melempar sesuatu (طرح شيء). Asal pertama ia contohkan dengan اللقوة, penyakit yang membengkokkan wajah, dan kata-kata lain yang berkaitan dengan bengkok. Asal kedua adalah اللقاء: الملاقاة وتوافي الاثنين متقابلين (pertemuan, dan bertemunya dua hal yang berhadapan). Asal ketiga: ألقيته، نبذته إلقاء (aku melemparkannya), dan sesuatu yang dibuang disebut لقى. Wiktionary mencatat satu baris makna, “kata-kata terkait pertemuan dan perjumpaan”. Lane memuat arti bertemu dan mendapati, serta أَلْقَى dengan arti melemparkan; ia mengutip ar-Rāghib bahwa أَلْقَاهُ semula berarti melemparkannya ke tempat ia akan menemukannya. Karena itu cabang di bawah diberi nomor asal: asal ke-2 untuk bertemu dan berhadapan, asal ke-3 untuk melempar. Kata yang tidak disebut Ibnu Fāris (تَلَاقَى، اِلْتَقَى، تِلْقَاء، اِسْتَلْقَى, beserta maṣdar تَلَاقٍ، اِلْتِقَاء) dikelompokkan oleh penyusun menurut arti yang dicatat Lane dan Wiktionary. Dua kata, تَلَقَّى dan maṣdarnya تَلَقٍّ (menerima), tidak dikelompokkan pada asal mana pun karena sumber-sumber yang dipakai tidak menjelaskan hubungan arti ini dengan makna inti. Asal pertama (bengkok) tidak punya cabang di sini karena sumber-sumber lain yang dikutip tidak memuat lemanya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'اللِّقَاءُ: الْمُلَاقَاةُ وَتَوَافِي الِاثْنَيْنِ مُتَقَابِلَيْنِ',
		senses: [
			'bengkok (disebut Ibnu Fāris; tanpa cabang di sini)',
			'bertemu dan berhadapan',
			'melempar dan meletakkan'
		],
		quotes: [
			maqayis(5, 260, 'لقي', 'اللام والقاف والحرف المعتل أصول ثلاثة'),
			maqayis(5, 261, 'لقي', 'والأصل الآخر اللقاء: الملاقاة وتوافي الاثنين متقابلين'),
			maqayis(5, 261, 'لقي', 'والأصل الآخر: ألقيته: نبذته إلقاء.'),
			laneQuote('ul1', 191, 'He met him, or it.'),
			laneQuote('ul1', 194, 'He threw it where he would find it.'),
			wiktQuote('lqy', 'لقي', 'forms words relating to meetings, encounters')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'lqy-laqiya',
			lemma: 'لَقِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bertemu dengan; menemui; mendapati; mengalami',
			link: 'Dari asal “bertemu” menurut Ibnu Fāris, yang memberi contoh لقيته لقيا ولقيانا (aku bertemu dengannya). Lane mencatat لَقِيَهُ sebagai bertemu dengannya atau dengan sesuatu, lalu mendapatinya, dan sebagai لَقِيَهُ بِمَكْرُوهٍ, menghadapinya dengan sesuatu yang tidak disukai. Data kata kerja Wiktionary menambahkan arti mengalami dan menanggung.',
			senseIndex: 1,
			sources: [L(191), verb('لقي-1'), M261, w],
			confidence: 'high'
		},
		{
			id: 'lqy-liqa',
			lemma: 'لِقَاء',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 1,
			glossId: 'pertemuan; perjumpaan; (klasik, menurut Mgh yang dikutip Lane) pertempuran',
			link: 'Ibnu Fāris menjadikan اللقاء kata pokok asal “bertemu”: الملاقاة وتوافي الاثنين متقابلين. Lane mengutip ar-Rāghib: berhadapan dengan sesuatu, bertemu atau mendapatinya, dan mengindranya; dan, dengan atribusi Mgh di dalam Lane, bahwa pemakaian lazimnya adalah pertempuran. Data kata kerja Wiktionary mencatat لِقَاء sebagai maṣdar لَقِيَ.',
			senseIndex: 1,
			kindEvidence: verb('لقي-1'),
			sources: [L(199), M261, verb('لقي-1'), w],
			confidence: 'high'
		},
		{
			id: 'lqy-luqyah',
			lemma: 'لُقْيَة',
			kind: 'masdar',
			pattern: 'فُعْلَة',
			glossId: 'pertemuan; perjumpaan',
			link: 'Ibnu Fāris menyebut اللقية sebagai bentuk فعلة dari اللقاء. Wiktionary menulis arti “pertemuan”, dan data kata kerja Wiktionary mencatatnya sebagai salah satu maṣdar لَقِيَ.',
			note: 'Salinan Maqāyīs tidak berharakat; bacaan لُقْيَة mengikuti Wiktionary dan data kata kerja Wiktionary.',
			senseIndex: 1,
			kindEvidence: verb('لقي-1'),
			sources: [M261, verb('لقي-1'), w],
			confidence: 'high'
		},
		{
			id: 'lqy-laqa',
			lemma: 'لَاقَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bertemu muka dengan; menemui; mengalami',
			link: 'Dari asal “bertemu”: Ibnu Fāris memakai الملاقاة sebagai penjelas اللقاء. Lane mencatat لَاقَاهُ sebagai bertemu muka dengannya, sepadan dengan قَابَلَهُ (menurut TA), dan لَاقَى sebagai mengalami rasa sakit dan sebagainya, seperti لَقِيَ. Data kata kerja Wiktionary mencatat arti bertemu, mengalami, dan memperoleh.',
			senseIndex: 1,
			sources: [L(193), verb('لاقى-III-1', true), M261, w],
			confidence: 'high'
		},
		{
			id: 'lqy-mulaqah',
			lemma: 'مُلَاقَاة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perjumpaan; pertemuan muka dengan muka',
			link: 'Maṣdar لَاقَى. Ibnu Fāris menulis اللقاء: الملاقاة. Data kata kerja Wiktionary mencatat مُلَاقَاة di samping لِقَاء sebagai maṣdar bentuk III, dan Wiktionary mendaftarkannya di bawah akar ini.',
			senseIndex: 1,
			sources: [M261, verb('لاقى-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-talaqa',
			lemma: 'تَلَاقَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bertemu; berjumpa',
			link: 'Dikelompokkan pada asal “bertemu” oleh penyusun; Ibnu Fāris tidak menyebut bentuk ini. Data kata kerja Wiktionary mencatat arti saling bertemu dan berjumpa untuk bentuk VI; halaman Wiktionary hanya mencatat bahwa bentuk VI ada untuk akar ini.',
			senseIndex: 1,
			sources: [verb('تلاقى-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'lqy-talaqin',
			lemma: 'تَلَاقٍ',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'hal saling bertemu',
			link: 'Maṣdar تَلَاقَى menurut data kata kerja Wiktionary; Wiktionary juga mendaftarkannya di antara kata turunan akar ini. Dikelompokkan pada asal “bertemu” oleh penyusun.',
			note: 'Sumber Wiktionary memuat bentuk ini tanpa glos; artinya disusun dari arti تَلَاقَى.',
			senseIndex: 1,
			sources: [verb('تلاقى-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'lqy-iltaqa',
			lemma: 'اِلْتَقَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'bertemu; berjumpa',
			link: 'Dikelompokkan pada asal “bertemu” oleh penyusun; Ibnu Fāris tidak menyebut bentuk ini. Data kata kerja Wiktionary mencatat arti bertemu dan berjumpa untuk bentuk VIII. Lane memuat اِلْتَقَى hanya dengan satu contoh khusus tentang anggota tubuh, yang tidak dimuat di sini.',
			senseIndex: 1,
			sources: [verb('التقى-VIII-1', true), L(196), w],
			confidence: 'medium'
		},
		{
			id: 'lqy-iltiqa',
			lemma: 'اِلْتِقَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pertemuan; perjumpaan',
			link: 'Maṣdar اِلْتَقَى menurut data kata kerja Wiktionary; Wiktionary juga mendaftarkannya di antara kata turunan akar ini.',
			senseIndex: 1,
			sources: [verb('التقى-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'lqy-talaqqa',
			lemma: 'تَلَقَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menerima; memperoleh',
			link: 'Lane mencatat تَلَقَّاهُ مِنْهُ sebagai menerimanya darinya, dan تَلَقَّى sebagai sepadan dengan تَلَقَّنَ (menurut Bd). Data kata kerja Wiktionary mencatat arti menerima dan memperoleh. Sumber-sumber yang dipakai tidak menjelaskan hubungan arti ini dengan makna inti, sehingga kata ini tidak dikelompokkan pada asal mana pun.',
			sources: [L(195), verb('تلقى-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-talaqqin',
			lemma: 'تَلَقٍّ',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'penerimaan; hal menerima',
			link: 'Maṣdar تَلَقَّى menurut data kata kerja Wiktionary; Wiktionary juga mendaftarkannya di antara kata turunan akar ini. Sumber-sumber yang dipakai tidak menjelaskan hubungan arti ini dengan makna inti.',
			note: 'Sumber Wiktionary memuat bentuk ini tanpa glos; artinya disusun dari arti تَلَقَّى.',
			sources: [verb('تلقى-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'lqy-talqa',
			lemma: 'تِلْقَاء',
			kind: 'belum-ditentukan',
			glossId: 'arah yang berhadapan; ke arah; (dalam مِنْ تِلْقَائِهِ) dari pihaknya',
			link: 'Lane mencatat تِلْقَاءَ sebagai arah yang bertemu atau berhadapan (menurut al-Khafājī dan TA), dengan contoh جَلَسْتُ تِلْقَاءَهُ, aku duduk di hadapannya. Lane juga mencatat هٰذَا الأَمْرُ مِنْ تِلْقَائِهِ, urusan ini dari pihaknya, sepadan dengan مِنْ عِنْدِهِ.',
			senseIndex: 1,
			sources: [L(201), w],
			confidence: 'high',
			note: 'Pola تِفْعَال tidak dikenal pengklasifikasi; jenis belum ditentukan.'
		},
		{
			id: 'lqy-alqa',
			lemma: 'أَلْقَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'melemparkan; meletakkan; menjatuhkan; menyampaikan',
			link: 'Dari asal “melempar”: Ibnu Fāris menulis ألقيته: نبذته إلقاء. Lane mengutip ar-Rāghib bahwa أَلْقَاهُ semula berarti melemparkannya ke tempat ia akan menemukannya, lalu secara lazim melemparkannya dengan cara apa pun. Lane juga mencatat أَلْقَيْتُ الْمَتَاعَ عَلَى الدَّابَّةِ, aku meletakkan barang di atas hewan, dan أَلْقَيْتُ إِلَيْهِ القَوْلَ, aku menyampaikan ucapan kepadanya.',
			senseIndex: 2,
			sources: [L(194), M261, verb('ألقى-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-ilqa',
			lemma: 'إِلْقَاء',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pelemparan; hal melemparkan',
			link: 'Maṣdar أَلْقَى: Ibnu Fāris menulis ألقيته: نبذته إلقاء, dan data kata kerja Wiktionary mencatat إِلْقَاء sebagai maṣdar bentuk IV.',
			senseIndex: 2,
			sources: [M261, verb('ألقى-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-mulqa',
			lemma: 'مُلْقًى',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang dilemparkan; yang dibuang',
			link: 'Yang dikenai أَلْقَى. Ibnu Fāris menyebut sesuatu yang dibuang sebagai الملقى lalu menamainya لقى, dan data kata kerja Wiktionary mencatat مُلْقًى sebagai partisip pasif bentuk IV.',
			senseIndex: 2,
			kindEvidence: verb('ألقى-IV-1', true),
			sources: [M261, verb('ألقى-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-istalqa',
			lemma: 'اِسْتَلْقَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'berbaring telentang',
			link: 'Lane mencatat اِسْتَلْقَى sebagai berbaring (sepadan dengan نَامَ menurut K) di atas tengkuknya (JK, S, K), yaitu telentang, dan untuk benda sebagai terletak seolah-olah dilemparkan atau direntangkan (menurut T, JK, TA), yang dekat dengan asal “melempar”. Data kata kerja Wiktionary mencatat arti berbaring dan jatuh.',
			senseIndex: 2,
			sources: [L(197), verb('استلقى-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'lqy-laqan',
			lemma: 'لَقًى',
			kind: 'belum-ditentukan',
			glossId:
				'sesuatu yang dibuang atau tergeletak (Ibnu Fāris); (Wiktionary: “offal”, barang buangan); otot-otot daging (Lane, dari TA)',
			link: 'Ibnu Fāris menyebut الشيء الطريح لقى, sesuatu yang dilemparkan disebut لقى, dan menyebut الملقى dinamai لقى; ini dari asal “melempar”. Wiktionary menulis glos “offal” dan jamak أَلْقَاء; kata Inggris itu bisa berarti barang buangan, sejalan dengan Ibnu Fāris, atau jeroan, dan halaman itu tidak memperjelasnya. Lane hanya mencatat لَقًى sebagai otot-otot daging (menurut TA, di artikel ضيج).',
			senseIndex: 2,
			sources: [M261, L(198), w],
			confidence: 'low',
			note: 'Arti Wiktionary bermakna ganda dan arti di Lane berbeda; pola dan jenis tidak ditetapkan sumber.'
		}
	]
};
