import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sharafEntries } from '#lib/content/sharaf.js';
import { resolveVerbFrame } from './verb-frames.js';
import { validateLexemeRecord } from './lexeme-forms.js';
import {
	lexemeFromParadigm,
	paradigmVerb,
	paradigmVerbs,
	personInfo,
	personKeys,
	recordedFormCount,
	resolveParadigmForm,
	tenseKeys,
	validateParadigmRegistry,
	type PersonKey
} from './verb-paradigms.js';

const text = (
	verbId: string,
	voice: 'active' | 'passive',
	tense: Parameters<typeof resolveParadigmForm>[0]['tense'],
	person: PersonKey
) => {
	const result = resolveParadigmForm({ verbId, voice, tense, person });
	return result.ok ? result.form.text : undefined;
};

describe('D-03 recorded paradigms for all pronouns, weak roots and the passive', () => {
	it('keeps the registry and the data file consistent', () => {
		expect(validateParadigmRegistry()).toEqual([]);
		expect(paradigmVerbs.map((verb) => verb.verbClass).sort()).toEqual([
			'assimilated',
			'defective',
			'hamzated',
			'hollow',
			'hollow',
			'sound',
			'sound',
			'sound'
		]);
	});

	it('records 13 persons per tense, 5 imperatives, and the passive only for transitive verbs', () => {
		for (const verb of paradigmVerbs) {
			const imperative = personKeys.filter((person) =>
				text(verb.id, 'active', 'imperative', person)
			);
			expect(imperative.sort()).toEqual(['2d', '2fp', '2fs', '2mp', '2ms']);
			for (const tense of tenseKeys.filter((key) => key !== 'imperative')) {
				for (const person of personKeys) {
					expect(text(verb.id, 'active', tense, person), verb.id + tense + person).toBeTruthy();
					expect(Boolean(text(verb.id, 'passive', tense, person))).toBe(verb.transitive);
				}
			}
		}
		expect(recordedFormCount('fiil-kataba')).toBe(109);
		expect(recordedFormCount('wikt-jalasa')).toBe(57);
	});

	it('reproduces the forms of the older D-03 registry exactly for the 3rd masculine singular', () => {
		for (const verbId of ['fiil-kataba', 'fiil-qaraa', 'fiil-fataha']) {
			for (const [frame, tense] of [
				['past', 'past'],
				['present', 'present'],
				['lam', 'jussive'],
				['lan', 'subjunctive']
			] as const) {
				const old = resolveVerbFrame(verbId, frame);
				if (!old) continue;
				expect(text(verbId, 'active', tense, '3ms'), verbId + frame).toBe(old.form.text);
			}
		}
		expect(text('fiil-fataha', 'active', 'imperative', '2ms')).toBe(
			resolveVerbFrame('fiil-fataha', 'imperative')!.form.text
		);
	});

	it('cross-checks lemma, bab and group with the project sharaf table and the Form I extract', () => {
		const formI = JSON.parse(readFileSync('data/wiktionary/verbs-form-i.json', 'utf8')).verbs as {
			ar: string;
			bab: number;
			nonPast?: string;
		}[];
		for (const verb of paradigmVerbs) {
			const sharaf = sharafEntries.find((entry) => entry.id === verb.id);
			if (sharaf) {
				expect(sharaf.lemma).toBe(verb.lemma);
				expect(sharaf.bab?.number).toBe(verb.bab);
			}
			const wiktionary = formI.filter((item) => item.ar === verb.lemma);
			expect(wiktionary.length).toBeGreaterThan(0);
			expect(wiktionary.every((item) => item.bab === verb.bab)).toBe(true);
			expect(
				wiktionary.every((item) => item.nonPast === text(verb.id, 'active', 'present', '3ms'))
			).toBe(true);
		}
	});

	it('spot-checks sound, hamzated, hollow, defective and assimilated forms against the table', () => {
		expect(text('fiil-kataba', 'active', 'past', '3mp')).toBe('كَتَبُوا');
		expect(text('fiil-kataba', 'active', 'past', '2ms')).toBe('كَتَبْتَ');
		expect(text('fiil-kataba', 'passive', 'past', '3fs')).toBe('كُتِبَتْ');
		expect(text('fiil-qaraa', 'passive', 'past', '3ms')).toBe('قُرِئَ');
		expect(text('wikt-baa', 'active', 'past', '1s')).toBe('بِعْتُ');
		expect(text('wikt-baa', 'active', 'jussive', '3ms')).toBe('يَبِعْ');
		expect(text('wikt-baa', 'passive', 'past', '3ms')).toBe('بِيعَ');
		expect(text('wikt-bana', 'active', 'past', '3mp')).toBe('بَنَوْا');
		expect(text('wikt-bana', 'active', 'subjunctive', '3ms')).toBe('يَبْنِيَ');
		expect(text('wikt-bana', 'passive', 'past', '3ms')).toBe('بُنِيَ');
		expect(text('wikt-wajada', 'active', 'imperative', '2ms')).toBe('جِدْ');
		expect(text('wikt-wajada', 'passive', 'present', '3ms')).toBe('يُوجَدُ');
		expect(text('wikt-ghaba', 'active', 'present', '3ms')).toBe('يَغِيبُ');
		expect(text('wikt-jalasa', 'active', 'past', '3fp')).toBe('جَلَسْنَ');
	});

	it('gives every refusal a reason and never makes a form', () => {
		const cases = [
			[{ verbId: 'bulk-unknown', voice: 'active', tense: 'past', person: '3ms' }, 'unknown-verb'],
			[
				{ verbId: 'wikt-jalasa', voice: 'passive', tense: 'past', person: '3ms' },
				'passive-intransitive'
			],
			[
				{ verbId: 'fiil-kataba', voice: 'active', tense: 'imperative', person: '3ms' },
				'imperative-person'
			],
			[
				{ verbId: 'fiil-kataba', voice: 'passive', tense: 'imperative', person: '2ms' },
				'imperative-passive'
			]
		] as const;
		for (const [query, code] of cases) {
			const result = resolveParadigmForm(query);
			expect(result.ok).toBe(false);
			if (!result.ok) {
				expect(result.code).toBe(code);
				expect(result.reason.length).toBeGreaterThan(20);
			}
		}
	});

	it('gives each form explicit morphology and draft evidence with a Wiktionary page', () => {
		const result = resolveParadigmForm({
			verbId: 'wikt-baa',
			voice: 'passive',
			tense: 'subjunctive',
			person: '3fp'
		});
		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.form.features).toEqual({
			voice: 'passive',
			person: 3,
			number: 'plural',
			gender: 'feminine',
			aspect: 'imperfect',
			mood: 'subjunctive'
		});
		expect(result.form.evidence.reviewStatus).toBe('draft');
		expect(result.form.evidence.kind).toBe('explicit-dictionary-form');
		expect(result.form.evidence.sourceUrls[0]).toMatch(/^https:\/\/en\.wiktionary\.org\/wiki\//);
		expect(personInfo['2d'].gender).toBeUndefined();
	});

	it('adapts every paradigm verb to a valid D-02 lexeme with the same forms', () => {
		for (const verb of paradigmVerbs) {
			const lexeme = lexemeFromParadigm(verb.id)!;
			expect(validateLexemeRecord(lexeme)).toEqual([]);
			expect(lexeme.lexicon).toBe('paradigm');
			expect(lexeme.wazan).toBe(verb.bab);
			expect(lexeme.forms[0]!.text).toBe(verb.lemma);
			expect(lexeme.forms.length - 1).toBe(recordedFormCount(verb.id));
		}
		expect(lexemeFromParadigm('nope')).toBeUndefined();
		expect(paradigmVerb('nope')).toBeUndefined();
	});
});
