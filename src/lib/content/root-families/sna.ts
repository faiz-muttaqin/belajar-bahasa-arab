import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_S0', entry);
const M = maqayisRef(3, 313, 'صنع');
const W = wikt('sna', 'صنع');

/**
 * ص ن ع: membuat dan mengerjakan sesuatu dengan keahlian. Ibnu Fāris: satu asal yang sahih,
 * عمل الشيء صنعا. Akar sehat: wazan dibaca dari lema.
 */
export const sna: RootFamily = {
	root: 'صنع',
	slug: 'sna',
	core: {
		short:
			'Membuat dan mengerjakan sesuatu dengan keahlian: buatan, kerajinan, industri, dan juga berpura-pura.',
		id: 'Ibnu Fāris menyebut akar ini sebagai satu asal yang sahih (أصل صحيح واحد), yaitu عمل الشيء صنعا, mengerjakan sesuatu dengan keahlian: امرأة صناع dan رجل صنع, yang cekatan dalam yang mereka kerjakan; الصنيعة, kebaikan yang diperbuat; التصنع, sikap yang dibuat-buat dan baik; المصانع, bangunan sumur dan semacamnya untuk menyiram; dan المصانعة, yang seperti suap. Ia mencatat الصنع yang berarti tusuk besi sebagai kata yang menyimpang dari asal. Lane mencatat صَنَعَ sebagai membuat atau mengerjakan sesuatu, sinonim عَمِلَ, dan menjelaskan الصُّنْع sebagai إِجَادَةُ الفِعْلِ, mengerjakan dengan baik. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan membangun dan merancang. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'عَمَلُ الشَّيْءِ صَنْعًا',
		quotes: [
			maqayis(3, 313, 'صنع', 'الصاد والنون والعين أصل صحيح واحد، وهو عمل الشيء صنعا'),
			maqayis(3, 313, 'صنع', 'والصنيعة: ما اصطنعته من خير'),
			laneQuote(
				'u_S0',
				1480,
				'He made, wrought, manufactured, fabricated, or constructed, the thing'
			),
			wiktQuote('sna', 'صنع', 'related to building and designing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sna-sanaa',
			lemma: 'صَنَعَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membuat; mengerjakan dengan keahlian',
			link: 'Kata kerja dasar akar ini. Lane mencatat صَنَعَ (مضارع يَصْنَعُ) sebagai “ia membuat, mengerjakan, menghasilkan, atau membangun sesuatu”, sinonim عَمِلَ, dan menjelaskan الصُّنْع sebagai mengerjakan dengan baik. Ibnu Fāris menulis عمل الشيء صنعا. Data kata kerja Wiktionary memberi arti membuat, menyusun, dan memproduksi.',
			sources: [L(1480), verb('صنع-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'sna-sanu',
			lemma: 'صُنْع',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'pembuatan; buatan',
			link: 'Maṣdar صَنَعَ. Lane menulis inf. n. صُنْعٌ dan صَنْعٌ untuk صَنَعَ, dan halaman Appendix Wiktionary mencatat صَنْع، صُنْع، dan صَنِيع sebagai maṣdar.',
			kindEvidence: L(1488),
			sources: [L(1488), L(1480), verb('صنع-1'), W],
			confidence: 'high'
		},
		{
			id: 'sna-sani',
			lemma: 'صَانِع',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pembuat; pengrajin',
			link: 'Pelaku صَنَعَ. Lane mencatat صَانِعٌ sebagai pengrajin, pembuat, atau pekerja dengan tangannya. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il dan halaman Appendix memberi arti pembuat, pengrajin, dan pekerja.',
			sources: [L(1504), verb('صنع-1'), W],
			confidence: 'high'
		},
		{
			id: 'sna-masnu',
			lemma: 'مَصْنُوع',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dibuat; buatan',
			link: 'Pasif صَنَعَ. Lane menyamakan صَنِيعٌ dengan مَصْنُوعٌ, “yang dibuat, dikerjakan, atau dibangun”, dan secara kiasan ucapan yang dikarang. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl.',
			sources: [L(1509), L(1497), verb('صنع-1')],
			confidence: 'high'
		},
		{
			id: 'sna-sanaah',
			lemma: 'صَنْعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'kerajinan; keterampilan; pekerjaan',
			link: 'Lane mencatat صَنْعَةٌ sebagai kerja tangan, seni, kerajinan, atau perdagangan, dan pekerjaan yang biasa dilakukan seseorang, bersama صِنَاعَة; secara khusus hasil kerja صَانِع. Halaman Appendix Wiktionary memberi arti karya, hasil keterampilan, seni, dan pekerjaan.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1492), W],
			confidence: 'high'
		},
		{
			id: 'sna-sinaah',
			lemma: 'صِنَاعَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'keterampilan; pekerjaan',
			link: 'Lane menyamakan صِنَاعَةٌ dengan صَنْعَة: pekerjaan atau keahlian yang biasa dijalani, dengan contoh صِنَاعَتُهُ رِعَايَةُ الإِبِلِ, “pekerjaannya menggembalakan unta”. Halaman Appendix Wiktionary memberi arti seni, keahlian, dan pekerjaan.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1498), L(1492), W],
			confidence: 'high'
		},
		{
			id: 'sna-sinaah-msa',
			lemma: 'صِنَاعَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'industri',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “industri” dan “manufaktur” untuk صِنَاعَة; arti ini tidak dicatat Lane.',
			note: 'Hanya dari Wiktionary. Jenis tidak ditetapkan oleh sumber.',
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'sna-sanii',
			lemma: 'صَنِيعَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'kebaikan yang diperbuat; budi baik',
			link: 'Ibnu Fāris menulis والصنيعة: ما اصطنعته من خير, “الصنيعة ialah kebaikan yang engkau perbuat”. Lane menyebutnya bagian dari صَنِيعٌ, dalam arti perbuatan baik. Halaman Appendix Wiktionary memberi arti perbuatan, kebaikan, dan jasa.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1499), L(1497), M, W],
			confidence: 'high'
		},
		{
			id: 'sna-masna',
			lemma: 'مَصْنَع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat pembuatan; tangki atau waduk air hujan',
			link: 'Lane menyebut مَصْنَعٌ dapat dipakai sebagai maṣdar dan sebagai nama tempat dan waktu, dan juga sebagai tangki atau waduk penampung air hujan (مَصْنَعَة). Ibnu Fāris menulis والمصانع: ما يصنع من بئر وغيرها للسقي, “yang dibangun berupa sumur dan sebagainya untuk menyiram”.',
			note: 'Jenis dipilih dari pernyataan Lane bahwa kata ini nama tempat.',
			kindEvidence: L(1507),
			sources: [L(1507), L(1508), M],
			confidence: 'high'
		},
		{
			id: 'sna-masna-msa',
			lemma: 'مَصْنَع',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'pabrik',
			register: 'msa',
			link: 'Halaman Appendix Wiktionary memberi arti “pabrik; pemintalan; tempat usaha” untuk مَصْنَع; arti masa kini ini tidak dicatat Lane atau Ibnu Fāris.',
			note: 'Hanya dari Wiktionary.',
			kindEvidence: W,
			sources: [W],
			confidence: 'low'
		},
		{
			id: 'sna-sannaa',
			lemma: 'صَنَّعَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengolah secara industri; mengindustrialisasi',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menjelaskan صَنَّعَ dengan merujuk ke bentuk I, dan data kata kerja Wiktionary memberi arti memproduksi, mengolah, dan mengindustrialisasi. Artinya sejalan dengan arah itu.',
			note: 'Arti “mengindustrialisasi” hanya dari Wiktionary.',
			register: 'msa',
			sources: [L(1481), verb('صنع-II-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'sna-tasni',
			lemma: 'تَصْنِيع',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengolahan; industrialisasi',
			link: 'Maṣdar صَنَّعَ menurut data kata kerja Wiktionary; halaman Appendix memberi arti pembuatan, pengolahan, dan industrialisasi.',
			note: 'Arti “industrialisasi” hanya dari Wiktionary.',
			register: 'msa',
			sources: [verb('صنع-II-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'sna-sanaa-iii',
			lemma: 'صَانَعَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membujuk dengan lembut; menyuap; menjalin kerja sama demi keuntungan',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menjelaskan مُصَانَعَة sebagai melakukan sesuatu kepada seseorang agar ia melakukan hal lain sebagai balasan, lalu secara kiasan membujuk dengan halus. Ibnu Fāris menulis المصانعة, وهي كالرشوة, “مصانعة ialah seperti suap”.',
			sources: [L(1482), M, W],
			confidence: 'high'
		},
		{
			id: 'sna-tasannaa',
			lemma: 'تَصَنَّعَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berpura-pura; membuat-buat sikap',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan berusaha menjadi atau menampakkan diri sebagai (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تَصَنُّع sebagai berlagak menampakkan cara bertindak yang baik, sambil menyembunyikan keadaan sebenarnya, dan untuk perempuan memperindah diri. Ibnu Fāris menulis والتصنع: حسن السمت. Data kata kerja Wiktionary memberi arti berpura-pura.',
			sources: [L(1484), verb('تصنع-V-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'sna-istanaa',
			lemma: 'اِصْطَنَعَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'memesan untuk dibuat; membuat; mengada-adakan',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri atau untuk kepentingan pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menunjuk اِصْطَنَعَ ke bentuk I dan mencatat اِصْطِنَاع menurut al-Rāghib sebagai melampaui kebiasaan dalam berbuat baik. Ibnu Fāris menulis والصنيعة: ما اصطنعته من خير. Data kata kerja Wiktionary memberi arti memesan untuk dibuat, memproduksi, dan berpura-pura.',
			sources: [L(1485), verb('اصطنع-VIII-1', true), M, W],
			confidence: 'high'
		},
		{
			id: 'sna-mustana',
			lemma: 'مُصْطَنَع',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'yang dibuat-buat; buatan',
			link: 'Pasif اِصْطَنَعَ menurut data kata kerja Wiktionary (isim maf‘ūl bentuk VIII), dan halaman Appendix memberi arti buatan, tiruan, dan palsu.',
			note: 'Arti “buatan” dan “tiruan” hanya dari Wiktionary.',
			kindEvidence: verb('اصطنع-VIII-1', true),
			register: 'msa',
			sources: [verb('اصطنع-VIII-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'sna-istasnaa',
			lemma: 'اِسْتَصْنَعَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta dibuatkan',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat استصنعهُ menurut O sebagai “ia memintanya dibuatkan untuknya”. Halaman Appendix Wiktionary memberi arti meminta seseorang membuat sesuatu.',
			sources: [L(1486), W],
			confidence: 'high'
		}
	]
};
