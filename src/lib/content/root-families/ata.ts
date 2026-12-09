import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ata', 'عطو');
const L = (entry: number) => lane('u_E0', entry);
const M = (page: number) => maqayisRef(4, page, 'عطو');

/**
 * ع ط و: mengambil dan menyodorkan (memberi). Akar lemah (huruf akhir و): pola ditulis eksplisit,
 * tidak dibaca dari lema. Data kata kerja bentuk I `عط-1` di repositori milik akar lain (عطط) dan
 * tidak dipakai.
 */
export const ata: RootFamily = {
	root: 'عطو',
	slug: 'ata',
	core: {
		short:
			'Mengambil dan menyodorkan; dari mengulurkan tangan untuk mengambil bercabang memberi, pemberian, dan saling memberi.',
		id: 'Ibnu Fāris menyebut akar ع ط و sebagai satu asal yang sahih, yang menunjukkan أخذ (mengambil) dan مناولة (menyodorkan, menyerahkan dengan tangan), dan menurutnya cabangnya tidak keluar dari kedua hal itu. Ia memulai dengan العطو: التناول باليد (mengambil dengan tangan), dan memberi contoh kijang yang يعطو, yaitu mengangkat kedua kaki depannya memanjang ke pohon untuk mengambil daun. Ia mengutip al-Khalīl bahwa الإعطاء (memberi) diambil dari kata itu, dan menyebut المعاطاة sebagai المناولة. Lane mencatat عَطْوٌ sebagai tindakan mengangkat kepala dan tangan untuk mengambil sesuatu. Wiktionary menggolongkan akar ini sebagai “terkait mengulurkan tangan (untuk memberi, menyerahkan, menawarkan, juga mengambil sesuatu)”. Akar ini lemah: huruf akhir و tampak pada عَطْو tetapi menjadi alif atau ى pada عَطَا dan أَعْطَى, sehingga pola kata ditulis eksplisit. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْأَخْذ وَالْمُنَاوَلَة',
		quotes: [
			maqayis(4, 353, 'عطو', 'أصل واحد صحيح يدل على أخذ ومناولة، لا يخرج الباب عنهما'),
			maqayis(4, 353, 'عطو', 'قال الخليل: ومنه اشتق الإعطاء. والمعاطاة: المناولة'),
			laneQuote('u_E0', 2009, 'The act of raising the head and the hands (K, TA) to take a thing.'),
			wiktQuote('ata', 'عطو', 'related to stretching forth or extending hands')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ata-ata',
			lemma: 'عَطَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengambil dengan tangan; menjulurkan diri untuk mengambil',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut فالعطو: التناول باليد (mengambil dengan tangan) dan kijang yang يعطو mengangkat kaki depannya ke pohon untuk mengambil daun. Lane mencatat عَطَوْتُ الشَّيْءَ sebagai “aku mengambil benda itu dengan tangan” (S), sepadan dengan تَنَاوَلْتُهُ.',
			sources: [M(353), L(2009), L(2014)],
			confidence: 'high'
		},
		{
			id: 'ata-atw',
			lemma: 'عَطْو',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'hal mengambil dengan tangan; hal mengangkat kepala dan tangan untuk mengambil',
			link: 'Maṣdar عَطَا. Lane menulis عَطَا dengan maṣdar عَطْوٌ, dan menyebut عَطْوٌ sebagai tindakan mengangkat kepala dan tangan untuk mengambil sesuatu (K, TA) serta sepadan dengan تَنَاوُل (K). Halaman akar Wiktionary menuliskannya sebagai maṣdar bentuk I.',
			kindEvidence: L(2009),
			sources: [L(2009), L(2014), w],
			confidence: 'high'
		},
		{
			id: 'ata-aata',
			lemma: 'أَعْطَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi',
			link: 'Ibnu Fāris mengutip al-Khalīl bahwa الإعطاء diambil dari العطو (mengambil dengan tangan). Lane mencatat أَعْطَاهُ الشَّيْءَ sebagai “ia memberinya sesuatu”, yaitu menyerahkan dengan tangan sebagai pemberian (مُنَاوَلَة). Data kata kerja Wiktionary mencatat arti memberi.',
			sources: [M(353), L(2012), verb('أعطى-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ata-iataa',
			lemma: 'إِعْطَاء',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberian; tindakan memberi',
			link: 'Maṣdar أَعْطَى. Lane mencatat إِعْطَاء sebagai tindakan memberi, menyodorkan, atau menawarkan, yaitu memberi dengan tangan sebagai pemberian, sepadan dengan مُنَاوَلَة. Halaman akar Wiktionary menuliskannya sebagai maṣdar bentuk IV.',
			sources: [L(2012), verb('أعطى-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ata-ataa',
			lemma: 'عَطَاء',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'pemberian; hadiah; yang diberikan',
			link: 'Ibnu Fāris menyebut والعطاء: اسم لما يعطى, yaitu nama bagi apa yang diberikan, dan menyamakannya dengan العطية. Lane menulis عَطَاء sebagai kata benda dari أَعْطَى (menurut S, Msb) yang berarti tindakan memberi, dan juga benda yang diberikan; jamaknya أَعْطِيَة dan أَعْطِيَات. Halaman akar dan data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk IV.',
			kindEvidence: verb('أعطى-IV-1', true),
			sources: [M(353), L(2020), verb('أعطى-IV-1', true), w],
			confidence: 'high',
			note: 'Lane menyebut عَطَاء kata benda yang dipakai seperti maṣdar (isim maṣdar) dari أَعْطَى, bukan maṣdar qiyāsī; Wiktionary mendaftarkannya sebagai maṣdar bentuk IV. Pola فَعَال ambigu.'
		},
		{
			id: 'ata-atiyyah',
			lemma: 'عَطِيَّة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'pemberian; sesuatu yang diberikan',
			link: 'Ibnu Fāris menyebut العطاء sebagai nama bagi apa yang diberikan, yaitu العطية, dengan jamak عطايا. Lane menulis عَطِيَّة sepadan dengan عَطَاء dalam arti benda yang diberikan; menurut sebagian ahli (TA), عَطَاء adalah kata kolektif dan bila yang dimaksud satu, orang berkata عَطِيَّة.',
			sources: [M(353), L(2020), L(2024), w],
			confidence: 'high',
			note: 'Pola فَعِيلَة ambigu; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'ata-muti',
			lemma: 'مُعْطٍ',
			kind: 'isim-fail',
			verbForm: 4,
			glossId: 'pemberi; yang memberi',
			link: 'Pelaku أَعْطَى. Lane menulis مُعْطٍ dengan arti “memberi” (kurung siku Lane) dan memberi contoh bentuk sambungannya. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk IV.',
			kindEvidence: verb('أعطى-IV-1', true),
			sources: [L(2027), verb('أعطى-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'ata-muatayat',
			lemma: 'مُعْطَيَات',
			kind: 'belum-ditentukan',
			glossId: 'data',
			link: 'Halaman akar Wiktionary mendaftarkan kata ini di bawah akar ini sebagai bentuk jamak dan mengartikannya “data”. Sumber tidak menjelaskan percabangan maknanya dari akar.',
			register: 'msa',
			sources: [w],
			confidence: 'low',
			note: 'Arti modern; hanya satu sumber (Wiktionary).'
		},
		{
			id: 'ata-muaataah',
			lemma: 'مُعَاطَاة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'penyerahan; hal menyodorkan sesuatu; saling memberi',
			link: 'Ibnu Fāris menyebut والمعاطاة: المناولة. Lane menulis مُعَاطَاة di samping إِعْطَاء sebagai tindakan memberi atau menyodorkan, dan data kata kerja Wiktionary mendaftarkannya sebagai maṣdar عَاطَى. Lane (entri bentuk III) menjelaskan عَاطَيْتُ الأَرْطَالَ, dalam kurung siku, sebagai saling memberi takaran minuman.',
			sources: [M(353), L(2012), L(2011), verb('عاطى-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'ata-aata-iii',
			lemma: 'عَاطَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'memberikan; menyodorkan',
			link: 'Ibnu Fāris menyebut عاطى الصبي أهله: si anak bekerja dan menyodorkan apa yang mereka inginkan. Lane menulis عَاطَاهُ إِيَّاهُ sebagai “ia memberinya benda itu”, dengan maṣdar مُعَاطَاة dan عِطَاء. Data kata kerja Wiktionary mencatat arti memberi.',
			sources: [M(353), L(2011), L(2012), verb('عاطى-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'ata-taaata',
			lemma: 'تَعَاطَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'mengambil dengan tangan; menjalankan, menekuni, atau mengambil alih sesuatu',
			link: 'Lane mencatat تَعَاطَاهُ sebagai “ia mengambilnya dengan tangan”, sepadan dengan تَنَاوَلَهُ, dan هُوَ يَتَعَاطَى كَذَا sebagai “ia mengambil hal itu”; dalam kurung siku Lane menambahkan “ia menekuni sesuatu”. Ibnu Fāris menyebut pendapat bahwa التعاطي adalah mengambil apa yang bukan haknya. Data kata kerja Wiktionary mencatat arti mengambil, meminum atau mengambil obat, dan mengambil alih.',
			sources: [M(354), L(2014), verb('تعاطى-VI-1', true)],
			confidence: 'high'
		},
		{
			id: 'ata-istaata',
			lemma: 'اِسْتَعْطَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta pemberian',
			link: 'Lane mencatat اِسْتَعْطَى sebagai “ia meminta suatu pemberian”, dan اِسْتَعْطَى النَّاسَ بِكَفِّهِ sebagai “ia meminta (pemberian) kepada orang-orang dengan telapak tangannya”. Data kata kerja Wiktionary mencatat arti meminta-minta sedekah.',
			sources: [L(2015), verb('استعطى-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ata-mitaa',
			lemma: 'مِعْطَاء',
			kind: 'mubalaghah',
			pattern: 'مِفْعَال',
			glossId: 'orang yang banyak atau sering memberi',
			link: 'Lane menulis مِعْطَآء sebagai laki-laki atau perempuan yang banyak atau sering memberi, dengan jamak مَعَاطِيّ dan مَعَاطٍ. Halaman akar Wiktionary mencatatnya di antara kata sifat.',
			kindEvidence: L(2028),
			sources: [L(2028), w],
			confidence: 'high',
			note: 'Pola مِفْعَال ambigu; jenis mubālaghah dipilih karena Lane mengartikannya “banyak atau sering memberi”.'
		},
		{
			id: 'ata-aati',
			lemma: 'عَاطٍ',
			kind: 'belum-ditentukan',
			glossId: 'kijang yang menjulurkan kepalanya untuk mengambil daun pohon',
			link: 'Lane mencatat عَاطٍ sebagai kijang yang mengangkat kepalanya untuk mengambil daun pohon, dan peribahasa عَاطٍ بِغَيْرِ أَنْوَاطٍ, “mengambil padahal tak ada yang tergantung”, yang dipakai untuk orang yang mengaku memiliki sesuatu yang tidak dimilikinya. Ibnu Fāris juga menyebut peribahasa itu dan menjelaskannya sebagai orang yang meninggi menuju suatu perkara padahal tak punya sarananya.',
			sources: [M(354), L(2025)],
			confidence: 'high'
		}
	]
};
