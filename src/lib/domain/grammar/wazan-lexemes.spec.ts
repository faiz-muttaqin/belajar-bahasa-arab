import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { WiktionaryVerb } from '#lib/domain/sharaf/wiktionary-verbs.js';
import { validateLexemeRecord } from './lexeme-forms.js';
import {
	checkWazanShape,
	lexemeFromWiktionaryVerb,
	patternRecords,
	validateWazanRegistry
} from './wazan-lexemes.js';

const load = (file: string) =>
	JSON.parse(readFileSync('data/wiktionary/' + file, 'utf8')).verbs as WiktionaryVerb[];
const formI = load('verbs-form-i.json');
const mazid = load('verbs-mazid.json');
const find = (list: WiktionaryVerb[], id: string) => list.find((verb) => verb.id === id)!;

describe('D-02 the 22-row tashrif table in the lexeme contract', () => {
	it('turns the 22 rows into pattern records that can never be a sentence surface', () => {
		expect(validateWazanRegistry()).toEqual([]);
		expect(patternRecords).toHaveLength(22);
		expect(new Set(patternRecords.map((record) => record.id)).size).toBe(22);
		for (const record of patternRecords) {
			expect(record.kind).toBe('pattern');
			expect(record.usableAsSlotSurface).toBe(false);
			expect(record.forms.map((form) => form.role)).toEqual(
				expect.arrayContaining(['madhi', 'mudhari'])
			);
			for (const form of record.forms) {
				expect(form.evidence.reviewStatus).toBe('draft');
				expect(form.evidence.sourceUrls[0]).toMatch(/^https:\/\//);
			}
		}
	});

	it('checks the shape of recorded past and non-past forms against the row, without repairing', () => {
		expect(checkWazanShape(1, 'كَتَبَ', 'يَكْتُبُ')).toBe('conforms');
		expect(checkWazanShape(2, 'ضَرَبَ', 'يَضْرِبُ')).toBe('conforms');
		expect(checkWazanShape(3, 'فَتَحَ', 'يَفْتَحُ')).toBe('conforms');
		expect(checkWazanShape(7, 'عَلَّمَ', 'يُعَلِّمُ')).toBe('conforms');
		expect(checkWazanShape(15, 'اِسْتَخْرَجَ', 'يَسْتَخْرِجُ')).toBe('conforms');
		expect(checkWazanShape(19, 'تَرْجَمَ', 'يُتَرْجِمُ')).toBe('conforms');
		// A Form II verb checked against the wrong row does not conform.
		expect(checkWazanShape(19, 'عَلَّمَ', 'يُعَلِّمُ')).toBe('differs');
		// A hollow verb in Form I is recorded as written: the shape differs, nothing is rebuilt.
		expect(checkWazanShape(2, 'بَاعَ', 'يَبِيعُ')).toBe('differs');
		expect(checkWazanShape(1, 'كَتَبَ')).toBe('unchecked');
		expect(checkWazanShape(undefined, 'كَتَبَ', 'يَكْتُبُ')).toBe('unchecked');
		expect(checkWazanShape(99, 'كَتَبَ', 'يَكْتُبُ')).toBe('unchecked');
	});

	it('adapts Form I and mazid Wiktionary verbs to valid lexemes that know their row', () => {
		const kataba = lexemeFromWiktionaryVerb(find(formI, 'كتب-1'));
		expect(validateLexemeRecord(kataba)).toEqual([]);
		expect(kataba).toMatchObject({ wazan: 1, bab: 1, lexicon: 'wiktionary-verb' });
		expect(kataba.root).toBeUndefined();
		expect(kataba.valency).toEqual({ kind: 'unknown' });
		expect(kataba.forms.find((form) => form.id === 'non-past')?.text).toBe('يَكْتُبُ');
		expect(checkWazanShape(kataba.wazan, kataba.lemma, 'يَكْتُبُ')).toBe('conforms');

		const sample = mazid.find((verb) => verb.bab === 15)!;
		const lexeme = lexemeFromWiktionaryVerb(sample);
		expect(validateLexemeRecord(lexeme)).toEqual([]);
		expect(lexeme.wazan).toBe(15);
		expect(lexeme.bab).toBeUndefined();
		expect(lexeme.root).toBeUndefined();
	});

	it('never invents a root from the entry id, also for hollow, defective and doubled verbs', () => {
		for (const id of ['باع-1', 'بنى-1', 'قال-1', 'دعا-1', 'أب-1']) {
			const verb = formI.find((item) => item.id === id);
			if (!verb) continue;
			expect(lexemeFromWiktionaryVerb(verb).root, id).toBeUndefined();
		}
		expect(formI.some((item) => item.id === 'باع-1')).toBe(true);
	});

	it('keeps group 0 as "unknown" and never invents a row', () => {
		const unknown = formI.find((verb) => verb.bab === 0)!;
		const lexeme = lexemeFromWiktionaryVerb(unknown);
		expect(lexeme.wazan).toBeUndefined();
		expect(lexeme.bab).toBeUndefined();
		expect(validateLexemeRecord(lexeme)).toEqual([]);
	});

	it('adapts the whole extract, and every group 1 to 22 is a known row', () => {
		let withRow = 0;
		for (const verb of [...formI, ...mazid]) {
			const lexeme = lexemeFromWiktionaryVerb(verb);
			if (lexeme.wazan !== undefined) {
				withRow++;
				expect(lexeme.wazan).toBeGreaterThanOrEqual(1);
				expect(lexeme.wazan).toBeLessThanOrEqual(22);
			}
		}
		expect(withRow).toBe(
			formI.length + mazid.length - formI.filter((verb) => verb.bab === 0).length
		);
	});
});
