import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('bny', 'بني');
const L = (entry: number) => lane('ub0', entry);
const M = (page: number) => maqayisRef(1, page, 'بني');

/**
 * ب ن ي: membangun. Akar lemah (huruf akhir ي): pola ditulis eksplisit, tidak dibaca dari lema.
 * Lane menulis akar ini بنى; data Wiktionary memakai بني.
 */
export const bny: RootFamily = {
	root: 'بني',
	slug: 'bny',
	core: {
		short:
			'Membangun sesuatu dengan menyatukan bagian-bagiannya; dari situ bangunan dan pembangun.',
		id: 'Ibnu Fāris menyebut akar ب ن ي sebagai satu asal (أصل واحد), yaitu بناء الشيء بضم بعضه إلى بعض: membangun sesuatu dengan menyatukan sebagian dengan sebagian lainnya. Contohnya بنيت البناء أبنيه, nama مكة البنية, dan قوس بانية, busur yang melekat pada talinya. Lane mencatat بَنَاهُ sebagai membangun, menyusun, atau mendirikan, lawan هَدَمَهُ. Dengan keterangan “dari situ”, Lane mencatat بَنَى عَلَى أَهْلِهِ (memboyong istri; menurut ISk bermula dari pengantin laki-laki yang mendirikan kemah baru). Lane juga mencatat pemakaian untuk kemuliaan, yang menurut banyak ahli kiasan, serta بَنَى لَحْمَهُ: makanan menumbuhkan dagingnya. Wiktionary mencatat akar ini terkait “membangun”. Huruf akhir ي pada akar ini membuat pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Untuk اِبْنٌ, Ibnu Fāris tidak memuatnya di entri ini tetapi di entri tersendiri (بنو), yang ia rumuskan sebagai sesuatu yang lahir dari sesuatu (الشيء يتولد عن الشيء); Lane memuatnya di artikel akar ini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'بِنَاءُ الشَّيْءِ بِضَمِّ بَعْضِهِ إِلَى بَعْضٍ',
		quotes: [
			maqayis(1, 302, 'بني', 'الباء والنون والياء أصل واحد، وهو بناء الشيء بضم بعضه إلى بعض.'),
			maqayis(1, 302, 'بني', 'ويقال قوس بانية، وهي التي بنت على وترها'),
			laneQuote('ub0', 1828, 'He built it; framed it; constructed it'),
			wiktQuote('bny', 'بني', 'related to building')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'bny-bana',
			lemma: 'بَنَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membangun; mendirikan',
			link: 'Ibnu Fāris memberi contoh بنيت البناء أبنيه, “aku membangun bangunan”. Lane mencatat بَنَاهُ sebagai membangun atau mendirikan (rumah atau kemah), lawan هَدَمَهُ. Lane juga mencatat arti turunan بَنَى عَلَى أَهْلِهِ, memboyong istri pada pernikahan, dan menambahkan dalam kurung siku بَنَى كَلِمَةً, membentuk kata atau menjadikannya tetap akhirnya.',
			sources: [L(1828), verb('بنى-1'), verb('بنى-2'), M(302), w],
			confidence: 'high'
		},
		{
			id: 'bny-bina',
			lemma: 'بِنَاء',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'pembangunan; bangunan',
			link: 'Lane mencatat بِنَآءٌ sebagai maṣdar بَنَاهُ yang kemudian dipakai untuk sesuatu yang dibangun, yaitu bangunan; jamaknya أَبْنِيَةٌ. Lane juga mencatatnya sebagai kemah yang dihuni orang badui. Ibnu Fāris memakai البناء dalam بنيت البناء.',
			kindEvidence: L(1828),
			sources: [L(1844), L(1828), verb('بنى-1'), M(302), w],
			confidence: 'high'
		},
		{
			id: 'bny-bunyan',
			lemma: 'بُنْيَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId: 'bangunan; hal membangun',
			link: 'Lane mencatat بُنْيَانٌ di antara maṣdar بَنَاهُ, lalu juga bermakna bangunan. Lane menambahkan bahwa menurut Ṣiḥāḥ ia berarti dinding, dan menurut al-Rāghib (dalam Tāj al-‘Arūs) ia dapat berupa kata kolektif untuk bangunan yang tunggalnya بُنْيَانَة.',
			kindEvidence: L(1828),
			sources: [L(1844), L(1828), verb('بنى-1'), w],
			confidence: 'high'
		},
		{
			id: 'bny-binyah',
			lemma: 'بِنْيَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'bentuk atau cara membangun; struktur; keadaan bawaan (seseorang)',
			link: 'Lane mencatat بِنْيَةٌ di antara maṣdar بَنَاهُ, dan pada entrinya sendiri sebagai bentuk atau cara membangun atau menyusun, kata sepola مِشْيَةٌ dan رِكْبَةٌ, serta dalam kurung siku “bentuk atau cara pembentukan sebuah kata”. Lane juga mencatat arti keadaan bawaan, misalnya فُلَانٌ صَحِيحُ البِنْيَةِ. Lane menyebut بُنْيَةٌ searti. Wiktionary mendaftarkan بِنْيَة bersama بُنْيَة dengan arti “struktur”.',
			kindEvidence: L(1828),
			sources: [L(1840), L(1844), L(1828), w],
			confidence: 'high'
		},
		{
			id: 'bny-binayah',
			lemma: 'بِنَايَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'pembangunan; (juga) pembangunan kemuliaan',
			link: 'Lane mencatat بِنَايَةٌ di antara maṣdar بَنَاهُ, dan menambahkan bahwa kata ini kadang dipakai untuk kemuliaan: menurut Lane banyak orang menganggap pemakaian itu kiasan, sebagian menganggapnya makna asli.',
			kindEvidence: L(1828),
			sources: [L(1828), w],
			confidence: 'high'
		},
		{
			id: 'bny-ban',
			lemma: 'بَانٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang membangun; pembangun',
			link: 'Pelaku بَنَى: Lane memuatnya dalam kurung siku sebagai “yang membangun, menyusun, mendirikan”. Lane juga mencatat بَانٍ sebagai pengantin laki-laki, dari بَنَى عَلَى أَهْلِهِ, dan قَوْسٌ بَانِيَةٌ sebagai busur yang melekat pada talinya, yang juga disebut Ibnu Fāris.',
			sources: [L(1849), verb('بنى-1'), M(302)],
			confidence: 'high'
		},
		{
			id: 'bny-mabni',
			lemma: 'مَبْنِيّ',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dibangun',
			link: 'Isim maf‘ūl dari بَنَى. Lane memuatnya dalam kurung siku sebagai “dibangun”, dan أَرْضٌ مَبْنِيَّةٌ sebagai tanah yang dibangun di atasnya. Pada entri بَنَاهُ, Lane juga menjelaskan بِنَاءُ كَلِمَةٍ sebagai kata yang akhirnya selalu tetap, berupa sukun atau satu harakat, bukan karena pengaruh amil, seolah-olah kata itu bangunan yang tetap.',
			note: 'Pemakaian tata bahasa (kata yang akhirnya tetap) disimpulkan dari penjelasan Lane tentang بِنَاءُ كَلِمَةٍ dan بُنِيَتْ عَلَى السُّكُونِ; Lane tidak menuliskannya pada مَبْنِيّ.',
			sources: [L(1864), L(1828), verb('بنى-1')],
			confidence: 'high'
		},
		{
			id: 'bny-bannaa-maker',
			lemma: 'بَنَّاء',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'tukang bangunan; pembangun; arsitek',
			link: 'Lane mencatat بَنَّآءٌ sebagai pembangun, yaitu orang yang pekerjaannya membangun, juga arsitek. Wiktionary mencatatnya sebagai kata benda pekerjaan, “pembangun”.',
			note: 'Pola فَعَّال di sini menunjuk pekerjaan; sumber tidak menetapkan jenisnya.',
			sources: [L(1848), w],
			confidence: 'high'
		},
		{
			id: 'bny-mabna',
			lemma: 'مَبْنًى',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعَل',
			glossId: 'konstruksi',
			link: 'Wiktionary mencatat مَبْنًى dengan arti “konstruksi”, dan mendaftarkan مَبَانٍ di bawahnya. Lane tidak memuat مَبْنًى; ia memuat مِبْنَاةٌ, kata yang berbeda. Sumber yang dipakai tidak menetapkan jenis katanya.',
			note: 'Hanya Wiktionary yang memuat kata ini.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'bny-ibtana',
			lemma: 'اِبْتَنَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'membangun; mendirikan; (juga) menjadi terbangun',
			link: 'Lane menyebut اِبْتَنَاهُ searti dengan بَنَاهُ, dan mencatat اِبْتَنَى juga sebagai “menjadi terbangun”. Data kata kerja Wiktionary mencatat arti “membangun, mendirikan”.',
			sources: [L(1832), L(1828), verb('ابتنى-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'bny-banna',
			lemma: 'بَنَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membangun; membangun banyak atau berulang kali',
			link: 'Lane mencatat بَنَّاهُ searti dengan بَنَاهُ, atau dengan tasydid yang menunjukkan banyaknya atau berulangnya perbuatan, atau perbuatan itu dikenakan pada banyak objek; contohnya بَنَّى قُصُورًا, “ia membangun istana-istana”.',
			sources: [L(1828), L(1829), w],
			confidence: 'high'
		},
		{
			id: 'bny-tabanna',
			lemma: 'تَبَنَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengangkat (seseorang) sebagai anak; mengadopsi',
			link: 'Lane mencatat تَبَنَّاهُ sebagai mengangkatnya sebagai anak, atau mengakuinya sebagai anak. Data kata kerja Wiktionary menambahkan arti “menyatakan bertanggung jawab atas suatu peristiwa”. Lane tidak menjelaskan hubungan arti ini dengan membangun pada entri tersebut.',
			sources: [L(1831), verb('تبنى-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'bny-ibn',
			lemma: 'اِبْن',
			kind: 'belum-ditentukan',
			glossId: 'anak laki-laki; putra',
			link: 'Lane memuat اِبْنٌ di dalam artikel akar ini dan mencatat penjelasan al-Rāghib (dalam Tāj al-‘Arūs): ia disebut demikian karena ia “bangunan” ayahnya. Lane juga memuat perselisihan ahli bahasa tentang huruf akhir yang dibuang, و atau ي. Entri (بني) Ibnu Fāris tidak menyebut kata ini, dan halaman akar Wiktionary tidak mendaftarkannya; banyak ahli yang dikutip Lane menganggap huruf akhirnya و (asal بَنَوٌ), bukan ي.',
			note: 'Ibnu Fāris membahas اِبْنٌ di entri tersendiri (بنو), jld. 1 hlm. 303, dengan huruf akhir و (وأصل بنائه بنو) dan makna tersendiri: الشيء يتولد عن الشيء, sesuatu yang lahir dari sesuatu. Hubungan dengan “membangun” di sini hanya bersumber dari satu penjelasan yang dicatat Lane.',
			sources: [L(1852), maqayisRef(1, 303, 'بني', 'بنو')],
			confidence: 'medium'
		},
		{
			id: 'bny-bint',
			lemma: 'بِنْت',
			kind: 'belum-ditentukan',
			glossId: 'anak perempuan; putri',
			link: 'Lane mencatat بِنْتٌ (jamak بَنَاتٌ) sebagai bentuk perempuan dari اِبْنٌ, dan membahas bersamanya asal huruf akhir yang dibuang, و atau ي. Ibnu Fāris tidak menyebut kata ini di entri (بني).',
			note: 'Di entri (بنو), jld. 1 hlm. 303, Ibnu Fāris hanya menyebut بنت ketika berkata nisbahnya juga بنوي. Lane tidak menghubungkan بِنْت dengan “membangun”; kata ini ikut di sini sebagai bentuk perempuan اِبْنٌ.',
			sources: [L(1833), L(1852), maqayisRef(1, 303, 'بني', 'بنو')],
			confidence: 'medium'
		},
		{
			id: 'bny-bunayy',
			lemma: 'بُنَيّ',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'anak laki-laki kecil; (sapaan sayang) “anakku”',
			link: 'Lane mencatat بُنَىٌّ sebagai bentuk kecil (taṣghīr) dari اِبْنٌ, “anak laki-laki kecil”, dan dalam kurung siku sebagai sapaan sayang, misalnya يَا بُنَيَّ.',
			kindEvidence: L(1845),
			note: 'Lane menulis asalnya بُنَيْوٌ, dengan huruf akhir و.',
			sources: [L(1845)],
			confidence: 'medium'
		},
		{
			id: 'bny-baniyyah',
			lemma: 'بَنِيَّة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'bangunan; (dengan al-) sebutan untuk Ka‘bah',
			link: 'Lane mencatat البَنِيَّةُ pada dasarnya berarti bangunan, tetapi secara khusus dipakai untuk Ka‘bah karena kemuliaannya; Ka‘bah juga disebut بَنِيَّةُ إِبْرَاهِيمَ karena ia membangunnya (menurut Tāj al-‘Arūs). Ibnu Fāris menyebut وتسمى مكة البنية. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(1847), M(302)],
			confidence: 'high'
		}
	]
};
