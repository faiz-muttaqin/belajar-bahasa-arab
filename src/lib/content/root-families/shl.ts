import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('shl', 'سهل');
const L = (entry: number) => lane('us0', entry);

/** س ه ل: kelunakan, lawan dari keras dan kasar; akar ini memuat tanah yang lunak dan datar serta hal yang mudah. */
export const shl: RootFamily = {
	root: 'سهل',
	slug: 'shl',
	core: {
		short:
			'Kelunakan, lawan dari keras dan kasar; akar ini memuat tanah yang lunak dan datar serta hal yang mudah.',
		id: 'Ibnu Fāris menyebut akar س ه ل sebagai satu asal yang menunjukkan kelunakan (لين) dan lawan dari حزونة, yaitu keras dan kasar. Contoh pertama yang ia berikan ialah السهل sebagai lawan الحزن. Lane memberi arti tanah yang lunak dan datar untuk سَهْل, lalu arti mudah, lawan dari صَعْب. Wiktionary hanya mencatat “terkait kemudahan”. Dalam sumber-sumber itu akar ini memuat tanah yang lunak dan datar, kemudahan, memudahkan, dan sikap longgar terhadap orang lain; tidak ada yang menyatakan bahwa arti mudah diturunkan dari kelunakan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'اللِّينُ وَخِلَافُ الحُزُونَة',
		quotes: [
			maqayis(3, 110, 'سهل', 'السين والهاء واللام أصل واحد يدل على لين وخلاف'),
			maqayis(3, 111, 'سهل', 'والسهل: خلاف الحزن.'),
			laneQuote('us0', 2666, 'Smooth or soft, plain or level, or smooth and soft'),
			wiktQuote('shl', 'سهل', 'Related to easiness.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shl-sahula',
			lemma: 'سَهُلَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi mudah; menjadi lunak dan datar (tentang tanah)',
			link: 'Lane mencatat dua arti: menjadi lunak dan datar (lawan حَزُنَ, menjadi kasar), lalu menjadi mudah. Lane tidak menyatakan hubungan di antara keduanya.',
			sources: [L(2658), verb('سهل-1'), w],
			confidence: 'high'
		},
		{
			id: 'shl-sahhala',
			lemma: 'سَهَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memudahkan; meratakan (jalan atau saluran)',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat arti memudahkan dan meratakan jalan air, serta doa سَهَّلَ اللَّهُ عَلَيْكَ الأَمْرَ.',
			sources: [L(2659), verb('سهل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shl-tasaahala',
			lemma: 'تَسَاهَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'bersikap longgar; bersikap lunak',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan atau yang dipura-purakan. Lane mencatat arti bersikap mudah atau lunak terhadap orang lain.',
			sources: [L(2660), verb('تساهل-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'shl-ashala',
			lemma: 'أَسْهَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'turun ke dataran; (tentang obat) mencahar, melancarkan perut',
			link: 'Menurut Lane, أَسْهَلَ berarti turun atau tinggal di سَهْل setelah berada di حَزْن, dan juga dipakai untuk obat yang melonggarkan perut.',
			sources: [L(2661), w],
			confidence: 'medium'
		},
		{
			id: 'shl-istashala',
			lemma: 'اِسْتَسْهَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap mudah',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering berarti menganggap sesuatu demikian. Lane mencatat: ia menganggapnya سَهْل, yaitu mudah.',
			sources: [L(2665), verb('استسهل-X-1', true)],
			confidence: 'high'
		},
		{
			id: 'shl-suhulah',
			lemma: 'سُهُولَة',
			kind: 'masdar',
			pattern: 'فُعُولَة',
			verbForm: 1,
			glossId: 'kemudahan; kelunakan dan kerataan',
			link: 'Maṣdar dari سَهُلَ menurut Lane dan data kata kerja Wiktionary. Dipakai untuk kemudahan, dan Lane memberi contoh كَلَامٌ فِيهِ سُهُولَةٌ, ucapan yang lancar.',
			kindEvidence: L(2658),
			sources: [L(2658), verb('سهل-1'), w],
			confidence: 'high'
		},
		{
			id: 'shl-tashil',
			lemma: 'تَسْهِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemudahan; perbuatan memudahkan',
			link: 'Maṣdar dari سَهَّلَ.',
			sources: [L(2659), verb('سهل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shl-tasahul',
			lemma: 'تَسَاهُل',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'sikap longgar; sikap lunak',
			link: 'Maṣdar dari تَسَاهَلَ. Lane menyamakannya dengan تَسَامُح dan menambahkan bahwa pada masanya kata ini dipakai untuk sikap lalai dalam suatu urusan.',
			sources: [L(2663), verb('تساهل-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shl-istishal',
			lemma: 'اِسْتِسْهَال',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'perbuatan menganggap mudah',
			link: 'Maṣdar dari اِسْتَسْهَلَ menurut data kata kerja Wiktionary.',
			sources: [verb('استسهل-X-1', true), L(2665)],
			confidence: 'medium'
		},
		{
			id: 'shl-ishal',
			lemma: 'إِسْهَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'diare; mencahar',
			link: 'Maṣdar dari أَسْهَلَ. Lane menyebutnya dalam tanda kurung sebagai nama penyakit diare, dari arti obat yang melonggarkan perut.',
			sources: [L(2661), w],
			confidence: 'medium'
		},
		{
			id: 'shl-sahl',
			lemma: 'سَهْل',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'mudah; lunak dan datar; dataran',
			link: 'Menurut Ibnu Fāris, السهل ialah lawan الحزن. Lane mencatat arti lunak atau datar, arti mudah (lawan صَعْب), dan arti dataran sebagai kata benda. Lane juga mencatat ucapan أَهْلًا وَسَهْلًا, yang Lane jelaskan sebagai: engkau datang kepada kaum yang bagai kerabat dan ke tempat yang datar.',
			note: 'Pola فَعْل bisa menjadi beberapa jenis kata dan sumber tidak menetapkan satu jenis, sehingga jenisnya belum ditentukan.',
			sources: [L(2666), L(2659), maqayisRef(3, 111, 'سهل'), w],
			confidence: 'high'
		},
		{
			id: 'shl-suhliy',
			lemma: 'سُهْلِيّ',
			kind: 'isim-mansub',
			pattern: 'فُعْلِيّ',
			glossId: 'yang berkaitan dengan dataran; yang tumbuh atau merumput di dataran',
			link: 'Kata bernisbah dari سَهْل. Lane mencatat contoh نَبْتٌ سُهْلِيٌّ, tumbuhan yang tumbuh di dataran, dan menyebut bentuknya tidak beraturan. Ibnu Fāris menyebutnya nisbah kepada tanah yang سَهْلَة.',
			sources: [L(2669), maqayisRef(3, 111, 'سهل')],
			confidence: 'high'
		},
		{
			id: 'shl-sihlah',
			lemma: 'سِهْلَة',
			kind: 'isim-jamid',
			pattern: 'فِعْلَة',
			glossId: 'pasir kasar; pasir yang dibawa air',
			link: 'Ibnu Fāris menyebut نهر سهل, sungai yang mengandung سهلة, yaitu pasir yang tidak halus. Hubungan makna dengan inti tidak dijelaskan sumber; Lane hanya mencatat arti pasir.',
			kindEvidence: L(2668),
			sources: [L(2668), maqayisRef(3, 111, 'سهل')],
			confidence: 'medium'
		},
		{
			id: 'shl-mushil',
			lemma: 'مُسْهِل',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'pencahar',
			link: 'Isim fā‘il dari أَسْهَلَ. Lane mencatatnya sebagai sebutan obat pencahar.',
			sources: [L(2674), L(2670), w],
			confidence: 'medium'
		},
		{
			id: 'shl-suhayl',
			lemma: 'سُهَيْل',
			kind: 'belum-ditentukan',
			pattern: 'فُعَيْل',
			glossId: 'Suhail; nama sebuah bintang',
			link: 'Ibnu Fāris mencantumkan سهيل sebagai nama bintang dalam entri س ه ل tanpa menjelaskan hubungan maknanya dengan inti. Lane mengidentifikasi bintang itu sebagai Canopus.',
			note: 'Bentuknya serupa pola taṣghīr, tetapi sumber tidak menyatakannya sebagai taṣghīr, sehingga jenisnya belum ditentukan.',
			sources: [L(2671), maqayisRef(3, 111, 'سهل'), w],
			confidence: 'medium'
		}
	]
};
