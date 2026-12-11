import { describe, expect, it } from 'vitest';
import { annotatedText } from '#lib/domain/grammar/annotation.js';
import {
	DISSECTION_KIND_LABELS,
	checkPrompt,
	validateDissections
} from '#lib/domain/grammar/dissection.js';
import { dissectionExercises, dissectionsForSentenceRule } from './sentence-dissection.js';
import { annotationsForSentenceRule, grammarAnnotations } from './grammar-annotations.js';
import { sentenceRules, validateSentenceRules } from './sentence-rules.js';
import { sentenceMoodRules } from './sentence-rules-mood.js';
import { sentenceKb05bRules } from './sentence-rules-kb05b.js';
import {
	allSentenceRules,
	sentenceExtraRules,
	validateExtraSentenceRules
} from './sentence-rules-extended.js';

const rule = (id: string) => sentenceExtraRules.find((item) => item.id === id)!;
const example = (ruleId: string, id: string) =>
	rule(ruleId).examples.find((item) => item.id === id)!;
const verbText = (ruleId: string, id: string) =>
	example(ruleId, id)
		.tokens.map((token) => token.arabic)
		.join(' ');

describe('G-04 issue #17: ten new rule groups', () => {
	it('adds ten sourced draft groups with 38 examples in the order of the issue', () => {
		expect(sentenceExtraRules.map((item) => item.id)).toEqual([
			'kana-sisters',
			'inna-sisters',
			'negation-nominal',
			'la-jins',
			'la-nahiyah',
			'hamzah',
			'ism-istifham',
			'khabar-types',
			'two-objects',
			'agreement-plural'
		]);
		expect(sentenceExtraRules.map((item) => item.examples.length)).toEqual([
			4, 4, 3, 3, 3, 2, 8, 5, 2, 4
		]);
		expect(sentenceExtraRules.every((item) => item.reviewStatus === 'draft')).toBe(true);
		expect(validateSentenceRules(sentenceExtraRules)).toEqual([]);
		expect(validateExtraSentenceRules(sentenceExtraRules)).toEqual([]);
		expect(allSentenceRules).toHaveLength(
			sentenceRules.length +
				sentenceExtraRules.length +
				sentenceMoodRules.length +
				sentenceKb05bRules.length
		);
	});

	it('keeps the original 18 cards out of the new list, so the D-05b frames are unchanged', () => {
		const originalIds = new Set(sentenceRules.flatMap((item) => item.examples.map((e) => e.id)));
		for (const item of sentenceExtraRules)
			for (const ex of item.examples) expect(originalIds.has(ex.id), ex.id).toBe(false);
		const ids = allSentenceRules.flatMap((item) => item.examples.map((e) => e.id));
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('gives every group a source with a chapter or lesson, and every example a gloss and a role', () => {
		for (const item of sentenceExtraRules) {
			expect(item.sources.length, item.id).toBeGreaterThan(0);
			for (const source of item.sources) expect(source.name.length).toBeGreaterThan(10);
			expect(item.limitation.length, item.id).toBeGreaterThan(40);
			for (const ex of item.examples) {
				expect(ex.translation.trim()).not.toBe('');
				for (const token of ex.tokens) {
					expect(token.arabic).toMatch(/[ء-ي]/);
					expect(token.gloss.trim()).not.toBe('');
				}
			}
		}
	});

	it('uses no em dash in the new text', () => {
		const text = JSON.stringify(sentenceExtraRules);
		expect(text).not.toContain('—');
	});

	it('teaches the case effect of kāna and inna sisters: ism and khabar swap', () => {
		for (const ex of rule('kana-sisters').examples) {
			const [ism, khabar] = ex.tokens.slice(1);
			expect([ism!.irab, khabar!.irab], ex.id).toEqual(['raf', 'nasb']);
		}
		for (const ex of rule('inna-sisters').examples) {
			const [ism, khabar] = ex.tokens.slice(1);
			expect([ism!.irab, khabar!.irab], ex.id).toEqual(['nasb', 'raf']);
		}
		expect(rule('kana-sisters').examples.map((ex) => ex.tokens[0]!.arabic)).toEqual([
			'لَيْسَ',
			'صَارَ',
			'أَصْبَحَ',
			'ظَلَّ'
		]);
		expect(rule('inna-sisters').examples.map((ex) => ex.tokens[0]!.arabic)).toEqual([
			'لَكِنَّ',
			'لَعَلَّ',
			'كَأَنَّ',
			'لَيْتَ'
		]);
	});

	it('shows mā in two readings and laysa with a khabar that is a prepositional phrase', () => {
		const hijazi = example('negation-nominal', 'nn-ma-hijazi').tokens;
		const tamimi = example('negation-nominal', 'nn-ma-tamimi').tokens;
		expect(hijazi[2]!.irab).toBe('nasb');
		expect(tamimi[2]!.irab).toBe('raf');
		expect(example('negation-nominal', 'nn-laysa').tokens[3]!.irab).toBe('jarr');
	});

	it('lā li-l-jins: the ism is nasb with no tanwin; lā nāhiyah is jussive and nāfiyah is indicative', () => {
		for (const ex of rule('la-jins').examples) {
			const ism = ex.tokens[1]!;
			expect(ism.irab).toBe('nasb');
			expect(ism.marker).toContain('tanpa tanwin');
			expect(ism.arabic.endsWith('ً')).toBe(false);
		}
		expect(example('la-nahiyah', 'ln-nahy').tokens[1]!.mood).toBe('jussive');
		expect(example('la-nahiyah', 'ln-nafy').tokens[1]!.mood).toBe('indicative');
		expect(example('la-nahiyah', 'ln-taakhkhar').tokens[1]!.mood).toBe('jussive');
		// The jussive form ends in sukūn, the indicative form in ḍamma.
		expect(example('la-nahiyah', 'ln-nahy').tokens[1]!.arabic.endsWith('ْ')).toBe(true);
		expect(example('la-nahiyah', 'ln-nafy').tokens[1]!.arabic.endsWith('ُ')).toBe(true);
	});

	it('writes the hamzah as part of one word and covers all eight interrogative nouns', () => {
		for (const ex of rule('hamzah').examples)
			expect(ex.tokens[0]!.arabic.startsWith('أَ')).toBe(true);
		const words = rule('ism-istifham').examples.map((ex) => ex.tokens[0]!.arabic);
		expect(words).toEqual(['مَنْ', 'مَا', 'مَاذَا', 'أَيْنَ', 'مَتَى', 'كَيْفَ', 'كَمْ', 'لِمَاذَا']);
		// Interrogative nouns are mabnī: no case label.
		for (const ex of rule('ism-istifham').examples)
			expect(ex.tokens[0]!.irab, ex.id).toBeUndefined();
		// كَمْ is followed by a singular accusative tamyīz.
		expect(example('ism-istifham', 'iq-kam').tokens[1]!.irab).toBe('nasb');
	});

	it('khabar forms: a khabar jumlah, and a khabar that precedes a nakirah mubtada', () => {
		expect(verbText('khabar-types', 'kt-jumlah')).toBe('الطَّالِبُ كِتَابُهُ جَدِيدٌ');
		for (const id of ['kt-muqaddam-jar', 'kt-muqaddam-inda']) {
			const tokens = example('khabar-types', id).tokens;
			expect(tokens.at(-1)!.role).toBe('topic');
			expect(tokens.at(-1)!.irab).toBe('raf');
			expect(tokens.at(-1)!.arabic.endsWith('ٌ')).toBe(true);
		}
		expect(example('khabar-types', 'kt-inna-muqaddam').tokens.at(-1)!.irab).toBe('nasb');
		expect(example('khabar-types', 'kt-laysa-muqaddam').tokens.at(-1)!.irab).toBe('raf');
	});

	it('two objects are both nasb; the verb before a plural doer is singular and after it plural', () => {
		for (const id of ['to-aata', 'to-zanna']) {
			const objects = example('two-objects', id).tokens.filter(
				(token) => token.role === 'object' || token.role === 'object2'
			);
			expect(objects.map((token) => token.irab)).toEqual(['nasb', 'nasb']);
		}
		expect(example('agreement-plural', 'ag-vso-tullab').tokens[0]!.arabic).toBe('كَتَبَ');
		expect(example('agreement-plural', 'ag-svo-tullab').tokens[1]!.arabic).toBe('كَتَبُوا');
		expect(example('agreement-plural', 'ag-vso-muallimun').tokens[1]!.marker).toBe('wāw');
	});
});

// The 85 cards of the first three releases (original, issue #17 and KB-05a) carry VP-01
// annotations. The KB-05b cards (munādā, ta‘ajjub, isim tafḍīl) have none yet: that is a tracked
// gap, see docs/data/kb05b-kaidah-audit.md.
const annotatedRules = [...sentenceRules, ...sentenceExtraRules, ...sentenceMoodRules];

describe('G-04 annotations (VP-01) for every card of the first three releases', () => {
	it('annotate all 85 cards, with the duplicated sentences sharing one annotation', () => {
		const annotated = annotatedRules.flatMap((item) => annotationsForSentenceRule(item.id));
		expect(annotated).toHaveLength(85);
		const unique = new Set(annotated.map((item) => item.id));
		expect(unique.size).toBe(83);
		for (const item of annotatedRules)
			expect(annotationsForSentenceRule(item.id), item.id).toHaveLength(item.examples.length);
	});

	it('read the Arabic of each card from the example', () => {
		for (const item of annotatedRules)
			for (const ex of item.examples) {
				const found = grammarAnnotations.find((a) =>
					a.origins.some(
						(o) => o.kind === 'sentence-rule' && o.ruleId === item.id && o.exampleId === ex.id
					)
				)!;
				expect(annotatedText(found), ex.id).toBe(ex.tokens.map((t) => t.arabic).join(' '));
			}
	});

	it('use the new operator roles with the case their rule teaches', () => {
		const find = (id: string) => grammarAnnotations.find((a) => a.id === id)!;
		expect(find('sn-laysa-kitab-jadid').tokens.map((t) => t.role)).toEqual([
			'fiil-nasikh',
			'ism-kana',
			'khabar-kana'
		]);
		expect(find('sn-lakinna-kitab-qadim').tokens.map((t) => t.role)).toEqual([
			'harf-nasikh',
			'ism-inna',
			'khabar-inna'
		]);
		expect(find('sn-la-rajul-fi-dar').tokens.map((t) => t.role)).toEqual([
			'harf-nasikh',
			'ism-la',
			'harf-jar',
			'majrur'
		]);
		expect(find('sn-la-rajul-fi-dar').tokens[1]!.finalVowel?.sign).toBe('fatḥah tanpa tanwin');
		expect(find('sn-la-taktub-huna').tokens[0]!.role).toBe('harf-nahi');
		expect(find('sn-la-taktubu-huna').tokens[0]!.role).toBe('harf-nafi');
		expect(find('sn-aata-muallim-talib-kitaban').tokens[3]!.role).toBe('maful-bih-kedua');
	});

	it('mark an interrogative noun by its own role and keep its sentence function beside it', () => {
		const find = (id: string) => grammarAnnotations.find((a) => a.id === id)!;
		const ayna = find('sn-ayna-kitab').tokens[0]!;
		expect(ayna.role).toBe('ism-istifham');
		expect(ayna.alsoRoles).toEqual(expect.arrayContaining(['zharf', 'khabar']));
		expect(ayna.finalVowel).toBeUndefined();
		expect(find('sn-man-kataba-dars').tokens[0]!.alsoRoles).toContain('mubtada');
		expect(find('sn-madha-kataba-talib').tokens[0]!.alsoRoles).toContain('maful-bih');
	});

	it('keep a subject pronoun or hamzah inside the word instead of splitting it off', () => {
		const find = (id: string) => grammarAnnotations.find((a) => a.id === id)!;
		expect(find('sn-a-kataba-talib').tokens[0]!.segments?.map((s) => s.text)).toEqual(['أَ', 'كَتَبَ']);
		expect(find('sn-tullab-katabu-dars').tokens[1]!.segments?.map((s) => s.text)).toEqual([
			'كَتَبُ',
			'وا'
		]);
		expect(find('sn-talib-kitabuhu-jadid').tokens[1]!.segments?.at(-1)?.kind).toBe(
			'attached-pronoun'
		);
	});
});

describe('G-04 dissection exercises', () => {
	it('pass the contract against the annotated sentences', () => {
		expect(validateDissections(dissectionExercises, grammarAnnotations)).toEqual([]);
	});

	it('cover nominal and verbal sentences and appear on rules that exist', () => {
		const kinds = new Set(dissectionExercises.map((item) => item.kind));
		expect(kinds).toEqual(new Set(Object.keys(DISSECTION_KIND_LABELS)));
		for (const item of dissectionExercises)
			expect(
				allSentenceRules.some((r) => r.id === item.ruleId),
				item.id
			).toBe(true);
		expect(dissectionsForSentenceRule('nominal')).toHaveLength(3);
		expect(dissectionsForSentenceRule('verbal')).toHaveLength(1);
	});

	it('give a hint that does not contain the answer', () => {
		for (const item of dissectionExercises)
			for (const prompt of item.prompts) {
				const sentence = grammarAnnotations.find((a) => a.id === item.sentenceId)!;
				for (const id of prompt.answer) {
					const text = sentence.tokens.find((t) => t.id === id)!.text;
					expect(prompt.hint.includes(text), `${item.id}/${prompt.id}`).toBe(false);
				}
			}
	});

	it('checks a tap selection: correct, incomplete or wrong, in any order', () => {
		expect(checkPrompt(['a', 'b'], ['b', 'a'])).toBe('correct');
		expect(checkPrompt(['a', 'b'], ['a'])).toBe('incomplete');
		expect(checkPrompt(['a', 'b'], [])).toBe('incomplete');
		expect(checkPrompt(['a', 'b'], ['a', 'c'])).toBe('wrong');
		expect(checkPrompt(['a'], ['c'])).toBe('wrong');
	});

	it('reject an answer whose annotated role differs from the prompt', () => {
		const bad = validateDissections(
			[
				{
					...dissectionExercises[0]!,
					prompts: [
						{ id: 'x', roles: ['fail'], answer: ['sn-kitab-jadid.t1'], hint: 'Cari pelaku.' }
					]
				}
			],
			grammarAnnotations
		);
		expect(bad.join(' ')).toContain('not fail');
	});
});
