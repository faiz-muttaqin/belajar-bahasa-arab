import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ndw', 'ندو');
const L = (entry: number) => lane('un1', entry);
/** Maqāyīs writes this root under the heading ندي. */
const M = (page: number) => maqayisRef(5, page, 'ندو', 'ندي');

/**
 * ن د و: berkumpul dan majelis, basah dan embun, serta memanggil. Akar lemah (huruf akhir و yang
 * Lane dan Ibnu Fāris tulis ى atau ي): pola ditulis eksplisit, tidak dibaca dari lema. Ibnu Fāris
 * memisahkan dua asal (berkumpul; basah) di bawah judul ندي, sehingga `core.senses` dipakai.
 * Halaman Appendix Wiktionary menyebut memanggil dan basah. Ibnu Fāris tidak menempatkan arti
 * memanggil sebagai asal tersendiri.
 */
export const ndw: RootFamily = {
	root: 'ندو',
	slug: 'ndw',
	core: {
		short:
			'Berkumpul (majelis), basah (embun), dan memanggil; Ibnu Fāris memisahkan dua asal pertama.',
		id: 'Ibnu Fāris menulis akar ini di bawah judul ندي dan menyebut bahwa huruf-hurufnya menunjukkan berkumpul (تجمع), dan kadang menunjukkan basah (بلل) pada sesuatu. Ia lalu menyebut dua asal: pertama النادي dan الندي, yaitu majelis tempat orang berkumpul di sekelilingnya (contoh: دار الندوة di Makkah, dinamai demikian karena mereka berkumpul di sana, dan ناديته: جالسته في الندي), dan asal lain الندى dari basah, yang sudah dikenal. Dari asal kedua ia mencatat وهو أندى من فلان (lebih banyak kebaikannya). Ia juga memasukkan ke bab ini (ومن الباب) ندى الصوت: بعد مذهبه (jauhnya jangkauan suara), dengan syair yang memuat ينادي. Halaman Appendix Wiktionary merumuskan akar ini sebagai berkaitan dengan memanggil dan berkaitan dengan basah; arti memanggil (نَدَا, نَادَى, نِدَاء) ditempatkan di sini sebagai kelompok tersendiri karena Ibnu Fāris tidak menyebutnya sebagai asal. Lane mencatat نَادَى sebagai memanggil dan نِدَاء sebagai mengangkat suara. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'يَدُلُّ عَلَى تَجَمُّعٍ، وَقَدْ يَدُلُّ عَلَى بَلَل',
		senses: [
			'Berkumpul; majelis',
			'Basah; embun; kemurahan hati',
			'Memanggil (dirumuskan Wiktionary; artinya dicatat Lane)'
		],
		quotes: [
			maqayis(
				5,
				411,
				'ندو',
				'النون والدال والحرف المعتل يدل على تجمع، وقد يدل على بلل في الشيء',
				'ندي'
			),
			maqayis(5, 412, 'ندو', 'والأصل الآخر الندى من البلل، معروف', 'ندي'),
			laneQuote('un1', 112, 'He called him; called to him; summoned him, or hailed him'),
			wiktQuote('ndw', 'ندو', 'related to calling')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ndw-nada',
			lemma: 'نَدَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berkumpul (di sekeliling majelis)',
			link: 'Ibnu Fāris memakai يندو untuk berkumpul: المجلس يندو القوم حواليه (majelis yang dikelilingi orang) dan كانوا يندون فيها, أي يجتمعون (mereka berkumpul di sana). Bentuk kata kerjanya (نَدَا يَنْدُو) dicatat data kata kerja Wiktionary.',
			note: 'Arti berkumpul hanya dicatat Ibnu Fāris; data kata kerja Wiktionary mencatat kata kerja yang sama dengan arti memanggil (lihat cabang berikutnya).',
			senseIndex: 0,
			sources: [M(412), verb('ندا-1')],
			confidence: 'medium'
		},
		{
			id: 'ndw-nada-call',
			lemma: 'نَدَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memanggil; mengundang; menyeru',
			link: 'Data kata kerja Wiktionary mencatat نَدَا يَنْدُو dengan arti memanggil, mengundang, dan menyeru; halaman Appendix mendaftarkan bentuk I dengan arti memanggil. Lane mencatat arti memanggil untuk bentuk III (نَادَى), bukan bentuk I.',
			note: 'Arti memanggil untuk bentuk I hanya dicatat Wiktionary.',
			senseIndex: 2,
			sources: [verb('ندا-1'), w],
			confidence: 'medium'
		},
		{
			id: 'ndw-nada-iii',
			lemma: 'نَادَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'memanggil; menyeru; mengumumkan',
			link: 'Lane mencatat نَادَاهُ: ia memanggilnya, menyerunya, atau menyapanya (menurut S dan Msb), atau memanggilnya dengan suara paling keras (menurut T). Lane juga mencatat نَادَى عَلَيْهِ: mengumumkan keadaan seseorang. Ibnu Fāris memakai ناديته dalam arti lain: duduk bersamanya di majelis.',
			senseIndex: 2,
			sources: [L(112), verb('نادى-III-1', true), M(412), w],
			confidence: 'high'
		},
		{
			id: 'ndw-nida',
			lemma: 'نِدَاء',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'panggilan; seruan',
			link: 'Lane mencatat نِدَاء sebagai mengangkat suara tanpa harus menyampaikan makna lewat ucapan (menurut Rāghib dan TA), dan sebagai bentuk sapaan (vokatif). Lane menyebutnya maṣdar, yang juga dipakai untuk yang dipanggil. Data kata kerja Wiktionary mencatatnya sebagai maṣdar نَادَى.',
			kindEvidence: L(114),
			senseIndex: 2,
			sources: [L(114), verb('نادى-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ndw-munadin',
			lemma: 'مُنَادٍ',
			kind: 'isim-fail',
			pattern: 'مُفَاعِل',
			verbForm: 3,
			glossId: 'yang memanggil; penyeru',
			link: 'Isim fā‘il dari نَادَى. Halaman Appendix Wiktionary mencatatnya sebagai penyeru atau pemanggil, dan data kata kerja Wiktionary mendaftarkannya sebagai isim fā‘il نَادَى.',
			senseIndex: 2,
			sources: [w, verb('نادى-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'ndw-munada',
			lemma: 'مُنَادًى',
			kind: 'isim-maful',
			pattern: 'مُفَاعَل',
			verbForm: 3,
			glossId: 'yang dipanggil; (nahwu) kata yang dipanggil',
			link: 'Lane mencatat مُنَادًى sebagai yang dipanggil, yaitu sasaran huruf nida, sepadan dengan نِدَاء dalam arti yang dipanggil. Halaman Appendix Wiktionary mencatatnya sebagai kata yang dipanggil dalam tata bahasa (vokatif).',
			kindEvidence: verb('نادى-III-1', true),
			senseIndex: 2,
			sources: [L(118), L(114), w, verb('نادى-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'ndw-nadin',
			lemma: 'نَادٍ',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِل',
			glossId: 'klub; perkumpulan',
			register: 'msa',
			link: 'Ibnu Fāris menyebut النادي sebagai majelis yang dikelilingi orang yang berkumpul. Halaman Appendix Wiktionary mencatat نَادٍ sebagai klub dan perkumpulan, dengan jamak أَنْدِيَة dan نَوَادٍ.',
			note: 'Bentuk نَادٍ juga isim fā‘il dari نَدَا dalam data kata kerja Wiktionary (dengan arti memanggil), tetapi sumber tidak menyebut jenis kata untuk arti klub, sehingga jenisnya tidak ditetapkan. Arti klub dan perkumpulan hanya dicatat Wiktionary dan merupakan pemakaian masa kini; arti majelis النادي menurut Ibnu Fāris dicakup cabang نَدِيّ.',
			senseIndex: 0,
			sources: [w, M(412), verb('ندا-1')],
			confidence: 'medium'
		},
		{
			id: 'ndw-nadiy',
			lemma: 'نَدِيّ',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'majelis; tempat orang berkumpul',
			link: 'Ibnu Fāris menyebut النادي والندي sebagai majelis yang dikelilingi orang, dan Lane mencatat نَدِيّ sebagai majelis.',
			note: 'Pola فَعِيل dapat berupa lebih dari satu jenis dan sumber tidak menyebut jenisnya, sehingga jenisnya tidak ditetapkan.',
			senseIndex: 0,
			sources: [L(116), M(412)],
			confidence: 'medium'
		},
		{
			id: 'ndw-nadwah',
			lemma: 'نَدْوَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'pertemuan untuk berdiskusi; perkumpulan',
			link: 'Ibnu Fāris menyebut دار الندوة بمكة dan menerangkan bahwa dinamai demikian karena orang berkumpul (يندون) di sana. Ia juga menyebut ندوة الإبل: unta pergi dari tempat minum ke padang rumput yang dekat lalu kembali. Halaman Appendix Wiktionary memberi arti pertemuan diskusi.',
			note: 'Pola فَعْلَة dapat berupa maṣdar atau kata benda, dan sumber tidak menyebut jenisnya, sehingga jenisnya tidak ditetapkan. Nama دار الندوة dicatat Ibnu Fāris hanya untuk menerangkan asal kata.',
			senseIndex: 0,
			sources: [w, M(412)],
			confidence: 'high'
		},
		{
			id: 'ndw-nadiya',
			lemma: 'نَدِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi lembap atau basah',
			link: 'Lane mencatat نَدِيَ: sesuatu menjadi lembap atau basah (menurut S dan K). Data kata kerja Wiktionary mencatat arti lembap, basah. Lane mencatat pula مَا نَدِيَتْ كَفِّي لَهُ بِشَرٍّ (tanganku tidak berbuat jahat kepadanya), dan Ibnu Fāris ungkapan serupa: وما نديت كفي لفلان بشيء يكرهه.',
			senseIndex: 1,
			sources: [L(110), verb('ندي-1'), M(412)],
			confidence: 'high'
		},
		{
			id: 'ndw-nada-dew',
			lemma: 'نَدًى',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'kelembapan; embun; kemurahan hati; pemberian',
			link: 'Ibnu Fāris menyebut الندى dari basah, yang sudah dikenal, dan menyebut وهو أندى من فلان, أي أكثر خيرا منه (lebih banyak kebaikannya). Lane mencatat نَدًى sebagai awalnya hujan (menurut Msb), lalu kelembapan tanah, kemurahan hati, dan pemberian. Dalam kurung siku (tambahan Lane): umumnya berarti embun. Lane menyebut bahwa kata ini biasanya ditulis نَدًى, bukan نَدًا. Data kata kerja Wiktionary mencatatnya sebagai maṣdar نَدِيَ.',
			kindEvidence: verb('ندي-1'),
			senseIndex: 1,
			sources: [L(115), M(412), verb('ندي-1'), w],
			confidence: 'high'
		},
		{
			id: 'ndw-nadawah',
			lemma: 'نَدَاوَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kelembapan',
			link: 'Lane mencatat نَدَاوَة dan نُدُوَّة sebagai kelembapan (menurut Msb), dan menyamakan نَدَاوَة dengan نَدًى untuk kelembapan tanah (menurut S). Data kata kerja Wiktionary mencatatnya sebagai maṣdar نَدِيَ.',
			kindEvidence: verb('ندي-1'),
			senseIndex: 1,
			sources: [L(117), L(115), verb('ندي-1'), w],
			confidence: 'high'
		},
		{
			id: 'ndw-nadda',
			lemma: 'نَدَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'membasahi (dengan embun)',
			senseIndex: 1,
			link: 'Halaman Appendix Wiktionary mencatat bentuk II dengan arti membasahi dengan embun. Entri Lane untuk نَدَّى hanya merujuk ke تَنَدَّى, dan dalam keterangan di kurung siku (tambahan Lane) تَنَدَّى adalah bentuk pasif semu dari نَدَّى.',
			sources: [L(111), L(113), w],
			confidence: 'medium'
		},
		{
			id: 'ndw-tandda',
			lemma: 'تَنَدَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi basah (oleh embun); bermurah hati',
			link: 'Lane mencatat تَنَدَّى untuk suatu tempat: sama dengan نَدِيَ, yaitu menjadi lembap (menurut TA); dalam kurung siku (tambahan Lane) ia menyebutnya bentuk pasif semu نَدَّى: menjadi basah oleh embun atau sejenisnya. Ibnu Fāris menyebut وهو يتندى على أصحابه, أي يتسخى, yaitu ia bermurah hati kepada para sahabatnya.',
			senseIndex: 1,
			sources: [L(113), M(412), w],
			confidence: 'high'
		}
	]
};
