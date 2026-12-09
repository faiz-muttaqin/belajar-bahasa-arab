import { describe, expect, it } from 'vitest';
import { pluralSentenceFrames } from '#lib/content/sentence-frames-plural.js';
import { publishedVocabulary } from '#lib/content/vocabulary.js';
import type { SentenceExample } from '#lib/content/sentence-rules.js';
import type { SentenceFrame } from '#lib/content/sentence-frames.js';
import {
	assessFrame,
	frameVariantProblems,
	validateFrameRegistry
} from './sentence-clause-frames.js';

const vocabulary = [...publishedVocabulary('msa'), ...publishedVocabulary('harian')];
const nfc = (text: string) => text.normalize('NFC');

describe('G-04 plural subjects with a feminine singular khabar', () => {
	it('pass every validator and stay draft', () => {
		expect(validateFrameRegistry('sentence')).toEqual([]);
		expect(pluralSentenceFrames).toHaveLength(5);
		for (const frame of pluralSentenceFrames) {
			const choice = assessFrame('sentence', frame);
			expect(choice.allowed, frame.id).toBe(true);
			expect(frame.pluralAnimacy).toBe('nonhuman');
			expect(choice.sourceUrls.length).toBeGreaterThan(0);
		}
	});

	it('take the plural from the recorded vocabulary plural and the khabar from the recorded feminine', () => {
		for (const frame of pluralSentenceFrames) {
			const [subject, predicate] = frame.slots;
			const noun = vocabulary.find((item) => item.id === subject!.lexemeId)!;
			expect(subject!.basis).toBe('authored-variant');
			expect(nfc(subject!.derivedFrom!)).toBe(nfc(noun.msa!.plural!.value));
			const adjective = vocabulary.find((item) => item.id === predicate!.lexemeId)!;
			const example = frame.example as SentenceExample;
			expect(nfc(example.tokens[1]!.arabic)).toBe(nfc(adjective.msa!.feminine!));
			expect(subject!.features).toMatchObject({ number: 'plural', definiteness: 'definite' });
			expect(predicate!.features).toMatchObject({ gender: 'feminine', number: 'singular' });
		}
	});

	it('refuse a masculine or plural khabar, a missing animacy and a human plural, with a reason', () => {
		const frame = pluralSentenceFrames[0]!;
		const masculine: SentenceFrame = {
			...frame,
			slots: frame.slots.map((meta, i) =>
				i === 1 ? { ...meta, features: { ...meta.features, gender: 'masculine' as const } } : meta
			)
		};
		const refused = assessFrame('sentence', masculine);
		expect(refused.allowed).toBe(false);
		expect(refused.reasons.some((reason) => reason.code === 'feature-mismatch')).toBe(true);

		const plural: SentenceFrame = {
			...frame,
			slots: frame.slots.map((meta, i) =>
				i === 1 ? { ...meta, features: { ...meta.features, number: 'plural' as const } } : meta
			)
		};
		expect(assessFrame('sentence', plural).allowed).toBe(false);

		const unknown: SentenceFrame = { ...frame, pluralAnimacy: undefined };
		const unknownReasons = assessFrame('sentence', unknown).reasons.map((reason) => reason.code);
		expect(unknownReasons).toContain('unverified-plural-agreement');

		const human: SentenceFrame = { ...frame, pluralAnimacy: 'human' };
		expect(assessFrame('sentence', human).allowed).toBe(false);
	});

	it('refuse a plural that is not the recorded plural of the word', () => {
		const frame = pluralSentenceFrames[0]!;
		const invented: SentenceFrame = {
			...frame,
			slots: frame.slots.map((meta, i) => (i === 0 ? { ...meta, derivedFrom: 'بُيُوتَاتٌ' } : meta))
		};
		expect(frameVariantProblems(frame)).toEqual([]);
		expect(frameVariantProblems(invented).join(' ')).toContain('variant source is not attested');
	});

	it('refuses a plural that belongs to another word, so a plural slot cannot borrow it', () => {
		const frame = pluralSentenceFrames[0]!;
		const borrowed: SentenceFrame = {
			...frame,
			slots: frame.slots.map((meta, i) => (i === 0 ? { ...meta, derivedFrom: 'مَدَارِسُ' } : meta))
		};
		expect(frameVariantProblems(borrowed).join(' ')).toContain('belongs to another word');
		expect(frameVariantProblems(frame)).toEqual([]);
	});

	it('shows the word, not an internal id, in the provenance line, with the grammar reference', () => {
		for (const frame of pluralSentenceFrames) {
			const provenance = frame.provenance.basis;
			expect(provenance, frame.id).not.toMatch(/msa-/);
			expect(provenance, frame.id).toContain('Ryding (2005)');
		}
		expect(
			pluralSentenceFrames.find((f) => f.id === 'pl-universities')!.provenance.basis
		).toContain('hanya Wiktionary');
	});
});
