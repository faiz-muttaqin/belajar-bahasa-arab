import type { ResearchAudit, ResearchField } from '#lib/domain/research/evidence.js';

/**
 * LM-02 claim audit of every MSA vocabulary entry, checked on {CHECKED_ON}.
 *
 * Two independent upstreams per displayed field: English Wiktionary (CC BY-SA 4.0 / GFDL; kaikki.org
 * is the same upstream) and Wikidata Lexemes (CC0). Where Wikidata has no sense, `meaning` takes a
 * second witness from Lane's Lexicon (pinned Alpheios commit, CC BY-SA 3.0 US, rows `l`) or the Arabic
 * Academy of Cairo dictionary (rows `a`), checked 2026-12-08 by the same collect, verify and refute
 * passes; see docs/research/2026-12-04-msa-claim-audit.md. A research agent recorded each claim from the
 * fetched entry and a second, independent model pass (Claude Fable) re-fetched the source and
 * confirmed it; unconfirmed claims were dropped. Both passes are model checks, not a teacher review.
 * Only original Indonesian assertions are stored; no dictionary prose is copied. `not_found` results
 * and the reviewers' notes are kept in data/research/msa-claim-audit-2026-12-04.json.
 *
 * `verified` marks entries whose every displayed field has two supporting upstreams, no confirmed
 * conflict and no gloss problem, and which then survived a separate Fable pass that tried to refute
 * the promotion (every part of the Indonesian gloss needs both sources). Entries whose gloss or
 * harakat changed after the audit stay partial.
 * See docs/research/2026-12-04-msa-claim-audit.md.
 */
const CHECKED_ON = '2026-12-04';

type Row = readonly [
	field: ResearchField,
	source: 'w' | 'd' | 'l' | 'a',
	outcome: 'supports' | 'conflicts',
	section: string,
	assertion: string,
	/** Overrides CHECKED_ON for a row added in a later round. */
	checkedOn?: string
];
/**
 * `l` is the full URL of one Lane entry in the pinned Alpheios corpus; `a` is the bare headword used
 * in the Arabic Academy of Cairo dictionary search URL. Both are second witnesses for `meaning` only.
 */
type Entry = {
	w: string;
	d?: string;
	l?: string;
	a?: string;
	verified?: true;
	rows: readonly Row[];
};

const entries: Readonly<Record<string, Entry>> = {
	'msa-shakhs': {
		w: 'شخص',
		d: 'L1372819',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Lema شَخْص tercatat dengan harakat yang sama.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema شَخْص tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 3 > Noun, sense person, individual',
				"Makna 'orang' dan 'individu' tercatat."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss person',
				"Makna 'orang' tercatat sebagai glos person."
			],
			['wordClass', 'w', 'supports', 'Etymology 3 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Makna 'orang' tidak berlabel klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-rajul': {
		w: 'رجل',
		d: 'L1370522',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Lema رَجُل tercatat dengan harakat yang sama.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema رَجُل tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 3 > Noun, sense man',
				"Makna 'laki-laki dewasa' tercatat."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss man',
				"Makna 'laki-laki' tercatat sebagai glos man."
			],
			['wordClass', 'w', 'supports', 'Etymology 3 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Makna 'laki-laki' tidak berlabel klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Etymology 3 > Noun, plural', 'Jamak رِجَال tercatat untuk رَجُل.'],
			['plural', 'd', 'supports', 'form رِجَال (plural)', 'Bentuk jamak رِجَال tercatat.']
		]
	},
	'msa-imraah': {
		w: 'امرأة',
		d: 'L1496124',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِمْرَأَة tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema اِمْرَأَة tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense woman',
				"Makna 'perempuan dewasa' tercatat sebagai woman."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss adult human female',
				"Makna 'perempuan dewasa' tercatat sebagai adult human female."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			['register', 'w', 'supports', 'Noun', "Makna 'perempuan' tidak berlabel klasik atau dialek."],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plurals', 'Jamak نِسَاء tercatat sebagai jamak supletif.'],
			['plural', 'd', 'supports', 'form نِسَاءٌ (plural)', 'Bentuk jamak نِسَاءٌ tercatat.']
		]
	},
	'msa-walad': {
		w: 'ولد',
		d: 'L2469',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.3 > Noun',
				'Lema وَلَد tercatat dengan harakat yang sama.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema وَلَد tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.3 > Noun, senses boy / son',
				"Makna 'anak laki-laki' hanya tercatat sebagai makna kolokial."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.3 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'w',
				'conflicts',
				'Etymology 1.3 > Noun, senses boy / son',
				"Makna 'anak laki-laki' berlabel kolokial, bukan baku."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-bint': {
		w: 'بنت',
		d: 'L1372829',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema بِنْت tercatat dengan harakat yang sama.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema بِنْت tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun, sense daughter',
				"Makna 'anak perempuan' tercatat sebagai daughter."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss daughter',
				"Makna 'anak perempuan' tercatat sebagai daughter dan girl."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'anak perempuan' (putri) tidak berlabel klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tifl': {
		w: 'طفل',
		d: 'L1372639',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema طِفْل tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema طِفْل tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense child',
				"Makna 'anak kecil' tercatat sebagai child (a minor)."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss child',
				"Makna 'anak kecil' tercatat sebagai glos child."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'anak kecil' tidak berlabel klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak أَطْفَال tercatat.'],
			['plural', 'd', 'supports', 'form أَطْفَال (plural)', 'Bentuk jamak أَطْفَال tercatat.']
		]
	},
	'msa-ab': {
		w: 'أب',
		d: 'L238394',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema أَب tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma أَب', 'Lema أَب tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Makna 'ayah' tercatat di Wiktionary."],
			['meaning', 'd', 'supports', 'sense S1 gloss father', "Makna 'ayah' tercatat di Wikidata."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			]
		]
	},
	'msa-umm': {
		w: 'أم',
		d: 'L226769',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema أُمّ tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma أُمّ', 'Lema أُمّ tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Makna 'ibu' tercatat di Wiktionary."],
			['meaning', 'd', 'supports', 'sense S1 gloss mother', "Makna 'ibu' tercatat di Wikidata."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			]
		]
	},
	'msa-akh': {
		w: 'أخ',
		d: 'L1463376',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema أَخ tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma أَخ', 'Lema أَخ tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'saudara laki-laki' tercatat di Wiktionary."],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss brother',
				"Makna 'saudara laki-laki' tercatat di Wikidata."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			]
		]
	},
	'msa-ukht': {
		w: 'أخت',
		d: 'L1372801',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema أُخْت tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma أُخْت', 'Lema أُخْت tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'saudara perempuan' tercatat di Wiktionary."],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss sister',
				"Makna 'saudara perempuan' tercatat di Wikidata."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			]
		]
	},
	'msa-sadiq': {
		w: 'صديق',
		d: 'L1407477',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema صَدِيق tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma صَدِيق', 'Lema صَدِيق tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Makna 'teman' tercatat di Wiktionary."],
			['meaning', 'd', 'supports', 'sense S1 gloss friend', "Makna 'teman' tercatat di Wikidata."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1 > Noun, plural',
				'Jamak أَصْدِقَاء tercatat di Wiktionary.'
			],
			['plural', 'd', 'supports', 'form أَصْدِقَاء (plural)', 'Jamak أَصْدِقَاء tercatat di Wikidata.']
		]
	},
	'msa-jar': {
		w: 'جار',
		d: 'L1498713',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uj0.xml#L31194',
		a: 'جار',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 3 > Noun', 'Lema جَار tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma جَار', 'Lema جَار tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Makna 'tetangga' tercatat di Wiktionary."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kelas kata nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Lema ini bahasa Arab baku tanpa label klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry جَارٌ (root جور), first sense [n6672]',
				"Makna 'tetangga' tercatat sebagai arti pertama entri جَارٌ di Lane.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الجارُ (root جور), first sense',
				"Al-Mu'jam al-Wasit mendefinisikan الجارُ sebagai orang yang berdekatan di tempat tinggal, yaitu tetangga.",
				'2026-12-08'
			]
		]
	},
	'msa-usrah': {
		w: 'أسرة',
		d: 'L1491270',
		a: 'اسرة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema أُسْرَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat makna 'keluarga'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma أُسْرَة', 'Leksem Wikidata L1491270 berlema أُسْرَة.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الأُسْرة, second sense',
				"Al-Mu'jam al-Wasit mencatat الأُسْرة sebagai keluarga seseorang beserta kerabat sukunya, dan juga kelompok yang terikat urusan bersama.",
				'2026-12-08'
			]
		]
	},
	'msa-ustadh': {
		w: 'أستاذ',
		d: 'L1334259',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema أُسْتَاذ tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				'Wiktionary mencatat makna guru dan gelar sapaan hormat.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma أُسْتَاذ', 'Leksem Wikidata L1334259 berlema أُسْتَاذ.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss (ar) مُعلِّم، من يُمارِس تعليم علم أو فنّ',
				'Wikidata mencatat makna pengajar, tetapi tidak sapaan hormat.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-sayyid': {
		w: 'سيد',
		d: 'L1372746',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَيِّد tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna tuan dan sapaan 'sir/mister'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Sense yang cocok ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma سَيِّد', 'Leksem Wikidata L1372746 berlema سَيِّد.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss Sir; sense S2 gloss lord',
				"Wikidata mencatat makna 'sir' dan 'lord'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-sayyidah': {
		w: 'سيدة',
		d: 'L1500923',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَيِّدَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				'Wiktionary mencatat makna nyonya dan sapaan hormat untuk perempuan.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma سَيِّدَة', 'Leksem Wikidata L1500923 berlema سَيِّدَة.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-talib': {
		w: 'طالب',
		d: 'L1374049',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema طَالِب tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat makna 'student'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Sense 'student' ada di bagian Arabic tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma طَالِب', 'Leksem Wikidata L1374049 berlema طَالِب.'],
			['meaning', 'd', 'supports', 'sense S1 gloss student', "Wikidata mencatat makna 'student'."],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tabib': {
		w: 'طبيب',
		d: 'L1547660',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema طَبِيب tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat makna dokter.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak أَطِبَّاء tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma طَبِيب', 'Leksem Wikidata L1547660 berlema طَبِيب.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss physician',
				"Wikidata mencatat makna 'physician'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatatnya sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-muhandis': {
		w: 'مهندس',
		d: 'L1502218',
		a: 'مهندس',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُهَنْدِس tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema مُهَنْدِس.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'engineer' yang sesuai dengan 'insinyur'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Lema berada di bagian Arab standar dan arti 'engineer' tanpa label klasik/dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المُهَنْدِسُ, senses 1 and 2',
				"Al-Mu'jam al-Wasit mendefinisikan المُهَنْدِسُ sebagai orang yang menguasai atau menjalankan bidang keteknikan (هندسة), yaitu insinyur.",
				'2026-12-08'
			]
		]
	},
	'msa-muwazzaf': {
		w: 'موظف',
		d: 'L1502307',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُوَظَّف tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema مُوَظَّف.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'employee' yang sesuai dengan 'pegawai'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab standar tanpa label klasik/dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tilmidh': {
		w: 'تلميذ',
		d: 'L1688741',
		a: 'تلميذ',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تِلْمِيذ tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema تِلْمِيذ.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'pupil, student' yang sesuai dengan 'murid sekolah'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Lema berada di bagian Arab standar dan arti 'pupil' tanpa label klasik/dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل التِّلميذُ, senses 1 and 2',
				"Al-Mu'jam al-Wasit mencatat التِّلميذُ sebagai penuntut ilmu dan sebagai pelajar pada jenjang pendidikan awal.",
				'2026-12-08'
			]
		]
	},
	'msa-bayt': {
		w: 'بيت',
		d: 'L1370539',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema بَيْت tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema بَيْت.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'house' yang sesuai dengan 'rumah'."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss house',
				"Wikidata mencatat sense 'house' yang sesuai dengan 'rumah'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'house' berada di bagian Arab standar tanpa label klasik/dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', "Jamak بُيُوت tercatat untuk arti 'house'."],
			[
				'plural',
				'd',
				'supports',
				'form بُيُوتٌ (plural)',
				"Bentuk jamak بُيُوتٌ tercatat pada leksem 'house'."
			]
		]
	},
	'msa-manzil': {
		w: 'منزل',
		d: 'L1478412',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/un1.xml#L1887',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَنْزِل tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema مَنْزِل.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'house, dwelling' yang sesuai dengan 'rumah, tempat tinggal'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'house, dwelling' tanpa label; hanya arti lain yang berlabel usang."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry مَنْزِلٌ (root نزل), first sense [n43932]',
				'Lane mencatat مَنْزِلٌ sebagai tempat tinggal, kediaman, dan rumah sejenis دَارٌ.',
				'2026-12-08'
			]
		]
	},
	'msa-madinah': {
		w: 'مدينة',
		d: 'L1372440',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَدِينَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma مَدِينَة', 'Lema مَدِينَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun, sense town, city', 'Wiktionary mencatat arti kota.'],
			['meaning', 'd', 'supports', 'sense S1 gloss city', 'Wikidata mencatat arti kota.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat sebagai bahasa Arab standar tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مُدُن tercatat di Wiktionary.'],
			['plural', 'd', 'supports', 'form مُدُن (plural)', 'Jamak مُدُن tercatat di Wikidata.']
		]
	},
	'msa-qaryah': {
		w: 'قرية',
		d: 'L1479147',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq1.xml#L2022',
		a: 'قرية',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema قَرْيَة tercatat dengan harakat yang sama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab mencatat lema قَرْيَة.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti modern 'village' yang sesuai dengan 'desa'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'village' berlabel 'modern', bukan klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry قَرْيَةٌ (root قرى), sense 1 [n42653]',
				'Lane mencatat قَرْيَةٌ sebagai kota kecil atau desa, lebih kecil dari مَدِينَة.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل القَرْيَةُ, second sense',
				"Al-Mu'jam al-Wasit mencatat القَرْيَةُ sebagai permukiman di daerah pedesaan yang lebih kecil dari kota.",
				'2026-12-08'
			]
		]
	},
	'msa-shari': {
		w: 'شارع',
		d: 'L1507524',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَارِع tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna 'street' yang sepadan dengan 'jalan raya'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat شَارِع sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'street' tercatat di bagian Arabic tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema شَارِع.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tariq': {
		w: 'طريق',
		d: 'L1369266',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema طَرِيق tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna 'way, road, path' yang sepadan dengan 'jalan'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat طَرِيق sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Makna tersebut tercatat di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema طَرِيق.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss road; S2 gloss path',
				"Wikidata mencatat sense 'road' dan 'path' yang sepadan dengan 'jalan'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-madrasah': {
		w: 'مدرسة',
		d: 'L52252',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema مَدْرَسَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat makna 'school' yang sepadan dengan 'sekolah'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat مَدْرَسَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'school' tercatat di bagian Arabic tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Wiktionary mencatat jamak مَدَارِس.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema مَدْرَسَة.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss school',
				"Wikidata mencatat sense 'school' yang sepadan dengan 'sekolah'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مَدَارِس (plural)', 'Wikidata mencatat bentuk jamak مَدَارِس.']
		]
	},
	'msa-jamiah': {
		w: 'جامعة',
		d: 'L1372755',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema جَامِعَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Wiktionary mencatat makna 'university' yang sepadan dengan 'universitas'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Wiktionary mencatat جَامِعَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Makna 'university' tercatat di bagian Arabic tanpa label klasik atau dialek."
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1.1 > Noun, plural',
				"Wiktionary mencatat jamak جَامِعَات untuk makna 'university'."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema جَامِعَة.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss university',
				"Wikidata mencatat sense 'university' yang sepadan dengan 'universitas'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-maktab': {
		w: 'مكتب',
		d: 'L1220894',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَكْتَب tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna 'desk' dan 'office' yang sepadan dengan 'meja kerja' dan 'kantor'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat مَكْتَب sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'desk' dan 'office' tercatat tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Wiktionary mencatat jamak مَكَاتِب.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema مَكْتَب.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S2 gloss desk; S3 gloss office',
				"Wikidata mencatat sense 'desk' dan 'office' yang sepadan dengan 'meja kerja' dan 'kantor'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-masjid': {
		w: 'مسجد',
		d: 'L1317987',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَسْجِد tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna 'mosque' yang sepadan dengan 'masjid'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat مَسْجِد sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'mosque' hanya berlabel topik Islam, bukan klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema مَسْجِد.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss مُصلَّى الجماعة',
				"Wikidata mencatat sense yang merujuk ke butir 'mosque', sepadan dengan 'masjid'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mustashfa': {
		w: 'مستشفى',
		d: 'L1502132',
		a: 'مستشفى',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُسْتَشْفًى tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'rumah sakit' tercatat sebagai sense utama."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مُسْتَشْفًى tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المُسْتَشْفَى',
				"Al-Mu'jam al-Wasit mendefinisikan المُسْتَشْفَى sebagai tempat perawatan yang dilengkapi dokter, perawat, obat, dan tempat tidur, yaitu rumah sakit.",
				'2026-12-08'
			]
		]
	},
	'msa-suq': {
		w: 'سوق',
		d: 'L1374987',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema سُوق tercatat dengan harakat yang sama.'
			],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Makna 'pasar' tercatat."],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Lema berada di bagian Arab baku dan makna 'pasar' tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema سُوق tercatat.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss market',
				"Glos 'market' tercatat, sesuai dengan 'pasar'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-matam': {
		w: 'مطعم',
		d: 'L1457380',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَطْعَم tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'restoran' tercatat sebagai sense pertama."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'restoran' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema bervokal مَطْعَمٌ tercatat.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss restaurant',
				"Glos 'restaurant' tercatat, sesuai dengan 'restoran'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mahattah': {
		w: 'محطة',
		d: 'L1498797',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَحَطَّة tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Makna 'stasiun' tercatat, tetapi 'terminal' tidak tercatat secara eksplisit."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مَحَطَّة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-matar': {
		w: 'مطار',
		d: 'L1498902',
		a: 'مطار',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَطَار tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'bandara' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مَطَار tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَطارُ (root طير), first sense',
				"Al-Mu'jam al-Wasit mendefinisikan المَطارُ sebagai tempat yang dilengkapi sarana teknis untuk lepas landas dan mendaratnya pesawat, yaitu bandara.",
				'2026-12-08'
			]
		]
	},
	'msa-matjar': {
		w: 'متجر',
		d: 'L1477388',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَتْجَر tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'toko' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مَتْجَر tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-kitab': {
		w: 'كتاب',
		d: 'L2233',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema كِتَاب tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma كِتَاب', 'Lema كِتَاب tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun, sense book', 'Wiktionary mencatat arti buku.'],
			['meaning', 'd', 'supports', 'sense S1 gloss book', 'Wikidata mencatat arti buku.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense book',
				'Arti buku tidak berlabel klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek.'
			],
			['root', 'w', 'supports', 'Root', 'Akar ك ت ب tercatat di Wiktionary.'],
			['root', 'd', 'supports', 'root P5920 L2308', 'Akar ك ت ب tercatat di Wikidata.'],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak كُتُب tercatat di Wiktionary.'],
			['plural', 'd', 'supports', 'form كُتُب (plural)', 'Jamak كُتُب tercatat di Wikidata.']
		]
	},
	'msa-qalam': {
		w: 'قلم',
		d: 'L203',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Lema قَلَم tercatat di Wiktionary bagian Arab.'
			],
			['meaning', 'w', 'supports', 'Etymology 3 > Noun', "Wiktionary mencatat arti 'pena'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Wiktionary mengklasifikasikannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Lema berada di bagian Arab baku tanpa label klasik atau dialek pada arti 'pena'."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak أَقْلَام tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L203 berlema قَلَم.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss pen',
				"Wikidata mencatat glos 'pen' yang sesuai dengan 'pena'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form أَقْلَامٌ (plural)', 'Bentuk jamak أَقْلَامٌ tercatat di Wikidata.']
		]
	},
	'msa-waraqah': {
		w: 'ورقة',
		d: 'L1702786',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وَرَقَة tercatat di Wiktionary bagian Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'lembar kertas'."],
			[
				'wordClass',
				'w',
				'supports',
				'Noun',
				'Wiktionary mengklasifikasikannya sebagai nomina (nomina tunggal dari kolektif).'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek pada arti lembar kertas.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L1702786 berlema وَرَقَة.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tawilah': {
		w: 'طاولة',
		d: 'L2359',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema طَاوِلَة tercatat di Wiktionary bagian Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'meja'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengklasifikasikannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Lema berada di bagian Arab baku; label 'furniture' hanya label topik, bukan dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L2359 berlema طَاوِلَة.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss table',
				"Wikidata mencatat glos 'table' yang sesuai dengan 'meja'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-nafidhah': {
		w: 'نافذة',
		d: 'L1461751',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema نَافِذَة tercatat di Wiktionary bagian Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'jendela'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengklasifikasikannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology',
				"Arti 'jendela' tidak berlabel dan disebut istilah Arab sastra/baku."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L1461751 berlema نَافِذَة.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss window',
				"Wikidata mencatat glos 'window' yang sesuai dengan 'jendela'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-thawb': {
		w: 'ثوب',
		d: 'L1491244',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema ثَوْب tercatat di Wiktionary bagian Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mendukung arti 'pakaian', tetapi tidak menyebut 'jubah' secara eksplisit."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengklasifikasikannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek pada arti pakaian.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L1491244 berlema ثَوْب.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-hidha': {
		w: 'حذاء',
		d: 'L1499281',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حِذَاء tercatat di Wiktionary bagian Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'sepatu'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengklasifikasikannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek pada arti sepatu.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab L1499281 berlema حِذَاء.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-nazzarah': {
		w: 'نظارة',
		d: 'L1549004',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema نَظَّارَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Makna kacamata tercatat sebagai salah satu arti.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti kacamata tercatat di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema نَظَّارَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.']
		]
	},
	'msa-sayyarah': {
		w: 'سيارة',
		d: 'L1144410',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَيَّارَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti mobil tercatat sebagai arti pertama.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti mobil tidak berlabel klasik, kuno, atau dialek.'],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak سَيَّارَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema سَيَّارَة tercatat.'],
			['meaning', 'd', 'supports', 'sense S1 gloss car', 'Arti mobil tercatat pada sense S1.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem tercatat sebagai bahasa Arab tanpa anotasi dialek atau kuno.'
			]
		]
	},
	'msa-darrajah': {
		w: 'دراجة',
		d: 'L1501393',
		a: 'دراجة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema دَرَّاجَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti sepeda tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti sepeda tercatat di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema دَرَّاجَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem tercatat sebagai bahasa Arab tanpa anotasi dialek atau kuno.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الدَّرّاجةُ, third sense',
				'Wasit mencatat makna kendaraan besi beroda dua yang digerakkan dengan kayuhan kaki atau bahan bakar.',
				'2026-12-08'
			]
		]
	},
	'msa-hafilah': {
		w: 'حافلة',
		d: 'L1495896',
		a: 'حافلة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حَافِلَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti bus tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti bus hanya berlabel bidang otomotif, bukan klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema حَافِلَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem tercatat sebagai bahasa Arab tanpa anotasi dialek atau kuno.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الحافلةُ',
				'Wasit mencatat makna kendaraan umum besar yang berjalan dengan bensin atau sejenisnya, yaitu bus.',
				'2026-12-08'
			]
		]
	},
	'msa-qitar': {
		w: 'قطار',
		d: 'L1399742',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema قِطَار tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti kereta api tercatat sebagai salah satu arti.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti kereta hanya berlabel bidang perkeretaapian, bukan klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak قِطَارَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema قِطَار tercatat.'],
			['meaning', 'd', 'supports', 'sense S1 gloss train', 'Arti kereta tercatat pada sense S1.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem tercatat sebagai bahasa Arab tanpa anotasi dialek atau kuno.'
			]
		]
	},
	'msa-kharitah': {
		w: 'خريطة',
		d: 'L1478940',
		a: 'خريطة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema خَرِيطَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti peta tercatat sebagai arti pertama.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti peta tidak berlabel klasik, kuno, atau dialek.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema خَرِيطَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem ini berkategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem tercatat sebagai bahasa Arab tanpa anotasi dialek atau kuno.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الخَريطةُ, second sense (geography)',
				'Wasit mencatat makna gambar permukaan bumi pada bidang datar dengan skala tertentu, yaitu peta.',
				'2026-12-08'
			]
		]
	},
	'msa-jaridah': {
		w: 'جريدة',
		d: 'L1484620',
		a: 'جريدة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema جَرِيدَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lemma جَرِيدَة',
				'Leksem Arab dengan lema جَرِيدَة tercatat di Wikidata.'
			],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat makna 'surat kabar' untuk جَرِيدَة."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat جَرِيدَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'surat kabar' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الجَرِيدةُ, last sense (periodical)',
				"Wasit mencatat makna terbitan berkala yang memuat berita dan artikel, yaitu surat kabar, dengan jamak jara'id.",
				'2026-12-08'
			]
		]
	},
	'msa-surah-photo': {
		w: 'صورة',
		d: 'L1220890',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema صُورَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lemma صُورَة',
				'Leksem Arab dengan lema صُورَة tercatat di Wikidata.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat makna gambar dan foto untuk صُورَة.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S2 gloss image',
				"Wikidata mencatat makna 'gambar' (image) untuk صُورَة."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat صُورَة sebagai nomina.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'gambar, foto' tidak berlabel klasik, arkais, atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-risalah': {
		w: 'رسالة',
		d: 'L1420290',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema رِسَالَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lemma رِسَالَة',
				'Leksem Arab dengan lema رِسَالَة tercatat di Wikidata.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				'Wiktionary mencatat makna surat dan pesan untuk رِسَالَة.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss message',
				"Wikidata mencatat makna 'pesan' dengan tautan ke konsep surat."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat رِسَالَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Makna surat dan pesan tidak berlabel klasik, arkais, atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Wiktionary mencatat jamak رَسَائِل.'],
			['plural', 'd', 'supports', 'form رَسَائِلُ (plural)', 'Wikidata mencatat bentuk jamak رَسَائِلُ.']
		]
	},
	'msa-ma-water': {
		w: 'ماء',
		d: 'L8228',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema مَاء tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma مَاء', 'Leksem Arab dengan lema مَاء tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat makna 'air' untuk مَاء."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss clear liquid H₂O',
				"Wikidata mencatat makna 'air' untuk مَاء."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat مَاء sebagai nomina.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'air' tidak berlabel klasik, arkais, atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-khubz': {
		w: 'خبز',
		d: 'L1484696',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ux0.xml#L1648',
		a: 'خبز',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema خُبْز tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma خُبْز', 'Leksem Arab dengan lema خُبْز tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat makna 'roti' untuk خُبْز."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat خُبْز sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'roti' tidak berlabel klasik, arkais, atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry خُبْزٌ, sense 1 [n9913]',
				"Makna 'roti' tercatat untuk entri ini sebagai makanan yang dimakan.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الخُبْزُ',
				'Wasit mencatat makna adonan tepung yang dimasak matang dengan api, yaitu roti.',
				'2026-12-08'
			]
		]
	},
	'msa-aruzz': {
		w: 'أرز',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 2 > Noun',
				'Wiktionary mencatat bentuk أَرُزّ sebagai nomina.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 2 > Noun',
				'Wiktionary mencatat أَرُزّ sebagai varian رُزّ yang berarti beras/nasi (rice).'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 2 > Noun',
				'Wiktionary mencatat أَرُزّ sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 2 > Noun',
				'Entri أَرُزّ berada di bagian Arab tanpa label klasik, arkais, atau dialek.'
			]
		]
	},
	'msa-taam': {
		w: 'طعام',
		d: 'L1496965',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema طَعَام tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat makna 'makanan'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'makanan' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma طَعَام', 'Leksem Wikidata berlema طَعَام.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss খাবার (P5137 Q2095)',
				'Wikidata menautkan makna S1 ke konsep makanan.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-sharab': {
		w: 'شراب',
		d: 'L45397',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema شَرَاب tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat makna 'minuman'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'minuman' tidak berlabel klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma شَرَاب', 'Leksem Wikidata berlema شَرَاب.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss beverage',
				"Wikidata mencatat glos 'beverage' yang cocok dengan 'minuman'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-fakihah': {
		w: 'فاكهة',
		d: 'L1499136',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uf0.xml#L28796',
		a: 'فاكهة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema فَاكِهَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat makna 'buah' yang cocok dengan 'buah-buahan'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'buah' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma فَاكِهَة', 'Leksem Wikidata berlema فَاكِهَة.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry فَاكِهَةٌ, sense 1 [n34405]',
				'Makna buah dari segala jenis tercatat untuk entri ini, dengan jamak fawakih berarti berbagai jenisnya.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الفاكِهَةُ',
				'Wasit mencatat makna buah-buahan yang lezat untuk dinikmati, dengan jamak fawakih.',
				'2026-12-08'
			]
		]
	},
	'msa-tuffahah': {
		w: 'تفاحة',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تُفَّاحَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat bentuk tunggal 'apel', cocok dengan 'sebuah apel'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina (singulatif).'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Entri ada di bagian Arabic tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-mawz': {
		w: 'موز',
		d: 'L1702239',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/um0.xml#L14819',
		a: 'موز',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَوْز tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat makna 'pisang'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina kolektif.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Entri ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma مَوْز', 'Leksem Wikidata berlema مَوْز.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry مَوْزٌ, sense 1 [n39042]',
				'Makna pohon dan buah pisang yang dikenal luas tercatat untuk entri ini, dengan satuan mawzah.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَوْزُ',
				'Wasit mencatat mawz sebagai tumbuhan herba besar penghasil buah manis dan juga buahnya, dengan satuan mawzah.',
				'2026-12-08'
			]
		]
	},
	'msa-samak': {
		w: 'سمك',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema سَمَك tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat makna 'ikan'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina kolektif.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Makna 'ikan' tidak berlabel klasik atau dialek."
			]
		]
	},
	'msa-lahm': {
		w: 'لحم',
		d: 'L1496281',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema لَحْم tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1.1 > Noun', 'Wiktionary mencatat arti daging.'],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Arti daging tercatat tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata memuat lema لَحْم.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss মাংস (bn)',
				"Wikidata punya satu makna berglos 'daging' (bahasa Bengali)."
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-halib': {
		w: 'حليب',
		d: 'L2355',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حَلِيب tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti susu.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti susu tidak berlabel klasik atau dialek.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata memuat lema حَلِيب.'],
			['meaning', 'd', 'supports', 'sense S1 gloss لبن / দুধ', 'Makna S1 Wikidata adalah susu.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-qahwah': {
		w: 'قهوة',
		d: 'L311441',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema قَهْوَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti kopi (minuman).'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti kopi tidak berlabel klasik atau dialek.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata memuat lema قَهْوَة.'],
			['meaning', 'd', 'supports', 'sense S1 gloss coffee', 'Makna S1 Wikidata adalah kopi.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-shay': {
		w: 'شاي',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَاي tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti teh.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti teh tidak berlabel klasik atau dialek.']
		]
	},
	'msa-shams': {
		w: 'شمس',
		d: 'L1499294',
		a: 'شمس',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema شَمْس tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', 'Wiktionary mencatat arti matahari.'],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Arti matahari tidak berlabel klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata memuat lema شَمْس.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab baku tanpa catatan dialek.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الشَّمْسُ',
				'Wasit mencatat makna bintang utama yang dikelilingi bumi dan planet lain dalam tata surya, yaitu matahari.',
				'2026-12-08'
			]
		]
	},
	'msa-qamar': {
		w: 'قمر',
		d: 'L5065',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema قَمَر tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti bulan (benda langit).'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Arti bulan tidak berlabel klasik atau dialek.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata memuat lema قَمَر.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss moon',
				'Makna S1 Wikidata adalah bulan (benda langit).'
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-najm': {
		w: 'نجم',
		d: 'L1550456',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Lema نَجْم tercatat sebagai nomina bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Wiktionary mencatat arti 'bintang' untuk نَجْم."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 3 > Noun',
				'Wiktionary mencatat نَجْم sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Noun',
				"Arti 'bintang' ada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1550456 berlema نَجْم.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss star',
				"Wikidata mencatat arti 'star' (bintang) untuk نَجْم."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat نَجْم sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-sama': {
		w: 'سماء',
		d: 'L1314897',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L40030',
		a: 'سماء',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَمَاء tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'langit' (sky) untuk سَمَاء."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatat سَمَاء sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'langit' tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1314897 berlema سَمَاء.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat سَمَاء sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry سَمَآءٌ, sense 2 (predominant sense) [n20821]',
				'Makna langit sebagai kubah bumi tercatat untuk entri ini sebagai arti yang paling umum.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل السَّماءُ, first and second senses',
				'Wasit mencatat makna yang berhadapan dengan bumi dan orbit tempat benda langit beredar, yaitu langit.',
				'2026-12-08'
			]
		]
	},
	'msa-ard': {
		w: 'أرض',
		d: 'L1370543',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema أَرْض tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mendukung arti 'bumi' dan 'tanah'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat أَرْض sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Arti yang dipakai tidak berlabel klasik, arkais atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1370543 berlema أَرْض.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss earth; sense S2 gloss the Earth',
				"Wikidata mendukung arti 'tanah' dan 'bumi'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat أَرْض sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-bahr': {
		w: 'بحر',
		d: 'L1394761',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema بَحْر tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'laut' (sea) untuk بَحْر."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat بَحْر sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'laut' tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1394761 berlema بَحْر.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss sea',
				"Wikidata mencatat arti 'sea' (laut) untuk بَحْر."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat بَحْر sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-jabal': {
		w: 'جبل',
		d: 'L1496106',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema جَبَل tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'gunung' (mountain) untuk جَبَل."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat جَبَل sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'gunung' tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1496106 berlema جَبَل.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss পর্বত (P5137 Q8502 mountain)',
				'Wikidata mengaitkan arti جَبَل dengan konsep gunung.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat جَبَل sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-nahr': {
		w: 'نهر',
		d: 'L1479099',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/un0.xml#L27396',
		a: 'نهر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema نَهْر tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'sungai' (river) untuk نَهْر."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatat نَهْر sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'sungai' tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1479099 berlema نَهْر.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat نَهْر sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry نَهْرٌ, sense 1 [n40633]',
				'Makna saluran air mengalir atau sungai tercatat untuk entri ini.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل النَّهْرُ | النَّهَرُ',
				'Wasit mencatat makna air tawar yang melimpah dan mengalir serta alur airnya, yaitu sungai.',
				'2026-12-08'
			]
		]
	},
	'msa-shajarah': {
		w: 'شجرة',
		d: 'L2356',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَجَرَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'tree' (pohon)."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'pohon' tercatat di bagian Arabic tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma شَجَرَة', 'Lema شَجَرَة tercatat di Wikidata.'],
			['meaning', 'd', 'supports', 'sense S1 gloss tree', "Wikidata mencatat arti 'tree' (pohon)."],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-zahrah': {
		w: 'زهرة',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema زَهْرَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Wiktionary mencatat arti 'flower, blossom' (bunga)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Wiktionary mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Arti 'bunga' tercatat tanpa label klasik atau dialek."
			]
		]
	},
	'msa-matar-rain': {
		w: 'مطر',
		d: 'L1496769',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/um0.xml#L9090',
		a: 'مطر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.2 > Noun', 'Lema مَطَر tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				"Wiktionary mencatat arti 'rain' (hujan)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Wiktionary mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				"Arti 'hujan' tercatat tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma مَطَر', 'Lema مَطَر tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry مَطَرٌ (root مطر), sole sense [n38699]',
				"Lane mencatat makna 'hujan' untuk entri مَطَرٌ ini.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَطَرُ',
				"Al-Mu'jam al-Wasit mendefinisikan المَطَرُ sebagai air yang turun dari awan, yaitu hujan.",
				'2026-12-08'
			]
		]
	},
	'msa-hawa': {
		w: 'هواء',
		d: 'L1017757',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema هَوَاء tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat arti 'air' (udara)."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'udara' hanya berlabel gramatikal 'uncountable', bukan klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma هَوَاء', 'Lema هَوَاء tercatat di Wikidata.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 item for this sense Q7391292',
				"Sense S1 Wikidata ditautkan ke butir 'air' (udara)."
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-thalj': {
		w: 'ثلج',
		d: 'L2293',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema ثَلْج tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Wiktionary mencatat arti 'snow' (salju)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Wiktionary mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Arti 'salju' hanya berlabel gramatikal 'uncountable', bukan klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma ثَلْج', 'Lema ثَلْج tercatat di Wikidata.'],
			['meaning', 'd', 'supports', 'sense S1 gloss snow', "Wikidata mencatat arti 'snow' (salju)."],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-yawm': {
		w: 'يوم',
		d: 'L1422430',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema يَوْم tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Wiktionary mencatat arti 'day' (hari)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Wiktionary mengelompokkannya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Arti 'hari' tercatat tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma يَوْم', 'Lema يَوْم tercatat di Wikidata.'],
			['meaning', 'd', 'supports', 'sense S1 gloss day', "Wikidata mencatat arti 'day' (hari)."],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-laylah': {
		w: 'ليلة',
		d: 'L1001',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema لَيْلَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'malam'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Arti 'malam' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L1001 berlema لَيْلَة.'],
			['meaning', 'd', 'supports', 'sense S1 gloss night', "Leksem L1001 punya arti 'night'."],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal L1001 adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'L1001 berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-sabah': {
		w: 'صباح',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema صَبَاح tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', "Wiktionary mencatat arti 'pagi'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'pagi' berlabel modern, bukan klasik atau dialek."
			]
		]
	},
	'msa-masa': {
		w: 'مساء',
		d: 'L1501217',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema مَسَاء tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'evening' yang sesuai dengan glos kita."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'evening' tidak berlabel klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L1501217 berlema مَسَاء.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal L1501217 adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'L1501217 berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-usbu': {
		w: 'أسبوع',
		d: 'L5308',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema أُسْبُوع tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'week' (pekan)."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Arti 'week' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L5308 berlema أُسْبُوع.'],
			['meaning', 'd', 'supports', 'sense S1 gloss week', "Leksem L5308 punya arti 'week'."],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal L5308 adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'L5308 berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-shahr': {
		w: 'شهر',
		d: 'L1372451',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema شَهْر tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'month' (bulan kalender)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'month' tidak berlabel klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L1372451 berlema شَهْر.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 item Q5151',
				"Leksem L1372451 menautkan arti S1 ke butir 'month'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal L1372451 adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'L1372451 berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-sanah': {
		w: 'سنة',
		d: 'L1357672',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema سَنَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Wiktionary mencatat arti 'year' (tahun)."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mencatatnya sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'year' tidak berlabel klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L1357672 berlema سَنَة.'],
			['meaning', 'd', 'supports', 'sense S1 gloss year', "Leksem L1357672 punya arti 'year'."],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal L1357672 adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'L1357672 berbahasa Arab baku tanpa catatan dialek.'
			]
		]
	},
	'msa-saah': {
		w: 'ساعة',
		d: 'L2354',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَاعَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema سَاعَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti jam sebagai satuan waktu.'],
			['meaning', 'd', 'supports', 'sense S1 gloss hour', "Wikidata mencatat arti 'hour'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkan سَاعَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan سَاعَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'jam' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-waqt': {
		w: 'وقت',
		d: 'L1357662',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema وَقْت tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema وَقْت tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun', 'Wiktionary mencatat arti waktu.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss مقدارٌ من الزَّمن',
				'Wikidata mencatat arti sejumlah waktu.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Wiktionary mengelompokkan وَقْت sebagai nomina.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan وَقْت sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				"Arti 'waktu' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-daqiqah': {
		w: 'دقيقة',
		d: 'L5330',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema دَقِيقَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema دَقِيقَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti menit sebagai satuan waktu.'],
			['meaning', 'd', 'supports', 'sense S1 gloss minute', "Wikidata mencatat arti 'minute'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkan دَقِيقَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan دَقِيقَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'menit' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-lahzah': {
		w: 'لحظة',
		d: 'L1476436',
		a: 'لحظة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema لَحْظَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema لَحْظَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti saat atau sekejap.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkan لَحْظَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan لَحْظَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'saat' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل اللَّحْظةُ, second sense',
				"Al-Mu'jam al-Wasit mencatat اللَّحْظةُ sebagai waktu singkat seukuran kedipan pandangan mata.",
				'2026-12-08'
			]
		]
	},
	'msa-bidayah': {
		w: 'بداية',
		d: 'L1410537',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema بِدَايَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema بِدَايَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti awal dan permulaan.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss beginning',
				"Wikidata mencatat arti 'beginning'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkan بِدَايَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan بِدَايَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'awal' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-nihayah': {
		w: 'نهاية',
		d: 'L1377921',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema نِهَايَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema نِهَايَة tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti akhir, tetapi tidak 'penutup'."
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss end',
				"Wikidata mencatat arti 'end', tetapi tidak 'penutup'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkan نِهَايَة sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mengelompokkan نِهَايَة sebagai nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'akhir' tercantum di bagian Arab tanpa label klasik atau dialek."
			],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab standar tanpa anotasi dialek.'
			]
		]
	},
	'msa-jadid': {
		w: 'جديد',
		d: 'L1370052',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema جَدِيد tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'new' yang sesuai dengan 'baru'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin جَدِيدَة tercatat di Wiktionary.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema جَدِيد.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss new',
				"Wikidata mencatat makna 'new' yang sesuai dengan 'baru'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mencatat kategori adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form جَدِيدَةٌ (feminine)',
				'Bentuk feminin جَدِيدَةٌ tercatat di Wikidata.'
			]
		]
	},
	'msa-qadim': {
		w: 'قديم',
		d: 'L1490909',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq1.xml#L1109',
		a: 'قديم',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema قَدِيم tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'old, ancient' yang sesuai dengan 'lama, kuno'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti yang cocok tidak berlabel klasik atau dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin قَدِيمَة tercatat di Wiktionary.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema قَدِيم.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mencatat kategori adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form قَدِيمَةٌ (feminine)',
				'Bentuk feminin قَدِيمَةٌ tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry قَدِيمٌ, sense 1 [n42578]',
				"Lane mencatat makna 'kuno, lama' untuk قَدِيمٌ, yaitu sesuatu yang tidak ditetapkan awalnya.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل القَدِيمُ, sense 1',
				"Al-Mu'jam al-Wasit mendefinisikan القَدِيمُ sebagai sesuatu yang sudah lama sekali berlalu sejak keberadaannya.",
				'2026-12-08'
			]
		]
	},
	'msa-kabir': {
		w: 'كبير',
		d: 'L738633',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema كَبِير tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'big, large' yang sesuai dengan 'besar'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti yang cocok tidak berlabel klasik atau dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin كَبِيرَة muncul di Wiktionary.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema كَبِير.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss big',
				"Wikidata mencatat makna 'big' yang sesuai dengan 'besar'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mencatat kategori adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-saghir': {
		w: 'صغير',
		d: 'L1372807',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema صَغِير tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective, small',
				"Wiktionary mencatat arti 'small' yang sesuai dengan 'kecil'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti yang cocok tidak berlabel klasik atau dialek.'
			],
			['root', 'w', 'supports', 'Root', 'Akar ص غ ر tercatat di Wiktionary.'],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin صَغِيرَة tercatat di Wiktionary.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema صَغِير.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss small',
				"Wikidata mencatat makna 'small' yang sesuai dengan 'kecil'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mencatat kategori adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			['root', 'd', 'supports', 'root P5920 L1372806', 'Wikidata menautkan leksem ke akar ص غ ر.'],
			[
				'feminine',
				'd',
				'supports',
				'form صَغِيرة (feminine)',
				'Wikidata mencatat bentuk feminin صَغِيرة.'
			]
		]
	},
	'msa-jamil': {
		w: 'جميل',
		d: 'L7884',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema جَمِيل tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma جَمِيل', 'Lema جَمِيل bervokal tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective, senses beautiful; good, excellent',
				'Wiktionary mencatat arti indah dan bagus.'
			],
			['meaning', 'd', 'supports', 'sense S1 gloss beautiful', 'Wikidata mencatat arti indah.'],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective',
				'Wiktionary mengelompokkannya sebagai adjektiva.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengelompokkannya sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti indah tidak berlabel klasik atau dialek di Wiktionary.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin جَمِيلَة tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form جَمِيلَةٌ (feminine)',
				'Bentuk feminin جَمِيلَةٌ tercatat di Wikidata.'
			]
		]
	},
	'msa-qabih': {
		w: 'قبيح',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema قَبِيح tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'ugly' dan 'bad' yang sesuai dengan 'jelek, buruk'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti yang cocok tidak berlabel klasik atau dialek.'
			]
		]
	},
	'msa-tawil': {
		w: 'طويل',
		d: 'L1375835',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema طَوِيل tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'long, tall' yang sesuai dengan 'panjang, tinggi'."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary menggolongkannya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Arti yang cocok tidak berlabel klasik atau dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective, feminine',
				'Bentuk feminin طَوِيلَة diturunkan oleh templat Wiktionary.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata mencatat lema طَوِيل.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss tall; sense S2 gloss long',
				"Wikidata mencatat makna 'tall' dan 'long' yang sesuai dengan 'tinggi, panjang'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mencatat kategori adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-qasir': {
		w: 'قصير',
		d: 'L1490918',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq0.xml#L14549',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema قَصِير tercatat di bagian bahasa Arab.'],
			['arabic', 'd', 'supports', 'lemma قَصِير', 'Leksem Arab dengan lema قَصِير tercatat.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'short' sesuai dengan 'pendek'."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini dicatat sebagai adjektiva.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian bahasa Arab baku tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['feminine', 'w', 'supports', 'Adjective, feminine', 'Bentuk feminin قَصِيرَة tercatat.'],
			[
				'feminine',
				'd',
				'supports',
				'form قَصِيرَةٌ (feminine)',
				'Bentuk feminin tunggal قَصِيرَةٌ tercatat.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry قَصِيرٌ, sense 1 [n35781]',
				"Lane mencatat makna 'pendek' (juga rendah) untuk قَصِيرٌ, lawan dari طَوِيلٌ.",
				'2026-12-08'
			]
		]
	},
	'msa-sari': {
		w: 'سريع',
		d: 'L1490946',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L18147',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema سَرِيع tercatat di bagian bahasa Arab.'],
			['arabic', 'd', 'supports', 'lemma سَرِيع', 'Leksem Arab dengan lema سَرِيع tercatat.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'fast, quick' sesuai dengan 'cepat'."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini dicatat sebagai adjektiva.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek.'
			],
			['feminine', 'w', 'supports', 'Adjective, feminine', 'Bentuk feminin سَرِيعَة tercatat.'],
			[
				'feminine',
				'd',
				'supports',
				'form سَرِيعَةٌ (feminine)',
				'Bentuk feminin tunggal سَرِيعَةٌ tercatat.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry سَرِيعٌ, sense 1 [n19593]',
				"Lane mencatat makna 'cepat' untuk سَرِيعٌ, dengan beberapa sinonim seperti kilat dan gesit.",
				'2026-12-08'
			]
		]
	},
	'msa-bati': {
		w: 'بطيء',
		d: 'L1490943',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L19619',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema بَطِيء tercatat di bagian bahasa Arab.'],
			['arabic', 'd', 'supports', 'lemma بَطِيء', 'Leksem Arab dengan lema بَطِيء tercatat.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'slow' sesuai dengan 'lambat'."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini dicatat sebagai adjektiva.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry بَطِىْءٌ, sense 1 [n2731]',
				"Lane mencatat makna 'lambat' untuk بَطِىْءٌ, juga terlambat dan tertinggal.",
				'2026-12-08'
			]
		]
	},
	'msa-sahl': {
		w: 'سهل',
		d: 'L1477733',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L44801',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				'Lema سَهْل tercatat di bagian bahasa Arab.'
			],
			['arabic', 'd', 'supports', 'lemma سَهْل', 'Leksem Arab dengan lema سَهْل tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				"Arti 'easy' sesuai dengan 'mudah'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				'Kata ini dicatat sebagai adjektiva.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				"Lema berada di bagian bahasa Arab dan arti 'easy' tanpa label."
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1.1 > Adjective, feminine',
				'Feminin beraturan ditandai pada kepala entri.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form سَهْلَةٌ (feminine)',
				'Bentuk feminin tunggal سَهْلَةٌ tercatat.'
			],
			[
				'meaning',
				'l',
				'supports',
				"entry سَهْلٌ, sense 2 ('Also Easy, or facile') [n21076]",
				"Lane mencatat makna 'mudah' untuk سَهْلٌ sebagai makna kedua, lawan dari صَعْبٌ.",
				'2026-12-08'
			]
		]
	},
	'msa-sab': {
		w: 'صعب',
		d: 'L1491009',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_S0.xml#L12860',
		a: 'صعب',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.2 > Adjective',
				'Lema صَعْب tercatat di bagian bahasa Arab.'
			],
			['arabic', 'd', 'supports', 'lemma صَعْب', 'Leksem Arab dengan lema صَعْب tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2 > Adjective',
				"Arti 'difficult, hard' sesuai dengan 'sulit'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.2 > Adjective',
				'Kata ini dicatat sebagai adjektiva.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2 > Adjective',
				'Lema berada di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1.2 > Adjective, feminine',
				'Bentuk feminin صَعْبَة tercatat.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form صَعْبَةٌ (feminine)',
				'Bentuk feminin tunggal صَعْبَةٌ tercatat.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry صَعْبٌ, sense 1 [n24301]',
				"Lane mencatat makna 'sulit, sukar' untuk صَعْبٌ, lawan dari سَهْلٌ.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الصَّعْبُ',
				'Wasit menjelaskan الصَّعْبُ dengan sinonim العَسِرُ, yakni sulit, serta contoh jalan mendaki yang berat.',
				'2026-12-08'
			]
		]
	},
	'msa-jayyid': {
		w: 'جيد',
		d: 'L1513069',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uj0.xml#L30934',
		a: 'جيد',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Lema جَيِّد tercatat di bagian bahasa Arab.'
			],
			['arabic', 'd', 'supports', 'lemma جَيِّد', 'Leksem Arab dengan lema جَيِّد tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				"Arti 'good' dan 'of good quality, excellent' mendukung 'baik, bagus'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Kata ini dicatat sebagai adjektiva.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikalnya adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Lema berada di bagian bahasa Arab tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry جَيِّدٌ (root جود), sense 1 [n6658]',
				"Lane mencatat makna 'baik, bagus, unggul' untuk جَيِّدٌ, lawan dari yang buruk.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الجَيِّدُ (root جود)',
				'Wasit mendefinisikan الجَيِّدُ sebagai yang baik dan terbuat dengan cermat, dengan jamak جِيادٌ.',
				'2026-12-08'
			]
		]
	},
	'msa-sayyi': {
		w: 'سيئ',
		d: 'L1482520',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L46027',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema سَيِّئ tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'buruk' didukung oleh makna bad, evil."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arabic tanpa label klasik, arkais atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema سَيِّئ.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry سَيِّئٌ (root سوأ), sense 1 [n21133]',
				"Lane mencatat makna 'buruk, jahat, jelek' untuk سَيِّئٌ, lawan dari حَسَنٌ.",
				'2026-12-08'
			]
		]
	},
	'msa-nazif': {
		w: 'نظيف',
		d: 'L1512511',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema نَظِيف tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'bersih' didukung oleh makna clean."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arabic tanpa label klasik, arkais atau dialek.'
			],
			['feminine', 'w', 'supports', 'Adjective, feminine', 'Bentuk feminin نَظِيفَة tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema نَظِيف.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss clean',
				"Sense S1 bergloss clean, sesuai dengan 'bersih'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form نَظِيفَةٌ (feminine)',
				'Bentuk feminin tunggal نَظِيفَةٌ tercatat.'
			]
		]
	},
	'msa-qadhir': {
		w: 'قذر',
		d: 'L1479307',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq0.xml#L5531',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Adjective',
				'Lema adjektiva قَذِر tercatat dengan harakat yang sama.'
			],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'kotor' didukung oleh makna dirty."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arabic tanpa label klasik, arkais atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema قَذِر.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry قَذِرٌ (root قذر) [n35332]',
				"Lane mencatat makna 'kotor, najis' untuk قَذِرٌ, yaitu benda yang tidak bersih.",
				'2026-12-08'
			]
		]
	},
	'msa-harr': {
		w: 'حار',
		d: 'L1513077',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L11993',
		a: 'حار',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Lema حَارّ tercatat dengan harakat yang sama.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				"Arti 'panas' didukung oleh makna hot, burning."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Kata ini tercatat sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				"Makna 'hot' di bagian Arabic tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema حَارّ.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry حَارٌّ (root حر), sense 1 [n7522]',
				"Lane mencatat makna 'panas' untuk حَارٌّ, misalnya hari atau makanan yang sangat panas.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الحارُّ (root حرر)',
				'Wasit mendefinisikan الحارُّ dengan sinonim الساخن, yaitu panas, dan juga pekerjaan yang berat.',
				'2026-12-08'
			]
		]
	},
	'msa-barid': {
		w: 'بارد',
		d: 'L1512267',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L11369',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema بَارِد tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'dingin' didukung oleh makna cold."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				"Makna 'cold' di bagian Arabic tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema بَارِد.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry بَارِدٌ, sense 1 [n2234]',
				"Makna 'dingin' tercatat sebagai makna pertama entri ini.",
				'2026-12-08'
			]
		]
	},
	'msa-qarib': {
		w: 'قريب',
		d: 'L1512460',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq0.xml#L7596',
		a: 'قريب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema قَرِيب tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Adjective', "Arti 'dekat' didukung oleh makna near, close."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kata ini tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				"Makna 'near' di bagian Arabic tidak berlabel klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab mencatat lema قَرِيب.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal tercatat sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab standar tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry قَرِيبٌ, sense 1 [n35405]',
				"Makna 'dekat' dalam hal tempat tercatat untuk entri ini.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل القَرِيبُ',
				'Wasit mendefinisikan kata ini sebagai yang dekat dalam tempat, waktu, atau kekerabatan.',
				'2026-12-08'
			]
		]
	},
	'msa-baid': {
		w: 'بعيد',
		d: 'L1490903',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L22191',
		a: 'بعيد',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				'Lema بَعِيد tercatat di bagian Arab.'
			],
			['meaning', 'w', 'supports', 'Etymology 1.1 > Adjective', "Makna 'jauh' tercatat."],
			['wordClass', 'w', 'supports', 'Etymology 1.1 > Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Adjective',
				'Lema berada di bagian Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema بَعِيد ada.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry بَعِيدٌ, sense 1 [n2874]',
				"Makna 'jauh' tercatat sebagai makna utama entri ini.",
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل البَعِيدُ',
				'Wasit menjelaskan kata ini dengan sinonim yang berarti jauh, ditambah makna lain yang lebih sempit.',
				'2026-12-08'
			]
		]
	},
	'msa-muhimm': {
		w: 'مهم',
		d: 'L1372827',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema مُهِمّ tercatat di bagian Arab.'],
			['meaning', 'w', 'supports', 'Adjective', "Makna 'penting' tercatat."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مُهِمّ ada.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss important',
				"Sense dengan glosa 'important' tercatat."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mumkin': {
		w: 'ممكن',
		d: 'L1407481',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema مُمْكِن tercatat di bagian Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Makna 'mungkin' tercatat; 'dapat dilakukan' tidak dinyatakan eksplisit."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مُمْكِن ada.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss possible',
				"Sense dengan glosa 'possible' tercatat."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-daruri': {
		w: 'ضروري',
		d: 'L1478000',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema ضَرُورِيّ tercatat di bagian Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Makna 'perlu' tercatat; 'mendesak' tidak tercatat."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema ضَرُورِيّ ada.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mufid': {
		w: 'مفيد',
		d: 'L1477706',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema مُفِيد tercatat di bagian Arab.'],
			['meaning', 'w', 'supports', 'Adjective', "Makna 'bermanfaat' tercatat."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مُفِيد ada.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-said': {
		w: 'سعيد',
		d: 'L1460341',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema سَعِيد tercatat di bagian Arab.'],
			['meaning', 'w', 'supports', 'Adjective', "Makna 'bahagia' tercatat."],
			['wordClass', 'w', 'supports', 'Adjective', 'Kelas kata adjektiva tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Lema berada di bagian Arab tanpa label klasik atau dialek.'
			],
			['feminine', 'w', 'supports', 'Adjective, feminine', 'Bentuk feminin سَعِيدَة tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema سَعِيد ada.'],
			['meaning', 'd', 'supports', 'sense S1 gloss happy', "Sense dengan glosa 'happy' tercatat."],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Kategori leksikal adjektiva tercatat.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'feminine',
				'd',
				'supports',
				'form سعيدة (feminine)',
				'Bentuk feminin tunggal سعيدة tercatat tanpa harakat.'
			]
		]
	},
	'msa-hazin': {
		w: 'حزين',
		d: 'L1153733',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema حَزِين tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Adjective', "Wiktionary mencatat arti 'sedih'."],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective',
				'Wiktionary mengelompokkan kata ini sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Kata ini tercatat sebagai bahasa Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma حَزِين', 'Leksem Wikidata L1153733 mencatat lema حَزِين.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S2 gloss كئيبًا مغمومًا',
				"Wikidata mencatat makna bersedih/murung yang sesuai dengan 'sedih'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan leksem ini sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mughlaq': {
		w: 'مغلق',
		d: 'L1457683',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3 > Adjective',
				'Lema مُغْلَق tercatat di Wiktionary sebagai partisip pasif.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 3 > Adjective',
				"Wiktionary mencatat arti 'tertutup'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 3 > Adjective',
				'Wiktionary mengelompokkan مُغْلَق sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3 > Adjective',
				'Kata ini tercatat sebagai bahasa Arab baku tanpa label klasik atau dialek.'
			],
			[
				'arabic',
				'd',
				'supports',
				'lemma ar-x-Q775724 مُغْلَق',
				'Leksem L1457683 mencatat مغلق dengan varian berharakat مُغْلَق.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss closed',
				"Wikidata mencatat glos 'closed' yang sesuai dengan 'tertutup'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan L1457683 sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-sahih': {
		w: 'صحيح',
		d: 'L1490899',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_S0.xml#L3632',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema صَحِيح tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Adjective', "Wiktionary mencatat arti 'benar' dan 'sahih'."],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective',
				'Wiktionary mengelompokkan kata ini sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				'Kata ini tercatat sebagai bahasa Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma صَحِيح', 'Leksem Wikidata L1490899 mencatat lema صَحِيح.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan leksem ini sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry صَحِيحٌ, senses 1 and tropical senses [n23764]',
				"Makna 'benar' dan 'sahih' tercatat melalui rangkaian makna sah, benar, dan tepat.",
				'2026-12-08'
			]
		]
	},
	'msa-khati': {
		w: 'خاطئ',
		d: 'L1512943',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema خَاطِئ tercatat di Wiktionary.'],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective',
				'Wiktionary mengelompokkan kata ini sebagai adjektiva.'
			],
			['arabic', 'd', 'supports', 'lemma خَاطِئ', 'Leksem Wikidata L1512943 mencatat lema خَاطِئ.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan L1512943 sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-qawi': {
		w: 'قوي',
		d: 'L1421771',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 2 > Adjective', 'Lema قَوِيّ tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Etymology 2 > Adjective', "Wiktionary mencatat arti 'kuat'."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 2 > Adjective',
				'Wiktionary mengelompokkan قَوِيّ sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 2 > Adjective',
				'Kata ini tercatat sebagai bahasa Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma قَوِيّ', 'Leksem Wikidata L1421771 mencatat lema قَوِيّ.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss powerful, strong',
				"Wikidata mencatat glos 'powerful, strong' yang sesuai dengan 'kuat'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan leksem ini sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-daif': {
		w: 'ضعيف',
		d: 'L1334833',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema ضَعِيف tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Adjective', "Wiktionary mencatat arti 'lemah'."],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective',
				'Wiktionary mengelompokkan kata ini sebagai adjektiva.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				"Makna 'lemah' tercatat tanpa label klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma ضَعِيف', 'Leksem Wikidata L1334833 mencatat lema ضَعِيف.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss weak',
				"Wikidata mencatat glos 'weak' yang sesuai dengan 'lemah'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'Wikidata mengategorikan leksem ini sebagai adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-ghali': {
		w: 'غال',
		d: 'L1477800',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ug0.xml#L17606',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				'Lema غَالٍ tercatat sebagai kepala entri adjektiva.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				"Wiktionary mencatat arti 'mahal' untuk غَالٍ."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Adjective', 'غَالٍ tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Adjective',
				"Arti 'mahal' berada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma غَالٍ', 'Leksem Wikidata L1477800 berlema غَالٍ.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'L1477800 berkategori leksikal adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry غَالٍ (root غلو), sense 3 [n32331]',
				'Makna harga tinggi atau berlebihan tercatat pada entri غَالٍ dari akar غلو.',
				'2026-12-08'
			]
		]
	},
	'msa-rakhis': {
		w: 'رخيص',
		d: 'L1490912',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Adjective',
				'Lema رَخِيص tercatat sebagai kepala entri adjektiva.'
			],
			['meaning', 'w', 'supports', 'Adjective', "Wiktionary mencatat arti 'murah' untuk رَخِيص."],
			['wordClass', 'w', 'supports', 'Adjective', 'رَخِيص tercatat sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				"Arti 'murah' berada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma رَخِيص', 'Leksem Wikidata L1490912 berlema رَخِيص.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss cheap',
				"Sense S1 L1490912 bergloss 'cheap', sesuai dengan 'murah'."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category adjective',
				'L1490912 berkategori leksikal adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-hatif': {
		w: 'هاتف',
		d: 'L1498879',
		a: 'هاتف',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Lema هَاتِف tercatat sebagai kepala entri nomina.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Wiktionary mencatat arti 'telepon' untuk هَاتِف."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.1 > Noun', 'هَاتِف tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Arti 'telepon' berada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma هَاتِف', 'Leksem Wikidata L1498879 berlema هَاتِف.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'L1498879 berkategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الهاتِفُ, second sense',
				"Wasit mencatat bahwa 'الهاتف' juga berarti telepon (التليفون).",
				'2026-12-08'
			]
		]
	},
	'msa-hatif-dhaki': {
		w: 'هاتف_ذكي',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Frasa هَاتِف ذَكِيّ tercatat sebagai kepala entri nomina.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'smartphone', sesuai dengan 'telepon pintar'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'هَاتِف ذَكِيّ tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Entri berada di bagian Arabic tanpa label klasik, arkais atau dialek.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut gabungan هَاتِف dan ذَكِيّ (kalke dari smartphone).'
			]
		]
	},
	'msa-hasub': {
		w: 'حاسوب',
		d: 'L1498750',
		a: 'حاسوب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حَاسُوب tercatat sebagai kepala entri nomina.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, computer',
				"Wiktionary mencatat arti 'komputer' untuk حَاسُوب."
			],
			['wordClass', 'w', 'supports', 'Noun', 'حَاسُوب tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'komputer' berada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['root', 'w', 'supports', 'Root', 'Akar ح س ب tercatat untuk حَاسُوب.'],
			[
				'plural',
				'w',
				'supports',
				'Noun, plural',
				'Jamak حَوَاسِيب tercatat sebagai satu-satunya jamak.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut nomina alat dari akar ح س ب.'
			],
			['arabic', 'd', 'supports', 'lemma حَاسُوب', 'Leksem Wikidata L1498750 berlema حَاسُوب.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'L1498750 berkategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'root',
				'd',
				'supports',
				'root P5920 L12112',
				'Klaim akar P5920 menunjuk L12112 dengan lema ح س ب.'
			],
			[
				'plural',
				'd',
				'supports',
				'form حَوَاسِيبُ (plural)',
				'Bentuk jamak حَوَاسِيبُ tercatat di Wikidata.'
			],
			[
				'formation',
				'd',
				'supports',
				'root P5920 L12112',
				'Leksem dikaitkan dengan akar Arab ح س ب sehingga termasuk kata turunan.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الحاسُوبُ',
				"Wasit mendefinisikan 'الحاسوب' sebagai pengitung elektronik, yaitu komputer.",
				'2026-12-08'
			]
		]
	},
	'msa-internet': {
		w: 'إنترنت',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun',
				'Bentuk إِنْتَرْنِت tercatat sebagai head kedua di Wiktionary.'
			],
			['meaning', 'w', 'supports', 'Noun, sense Internet', 'Wiktionary mencatat arti internet.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat dalam bahasa Arab tanpa label dialek di Wiktionary.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Wiktionary mencatatnya sebagai kata pinjaman dari bahasa Inggris.'
			]
		]
	},
	'msa-shashah': {
		w: 'شاشة',
		d: 'L1501240',
		a: 'شاشة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَاشَة tercatat sebagai kepala entri nomina.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'layar' untuk شَاشَة."],
			['wordClass', 'w', 'supports', 'Noun', 'شَاشَة tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Arti 'layar' berada di bagian Arabic tanpa label klasik, arkais atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma شَاشَة', 'Leksem Wikidata L1501240 berlema شَاشَة.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'L1501240 berkategori leksikal nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الشّاشةُ',
				"Wasit mendefinisikan 'الشاشة' sebagai permukaan tempat gambar film, televisi, atau program komputer tampil.",
				'2026-12-08'
			]
		]
	},
	'msa-shabakah': {
		w: 'شبكة',
		d: 'L1491276',
		a: 'شبكة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَبَكَة tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'jaringan' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'jaringan' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab شَبَكَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الشَّبَكةُ, senses 2 to 4',
				'Wasit mencatat makna jaringan: apa pun yang saling terhubung, serta jaringan listrik, komunikasi, dan komputer.',
				'2026-12-08'
			]
		]
	},
	'msa-barnamaj': {
		w: 'برنامج',
		d: 'L1473288',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema بَرْنَامَج tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'program' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'program' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab بَرْنَامَج tercatat di Wikidata.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss program',
				"Makna 'program' tercatat di Wikidata."
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-tatbiq': {
		w: 'تطبيق',
		d: 'L1476455',
		a: 'تطبيق',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَطْبِيق tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'aplikasi' dan 'penerapan' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Kedua makna tidak berlabel klasik atau dialek.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab تَطْبِيق tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل التَّطبِيقُ',
				"Wasit mendefinisikan 'التطبيق' sebagai penundukan masalah pada kaidah ilmiah atau hukum, yaitu penerapan. Hanya bagian glos “penerapan” yang didukung.",
				'2026-12-08'
			]
		]
	},
	'msa-mawqi-iliktruni': {
		w: 'موقع_إلكتروني',
		rows: []
	},
	'msa-barid-iliktruni': {
		w: 'بريد_إلكتروني',
		rows: []
	},
	'msa-kalimat-murur': {
		w: 'كلمة_مرور',
		d: 'L1500986',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Frasa كَلِمَة مُرُور tercatat sebagai entri bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Makna 'kata sandi' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Frasa ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				"Makna 'kata sandi' tidak berlabel klasik atau dialek."
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Frasa ini gabungan dua kata yang masing-masing terdaftar.'
			],
			['arabic', 'd', 'supports', 'form كَلِمَةُ مُرُورٍ', 'Leksem Arab كَلِمَة مُرُور tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-milaff': {
		w: 'ملف',
		d: 'L1502099',
		a: 'ملف',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مِلَفّ tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', "Arti 'berkas' dan 'file' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian bahasa Arab baku tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma مِلَفّ', 'Leksem Arab dengan lema مِلَفّ tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikal nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المِلَفُّ, senses 2 and 4',
				'Wasit mencatat berkas kumpulan dokumen dan, dalam istilah komputer, ruang memori berisi informasi satu topik.',
				'2026-12-08'
			]
		]
	},
	'msa-bayanat': {
		w: 'بيانات',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema بَيَانَات tercatat sebagai nomina tersendiri.'],
			['meaning', 'w', 'supports', 'Noun', "Arti 'data' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			['register', 'w', 'supports', 'Noun', "Makna 'data' tidak berlabel klasik atau dialek."]
		]
	},
	'msa-taqniyah': {
		w: 'تقنية',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 2 > Noun',
				'Bentuk تَقْنِيَّة (fathah) tercatat pada etimologi kedua.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 2 > Noun',
				"Untuk تَقْنِيَّة hanya arti 'teknik' yang tercatat, bukan 'teknologi'."
			],
			['wordClass', 'w', 'supports', 'Etymology 2 > Noun', 'Kelas kata nomina tercatat.'],
			['register', 'w', 'supports', 'Etymology 2 > Noun', 'Lema tanpa label klasik atau dialek.']
		]
	},
	'msa-malumat': {
		w: 'معلومات',
		d: 'L1481813',
		a: 'معلومات',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَعْلُومَات tercatat.'],
			['meaning', 'w', 'supports', 'Noun', "Arti 'informasi' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			['register', 'w', 'supports', 'Noun', "Makna 'informasi' tidak berlabel klasik atau dialek."],
			['arabic', 'd', 'supports', 'lemma مَعْلُومَات', 'Leksem Arab dengan lema مَعْلُومَات tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikal nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المعلومات',
				"Al-Mu'jam al-Wasit mendefinisikan kata ini sebagai segala sesuatu yang mengantar pada terungkapnya fakta dan jelasnya perkara, yaitu informasi.",
				'2026-12-08'
			]
		]
	},
	'msa-rabit': {
		w: 'رابط',
		d: 'L1506678',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema رَابِط tercatat sebagai nomina.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Arti 'tautan' (link, hyperlink) tercatat."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.1 > Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				"Makna 'tautan' tidak berlabel klasik atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma رَابِط', 'Leksem Arab dengan lema رَابِط tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikal nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-safhah': {
		w: 'صفحة',
		d: 'L1484754',
		a: 'صفحة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema صَفْحَة tercatat.'],
			['meaning', 'w', 'supports', 'Noun', "Arti 'halaman' (page) tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			['register', 'w', 'supports', 'Noun', 'Lema tanpa label klasik, arkais atau dialek.'],
			['arabic', 'd', 'supports', 'lemma صَفْحَة', 'Leksem Arab dengan lema صَفْحَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikal nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل صفحة الشيء, صفحة الورقة',
				"Wasit mencatat 'sisi lembaran kertas' sebagai salah satu makna صفحة, setara dengan halaman.",
				'2026-12-08'
			]
		]
	},
	'msa-mutasaffih': {
		w: 'متصفح',
		d: 'L1504799',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُتَصَفِّح tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'browser'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1504799 memuat lema مُتَصَفِّح.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal di Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Bahasa leksem adalah Arab (Q13955) tanpa anotasi dialek.'
			]
		]
	},
	'msa-lawhat-mafatih': {
		w: 'لوحة_مفاتيح',
		d: 'L1501524',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema لَوْحَة مَفَاتِيح tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun',
				"Wiktionary mencatat arti 'keyboard' dalam bidang komputer."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic; label hanya bidang komputer, bukan dialek.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi Wiktionary menyebut gabungan لَوْحَة dan مَفَاتِيح.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1501524 memuat lema لَوْحَة مَفَاتِيح.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal di Wikidata adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Bahasa leksem adalah Arab (Q13955) tanpa anotasi dialek.'
			]
		]
	},
	'msa-raqami': {
		w: 'رقمي',
		d: 'L1687562',
		rows: [
			['arabic', 'w', 'supports', 'Adjective', 'Lema رَقْمِيّ tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Adjective',
				"Wiktionary mencatat arti 'digital' sebagai sense kedua."
			],
			['wordClass', 'w', 'supports', 'Adjective', 'Wiktionary mencatatnya sebagai adjektiva.'],
			[
				'register',
				'w',
				'supports',
				'Adjective',
				"Sense 'digital' tidak berlabel klasik atau dialek."
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology 1',
				'Etimologi Wiktionary: dari رَقْم ditambah akhiran nisbah ـِيّ.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata L1687562 memuat lema رَقْمِيّ.'],
			[
				'wordClass',
				'd',
				'conflicts',
				'lexical category noun',
				'Wikidata mengategorikannya sebagai nomina, bukan adjektiva.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Bahasa leksem adalah Arab (Q13955) tanpa anotasi dialek.'
			],
			[
				'formation',
				'd',
				'supports',
				'root P5920 L1467604',
				'Wikidata mengaitkan kata ini dengan akar ر ق م.'
			]
		]
	},
	'msa-marhaban': {
		w: 'مرحبا',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Lema مَرْحَبًا tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Interjection',
				"Wiktionary mencatat arti 'hello' dan 'welcome'."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Wiktionary mencatatnya sebagai interjeksi (ungkapan).'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Lema ada di bagian Arabic tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-ahlan-wasahlan': {
		w: 'أهلا_وسهلا',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Frasa أَهْلًا وَسَهْلًا tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Interjection, sense welcome',
				'Wiktionary mencatat arti selamat datang.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Wiktionary mengelompokkannya sebagai interjeksi (ungkapan).'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Ungkapan ini tercatat dalam bahasa Arab tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-sabah-khayr': {
		w: 'صباح_الخير',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Frasa صَبَاح الخَيْر tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Interjection', "Wiktionary mencatat arti 'good morning'."],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Wiktionary mencatatnya sebagai interjeksi (ungkapan).'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Frasa ada di bagian Arabic tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-masa-khayr': {
		w: 'مساء_الخير',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Frasa مَسَاء الخَيْر tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Interjection', "Wiktionary mencatat arti 'good evening'."],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Wiktionary mencatatnya sebagai interjeksi (ungkapan).'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Frasa ada di bagian Arabic tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-shukran': {
		w: 'شكرا',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Lema bervokal شُكْرًا tercatat di bagian Arab.'
			],
			['meaning', 'w', 'supports', 'Etymology 1 > Interjection', "Makna 'terima kasih' tercatat."],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Dicatat sebagai interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Lema berada di bawah bahasa Arab baku tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-afwan': {
		w: 'عفوا',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Lema bervokal عَفْوًا tercatat di bagian Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				"Kedua makna, 'sama-sama' dan 'maaf', tercatat."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Dicatat sebagai interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Interjection',
				'Kedua makna tercatat tanpa label klasik, arkais, atau dialek.'
			]
		]
	},
	'msa-min-fadlik': {
		w: 'من_فضلك',
		rows: [
			['arabic', 'w', 'supports', 'Adverb', 'Bentuk مِنْ فَضْلِكَ (kepada laki-laki) tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Adverb',
				"Makna 'tolong' dan sasaran laki-laki tercatat; 'silakan' tidak eksplisit."
			],
			[
				'wordClass',
				'w',
				'conflicts',
				'Adverb',
				'Wiktionary menggolongkannya sebagai adverbia, bukan frasa atau interjeksi.'
			],
			[
				'register',
				'w',
				'supports',
				'Adverb',
				'Ungkapan ini tercatat di bagian Arab dengan catatan formal, tanpa label dialek.'
			]
		]
	},
	'msa-ila-liqa': {
		w: 'إلى_اللقاء',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Bentuk bervokal إِلَى اللِّقَاء tercatat.'],
			['meaning', 'w', 'supports', 'Interjection', "Makna 'sampai jumpa' tercatat."],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Dicatat sebagai interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Ungkapan tercatat di bagian Arab tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-maa-salamah': {
		w: 'مع_السلامة',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Bentuk bervokal مَعَ السَّلَامَةِ tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Interjection',
				"Makna 'selamat jalan' dan 'sampai jumpa' tercatat."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Dicatat sebagai interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Ungkapan tercatat di bagian Arab baku tanpa label dialek.'
			]
		]
	},
	'msa-salam-alaykum': {
		w: 'السلام_عليكم',
		d: 'L1555913',
		rows: [
			['arabic', 'w', 'supports', 'Interjection', 'Bentuk bervokal السَّلَامُ عَلَيْكُمْ tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Interjection',
				"Makna 'semoga keselamatan atas kalian' tercatat."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Interjection',
				'Dicatat sebagai interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'w',
				'supports',
				'Interjection',
				'Ungkapan tercatat di bagian Arab tanpa label klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem L1555913 mencatat lema السَّلَامُ عَلَيْكُمْ.'],
			[
				'meaning',
				'd',
				'supports',
				"sense S1 gloss 'peace be upon you' (Islamic greeting)",
				"Glos 'peace be upon you' tercatat pada leksem ini."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q10319520',
				'Kategori leksikalnya lokusi interjeksi, sesuai kelas ungkapan.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-ya-nida': {
		w: 'يا',
		d: 'L1422439',
		rows: [
			['arabic', 'w', 'supports', 'Particle', 'Lema يَا tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma يَا', 'Lema يَا tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Particle, sense O; hey',
				'Wiktionary mencatat arti wahai/hai sebagai partikel vokatif.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss حرف نداء',
				'Wikidata mencatatnya sebagai huruf nida (partikel seruan).'
			],
			['wordClass', 'w', 'supports', 'Particle', 'Wiktionary mengelompokkannya sebagai partikel.'],
			[
				'wordClass',
				'd',
				'conflicts',
				'lexical category interjection',
				'Wikidata mengelompokkannya sebagai interjeksi, bukan partikel.'
			],
			[
				'register',
				'w',
				'supports',
				'Particle',
				'Partikel ini tercatat dalam bahasa Arab tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Wikidata mencatatnya sebagai bahasa Arab tanpa anotasi dialek.'
			]
		]
	},
	'msa-law-samaht': {
		w: 'لو_سمحت',
		rows: []
	},
	'msa-tilifizyun': {
		w: 'تلفزيون',
		d: 'L1688876',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun / declension',
				'Lema تِلِفِزْيُون tercatat di bagian bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Noun', "Arti 'televisi' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat di bagian Arab baku tanpa label dialek atau klasik.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini dipinjam dari bahasa Prancis dan Inggris.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema تِلِفِزْيُون tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem tercatat sebagai nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa catatan dialek atau arkais.'
			]
		]
	},
	'msa-radio': {
		w: 'راديو',
		d: 'L1488770',
		a: 'راديو',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun / declension',
				'Lema رَادْيُو tercatat di bagian bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Noun', "Arti 'radio' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat di bagian Arab baku tanpa label dialek atau klasik.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini dipinjam dari bahasa Prancis.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema رَادْيُو tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem tercatat sebagai nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa catatan dialek atau arkais.'
			],
			[
				'formation',
				'd',
				'supports',
				'derived from lexeme P5191 L13685',
				"Wikidata mencatat kata ini berasal dari leksem Prancis 'radio'."
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل راديو',
				'Wasit mencatat راديو sebagai istilah umum untuk komunikasi nirkabel gelombang elektromagnetik dan untuk pesawat penerimanya, yaitu radio.',
				'2026-12-08'
			]
		]
	},
	'msa-video': {
		w: 'فيديو',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun / declension',
				'Lema فِيدِيُو tercatat di bagian bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Noun', "Arti 'video' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat di bagian Arab baku tanpa label dialek atau klasik.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini dipinjam dari bahasa Inggris atau Prancis.'
			]
		]
	},
	'msa-kamera': {
		w: 'كاميرا',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun / declension',
				'Lema كَامِيرَا tercatat di bagian bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Noun', "Arti 'kamera' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat di bagian Arab baku tanpa label dialek atau klasik.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini dipinjam dari bahasa Inggris.'
			]
		]
	},
	'msa-robot': {
		w: 'روبوت',
		d: 'L1489118',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun / declension',
				'Lema رُوبُوت tercatat di bagian bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Noun', "Arti 'robot' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Kata ini tercatat di bagian Arab baku tanpa label dialek atau klasik.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini dipinjam dari bahasa Inggris.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema رُوبُوت tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Leksem tercatat sebagai nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa catatan dialek atau arkais.'
			]
		]
	},
	'msa-istimarah': {
		w: 'استمارة',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِسْتِمَارَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'formulir'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab standar tanpa label klasik atau dialek.'
			]
		]
	},
	'msa-tashirah': {
		w: 'تأشيرة',
		d: 'L1501390',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَأْشِيرَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'visa'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab standar tanpa label klasik atau dialek.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi Wiktionary menyebut kata ini turunan dari akar ء ش ر.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema تَأْشِيرَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'formation',
				'd',
				'supports',
				'root P5920 L240581',
				'Wikidata mencatat akar ء ش ر untuk kata ini.'
			]
		]
	},
	'msa-jawaz-safar': {
		w: 'جواز_سفر',
		d: 'L1501190',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Frasa جَواز سَفَر tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'paspor'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab standar tanpa label klasik atau dialek.'
			],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi Wiktionary menyusunnya dari جَواز dan سَفَر.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Frasa جَواز سَفَر tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-wathiqah': {
		w: 'وثيقة',
		d: 'L1486479',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وَثِيقَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti dokumen tertulis.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian Arab standar tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Wiktionary mencatat jamak وَثَائِق.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema وَثِيقَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form وَثَائِقُ (plural)', 'Wikidata mencatat bentuk jamak وَثَائِقُ.']
		]
	},
	'msa-shahadah': {
		w: 'شهادة',
		d: 'L1501017',
		a: 'شهادة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَهَادَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', 'Wiktionary mencatat arti sertifikat dan ijazah.'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Sense sertifikat dan ijazah tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Wiktionary mencatat jamak salim شَهَادَات.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema شَهَادَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form شَهَادَاتٌ (plural)', 'Wikidata mencatat bentuk jamak شَهَادَاتٌ.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الشهادة, document sense',
				'Wasit mencatat makna dokumen resmi yang menyatakan seseorang meraih tingkat atau gelar pendidikan atau keahlian, dengan contoh ijazah menengah dan sertifikat keahlian.',
				'2026-12-08'
			]
		]
	},
	'msa-tawqi': {
		w: 'توقيع',
		d: 'L1496261',
		a: 'توقيع',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَوْقِيع tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun', "Wiktionary mencatat arti 'tanda tangan'."],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mengelompokkannya sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Sense tanda tangan berada di bagian Arab standar tanpa label.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Wiktionary mencatat jamak تَوْقِيعَات.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema تَوْقِيع tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Wikidata mencatat kategori nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'plural',
				'd',
				'supports',
				'form تَوْقِيعَاتٌ (plural)',
				'Wikidata mencatat bentuk jamak تَوْقِيعَاتٌ.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل التوقيع, sense 2',
				'Wasit mencatat makna orang menulis sendiri namanya pada sebuah dokumen dengan cara yang biasa ia pakai untuk menyatakan persetujuan, yaitu tanda tangan.',
				'2026-12-08'
			]
		]
	},
	'msa-unwan': {
		w: 'عنوان',
		d: 'L1496310',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L61798',
		a: 'عنوان',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema عُنْوَان tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti alamat dan judul tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema berada di bagian bahasa Arab standar tanpa label klasik atau dialek pada arti yang cocok.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak عَنَاوِين tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema عُنْوَان tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form عَنَاوِينُ (plural)', 'Bentuk jamak عَنَاوِينُ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry عُنْوَانٌ (root عنو), sense 1 [n30829]',
				'Lane mencatat عُنْوَانٌ sebagai judul atau tulisan di sampul sebuah buku atau tulisan, dan menambahkan keterangan tentang alamat surat. Hanya bagian glos “judul” yang didukung.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل العنوان',
				'Wasit mencatat العنوان sebagai petunjuk atas sesuatu, dengan contoh judul buku dan alamat tempat tinggal, serta judul berita.',
				'2026-12-08'
			]
		]
	},
	'msa-talab': {
		w: 'طلب',
		d: 'L1498998',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Nomina طَلَب tercatat di bagian bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Arti permohonan dan pengajuan tercatat.'
			],
			['wordClass', 'w', 'supports', 'Etymology 1.2 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Arti yang cocok tidak berlabel klasik, arkais atau dialek.'
			],
			['plural', 'w', 'supports', 'Etymology 1.2 > Noun, plural', 'Jamak طَلَبَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema طَلَب tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form طَلَبَاتٌ (plural)', 'Bentuk jamak طَلَبَاتٌ tercatat.']
		]
	},
	'msa-rukhsah': {
		w: 'رخصة',
		d: 'L1491838',
		a: 'رخصة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema رُخْصَة tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti izin dan lisensi tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti yang cocok tidak berlabel klasik, arkais atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak رُخَص tercatat sebagai jamak pertama.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema رُخْصَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form رُخَصٌ (plural)', 'Bentuk jamak رُخَصٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الرخصة, government permit sense',
				'Wasit mencatat makna izin yang diberikan pemerintah kepada pemegangnya untuk menjalankan suatu pekerjaan atau memakai sesuatu, misalnya izin membawa senjata dan izin mengemudi.',
				'2026-12-08'
			]
		]
	},
	'msa-huwiyyah': {
		w: 'هوية',
		d: 'L1496985',
		a: 'هوية',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema هُوِيَّة tercatat di bagian bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Arti identitas dan dokumen identitas tercatat.'
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Arti yang cocok tidak berlabel klasik, arkais atau dialek.'
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak هُوِيَّات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema هُوِيَّة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form هُوِيَّاتٌ (plural)', 'Bentuk jamak هُوِيَّاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الهُوِيّةُ (بضم الهاء)',
				'Wasit mencatat makna hakikat yang membedakan sesuatu dari yang lain, dan juga kartu identitas.',
				'2026-12-08'
			]
		]
	},
	'msa-faturah': {
		w: 'فاتورة',
		d: 'L1707955',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema فَاتُورَة tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti tagihan dan faktur tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti yang cocok tidak berlabel klasik, arkais atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak فَوَاتِير tercatat sebagai jamak pertama.'],
			[
				'formation',
				'w',
				'supports',
				'Etymology',
				'Etimologi menyebut kata ini pinjaman dari bahasa Italia.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema فَاتُورَة tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-imtihan': {
		w: 'امتحان',
		d: 'L1244509',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِمْتِحَان tercatat di bagian bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti ujian tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Arti yang cocok tidak berlabel klasik, arkais atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak اِمْتِحَانَات tercatat.'],
			[
				'arabic',
				'd',
				'supports',
				'form اِمْتِحَانٌ (singular)',
				'Leksem bahasa Arab untuk اِمْتِحَان tercatat, dengan lema berejaan alif wasla.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss examination',
				"Arti ujian tercatat sebagai glos 'examination'."
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form اِمْتِحَانَاتٌ (plural)', 'Bentuk jamak اِمْتِحَانَاتٌ tercatat.']
		]
	},
	'msa-manhaj': {
		w: 'منهج',
		d: 'L1491109',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَنْهَج tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti kurikulum dan metode tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Makna yang dipakai tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مَنَاهِج tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema مَنْهَج ada.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مَنَاهِجُ (plural)', 'Bentuk jamak مَنَاهِجُ tercatat.']
		]
	},
	'msa-muhadarah': {
		w: 'محاضرة',
		d: 'L1496467',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُحَاضَرَة tercatat sebagai nomina.'],
			['meaning', 'w', 'supports', 'Noun', "Arti kuliah atau ceramah tercatat sebagai 'lecture'."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', "Makna 'lecture' tidak berlabel klasik atau dialek."],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak salim مُحَاضَرَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema مُحَاضَرَة ada.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مُحَاضَرَاتٌ (plural)', 'Bentuk jamak مُحَاضَرَاتٌ tercatat.']
		]
	},
	'msa-wajib': {
		w: 'واجب',
		d: 'L1502283',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وَاجِب tercatat sebagai nomina.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti tugas dan pekerjaan rumah tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Makna tugas dan PR tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak وَاجِبَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema وَاجِب ada.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form وَاجِبَاتٌ (plural)', 'Bentuk jamak وَاجِبَاتٌ tercatat.']
		]
	},
	'msa-maktabah': {
		w: 'مكتبة',
		d: 'L6632',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَكْتَبَة tercatat sebagai nomina.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti perpustakaan dan toko buku tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Makna perpustakaan dan toko buku tidak berlabel khusus.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مَكْتَبَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema مَكْتَبَة ada.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss library; sense S2 gloss bookstore',
				'Glos library dan bookstore tercatat.'
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-wizarah': {
		w: 'وزارة',
		d: 'L1372790',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وِزَارَة tercatat sebagai nomina.'],
			['meaning', 'w', 'supports', 'Noun', 'Arti kementerian tercatat.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			['register', 'w', 'supports', 'Noun', 'Makna kementerian tidak berlabel arkais atau dialek.'],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak وِزَارَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema وِزَارَة ada.'],
			['meaning', 'd', 'supports', 'sense S1 gloss ministry', 'Glos ministry tercatat.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kategori leksikalnya nomina.'],
			[
				'register',
				'd',
				'supports',
				'language',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-baladiyyah': {
		w: 'بلدية',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1 > Noun', 'Lema بَلَدِيَّة tercatat sebagai nomina.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Arti munisipalitas dan dewan kota tercatat.'
			],
			['wordClass', 'w', 'supports', 'Etymology 1.1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1 > Noun',
				'Makna munisipalitas tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Etymology 1.1 > Noun, plural', 'Jamak salim بَلَدِيَّات tercatat.']
		]
	},
	'msa-sifarah': {
		w: 'سفارة',
		d: 'L1488462',
		a: 'سفارة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سِفَارَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema سِفَارَة tercatat di Wikidata.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Wiktionary mencatat arti kedutaan (embassy).'],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun',
				'Lema ada di bagian Arabic tanpa label klasik, arkais, atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak سِفَارَات tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'form F10 سِفَارَاتٌ (plural)',
				'Bentuk jamak سِفَارَاتٌ tercatat di Wikidata.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل السِّفارةُ (بكسر السين), sense 2',
				'Wasit mencatat السِّفارةُ sebagai pekerjaan duta, dan juga tempat kedudukannya, yaitu kedutaan.',
				'2026-12-08'
			]
		]
	},
	'msa-khidmah': {
		w: 'خدمة',
		d: 'L1375831',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema خِدْمَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema خِدْمَة tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				'Wiktionary mencatat arti service, cocok dengan layanan dan jasa.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss service',
				'Wikidata mencatat arti service, cocok dengan layanan dan jasa.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Arti layanan ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun, plural',
				'Jamak خِدْمَات tercatat di Wiktionary, beserta jamak lain خِدَم.'
			],
			[
				'plural',
				'd',
				'conflicts',
				'form F2 خَدَمَات (plural)',
				'Wikidata mencatat jamak dengan harakat berbeda, خَدَمَات.'
			]
		]
	},
	'msa-mawid': {
		w: 'موعد',
		d: 'L1477646',
		a: 'موعد',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَوْعِد tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema مَوْعِد tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, senses 2-3',
				'Wiktionary mencatat arti waktu yang ditetapkan dan janji temu.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, senses 2-3',
				'Arti yang dipakai ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَوْعِدُ, sense 2',
				'Wasit mencatat المَوْعِدُ sebagai waktu janji, di samping makna perjanjian dan tempat janji. Hanya bagian glos “waktu yang ditetapkan” yang didukung.',
				'2026-12-08'
			]
		]
	},
	'msa-iqtisad': {
		w: 'اقتصاد',
		d: 'L1376628',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِقْتِصَاد tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'form F1 اِقْتِصَاد (singular)',
				'Wikidata mencatat bentuk اِقْتِصَاد; lemanya ditulis dengan alif wasla.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun, senses 3-4',
				'Wiktionary mencatat arti ekonomi dan ilmu ekonomi.'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss economics',
				'Wikidata hanya mencatat arti ilmu ekonomi.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, senses 3-4',
				'Arti ekonomi ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-sharikah': {
		w: 'شركة',
		d: 'L1166150',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema شَرِكَة tercatat di Wiktionary, dengan varian شِرْكَة.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema شَرِكَة tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				'Wiktionary mencatat arti perusahaan (company).'
			],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss company, corporation',
				'Wikidata mencatat arti perusahaan (company, corporation).'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Arti perusahaan ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun, plural',
				'Jamak شَرِكَات tercatat di Wiktionary, juga varian شِرْكَات.'
			],
			[
				'plural',
				'd',
				'supports',
				'form F2 شَرِكَات (plural)',
				'Bentuk jamak شَرِكَات tercatat di Wikidata.'
			]
		]
	},
	'msa-tijarah': {
		w: 'تجارة',
		d: 'L1499088',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ut0.xml#L1722',
		a: 'تجارة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تِجَارَة tercatat di Wiktionary.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema تِجَارَة tercatat di Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				'Wiktionary mencatat arti perdagangan (commerce).'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Wiktionary mencatatnya sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Wikidata mencatat kategori leksikal nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Arti perdagangan ada di bagian Arabic tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak تِجَارَات tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'form F10 تِجَارَاتٌ (plural)',
				'Bentuk jamak تِجَارَاتٌ tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry تِجَارَةٌ, sense 1 [n3782]',
				'Lane mencatat تِجَارَةٌ sebagai perdagangan, jual beli untuk mencari laba.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل التِّجارةُ',
				'Wasit mendefinisikan التِّجارةُ sebagai kumpulan kegiatan yang bertujuan memperdagangkan barang di dalam atau luar negeri.',
				'2026-12-08'
			]
		]
	},
	'msa-sir': {
		w: 'سعر',
		d: 'L1484784',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L21643',
		a: 'سعر',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema سِعْر tercatat dengan harakat yang sama.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				"Arti 'harga' tercatat sebagai makna pertama."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				"Makna 'harga' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak أَسْعَار tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab سِعْر tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form أَسْعَارٌ (plural)', 'Bentuk jamak أَسْعَارٌ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry سِعْرٌ (n19802) [n19802]',
				'Lane mencatat سِعْرٌ sebagai harga berlaku suatu barang saat dijual.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل السِّعْرُ (بكسر السين)',
				'Wasit mencatat السِّعْرُ sebagai harga yang menjadi dasar transaksi suatu barang.',
				'2026-12-08'
			]
		]
	},
	'msa-ribh': {
		w: 'ربح',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Lema رِبْح tercatat (bersama varian رَبَح).'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2 > Noun, sense 2',
				"Arti 'laba, keuntungan' tercatat sebagai 'profit'."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.2 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2 > Noun, sense 2',
				"Makna 'profit' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1.2 > Noun, plural', 'Jamak أَرْبَاح tercatat.']
		]
	},
	'msa-khasarah': {
		w: 'خسارة',
		d: 'L1496121',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema خَسَارَة tercatat dengan harakat yang sama.'],
			['meaning', 'w', 'supports', 'Noun, sense 2', "Arti 'kerugian' tercatat sebagai 'loss'."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				"Makna 'loss' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			[
				'plural',
				'w',
				'supports',
				'Noun, plural',
				'Jamak خَسَائِر tercatat, di samping jamak salim خَسَارَات.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab خَسَارَة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-ratib': {
		w: 'راتب',
		d: 'L1502147',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L8189',
		a: 'راتب',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema رَاتِب tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'gaji, upah' tercatat sebagai 'salary, pay, wages'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'gaji' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak رَوَاتِب tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab رَاتِب tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form رَوَاتِبُ (plural)', 'Bentuk jamak رَوَاتِبُ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry رَاتِبٌ, sense b2 [n14669]',
				'Lane mencatat pada bahasa modern bahwa رَاتِبٌ berarti pensiun tetap, gaji, dan tunjangan. Hanya bagian glos “gaji” yang didukung.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الراتِبُ',
				'Wasit mendefinisikan الراتِبُ sebagai bayaran yang diterima karyawan atas pekerjaannya untuk jangka waktu tertentu.',
				'2026-12-08'
			]
		]
	},
	'msa-wazifah': {
		w: 'وظيفة',
		d: 'L1491087',
		a: 'وظيفة',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وَظِيفَة tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'pekerjaan' dan 'jabatan' tercatat sebagai 'job' dan 'office'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'job' dan 'office' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak وَظَائِف tercatat, di samping وُظُف.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab وَظِيفَة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form وَظَائِفُ (plural)', 'Bentuk jamak وَظَائِفُ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الوَظِيفَةُ, sense 3',
				'Wasit mencatat الوَظِيفَةُ juga bermakna jabatan dan tugas pelayanan yang ditentukan. Hanya bagian glos “jabatan” yang didukung.',
				'2026-12-08'
			]
		]
	},
	'msa-aqd': {
		w: 'عقد',
		d: 'L1496987',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L43455',
		a: 'عقد',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.4 > Noun',
				'Lema عَقْد tercatat dengan harakat yang sama.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.4 > Noun, sense 3',
				"Arti 'kontrak, perjanjian' tercatat sebagai 'contract, covenant, compact'."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.4 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.4 > Noun, sense 3',
				"Makna 'contract' berada di bagian Arab baku tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1.4 > Noun, plural', 'Jamak عُقُود tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab عَقْد tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem adalah nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form عُقُودٌ (plural)', 'Bentuk jamak عُقُودٌ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry عَقْدٌ, sense b4 [n29876]',
				'Lane mencatat عَقْدٌ bermakna kontrak, perjanjian, kovenan, atau persetujuan.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل العَقْدُ',
				'Wasit mencatat العَقْدُ sebagai perjanjian dan kesepakatan dua pihak yang mengikat, seperti akad jual beli dan nikah.',
				'2026-12-08'
			]
		]
	},
	'msa-istithmar': {
		w: 'استثمار',
		d: 'L1501176',
		a: 'استثمار',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِسْتِثْمَار tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				"Wiktionary mencatat arti 'investment' yang sesuai dengan 'investasi'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Lema berada di bagian Arabic standar tanpa label klasik atau dialek.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun, plural',
				'Jamak اِسْتِثْمَارَات (jamak salim muannats) tercatat.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema اِسْتِثْمَار tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form اِسْتِثْمَارَاتٌ (plural)', 'Bentuk jamak اِسْتِثْمَارَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الاستثمارُ',
				'Wasit mendefinisikan الاستثمارُ sebagai penggunaan dana dalam produksi, langsung atau lewat pembelian saham dan obligasi, yaitu investasi.',
				'2026-12-08'
			]
		]
	},
	'msa-mizaniyyah': {
		w: 'ميزانية',
		d: 'L1502274',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مِيزَانِيَّة tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat arti 'budget' yang sesuai dengan 'anggaran'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Lema berada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مِيزَانِيَّات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مِيزَانِيَّة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مِيزَانِيَّاتٌ (plural)', 'Bentuk jamak مِيزَانِيَّاتٌ tercatat.']
		]
	},
	'msa-amil-client': {
		w: 'عميل',
		d: 'L1497000',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema عَمِيل tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat arti 'client, customer' yang sesuai dengan 'pelanggan, klien'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'pelanggan' berada di bagian Arabic tanpa label klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak عُمَلَاء tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema عَمِيل tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form عُمَلَاءُ (plural)', 'Bentuk jamak عُمَلَاءُ tercatat.']
		]
	},
	'msa-daribah': {
		w: 'ضريبة',
		d: 'L1478468',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_D0.xml#L5891',
		a: 'ضريبة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema ضَرِيبَة tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat arti 'tax' yang sesuai dengan 'pajak'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Lema berada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak ضَرَائِب tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema ضَرِيبَة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form ضَرَائِبُ (plural)', 'Bentuk jamak ضَرَائِبُ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry ضَرِيبَةٌ, sense b4 [n25704]',
				'Lane mencatat ضَرِيبَةٌ sebagai pungutan yang dikenakan, misalnya pajak kepala atau pajak tanah.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الضَّرِيبة',
				'Wasit mencatat makna pungutan yang diwajibkan negara atas kekayaan, pekerjaan dan penghasilan, dengan contoh pajak penjualan dan pajak penghasilan.',
				'2026-12-08'
			]
		]
	},
	'msa-mihnah': {
		w: 'مهنة',
		d: 'L1488644',
		a: 'مهنة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مِهْنَة tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat arti 'profession' yang sesuai dengan 'profesi'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Lema berada di bagian Arabic tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مِهَن tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Arab dengan lema مِهْنَة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab (Q13955) tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مِهَنٌ (plural)', 'Bentuk jamak مِهَنٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المِهْنة',
				'Wasit mencatat makna pekerjaan yang menuntut keahlian, keterampilan dan ketangkasan dalam menjalankannya.',
				'2026-12-08'
			]
		]
	},
	'msa-irad': {
		w: 'إيراد',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema إِيرَاد tercatat dengan harakat yang sama.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 4',
				"Wiktionary mencatat arti 'income, revenue' yang sesuai dengan 'pendapatan, penerimaan'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini dicatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 4',
				"Arti 'pendapatan' berada di bagian Arabic tanpa label klasik atau dialek."
			]
		]
	},
	'msa-taklifah': {
		w: 'تكلفة',
		d: 'L1486677',
		a: 'تكلفة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَكْلِفَة tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				"Wiktionary mencatat makna 'cost' yang sepadan dengan 'biaya'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				"Makna 'cost' tidak diberi label klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak تَكْلِفَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema تَكْلِفَة dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form تَكْلِفَاتٌ (plural)', 'Bentuk jamak تَكْلِفَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل التَّكْلِفَة, sense 2',
				"Wasit mencatat makna 'apa yang dikeluarkan untuk membuat atau mengerjakan sesuatu tanpa memperhitungkan laba', yaitu biaya pokok.",
				'2026-12-08'
			]
		]
	},
	'msa-masna': {
		w: 'مصنع',
		d: 'L1479011',
		a: 'مصنع',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema مَصْنَع tercatat di bagian bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				"Wiktionary mencatat makna 'factory; plant' yang sepadan dengan 'pabrik'."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				"Makna 'factory' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak مَصَانِع tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema مَصْنَع dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مَصَانِعُ (plural)', 'Bentuk jamak مَصَانِعُ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَصْنَع, sense 1',
				'Wasit mencatat makna tempat yang digunakan untuk menjalankan satu atau berbagai industri, yaitu pabrik.',
				'2026-12-08'
			]
		]
	},
	'msa-marad': {
		w: 'مرض',
		d: 'L1478406',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/um0.xml#L5652',
		a: 'مرض',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.3 > Noun',
				'Lema مَرَض tercatat sebagai nomina bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.3 > Noun, sense 2',
				"Wiktionary mencatat makna 'disease, sickness, illness' yang sepadan dengan 'penyakit'."
			],
			['wordClass', 'w', 'supports', 'Etymology 1.3 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.3 > Noun, sense 2',
				"Makna 'disease' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1.3 > Noun, plural', 'Jamak أَمْرَاض tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema مَرَض dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form أَمْرَاضٌ (plural)', 'Bentuk jamak أَمْرَاضٌ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry مَرَضٌ, sense 1 [n38484]',
				'Lane mencatat مَرَضٌ sebagai penyakit atau gangguan, lawan dari kesehatan.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَرَض',
				'Wasit mencatat المَرَض sebagai segala hal yang membuat makhluk hidup keluar dari batas sehat dan seimbang, antara lain karena penyakit.',
				'2026-12-08'
			]
		]
	},
	'msa-dawa': {
		w: 'دواء',
		d: 'L1501788',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ud0.xml#L26865',
		a: 'دواء',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema دَوَاء tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat makna 'medicine, remedy' yang sepadan dengan 'obat'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'obat' hanya berlabel topik kedokteran, bukan klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak أَدْوِيَة tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema دَوَاء dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form أَدْوِيَةٌ (plural)', 'Bentuk jamak أَدْوِيَةٌ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry دَوَآءٌ, sense 1 [n13518]',
				'Lane mencatat دَوَآءٌ dengan makna obat atau penawar, dan menyebutnya bentuk yang paling umum dikenal.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الدَّواء',
				'Wasit mendefinisikan الدَّواء sebagai sesuatu yang dipakai untuk berobat dan mengobati.',
				'2026-12-08'
			]
		]
	},
	'msa-saydaliyyah': {
		w: 'صيدلية',
		d: 'L1512878',
		a: 'صيدلية',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema صَيْدَلِيَّة tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Wiktionary mencatat makna 'pharmacy, drugstore' yang sepadan dengan 'apotek'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'apotek' hanya berlabel topik farmasi, bukan klasik atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak صَيْدَلِيَّات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema صَيْدَلِيَّة dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form صَيْدَلِيَّاتٌ (plural)', 'Bentuk jamak صَيْدَلِيَّاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الصَّيْدَلِية',
				'Wasit mencatat makna tempat apoteker bekerja dan menyimpan obat serta bahan racikan, yaitu apotek.',
				'2026-12-08'
			]
		]
	},
	'msa-iyadah': {
		w: 'عيادة',
		d: 'L1501494',
		a: 'عيادة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema عِيَادَة tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 3',
				"Wiktionary mencatat makna 'clinic' yang sepadan dengan 'klinik'."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 3',
				"Makna 'clinic' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak عِيَادَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem Wikidata berlema عِيَادَة dalam bahasa Arab.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form عِيَادَاتٌ (plural)', 'Bentuk jamak عِيَادَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل العِيادة',
				'Wasit mencatat makna tempat yang disediakan dokter untuk memeriksa pasiennya, yaitu klinik.',
				'2026-12-08'
			]
		]
	},
	'msa-marid-patient': {
		w: 'مريض',
		d: 'L1490967',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَرِيض tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', "Makna 'pasien' tercatat untuk nomina ini."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'pasien' tidak berlabel klasik, arkais, atau dialek."
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema مَرِيض tercatat di Wikidata.'],
			[
				'wordClass',
				'd',
				'conflicts',
				'lexical category adjective',
				'Wikidata mencatat kata ini sebagai adjektiva, bukan nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-ilaj': {
		w: 'علاج',
		d: 'L1247691',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema عِلَاج tercatat.'],
			['meaning', 'w', 'supports', 'Noun, senses 3-4', "Makna 'pengobatan' dan 'terapi' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Noun, senses 3-4',
				'Makna yang cocok tidak berlabel klasik, arkais, atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema عِلَاج tercatat di Wikidata.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss remedy, cure',
				"Wikidata mencatat makna 'remedy, cure' yang dekat dengan 'pengobatan'."
			],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-liqah': {
		w: 'لقاح',
		d: 'L1502585',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema لِقَاح tercatat sebagai salah satu bentuk kepala.'
			],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun, sense 2', "Makna 'vaksin' tercatat."],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 2',
				"Makna 'vaksin' tidak berlabel klasik, arkais, atau dialek."
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1 > Noun, plural',
				'Jamak sālim muannats لِقَاحَات tercatat.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Lema لِقَاح tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form لِقَاحَاتٌ (plural)', 'Bentuk jamak لِقَاحَاتٌ tercatat.']
		]
	},
	'msa-tadhkirah': {
		w: 'تذكرة',
		d: 'L1496500',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَذْكِرَة tercatat.'],
			['meaning', 'w', 'supports', 'Noun, sense 4', "Makna 'tiket' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 4',
				"Makna 'tiket' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak taksir تَذَاكِر tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema تَذْكِرَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'plural',
				'd',
				'conflicts',
				'form تَذْكِرَاتٌ (plural)',
				'Wikidata hanya mencatat jamak تَذْكِرَات, bukan تَذَاكِر.'
			]
		]
	},
	'msa-rihlah': {
		w: 'رحلة',
		d: 'L1477583',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L15637',
		a: 'رحلة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1 > Noun', 'Lema رِحْلَة tercatat.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun, senses 1-2',
				"Makna 'perjalanan' tercatat."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, senses 1-2',
				"Makna 'perjalanan' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak sālim رِحْلَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema رِحْلَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form رِحْلَاتٌ (plural)', 'Bentuk jamak رِحْلَاتٌ tercatat.'],
			[
				'meaning',
				'l',
				'supports',
				'entry رِحْلَةٌ, sense b2 [n15054]',
				'Lane mencatat رِحْلَةٌ (berkasrah) dengan makna kepergian atau perjalanan.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الرِّحلة (kasra form), sense 1',
				'Wasit mencatat الرِّحلة berkasrah sebagai perpindahan dan perjalanan, serta buku catatan perjalanan seorang pengembara.',
				'2026-12-08'
			]
		]
	},
	'msa-markabah': {
		w: 'مركبة',
		d: 'L1479256',
		a: 'مركبة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مَرْكَبَة tercatat.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', "Makna 'kendaraan' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				"Makna 'kendaraan' tidak berlabel klasik, arkais, atau dialek."
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak sālim مَرْكَبَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema مَرْكَبَة tercatat di Wikidata.'],
			['wordClass', 'd', 'supports', 'lexical category noun', 'Kelas kata nomina tercatat.'],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Lema berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مَرْكَبَاتٌ (plural)', 'Bentuk jamak مَرْكَبَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المَرْكبة',
				"Makna 'kendaraan' tercatat untuk entri ini sebagai sesuatu yang disiapkan untuk ditunggangi, seperti mobil, bus, pesawat atau pesawat ruang angkasa.",
				'2026-12-08'
			]
		]
	},
	'msa-saiq': {
		w: 'سائق',
		d: 'L1507502',
		a: 'سائق',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سَائِق tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun, sense 2', "Makna 'pengemudi' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna pengemudi tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak سَائِقُونَ tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem nomina سَائِق tercatat di Wikidata.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form سَائِقُونَ (plural)', 'Bentuk jamak سَائِقُونَ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل السّائِقُ',
				'Makna orang yang mengemudikan mobil atau kereta api tercatat untuk entri ini.',
				'2026-12-08'
			]
		]
	},
	'msa-rakib': {
		w: 'راكب',
		d: 'L1502907',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema رَاكِب tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', "Makna 'penumpang' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna penumpang tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak رُكَّاب tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem nomina رَاكِب tercatat di Wikidata.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mina': {
		w: 'ميناء',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema مِينَاء tercatat sebagai nomina bahasa Arab.'
			],
			['meaning', 'w', 'supports', 'Etymology 1 > Noun, sense 1', "Makna 'pelabuhan' tercatat."],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				'Makna pelabuhan tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak مَوَانِئ tercatat.']
		]
	},
	'msa-waqud': {
		w: 'وقود',
		d: 'L1484328',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uw0.xml#L11932',
		a: 'وقود',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema وَقُود tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', "Makna 'bahan bakar' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna bahan bakar tidak berlabel klasik atau dialek.'
			],
			['arabic', 'd', 'supports', 'lemma', 'Leksem nomina وَقُود tercatat di Wikidata.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry وَقُودٌ, sense 1 [n42222]',
				'Lane mencatat makna kayu bakar, dan menyebut juga makna bahan apa pun untuk menyalakan api.',
				'2026-12-08'
			],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل الوَقُودُ, sense 2',
				'Makna bahan apa pun yang menghasilkan energi panas ketika dibakar tercatat untuk entri ini.',
				'2026-12-08'
			]
		]
	},
	'msa-sihafah': {
		w: 'صحافة',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema صِحَافَة tercatat, dengan varian صَحَافَة.'],
			['meaning', 'w', 'supports', 'Noun, senses 1–2', "Makna 'jurnalisme' dan 'pers' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, senses 1–2',
				'Kedua makna tidak berlabel klasik atau dialek.'
			]
		]
	},
	'msa-hukumah': {
		w: 'حكومة',
		d: 'L406413',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حُكُومَة tercatat sebagai nomina bahasa Arab.'],
			['meaning', 'w', 'supports', 'Noun, sense 2', "Makna 'pemerintah' tercatat."],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna pemerintah tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak حُكُومَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem nomina حُكُومَة tercatat di Wikidata.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S1 gloss government',
				"Makna 'pemerintah' tercatat lewat glos government."
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-intikhab': {
		w: 'انتخاب',
		d: 'L1501898',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema اِنْتِخَاب tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'pemilihan' (pemilu) tercatat sebagai election."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Lema berada di bagian bahasa Arab standar tanpa label klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak اِنْتِخَابَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema اِنْتِخَاب tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form اِنْتِخَابَاتٌ (plural)', 'Bentuk jamak اِنْتِخَابَاتٌ tercatat.']
		]
	},
	'msa-biah': {
		w: 'بيئة',
		d: 'L1486119',
		a: 'بيئة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema بِيئَة tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'lingkungan' tercatat sebagai natural environment dan milieu."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna yang cocok tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak بِيئَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema بِيئَة tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form بِيئَاتٌ (plural)', 'Bentuk jamak بِيئَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل البِيئةُ, sense 3',
				'Makna segala sesuatu yang mengelilingi manusia dan memengaruhinya tercatat, termasuk lingkungan alam, sosial dan politik.',
				'2026-12-08'
			]
		]
	},
	'msa-talawwuth': {
		w: 'تلوث',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Lema تَلَوُّث tercatat sebagai nomina bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2 > Noun, subsense 1.1',
				"Arti 'pencemaran' tercatat sebagai pollution."
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.2 > Noun',
				'Kata ini tercatat sebagai nomina (masdar).'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2 > Noun, subsense 1.1',
				'Makna pollution tidak berlabel klasik atau dialek.'
			]
		]
	},
	'msa-munakh': {
		w: 'مناخ',
		d: 'L1499155',
		a: 'مناخ',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1 > Noun',
				'Lema مُنَاخ tercatat di bagian bahasa Arab.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				"Arti 'iklim' tercatat sebagai climate."
			],
			['wordClass', 'w', 'supports', 'Etymology 1 > Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1 > Noun, sense 1',
				'Makna climate hanya berlabel bidang meteorologi, bukan klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Etymology 1 > Noun, plural', 'Jamak مُنَاخَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema مُنَاخ tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مُنَاخَاتٌ (plural)', 'Bentuk jamak مُنَاخَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المُناخُ, sense under مُناخُ البلادِ',
				'Makna keadaan cuaca suatu negeri sepanjang tahun tercatat, yaitu iklim, lewat ungkapan muna al-bilad.',
				'2026-12-08'
			]
		]
	},
	'msa-tajribah': {
		w: 'تجربة',
		d: 'L52284',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تَجْرِبَة tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 2',
				"Arti 'percobaan' dan 'eksperimen' tercatat sebagai trial dan experiment."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna percobaan tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak تَجَارِب tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema تَجْرِبَة tercatat.'],
			[
				'meaning',
				'd',
				'supports',
				'sense S2 gloss إجراء علمي',
				'Makna eksperimen ilmiah tercatat pada sense S2.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			]
		]
	},
	'msa-mukhtabar': {
		w: 'مختبر',
		d: 'L1477387',
		a: 'مختبر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema مُخْتَبَر tercatat di bagian bahasa Arab.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				"Arti 'laboratorium' tercatat sebagai laboratory."
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna laboratory tidak berlabel klasik atau dialek.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak مُخْتَبَرَات tercatat.'],
			['arabic', 'd', 'supports', 'lemma', 'Leksem bahasa Arab dengan lema مُخْتَبَر tercatat.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal tercatat sebagai nomina.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa anotasi dialek atau arkais.'
			],
			['plural', 'd', 'supports', 'form مُخْتَبَرَاتٌ (plural)', 'Bentuk jamak مُخْتَبَرَاتٌ tercatat.'],
			[
				'meaning',
				'a',
				'supports',
				'المعجم الوسيط, مدخل المُخْتَبَرُ',
				'Makna tempat dilakukannya percobaan ilmiah tercatat, serta tempat analisis medis dan pencitraan diagnostik.',
				'2026-12-08'
			]
		]
	},
	'msa-fayrus': {
		w: 'فيروس',
		d: 'L1488754',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema فَيْرُوس tercatat sebagai nomina bahasa Arab.'],
			['arabic', 'd', 'supports', 'lemma', 'Lema فَيْرُوس tercatat di leksem Wikidata.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna virus dalam bidang kedokteran tercatat sebagai arti pertama.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kata ini tercatat sebagai nomina.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category noun',
				'Kategori leksikal leksem ini adalah nomina.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Lema ada di bagian bahasa Arab baku tanpa label klasik atau dialek.'
			],
			[
				'register',
				'd',
				'supports',
				'language Q13955',
				'Leksem berbahasa Arab tanpa catatan dialek atau arkais.'
			],
			['plural', 'w', 'supports', 'Noun, plural', 'Jamak فَيْرُوسَات (jamak muannas salim) tercatat.'],
			[
				'plural',
				'd',
				'supports',
				'form فَيْرُوسَاتٌ (plural)',
				'Bentuk jamak فَيْرُوسَاتٌ tercatat di leksem Wikidata.'
			]
		]
	}
};

const wiktionaryUrl = (title: string) => `https://en.wiktionary.org/wiki/${title}`;
const wikidataUrl = (lexeme: string) => `https://www.wikidata.org/wiki/Lexeme:${lexeme}`;
const academyUrl = (word: string) =>
	`https://www.arabicacademy.gov.eg/ar/محرك-البحث/${word}?exact_search=true`;

function claimUrl(entry: Entry, source: Row[1]): string {
	switch (source) {
		case 'w':
			return wiktionaryUrl(entry.w);
		case 'd':
			return wikidataUrl(entry.d ?? '');
		case 'l':
			return entry.l ?? '';
		case 'a':
			return academyUrl(entry.a ?? '');
	}
}

const SECTION_PREFIX = {
	w: 'Arabic > ',
	l: 'Lane > ',
	a: 'Arabic Academy of Cairo > '
};

/** The claim-level audit for an MSA entry id such as `msa-kitab`, or undefined when none exists. */
export function msaClaimAudit(id: string): ResearchAudit | undefined {
	const entry = entries[id];
	// Every result was not_found: there is nothing to show, and an empty audit is invalid.
	if (!entry?.rows.length) return undefined;
	return {
		status: entry.verified ? 'research_verified' : 'partial',
		claims: entry.rows.map(([field, source, outcome, section, assertion, checkedOn]) => ({
			field,
			assertion,
			sourceUrl: claimUrl(entry, source),
			section: `${source === 'd' ? `Lexeme ${entry.d} > ` : SECTION_PREFIX[source]}${section}`,
			checkedOn: checkedOn ?? CHECKED_ON,
			outcome
		}))
	};
}

/** The specific entry pages the audit used, to list as sources for the item. */
export function msaClaimAuditSources(id: string): string[] {
	const entry = entries[id];
	if (!entry) return [];
	const urls = entry.d ? [wiktionaryUrl(entry.w), wikidataUrl(entry.d)] : [wiktionaryUrl(entry.w)];
	// A second meaning witness is listed only when a claim actually rests on it.
	if (entry.l && entry.rows.some((row) => row[1] === 'l')) urls.push(entry.l);
	if (entry.a && entry.rows.some((row) => row[1] === 'a')) urls.push(academyUrl(entry.a));
	return urls;
}
