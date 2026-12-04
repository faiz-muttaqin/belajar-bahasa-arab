import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sbb', 'سبب');
/** Ibnu Fāris judul entri dua huruf (سب) untuk akar سبب; halaman 63 memuat bagian “memotong, mencela”. */
const M = maqayisRef(3, 63, 'سبب', 'سب');
/** Halaman 64 memuat bagian tali. */
const M64 = maqayisRef(3, 64, 'سبب', 'سب');

/**
 * س ب ب: Ibnu Fāris memisahkan asal “memotong, lalu mencela” dari tali; Wiktionary menyebut
 * “menyebabkan atau menyalahkan”. Tidak ada artikel Lane untuk akar ini. Lema bertasydid yang
 * menutup dua radikal kembar (سَبّ) tidak punya wazan yang terbaca otomatis: pola dilewati dan
 * jenis ditetapkan lewat kindEvidence.
 */
export const sbb: RootFamily = {
	root: 'سبب',
	slug: 'sbb',
	core: {
		short:
			'Akar dengan beberapa jalur makna: memotong lalu mencela, tali, dan menyebabkan (menurut Wiktionary).',
		id: 'Ibnu Fāris (entri berjudul dua huruf, س ب) mengutip pendapat sebagian ahli bahasa, yang ia duga Ibnu Durayd, bahwa asal bab ini القطع (memotong) lalu darinya diturunkan الشتم (mencela); ia membenarkannya dan menyebut sebagian besar bab dibangun di atasnya. Kata الحبل (tali) dan السبب ia bahas terpisah: bisa jadi menyimpang dari asal tadi, atau asal lain yang menunjukkan panjang dan memanjang. Wiktionary menggolongkan akar ini sebagai “terkait menyebabkan atau menyalahkan” tanpa menjelaskan kaitan keduanya. Karena itu cabang di bawah diberi nomor jalur: jalur 1 dari Ibnu Fāris (memotong, mencela), jalur 2 dari Ibnu Fāris (tali), jalur 3 hanya dari Wiktionary (menyebabkan). Kata سَبَب dibahas Ibnu Fāris di bagian tali; arti “sebab” tidak ia uraikan, dan kaitannya dengan tali tidak dinyatakan sumber mana pun di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْقَطْع',
		senses: [
			'memotong, lalu mencela',
			'tali, sesuatu yang memanjang',
			'menyebabkan (menurut Wiktionary, tanpa penjelasan asal)'
		],
		quotes: [
			maqayis(3, 63, 'سبب', 'أن أصل هذا الباب القطع', 'سب'),
			maqayis(3, 63, 'سبب', 'والسب: الشتم، ولا قطيعة أقطع من الشتم', 'سب'),
			wiktQuote('sbb', 'سبب', 'related to causing or blaming')
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sbb-sabba',
			lemma: 'سَبَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'mencela; memaki',
			link: 'Kata kerja dasar jalur pertama. Ibnu Fāris menyebut السب: الشتم dan memakai kata kerjanya dalam لا تسبوا الإبل; ia juga mencatat فالسب العقر؛ يقال سببت الناقة إذا عقرتها, melukai unta, yang ia sebut asalnya. Data kata kerja Wiktionary: mencela, memaki.',
			kindEvidence: verb('سب-1'),
			senseIndex: 0,
			sources: [verb('سب-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'sbb-sabb',
			lemma: 'سَبّ',
			kind: 'masdar',
			glossId: 'celaan; perbuatan mencela',
			link: 'Dari jalur pertama. Ibnu Fāris menyebut والسب: الشتم (celaan) dan menambahkan ولا قطيعة أقطع من الشتم: tidak ada pemutusan yang lebih memutus daripada celaan. Wiktionary dan data kata kerja Wiktionary mencatat سَبّ sebagai maṣdar سَبَّ.',
			kindEvidence: verb('سب-1'),
			senseIndex: 0,
			sources: [M, verb('سب-1'), wikt('sbb', 'سبب', 'bagian ar-verb forms, I-vn-head')],
			confidence: 'high'
		},
		{
			id: 'sbb-saabba',
			lemma: 'سَابَّ',
			kind: 'fiil',
			verbForm: 3,
			glossId: 'saling mencela dengan seseorang',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap atau bersama pihak lain. Data kata kerja Wiktionary: bertukar celaan dengan seseorang. Ibnu Fāris memakai kata kerjanya dalam ويقال للذي يساب سب: orang yang saling mencela dengan seseorang disebut سِبّ.',
			kindEvidence: verb('ساب-III-1', true),
			senseIndex: 0,
			sources: [M, verb('ساب-III-1', true), wikt('sbb', 'سبب', 'bagian ar-verb forms, III')],
			confidence: 'medium'
		},
		{
			id: 'sbb-tasaabba',
			lemma: 'تَسَابَّ',
			kind: 'fiil',
			verbForm: 6,
			glossId: 'saling mencela',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan timbal balik. Ibnu Fāris menyebut يتسابون, “mereka saling mencela”. Wiktionary mendaftarkan bentuk VI tanpa glos.',
			kindEvidence: wikt('sbb', 'سبب', 'bagian ar-verb forms, VI'),
			senseIndex: 0,
			sources: [M, wikt('sbb', 'سبب', 'bagian ar-verb forms, VI')],
			confidence: 'medium'
		},
		{
			id: 'sbb-sabbaba',
			lemma: 'سَبَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyebabkan; menimbulkan',
			link: 'Data kata kerja Wiktionary memberi arti “menyebabkan, menimbulkan”, sejalan dengan baris akar Wiktionary “terkait menyebabkan”. Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi. Ibnu Fāris tidak membahas arti ini.',
			senseIndex: 2,
			sources: [verb('سبب-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-tasbib',
			lemma: 'تَسْبِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbuatan menyebabkan atau menimbulkan sesuatu',
			link: 'Maṣdar dari سَبَّبَ menurut data kata kerja Wiktionary.',
			senseIndex: 2,
			sources: [verb('سبب-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-musabbib',
			lemma: 'مُسَبِّب',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'penyebab; yang menyebabkan',
			link: 'Pelaku سَبَّبَ: yang menimbulkan sesuatu.',
			senseIndex: 2,
			sources: [verb('سبب-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-musabbab',
			lemma: 'مُسَبَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang disebabkan; yang ditimbulkan',
			link: 'Yang dikenai perbuatan سَبَّبَ. Data kata kerja Wiktionary mendaftarkannya sebagai participle pasif bentuk II.',
			kindEvidence: verb('سبب-II-1', true),
			senseIndex: 2,
			sources: [verb('سبب-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-tasabbaba',
			lemma: 'تَسَبَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi penyebab; timbul karena sesuatu; mengemukakan alasan',
			link: 'Data kata kerja Wiktionary memberi tiga arti: disebabkan oleh sesuatu; menjadi penyebab atau patut disalahkan atas sesuatu; mengemukakan alasan.',
			senseIndex: 2,
			sources: [verb('تسبب-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-tasabbub',
			lemma: 'تَسَبُّب',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perihal menjadi penyebab; terjadi karena suatu sebab',
			link: 'Maṣdar dari تَسَبَّبَ menurut data kata kerja Wiktionary.',
			senseIndex: 2,
			sources: [verb('تسبب-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-mutasabbib',
			lemma: 'مُتَسَبِّب',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang menjadi penyebab',
			link: 'Pelaku تَسَبَّبَ menurut data kata kerja Wiktionary.',
			senseIndex: 2,
			sources: [verb('تسبب-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sbb-sabab',
			lemma: 'سَبَب',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'tali (menurut Ibnu Fāris)',
			link: 'Ibnu Fāris menyebut السبب di bagian tali (الحبل): bisa jadi menyimpang dari asal “memotong”, atau asal lain yang menunjukkan panjang dan memanjang. Wiktionary mendaftarkan سَبَب di bawah akar yang berarti “terkait menyebabkan” tanpa glos, dan Ibnu Fāris tidak menyebut arti “sebab”.',
			kindEvidence: M64,
			senseIndex: 1,
			sources: [M64, w],
			confidence: 'medium',
			note: 'Arti “sebab” yang lazim belum bersumber di sini; Wiktionary mendaftarkan kata ini tanpa glos. Rangkaian بِسَبَبِ muncul di pelajaran; arti rangkaian itu tidak tercatat di sumber akar ini.'
		},
		{
			id: 'sbb-sabbab',
			lemma: 'سَبَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: '(tafsiran dari pola, tanpa glos di sumber) orang yang sering mencela',
			link: 'Wiktionary hanya mendaftarkan سَبَّاب di bawah akar ini tanpa glos. Artinya ditafsirkan dari pola فَعَّال (pelaku yang sering) dan makna mencela; tidak ada sumber yang menuliskan arti ini.',
			senseIndex: 0,
			sources: [w],
			confidence: 'low'
		},
		{
			id: 'sbb-musabbah',
			lemma: 'مُسَابَّة',
			kind: 'masdar',
			verbForm: 3,
			glossId: 'perbuatan saling mencela',
			link: 'Maṣdar dari سَابَّ menurut data kata kerja Wiktionary, di samping سِبَاب. Dua ب melebur menjadi satu bertasydid.',
			kindEvidence: verb('ساب-III-1', true),
			senseIndex: 0,
			sources: [verb('ساب-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'sbb-sibab',
			lemma: 'سِبَاب',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'perbuatan saling mencela; caci maki',
			link: 'Maṣdar dari سَابَّ menurut data kata kerja Wiktionary, di samping مُسَابَّة. Lane dan Maqāyīs tidak tersedia untuk kata ini.',
			kindEvidence: verb('ساب-III-1', true),
			senseIndex: 0,
			sources: [verb('ساب-III-1', true)],
			confidence: 'medium'
		}
	]
};
