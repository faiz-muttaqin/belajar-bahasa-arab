/**
 * KB-01: kaidah dari modul aturan G-01 sampai G-05, lengkap dengan halaman dan jangkarnya, untuk
 * daftar kaidah per jenjang di `/kaidah/`. Modul berat: dipanggil dari `+page.server.ts` dan uji,
 * tidak dari komponen. Judul dan tautan disalin dari modul aturan; tidak ada teks kaidah baru.
 */
import { g02Rules } from './g02-rules.js';
import { grammarRules } from './grammar-rules.js';
import { phraseRules } from './phrase-rules.js';
import { allClauseRules } from './clause-rules-edge.js';
import { allSentenceRules } from './sentence-rules-extended.js';
import { kaidahLevels } from './jenjang-map.js';
import { levelIds, type LevelId } from './jenjang.js';

export type KaidahPage =
	| 'kaidah/'
	| 'kaidah/sharaf/'
	| 'kaidah/participle/'
	| 'kaidah/participle/amal/'
	| 'kaidah/masdar/'
	| 'kaidah/frasa/'
	| 'kaidah/kalimat/'
	| 'kaidah/klausa/';

export type KaidahRef = {
	id: string;
	title: string;
	stage: 'g01' | 'g02' | 'g03' | 'g04' | 'g05';
	page: KaidahPage;
	anchor: string;
};

/** Judul di modul aturan memakai tanda pisah untuk rentang; di daftar jenjang ditulis dengan kata. */
const plainTitle = (title: string) =>
	title.replace(/(\d)–(\d)/gu, '$1 sampai $2').replaceAll('–', ' dan ');

export const kaidahRefs: readonly KaidahRef[] = [
	...grammarRules.map((rule): KaidahRef => ({
		id: `g01.${rule.id}`,
		title: plainTitle(rule.title),
		stage: 'g01',
		page: 'kaidah/',
		anchor: rule.id
	})),
	...g02Rules.map((rule): KaidahRef => ({
		id: rule.id,
		title: plainTitle(rule.title),
		stage: 'g02',
		page: rule.page,
		anchor: rule.id
	})),
	...phraseRules.map((rule): KaidahRef => ({
		id: `g03.${rule.id}`,
		title: plainTitle(rule.title),
		stage: 'g03',
		page: 'kaidah/frasa/',
		anchor: rule.id
	})),
	...allSentenceRules.map((rule): KaidahRef => ({
		id: `g04.${rule.id}`,
		title: plainTitle(rule.title),
		stage: 'g04',
		page: 'kaidah/kalimat/',
		anchor: rule.id
	})),
	...allClauseRules.map((rule): KaidahRef => ({
		id: `g05.${rule.id}`,
		title: plainTitle(rule.title),
		stage: 'g05',
		page: 'kaidah/klausa/',
		anchor: rule.id
	}))
];

export type KaidahLevelGroup = {
	level: LevelId;
	items: readonly (KaidahRef & { level: LevelId })[];
};

/** Kaidah dikelompokkan per jenjang, urut jenjang lalu urutan modul. Jenjang kosong dilewati. */
export function kaidahByLevel(): KaidahLevelGroup[] {
	const withLevel = kaidahRefs.map((ref) => {
		const level = kaidahLevels[ref.id];
		if (!level) throw new Error(`Kaidah tanpa jenjang: ${ref.id}`);
		return { ...ref, level };
	});
	return levelIds
		.map((level) => ({ level, items: withLevel.filter((item) => item.level === level) }))
		.filter((group) => group.items.length > 0);
}
