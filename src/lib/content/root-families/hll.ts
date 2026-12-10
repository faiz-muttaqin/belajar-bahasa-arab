import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uh1', entry);
const M = (page: number) => maqayisRef(6, page, 'هلل', 'هل');

/**
 * ه ل ل: mengangkat suara; menurut Ibnu Fāris meluas ke seruan, bulan sabit, dan yang berkilau. Tidak ada halaman
 * Appendix Wiktionary dan Lane menulis akar ini sebagai هل (kebanyakan entrinya hanya merujuk ke
 * artikel lain): sumbernya Lane, Maqāyīs (di bawah judul هل), data kata kerja Wiktionary, dan entri
 * lema Wiktionary.
 */
export const hll: RootFamily = {
	root: 'هلل',
	slug: 'hll',
	core: {
		short:
			'Mengangkat suara. Menurut Ibnu Fāris, makna itu meluas ke seruan, bulan sabit (hilal), dan yang berkilau.',
		id: 'Ibnu Fāris menyebut akar ini, yang ia tulis هل, sebagai asal yang sahih (أصل صحيح) yang menunjukkan رفع صوت, mengangkat suara. Menurutnya makna itu meluas: sesuatu yang disambut dengan suara dinamai dengan sebagian lafaz ini, lalu sesuatu yang menyerupainya juga dinamai demikian. Contohnya أَهَلَّ بِالحَجّ (mengangkat suara dengan talbiyah) dan اِسْتَهَلَّ الصَّبِيّ صَارِخًا (bayi menjerit saat lahir). Ia menempatkan الهِلَال, bulan sabit, pada kelompok yang dibawa ke asal itu karena dekat dan bersebelahan: dinamai demikian karena orang berseru (إهلال) saat melihatnya sambil bertakbir dan berdoa. Dari penyerupaan ia menyebut تَهَلَّلَ السَّحَاب بِبَرْقِهِ (awan berkilau dengan kilatnya) dan ثَوْب هَلْهَل (kain yang tipis tenunannya, seakan setipis cahaya bulan sabit). Ia juga menyebut satu pemakaian yang menyimpang dari asal itu: حمل فلان على قرنه ثم هلل, “ia menyerang lawannya lalu mundur”. Lane menulis akar ini sebagai هل dan sebagian besar entrinya hanya merujuk ke artikel lain; ia mencatat الهِلَال sebagai bulan baru, atau bulan ketika dinamai demikian. Wiktionary mencatat هَلَّلَ sebagai bersorak dan mengucapkan لَا إِلٰهَ إِلَّا ٱللّٰهُ; Lane dan Maqāyīs tidak mencatat arti terakhir ini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'رَفْعُ صَوْتٍ',
		quotes: [
			maqayis(6, 11, 'هلل', 'الهاء واللام أصل صحيح يدل على رفع صوت', 'هل'),
			maqayis(
				6,
				11,
				'هلل',
				'فالهلال الذي في السماء، سمي به لإهلال الناس عند نظرهم إليه مكبرين وداعين',
				'هل'
			),
			laneQuote('uh1', 108, 'The new moon')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hll-hallala',
			lemma: 'هَلَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'bersorak; mengelu-elukan; mengucapkan لَا إِلٰهَ إِلَّا ٱللّٰهُ',
			link: 'Wiktionary mencatat dua arti: “bersorak, mengelu-elukan” dan “mengucapkan لَا إِلٰهَ إِلَّا ٱللّٰهُ”. Arah umum bentuk II tidak dipakai untuk menjelaskan keduanya, dan Wiktionary tidak menghubungkan arti itu dengan asal menurut Ibnu Fāris, yaitu mengangkat suara.',
			note: 'Ibnu Fāris juga memuat هلل dalam arti lain yang ia sebut menyimpang dari asal: ia menyerang lalu mundur. Lane tidak memuat entri هَلَّلَ. Arti ucapan tauhid dijelaskan secara bahasa; maknanya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [wiktLemma('hll', 'هلل'), verb('هلل-II-1', true), M(12)],
			confidence: 'medium'
		},
		{
			id: 'hll-tahlil',
			lemma: 'تَهْلِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'sorakan; seruan gembira; ucapan لَا إِلٰهَ إِلَّا ٱللّٰهُ',
			link: 'Maṣdar هَلَّلَ. Maṣdar bentuk II (تَفْعِيل) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti sorakan dari Wiktionary tidak dijelaskan mengikuti arah itu. Wiktionary memberi arti sorakan atau seruan gembira, dan dalam penandaan Islam: mengucapkan لَا إِلٰهَ إِلَّا ٱللّٰهُ. Wiktionary tidak menghubungkan arti sorakan dengan asal menurut Ibnu Fāris (mengangkat suara); Lane dan Maqāyīs tidak menyebut arti ucapan tauhid.',
			note: 'Istilah ibadah dijelaskan secara bahasa saja; maknanya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [wiktLemma('hll', 'تهليل'), verb('هلل-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'hll-muhallil',
			lemma: 'مُهَلِّل',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang bersorak; yang mengucapkan لَا إِلٰهَ إِلَّا ٱللّٰهُ',
			link: 'Pelaku هَلَّلَ menurut data kata kerja Wiktionary (isim fā‘il bentuk II).',
			awaitsUstadz: true,
			sources: [verb('هلل-II-1', true)],
			confidence: 'low'
		},
		{
			id: 'hll-ahalla',
			lemma: 'أَهَلَّ',
			kind: 'fiil',
			verbForm: 4,
			glossId: 'mengangkat suara, misalnya dengan talbiyah ketika berihram haji',
			link: 'Ibnu Fāris menulis أَهَلَّ بِالحَجّ sebagai “ia mengangkat suaranya dengan talbiyah”, contoh pertama untuk asal akar ini. Lane memuat bentuk IV ini dalam kalimat أَهْلَلْنَا هِلَالَ شَهْرِ كَذَا tanpa terjemah, dan mengarahkannya ke entri lain. Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber (mengangkat suara) tidak jelas mengikuti arah itu.',
			note: 'Wazan tidak ditulis karena huruf ل ganda: jenis kata dari entri Lane bentuk IV. Arti haji dijelaskan secara bahasa saja.',
			kindEvidence: L(104),
			awaitsUstadz: true,
			sources: [M(11), L(104)],
			confidence: 'medium'
		},
		{
			id: 'hll-ihlal',
			lemma: 'إِهْلَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'seruan; pengangkatan suara',
			link: 'Maṣdar أَهَلَّ. Ibnu Fāris menyebut الإهلال, mengutip bait Ibnu Aḥmar tentangnya, dan menyatakan bahwa orang menamai bulan sabit karena seruan mereka (إهلال) saat melihatnya.',
			note: 'Arti haji dijelaskan secara bahasa saja.',
			awaitsUstadz: true,
			sources: [M(11)],
			confidence: 'medium'
		},
		{
			id: 'hll-istahalla',
			lemma: 'اِسْتَهَلَّ',
			kind: 'fiil',
			verbForm: 10,
			glossId: '(bayi) menjerit saat lahir; (bulan sabit) tampak',
			link: 'Ibnu Fāris menulis اِسْتَهَلَّ الصَّبِيّ صَارِخًا, “bayi itu menjerit”, bersuara saat dilahirkan, dan يُقَال أَهَلَّ الهِلَال وَاسْتَهَلَّ, ungkapan untuk bulan sabit. Lane mencatat bentuk X ini tanpa terjemah dan mengarahkannya ke entri lain. Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber tidak mengikuti arah itu.',
			note: 'Wazan tidak ditulis karena huruf ل ganda: jenis kata dari entri Lane bentuk X. Arti “tampak” untuk bulan sabit disimpulkan dari konteks Ibnu Fāris (orang berseru saat melihatnya); sumber tidak menerjemahkan ungkapan itu.',
			kindEvidence: L(105),
			sources: [M(11), L(105)],
			confidence: 'medium'
		},
		{
			id: 'hll-inhalla',
			lemma: 'اِنْهَلَّ',
			kind: 'fiil',
			verbForm: 7,
			glossId: '(hujan) turun deras dengan bunyi',
			link: 'Ibnu Fāris menulis ويقال: انهل المطر في شدة صوبه وصوته انهلالا, “hujan itu turun deras dan bersuara”, di antara contoh asal mengangkat suara. Maṣdar yang ia tulis adalah الانهلال. Lane tidak memuatnya.',
			note: 'Harakat adalah bacaan penulis; salinan OpenITI tidak berharakat. Wazan tidak ditulis karena huruf ل ganda.',
			kindEvidence: M(11),
			sources: [M(11)],
			confidence: 'medium'
		},
		{
			id: 'hll-tahallala',
			lemma: 'تَهَلَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'bergembira; bersuka cita; (awan) berkilau dengan kilatnya',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber tidak jelas mengikuti arah itu. Data kata kerja Wiktionary memberi arti “bergembira, bersuka cita”. Ibnu Fāris menyebut تَهَلَّلَ السَّحَابُ بِبَرْقِهِ, awan berkilau, dan menjelaskannya sebagai penyerupaan: kilat disamakan dengan bulan sabit.',
			sources: [verb('تهلل-V-1', true), M(11)],
			confidence: 'medium'
		},
		{
			id: 'hll-tahallul',
			lemma: 'تَهَلُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kegembiraan; sorak gembira',
			link: 'Maṣdar تَهَلَّلَ menurut data kata kerja Wiktionary, yang memberi arti kegembiraan dan sorak gembira.',
			sources: [verb('تهلل-V-1', true)],
			confidence: 'low'
		},
		{
			id: 'hll-hilal',
			lemma: 'هِلَال',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'bulan sabit; bulan pada malam-malam awal',
			link: 'Lane mencatat الهِلَال sebagai bulan baru, atau bulan ketika dinamai demikian, yaitu bulan yang dekat dengan matahari. Ibnu Fāris menyebutnya sebagai yang dibawa ke asal “mengangkat suara” karena dekat, karena orang berseru saat melihatnya sambil bertakbir dan berdoa, dan ia dinamai hilal pada malam pertama, kedua, dan ketiga, sesudah itu disebut bulan (قمر).',
			note: 'Ibnu Fāris juga memuat hilal untuk hal lain yang menyerupai bulan sabit: mata tombak bercabang dua, air sedikit di dasar sumur, sejenis ular, dan lainnya.',
			kindEvidence: L(108),
			sources: [L(108), M(11)],
			confidence: 'high'
		},
		{
			id: 'hll-mustahall',
			lemma: 'مُسْتَهَلّ',
			kind: 'belum-ditentukan',
			glossId: 'malam pertama bulan qamariah',
			link: 'Lane mencatat مُسْتَهَلُّ الشَّهْرِ sebagai malam pertama bulan qamariah (Msb), dan mengarahkan اِسْتَهَلَّ ke entri ini.',
			note: 'Wazan tidak ditulis karena huruf ل ganda; jenisnya tidak ditetapkan sumber.',
			sources: [L(109), L(105)],
			confidence: 'medium'
		},
		{
			id: 'hll-halhal',
			lemma: 'هَلْهَل',
			kind: 'belum-ditentukan',
			glossId: '(kain) tipis tenunannya; (rambut) tipis atau halus',
			link: 'Ibnu Fāris menulis ثَوْب هَلْهَل sebagai kain yang tipis tenunannya, “seakan dalam tipisnya ia cahaya bulan sabit”, dan شَعْر هَلْهَل sebagai rambut yang tipis atau halus (رقيق). Penyerupaan dengan hilal ia sebut untuk kain; untuk rambut ia hanya memberi arti. Keduanya bukan arti langsung dari “mengangkat suara”.',
			note: 'Jenis kata tidak ditetapkan sumber. Kata ini hanya ada di Maqāyīs.',
			sources: [M(12)],
			confidence: 'medium'
		}
	]
};
