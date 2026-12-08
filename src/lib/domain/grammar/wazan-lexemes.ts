/**
 * D-02 (extension): the 22-row tashrif table as part of the lexeme contract.
 *
 * Two things only, and neither generates a word:
 *  1. `patternRecords` turns the 22 symbolic rows (patternCatalog) into records of their own
 *     kind. A pattern such as فَعَّلَ is a teaching shape, never a surface for a sentence slot.
 *  2. `lexemeFromWiktionaryVerb` adapts a recorded Wiktionary verb (Form I to XV) to a
 *     `LexemeRecord` that knows its row in the table (`wazan`), and `checkWazanShape` says
 *     whether the recorded past and non-past forms have the shape of that row.
 *
 * A shape that differs is reported, not repaired: weak, hamzated and doubled roots change the
 * shape of a pattern, and their recorded forms are kept as written.
 */
import { patternCatalog, type MorphologyPattern } from '#lib/domain/sharaf/patterns.js';
import type { WiktionaryVerb } from '#lib/domain/sharaf/wiktionary-verbs.js';
import type { LexemeRecord, SurfaceEvidence, WordSurface } from './lexeme-forms.js';

export type PatternRole = 'madhi' | 'mudhari' | 'mashdar' | 'fail' | 'maful' | 'amr' | 'nahy';

export type PatternForm = {
	role: PatternRole;
	text: string;
	evidence: SurfaceEvidence;
};

export type PatternRecord = {
	id: string;
	kind: 'pattern';
	/** Row 1 to 22 of the table. */
	wazan: number;
	family: string;
	familyLabel: string;
	forms: readonly PatternForm[];
	/** Always false: a symbolic pattern is not a word that may stand in a sentence. */
	usableAsSlotSurface: false;
};

const roles: readonly PatternRole[] = [
	'madhi',
	'mudhari',
	'mashdar',
	'fail',
	'maful',
	'amr',
	'nahy'
];

function patternRecord(pattern: MorphologyPattern): PatternRecord {
	const evidence: SurfaceEvidence = {
		kind: 'explicit-dictionary-form',
		reviewStatus: 'draft',
		sourceUrls: [pattern.source],
		note:
			'Pola simbolik baris ' + pattern.number + ' tabel wazan; bukan kata dan bukan bentuk kalimat.'
	};
	return {
		id: 'wazan-' + pattern.number,
		kind: 'pattern',
		wazan: pattern.number,
		family: pattern.family,
		familyLabel: pattern.familyLabel,
		forms: roles.flatMap((role) => {
			const text = pattern[role];
			return text ? [{ role, text, evidence }] : [];
		}),
		usableAsSlotSurface: false
	};
}

export const patternRecords: readonly PatternRecord[] = patternCatalog.map(patternRecord);

const nfc = (text: string) => text.normalize('NFC').replace(/ـ/g, '');
const consonant = '[\\u0621-\\u064a]';
const radicalLetters = 'فعل';

/** A row's pattern as a regular expression: ف ع ل stand for any consonant, the rest is literal. */
function shapeOf(pattern: string): RegExp {
	let source = '';
	for (const char of nfc(pattern)) source += radicalLetters.includes(char) ? consonant : char;
	return new RegExp('^' + source + '$', 'u');
}

const shapes = new Map(
	patternCatalog.map((pattern) => [
		pattern.number,
		[shapeOf(pattern.madhi), shapeOf(pattern.mudhari)] as const
	])
);

export type WazanShape = 'conforms' | 'differs' | 'unchecked';

/**
 * Does the recorded past (and non-past, when recorded) have the shape of the row? `unchecked`
 * means the data does not say which row the verb belongs to, or it has no non-past form.
 */
export function checkWazanShape(
	wazan: number | undefined,
	past: string,
	nonPast?: string
): WazanShape {
	const row = wazan === undefined ? undefined : shapes.get(wazan);
	if (!row || !nonPast) return 'unchecked';
	return row[0].test(nfc(past)) && row[1].test(nfc(nonPast)) ? 'conforms' : 'differs';
}

function dictionaryEvidence(verb: WiktionaryVerb, note: string): SurfaceEvidence {
	return {
		kind: 'explicit-dictionary-form',
		reviewStatus: 'draft',
		sourceUrls: [verb.page],
		note
	};
}

/**
 * D-02 adapter for any verb of the Wiktionary Form I and mazid extracts. The group number is
 * kept as the data gives it; group 0 ("belum diketahui") yields no wazan. Valency stays
 * unknown because the extract's `transitive` flag is machine output and is not used.
 */
export function lexemeFromWiktionaryVerb(verb: WiktionaryVerb): LexemeRecord {
	const lemmaEvidence = dictionaryEvidence(
		verb,
		'Lema Wiktionary (kaikki.org); bab/wazan menurut data, ' + verb.babSource + '.'
	);
	const forms: WordSurface[] = [
		{ id: 'lemma', text: verb.ar, features: {}, evidence: lemmaEvidence }
	];
	if (verb.nonPast) {
		forms.push({
			id: 'non-past',
			text: verb.nonPast,
			features: {
				aspect: 'imperfect',
				voice: 'active',
				person: 3,
				gender: 'masculine',
				number: 'singular'
			},
			evidence: dictionaryEvidence(
				verb,
				'Bentuk non-past orang ketiga tunggal maskulin yang tercantum.'
			)
		});
	}
	verb.verbalNouns.forEach((text, index) =>
		forms.push({
			id: 'masdar-' + index,
			text,
			features: {},
			evidence: dictionaryEvidence(
				verb,
				'Masdar yang tercantum; kasus dan ma‘rifah tidak dianalisis.'
			)
		})
	);
	for (const [id, text, note] of [
		['active-participle', verb.activeParticiple, 'Isim fā‘il yang tercantum.'],
		['passive-participle', verb.passiveParticiple, 'Isim maf‘ūl yang tercantum.']
	] as const) {
		if (text) forms.push({ id, text, features: {}, evidence: dictionaryEvidence(verb, note) });
	}
	return {
		id: 'wikt:' + verb.id,
		wordClass: 'verb',
		lemma: verb.ar,
		meaning: verb.en[0] ?? '',
		register: 'unknown',
		lexicon: 'wiktionary-verb',
		// No root: the extract has no root field, and the entry id is a page title, not a root.
		root: undefined,
		bab: verb.form ? undefined : verb.bab || undefined,
		wazan: verb.bab || undefined,
		lemmaEvidence,
		forms,
		valency: { kind: 'unknown' }
	};
}

/** Registry integrity: 22 distinct rows, complete forms, and each row fits its own shape. */
export function validateWazanRegistry(): string[] {
	const errors: string[] = [];
	if (patternRecords.length !== 22) errors.push('Expected 22 wazan rows');
	patternRecords.forEach((record, index) => {
		if (record.wazan !== index + 1) errors.push('Row out of order: ' + record.id);
		const madhi = record.forms.find((form) => form.role === 'madhi')?.text;
		const mudhari = record.forms.find((form) => form.role === 'mudhari')?.text;
		if (!madhi || !mudhari) errors.push('Row without madhi or mudhari: ' + record.id);
		else if (checkWazanShape(record.wazan, madhi, mudhari) !== 'conforms')
			errors.push('Row does not fit its own shape: ' + record.id);
		if (record.usableAsSlotSurface !== false)
			errors.push('Pattern offered as a surface: ' + record.id);
	});
	return errors;
}
