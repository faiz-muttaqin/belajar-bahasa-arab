import { describe, expect, it } from 'vitest';
import { kaidahLevels } from './jenjang-map.js';
import { kaidahByLevel } from './jenjang-kaidah.js';
import { kaidahCompetencies, kaidahRecallItemId } from './kaidah-competencies.js';
import { orderTasks } from './kaidah-composition.js';
import {
	composeOrderItems,
	kaidahEntries,
	validateComposition,
	validateKaidahRegistry
} from './kaidah-registry.js';
import { evidenceItems } from './lessons/index.js';
import { ordinalNumbersTable, ordinalPhraseRules } from './phrase-rules-kb05b.js';
import { validateReferenceTable } from '#lib/domain/reference/table.js';
import { phraseRules, validatePhraseRules } from './phrase-rules.js';
import { allSentenceRules } from './sentence-rules-extended.js';
import { sentenceKb05bRules } from './sentence-rules-kb05b.js';
import { validateSentenceRules } from './sentence-rules.js';

const rule = (id: string) => sentenceKb05bRules.find((item) => item.id === id)!;
const example = (ruleId: string, id: string) =>
	rule(ruleId).examples.find((item) => item.id === id)!;
const kaidahIdsKb05b = ['g04.munada', 'g04.taajjub', 'g04.ism-tafdil', 'g03.ordinal-numbers'];

/** Same word-level harakat check as the KB-02 lessons: every Arabic word carries a vowel mark. */
function undiacritisedWords(text: string) {
	const diacritic = /[ً-ْٰ]/u;
	return (text.match(/[ء-ي]+[ً-ْٰ]*(?:[ء-ي][ً-ْٰ]*)*/gu) ?? []).filter((word) => !diacritic.test(word));
}

describe('KB-05b: munādā, ta‘ajjub, isim tafḍīl and bilangan urutan', () => {
	it('adds three G-04 groups and one G-03 group, all sourced drafts', () => {
		expect(sentenceKb05bRules.map((item) => item.id)).toEqual(['munada', 'taajjub', 'ism-tafdil']);
		expect(sentenceKb05bRules.map((item) => item.examples.length)).toEqual([4, 4, 5]);
		expect(ordinalPhraseRules.map((item) => item.id)).toEqual(['ordinal-numbers']);
		expect(ordinalPhraseRules[0]!.examples).toHaveLength(4);
		for (const item of [...sentenceKb05bRules, ...ordinalPhraseRules]) {
			expect(item.reviewStatus).toBe('draft');
			expect(item.sources.length).toBeGreaterThanOrEqual(2);
			expect(item.limitation.length).toBeGreaterThan(80);
			expect(item.exercise.answer.trim()).not.toBe('');
		}
		expect(validateSentenceRules(sentenceKb05bRules)).toEqual([]);
		expect(validatePhraseRules(ordinalPhraseRules)).toEqual([]);
		expect(allSentenceRules.slice(-3)).toEqual(sentenceKb05bRules);
		expect(phraseRules.at(-1)!.id).toBe('ordinal-numbers');
	});

	it('is registered with stable IDs, competencies, a level and recall evidence', () => {
		expect(validateKaidahRegistry()).toEqual([]);
		for (const id of kaidahIdsKb05b) {
			expect(
				kaidahEntries.some((entry) => entry.id === id),
				id
			).toBe(true);
			expect(kaidahCompetencies[id]!.length, id).toBeGreaterThan(0);
			expect(
				evidenceItems.some((item) => item.id === kaidahRecallItemId(id)),
				id
			).toBe(true);
		}
		expect(kaidahLevels['g03.ordinal-numbers']).toBe('L3');
		expect(kaidahLevels['g04.munada']).toBe('L5');
		expect(kaidahLevels['g04.ism-tafdil']).toBe('L5');
		expect(kaidahLevels['g04.taajjub']).toBe('L7');
		const byLevel = kaidahByLevel();
		for (const id of kaidahIdsKb05b)
			expect(
				byLevel.some((group) => group.items.some((item) => item.id === id)),
				id
			).toBe(true);
	});

	it('ties bilangan urutan to the KB-02 numbers lesson through competency CB-26', () => {
		expect(kaidahCompetencies['g03.ordinal-numbers']).toContain('CB-26');
		expect(
			evidenceItems.some(
				(item) =>
					item.id === kaidahRecallItemId('g03.ordinal-numbers') && item.lessonId === 'lesson-l3-01'
			)
		).toBe(true);
	});

	it('gives each kaidah a composition task that can be answered from the example', () => {
		const ids = [
			'kaidah-compose-frasa-bilangan-urutan',
			'kaidah-compose-kalimat-munada',
			'kaidah-compose-kalimat-taajjub',
			'kaidah-compose-kalimat-tafdil'
		];
		for (const id of ids)
			expect(
				orderTasks.some((task) => task.id === id),
				id
			).toBe(true);
		expect(validateComposition()).toEqual([]);
		const items = composeOrderItems().filter((item) => ids.includes(item.id));
		expect(items).toHaveLength(4);
		for (const item of items) expect(item.pool).not.toEqual(item.answer);
	});

	it('shows munādā mabnī on ḍamma for a single name and manṣūb for a muḍāf', () => {
		for (const id of ['mn-alam', 'mn-nakirah']) {
			const vocative = example('munada', id).tokens[1]!;
			expect(vocative.role).toBe('vocative');
			expect(vocative.arabic.endsWith('ُ')).toBe(true);
			// Mabnī: no case label and no tanwin.
			expect(vocative.irab).toBeUndefined();
		}
		const [, head, tail] = example('munada', 'mn-mudhaf').tokens;
		expect(head).toMatchObject({ role: 'vocative', irab: 'nasb', marker: 'fatḥa' });
		expect(head!.arabic.endsWith('َ')).toBe(true);
		expect(tail).toMatchObject({ irab: 'jarr', marker: 'kasra' });
		const ayyuha = example('munada', 'mn-ayyuha').tokens;
		expect(ayyuha[1]!.arabic).toBe('أَيُّهَا');
		expect(ayyuha[2]!.arabic.startsWith('الْ') || ayyuha[2]!.arabic.startsWith('الطَّ')).toBe(true);
		expect(ayyuha[2]!.irab).toBe('raf');
	});

	it('shows ta‘ajjub as mā + af‘ala + manṣūb object, and af‘il bi + majrūr', () => {
		for (const id of ['tj-garden', 'tj-train', 'tj-night']) {
			const [ma, verb, object] = example('taajjub', id).tokens;
			expect(ma!.arabic).toBe('مَا');
			expect(verb!.role).toBe('verb');
			expect(verb!.arabic).toMatch(/^أَ.+َ$/u);
			expect(object).toMatchObject({ role: 'object', irab: 'nasb', marker: 'fatḥa' });
			expect(object!.arabic.startsWith('الْ') || object!.arabic.startsWith('الل')).toBe(true);
		}
		const [verb, agent] = example('taajjub', 'tj-afil').tokens;
		expect(verb!.arabic).toMatch(/^أَ.+ْ$/u);
		expect(agent!.arabic.startsWith('بِ')).toBe(true);
		expect(agent).toMatchObject({ irab: 'jarr', marker: 'kasra' });
	});

	it('keeps isim tafḍīl masculine without الْ and agreeing with الْ', () => {
		const feminineTopic = example('ism-tafdil', 'tf-min-feminine').tokens;
		expect(feminineTopic[0]!.detail).toMatch(/mu’annath/u);
		expect(feminineTopic[1]!.arabic).toBe('أَصْغَرُ');
		expect(example('ism-tafdil', 'tf-min-big').tokens[2]!.arabic).toBe('مِنَ');
		const masculine = example('ism-tafdil', 'tf-al-masc').tokens;
		expect(masculine[1]!.arabic).toBe('الْأَكْبَرُ');
		const feminine = example('ism-tafdil', 'tf-al-fem').tokens;
		expect(feminine[0]!.arabic).toBe('الْغُرْفَةُ');
		expect(feminine[1]!.arabic).toBe('الْكُبْرَى');
		const idafah = example('ism-tafdil', 'tf-idafah').tokens;
		expect(idafah[1]!.arabic.endsWith('ُ')).toBe(true);
		expect(idafah[2]).toMatchObject({ irab: 'jarr', marker: 'kasra' });
	});

	it('makes the ordinal follow its noun in gender, definiteness and case', () => {
		const find = (id: string) => ordinalPhraseRules[0]!.examples.find((item) => item.id === id)!;
		const [man, nat] = find('on-masculine').tokens;
		expect(man!.irab).toBe(nat!.irab);
		expect(nat!.arabic.endsWith('ةُ')).toBe(false);
		const [femMan, femNat] = find('on-feminine').tokens;
		expect(femMan!.arabic.endsWith('ةُ') && femNat!.arabic.endsWith('ةُ')).toBe(true);
		expect(find('on-first-feminine').tokens[1]!.arabic).toBe('الْأُولَى');
		const jarr = find('on-jarr').tokens;
		expect(jarr[1]!.irab).toBe('jarr');
		expect(jarr[2]!.irab).toBe('jarr');
	});

	it('lists the ordinals 1 to 10 in both genders from a sourced table', () => {
		expect(validateReferenceTable(ordinalNumbersTable)).toEqual([]);
		expect(ordinalNumbersTable.rows).toHaveLength(10);
		expect(ordinalNumbersTable.sources.some((url) => url.includes('libretexts.org'))).toBe(true);
		const byId = new Map(ordinalNumbersTable.rows.map((row) => [row.id, row]));
		expect(byId.get('urutan-1')!.cells).toMatchObject({
			masculine: 'الْأَوَّل',
			feminine: 'الْأُولَى'
		});
		expect(byId.get('urutan-2')!.cells.masculine).toBe('الثَّانِي');
		expect(byId.get('urutan-2')!.explanation).toMatch(/manqūṣ/u);
		// From the second on, the feminine form is the masculine one plus the tā’ marbūṭah.
		for (const [id, row] of byId) {
			if (id === 'urutan-1') continue;
			const { masculine, feminine } = row.cells as Record<string, string>;
			expect(feminine!.startsWith(masculine!.replace(/ِ$/u, '')), id).toBe(true);
			expect(feminine!.endsWith('ة'), id).toBe(true);
		}
		expect(ordinalPhraseRules[0]!.sources.length).toBeGreaterThanOrEqual(3);
	});

	it('states the four uses of isim tafḍīl and the reason it has no tanwin', () => {
		const tafdil = rule('ism-tafdil');
		expect(tafdil.keyRule).toContain('empat bentuk');
		expect(tafdil.keyRule).toContain('كُبْرَى الْبَنَاتِ');
		expect(tafdil.keyRule).toContain('mamnū‘ min aṣ-ṣarf');
		expect(tafdil.sources.some((source) => source.name.includes('empat bentuk'))).toBe(true);
	});

	it('records the disagreement about the status of af‘il bi instead of choosing', () => {
		const text = JSON.stringify(rule('taajjub'));
		expect(text).toContain('berbeda pendapat');
		expect(text).toContain('Qaṭr an-Nadā menyebutnya fi‘il māḍī');
		expect(text).not.toContain('mabnī ‘alā sukūn');
	});

	it('cites the lesson on أَيُّهَا for the vocative with الْ', () => {
		expect(rule('munada').sources.some((source) => source.url.endsWith('lesson-82/part-4'))).toBe(
			true
		);
	});

	it('writes every Arabic word with harakat and uses no em dash', () => {
		const strings: string[] = [];
		const walk = (value: unknown, key = '') => {
			if (typeof value === 'string') {
				if (key !== 'url' && key !== 'name' && key !== 'locator') strings.push(value);
			} else if (Array.isArray(value)) value.forEach((item) => walk(item));
			else if (value && typeof value === 'object')
				Object.entries(value).forEach(([name, item]) => walk(item, name));
		};
		walk(sentenceKb05bRules);
		walk(ordinalPhraseRules);
		expect(strings.some((text) => /[؀-ۿ]/u.test(text))).toBe(true);
		for (const text of strings) {
			expect(undiacritisedWords(text), text).toEqual([]);
			expect(text).not.toContain('—');
		}
		for (const item of [...sentenceKb05bRules, ...ordinalPhraseRules])
			for (const source of item.sources) {
				expect(source.url.startsWith('https://')).toBe(true);
				expect(source.name).not.toContain('—');
			}
	});
});
