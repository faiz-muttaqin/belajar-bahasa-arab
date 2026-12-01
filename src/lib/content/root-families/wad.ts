import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wad', 'وعد');
const L = (entry: number) => lane('uw0', entry);

/**
 * و ع د: menjanjikan dengan ucapan. Akar lemah (huruf pertama و): pola ditulis eksplisit,
 * tidak dibaca dari lema.
 */
export const wad: RootFamily = {
	root: 'وعد',
	slug: 'wad',
	core: {
		short:
			'Menjanjikan atau memberi harapan dengan ucapan; dari situ janji, ancaman, serta waktu dan tempat yang dijanjikan.',
		id: 'Ibnu Fāris menyebut akar و ع د sebagai kata yang sahih dan menunjukkan التَّرْجِيَة بِقَوْل, yaitu menumbuhkan harapan lewat ucapan. Menurutnya janji itu bisa berisi kebaikan atau keburukan; الوَعِيد (ancaman) hanya untuk keburukan. Wiktionary menyebutnya terkait “penetapan, janji temu” dan terkait “memberi harapan”. Dari makna inti ini bercabang janji (وَعْد), waktu dan tempat yang dijanjikan (مَوْعِد, مِيعَاد), yang dijanjikan (مَوْعُود), ancaman (وَعِيد), dan, menurut Lane, pemakaian kiasan untuk sesuatu yang memberi harapan, seperti awan yang seolah menjanjikan hujan (وَاعِد). Akar ini lemah: huruf pertama و gugur pada يَعِدُ dan عِدَة, sehingga pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَرْجِيَةٌ بِقَوْلٍ',
		quotes: [
			maqayis(6, 125, 'وعد', 'الواو والعين والدال: كلمة صحيحة تدل على ترجية بقول.'),
			laneQuote('uw0', 659, 'He promised.'),
			wiktQuote('wad', 'وعد', 'related to giving prospect')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wad-waada',
			lemma: 'وَعَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berjanji; menjanjikan',
			link: 'Kata kerja dasar akar ini: menumbuhkan harapan lewat ucapan. Lane mencatat arti berjanji, dan bila tidak disebut kebaikan atau keburukan, وَعَدَ dipahami sebagai janji kebaikan.',
			sources: [L(659), verb('وعد-1'), maqayisRef(6, 125, 'وعد'), w],
			confidence: 'high'
		},
		{
			id: 'wad-waaada',
			lemma: 'وَاعَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'saling berjanji; menetapkan waktu atau tempat dengan seseorang',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan timbal balik dengan orang lain. Lane mencatat arti ia berjanji kepadanya dan ia pun berjanji kepadanya, serta menetapkan waktu dan tempat bersamanya.',
			sources: [verb('واعد-III-1', true), L(660), w],
			confidence: 'high'
		},
		{
			id: 'wad-awada',
			lemma: 'أَوْعَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengancam; mengancam dengan keburukan',
			link: 'Bentuk IV (أَفْعَلَ). Lane menyebut bahwa bila yang dimaksud adalah keburukan, dipakai أَوْعَدَ; Ibnu Fāris juga memberi contoh أَوْعَدْتُهُ بِكَذَا. Data Wiktionary memberi arti “berjanji; mengancam”.',
			sources: [L(659), L(661), verb('أوعد-IV-1', true), maqayisRef(6, 125, 'وعد')],
			confidence: 'high'
		},
		{
			id: 'wad-tawaada',
			lemma: 'تَوَعَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengancam',
			link: 'Bentuk V (تَفَعَّلَ). Lane menyebut تَوَعَّدَهُ bersama أَوْعَدَهُ sebagai “mengancamnya”, dan data Wiktionary memberi arti mengancam.',
			sources: [verb('توعد-V-1', true), L(659), L(662), w],
			confidence: 'high'
		},
		{
			id: 'wad-tawaada-mutual',
			lemma: 'تَوَاعَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berjanji; saling menetapkan waktu atau tempat',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat arti mereka saling berjanji, dan contoh تَوَاعَدْنَا المَوْضِعَ (kami saling menetapkan tempat).',
			sources: [verb('تواعد-VI-1', true), L(663), w],
			confidence: 'high'
		},
		{
			id: 'wad-ittaada',
			lemma: 'اِتَّعَدَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId:
				'menerima janji; percaya pada janji orang lain; saling berjanji atau saling mengancam',
			link: 'Bentuk VIII (اِفْتَعَلَ), yang asalnya اِوْتَعَدَ dengan و berubah menjadi ت menurut Lane. Lane mencatat arti menerima janji dan mempercayai janji orang lain. Lane juga mencatat اِتَّعَدُوا untuk saling berjanji, dan menurut sebagian sumbernya khusus untuk saling mengancam.',
			sources: [L(664), L(663), verb('اتعد-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wad-waad',
			lemma: 'وَعْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'janji; perbuatan berjanji',
			link: 'Maṣdar dari وَعَدَ. Ibnu Fāris menyebut وَعَدْتُهُ أَعِدُهُ وَعْدًا, dan Lane mencatat وَعْد sebagai janji kebaikan.',
			kindEvidence: L(659),
			sources: [L(659), L(665), verb('وعد-1'), maqayisRef(6, 125, 'وعد'), w],
			confidence: 'high'
		},
		{
			id: 'wad-idah',
			lemma: 'عِدَة',
			kind: 'masdar',
			pattern: 'عِلَة',
			glossId: 'janji',
			link: 'Menurut Ibnu Fāris, الوَعْد sama dengan العِدَة. Lane menerangkan bahwa ة pada عِدَة menggantikan و yang gugur, dan menyebutnya maṣdar atau kuasi-maṣdar dari وَعَدَ.',
			note: 'Pola عِلَة (فِعْلَة tanpa huruf pertama) tidak dikenal pengklasifikasi; jenis ditetapkan dari Lane.',
			kindEvidence: L(659),
			sources: [L(659), L(665), verb('وعد-1'), maqayisRef(6, 125, 'وعد')],
			confidence: 'high'
		},
		{
			id: 'wad-mawid',
			lemma: 'مَوْعِد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'waktu atau tempat yang dijanjikan; janji temu',
			link: 'Lane mencatat مَوْعِد (dan مِيعَاد) sebagai waktu dan tempat yang dijanjikan, dan juga mendaftarkannya di antara bentuk maṣdar وَعَدَ.',
			kindEvidence: L(672),
			sources: [L(672), L(659), verb('وعد-1')],
			confidence: 'high'
		},
		{
			id: 'wad-miad',
			lemma: 'مِيعَاد',
			kind: 'belum-ditentukan',
			pattern: 'مِفْعَال',
			glossId: 'waktu dan tempat yang dijanjikan; janji timbal balik',
			link: 'Lane mencatat مِيعَاد sebagai waktu dan tempat janji, dan juga janji timbal balik. Ibnu Fāris mengaitkan المُوَاعَدَة dengan المِيعَاد.',
			note: 'Pola مِفْعَال itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(672), maqayisRef(6, 125, 'وعد'), w],
			confidence: 'high'
		},
		{
			id: 'wad-mawud',
			lemma: 'مَوْعُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dijanjikan',
			link: 'Yang dikenai perbuatan وَعَدَ. Lane juga mendaftarkan مَوْعُود di antara bentuk maṣdar وَعَدَ.',
			sources: [L(673), L(659), verb('وعد-1')],
			confidence: 'high'
		},
		{
			id: 'wad-waid-active',
			lemma: 'وَاعِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berjanji; (kiasan) yang memberi harapan baik',
			link: 'Pelaku dari وَعَدَ. Lane mencatat pemakaian kiasan untuk sesuatu yang memberi harapan, seperti awan yang seolah menjanjikan hujan dan tanah yang diharapkan subur. Ibnu Fāris menyebut أَرْضٌ وَاعِدَةٌ untuk tanah yang kebaikannya diharapkan dari hujan dan rumput.',
			sources: [L(670), verb('وعد-1'), maqayisRef(6, 125, 'وعد')],
			confidence: 'high'
		},
		{
			id: 'wad-waid-threat',
			lemma: 'وَعِيد',
			kind: 'masdar',
			pattern: 'فَعِيل',
			glossId: 'ancaman',
			link: 'Ibnu Fāris menyebut الوَعِيد hanya untuk keburukan. Lane menyebutnya setara dengan إِيعَاد, yakni kuasi-maṣdar, dan data Wiktionary mendaftarkannya sebagai maṣdar dari وَعَدَ yang berarti mengancam.',
			note: 'Pola فَعِيل itu ambigu; jenis dipilih berdasarkan data kata kerja Wiktionary, yang mendaftarkannya sebagai maṣdar.',
			kindEvidence: verb('وعد-2'),
			sources: [L(668), L(661), verb('وعد-2'), maqayisRef(6, 125, 'وعد')],
			confidence: 'high'
		},
		{
			id: 'wad-iaad',
			lemma: 'إِيعَاد',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'ancaman; perbuatan mengancam',
			link: 'Maṣdar dari أَوْعَدَ menurut Lane dan data kata kerja Wiktionary. Lane mencatat bahwa وَعِيد searti dengannya.',
			sources: [L(659), L(661), verb('أوعد-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'wad-muwaadah',
			lemma: 'مُوَاعَدَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'saling berjanji; penetapan janji temu',
			link: 'Maṣdar dari وَاعَدَ menurut Lane dan data kata kerja Wiktionary. Ibnu Fāris menautkannya dengan المِيعَاد.',
			sources: [L(660), verb('واعد-III-1', true), maqayisRef(6, 125, 'وعد')],
			confidence: 'high'
		}
	]
};
