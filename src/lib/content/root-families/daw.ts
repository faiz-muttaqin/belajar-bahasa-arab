import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('daw', 'دعو');
const L = (entry: number) => lane('ud0', entry);

/**
 * د ع و: menarik sesuatu kepada diri dengan suara dan ucapan. Akar lemah (huruf akhir و): pola
 * ditulis eksplisit, tidak dibaca dari lema. Maqāyīs memberi judul (دعو).
 */
export const daw: RootFamily = {
	root: 'دعو',
	slug: 'daw',
	core: {
		short:
			'Menarik sesuatu kepada diri dengan suara dan ucapan; dari situ memanggil, mengundang, berdoa, dan mengaku.',
		id: 'Ibnu Fāris menyebut akar د ع و sebagai satu asal: أَنْ تُمِيلَ الشَّيْءَ إِلَيْكَ بِصَوْتٍ وَكَلَامٍ يَكُونُ مِنْكَ, yaitu engkau “memiringkan” sesuatu kepadamu dengan suara dan ucapan darimu. Contohnya دَعَوْتُ أَدْعُو دُعَاءً. Wiktionary menggolongkannya sebagai “terkait memanggil, menyeru, mengundang, berdoa”. Ibnu Fāris juga memakai gagasan “menarik kepada diri” untuk arti kiasan: sisa susu di ambing yang dibiarkan agar “memanggil” susu berikutnya, dinding yang runtuh satu demi satu seolah yang pertama memanggil yang kedua, dan teka-teki yang “memanggil” orang yang ditanya untuk mengeluarkan jawabannya. Dari makna ini bercabang memanggil, mengundang, memohon, serta mengaku sebagai hak atau keturunan. Akar ini lemah karena huruf akhirnya و, sehingga polanya ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Kata-kata yang bermakna doa dan seruan keagamaan hanya dijelaskan secara bahasa; penjelasan keagamaannya menunggu ustadz. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'أَنْ تُمِيلَ الشَّيْءَ إِلَيْكَ بِصَوْتٍ وَكَلَامٍ',
		quotes: [
			maqayis(
				2,
				279,
				'دعو',
				'الدال والعين والحرف المعتل أصل واحد، وهو أن تميل الشيء إليك بصوت وكلام'
			),
			maqayis(2, 280, 'دعو', 'وداعية اللبن: ما يترك في الضرع ليدعو ما بعده.'),
			laneQuote('ud0', 739, 'The act of seeking, desiring, asking, or demanding'),
			wiktQuote('daw', 'دعو', 'related to calling, summoning, inviting, praying')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'daw-daa',
			lemma: 'دَعَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memanggil; mengundang; memohon (berdoa)',
			link: 'Arti dasarnya memanggil seseorang agar datang, sesuai makna inti “menarik kepada diri dengan suara”. Lane mencatat pula arti mengundang makan dan memohon, dan menyebut sisa susu di ambing yang “memanggil” susu berikutnya.',
			awaitsUstadz: true,
			sources: [L(739), verb('دعا-1'), maqayisRef(2, 279, 'دعو'), w],
			confidence: 'high'
		},
		{
			id: 'daw-tadaa',
			lemma: 'تَدَاعَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling memanggil; (dinding) runtuh berturut-turut',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik: saling memanggil. Ibnu Fāris menyebut تَدَاعَتِ الحِيطَانُ, dinding yang runtuh satu demi satu, seolah yang pertama memanggil yang kedua.',
			sources: [L(743), verb('تداعى-VI-1', true), maqayisRef(2, 280, 'دعو'), w],
			confidence: 'high'
		},
		{
			id: 'daw-iddaa',
			lemma: 'اِدَّعَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mengaku; mengklaim; menuntut; menggugat',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan untuk diri sendiri: menyatakan sesuatu sebagai miliknya atau haknya. Menurut Lane, bisa benar maupun salah. Ibnu Fāris mengutip al-Khalīl: الادعاء adalah engkau mengklaim suatu hak, untukmu atau untuk orang lain; yang diklaim bisa benar atau batil.',
			sources: [L(745), verb('ادعى-VIII-1', true), maqayisRef(2, 280, 'دعو'), w],
			confidence: 'high'
		},
		{
			id: 'daw-istadaa',
			lemma: 'اِسْتَدْعَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memanggil; memanggil menghadap; menuntut atau memerlukan',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau menuntut: meminta seseorang datang. Lane mencatat arti “memanggil seseorang kepada dirinya”, serta arti “memerlukan, menuntut” untuk benda.',
			sources: [L(746), L(739), verb('استدعى-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'daw-duaa',
			lemma: 'دُعَاء',
			kind: 'masdar',
			pattern: 'فُعَال',
			glossId: 'doa; permohonan; seruan',
			link: 'Maṣdar dari دَعَا, seperti yang dikatakan Ibnu Fāris: دَعَوْتُ أَدْعُو دُعَاءً. Lane mencatat arti umumnya “tindakan mencari, menginginkan, meminta, atau menuntut”.',
			kindEvidence: L(752),
			awaitsUstadz: true,
			sources: [L(752), L(739), maqayisRef(2, 279, 'دعو'), verb('دعا-1'), w],
			confidence: 'high'
		},
		{
			id: 'daw-dawah',
			lemma: 'دَعْوَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'undangan (terutama jamuan); seruan satu kali',
			link: 'Menurut Lane, maṣdar yang menyatakan satu kali perbuatan, yaitu satu seruan. Ibnu Fāris menyebut الدَّعْوَة إِلَى الطَّعَامِ dengan fatḥah dal, yaitu undangan makan. Lane juga mencatat arti ajakan kepada suatu agama.',
			kindEvidence: L(747),
			awaitsUstadz: true,
			sources: [L(747), maqayisRef(2, 279, 'دعو'), verb('دعا-1'), w],
			confidence: 'high'
		},
		{
			id: 'daw-diwah',
			lemma: 'دِعْوَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'pengakuan hubungan keturunan; klaim sebagai anak seseorang',
			link: 'Ibnu Fāris membedakan دَعْوَة (undangan makan) dari الدِّعْوَة فِي النَّسَب dengan kasrah dal, yaitu pengakuan nasab. Lane menjelaskannya sebagai mengaku anak dari orang yang bukan ayahnya, atau diaku anak oleh orang yang bukan ayahnya. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(749), maqayisRef(2, 279, 'دعو')],
			confidence: 'medium'
		},
		{
			id: 'daw-dawa',
			lemma: 'دَعْوَى',
			kind: 'masdar',
			pattern: 'فَعْلَى',
			glossId: 'tuntutan; klaim; gugatan',
			link: 'Lane mencatat arti umumnya “pernyataan bahwa sesuatu adalah milik atau hak seseorang”, juga “tuntutan” dan “gugatan”, baik benar maupun salah. Untuk arti klaim, Lane menyebutnya kata benda dari اِدَّعَى; data Wiktionary mendaftarkannya sebagai maṣdar bentuk VIII. Lane juga mencatat bahwa untuk arti doa, دَعْوَى sepadan dengan دُعَاء dan dapat menjadi maṣdar دَعَا. Wiktionary mencatat arti “tuduhan; perkara hukum”.',
			kindEvidence: verb('ادعى-VIII-1', true),
			sources: [L(750), L(752), verb('ادعى-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'daw-iddiaa',
			lemma: 'اِدِّعَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pengakuan; klaim; tuduhan',
			link: 'Maṣdar dari اِدَّعَى. Dalam peperangan, Lane mencatat الاِدِّعَاء sebagai menyebutkan hubungan keturunan, yaitu “aku anak si fulan”.',
			sources: [L(745), verb('ادعى-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'daw-istidaa',
			lemma: 'اِسْتِدْعَاء',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'pemanggilan; permintaan agar datang',
			link: 'Maṣdar dari اِسْتَدْعَى. Wiktionary mencatat arti “pemanggilan”.',
			sources: [L(746), verb('استدعى-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'daw-daa-active',
			lemma: 'دَاعٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memanggil; yang mengundang; penyeru',
			link: 'Pelaku دَعَا. Lane mencatatnya sebagai “yang memanggil, yang menyeru; yang mengundang”, dan secara khusus orang yang mengajak kepada suatu agama. Jamaknya دُعَاة dan دَاعُونَ.',
			awaitsUstadz: true,
			sources: [L(758), verb('دعا-1')],
			confidence: 'high'
		},
		{
			id: 'daw-daiyah',
			lemma: 'دَاعِيَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId:
				'sisa susu di ambing yang dibiarkan agar “memanggil” susu berikutnya; sebab atau dorongan; pendakwah',
			link: 'Ibnu Fāris menyebut دَاعِيَة اللَّبَن sebagai susu yang ditinggalkan di ambing agar “memanggil” susu yang menyusul, dan menyebut ini sebagai perumpamaan. Lane mencatat arti kiasan “sebab, alasan, dorongan”. Wiktionary mencatat arti “pendakwah”. Sumber yang dikutip tidak menetapkan jenis katanya untuk arti-arti itu.',
			awaitsUstadz: true,
			sources: [L(759), maqayisRef(2, 280, 'دعو'), w],
			confidence: 'medium'
		},
		{
			id: 'daw-madah',
			lemma: 'مَدْعَاة',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعَلَة',
			glossId: 'sebab; alasan (yang mengundang atau mendorong)',
			link: 'Wiktionary mencatat arti “sebab, alasan”. Lane menyebutnya sebagai kata yang berarti undangan makan (seperti دَعْوَة), dan pada arti kiasan sebagai “sebab yang menarik atau mendorong”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(762), L(759), w],
			confidence: 'medium'
		},
		{
			id: 'daw-madu',
			lemma: 'مَدْعُوّ',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipanggil; yang diundang',
			link: 'Yang dikenai perbuatan دَعَا. Lane mencatatnya sebagai partisip pasif dari kata kerja ini.',
			sources: [L(763), verb('دعا-1')],
			confidence: 'high'
		},
		{
			id: 'daw-muddai',
			lemma: 'مُدَّعٍ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang mengaku atau mengklaim; penggugat',
			link: 'Pelaku اِدَّعَى. Lane mencatatnya sebagai “yang mengklaim harta; pengklaim”, dan dalam perkara hukum sebagai penggugat.',
			sources: [L(766), verb('ادعى-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'daw-muddaa',
			lemma: 'مُدَّعًى',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'yang diklaim (harta, hak); مُدَّعًى عَلَيْهِ: tergugat',
			link: 'Yang dikenai perbuatan اِدَّعَى: Lane mencatat مُدَّعًى sebagai harta yang diklaim, dan مُدَّعًى عَلَيْهِ sebagai pihak yang dituntut atas suatu harta, yaitu tergugat dalam perkara hukum. Pasangan مُدَّعٍ (penggugat).',
			kindEvidence: verb('ادعى-VIII-1', true),
			sources: [L(765), verb('ادعى-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'daw-udiyyah',
			lemma: 'أُدْعِيَّة',
			kind: 'belum-ditentukan',
			glossId: 'teka-teki',
			link: 'Lane mencatat أُدْعِيَّة (dari Ṣiḥāḥ) sebagai teka-teki. Ibnu Fāris menyebut لبني فلان أدعية يتداعون بها, teka-teki yang dipakai orang untuk saling bertanya seperti الأغلوطة, seolah penanya “memanggil” yang ditanya untuk mengeluarkan apa yang disamarkan darinya. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(761), maqayisRef(2, 280, 'دعو')],
			confidence: 'medium'
		}
	]
};
