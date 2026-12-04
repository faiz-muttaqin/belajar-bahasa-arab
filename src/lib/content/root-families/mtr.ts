import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('mtr', 'مطر');
const L = (entry: number) => lane('um0', entry);

/**
 * م ط ر: hujan. Ibnu Fāris menyebut asal sahih yang memuat dua makna: hujan yang turun dari langit,
 * dan sejenis berlari.
 */
export const mtr: RootFamily = {
	root: 'مطر',
	slug: 'mtr',
	core: {
		short: 'Hujan yang turun dari langit; Ibnu Fāris menyebut satu makna lagi, yaitu berlari.',
		id: 'Ibnu Fāris menyebut akar م ط ر sebagai asal sahih yang memuat dua makna. Makna pertama adalah الغيث النازل من السماء, hujan yang turun dari langit: الْمَطَر, ومطرنا مطرا. Makna kedua adalah جنس من العدو, sejenis berlari, yang ia contohkan dengan تَمَطَّرَ الرَّجُلُ فِي الْأَرْضِ (pergi) dan الْمُتَمَطِّر (penunggang yang kudanya berlari membawanya). Wiktionary hanya mencatat “terkait hujan”. Lane membuka entri dengan arti langit menurunkan hujan, dan mencatat sejumlah pemakaian kiasan, antara lain yang meminta hujan lalu meminta kemurahan dari seseorang. Lane menandai pemakaian berlari itu sebagai kiasan dan mengutip al-Asās: kuda berlari kencang seperti curahan hujan. Ibnu Fāris memisahkannya sebagai makna kedua, dan pembagian di sini mengikuti Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْغَيْثُ النَّازِلُ مِنَ السَّمَاءِ',
		senses: ['hujan', 'berlari'],
		quotes: [
			maqayis(
				5,
				332,
				'مطر',
				'الميم والطاء والراء أصل صحيح فيه معنيان: أحدهما الغيث النازل من السماء'
			),
			maqayis(5, 332, 'مطر', 'والآخر جنس من العدو.'),
			laneQuote('um0', 587, 'Rain:'),
			wiktQuote('mtr', 'مطر', 'forms words related to raining')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'mtr-matara',
			lemma: 'مَطَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: '(langit) menurunkan hujan; menghujani',
			link: 'Kata kerja dasar akar ini. Lane mencatat مَطَرَتِ السَّمَاءُ, langit menurunkan hujan, dan مَطَرَتْهُمُ السَّمَاءُ, langit menurunkan hujan atas mereka. Ibnu Fāris menyebut ومطرنا مطرا, kami dihujani.',
			senseIndex: 0,
			sources: [L(583), verb('مطر-1'), maqayisRef(5, 332, 'مطر'), w],
			confidence: 'high'
		},
		{
			id: 'mtr-amtara',
			lemma: 'أَمْطَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menurunkan hujan; menghujani',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian: menyebabkan hujan turun. Lane mencatat أَمْطَرَ ٱللّٰهُ السَّمَاءَ, Allah menjadikan langit menurunkan hujan, dan membedakan: مَطَرَ untuk hujan yang dikirim sebagai rahmat, أَمْطَرَ untuk yang dikirim sebagai hukuman (menurut Msb). Ibnu Fāris menyebut sebagian orang berpendapat أَمْطَرَ hanya dipakai untuk azab.',
			note: 'Pembedaan مَطَرَ dan أَمْطَرَ menurut Lane dan Ibnu Fāris adalah pendapat sebagian ahli bahasa; penjelasan bahasa saja, tafsir menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(583), L(584), verb('أمطر-IV-1', true), maqayisRef(5, 332, 'مطر'), w],
			confidence: 'high'
		},
		{
			id: 'mtr-tamattara',
			lemma: 'تَمَطَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berhujan-hujan; keluar menjemput hujan',
			link: 'Bentuk V (تَفَعَّلَ). Lane mencatat تَمَطَّرَ sebagai “ia menghadapkan dirinya ke hujan” atau “keluar menuju hujan dan dinginnya”; Ibnu Fāris menyebut تَمَطَّرَ الرَّجُلُ: تَعَرَّضَ لِلْمَطَر. Ibnu Fāris juga memakai تَمَطَّرَ untuk makna kedua, pergi atau berlari.',
			senseIndex: 0,
			sources: [L(585), maqayisRef(5, 333, 'مطر')],
			confidence: 'medium'
		},
		{
			id: 'mtr-tamattara-run',
			lemma: 'تَمَطَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'pergi; berlari cepat',
			link: 'Ini contoh utama Ibnu Fāris untuk makna kedua: تَمَطَّرَ الرَّجُلُ فِي الْأَرْضِ, إذا ذهب, “orang itu pergi di bumi”. Lane mencatat تمطّر sebagai kiasan: kuda berlari kencang, burung bergegas turun, atau orang pergi menjelajah negeri dan bergegas.',
			senseIndex: 1,
			sources: [L(583), L(585), maqayisRef(5, 333, 'مطر')],
			confidence: 'medium'
		},
		{
			id: 'mtr-istamtara',
			lemma: 'اِسْتَمْطَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta hujan; (kiasan) meminta kemurahan seseorang',
			link: 'Bentuk X (اِسْتَفْعَلَ) umumnya menyatakan meminta atau mencari: meminta hujan. Lane mencatat arti kiasan “meminta kemurahan darinya”, yaitu meminta orang itu memberi seperti hujan. Ibnu Fāris menyebut الْمُسْتَمْطِر sebagai pencari kebaikan.',
			senseIndex: 0,
			sources: [L(586), verb('استمطر-X-1', true), maqayisRef(5, 333, 'مطر')],
			confidence: 'high'
		},
		{
			id: 'mtr-matar',
			lemma: 'مَطَر',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'hujan',
			link: 'Lane mencatat مَطَرٌ sebagai maṣdar مَطَرَ dan memberi arti “hujan” dengan jamak أَمْطَار. Data kata kerja Wiktionary mendaftarkan مَطْر dan مَطَر sebagai maṣdar bentuk I. Ibnu Fāris menyebut الْمَطَر sebagai hujan yang turun dari langit.',
			kindEvidence: L(583),
			senseIndex: 0,
			sources: [L(583), L(587), verb('مطر-1'), maqayisRef(5, 332, 'مطر'), w],
			confidence: 'high'
		},
		{
			id: 'mtr-matrah',
			lemma: 'مَطْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'satu kali hujan; guyuran hujan',
			link: 'Lane mencatat مَطْرَةٌ sebagai “satu hujan; satu guyuran hujan” (dalam kurung siku) dan contoh مَطْرَةٌ مُبَارَكَةٌ, hujan yang diberkahi. Halaman akar Wiktionary memuat bentuk مَطَرَة dengan arti guyuran hujan.',
			note: 'Lane mencatat مَطَرَةٌ (berharakat lain) sebagai kantong air dari kulit; yang dibahas di sini adalah مَطْرَةٌ. Sumber tidak menyebut jenis kata ini.',
			senseIndex: 0,
			sources: [L(589)],
			confidence: 'medium'
		},
		{
			id: 'mtr-imtar',
			lemma: 'إِمْطَار',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penurunan hujan; turunnya hujan',
			link: 'Maṣdar dari أَمْطَرَ menurut data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [verb('أمطر-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'mtr-istimtar',
			lemma: 'اِسْتِمْطَار',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'permohonan hujan; permintaan kemurahan',
			link: 'Maṣdar dari اِسْتَمْطَرَ menurut data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [verb('استمطر-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'mtr-matir',
			lemma: 'مَاطِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang menurunkan hujan; (hari atau langit) berhujan',
			link: 'Pelaku مَطَرَ. Lane mencatat سَمَاءٌ مَاطِرَةٌ, langit yang menurunkan hujan, dan يَوْمٌ مَاطِرٌ, hari hujan (kiasan). Data kata kerja Wiktionary mencatat مَاطِر sebagai isim fā‘il bentuk I.',
			senseIndex: 0,
			sources: [L(595), verb('مطر-1')],
			confidence: 'high'
		},
		{
			id: 'mtr-mumtir',
			lemma: 'مُمْطِر',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang menurunkan hujan; berhujan',
			link: 'Pelaku أَمْطَرَ. Lane menyebut مُمْطِرَةٌ sebagai padanan مَاطِرَةٌ untuk langit yang menurunkan hujan, dan مُمْطِرٌ untuk hari hujan.',
			senseIndex: 0,
			sources: [L(595), L(598), verb('أمطر-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'mtr-mimtar',
			lemma: 'مِمْطَر',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'jas hujan; pakaian pelindung hujan',
			link: 'Lane mencatat مِمْطَرٌ sebagai “yang dikenakan ketika hujan untuk melindungi diri”, yaitu pakaian wol yang dipakai dalam hujan. Wiktionary memberi arti jas hujan. Sumber hanya mencatat fungsinya sebagai pelindung dari hujan.',
			senseIndex: 0,
			sources: [L(597), w],
			confidence: 'high'
		},
		{
			id: 'mtr-mamtur',
			lemma: 'مَمْطُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dihujani; (tempat atau lembah) yang tersiram hujan',
			link: 'Yang dikenai perbuatan مَطَرَ. Lane mencatat مَمْطُورٌ sebagai tempat atau lembah yang disiram hujan.',
			senseIndex: 0,
			sources: [L(601), verb('مطر-1')],
			confidence: 'high'
		},
		{
			id: 'mtr-matiir',
			lemma: 'مَطِير',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: '(tempat atau lembah) yang tersiram hujan',
			link: 'Lane mencatat مَطِيرٌ sebagai padanan مَمْطُورٌ, tempat atau lembah yang disiram hujan, dan juga sebagai padanan مَاطِرٌ untuk hari hujan.',
			note: 'Pola فَعِيل tidak menunjuk satu jenis dan sumber tidak menyebut jenisnya.',
			senseIndex: 0,
			sources: [L(593), L(601), L(595)],
			confidence: 'medium'
		},
		{
			id: 'mtr-mustamtir',
			lemma: 'مُسْتَمْطِر',
			kind: 'isim-fail',
			pattern: 'مُسْتَفْعِل',
			verbForm: 10,
			glossId: 'yang meminta hujan; (kiasan) yang meminta kemurahan',
			link: 'Pelaku اِسْتَمْطَرَ. Lane mencatat arti meminta hujan, lalu arti kiasan meminta kemurahan dari seseorang.',
			senseIndex: 0,
			sources: [L(604), verb('استمطر-X-1', true), maqayisRef(5, 333, 'مطر')],
			confidence: 'high'
		},
		{
			id: 'mtr-mattar',
			lemma: 'مَطَّار',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'kuda yang berlari sangat kencang',
			link: 'Lane mencatat مَطَّارٌ sebagai kuda yang berlari kencang dan menandainya kiasan. Kata ini tidak disebut Ibnu Fāris; di sini ditaruh pada makna kedua karena artinya berlari. Pola فَعَّال menyatakan sifat yang sangat atau berulang.',
			senseIndex: 1,
			sources: [L(594)],
			confidence: 'medium'
		},
		{
			id: 'mtr-mutamattir',
			lemma: 'مُتَمَطِّر',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang bergegas; penunggang yang kudanya berlari kencang',
			link: 'Ini kata dari makna kedua, berlari. Ibnu Fāris menyebut الْمُتَمَطِّر sebagai penunggang yang kudanya berlari membawanya (الراكب الفرس يجري به). Lane mencatat مُتَمَطِّرٌ sebagai burung yang bergegas turun, dan penunggang yang bergegas.',
			senseIndex: 1,
			sources: [L(602), maqayisRef(5, 333, 'مطر')],
			confidence: 'medium'
		}
	]
};
