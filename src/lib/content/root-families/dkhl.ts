import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('dkhl', 'دخل');
const L = (entry: number) => lane('ud0', entry);
const M = () => maqayisRef(2, 335, 'دخل');

/** د خ ل: masuk; dari situ memasukkan, bagian dalam, pemasukan, dan sesuatu yang masuk dan menimbulkan cacat. */
export const dkhl: RootFamily = {
	root: 'دخل',
	slug: 'dkhl',
	core: {
		short: 'Masuk; dari situ memasukkan, bagian dalam, pemasukan, dan yang masuk ke dalam sesuatu.',
		id: 'Ibnu Fāris menyebut akar د خ ل sebagai asal yang ajek dan mengikuti satu kaidah makna (أصل مطرد منقاس), yaitu الولوج, masuk dan menembus. Dari situ ia menyambungkan الدُّخْلَة (Lane juga mencatat دِخْلَة dan دَخْلَة), bagian batin urusan seseorang; الدَّخْل, cacat pada kehormatan (الحَسَب), “seolah-olah ada sesuatu yang masuk lalu mencacatinya”; المَدْخُول, orang kurus, karena dagingnya “seolah-olah sudah dimasuki”; dan دَخِيلُك, orang yang masuk bersamamu dalam urusanmu. Lane memberi arti pertama “masuk”, lawan خَرَجَ, dan mencatat arti-arti turunannya. Wiktionary menggolongkannya sebagai terkait “masuk”. Dari makna inti ini bercabang kata untuk memasukkan, tempat masuk, bagian dalam, pemasukan, dan hal yang masuk ke dalam sesuatu. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الوُلُوج',
		quotes: [
			maqayis(2, 335, 'دخل', 'الدال والخاء واللام أصل مطرد منقاس، وهو الولوج.'),
			maqayis(2, 335, 'دخل', 'والدخل: العيب في الحسب، وكأنه قد دخل عليه شيء عابه.'),
			laneQuote('ud0', 353, 'He, or it, entered; or went, came, passed, or got, in'),
			wiktQuote('dkhl', 'دخل', 'Related to entering')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dkhl-dakhala',
			lemma: 'دَخَلَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'masuk; memasuki; menembus',
			link: 'Kata kerja dasar yang menjadi inti akar. Lane mencatat arti masuk, lawan خَرَجَ. Ibnu Fāris memberi contoh دَخَلَ يَدْخُلُ دُخُولًا.',
			sources: [L(353), verb('دخل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-dakhala-iii',
			lemma: 'دَاخَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'masuk bersama seseorang dalam urusannya; bergaul akrab; (kerusakan) menimpa',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang dilakukan bersama atau terhadap orang lain. Lane mencatat arti masuk bersama seseorang ke dalam suatu urusan, bergaul akrab dengannya, dan kerusakan yang menimpa akal atau tubuh.',
			sources: [L(355), verb('داخل-III-1', true), M()],
			confidence: 'medium'
		},
		{
			id: 'dkhl-adkhala',
			lemma: 'أَدْخَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memasukkan; membawa masuk',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan orang atau benda melakukan perbuatan: membuat masuk. Lane mencatat arti membuat sesuatu masuk, menyisipkan, atau memasukkannya.',
			sources: [L(356), verb('أدخل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-tadakhkhala',
			lemma: 'تَدَخَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'masuk sedikit demi sedikit; ikut campur',
			link: 'Bentuk V (تَفَعَّلَ) umumnya menyatakan perbuatan yang dilakukan bertahap atau dengan usaha. Lane mencatat arti masuk sedikit demi sedikit, dan seseorang yang bersusah payah masuk ke dalam urusan. Arti ikut campur dicatat data kata kerja Wiktionary.',
			sources: [L(353), L(357), L(395), verb('تدخل-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'dkhl-tadakhala',
			lemma: 'تَدَاخَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling masuk; bercampur',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan. Lane mencatat arti bagian yang satu masuk ke bagian yang lain, sehingga bercampur dan sering menjadi padat.',
			sources: [L(358), verb('تداخل-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-dukhul',
			lemma: 'دُخُول',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'masuk; masuknya',
			link: 'Lane mencatatnya sebagai maṣdar دَخَلَ. Ibnu Fāris memberi contoh دَخَلَ يَدْخُلُ دُخُولًا, dan Wiktionary mencantumkannya sebagai maṣdar bentuk I.',
			kindEvidence: L(353),
			sources: [L(353), M(), verb('دخل-1'), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-idkhal',
			lemma: 'إِدْخَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'memasukkan; penyisipan',
			link: 'Maṣdar dari أَدْخَلَ. Lane mencatatnya bersama مُدْخَل sebagai maṣdar bentuk IV.',
			sources: [L(356), verb('أدخل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-tadakhkhul',
			lemma: 'تَدَخُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'campur tangan; masuk sedikit demi sedikit',
			link: 'Maṣdar dari تَدَخَّلَ. Arti campur tangan dicatat data kata kerja Wiktionary, sedangkan Lane mencatat arti masuk sedikit demi sedikit untuk kata kerjanya.',
			sources: [L(357), verb('تدخل-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'dkhl-madkhal',
			lemma: 'مَدْخَل',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat masuk; pintu masuk; (kiasan) cara bertindak',
			link: 'Lane mencatat arti tempat masuk, misalnya pintu masuk rumah. Secara kiasan Lane juga mencatat arti cara bertindak. Lane menyebutnya pula salah satu maṣdar دَخَلَ.',
			kindEvidence: L(389),
			sources: [L(389), L(353), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-dakhil-fail',
			lemma: 'دَاخِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang masuk; bagian dalam; yang di dalam',
			link: 'Pelaku دَخَلَ: yang masuk. Lane mencatat pemakaiannya sebagai kata benda “bagian dalam sesuatu”, lawan خَارِج, dan sebagai sifat penyakit atau cinta yang bersifat batin.',
			sources: [L(386), verb('دخل-1'), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-madkhul',
			lemma: 'مَدْخُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimasuki kerusakan; yang cacat akalnya; kurus',
			link: 'Yang dikenai perbuatan دَخَلَ. Ibnu Fāris mengartikan الْمَدْخُول sebagai orang kurus, karena dagingnya seolah-olah sudah dimasuki. Lane mencatat arti cacat pada akal atau tubuh, kurus, dan pohon kurma yang busuk di dalam.',
			sources: [L(393), M(), verb('دخل-2'), w],
			confidence: 'medium'
		},
		{
			id: 'dkhl-dakhkhal',
			lemma: 'دَخَّال',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang sering masuk',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatat arti yang banyak atau sering masuk, dan yang terbiasa masuk.',
			sources: [L(383)],
			confidence: 'medium'
		},
		{
			id: 'dkhl-dakhl',
			lemma: 'دَخْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'pemasukan (penghasilan); cacat',
			link: 'Lane menjelaskan دَخْل sebagai penghasilan yang masuk kepada seseorang dari hartanya, lawan خَرْج, dan menyebutnya pada asalnya maṣdar دَخَلَ. Lane dan Ibnu Fāris juga mencatat arti cacat; Ibnu Fāris menggambarkannya seolah-olah ada sesuatu yang masuk lalu mencacatinya.',
			kindEvidence: L(362),
			sources: [L(362), M(), w],
			confidence: 'high'
		},
		{
			id: 'dkhl-dakhal',
			lemma: 'دَخَل',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'sesuatu yang masuk ke dalam yang lain tetapi bukan bagiannya; kerusakan atau cacat',
			link: 'Lane mengutip penjelasan bahwa arti dasarnya adalah sesuatu yang masuk ke dalam sesuatu yang lain dan bukan bagian darinya. Lane juga mencatat arti keburukan atau kerusakan pada akal atau tubuh.',
			note: 'Pola فَعَل ambigu. Lane (entri دَخْل) menduga kata ini pada asalnya maṣdar, tetapi tidak menetapkannya, jadi jenis belum ditentukan.',
			sources: [L(365), L(362), w],
			confidence: 'medium'
		},
		{
			id: 'dkhl-dakhil',
			lemma: 'دَخِيل',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId:
				'orang asing yang masuk di antara suatu kaum; tamu; teman karib; kata serapan (kata yang masuk ke bahasa Arab dan bukan asli darinya)',
			link: 'Lane mencatat arti tamu, dan orang asing yang masuk ke tengah suatu kaum tanpa pertalian. Ibnu Fāris mengartikan دَخِيلُك sebagai orang yang masuk bersamamu dalam urusanmu, dan menyebut بَنُو فُلَانٍ فِي بَنِي فُلَانٍ دَخِيلٌ bila mereka menisbahkan diri bersama kaum itu. Lane juga mencatat arti kata yang bukan asli bahasa Arab tetapi dimasukkan ke dalamnya.',
			note: 'Pola فَعِيل ambigu dan sumber memberi beberapa arti tanpa menyebut jenis katanya, jadi jenis belum ditentukan.',
			sources: [L(376), L(371), M(), w],
			confidence: 'medium'
		},
		{
			id: 'dkhl-dakhiliy',
			lemma: 'دَاخِلِيّ',
			kind: 'isim-mansub',
			pattern: 'فَاعِلِيّ',
			glossId: 'yang di dalam; internal; dalam negeri',
			link: 'Kata bernisbah dari دَاخِل: yang berkaitan dengan bagian dalam. Wiktionary mencatat arti dalam, internal, dan dalam negeri (lawan asing).',
			register: 'msa',
			sources: [w],
			confidence: 'medium'
		}
	]
};
