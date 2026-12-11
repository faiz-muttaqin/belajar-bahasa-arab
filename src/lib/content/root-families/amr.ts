import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('u_A0', entry);
const M1 = maqayisRef(1, 137, 'ءمر', 'أمر');
const M2 = maqayisRef(1, 138, 'ءمر', 'أمر');
const M3 = maqayisRef(1, 139, 'ءمر', 'أمر');
const W = wikt('amr', 'ءمر');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * أ م ر (Wiktionary: ء م ر): menurut Ibnu Fāris lima asal: urusan, perintah (lawan larangan), tumbuh
 * dan berkah, tanda dan penanda waktu, dan keheranan. Akar berhamzah: wazan ditulis eksplisit. Cabang
 * di bawah memakai tiga asal pertama dan keempat; asal kelima (keheranan) tidak dibahas.
 */
export const amr: RootFamily = {
	root: 'ءمر',
	slug: 'amr',
	core: {
		short: 'Beberapa asal: urusan dan perintah (lawan larangan), tumbuh banyak, dan tanda.',
		id: 'Ibnu Fāris menyebut akar ini sebagai lima asal (أصول خمسة): الأمر من الأمور, urusan atau perkara; الأمر ضد النهي, perintah lawan larangan; الأمر النماء والبركة, tumbuh banyak dan berkah; المعلم, tanda dan penanda waktu; dan العجب, keheranan. Dari asal perintah ia mencantumkan الإمرة والإمارة dan pemiliknya أمير ومؤمر, dan أمرت فلانا, “aku menjadikannya amir”. Lane mencatat أَمَرَهُ sebagai memerintah, menyuruh, dan الأَمْر sebagai kebalikan dari النَّهْي. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan memerintah atau mengajar. Karena Ibnu Fāris memisahkan asal, cabang di bawah diberi nomor asal menurut urutannya: Asal ke-1 untuk urusan, Asal ke-2 untuk perintah, Asal ke-3 untuk tumbuh banyak, Asal ke-4 untuk tanda; asal ke-5 (keheranan) tidak dipakai. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْأَمْرُ ضِدُّ النَّهْيِ',
		senses: [
			'urusan; perkara',
			'perintah; kepemimpinan; musyawarah',
			'tumbuh banyak dan berkah',
			'tanda; penanda waktu'
		],
		quotes: [
			maqayis(1, 137, 'ءمر', 'الهمزة والميم والراء أصول خمسة', 'أمر'),
			maqayis(1, 137, 'ءمر', 'والأمر الذي هو نقيض النهي قولك افعل كذا', 'أمر'),
			laneQuote('u_A0', 1274, 'He consulted him respecting his affair, or case'),
			wiktQuote('amr', 'ءمر', 'related to commanding or instructing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'amr-amara',
			lemma: 'أَمَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memerintah; menyuruh',
			link: 'Kata kerja dasar asal ke-2. Lane mencatat أَمَرَهُ (مضارع يَأْمُرُ) sebagai “ia memerintahnya, menyuruhnya”, lawan نَهَى. Ibnu Fāris menulis والأمر الذي هو نقيض النهي قولك افعل كذا. Data kata kerja Wiktionary memberi arti memerintah dan menugaskan.',
			senseIndex: 1,
			sources: [L(1272), verb('أمر-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'amr-amr',
			lemma: 'أَمْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'perintah; (juga) urusan atau perkara',
			link: 'Maṣdar أَمَرَ. Lane menulis inf. n. أَمْرٌ untuk أَمَرَهُ, dan memaknainya sebagai perintah, jamaknya أَوَامِر, lawan نَهْىٌ; Lane juga menyebut أَمْر dalam arti حَال (keadaan atau perkara) dengan jamak أُمُور. Ibnu Fāris menulis الأمر من الأمور, “الأمر ialah satu dari الأمور”, dan juga الأمر ضد النهي.',
			note: 'Kata أَمْر yang sama dipakai untuk dua asal Ibnu Fāris, perintah dan urusan; keduanya dicakup di sini.',
			kindEvidence: L(1272),
			senseIndex: 1,
			sources: [L(1280), L(1272), verb('أمر-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'amr-amir-pelaku',
			lemma: 'آمِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memerintah',
			link: 'Pelaku أَمَرَ. Lane mencatat آمِرٌ sebagai partisip aktif أَمَرَهُ, dan data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			senseIndex: 1,
			sources: [L(1299), verb('أمر-1')],
			confidence: 'high'
		},
		{
			id: 'amr-mamur',
			lemma: 'مَأْمُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diperintah; petugas',
			link: 'Pasif أَمَرَ. Lane mencatat مَأْمُورٌ sebagai partisip pasif أَمَرَهُ, dan data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl. Lane dan Ibnu Fāris juga memakai مَأْمُورَة untuk kuda betina yang banyak anaknya (arti dari asal tumbuh banyak).',
			note: 'Arti “petugas” bukan dari sumber; arti pokok adalah yang diperintah.',
			senseIndex: 1,
			sources: [L(1308), verb('أمر-1'), M2],
			confidence: 'high'
		},
		{
			id: 'amr-amir',
			lemma: 'أَمِير',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'pemimpin; penguasa; komandan; amir',
			link: 'Ibnu Fāris menulis الإمرة والإمارة, وصاحبها أمير ومؤمر, “jabatan pemimpin dan pemiliknya أمير”. Lane mencatat أَمِيرٌ sebagai yang memegang perintah: komandan, gubernur, penguasa, pangeran, jamaknya أُمَرَاء. Data kata kerja Wiktionary mencatat أَمِير sebagai bentuk pelaku أَمَرَ dalam arti menjadi amir.',
			kindEvidence: verb('أمر-2'),
			senseIndex: 1,
			sources: [L(1289), verb('أمر-2'), M1, W],
			confidence: 'high'
		},
		{
			id: 'amr-imarah',
			lemma: 'إِمَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'kepemimpinan; jabatan amir; wilayah amir',
			link: 'Lane menyamakan إِمَارَة dengan إِمْرَة, jabatan dan kekuasaan seorang pemimpin, dan memakainya juga untuk pemiliknya. Ibnu Fāris menulis ومن هذا الباب الإمرة والإمارة. Halaman Appendix Wiktionary memberi arti “keadaan seseorang menjadi amir”.',
			note: 'Arti “emirat” (wilayah) hanya penggunaan modern dan tidak dicatat sumber ini. Jenis tidak ditetapkan.',
			senseIndex: 1,
			sources: [L(1291), L(1285), M1, W],
			confidence: 'high'
		},
		{
			id: 'amr-ammar',
			lemma: 'أَمَّار',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang sering memerintah',
			link: 'Lane mencatat أَمَّارٌ sebagai “yang biasa memerintah”, dan dari situ النَّفْسُ الأَمَّارَةُ, jiwa yang cenderung memerintahkan keburukan. Pola فَعَّال pada umumnya menyatakan yang banyak atau terbiasa melakukan perbuatan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane sejalan.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Istilah “jiwa yang memerintahkan” menunggu tinjauan ustadz.',
			kindEvidence: L(1297),
			senseIndex: 1,
			sources: [L(1297), W],
			confidence: 'high'
		},
		{
			id: 'amr-ammara',
			lemma: 'أَمَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengangkat sebagai pemimpin atau amir',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat أمّرهُ (maṣdar تَأْمِير) sebagai “ia mengangkatnya sebagai komandan, gubernur, atau pemimpin”. Data kata kerja Wiktionary memberi arti memberi wewenang atau mengangkat amir. Artinya sejalan dengan arah itu.',
			senseIndex: 1,
			sources: [L(1273), verb('أمر-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'amr-amara-iii',
			lemma: 'آمَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'bermusyawarah dengan; meminta pendapat',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat آمرهُ فِى أَمْرِهِ (maṣdar مُؤَامَرَة) sebagai “ia meminta pendapatnya dalam urusannya”. Data kata kerja Wiktionary memberi arti meminta nasihat dan berkonsultasi. Ibnu Fāris juga mengutip Ibn al-A‘rābī bahwa أمرته dan آمرته bermakna sama dalam arti perintah.',
			note: 'Arti “persekongkolan” untuk مُؤَامَرَة pada masa kini tidak dicatat sumber ini.',
			senseIndex: 1,
			sources: [L(1274), verb('آمر-III-1', true), M1, W],
			confidence: 'high'
		},
		{
			id: 'amr-taamara-v',
			lemma: 'تَأَمَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'diangkat sebagai pemimpin; berkuasa; bertindak sebagai amir',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تأمّر sebagai “ia menjadi atau diangkat sebagai komandan, gubernur, atau pemimpin”, dan menerima kekuasaan. Data kata kerja Wiktionary memberi arti berkuasa dan bertindak sebagai amir.',
			senseIndex: 1,
			sources: [L(1276), verb('تأمر-V-1', true), W],
			confidence: 'high'
		},
		{
			id: 'amr-taamara-vi',
			lemma: 'تَآمَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling bermusyawarah',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menunjuk تَآمَرَ ke bentuk VIII, yaitu saling meminta pertimbangan. Data kata kerja Wiktionary memberi arti bermusyawarah bersama.',
			senseIndex: 1,
			sources: [L(1277), verb('تآمر-VI-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'amr-taamara-vi-msa',
			lemma: 'تَآمَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'bersekongkol',
			register: 'msa',
			link: 'Data kata kerja Wiktionary memberi arti bersekongkol untuk تَآمَرَ, di samping arti bermusyawarah; arti ini tidak dicatat Lane.',
			note: 'Arti “bersekongkol” hanya dari data kata kerja Wiktionary.',
			senseIndex: 1,
			sources: [verb('تآمر-VI-1', true)],
			confidence: 'medium'
		},
		{
			id: 'amr-itamara',
			lemma: 'اِئْتَمَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menaati perintah; bermusyawarah; saling memerintahkan',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku atau timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat ائتمر sebagai “ia menaati perintah”, dan juga bermusyawarah. Data kata kerja Wiktionary memberi arti berunding, bersekongkol, dan saling memerintahkan.',
			senseIndex: 1,
			sources: [L(1278), verb('ائتمر-VIII-1', true), W],
			confidence: 'high'
		},
		{
			id: 'amr-istaamara',
			lemma: 'اِسْتَأْمَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta perintah atau pendapat; berkonsultasi',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane menunjuk اسْتَأْمَرَ ke bentuk III, “ia meminta pendapatnya”. Data kata kerja Wiktionary memberi arti meminta perintah dan berkonsultasi.',
			senseIndex: 1,
			sources: [L(1279), L(1274), verb('استأمر-X-1', true), W],
			confidence: 'high'
		},
		{
			id: 'amr-amira',
			lemma: 'أَمِرَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi banyak; berkembang',
			link: 'Asal ke-3. Ibnu Fāris menulis وأما النماء فقال الخليل: الأمر النماء والبركة, وقد أمر الشيء أي كثر, “sesuatu menjadi banyak”. Lane mencatat أَمِرٌ sebagai yang berlipat ganda atau menjadi banyak. Data kata kerja Wiktionary memberi arti bertambah banyak dan menjadi kaya.',
			senseIndex: 2,
			sources: [L(1283), verb('أمر-3'), M2, W],
			confidence: 'high'
		},
		{
			id: 'amr-amarah',
			lemma: 'أَمَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَة',
			glossId: 'tanda; penanda; waktu yang ditentukan',
			link: 'Asal ke-4. Ibnu Fāris menulis قال الأصمعي: الأمارة العلامة, “الأمارة ialah tanda”, dan الأمار أمار الطريق: معالمه, “tanda-tanda jalan”. Lane mencatat أَمَارٌ dan أَمَارَةٌ sebagai tanda, penanda, atau pertanda, dan juga waktu atau tempat yang ditentukan. Halaman Appendix Wiktionary memberi arti “penanda untuk menunjukkan jalan; tanda”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			senseIndex: 3,
			sources: [L(1287), M3, W],
			confidence: 'high'
		}
	]
};
