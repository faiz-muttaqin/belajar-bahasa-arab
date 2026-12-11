import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { rootFamilies } from '#lib/content/root-families/index.js';
import { classifyPattern, matchesRoot, patternsOf } from '#lib/domain/roots/classify.js';
import type { WordKind } from '#lib/domain/roots/types.js';
import { arahDirection, arahGloss, arahOverlap } from './sharaf-arah-gloss.js';
import { sharafLessons } from './sharaf-tahap8.js';
import { sharafRaw } from './sharaf-questions-data.js';
import {
	jenisCheckpointQuestions,
	jenisMeaningQuestions,
	mazidCheckpointQuestions,
	mazidMeaningQuestions,
	mizanCheckpointQuestions,
	mizanMeaningQuestions
} from './sharaf-questions.js';

// KB-07a: every generated question is compared with the data it was built from, so a change in the
// root families or the verb data that breaks a question fails here (see scripts/build-tahap8-questions.ts).
const branches = new Map(
	rootFamilies.flatMap((family) =>
		family.branches.map((branch) => [branch.id, { family, branch }] as const)
	)
);
const verbs = new Map(
	(
		JSON.parse(readFileSync('data/wiktionary/verbs-form-i.json', 'utf8')) as {
			verbs: { id: string; ar: string; transitive: boolean; page: string }[];
		}
	).verbs.map((verb) => [verb.page, verb] as const)
);
const ROMAN: Record<number, string> = {
	2: 'II',
	3: 'III',
	4: 'IV',
	5: 'V',
	6: 'VI',
	7: 'VII',
	8: 'VIII',
	10: 'X'
};
const all = (['cb29', 'cb30', 'cb31'] as const).flatMap((key) => [
	...sharafRaw[key].lesson,
	...sharafRaw[key].checkpoint
]);
const flat = (text: string) => text.normalize('NFC').replace(/[أإآٱ]/gu, 'ا');
const nfc = (list: string[]) => list.map(flat);
const KIND_LABEL: Partial<Record<WordKind, string>> = {
	'isim-fail': 'Isim fā‘il',
	'isim-maful': 'Isim maf‘ūl',
	masdar: 'Maṣdar',
	mubalaghah: 'Ṣīghah mubālaghah',
	'sifah-musyabbahah': 'Ṣifah musyabbahah',
	'isim-ala': 'Isim ālah',
	'isim-makan-zaman': 'Isim makān atau zamān'
};
const LAZIM_ROOTS = [
	'جلس',
	'ذهب',
	'خرج',
	'سقط',
	'نوم',
	'سكت',
	'كتب',
	'فتح',
	'ءكل',
	'شرب',
	'ضرب',
	'غلب'
];
const parts = (gloss: string) => gloss.split(';').map((part) => part.trim());
const shownGloss = (prompt: string) => /“([^”]+)”/u.exec(prompt)?.[1];
const lessonThreePatterns = sharafLessons[2]!.patterns.join(' ');
const spaced = (root: string) => [...root].join(' ');

describe('KB-07a questions agree with the root families and verb data', () => {
	it('has 8 to 9 lesson items and 20 checkpoint items per competency, all distinct', () => {
		expect(sharafRaw.cb29.checkpoint).toHaveLength(20);
		expect(sharafRaw.cb30.checkpoint).toHaveLength(20);
		expect(sharafRaw.cb31.checkpoint).toHaveLength(20);
		expect(
			[mizanMeaningQuestions, mazidMeaningQuestions, jenisMeaningQuestions].map((q) => q.length)
		).toEqual([9, 6, 6]);
		expect(
			[mizanCheckpointQuestions, mazidCheckpointQuestions, jenisCheckpointQuestions].map(
				(q) => q.length
			)
		).toEqual([20, 20, 20]);
		expect(new Set(all.map((item) => item.id)).size).toBe(all.length);
		const checkpointWords = [
			...sharafRaw.cb29.checkpoint,
			...sharafRaw.cb30.checkpoint,
			...sharafRaw.cb31.checkpoint
		].map((item) => item.arabic);
		expect(new Set(checkpointWords).size).toBe(60);
	});

	it('draws every family branch from confident, ustadz-free data', () => {
		for (const item of all) {
			for (const key of item.sources.filter((source) => source.startsWith('fam:'))) {
				const [, , id] = key.split(':') as [string, string, string];
				const entry = branches.get(id);
				expect(entry, key).toBeDefined();
				expect(entry!.family.slug, key).toBe(key.split(':')[1]);
				expect(entry!.branch.lemma, item.id).toBe(item.arabic);
				expect(entry!.branch.confidence, item.id).toBe('high');
				expect(entry!.branch.awaitsUstadz, item.id).toBeFalsy();
			}
			expect(item.sources.length, item.id).toBeGreaterThanOrEqual(2);
			expect(item.choices[item.correct], item.id).toBeTruthy();
			expect(new Set(item.choices).size, item.id).toBe(3);
		}
	});

	it('checks root, wazan, form, direction, kind and transitivity items against the data', () => {
		for (const item of all) {
			const key = item.sources.find((source) => source.startsWith('fam:'));
			const entry = key ? branches.get(key.split(':')[2]!) : undefined;
			const right = item.choices[item.correct]!;
			if (item.id.startsWith('akar-')) {
				const { family, branch } = entry!;
				expect(right, item.id).toBe(spaced(family.root));
				expect(matchesRoot(branch.lemma, family.root), item.id).toBe(true);
				for (const choice of item.choices.filter((choice) => choice !== right))
					expect(matchesRoot(branch.lemma, choice.replaceAll(' ', '')), item.id).toBe(false);
			} else if (item.id.startsWith('wazan-')) {
				const { family, branch } = entry!;
				expect(right, item.id).toBe(branch.pattern);
				expect(nfc(patternsOf(branch.lemma, family.root)), item.id).toContain(flat(right));
				for (const choice of item.choices.filter((choice) => choice !== right))
					expect(nfc(patternsOf(branch.lemma, family.root)), item.id).not.toContain(flat(choice));
			} else if (item.id.startsWith('bentuk-')) {
				const { branch } = entry!;
				expect(branch.kind, item.id).toBe('fiil');
				expect(right, item.id).toBe(`Bentuk ${ROMAN[branch.verbForm!]} (${branch.pattern})`);
				expect(classifyPattern(branch.pattern!).verbForm, item.id).toBe(branch.verbForm);
			} else if (item.id.startsWith('arah-')) {
				const { branch } = entry!;
				expect(branch.kind, item.id).toBe('fiil');
				expect(branch.link, item.id).toContain('kaidah sharaf umum');
				expect(branch.link, item.id).toMatch(/sejalan|mengikuti arah|dekat dengan/u);
				expect(item.prompt, item.id).toContain(`bentuk ${ROMAN[branch.verbForm!]}`);
				// The sense shown is the curated one, a part of the branch gloss list.
				const curated = arahGloss[branch.id];
				expect(curated, item.id).toBeDefined();
				expect(curated!.form, item.id).toBe(branch.verbForm);
				expect(shownGloss(item.prompt), item.id).toBe(curated!.gloss);
				expect(parts(branch.glossId!), item.id).toContain(curated!.gloss);
				// The right direction is the form's own; no distractor is a direction that overlaps it.
				expect(right, item.id).toBe(arahDirection[branch.verbForm!]);
				const overlapping = arahOverlap
					.filter(([x, y]) => x === branch.verbForm || y === branch.verbForm)
					.map(([x, y]) => arahDirection[x === branch.verbForm ? y : x]);
				for (const choice of item.choices.filter((choice) => choice !== right))
					expect(overlapping, item.id).not.toContain(choice);
				expect(nfc(patternsOf(branch.lemma, entry!.family.root)), item.id).toContain(
					flat(branch.pattern!)
				);
			} else if (item.id.startsWith('jenis-')) {
				const { branch } = entry!;
				expect(right, item.id).toBe(KIND_LABEL[branch.kind]);
				expect(item.prompt, item.id).toContain(branch.pattern!);
				// Only patterns that lesson 3 lists, shown as they stand on the surface of the word.
				expect(lessonThreePatterns, item.id).toContain(branch.pattern!);
				expect(nfc(patternsOf(branch.lemma, entry!.family.root)), item.id).toContain(
					flat(branch.pattern!)
				);
				// A participle is shown with its participle sense when the gloss list has one.
				const gloss = shownGloss(item.prompt)!;
				expect(parts(branch.glossId!), item.id).toContain(gloss);
				if (['isim-fail', 'isim-maful'].includes(branch.kind)) {
					const participle = parts(branch.glossId!).find((part) => part.startsWith('yang '));
					if (participle) expect(gloss, item.id).toBe(participle);
					if (branch.kind === 'isim-maful') expect(gloss.startsWith('yang '), item.id).toBe(true);
				}
				const pattern = classifyPattern(branch.pattern!);
				expect(pattern.kinds, item.id).toContain(branch.kind);
				// A distractor is never a kind that the pattern allows, nor an isim fā‘il beside an adjective
				// or intensive form (the sources describe those as participles too).
				for (const choice of item.choices.filter((choice) => choice !== right)) {
					const kind = (Object.keys(KIND_LABEL) as WordKind[]).find(
						(k) => KIND_LABEL[k] === choice
					)!;
					expect(pattern.kinds, `${item.id}: ${choice}`).not.toContain(kind);
					if (['sifah-musyabbahah', 'mubalaghah'].includes(branch.kind))
						expect(kind, item.id).not.toBe('isim-fail');
				}
				// No word from the root of a verb asked in the lāzim and muta‘addī items.
				expect(LAZIM_ROOTS, item.id).not.toContain(entry!.family.root);
				if (pattern.status === 'ambigu') expect(branch.kindEvidence, item.id).toBeDefined();
			} else if (item.id.startsWith('lazim-')) {
				const page = item.sources.find((source) => source.startsWith('verb:'))!;
				const verb = verbs.get(page.split(':').slice(1, -1).join(':'));
				expect(verb, item.id).toBeDefined();
				expect(verb!.ar, item.id).toBe(item.arabic);
				expect(right.startsWith(verb!.transitive ? 'muta‘addī' : 'lāzim'), item.id).toBe(true);
			}
		}
	});

	it('uses the lesson spelling of the kind labels and no repeated reasons', () => {
		for (const item of all) {
			for (const text of [item.reason, item.prompt]) {
				expect(text, item.id).not.toMatch(/Isim alat|Ṣīghat/u);
				expect(text, item.id).not.toMatch(/(?<=[a-z,;] )(Isim|Ṣīghah|Ṣifah|Maṣdar)\b/u);
			}
			expect(item.reason, item.id).not.toMatch(/itulah bentuk/u);
		}
		const sat = all.filter((item) => item.id.startsWith('lazim-')).map((item) => item.prompt);
		expect(
			sat.filter((prompt) => prompt.includes('“duduk”')).length,
			'at most one verb of sitting'
		).toBeLessThanOrEqual(1);
	});

	it('gives each shown question a resolved, https source list', () => {
		for (const question of [
			...mizanMeaningQuestions,
			...mazidMeaningQuestions,
			...jenisMeaningQuestions,
			...mizanCheckpointQuestions,
			...mazidCheckpointQuestions,
			...jenisCheckpointQuestions
		]) {
			expect(
				question.sources.every((source) => source.href.startsWith('https://')),
				question.id
			).toBe(true);
			expect(
				question.sources.every((source) => source.label.trim()),
				question.id
			).toBe(true);
		}
		for (const question of [
			...mizanCheckpointQuestions,
			...mazidCheckpointQuestions,
			...jenisCheckpointQuestions
		]) {
			expect(question.id.startsWith('rm06-stage8-')).toBe(true);
			expect(question.kind).toBe('transfer');
			expect(question.context.startsWith('Titik cek Tahap 8 · ')).toBe(true);
		}
	});
});
