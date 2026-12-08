import { describe, expect, it } from 'vitest';
import {
	evaluateAgentMeaning,
	evaluateCommandMeaning,
	evaluateObjectMeaning,
	evaluatePassivePerson,
	evaluateSubjectGender,
	nounSenses,
	validateSemanticRegistry,
	verbSenses
} from './semantic-constraints.js';

describe('D-04 meaning checks with reasons', () => {
	it('keeps the trait registry consistent with the paradigm verbs', () => {
		expect(validateSemanticRegistry()).toEqual([]);
	});

	it('accepts an object that has the trait the verb needs', () => {
		expect(evaluateObjectMeaning('fiil-kataba', 'msa-risalah').allowed).toBe(true);
		expect(evaluateObjectMeaning('wikt-bana', 'msa-madrasah').allowed).toBe(true);
		expect(evaluateObjectMeaning('wikt-baa', 'msa-bayt').allowed).toBe(true);
		expect(evaluateObjectMeaning('wikt-wajada', 'msa-talib').allowed).toBe(true);
	});

	it('refuses a mismatched object and says what the verb needs', () => {
		const built = evaluateObjectMeaning('wikt-bana', 'msa-risalah');
		expect(built.allowed).toBe(false);
		expect(built.reasons[0]).toMatchObject({ code: 'semantic-object' });
		expect(built.reasons[0]!.message).toContain('dapat dibangun');
		expect(built.reasons[0]!.message).toContain('surat');
		expect(evaluateObjectMeaning('fiil-fataha', 'msa-talib').allowed).toBe(false);
		expect(evaluateObjectMeaning('wikt-baa', 'msa-risalah').allowed).toBe(false);
	});

	it('refuses an object for an intransitive verb and unknown pairs', () => {
		const sit = evaluateObjectMeaning('wikt-jalasa', 'msa-kitab');
		expect(sit.reasons[0]!.code).toBe('semantic-no-object');
		expect(evaluateObjectMeaning('wikt-jalasa', 'unknown').allowed).toBe(false);
		expect(evaluateObjectMeaning('unknown', 'msa-kitab').allowed).toBe(false);
	});

	it('requires a person as the doer', () => {
		expect(evaluateAgentMeaning('fiil-kataba', 'msa-talib').allowed).toBe(true);
		const thing = evaluateAgentMeaning('fiil-kataba', 'msa-kitab');
		expect(thing.allowed).toBe(false);
		expect(thing.reasons[0]!.message).toContain('harus orang');
	});

	it('allows a pronoun nā’ib only for verbs that can happen to a person', () => {
		expect(evaluatePassivePerson('wikt-wajada', '3mp').allowed).toBe(true);
		expect(evaluatePassivePerson('fiil-kataba', '3ms').allowed).toBe(true);
		const written = evaluatePassivePerson('fiil-kataba', '1s');
		expect(written.allowed).toBe(false);
		expect(written.reasons[0]!.code).toBe('semantic-passive-person');
		expect(written.reasons[0]!.message).toContain('aku');
		expect(evaluatePassivePerson('wikt-baa', '3fp').allowed).toBe(false);
	});

	it('refuses a command whose meaning needs special context', () => {
		expect(evaluateCommandMeaning('fiil-kataba').allowed).toBe(true);
		const absent = evaluateCommandMeaning('wikt-ghaba');
		expect(absent.allowed).toBe(false);
		expect(absent.reasons[0]!.code).toBe('semantic-imperative');
		expect(absent.reasons[0]!.message).toContain('tidak lazim');
	});

	it('matches the gender of the 3rd singular verb to the noun', () => {
		expect(evaluateSubjectGender('3ms', 'msa-talib').allowed).toBe(true);
		expect(evaluateSubjectGender('3fs', 'curr-talibah').allowed).toBe(true);
		const mismatch = evaluateSubjectGender('3fs', 'msa-talib');
		expect(mismatch.reasons[0]!.code).toBe('agreement-gender');
		expect(mismatch.reasons[0]!.message).toContain('mudzakkar');
		expect(evaluateSubjectGender('3mp', 'msa-talib').allowed).toBe(false);
	});

	it('has a sense for every noun and verb of the card', () => {
		expect(nounSenses.length).toBeGreaterThanOrEqual(9);
		expect(verbSenses).toHaveLength(8);
	});
});
