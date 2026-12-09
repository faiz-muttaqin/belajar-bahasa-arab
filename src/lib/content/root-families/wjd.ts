import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wjd', 'وجد');
const L = (entry: number) => lane('uw0', entry);
const M = maqayisRef(6, 86, 'وجد');

/**
 * و ج د: mendapati dan menemukan. Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak
 * dibaca dari lema. Data kata kerja Wiktionary untuk أَجَادَ، أَجْدَى، اِسْتَجَدَّ، اِسْتَجْدَى
 * memuat akar lain (ج و د، ج د و، ج د د) dan tidak dipakai di sini.
 */
export const wjd: RootFamily = {
	root: 'وجد',
	slug: 'wjd',
	core: {
		short:
			'Mendapati atau menemukan sesuatu (Ibnu Fāris); akar ini juga memuat arti berkecukupan, rasa (cinta, duka, marah), dan ada.',
		id: 'Ibnu Fāris menyebut akar و ج د satu asal (أصل واحد) yaitu sesuatu yang ia dapati (الشيء يلفيه), dengan contoh وَجَدْتُ الضَّالَّةَ وِجْدَانًا, aku menemukan hewan yang tersesat. Wiktionary menggolongkannya “terkait kemunculan dan cinta”. Lane memuat arti menemukan, mendapati, dan mengalami sesuatu (termasuk dengan indra dan dengan akal), lalu menjadi kaya atau berkecukupan, marah kepada seseorang, mencintai atau berduka, serta وُجِدَ, menjadi ada. Sumber-sumber itu tidak selalu menjelaskan bagaimana setiap arti itu bercabang dari menemukan, sehingga bagian ini hanya mencatat arti yang tertulis di tiap sumber. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الشَّيْءُ يُلْفِيهِ',
		quotes: [
			maqayis(6, 86, 'وجد', 'الواو والجيم والدال، يدل على أصل واحد، وهو الشي يلفيه.'),
			maqayis(6, 86, 'وجد', 'ووجدت الضالة وجدانا.'),
			laneQuote(
				'uw0',
				188,
				'He found it; lighted on it; attained it; obtained it by searching or seeking'
			),
			wiktQuote('wjd', 'وجد', 'related to appearance and love')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wjd-wajada',
			lemma: 'وَجَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menemukan; mendapati; mengalami',
			link: 'Contoh yang diberikan Ibnu Fāris untuk asalnya: وَجَدْتُ الضَّالَّةَ, aku menemukan hewan yang tersesat. Lane mencatat وَجَدَهُ sebagai menemukannya, mendapatinya, memperolehnya dengan mencari, dan mengalaminya; contohnya menemukan sesuatu dengan indra seperti rasa, bau, dan suara, serta mengetahui sesuatu (وَجَدْتُ زَيْدًا ذَا الحِفَاظِ). Data kata kerja Wiktionary mencatat arti menemukan, mendapati, dan bertemu dengan.',
			sources: [L(188), verb('وجد-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'wjd-wajada-hubb',
			lemma: 'وَجَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mencintai (وَجَدَ بِهِ); berduka',
			link: 'Lane mencatat وَجَدَ بِهِ sebagai mencintainya, dan وَجَدَ بِهَا sebagai mencintainya dengan sangat; Lane juga mencatat وَجَدَ sebagai berduka atau bersedih. Data kata kerja Wiktionary mencatat arti mengalami, merasakan, menderita, dan mencintai (dengan بِ) untuk entri kata kerja yang terpisah dari “menemukan”, dan Lane tidak menjelaskan percabangannya dari arti menemukan.',
			sources: [L(188), verb('وجد-3')],
			confidence: 'medium'
		},
		{
			id: 'wjd-wajada-ghadab',
			lemma: 'وَجَدَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'marah kepada (وَجَدَ عَلَيْهِ)',
			link: 'Lane mencatat وَجَدَ عَلَيْهِ sebagai marah kepadanya, dengan maṣdar مَوْجِدَة, atau dalam catatan lain dari TA, marah dengan kemarahan seorang kawan. Data kata kerja Wiktionary mencatat entri tersendiri dengan arti marah dan menyimpan dendam, maṣdarnya مَوْجِدَة.',
			sources: [L(188), verb('وجد-4')],
			confidence: 'medium'
		},
		{
			id: 'wjd-wujida',
			lemma: 'وُجِدَ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'ada; terdapat; menjadi ada',
			link: 'Lane mencatat وُجِدَ, dengan maṣdar وُجُود (menurut A dan Msb), sebagai “ada” atau “menjadi ada” (A, Msb) dari keadaan tidak ada (S, L, K). Wiktionary mencatatnya sebagai entri tersendiri bagi bentuk dasar dengan arti “ada”. Sumber-sumber itu tidak menjelaskan percabangannya dari arti menemukan.',
			kindEvidence: verb('وجد-2'),
			sources: [L(188), verb('وجد-2'), w],
			confidence: 'high'
		},
		{
			id: 'wjd-wujud',
			lemma: 'وُجُود',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'penemuan; keberadaan; wujud',
			link: 'Lane menyebut وُجُود sebagai maṣdar وَجَدَهُ dan juga maṣdar وُجِدَ. Lane mengutip al-Iṣbahānī (dalam Baṣā’ir) bahwa وُجُود ada beberapa jenis: menemukan lewat salah satu dari lima indra, lewat daya selera, dan lewat akal. Wiktionary menulis arti “keberadaan”.',
			kindEvidence: L(188),
			sources: [L(188), verb('وجد-2'), w],
			confidence: 'high'
		},
		{
			id: 'wjd-wijdan',
			lemma: 'وِجْدَان',
			kind: 'masdar',
			pattern: 'فِعْلَان',
			verbForm: 1,
			glossId: 'penemuan; hal mendapati',
			link: 'Ibnu Fāris menulis ووجدت الضالة وجدانا, dan Lane menyebut وِجْدَان, menurut IKtt, sebagai maṣdar bila وَجَدَ berarti menemukan sesuatu yang sudah hilang. Data kata kerja Wiktionary mencatatnya sebagai salah satu maṣdar وَجَدَ.',
			kindEvidence: L(188),
			sources: [L(188), M, verb('وجد-1')],
			confidence: 'high'
		},
		{
			id: 'wjd-wajd',
			lemma: 'وَجْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'cinta yang dalam; duka',
			link: 'Lane menyebut وَجْد sebagai maṣdar وَجَدَ بِهِ, mencintainya, dan maṣdar وَجَدَ yang berarti berduka; contohnya لَهُ بِهَا وَجْدٌ, ia punya cinta yang dalam kepadanya. Data kata kerja Wiktionary mencatat وَجْد sebagai maṣdar entri kata kerja yang berarti mengalami dan mencintai.',
			kindEvidence: L(188),
			sources: [L(188), verb('وجد-3')],
			confidence: 'high'
		},
		{
			id: 'wjd-mawjidah',
			lemma: 'مَوْجِدَة',
			kind: 'masdar',
			pattern: 'مَفْعِلَة',
			verbForm: 1,
			glossId: 'kemarahan; rasa sakit hati',
			link: 'Lane menyebut مَوْجِدَة sebagai maṣdar وَجَدَ عَلَيْهِ, marah kepadanya; sebagian orang melafalkannya مَوْجَدَة. Data kata kerja Wiktionary mencatatnya sebagai maṣdar entri kata kerja yang berarti marah.',
			kindEvidence: L(188),
			sources: [L(188), verb('وجد-4')],
			confidence: 'medium'
		},
		{
			id: 'wjd-wujd',
			lemma: 'وُجْد',
			kind: 'masdar',
			pattern: 'فُعْل',
			verbForm: 1,
			glossId: 'kekayaan; kecukupan; kemampuan',
			link: 'Lane menyebut وُجْد, dengan ragam وِجْد dan وَجْد, sebagai kekayaan atau kecukupan, keadaan tidak berhajat, juga kemampuan; ia mencatat وُجْد sebagai bentuk yang paling fasih (menurut IKh dan MF). Maṣdar ini dicatat bagi وَجَدَ yang berarti menjadi kaya.',
			kindEvidence: L(188),
			sources: [L(193), L(188)],
			confidence: 'medium'
		},
		{
			id: 'wjd-wajid',
			lemma: 'وَاجِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang menemukan; yang berkecukupan atau mampu',
			link: 'Pelaku وَجَدَ. Lane mencatat وَاجِد sebagai yang menemukan, lalu yang kaya dan berkecukupan, termasuk orang yang mampu membayar utangnya (menurut Abū ‘Ubayd), dan juga هُوَ وَاجِدٌ عَلَى صَاحِبِهِ, ia marah kepada kawannya.',
			awaitsUstadz: true,
			sources: [L(194), verb('وجد-1')],
			confidence: 'high',
			note: 'Lane juga mencatat الوَاجِد sebagai sifat bagi Allah, “yang tidak berhajat” (menurut IAth); penjelasan keagamaannya menunggu ustadz.'
		},
		{
			id: 'wjd-mawjud',
			lemma: 'مَوْجُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang ada; yang terdapat',
			link: 'Lane mencatat مَوْجُود sebagai partisip وُجِدَ: ada, atau terjadi; MF memandangnya sebagai partisip pasif tak beraturan dari أَوْجَدَهُ, yang diadakan. Lane juga mencatat arti sesuatu yang berada dalam kuasa seseorang (menurut Msb). Wiktionary menulis arti “ada”.',
			sources: [L(195), verb('وجد-2'), w],
			confidence: 'high'
		},
		{
			id: 'wjd-awjada',
			lemma: 'أَوْجَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadikan ada; mengadakan; membuat (seseorang) menemukan atau berkecukupan',
			link: 'Lane mencatat أَوْجَدَهُ إِيَّاهُ sebagai membuatnya menemukan sesuatu yang dicari, أَوْجَدَهُ sebagai menjadikannya kaya atau berkecukupan, dan sebagai mengadakannya dari ketiadaan. Contoh dalam Lane memakai Allah sebagai pelaku. Wiktionary menulis arti “menghasilkan”, dan data kata kerja Wiktionary menambahkan arti memunculkan dan menyebabkan.',
			sources: [L(189), verb('أوجد-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjd-ijad',
			lemma: 'إِيجَاد',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengadaan; penciptaan; hal menjadikan ada',
			link: 'Maṣdar أَوْجَدَ: Lane menulis أَوْجَدَهُ dengan maṣdar إِيجَاد (menurut TA), dan data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk IV.',
			sources: [L(189), verb('أوجد-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'wjd-tawajjada',
			lemma: 'تَوَجَّدَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'sangat mencintai; berduka; mengeluhkan sesuatu',
			link: 'Lane mencatat تَوَجَّدَ sebagai mencintainya, dan تَوَجَّدْتُ لَهُ sebagai aku berduka karenanya (menurut S dan L); Lane juga mencatat تَوَجَّدَهُ sebagai mengeluhkannya, misalnya tidak bisa tidur malam. Wiktionary menulis arti “sangat mencintai, berduka”.',
			sources: [L(190), L(188), verb('توجد-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'wjd-tawajada',
			lemma: 'تَوَاجَدَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'berpura-pura menunjukkan cinta atau gairah; hadir, berada di tempat',
			link: 'Lane mencatat تَوَاجَدَ sebagai berpura-pura menampakkan cinta (menurut A). Wiktionary menulis arti “berpura-pura bergairah”. Data kata kerja Wiktionary menambahkan arti “hadir, ada di tempat”.',
			sources: [L(191), verb('تواجد-VI-1', true), w],
			confidence: 'medium',
			note: 'Arti “hadir” hanya ada di data kata kerja Wiktionary, tidak di Lane atau Maqāyīs; menurut penyusun ini pemakaian masa kini.'
		}
	]
};
