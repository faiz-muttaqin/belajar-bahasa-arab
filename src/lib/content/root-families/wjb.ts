import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wjb', 'وجب');
const L = (entry: number) => lane('uw0', entry);

/**
 * و ج ب: jatuh dan terjadinya sesuatu; Ibnu Fāris menaruh “menjadi wajib” sebagai cabang. Akar
 * lemah (huruf pertama و): pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const wjb: RootFamily = {
	root: 'وجب',
	slug: 'wjb',
	core: {
		short: 'Jatuh dan terjadinya sesuatu; dari situ menjadi wajib, mengikat, dan tumbang (mati).',
		id: 'Ibnu Fāris menyebut akar و ج ب sebagai satu asal yang menunjukkan سقوط الشيء ووقوعه, yaitu jatuhnya sesuatu dan terjadinya, lalu bercabang. Contohnya وَجَبَ البَيْعُ وُجُوبًا: حَقَّ وَوَقَعَ (jual beli menjadi tetap dan terjadi), وَجَبَ المَيِّتُ: سَقَطَ (yang mati jatuh), dan وَجَبَ الحَائِطُ: سَقَطَ (dinding roboh). Lane mencatat arti pertama “jatuh”, lalu arti lain “menjadi perlu, mengikat, wajib” (setara لَزِمَ), dan menandainya sebagai “menurut sebagian, harfiahnya: jatuh menimpa seseorang”. Wiktionary menggolongkannya sebagai “terkait keharusan”. Akar ini lemah karena huruf pertamanya و, sehingga polanya ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Kata yang dipakai sebagai istilah hukum agama, seperti وَاجِب, hanya dijelaskan secara bahasa; penjelasan keagamaannya menunggu ustadz. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'سُقُوطُ الشَّيْءِ وَوُقُوعُهُ',
		quotes: [
			maqayis(6, 89, 'وجب', 'الواو والجيم والباء: أصل واحد، يدل على سقوط الشيء ووقوعه، ثم يتفرع.'),
			maqayis(6, 89, 'وجب', 'ووجب البيع وجوبا: حق ووقع.'),
			laneQuote('uw0', 153, 'It fell to the ground.'),
			wiktQuote('wjb', 'وجب', 'related to obligatoriness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wjb-wajaba',
			lemma: 'وَجَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'jatuh; menjadi wajib atau harus; (jual beli) menjadi mengikat',
			link: 'Lane mencatat arti pertama “jatuh” (dinding, matahari terbenam, orang yang tumbang dan mati), lalu arti “menjadi perlu, mengikat, wajib”. Ibnu Fāris menyebut وَجَبَ البَيْعُ sebagai jual beli yang “tetap dan terjadi”, dan وَجَبَ المَيِّتُ sebagai yang mati dan jatuh.',
			awaitsUstadz: true,
			sources: [L(153), verb('وجب-1'), maqayisRef(6, 89, 'وجب'), w],
			confidence: 'high'
		},
		{
			id: 'wjb-wajjaba',
			lemma: 'وَجَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjatuhkan (seseorang) ke tanah; mewajibkan, membebankan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat jatuh. Lane mencatat arti “melemparkan seseorang ke tanah”. Wiktionary mencatat arti “membebankan sesuatu pada”.',
			note: 'Arti “membebankan” dari data Wiktionary. Lane mencatat وَجَّبَهُ sepadan dengan أَوْجَبَهُ menurut al-Qāmūs, dan menyebut bahwa sebagian ahli bahasa menolaknya.',
			sources: [L(154), L(156), verb('وجب-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wjb-awjaba',
			lemma: 'أَوْجَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mewajibkan; menjadikan perlu; mengesahkan (jual beli)',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu menjadi demikian: membuatnya wajib. Lane mencatat bahwa menurut sebagian pendapat, arti harfiahnya adalah “membuatnya jatuh menimpa seseorang”, dan mencatat أَوْجَبَ البَيْعَ, membuat jual beli mengikat.',
			awaitsUstadz: true,
			sources: [L(156), verb('أوجب-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjb-istawjaba',
			lemma: 'اِسْتَوْجَبَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'berhak atas; pantas mendapat; menuntut atau memerlukan',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau menganggap sesuatu sebagai haknya: Lane mencatat “mempunyai hak atau tuntutan atasnya; pantas mendapatkannya”, sama dengan اِسْتَحَقَّ.',
			sources: [L(158), verb('استوجب-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjb-wujub',
			lemma: 'وُجُوب',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'keadaan menjadi wajib atau harus; jatuhnya sesuatu',
			link: 'Maṣdar dari وَجَبَ. Lane mencatatnya sebagai maṣdar untuk beberapa arti وَجَبَ, termasuk “menjadi perlu atau mengikat”, “matahari terbenam”, dan “jatuh lalu mati”.',
			kindEvidence: L(153),
			awaitsUstadz: true,
			sources: [L(153), verb('وجب-1'), w],
			confidence: 'high'
		},
		{
			id: 'wjb-wajbah',
			lemma: 'وَجْبَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'jatuhnya sesuatu dengan bunyi; makan satu kali sehari',
			link: 'Lane mencatatnya sebagai maṣdar وَجَبَ dalam arti “jatuh”, yaitu jatuh dengan bunyi seperti runtuhnya dinding. Lane juga mencatat arti “makan satu kali dalam sehari semalam”, misalnya فُلَانٌ يَأْكُلُ وَجْبَةً.',
			kindEvidence: L(160),
			sources: [L(160), maqayisRef(6, 90, 'وجب'), w],
			confidence: 'medium'
		},
		{
			id: 'wjb-ijab',
			lemma: 'إِيجَاب',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pewajiban; pengesahan; penegasan (lawan penafian)',
			link: 'Maṣdar dari أَوْجَبَ. Lane mencatatnya sebagai maṣdar أَوْجَبَ البَيْعَ, dan dalam kurung mencatat arti “menegaskan”, lawan menafikan.',
			sources: [L(156), verb('أوجب-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjb-wajib',
			lemma: 'وَاجِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang wajib atau harus; yang jatuh (mati)',
			link: 'Pelaku وَجَبَ. Lane mencatatnya sebagai “perlu; mengikat, wajib” dan juga “terbunuh; sekarat atau mati”. Ibnu Fāris: والقتيل واجب, orang yang terbunuh disebut وَاجِب.',
			awaitsUstadz: true,
			sources: [L(165), verb('وجب-1'), maqayisRef(6, 89, 'وجب'), w],
			confidence: 'high'
		},
		{
			id: 'wjb-wajibah',
			lemma: 'وَجِيبَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'jatah yang diambil bertahap tiap hari (dalam jual beli); bekal harian',
			link: 'Ibnu Fāris menyebutnya sebagai jual beli yang ditetapkan, lalu pembeli mengambil sebagian setiap hari sampai habis, dan Lane juga mencatat arti “jatah makanan harian”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(162), maqayisRef(6, 90, 'وجب'), w],
			confidence: 'medium'
		},
		{
			id: 'wjb-mujib',
			lemma: 'مُوجِب',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang mewajibkan; sebab; penyebab',
			link: 'Pelaku أَوْجَبَ: yang menjadikan sesuatu wajib atau terjadi. Lane mencatatnya sebagai “sebab; yang menimbulkan sesuatu”.',
			sources: [L(167), verb('أوجب-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjb-mujab',
			lemma: 'مُوجَب',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'akibat atau hasil dari suatu sebab; yang ditetapkan',
			link: 'Yang dikenai perbuatan أَوْجَبَ. Lane mencatatnya sebagai “akibat; hasil; konsekuensi” dan dalam tata bahasa sebagai كَلَامٌ مُوجَبٌ, kalimat yang ditetapkan (lawan kalimat yang dinafikan).',
			kindEvidence: verb('أوجب-IV-1', true),
			sources: [L(166), verb('أوجب-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wjb-mawjib',
			lemma: 'مَوْجِب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat seseorang jatuh dan mati',
			link: 'Lane mencatatnya sebagai tempat seseorang jatuh dan mati, sebanding dengan arti “jatuh lalu mati” dari وَجَبَ. Lane juga mencatat مَوْجِب sebagai salah satu maṣdar وَجَبَ dalam arti “mati”.',
			kindEvidence: L(167),
			sources: [L(167), L(153)],
			confidence: 'medium'
		},
		{
			id: 'wjb-wajb',
			lemma: 'وَجْب',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'pengecut',
			link: 'Ibnu Fāris menyebut الوَجْب sebagai orang penakut, dan mengatakan ia dinamai demikian karena ia seperti orang yang “jatuh”. Lane mencatat arti “pengecut” dan beberapa arti lain. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(159), maqayisRef(6, 90, 'وجب')],
			confidence: 'medium'
		},
		{
			id: 'wjb-wajib-heart',
			lemma: 'وَجِيب',
			kind: 'masdar',
			pattern: 'فَعِيل',
			glossId: 'debar jantung',
			link: 'Lane mencatat وَجِيب sebagai maṣdar وَجَبَ dalam arti “jantung berdebar”. Ibnu Fāris menyatakan bahwa وَجِيب القَلْب termasuk hasil pertukaran huruf dari الوَجِيف, sehingga ia tidak menaruhnya pada asal “jatuh dan terjadi”. Lane mencantumkannya di bawah akar ini.',
			kindEvidence: L(153),
			sources: [L(153), maqayisRef(6, 90, 'وجب'), w],
			confidence: 'medium'
		}
	]
};
