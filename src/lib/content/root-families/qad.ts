import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uq0', entry);
const M1 = maqayisRef(5, 108, 'قعد');
const M2 = maqayisRef(5, 109, 'قعد');
const W = wikt('qad', 'قعد');

/**
 * ق ع د: duduk. Ibnu Fāris: satu asal yang teratur, menyerupai الجلوس. Dari situ tempat duduk,
 * dasar bangunan, dan menetap tanpa bergerak. Akar sehat: wazan dibaca dari lema.
 */
export const qad: RootFamily = {
	root: 'قعد',
	slug: 'qad',
	core: {
		short: 'Duduk: duduk dan menetap, tempat duduk, dasar bangunan, dan terhenti dari bergerak.',
		id: 'Ibnu Fāris menyebut akar ini sebagai asal yang teratur dan tidak meleset (أصل مطرد منقاس لا يخلف), yang menyerupai الجلوس, duduk, walau dipakai di tempat yang tidak dipakai untuk الجلوس: قعد الرجل يقعد قعودا; القعدة, satu kali duduk atau keadaan duduk; القواعد, dasar rumah; المقاعد, tempat orang duduk di pasar; dan القعد, orang yang tidak terdaftar dalam dīwān sehingga seolah-olah dibuat duduk dari berperang. Lane mencatat قَعَدَ sebagai duduk, dengan maṣdar قُعُود dan مَقْعَد, dan قَاعِدَة sebagai dasar atau fondasi rumah. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan duduk. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مُضَاهَاةُ الْجُلُوسِ',
		quotes: [
			maqayis(5, 108, 'قعد', 'القاف والعين والدال أصل مطرد منقاس لا يخلف'),
			maqayis(5, 108, 'قعد', 'يقال: قعد الرجل يقعد قعودا'),
			laneQuote('uq0', 1011, 'He caused him to sit, or sit down; he seated him'),
			wiktQuote('qad', 'قعد', 'related to sitting')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qad-qaada',
			lemma: 'قَعَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'duduk; menetap; tinggal',
			link: 'Kata kerja dasar akar ini. Lane mencatat قَعَدَ (مضارع يَقْعُدُ) sebagai “ia duduk”, sama dengan جَلَسَ. Ibnu Fāris menulis قعد الرجل يقعد قعودا. Data kata kerja Wiktionary memberi arti duduk, mengintai, dan menetap.',
			sources: [L(1008), verb('قعد-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'qad-quud',
			lemma: 'قُعُود',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'duduk; perbuatan duduk',
			link: 'Maṣdar قَعَدَ. Lane menulis inf. n. قُعُودٌ dan مَقْعَدٌ untuk قَعَدَ, dan halaman Appendix Wiktionary memuat قُعُود sebagai maṣdar bentuk I.',
			kindEvidence: L(1008),
			sources: [L(1008), verb('قعد-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'qad-qaid',
			lemma: 'قَاعِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang duduk; duduk',
			link: 'Pelaku قَعَدَ. Lane mencatat قَاعِدٌ sebagai “duduk, yang sedang duduk”, jamaknya قُعُود dan قُعَّاد. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il.',
			sources: [L(1034), verb('قعد-1')],
			confidence: 'high'
		},
		{
			id: 'qad-maqad',
			lemma: 'مَقْعَد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat duduk; kursi',
			link: 'Lane mencatat مَقْعَدٌ sebagai tempat duduk, jamaknya مَقَاعِد, dan juga salah satu maṣdar قَعَدَ. Ibnu Fāris menyebut المقاعد sebagai tempat orang duduk di pasar-pasar mereka. Halaman Appendix Wiktionary memberi arti “tempat duduk”.',
			kindEvidence: L(1037),
			sources: [L(1037), M2, W],
			confidence: 'high'
		},
		{
			id: 'qad-qaidah',
			lemma: 'قَاعِدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'dasar; fondasi (rumah)',
			link: 'Ibnu Fāris menulis وقواعد البيت: أساسه, “قواعد rumah ialah dasarnya”. Lane mencatat قَاعِدَةٌ sebagai dasar atau fondasi rumah, jamaknya قَوَاعِد, dan secara kiasan بَنَى أَمْرَهُ عَلَى قَاعِدَةٍ, “ia membangun urusannya di atas dasar yang kokoh”. Halaman Appendix Wiktionary memberi arti “dasar”.',
			note: 'Arti “kaidah” (aturan) tidak dicatat sumber ini dan tidak dipakai. Bentuk قَاعِدَة juga muncul sebagai bentuk perempuan قَاعِد; jenis tidak ditetapkan.',
			sources: [L(1035), M2, W],
			confidence: 'high'
		},
		{
			id: 'qad-qadah',
			lemma: 'قَعْدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'sekali duduk; satu kali duduk',
			link: 'Ibnu Fāris menulis والقعدة: المرة الواحدة, “القعدة ialah satu kali”. Lane mencatat قَعْدَةٌ sebagai satu kali duduk, dengan contoh قَعَدَ قَعْدَةً وَاحِدَةً, “ia duduk satu kali duduk”.',
			note: 'Lane menyebut قَعْدَة juga untuk keadaan duduk; jenis tidak ditetapkan.',
			sources: [L(1018), M1],
			confidence: 'high'
		},
		{
			id: 'qad-qidah',
			lemma: 'قِعْدَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'cara atau keadaan duduk',
			link: 'Ibnu Fāris menulis والقعدة: الحال حسنة أو قبيحة في القعود, “keadaan duduk, baik atau buruk”. Lane mencatat قِعْدَةٌ sebagai cara duduk, dengan contoh هُوَ حَسَنُ القِعْدَةِ, “caranya duduk baik”.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1020), M1],
			confidence: 'high'
		},
		{
			id: 'qad-qaid-sifat',
			lemma: 'قَعِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'teman duduk; penjaga atau pengawas',
			link: 'Lane mencatat قَعِيدٌ sebagai teman duduk, dari pola فَعِيل dengan arti مُفَاعِل, dan sebagai penjaga atau pengawas. Ibnu Fāris menulis والقعيد من الوحش: ما يأتيك من ورائك, “binatang liar yang datang dari belakangmu”.',
			note: 'Lane mencatat pula penggunaan قَعِيد untuk malaikat pencatat dalam bacaan Qur’an; makna itu tidak dibahas di sini. Jenis tidak ditetapkan.',
			sources: [L(1031), M1],
			confidence: 'high'
		},
		{
			id: 'qad-qaada-iii',
			lemma: 'قَاعَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'duduk bersama seseorang',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada atau bersama orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat قاعدهُ sebagai “ia duduk bersamanya”, dan data kata kerja Wiktionary memberi arti duduk bersama.',
			sources: [L(1010), verb('قاعد-III-1', true), W],
			confidence: 'high'
		},
		{
			id: 'qad-aqada',
			lemma: 'أَقْعَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mendudukkan; membuat lumpuh',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اقعدهُ sebagai “ia mendudukkannya”, dan أُقْعِدَ (pasif) secara kiasan sebagai terkena penyakit yang menghilangkan kemampuan berjalan. Ibnu Fāris menulis والإقعاد والقعاد: داء يأخذ الإبل في أوراكها.',
			sources: [L(1011), M2, W],
			confidence: 'high'
		},
		{
			id: 'qad-muqad',
			lemma: 'مُقْعَد',
			kind: 'belum-ditentukan',
			pattern: 'مُفْعَل',
			glossId: 'lumpuh; cacat sehingga tak bisa berdiri',
			link: 'Lane mencatat مُقْعَدٌ secara kiasan sebagai orang yang terkena penyakit yang membuatnya hanya bisa duduk, lumpuh atau pincang, “seolah-olah penyakit itu menahannya tetap duduk”. Ia berkaitan dengan أُقْعِدَ, pasif أَقْعَدَ.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1038), L(1011)],
			confidence: 'medium'
		},
		{
			id: 'qad-taqaada',
			lemma: 'تَقَاعَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'enggan atau abai menunaikan hak',
			link: 'Bentuk VI (تَفَاعَلَ) sering menyatakan perbuatan timbal balik atau berpura-pura (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber tidak jelas mengikutinya. Lane mencatat تقاعد بِهِ فُلَانٌ sebagai “si fulan tidak membayar haknya”.',
			sources: [L(1013)],
			confidence: 'medium'
		},
		{
			id: 'qad-taqaada-msa',
			lemma: 'تَقَاعَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'pensiun',
			register: 'msa',
			link: 'Data kata kerja Wiktionary dan halaman Appendix memberi arti pensiun untuk تَقَاعَدَ; arti ini tidak dicatat Lane.',
			note: 'Arti “pensiun” hanya dari Wiktionary.',
			sources: [verb('تقاعد-VI-1', true), W],
			confidence: 'medium'
		},
		{
			id: 'qad-iqtaada',
			lemma: 'اِقْتَعَدَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menaiki (unta); mengambil sebagai tempat duduk',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اقتعد sebagai “ia menunggang unta” dan memakai unta sebagai tempat duduk (قُعْدَة). Ibnu Fāris menulis والقعدة: الدابة تقتعد للركوب خاصة. Data kata kerja Wiktionary memberi arti duduk di atas atau menjadikan tempat duduk.',
			sources: [L(1014), verb('اقتعد-VIII-1', true), M2],
			confidence: 'high'
		},
		{
			id: 'qad-quud-unta',
			lemma: 'قَعُود',
			kind: 'belum-ditentukan',
			pattern: 'فَعُول',
			glossId: 'unta muda yang sudah layak ditunggangi',
			link: 'Lane mencatat قَعُودٌ sebagai anak unta yang sudah disapih, atau unta muda. Ibnu Fāris menulis والقعود من الإبل كذلك, yaitu unta yang ditunggangi, sebagaimana القعدة.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(1030), M2],
			confidence: 'high'
		}
	]
};
