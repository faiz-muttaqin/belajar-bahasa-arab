import type { ResearchAudit, ResearchField } from '#lib/domain/research/evidence.js';

/**
 * KB-03 claim audit of the thematic MSA vocabulary added on {CHECKED_ON}: numbers, colours, body parts,
 * animals, hobbies and sport, days and months, and shopping.
 *
 * Same method as msa-claim-audits.ts (LM-02) with four possible upstreams per field: English
 * Wiktionary (`w`; kaikki.org is the same upstream), Wikidata Lexemes (`d`), Lane's Lexicon at the
 * pinned Alpheios commit (`l`, CC BY-SA 3.0 US) and al-Mu‘jam al-Wasīṭ of the Arabic Academy of Cairo
 * (`a`; copyright status unknown, used as evidence only, so its claims state only what the entry
 * records and never restate the definition). A Sonnet collector judged each source, a second Sonnet
 * pass re-judged every claim independently and a third tried to refute each promotion. All three are
 * model checks, not a teacher review. `not_found` results, notes and the reviewers' verdicts are kept in
 * data/research/msa-thematic-claim-audit-2026-12-10.json.
 *
 * `verified` marks entries whose every displayed field has two independent supporting upstreams, no
 * confirmed conflict and every part of the Indonesian gloss backed by two sources.
 * See docs/research/2026-12-10-msa-thematic-vocabulary-audit.md.
 */
const CHECKED_ON = '2026-12-10';

type Source = 'w' | 'd' | 'l' | 'a';
type Row = readonly [
	field: ResearchField,
	source: Source,
	outcome: 'supports' | 'conflicts',
	section: string,
	assertion: string
];
/** `l` is the full URL of one Lane entry; `a` is the bare headword in the Academy search URL. */
type Entry = {
	w?: string;
	d?: string;
	l?: string;
	a?: string;
	verified?: true;
	rows: readonly Row[];
};

const entries: Readonly<Record<string, Entry>> = {
	'msa-sifr': {
		w: 'صفر',
		d: 'L12607',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_S0.xml#L15623',
		a: 'صفر',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 5, Numeral, head template',
				'Lema صِفْر tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L12607',
				'Leksem Arab dengan lema صِفْر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n24458', 'Lane memuat entri untuk lema صِفْر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الصِّفْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 5, Numeral, sense 1',
				'Makna “nol” tercatat di Wiktionary.'
			],
			['meaning', 'd', 'supports', 'Lexeme L12607, sense 1', 'Makna “nol” tercatat di Wikidata.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n24458, arithmetical notation sense',
				'Lane mencatat makna “nol” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الصِّفْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “nol” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 5, Numeral',
				'Kelas kata bilangan tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 5, Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الصِّفْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-wahid': {
		w: 'واحد',
		d: 'L7891',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uw0.xml#L3806',
		a: 'واحد',
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema وَاحِد tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L7891',
				'Leksem Arab dengan lema وَاحِد tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n41742', 'Lane memuat entri untuk lema وَاحِد.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الواحِدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “satu” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'Lexeme L7891, sense 1', 'Makna “satu” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n41742', 'Lane mencatat makna “satu” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الواحِدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “satu” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الواحِدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-ithnan': {
		w: 'اثنان',
		d: 'L43471',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uv0.xml#L8874',
		a: 'اثنان',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema اِثْنَان tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43471',
				'Leksem Arab dengan lema اِثْنَان tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n4780', 'Lane memuat entri untuk lema اِثْنَان.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الاثْنانِ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “dua” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'Lexeme L43471, sense 1', 'Makna “dua” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n4780', 'Lane mencatat makna “dua” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الاثْنانِ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “dua” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L43471',
				'Kategori leksikal bilangan tercatat di Wikidata.'
			],
			['wordClass', 'l', 'supports', 'entry n4780', 'Lane menyebut lema ini sebagai bilangan.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الاثْنانِ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-thalathah': {
		w: 'ثلاثة',
		d: 'L43472',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uv0.xml#L5959',
		a: 'ثلاثة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema ثَلَاثَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43472',
				'Leksem Arab dengan lema ثَلَاثَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n4629', 'Lane memuat entri untuk lema ثَلَاثَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الثَّلاثةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “tiga” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'Lexeme L43472, sense 1', 'Makna “tiga” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n4629', 'Lane mencatat makna “tiga” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الثَّلاثةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “tiga” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			['wordClass', 'l', 'supports', 'entry n4629', 'Lane menyebut lema ini sebagai bilangan.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الثَّلاثةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-arbaah': {
		w: 'أربعة',
		d: 'L43473',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L6574',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Numeral, head template',
				'Lema أَرْبَعَة tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43473',
				'Leksem Arab dengan lema أَرْبَعَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n14555', 'Lane memuat entri untuk lema أَرْبَعَة.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Numeral, sense 1',
				'Makna “empat” tercatat di Wiktionary.'
			],
			['meaning', 'd', 'supports', 'Lexeme L43473, sense 1', 'Makna “empat” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n14555', 'Lane mencatat makna “empat” untuk lema ini.'],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Numeral',
				'Kelas kata bilangan tercatat di Wiktionary.'
			],
			['wordClass', 'l', 'supports', 'entry n14555', 'Lane menyebut lema ini sebagai bilangan.'],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-khamsah': {
		w: 'خمسة',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ux0.xml#L31335',
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema خَمْسَة tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n11503', 'Lane memuat entri untuk lema خَمْسَة.'],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “lima” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n11503', 'Lane mencatat makna “lima” untuk lema ini.'],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-sittah': {
		w: 'ستة',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L5792',
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema سِتَّة tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n18849', 'Lane memuat entri untuk lema سِتَّة.'],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “enam” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n18849', 'Lane mencatat makna “enam” untuk lema ini.'],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-sabaa': {
		w: 'سبعة',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L4072',
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema سَبْعَة tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n18752', 'Lane memuat entri untuk lema سَبْعَة.'],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “tujuh” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n18752', 'Lane mencatat makna “tujuh” untuk lema ini.'],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-thamaniyah': {
		w: 'ثمانية',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uv0.xml#L7815',
		a: 'ثمانية',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema ثَمَانِيَة tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n4733', 'Lane memuat entri untuk lema ثَمَانِيَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الثَّمانيةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “delapan” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n4733', 'Lane mencatat makna “delapan” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الثَّمانيةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “delapan” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			['wordClass', 'l', 'supports', 'entry n4733', 'Lane menyebut lema ini sebagai bilangan.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الثَّمانيةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-tisah': {
		w: 'تسعة',
		d: 'L43478',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ut0.xml#L4171',
		a: 'تسعة',
		rows: [
			['arabic', 'w', 'supports', 'Numeral, head template', 'Lema تِسْعَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43478',
				'Leksem Arab dengan lema تِسْعَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3935', 'Lane memuat entri untuk lema تِسْعَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل التِّسْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “sembilan” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L43478, sense 1',
				'Makna “sembilan” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n3935', 'Lane mencatat makna “sembilan” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل التِّسْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “sembilan” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل التِّسْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-asharah': {
		w: 'عشرة',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L30026',
		a: 'عشرة',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Numeral', 'Lema عَشَرَة tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n29198', 'Lane memuat entri untuk lema عَشَرَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل العَشَرةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Numeral, sense 1',
				'Makna “sepuluh” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n29198', 'Lane mencatat makna “sepuluh” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل العَشَرةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “sepuluh” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Numeral',
				'Kelas kata bilangan tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل العَشَرةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-ishrun': {
		w: 'عشرون',
		d: 'L43469',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L30162',
		a: 'عشرون',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Numeral', 'Lema عِشْرُونَ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43469',
				'Leksem Arab dengan lema عِشْرُونَ tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n29201', 'Lane memuat entri untuk lema عِشْرُونَ.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل العِشْرُونَ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “dua puluh” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L43469, sense 1',
				'Makna “dua puluh” tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n29201',
				'Lane mencatat makna “dua puluh” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل العِشْرُونَ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “dua puluh” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L43469',
				'Kategori leksikal bilangan tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل العِشْرُونَ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-alf': {
		w: 'ألف',
		d: 'L1471730',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_A0.xml#L20340',
		a: 'ألف',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 2, Numeral', 'Lema أَلْف tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1471730',
				'Leksem Arab dengan lema أَلْف tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n1063', 'Lane memuat entri untuk lema أَلْف.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَلْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 2, Numeral, sense 1',
				'Makna “seribu” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1471730, sense 1',
				'Makna “seribu” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n1063', 'Lane mencatat makna “seribu” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَلْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “seribu” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 2, Numeral',
				'Kelas kata bilangan tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 2, Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَلْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 2, Numeral head',
				'Jamak آلَاف tercatat di Wiktionary.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1471730, forms',
				'Bentuk jamak آلَاف tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n1063', 'Lane mencatat bentuk jamak آلَاف.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الأَلْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak آلَاف untuk lema ini.'
			]
		]
	},
	'msa-milyun': {
		w: 'مليون',
		a: 'مليون',
		rows: [
			['arabic', 'w', 'supports', 'Numeral', 'Lema مِلْيُون tercatat di Wiktionary.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المِلْيُونُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Numeral, sense 1', 'Makna “sejuta” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المِلْيُونُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “sejuta” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Numeral', 'Kelas kata bilangan tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Numeral, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المِلْيُونُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Numeral head', 'Jamak مَلَايِين tercatat di Wiktionary.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل المِلْيُونُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak مَلَايِين untuk lema ini.'
			]
		]
	},
	'msa-awwal': {
		w: 'أول',
		d: 'L13305',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uw1.xml#L91',
		a: 'أول',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Adjective', 'Lema أَوَّل tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L13305',
				'Leksem Arab dengan lema أَوَّل tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n44417', 'Lane memuat entri untuk lema أَوَّل.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَوَّلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna “pertama” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L13305, sense 1',
				'Makna “pertama” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n44417', 'Lane mencatat makna “pertama” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَوَّلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “pertama” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Adjective',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L13305',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَوَّلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1, Adjective head',
				'Bentuk feminin أُولَى tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L13305, forms',
				'Bentuk feminin أُولَى tercatat di Wikidata.'
			],
			[
				'feminine',
				'a',
				'supports',
				'مدخل الأَوَّلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk feminin أُولَى untuk lema ini.'
			]
		]
	},
	'msa-lawn': {
		w: 'لون',
		d: 'L1498783',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ul1.xml#L2714',
		a: 'لون',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema لَوْن tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1498783',
				'Leksem Arab dengan lema لَوْن tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n43441', 'Lane memuat entri untuk lema لَوْن.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل اللَّوْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “warna” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n43441', 'Lane mencatat makna “warna” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل اللَّوْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “warna” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1498783',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل اللَّوْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head', 'Jamak أَلْوَان tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1498783, forms',
				'Bentuk jamak أَلْوَان tercatat di Wikidata.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل اللَّوْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَلْوَان untuk lema ini.'
			]
		]
	},
	'msa-ahmar': {
		w: 'أحمر',
		d: 'L476048',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L39320',
		a: 'أحمر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1, Adjective', 'Lema أَحْمَر tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L476048',
				'Leksem Arab dengan lema أَحْمَر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n9085', 'Lane memuat entri untuk lema أَحْمَر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَحْمَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna “merah” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L476048, sense 1',
				'Makna “merah” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n9085', 'Lane mencatat makna “merah” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَحْمَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “merah” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1, Adjective',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L476048',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَحْمَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1.1, Adjective head',
				'Bentuk feminin حَمْرَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L476048, forms',
				'Bentuk feminin حَمْرَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n9085', 'Lane mencatat bentuk feminin حَمْرَاء.']
		]
	},
	'msa-azraq': {
		w: 'أزرق',
		d: 'L476050',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uz0.xml#L5845',
		a: 'أزرق',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Adjective', 'Lema أَزْرَق tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L476050',
				'Leksem Arab dengan lema أَزْرَق tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n17701', 'Lane memuat entri untuk lema أَزْرَق.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَزْرَقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 2',
				'Makna “biru” tercatat di Wiktionary.'
			],
			['meaning', 'd', 'supports', 'Lexeme L476050, sense 1', 'Makna “biru” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n17701', 'Lane mencatat makna “biru” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَزْرَقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “biru” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Adjective',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L476050',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَزْرَقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1, Adjective head',
				'Bentuk feminin زَرْقَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L476050, forms',
				'Bentuk feminin زَرْقَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n17701', 'Lane mencatat bentuk feminin زَرْقَاء.']
		]
	},
	'msa-akhdar': {
		w: 'أخضر',
		d: 'L298917',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ux0.xml#L17749',
		a: 'أخضر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1, Adjective', 'Lema أَخْضَر tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L298917',
				'Leksem Arab dengan lema أَخْضَر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n10888', 'Lane memuat entri untuk lema أَخْضَر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَخْضَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna “hijau” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L298917, sense 1',
				'Makna “hijau” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n10888', 'Lane mencatat makna “hijau” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَخْضَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hijau” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1, Adjective',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L298917',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَخْضَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Etymology 1.1, Adjective head',
				'Bentuk feminin خَضْرَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L298917, forms',
				'Bentuk feminin خَضْرَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n10888', 'Lane mencatat bentuk feminin خَضْرَاء.']
		]
	},
	'msa-asfar': {
		w: 'أصفر',
		d: 'L476082',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_S0.xml#L16035',
		a: 'أصفر',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.1, Adjective head',
				'Lema أَصْفَر tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L476082',
				'Leksem Arab dengan lema أَصْفَر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n24483', 'Lane memuat entri untuk lema أَصْفَر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأصفر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna “kuning” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L476082, sense 1',
				'Makna “kuning” tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n24483, sense A3',
				'Lane mencatat makna “kuning” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأصفر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “kuning” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L476082',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأصفر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective head, f=',
				'Bentuk feminin صَفْرَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L476082, feminine form',
				'Bentuk feminin صَفْرَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n24483', 'Lane mencatat bentuk feminin صَفْرَاء.']
		]
	},
	'msa-aswad': {
		w: 'أسود',
		d: 'L476047',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L47098',
		a: 'أسود',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Adjective head',
				'Lema أَسْوَد tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L476047',
				'Leksem Arab dengan lema أَسْوَد tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n21189', 'Lane memuat entri untuk lema أَسْوَد.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأسود',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna “hitam” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L476047, sense 1',
				'Makna “hitam” tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n21189, sense A2',
				'Lane mencatat makna “hitam” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L476047',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأسود',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective head, f=',
				'Bentuk feminin سَوْدَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L476047, feminine form',
				'Bentuk feminin سَوْدَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n21189', 'Lane mencatat bentuk feminin سَوْدَاء.']
		]
	},
	'msa-abyad': {
		w: 'أبيض',
		d: 'L476046',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L37016',
		a: 'أبيض',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1.1, Adjective head',
				'Lema أَبْيَض tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L476046',
				'Leksem Arab dengan lema أَبْيَض tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3637', 'Lane memuat entri untuk lema أَبْيَض.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأبيض',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1, Adjective, sense 1',
				'Makna “putih” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L476046, sense 1',
				'Makna “putih” tercatat di Wikidata.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n3637, sense 1',
				'Lane mencatat makna “putih” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L476046',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأبيض',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'feminine',
				'w',
				'supports',
				'Adjective head, f=',
				'Bentuk feminin بَيْضَاء tercatat di Wiktionary.'
			],
			[
				'feminine',
				'd',
				'supports',
				'Lexeme L476046, feminine form',
				'Bentuk feminin بَيْضَاء tercatat di Wikidata.'
			],
			['feminine', 'l', 'supports', 'entry n3637', 'Lane mencatat bentuk feminin بَيْضَاء.']
		]
	},
	'msa-ramadi': {
		w: 'رمادي',
		d: 'L1478237',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L42424',
		a: 'رمادي',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Adjective head', 'Lema رَمَادِيّ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1478237',
				'Leksem Arab dengan lema رَمَادِيّ tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n16621', 'Lane memuat entri untuk lema رَمَادِيّ.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الرمادي',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Adjective, sense 1', 'Makna “abu-abu” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الرمادي',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “abu-abu” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1478237',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الرمادي',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-bunni': {
		w: 'بني',
		d: 'L1512706',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L30668',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Adjective head',
				'Lema بُنِّيّ tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1512706',
				'Leksem Arab dengan lema بُنِّيّ tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3316', 'Lane memuat entri untuk lema بُنِّيّ.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna “cokelat” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1512706',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-banafsaji': {
		w: 'بنفسجي',
		d: 'L1489511',
		rows: [
			['arabic', 'w', 'supports', 'Adjective head', 'Lema بَنَفْسَجِيّ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1489511',
				'Leksem Arab dengan lema بَنَفْسَجِيّ tercatat di Wikidata.'
			],
			['meaning', 'w', 'supports', 'Adjective, sense 1', 'Makna “ungu” tercatat di Wiktionary.'],
			[
				'wordClass',
				'w',
				'supports',
				'Adjective heading',
				'Kelas kata sifat (adjektiva) tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1489511',
				'Kategori leksikal sifat (adjektiva) tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Adjective, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-jism': {
		w: 'جسم',
		d: 'L1348716',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uj0.xml#L15486',
		a: 'جسم',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.3, Noun head', 'Lema جِسْم tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1348716',
				'Leksem Arab dengan lema جِسْم tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n5804', 'Lane memuat entri untuk lema جِسْم.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الجسم',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.3, Noun, sense 1',
				'Makna “tubuh” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1348716, sense 1',
				'Makna “tubuh” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n5804', 'Lane mencatat makna “tubuh” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الجسم',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “tubuh” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.3, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1348716',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.3, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الجسم',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَجْسَام tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n5804', 'Lane mencatat bentuk jamak أَجْسَام.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الجسم (ج)',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَجْسَام untuk lema ini.'
			]
		]
	},
	'msa-ras': {
		w: 'رأس',
		d: 'L5332',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L637',
		a: 'رأس',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.1, Noun head', 'Lema رَأْس tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L5332',
				'Leksem Arab dengan lema رَأْس tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n14276', 'Lane memuat entri untuk lema رَأْس.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الرأس',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.1, Noun, sense 1',
				'Makna “kepala” tercatat di Wiktionary.'
			],
			['meaning', 'd', 'supports', 'Lexeme L5332, sense 1', 'Makna “kepala” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n14276', 'Lane mencatat makna “kepala” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الرأس',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “kepala” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L5332',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الرأس',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak رُؤُوس tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n14276', 'Lane mencatat bentuk jamak رُؤُوس.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الرأس (ج)',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak رُؤُوس untuk lema ini.'
			]
		]
	},
	'msa-wajh': {
		w: 'وجه',
		d: 'L1372636',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uw1.xml#L708',
		a: 'وجه',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 2)', 'Lema وَجْه tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 2), sense 2',
				'Makna “wajah” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 2), sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun (Etymology 2)', 'Jamak وُجُوه tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1372636',
				'Leksem Arab dengan lema وَجْه tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1372636',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1372636, sense 1',
				'Makna “wajah” tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1372636, forms',
				'Bentuk jamak وُجُوه tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n44469', 'Lane memuat entri untuk lema وَجْه.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الوَجْهُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الوَجْهُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “wajah” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الوَجْهُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الوَجْهُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak وُجُوه untuk lema ini.'
			]
		]
	},
	'msa-ayn': {
		w: 'عين',
		d: 'L34390',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L70446',
		a: 'عين',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun (Etymology 1.1), first noun',
				'Lema عَيْن tercatat di Wiktionary.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1.1), sense 1',
				'Makna “mata” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1.1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun (Etymology 1.1), first noun',
				'Jamak عُيُون tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L34390',
				'Leksem Arab dengan lema عَيْن tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L34390',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['meaning', 'd', 'supports', 'Lexeme L34390, sense 1', 'Makna “mata” tercatat di Wikidata.'],
			['arabic', 'l', 'supports', 'entry n31285', 'Lane memuat entri untuk lema عَيْن.'],
			['meaning', 'l', 'supports', 'entry n31285', 'Lane mencatat makna “mata” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n31285', 'Lane mencatat bentuk jamak عُيُون.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل العَيْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل العَيْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “mata” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل العَيْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل العَيْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak عُيُون untuk lema ini.'
			]
		]
	},
	'msa-udhun': {
		w: 'أذن',
		d: 'L1491170',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_A0.xml#L10386',
		a: 'أذن',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun (Etymology 1.1), first noun',
				'Lema أُذُن tercatat di Wiktionary.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1.1), sense 1',
				'Makna “telinga” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1.1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun (Etymology 1.1), first noun',
				'Jamak آذَان tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491170',
				'Leksem Arab dengan lema أُذُن tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491170',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1491170, forms',
				'Bentuk jamak آذَان tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n487', 'Lane memuat entri untuk lema أُذُن.'],
			['meaning', 'l', 'supports', 'entry n487', 'Lane mencatat makna “telinga” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n487', 'Lane mencatat bentuk jamak آذَان.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأُذْنُ | الأُذُنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأُذْنُ | الأُذُنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “telinga” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأُذْنُ | الأُذُنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الأُذْنُ | الأُذُنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak آذَان untuk lema ini.'
			]
		]
	},
	'msa-anf': {
		w: 'أنف',
		d: 'L1491138',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_A0.xml#L28431',
		a: 'أنف',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema أَنْف tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna “hidung” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun (Etymology 1)', 'Jamak أُنُوف tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491138',
				'Leksem Arab dengan lema أَنْف tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491138',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n1361', 'Lane memuat entri untuk lema أَنْف.'],
			['meaning', 'l', 'supports', 'entry n1361', 'Lane mencatat makna “hidung” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n1361', 'Lane mencatat bentuk jamak أُنُوف.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأَنْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأَنْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hidung” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأَنْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الأَنْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أُنُوف untuk lema ini.'
			]
		]
	},
	'msa-fam': {
		w: 'فم',
		d: 'L43368',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uf0.xml#L32278',
		a: 'فم',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema فَم tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “mulut” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun', 'Jamak أَفْوَاه tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L43368',
				'Leksem Arab dengan lema فَم tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L43368',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['meaning', 'd', 'supports', 'Lexeme L43368, sense 1', 'Makna “mulut” tercatat di Wikidata.'],
			['arabic', 'l', 'supports', 'entry n34609', 'Lane memuat entri untuk lema فَم.'],
			['meaning', 'l', 'supports', 'entry n34609', 'Lane mencatat makna “mulut” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n34609', 'Lane mencatat bentuk jamak أَفْوَاه.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الفَمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الفَمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “mulut” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الفَمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-sinn': {
		w: 'سن',
		d: 'L1496221',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L40664',
		a: 'سن',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 3)', 'Lema سِنّ tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 3), sense 1',
				'Makna “gigi” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 3), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun (Etymology 3)', 'Jamak أَسْنَان tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496221',
				'Leksem Arab dengan lema سِنّ tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496221',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1496221, forms',
				'Bentuk jamak أَسْنَان tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n20845', 'Lane memuat entri untuk lema سِنّ.'],
			['meaning', 'l', 'supports', 'entry n20845', 'Lane mencatat makna “gigi” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n20845', 'Lane mencatat bentuk jamak أَسْنَان.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل السِّنُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل السِّنُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “gigi” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل السِّنُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل السِّنُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَسْنَان untuk lema ini.'
			]
		]
	},
	'msa-lisan': {
		w: 'لسان',
		d: 'L1496401',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ul1.xml#L1228',
		a: 'لسان',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema لِسَان tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “lidah” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun', 'Jamak أَلْسِنَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496401',
				'Leksem Arab dengan lema لِسَان tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496401',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1496401, forms',
				'Bentuk jamak أَلْسِنَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n43297', 'Lane memuat entri untuk lema لِسَان.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل اللِّسَانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل اللِّسَانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “lidah” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل اللِّسَانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل اللِّسَانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَلْسِنَة untuk lema ini.'
			]
		]
	},
	'msa-yad': {
		w: 'يد',
		d: 'L5333',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_Y1.xml#L58',
		a: 'يد',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema يَد tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 2',
				'Makna “tangan” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun (Etymology 1)', 'Jamak أَيْدٍ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L5333',
				'Leksem Arab dengan lema يَد tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L5333',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['meaning', 'd', 'supports', 'Lexeme L5333, sense 1', 'Makna “tangan” tercatat di Wikidata.'],
			['arabic', 'l', 'supports', 'entry n44787', 'Lane memuat entri untuk lema يَد.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل اليَدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل اليَدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل اليَدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَيْدٍ untuk lema ini.'
			]
		]
	},
	'msa-rijl': {
		w: 'رجل',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L13072',
		a: 'رجل',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun (Etymology 4), first noun',
				'Lema رِجْل tercatat di Wiktionary.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 4), sense 1.1',
				'Makna “kaki” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 4), sense 1.1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun (Etymology 4), first noun',
				'Jamak أَرْجُل tercatat di Wiktionary.'
			],
			['arabic', 'l', 'supports', 'entry n14927', 'Lane memuat entri untuk lema رِجْل.'],
			['meaning', 'l', 'supports', 'entry n14927', 'Lane mencatat makna “kaki” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n14927', 'Lane mencatat bentuk jamak أَرْجُل.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الرِّجْلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الرِّجْلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “kaki” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الرِّجْلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الرِّجْلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَرْجُل untuk lema ini.'
			]
		]
	},
	'msa-isbau': {
		w: 'إصبع',
		d: 'L1478363',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_S0.xml#L2423',
		a: 'إصبع',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema إِصْبَع tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “jari” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun', 'Jamak أَصَابِع tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1478363',
				'Leksem Arab dengan lema إِصْبَع tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1478363',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1478363, forms',
				'Bentuk jamak أَصَابِع tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n23705', 'Lane memuat entri untuk lema إِصْبَع.'],
			['meaning', 'l', 'supports', 'entry n23705', 'Lane mencatat makna “jari” untuk lema ini.'],
			['plural', 'l', 'supports', 'entry n23705', 'Lane mencatat bentuk jamak أَصَابِع.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الإصْبَعُ | الأُصْبُع',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الإصْبَعُ | الأُصْبُع',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “jari” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الإصْبَعُ | الأُصْبُع',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الإصْبَعُ | الأُصْبُع',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَصَابِع untuk lema ini.'
			]
		]
	},
	'msa-batn': {
		w: 'بطن',
		d: 'L1491280',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L20816',
		a: 'بطن',
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1.1)', 'Lema بَطْن tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491280, noun',
				'Leksem Arab dengan lema بَطْن tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n2807', 'Lane memuat entri untuk lema بَطْن.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل البَطْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “perut” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n2807', 'Lane mencatat makna “perut” untuk lema ini.'],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1.1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491280',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak بُطُون tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1491280, plural forms',
				'Bentuk jamak بُطُون tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n2807', 'Lane mencatat bentuk jamak بُطُون.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل البَطْنُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak بُطُون untuk lema ini.'
			]
		]
	},
	'msa-zahr': {
		w: 'ظهر',
		d: 'L2448',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_Z0.xml#L4850',
		a: 'ظهر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 3)', 'Lema ظَهْر tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L2448, noun',
				'Leksem Arab dengan lema ظَهْر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n27718', 'Lane memuat entri untuk lema ظَهْر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الظَّهْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 3), sense 3 (anatomy)',
				'Makna “punggung” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n27718',
				'Lane mencatat makna “punggung” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الظَّهْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “punggung” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 3)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L2448',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 3), senses 1 and 3',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الظَّهْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak ظُهُور tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L2448, plural form',
				'Bentuk jamak ظُهُور tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n27718', 'Lane mencatat bentuk jamak ظُهُور.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الظَّهْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak ظُهُور untuk lema ini.'
			]
		]
	},
	'msa-qalb': {
		w: 'قلب',
		d: 'L1370542',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq0.xml#L19369',
		a: 'قلب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema قَلْب tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1370542, noun',
				'Leksem Arab dengan lema قَلْب tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n36066', 'Lane memuat entri untuk lema قَلْب.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل القَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 2',
				'Makna “jantung” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1370542, sense S1',
				'Makna “jantung” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n36066', 'Lane mencatat makna “jantung” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل القَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “jantung” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1370542',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل القَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak قُلُوب tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1370542, plural form',
				'Bentuk jamak قُلُوب tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n36066', 'Lane mencatat bentuk jamak قُلُوب.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل القَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak قُلُوب untuk lema ini.'
			]
		]
	},
	'msa-shaar': {
		w: 'شعر',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u$0.xml#L18525',
		a: 'شعر',
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 2)', 'Lema شَعْر tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n22468', 'Lane memuat entri untuk lema شَعْر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الشَّعْرُ | الشَّعَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 2), sense 1',
				'Makna “rambut” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n22468', 'Lane mencatat makna “rambut” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الشَّعْرُ | الشَّعَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “rambut” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 2)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 2), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الشَّعْرُ | الشَّعَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَشْعَار tercatat di Wiktionary.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الشَّعْرُ | الشَّعَرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَشْعَار untuk lema ini.'
			]
		]
	},
	'msa-unuq': {
		w: 'عنق',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_E0.xml#L60937',
		a: 'عنق',
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema عُنُق tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n30791', 'Lane memuat entri untuk lema عُنُق.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل العُنُقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna “leher” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n30791', 'Lane mencatat makna “leher” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل العُنُقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “leher” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل العُنُقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَعْنَاق tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n30791', 'Lane mencatat bentuk jamak أَعْنَاق.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل العُنُقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَعْنَاق untuk lema ini.'
			]
		]
	},
	'msa-kataf': {
		w: 'كتف',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uk1.xml#L125',
		a: 'كتف',
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema كَتِف tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n42948', 'Lane memuat entri untuk lema كَتِف.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الكَتْفُ | الكَتِفُ | الكِتْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna “bahu” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَكْتَاف tercatat di Wiktionary.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الكَتْفُ | الكَتِفُ | الكِتْفُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَكْتَاف untuk lema ini.'
			]
		]
	},
	'msa-rukbah': {
		w: 'ركبة',
		d: 'L1491220',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L39450',
		a: 'ركبة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema رُكْبَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491220, noun',
				'Leksem Arab dengan lema رُكْبَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n16460', 'Lane memuat entri untuk lema رُكْبَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الرُّكْبةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna “lutut” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n16460', 'Lane mencatat makna “lutut” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الرُّكْبةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “lutut” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491220',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الرُّكْبةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak رُكَب tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1491220, plural forms',
				'Bentuk jamak رُكَب tercatat di Wikidata.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الرُّكْبةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak رُكَب untuk lema ini.'
			]
		]
	},
	'msa-hayawan': {
		w: 'حيوان',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L49827',
		a: 'حيوان',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حَيَوَان tercatat di Wiktionary.'],
			['arabic', 'l', 'supports', 'entry n9681', 'Lane memuat entri untuk lema حَيَوَان.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الحَيَوانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, senses 1 and 2', 'Makna “hewan” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n9681', 'Lane mencatat makna “hewan” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الحَيَوانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hewan” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, senses 1 and 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الحَيَوانُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-kalb': {
		w: 'كلب',
		d: 'L1157083',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uk0.xml#L11600',
		a: 'كلب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun (Etymology 1)', 'Lema كَلْب tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1157083, noun',
				'Leksem Arab dengan lema كَلْب tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n37142', 'Lane memuat entri untuk lema كَلْب.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الكَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna “anjing” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n37142', 'Lane mencatat makna “anjing” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الكَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “anjing” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun (Etymology 1)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1157083',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun (Etymology 1), sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الكَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak كِلَاب tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n37142', 'Lane mencatat bentuk jamak كِلَاب.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الكَلْبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak كِلَاب untuk lema ini.'
			]
		]
	},
	'msa-hisan': {
		w: 'حصان',
		d: 'L1496544',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L24764',
		a: 'حصان',
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema حِصَان tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496544',
				'Leksem Arab dengan lema حِصَان tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n8274', 'Lane memuat entri untuk lema حِصَان.'],
			[
				'arabic',
				'a',
				'supports',
				'المعجم الوسيط، مدخل الحصان',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “kuda” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496544, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الحصان',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun head, pl= first value',
				'Jamak أَحْصِنَة tercatat di Wiktionary.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1496544, plural nominative indefinite form',
				'Bentuk jamak أَحْصِنَة tercatat di Wikidata.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الحصان، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَحْصِنَة untuk lema ini.'
			]
		]
	},
	'msa-baqarah': {
		w: 'بقرة',
		d: 'L1557658',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun head template (ar-sing-noun)',
				'Lema بَقَرَة tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1557658',
				'Leksem Arab dengan lema بَقَرَة tercatat di Wikidata.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “sapi” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1557658, sense 1',
				'Makna “sapi” tercatat di Wikidata.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1557658, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-jamal': {
		w: 'جمل',
		d: 'L2234',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uj0.xml#L25052',
		a: 'جمل',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 3, Noun head template',
				'Lema جَمَل tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L2234',
				'Leksem Arab dengan lema جَمَل tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n6345', 'Lane memuat entri untuk lema جَمَل.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الجمل، الجَمَلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'l', 'supports', 'entry n6345', 'Lane mencatat makna “unta” untuk lema ini.'],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 3, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L2234, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 3, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الجمل',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 3, Noun head, pl= first value',
				'Jamak جِمَال tercatat di Wiktionary.'
			],
			[
				'plural',
				'l',
				'supports',
				'entry n6345, pl. of multitude',
				'Lane mencatat bentuk jamak جِمَال.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الجمل، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak جِمَال untuk lema ini.'
			]
		]
	},
	'msa-fil': {
		w: 'فيل',
		d: 'L1547732',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uf0.xml#L39287',
		a: 'فيل',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema فِيل tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1547732',
				'Leksem Arab dengan lema فِيل tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n34997', 'Lane memuat entri untuk lema فِيل.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الفيل',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “gajah” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1547732, sense 1',
				'Makna “gajah” tercatat di Wikidata.'
			],
			['meaning', 'l', 'supports', 'entry n34997', 'Lane mencatat makna “gajah” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الفيل',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “gajah” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1547732, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الفيل',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun head, pl= first value',
				'Jamak فِيَلَة tercatat di Wiktionary.'
			],
			['plural', 'l', 'supports', 'entry n34997, pl. forms', 'Lane mencatat bentuk jamak فِيَلَة.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الفيل، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak فِيَلَة untuk lema ini.'
			]
		]
	},
	'msa-asad': {
		w: 'أسد',
		d: 'L1496511',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_A0.xml#L14279',
		a: 'أسد',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Noun head template',
				'Lema أَسَد tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496511',
				'Leksem Arab dengan lema أَسَد tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n732', 'Lane memuat entri untuk lema أَسَد.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الأسد، الأَسَدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna “singa” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n732', 'Lane mencatat makna “singa” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الأسد، الأَسَدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “singa” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496511, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الأسد',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1, Noun head, pl= first value',
				'Jamak أُسُود tercatat di Wiktionary.'
			],
			[
				'plural',
				'l',
				'supports',
				'entry n732, pl. of multitude',
				'Lane mencatat bentuk jamak أُسُود.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الأسد، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أُسُود untuk lema ini.'
			]
		]
	},
	'msa-tair': {
		w: 'طائر',
		d: 'L1506693',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_T0.xml#L21674',
		a: 'طائر',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema طَائِر tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1506693',
				'Leksem Arab dengan lema طَائِر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n27460', 'Lane memuat entri untuk lema طَائِر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الطائر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “burung” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الطائر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “burung” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun heading (an Adjective section also exists)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1506693, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الطائر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Noun head, pl= first value',
				'Jamak أَطْيَار tercatat di Wiktionary.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الطائر، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَطْيَار untuk lema ini.'
			]
		]
	},
	'msa-dajajah': {
		w: 'دجاجة',
		d: 'L1550688',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ud0.xml#L3476',
		a: 'دجاجة',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun head template (ar-sing-noun)',
				'Lema دَجَاجَة tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1550688',
				'Leksem Arab dengan lema دَجَاجَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n12122', 'Lane memuat entri untuk lema دَجَاجَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الدجاجة، الدّجاجةُ مثلثة الدال',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “ayam” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الدجاجة، second definition',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “ayam” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1550688, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الدجاجة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-himar': {
		w: 'حمار',
		d: 'L1694025',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L39105',
		a: 'حمار',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Noun head template',
				'Lema حِمَار tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1694025',
				'Leksem Arab dengan lema حِمَار tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n9068', 'Lane memuat entri untuk lema حِمَار.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الحمار، الحِمارُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna “keledai” tercatat di Wiktionary.'
			],
			['meaning', 'l', 'supports', 'entry n9068', 'Lane mencatat makna “keledai” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الحمار، الحِمارُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “keledai” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1694025, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الحمار',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1, Noun head, pl= first value',
				'Jamak حَمِير tercatat di Wiktionary.'
			],
			['plural', 'l', 'supports', 'entry n9068, pl. list', 'Lane mencatat bentuk jamak حَمِير.']
		]
	},
	'msa-far': {
		w: 'فأر',
		d: 'L2451',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uf0.xml#L704',
		a: 'فأر',
		verified: true,
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun head template (ar-coll-noun)',
				'Lema فَأْر tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L2451',
				'Leksem Arab dengan lema فَأْر tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n32823', 'Lane memuat entri untuk lema فَأْر.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الفأر، الفَأْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “tikus” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'Lexeme L2451, sense 1', 'Makna “tikus” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n32823', 'Lane mencatat makna “tikus” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الفأر، الفَأْرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “tikus” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Noun heading (collective noun)',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L2451, Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الفأر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl1', 'Jamak فِئْرَان tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L2451, plural form (unvocalised)',
				'Bentuk jamak فِئْرَان tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n32823, pl.', 'Lane mencatat bentuk jamak فِئْرَان.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الفأر، ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak فِئْرَان untuk lema ini.'
			]
		]
	},
	'msa-hayyah': {
		w: 'حية',
		d: 'L1550860',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L49596',
		a: 'حية',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema حَيَّة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1550860',
				'Leksem Arab dengan lema حَيَّة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n9672', 'Lane memuat entri untuk lema حَيَّة.'],
			[
				'arabic',
				'a',
				'supports',
				'المعجم الوسيط الحَيّةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “ular” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'L1550860 sense 1', 'Makna “ular” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n9672', 'Lane mencatat makna “ular” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'الحَيّةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “ular” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-qird': {
		w: 'قرد',
		d: 'L1360856',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uq0.xml#L8794',
		a: 'قرد',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun 1', 'Lema قِرْد tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1360856',
				'Leksem Arab dengan lema قِرْد tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n35469', 'Lane memuat entri untuk lema قِرْد.'],
			['arabic', 'a', 'supports', 'القِرْدُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			['meaning', 'w', 'supports', 'Noun 1, sense 1', 'Makna “monyet” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'L1360856 sense 1', 'Makna “monyet” tercatat di Wikidata.'],
			['meaning', 'l', 'supports', 'entry n35469', 'Lane mencatat makna “monyet” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'القِرْدُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “monyet” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun 1', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun 1, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun 1 head, pl=', 'Jamak قِرَدَة tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n35469', 'Lane mencatat bentuk jamak قِرَدَة.'],
			[
				'plural',
				'a',
				'supports',
				'القِرْدُ, ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak قِرَدَة untuk lema ini.'
			]
		]
	},
	'msa-arnab': {
		w: 'أرنب',
		d: 'L1695384',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L44952',
		a: 'أرنب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema أَرْنَب tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1695384',
				'Leksem Arab dengan lema أَرْنَب tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n16760', 'Lane memuat entri untuk lema أَرْنَب.'],
			['arabic', 'a', 'supports', 'الأَرْنَبُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “kelinci” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n16760', 'Lane mencatat makna “kelinci” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'الأَرْنَبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “kelinci” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَرَانِب tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n16760', 'Lane mencatat bentuk jamak أَرَانِب.'],
			[
				'plural',
				'a',
				'supports',
				'الأَرْنَبُ, ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَرَانِب untuk lema ini.'
			]
		]
	},
	'msa-nahlah': {
		w: 'نحلة',
		d: 'L54590',
		rows: [
			['arabic', 'w', 'supports', 'Noun 1 (ar-sing-noun)', 'Lema نَحْلَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L54590',
				'Leksem Arab dengan lema نَحْلَة tercatat di Wikidata.'
			],
			['meaning', 'w', 'supports', 'Noun 1, sense 1', 'Makna “lebah” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun 1', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun 1, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-timsah': {
		w: 'تمساح',
		d: 'L1501049',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/um0.xml#L7208',
		a: 'تمساح',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema تِمْسَاح tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1501049',
				'Leksem Arab dengan lema تِمْسَاح tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n38577', 'Lane memuat entri untuk lema تِمْسَاح.'],
			['arabic', 'a', 'supports', 'التِّمساحُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “buaya” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n38577', 'Lane mencatat makna “buaya” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'التِّمساحُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “buaya” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak تَمَاسِيح tercatat di Wiktionary.'],
			['plural', 'd', 'supports', 'L1501049 forms', 'Bentuk jamak تَمَاسِيح tercatat di Wikidata.'],
			['plural', 'l', 'supports', 'entry n38577', 'Lane mencatat bentuk jamak تَمَاسِيح.'],
			[
				'plural',
				'a',
				'supports',
				'التِّمساحُ, ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak تَمَاسِيح untuk lema ini.'
			]
		]
	},
	'msa-hiwayah': {
		w: 'هواية',
		d: 'L1499367',
		a: 'هواية',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema هِوَايَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1499367',
				'Leksem Arab dengan lema هِوَايَة tercatat di Wikidata.'
			],
			['arabic', 'a', 'supports', 'الهِوايَةُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna “hobi” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'a',
				'supports',
				'الهِوايَةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hobi” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-riyadah': {
		w: 'رياضة',
		d: 'L1501435',
		a: 'رياضة',
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema رِيَاضَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1501435',
				'Leksem Arab dengan lema رِيَاضَة tercatat di Wikidata.'
			],
			['arabic', 'a', 'supports', 'الرِّياضةُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “olahraga” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-kurah': {
		w: 'كرة',
		d: 'L713693',
		a: 'كرة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema كُرَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L713693',
				'Leksem Arab dengan lema كُرَة tercatat di Wikidata.'
			],
			['arabic', 'a', 'supports', 'الكُرةُ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna “bola” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'a',
				'supports',
				'الكُرةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “bola” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-sibahah': {
		w: 'سباحة',
		d: 'L1689403',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L2460',
		a: 'سباحة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema سِبَاحَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'lexeme L1689403',
				'Leksem Arab dengan lema سِبَاحَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n18670', 'Lane memuat entri untuk lema سِبَاحَة.'],
			['arabic', 'a', 'supports', 'السِّباحة', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “renang” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n18670', 'Lane mencatat makna “renang” untuk lema ini.'],
			[
				'meaning',
				'a',
				'supports',
				'السِّباحة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “renang” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'lexical category Q1084',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Wasit entry',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-qiraah': {
		w: 'قراءة',
		d: 'L1496961',
		rows: [
			['arabic', 'w', 'supports', 'Noun head', 'Lema قِرَاءَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496961',
				'Leksem Arab dengan lema قِرَاءَة tercatat di Wikidata.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 2', 'Makna “bacaan” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496961',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-rasm': {
		w: 'رسم',
		d: 'L1496190',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ur0.xml#L23651',
		a: 'رسم',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun head', 'Lema رَسْم tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496190',
				'Leksem Arab dengan lema رَسْم tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n15515', 'Lane memuat entri untuk lema رَسْم.'],
			[
				'arabic',
				'a',
				'supports',
				'Entry الرَّسْمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 2', 'Makna “gambar” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'Entry الرَّسْمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “gambar” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496190',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'Entry الرَّسْمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak رُسُوم tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1496190, forms',
				'Bentuk jamak رُسُوم tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n15515', 'Lane mencatat bentuk jamak رُسُوم.'],
			[
				'plural',
				'a',
				'supports',
				'Entry الرَّسْمُ, ج',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak رُسُوم untuk lema ini.'
			]
		]
	},
	'msa-musiqa': {
		w: 'موسيقى',
		d: 'L1216271',
		a: 'موسيقى',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema مُوسِيقَى tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1216271',
				'Leksem Arab dengan lema مُوسِيقَى tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المُوسِيقَى',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “musik” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1216271, sense 1',
				'Makna “musik” tercatat di Wikidata.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المُوسِيقَى',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “musik” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1216271',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المُوسِيقَى',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-tasswir': {
		w: 'تصوير',
		d: 'L1484723',
		a: 'تصوير',
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema تَصْوِير tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1484723',
				'Leksem Arab dengan lema تَصْوِير tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل التَّصْوِيرُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 3', 'Makna “fotografi” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1484723',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 3',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-tabkh': {
		w: 'طبخ',
		d: 'L1477591',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.3, Noun head', 'Lema طَبْخ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1477591',
				'Leksem Arab dengan lema طَبْخ tercatat di Wikidata.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.3, Noun, sense 3',
				'Makna “masakan” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.3, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1477591',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.3, Noun, sense 3',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-malab': {
		w: 'ملعب',
		d: 'L1487117',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ul0.xml#L5917',
		a: 'ملعب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema مَلْعَب tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1487117',
				'Leksem Arab dengan lema مَلْعَب tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n37797', 'Lane memuat entri untuk lema مَلْعَب.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المَلْعَبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “lapangan” tercatat di Wiktionary.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n37797',
				'Lane mencatat makna “lapangan” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المَلْعَبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “lapangan” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1487117',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المَلْعَبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak مَلَاعِب tercatat di Wiktionary.'],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1487117, forms',
				'Bentuk jamak مَلَاعِب tercatat di Wikidata.'
			],
			['plural', 'l', 'supports', 'entry n37797', 'Lane mencatat bentuk jamak مَلَاعِب.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل المَلْعَبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak مَلَاعِب untuk lema ini.'
			]
		]
	},
	'msa-fariq': {
		w: 'فريق',
		d: 'L1373988',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uf0.xml#L16368',
		a: 'فريق',
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema فَرِيق tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1373988',
				'Leksem Arab dengan lema فَرِيق tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n33675', 'Lane memuat entri untuk lema فَرِيق.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الفَرِيقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “tim” tercatat di Wiktionary.'],
			['meaning', 'd', 'supports', 'Lexeme L1373988, sense 1', 'Makna “tim” tercatat di Wikidata.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الفَرِيقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “tim” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1373988',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun head, pl=', 'Jamak أَفْرِقَة tercatat di Wiktionary.'],
			['plural', 'l', 'supports', 'entry n33675', 'Lane mencatat bentuk jamak أَفْرِقَة.'],
			[
				'plural',
				'a',
				'supports',
				'مدخل الفَرِيقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَفْرِقَة untuk lema ini.'
			]
		]
	},
	'msa-laib': {
		w: 'لاعب',
		d: 'L1421000',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ul0.xml#L5886',
		a: 'لاعب',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1.2, Noun head', 'Lema لَاعِب tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1421000',
				'Leksem Arab dengan lema لَاعِب tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n37794', 'Lane memuat entri untuk lema لَاعِب.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل اللّاعِبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1.2, Noun, sense 1',
				'Makna “pemain” tercatat di Wiktionary.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1421000, sense 1',
				'Makna “pemain” tercatat di Wikidata.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل اللّاعِبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “pemain” untuk lema ini.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1.2, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1421000',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1.2, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل اللّاعِبُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-mubarah': {
		w: 'مباراة',
		d: 'L1411672',
		a: 'مباراة',
		rows: [
			['arabic', 'w', 'supports', 'Noun head template', 'Lema مُبَارَاة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1411672',
				'Leksem Arab dengan lema مُبَارَاة tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المُباراةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 2', 'Makna “pertandingan” tercatat di Wiktionary.'],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1411672, sense 1',
				'Makna “pertandingan” tercatat di Wikidata.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المُباراةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “pertandingan” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1411672',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المُباراةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-sibaq': {
		w: 'سباق',
		d: 'L1498850',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L4794',
		a: 'سباق',
		rows: [
			['arabic', 'w', 'supports', 'Noun head', 'Lema سِبَاق tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1498850',
				'Leksem Arab dengan lema سِبَاق tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n18792', 'Lane memuat entri untuk lema سِبَاق.'],
			[
				'arabic',
				'a',
				'supports',
				'Entry السِّباقُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 2', 'Makna “lomba” tercatat di Wiktionary.'],
			['meaning', 'l', 'supports', 'entry n18792', 'Lane mencatat makna “lomba” untuk lema ini.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1498850',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			]
		]
	},
	'msa-thulatha': {
		w: 'ثلاثاء',
		d: 'L1496899',
		a: 'ثلاثاء',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema ثُلَاثَاء tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496899',
				'Leksem Arab dengan lema ثُلَاثَاء tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الثُّلاثاءُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “hari Selasa” tercatat di Wiktionary.'],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الثُّلاثاءُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hari Selasa” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496899',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الثُّلاثاءُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-khamis': {
		w: 'خميس',
		d: 'L1496642',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ux0.xml#L31396',
		a: 'خميس',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun, Thursday', 'Lema خَمِيس tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496642',
				'Leksem Arab dengan lema خَمِيس tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n11506', 'Lane memuat entri untuk lema خَمِيس.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الخَمِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “hari Kamis” tercatat di Wiktionary.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n11506, sense b4',
				'Lane mencatat makna “hari Kamis” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الخَمِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hari Kamis” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496642',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الخَمِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-jumuah': {
		w: 'جمعة',
		d: 'L1497091',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uj0.xml#L24355',
		a: 'جمعة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema جُمُعَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1497091',
				'Leksem Arab dengan lema جُمُعَة tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n6314', 'Lane memuat entri untuk lema جُمُعَة.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الجُمْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			['meaning', 'w', 'supports', 'Noun, sense 2', 'Makna “hari Jumat” tercatat di Wiktionary.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n6314, sense b2',
				'Lane mencatat makna “hari Jumat” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الجُمْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hari Jumat” untuk lema ini.'
			],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1497091',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الجُمْعةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-sabt': {
		d: 'L1491844',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/us0.xml#L1726',
		a: 'سبت',
		rows: [
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491844',
				'Leksem Arab dengan lema سَبْت tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n18645', 'Lane memuat entri untuk lema سَبْت.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل السَّبْتُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'l',
				'supports',
				'entry n18645, sense b2',
				'Lane mencatat makna “hari Sabtu” untuk lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل السَّبْتُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “hari Sabtu” untuk lema ini.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491844',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل السَّبْتُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-abril': {
		w: 'أبريل',
		d: 'L1549764',
		a: 'أبريل',
		rows: [
			['meaning', 'w', 'supports', 'Proper noun, sense 1', 'Makna “April” tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Proper noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1549764, lemma',
				'Leksem Arab dengan lema أَبْرِيل tercatat di Wikidata.'
			],
			[
				'meaning',
				'd',
				'supports',
				'Lexeme L1549764, sense S1',
				'Makna “April” tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل أَبْرِيلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل أَبْرِيلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “April” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل أَبْرِيلُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-disambir': {
		w: 'ديسمبر',
		a: 'ديسمبر',
		rows: [
			['arabic', 'w', 'supports', 'Noun, head template', 'Lema دِيسِمْبِر tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “Desember” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل دِيسمبِر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل دِيسمبِر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “Desember” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل دِيسمبِر',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-bay': {
		w: 'بيع',
		d: 'L1478868',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L37405',
		a: 'بيع',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Etymology 1, Noun, head template',
				'Lema بَيْع tercatat di Wiktionary.'
			],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, senses 1-2',
				'Makna “penjualan” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, senses 1-2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1, Noun, head template',
				'Jamak بُيُوع tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1478868, lemma',
				'Leksem Arab dengan lema بَيْع tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1478868, lexical category',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1478868, forms',
				'Bentuk jamak بُيُوع tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3645', 'Lane memuat entri untuk lema بَيْع.'],
			['plural', 'l', 'supports', 'entry n3645', 'Lane mencatat bentuk jamak بُيُوع.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل البَيْعُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل البَيْعُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak بُيُوع untuk lema ini.'
			]
		]
	},
	'msa-baii': {
		w: 'بائع',
		d: 'L1504958',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L37477',
		rows: [
			['arabic', 'w', 'supports', 'Noun, head template', 'Lema بَائِع tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “penjual” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun, head template pl=', 'Jamak بَاعَة tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1504958',
				'Leksem Arab dengan lema بَائِع tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1504958',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3652, root بيع', 'Lane memuat entri untuk lema بَائِع.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n3652, first sense',
				'Lane mencatat makna “penjual” untuk lema ini.'
			],
			['plural', 'l', 'supports', 'entry n3652', 'Lane mencatat bentuk jamak بَاعَة.']
		]
	},
	'msa-bidaah': {
		w: 'بضاعة',
		d: 'L1496518',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L19336',
		a: 'بضاعة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun, head template', 'Lema بِضَاعَة tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna “barang dagangan” tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Noun, head template pl=', 'Jamak بَضَائِع tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1496518',
				'Leksem Arab dengan lema بِضَاعَة tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1496518',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1496518, forms',
				'Bentuk jamak بَضَائِع tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n2708, root بضع', 'Lane memuat entri untuk lema بِضَاعَة.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n2708',
				'Lane mencatat makna “barang dagangan” untuk lema ini.'
			],
			['plural', 'l', 'supports', 'entry n2708', 'Lane mencatat bentuk jamak بَضَائِع.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل البِضاعة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل البِضاعة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “barang dagangan” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل البِضاعة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل البِضاعة',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak بَضَائِع untuk lema ini.'
			]
		]
	},
	'msa-nuqud': {
		w: 'نقود',
		a: 'نقود',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema نُقُود tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, senses 1-2',
				'Makna “uang” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, senses 1-2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['arabic', 'a', 'supports', 'مدخل نُقودٌ', 'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.']
		]
	},
	'msa-khasm': {
		w: 'خصم',
		d: 'L1501867',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ux0.xml#L16584',
		a: 'خصم',
		rows: [
			[
				'arabic',
				'w',
				'supports',
				'Noun, verbal noun of خَصَمَ (form I)',
				'Lema خَصْم tercatat di Wiktionary.'
			],
			['wordClass', 'w', 'supports', 'Noun heading', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1501867',
				'Leksem Arab dengan lema خَصْم tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1501867',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n10814, root خصم', 'Lane memuat entri untuk lema خَصْم.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الخَصْمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الخَصْمُ, sense in commerce',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “potongan harga” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الخَصْمُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	},
	'msa-kis': {
		w: 'كيس',
		d: 'L1491265',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/uk0.xml#L15521',
		a: 'كيس',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema كِيس tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna “kantong” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1, Noun, head template pl=',
				'Jamak أَكْيَاس tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491265',
				'Leksem Arab dengan lema كِيس tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491265',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1491265, forms',
				'Bentuk jamak أَكْيَاس tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n37402, root كيس', 'Lane memuat entri untuk lema كِيس.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n37402, first sense',
				'Lane mencatat makna “kantong” untuk lema ini.'
			],
			['plural', 'l', 'supports', 'entry n37402', 'Lane mencatat bentuk jamak أَكْيَاس.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الكِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل الكِيسُ, first sense',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “kantong” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل الكِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل الكِيسُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak أَكْيَاس untuk lema ini.'
			]
		]
	},
	'msa-mablagh': {
		w: 'مبلغ',
		d: 'L1486921',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ub0.xml#L29229',
		a: 'مبلغ',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema مَبْلَغ tercatat di Wiktionary.'],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun heading',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'plural',
				'w',
				'supports',
				'Etymology 1, Noun, head template pl=',
				'Jamak مَبَالِغ tercatat di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1486921',
				'Leksem Arab dengan lema مَبْلَغ tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1486921',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1486921, forms',
				'Bentuk jamak مَبَالِغ tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n3246, root بلغ', 'Lane memuat entri untuk lema مَبْلَغ.'],
			[
				'meaning',
				'l',
				'supports',
				'entry n3246',
				'Lane mencatat makna “jumlah uang” untuk lema ini.'
			],
			['plural', 'l', 'supports', 'entry n3246', 'Lane mencatat bentuk jamak مَبَالِغ.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المَبْلَغُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل المَبْلَغُ, second sense',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “jumlah uang” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المَبْلَغُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل المَبْلَغُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak مَبَالِغ untuk lema ini.'
			]
		]
	},
	'msa-mahall': {
		w: 'محل',
		d: 'L1491298',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/u_H0.xml#L33986',
		a: 'محل',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 1, Noun', 'Lema مَحَلّ tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 1, Noun, sense 2',
				'Makna “toko” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 1, Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 1, Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			['plural', 'w', 'supports', 'Etymology 1, Noun head', 'Jamak مَحَالّ tercatat di Wiktionary.'],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1491298',
				'Leksem Arab dengan lema مَحَلّ tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1491298',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'plural',
				'd',
				'supports',
				'Lexeme L1491298, forms',
				'Bentuk jamak مَحَالّ tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n8764', 'Lane memuat entri untuk lema مَحَلّ.'],
			['plural', 'l', 'supports', 'entry n8764', 'Lane mencatat bentuk jamak مَحَالّ.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل المَحَلُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل المَحَلُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			],
			[
				'plural',
				'a',
				'supports',
				'مدخل المَحَلُّ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat bentuk jamak مَحَالّ untuk lema ini.'
			]
		]
	},
	'msa-dafi': {
		w: 'دفع',
		d: 'L1487429',
		l: 'https://github.com/alpheios-project/lan/blob/7dd04e1182c13a4b0883978867d2a3b04616542a/db/lexica/ara/lan/ud0.xml#L13845',
		a: 'دفع',
		rows: [
			['arabic', 'w', 'supports', 'Etymology 2, Noun', 'Lema دَفْع tercatat di Wiktionary.'],
			[
				'meaning',
				'w',
				'supports',
				'Etymology 2, Noun, sense 2',
				'Makna “pembayaran” tercatat di Wiktionary.'
			],
			[
				'wordClass',
				'w',
				'supports',
				'Etymology 2, Noun',
				'Kelas kata nomina tercatat di Wiktionary.'
			],
			[
				'register',
				'w',
				'supports',
				'Etymology 2, Noun, sense 2',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1487429',
				'Leksem Arab dengan lema دَفْع tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1487429',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			['arabic', 'l', 'supports', 'entry n12719', 'Lane memuat entri untuk lema دَفْع.'],
			[
				'arabic',
				'a',
				'supports',
				'مدخل الدَّفْعُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			]
		]
	},
	'msa-qaimah': {
		w: 'قائمة',
		d: 'L1495934',
		a: 'قائمة',
		verified: true,
		rows: [
			['arabic', 'w', 'supports', 'Noun', 'Lema قَائِمَة tercatat di Wiktionary.'],
			['meaning', 'w', 'supports', 'Noun, sense 1', 'Makna “daftar” tercatat di Wiktionary.'],
			['wordClass', 'w', 'supports', 'Noun', 'Kelas kata nomina tercatat di Wiktionary.'],
			[
				'register',
				'w',
				'supports',
				'Noun, sense 1',
				'Makna ini tidak berlabel dialek, kolokial atau arkais di Wiktionary.'
			],
			[
				'arabic',
				'd',
				'supports',
				'Lexeme L1495934',
				'Leksem Arab dengan lema قَائِمَة tercatat di Wikidata.'
			],
			[
				'wordClass',
				'd',
				'supports',
				'Lexeme L1495934',
				'Kategori leksikal nomina tercatat di Wikidata.'
			],
			[
				'arabic',
				'a',
				'supports',
				'مدخل القائِمَةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini.'
			],
			[
				'meaning',
				'a',
				'supports',
				'مدخل القائِمَةُ, third sense',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) mencatat arti “daftar” untuk lema ini.'
			],
			[
				'register',
				'a',
				'supports',
				'مدخل القائِمَةُ',
				'al-Mu‘jam al-Wasīṭ (Majma‘ Kairo) memuat lema ini tanpa label ragam khusus.'
			]
		]
	}
};

const wiktionaryUrl = (title: string) => `https://en.wiktionary.org/wiki/${title}`;
const wikidataUrl = (lexeme: string) => `https://www.wikidata.org/wiki/Lexeme:${lexeme}`;
const academyUrl = (word: string) =>
	`https://www.arabicacademy.gov.eg/ar/محرك-البحث/${word}?exact_search=true`;

function claimUrl(entry: Entry, source: Source): string {
	switch (source) {
		case 'w':
			return wiktionaryUrl(entry.w ?? '');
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
	d: 'Lexeme ',
	l: 'Lane > ',
	a: 'Arabic Academy of Cairo > al-Mu‘jam al-Wasīṭ, '
} as const;

/** The thematic claim audit for an entry id such as `msa-ahmar`, or undefined when none exists. */
export function msaThematicClaimAudit(id: string): ResearchAudit | undefined {
	const entry = entries[id];
	if (!entry?.rows.length) return undefined;
	return {
		status: entry.verified ? 'research_verified' : 'partial',
		claims: entry.rows.map(([field, source, outcome, section, assertion]) => ({
			field,
			assertion,
			sourceUrl: claimUrl(entry, source),
			section: `${SECTION_PREFIX[source]}${source === 'd' ? `${entry.d} > ` : ''}${section}`,
			checkedOn: CHECKED_ON,
			outcome
		}))
	};
}

/** The specific entry pages the audit rests on, in the order Wiktionary, Wikidata, Lane, Academy. */
export function msaThematicClaimAuditSources(id: string): string[] {
	const entry = entries[id];
	if (!entry) return [];
	const used = new Set(entry.rows.map((row) => row[1]));
	const urls: string[] = [];
	for (const source of ['w', 'd', 'l', 'a'] as const) {
		if (used.has(source)) urls.push(claimUrl(entry, source));
	}
	return urls;
}

/** Ids that have an audit, for tests. */
export const msaThematicAuditIds: readonly string[] = Object.keys(entries);
