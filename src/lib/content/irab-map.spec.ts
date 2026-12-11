import { describe, expect, it } from 'vitest';
import { irabBank } from './lessons/irab-bank.js';
import { irabMapGroups, irabMapItems } from './irab-map.js';
import { kaidahIndex } from './kaidah-registry.js';

const bank = irabBank as unknown as Record<string, { tokens: { ar: string }[]; tr: string }>;
// The conjunction وَ is written attached to the next word.
const joinTokens = (tokens: { ar: string }[]) =>
	tokens.reduce(
		(text, token) => (!text || text.endsWith('وَ') ? text + token.ar : text + ' ' + token.ar),
		''
	);
const sentences = new Map(
	Object.values(bank).map((item) => [joinTokens(item.tokens).normalize('NFC') + '.', item])
);

describe('KB-07b i‘rab map', () => {
	it('has the four groups of Al-Ājurrūmiyyah and two reference groups', () => {
		expect(irabMapGroups.map((group) => group.id)).toEqual([
			'marfuat',
			'manshubat',
			'majrurat',
			'tawabi',
			'mudhari',
			'tanda'
		]);
		expect(irabMapGroups[0]!.items).toHaveLength(7);
		expect(irabMapGroups[1]!.items).toHaveLength(13);
		expect(irabMapGroups[2]!.items).toHaveLength(3);
		expect(irabMapGroups[3]!.items).toHaveLength(4);
		expect(irabMapItems).toHaveLength(38);
		expect(new Set(irabMapItems.map((item) => item.id)).size).toBe(irabMapItems.length);
	});

	it('links only to kaidah that exist, and names the items that have none', () => {
		for (const item of irabMapItems)
			for (const id of item.kaidah) expect(kaidahIndex.has(id), `${item.id} ${id}`).toBe(true);
		const gaps = irabMapItems.filter((item) => !item.kaidah.length).map((item) => item.id);
		expect(gaps).toEqual(['masdar', 'maful-ajlih', 'maful-maah', 'tawkid', 'badal']);
		for (const item of irabMapItems.filter((entry) => !entry.kaidah.length))
			expect(item.note ?? '', item.id).not.toContain('Belum ada kaidah');
	});

	it('takes every example from a sentence of the i‘rab bank, with its own translation', () => {
		let examples = 0;
		for (const item of irabMapItems)
			if (item.example) {
				examples++;
				const bankSentence = sentences.get(item.example.sentence.normalize('NFC'));
				expect(bankSentence, item.id).toBeDefined();
				expect(bankSentence!.tr, item.id).toBe(item.example.translation);
				expect(
					bankSentence!.tokens.some((token) => token.ar === item.example!.word),
					item.id
				).toBe(true);
			}
		expect(examples).toBeGreaterThanOrEqual(16);
	});

	it('covers every kaidah of the topics named in the task', () => {
		const linked = new Set(irabMapItems.flatMap((item) => item.kaidah));
		for (const id of [
			'g04.nawasikh',
			'g04.kana-sisters',
			'g04.inna-sisters',
			'g03.asma-khamsa',
			'g04.khabar-types',
			'g04.la-jins',
			'g05.istitsna-edge',
			'g05.adjuncts',
			'g05.tamyiz-numbers',
			'g05.hal-types',
			'g05.conditions',
			'g04.amr',
			'g04.munada'
		])
			expect(linked.has(id), id).toBe(true);
	});
});
