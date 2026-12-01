import { describe, expect, it } from 'vitest';
import { rootFamilies, rootFamilyByRoot } from '#lib/content/root-families/index.js';
import { groupBranches, kindsOf, previewBranches, romanForm, sourceLabel } from './present.js';
import { WORD_KINDS } from './types.js';

const ghfr = rootFamilyByRoot('غفر')!;

describe('groupBranches', () => {
	it('keeps the taxonomy order and drops empty groups', () => {
		const groups = groupBranches(ghfr);
		const order = groups.map((group) => WORD_KINDS.indexOf(group.kind));
		expect(order).toEqual([...order].sort((a, b) => a - b));
		expect(groups.every((group) => group.branches.length > 0)).toBe(true);
		expect(groups.reduce((sum, group) => sum + group.branches.length, 0)).toBe(
			ghfr.branches.length
		);
	});

	it('lists the kinds of the owner’s example', () => {
		expect(kindsOf(ghfr)).toEqual(
			expect.arrayContaining([
				'fiil',
				'masdar',
				'isim-fail',
				'isim-maful',
				'mubalaghah',
				'isim-ala'
			])
		);
	});
});

describe('previewBranches', () => {
	it('returns at most six branches of different kinds first', () => {
		const picked = previewBranches(ghfr);
		expect(picked).toHaveLength(6);
		expect(new Set(picked.map((branch) => branch.kind)).size).toBe(6);
	});

	it('leaves out the word the card belongs to, with or without harakat', () => {
		expect(previewBranches(ghfr, 'غَفَرَ').some((b) => b.id === 'ghfr-ghafara')).toBe(false);
		expect(previewBranches(ghfr, 'غفر').some((b) => b.id === 'ghfr-ghafara')).toBe(false);
		expect(previewBranches(ghfr).some((b) => b.id === 'ghfr-ghafara')).toBe(true);
	});

	it('honours a smaller limit and never repeats a branch', () => {
		for (const family of rootFamilies) {
			const picked = previewBranches(family, undefined, 4);
			expect(picked.length).toBeLessThanOrEqual(4);
			expect(new Set(picked.map((b) => b.id)).size).toBe(picked.length);
		}
	});
});

describe('labels', () => {
	it('writes verb forms in roman numerals', () => {
		expect(romanForm(10)).toBe('X');
		expect(romanForm(4)).toBe('IV');
	});
	it('names every source a branch can cite', () => {
		const ids = new Set(
			rootFamilies.flatMap((family) =>
				family.branches.flatMap((b) => b.sources.map((s) => s.sourceId))
			)
		);
		for (const id of ids) expect(sourceLabel(id)).not.toBe(id);
	});
});
