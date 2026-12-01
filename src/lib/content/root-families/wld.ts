import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wld', 'ولد');
const L = (entry: number) => lane('uw0', entry);

/**
 * و ل د: melahirkan dan keturunan. Akar lemah (huruf pertama و): pola ditulis eksplisit,
 * tidak dibaca dari lema.
 */
export const wld: RootFamily = {
	root: 'ولد',
	slug: 'wld',
	core: {
		short:
			'Melahirkan dan keturunan; dari situ anak, orang tua, tempat dan waktu lahir, dan sesuatu yang timbul dari yang lain.',
		id: 'Ibnu Fāris menyebut akar و ل د sebagai asal yang sahih dan menunjukkan النَّجْل وَالنَّسْل (keturunan), lalu maknanya diqiyaskan ke yang lain. Wiktionary menyebutnya terkait “melahirkan”, dan Lane mencatat وَلَدَتْ sebagai melahirkan seorang anak atau anak-anak. Dari makna inti ini bercabang kelahiran (وِلَادَة), anak (وَلَد), orang tua (وَالِد, وَالِدَة), tempat dan waktu kelahiran (مَوْلِد, مِيلَاد), dan, menurut Ibnu Fāris, sesuatu yang timbul dari sesuatu yang lain (تَوَلَّدَ). Akar ini lemah: huruf pertamanya و gugur pada beberapa bentuk (يَلِدُ, لِدَة), sehingga pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'النَّجْلُ وَالنَّسْلُ',
		quotes: [
			maqayis(
				6,
				143,
				'ولد',
				'الواو واللام والدال: أصل صحيح، وهو دليل النجل والنسل، ثم يقاس عليه غيره.'
			),
			laneQuote('uw0', 930, 'brought forth a child, or young one'),
			wiktQuote('wld', 'ولد', 'Having to do with giving birth')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wld-walada',
			lemma: 'وَلَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'melahirkan; memperanakkan',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti melahirkan seorang anak atau anak-anak, dan juga “ia memperanakkan seorang anak”.',
			sources: [L(930), verb('ولد-1'), maqayisRef(6, 143, 'ولد'), w],
			confidence: 'high'
		},
		{
			id: 'wld-wallada',
			lemma: 'وَلَّدَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membantu persalinan; membesarkan dan mendidik; menimbulkan',
			link: 'Bentuk II (فَعَّلَ) di sini menyatakan membantu orang lain dalam melahirkan. Lane mencatat arti membantu persalinan, membesarkan atau mendidik seseorang, dan secara kiasan menimbulkan sesuatu.',
			sources: [verb('ولد-II-1', true), L(931), w],
			confidence: 'high'
		},
		{
			id: 'wld-awlada',
			lemma: 'أَوْلَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'hampir melahirkan; sampai pada waktu melahirkan',
			link: 'Bentuk IV (أَفْعَلَ) di sini menyatakan mencapai keadaan melahirkan. Lane mencatat arti perempuan atau kambing betina yang sampai pada waktu melahirkan.',
			sources: [verb('أولد-IV-1', true), L(932), w],
			confidence: 'high'
		},
		{
			id: 'wld-tawallada',
			lemma: 'تَوَلَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'lahir; timbul; berasal dari sesuatu',
			link: 'Bentuk V (تَفَعَّلَ) di sini menyatakan terjadi dengan sendirinya. Ibnu Fāris menyebut تَوَلَّدَ الشَّيْءُ عَنِ الشَّيْءِ, yaitu sesuatu terjadi dari sesuatu yang lain; Lane menandai arti ini sebagai kiasan.',
			sources: [verb('تولد-V-1', true), L(933), maqayisRef(6, 143, 'ولد'), w],
			confidence: 'high'
		},
		{
			id: 'wld-tawalada',
			lemma: 'تَوَالَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berkembang biak; saling memperanakkan',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat arti mereka bertambah banyak dengan berketurunan dan saling memperanakkan.',
			sources: [L(934), w],
			confidence: 'medium'
		},
		{
			id: 'wld-istawlada',
			lemma: 'اِسْتَوْلَدَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menghamili (perempuan); menginginkan anak darinya',
			link: 'Bentuk X (اِسْتَفْعَلَ). Lane mencatat arti menghamili seorang perempuan; Wiktionary memberi arti menginginkan anak dari seorang perempuan.',
			sources: [L(936), w],
			confidence: 'medium'
		},
		{
			id: 'wld-wiladah',
			lemma: 'وِلَادَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'kelahiran; melahirkan',
			link: 'Maṣdar dari وَلَدَ. Lane mendaftarkan وِلَادَة di antara bentuk maṣdar, dan data Wiktionary mencatatnya sebagai maṣdar bentuk I.',
			kindEvidence: L(930),
			sources: [L(930), verb('ولد-1'), w],
			confidence: 'high'
		},
		{
			id: 'wld-tawlid',
			lemma: 'تَوْلِيد',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pertolongan persalinan; (kiasan) pemunculan sesuatu',
			link: 'Maṣdar dari وَلَّدَ menurut Lane dan data kata kerja Wiktionary.',
			sources: [verb('ولد-II-1', true), L(931)],
			confidence: 'medium'
		},
		{
			id: 'wld-tawallud',
			lemma: 'تَوَلُّد',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'kelahiran; timbulnya sesuatu dari yang lain',
			link: 'Maṣdar dari تَوَلَّدَ menurut data kata kerja Wiktionary, yang memberi arti lahir, berasal, atau dihasilkan.',
			sources: [verb('تولد-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wld-walad',
			lemma: 'وَلَد',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'anak; keturunan',
			link: 'Ibnu Fāris menyebut الوَلَد untuk satu anak maupun banyak anak, sebagai yang pertama dari akar ini. Lane menjelaskan bahwa وَلَد berpola فَعَل dengan makna مَفْعُول, yaitu yang dilahirkan.',
			note: 'Lane menyebut pola فَعَل dengan makna “yang dilahirkan”, tetapi tidak menyebutnya maṣdar atau isim maf‘ūl; jenisnya dibiarkan belum ditentukan.',
			sources: [L(940), maqayisRef(6, 143, 'ولد'), w],
			confidence: 'high'
		},
		{
			id: 'wld-walid-newborn',
			lemma: 'وَلِيد',
			kind: 'isim-maful',
			pattern: 'فَعِيل',
			glossId: 'bayi yang baru lahir; anak kecil',
			link: 'Lane menyebut وَلِيد berpola فَعِيل dengan makna مَفْعُول, yaitu yang dilahirkan: anak yang baru lahir. Lane juga mencatat arti anak laki-laki muda atau hamba.',
			note: 'Pola فَعِيل itu ambigu; jenis dipilih berdasarkan Lane, yang menyatakan maknanya setara مَفْعُول.',
			kindEvidence: L(944),
			sources: [L(944), w],
			confidence: 'high'
		},
		{
			id: 'wld-mawlud',
			lemma: 'مَوْلُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dilahirkan; bayi yang baru lahir',
			link: 'Yang dikenai perbuatan وَلَدَ, yaitu yang dilahirkan. Lane menyamakannya dengan وَلِيد: anak yang baru lahir.',
			sources: [L(944), verb('ولد-1')],
			confidence: 'high'
		},
		{
			id: 'wld-walidah-girl',
			lemma: 'وَلِيدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'anak perempuan; hamba perempuan',
			link: 'Ibnu Fāris menulis والوليدة الأنثى, jamaknya ولائد. Lane mencatat وَلِيدَة sebagai bentuk perempuan وَلِيد: anak yang baru lahir menurut sebagian, dan hamba perempuan, yang tetap disebut demikian meski sudah tua.',
			note: 'Pola فَعِيلَة itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(944), L(945), maqayisRef(6, 143, 'ولد')],
			confidence: 'medium'
		},
		{
			id: 'wld-walid',
			lemma: 'وَالِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'ayah; orang tua yang melahirkan atau memperanakkan',
			link: 'Pelaku dari وَلَدَ. Lane mencatat arti ayah (juga ibu), dan bentuk ganda وَالِدَان berarti kedua orang tua.',
			note: 'Lane mencatat bahwa وَالِد yang dipakai untuk perempuan atau hewan yang beranak dibaca sebagai sifat kepemilikan (yang mempunyai anak), sedangkan وَالِدَة sebagai isim fā‘il.',
			sources: [L(948), verb('ولد-1'), w],
			confidence: 'high'
		},
		{
			id: 'wld-walidah',
			lemma: 'وَالِدَة',
			kind: 'isim-fail',
			pattern: 'فَاعِلَة',
			verbForm: 1,
			glossId: 'ibu; perempuan atau hewan betina yang melahirkan',
			link: 'Bentuk perempuan dari pelaku وَلَدَ. Lane menyebutnya isim fā‘il yang berarti perempuan yang mempunyai anak dan melahirkan, dan juga ibu.',
			kindEvidence: L(948),
			sources: [L(948)],
			confidence: 'high'
		},
		{
			id: 'wld-mawlid',
			lemma: 'مَوْلِد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat lahir; waktu lahir',
			link: 'Lane mencatat مَوْلِد sebagai tempat kelahiran seseorang, dan bersama مِيلَاد sebagai waktu kelahiran; Lane juga mendaftarkannya di antara bentuk maṣdar وَلَدَ. Wiktionary menambahkan arti hari lahir dan peringatan.',
			kindEvidence: L(949),
			sources: [L(949), L(951), L(930), verb('ولد-1'), w],
			confidence: 'high'
		},
		{
			id: 'wld-milad',
			lemma: 'مِيلَاد',
			kind: 'belum-ditentukan',
			pattern: 'مِفْعَال',
			glossId: 'waktu kelahiran; kelahiran',
			link: 'Lane mencatat مِيلَاد sebagai waktu kelahiran seseorang, dan menduga ia juga maṣdar dari وَلَدَ (“app.”). Wiktionary memberi arti kelahiran.',
			note: 'Pola مِفْعَال itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(951), L(930), w],
			confidence: 'medium'
		},
		{
			id: 'wld-muwallidah',
			lemma: 'مُوَلِّدَة',
			kind: 'isim-fail',
			pattern: 'مُفَعِّلَة',
			verbForm: 2,
			glossId: 'bidan; dukun beranak',
			link: 'Pelaku perempuan dari وَلَّدَ (membantu persalinan). Lane mencatat arti bidan.',
			sources: [L(954), L(931)],
			confidence: 'high'
		},
		{
			id: 'wld-lidah',
			lemma: 'لِدَة',
			kind: 'belum-ditentukan',
			pattern: 'عِلَة',
			glossId: 'orang yang lahir pada waktu yang sama; teman sebaya',
			link: 'Lane menerangkan bahwa ة pada لِدَة menggantikan و yang gugur di awal, karena kata ini dari الوِلَادَة: orang yang lahir pada waktu yang sama dengan orang lain. Ibnu Fāris menyebut bahwa huruf و-nya berkurang karena asalnya ولدة.',
			note: 'Huruf و di awal gugur; wazannya عِلَة. Lane juga mendaftarkan لِدَة di antara bentuk maṣdar وَلَدَتْ (hanya dari kamus K); arti “sebaya” adalah arti lain.',
			sources: [L(941), maqayisRef(6, 143, 'ولد'), verb('ولد-1'), w],
			confidence: 'medium'
		}
	]
};
