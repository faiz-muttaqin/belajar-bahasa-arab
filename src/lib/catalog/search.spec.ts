import { describe, expect, it } from 'vitest';
import { indexCatalog, searchCatalog, searchKinds } from './search.js';
import { isCatalog, type Catalog, type KaidahSearchRecord } from './types.js';

const record: KaidahSearchRecord = {
	id: 'g03.idafah-jar',
	stage: 'g03',
	title: 'Iḍāfah dan ḥarf jarr',
	arabicTerm: 'الْإِضَافَةُ',
	summary: 'Dua isim yang saling terhubung.',
	statement: 'Muḍāf tidak bertanwin.',
	page: 'kaidah/frasa/',
	anchor: 'idafah-jar',
	exampleArabic: ['بَابُ', 'الْبَيْتِ']
};
const catalog: Catalog = {
	schemaVersion: 1,
	version: 'a'.repeat(64),
	lessons: [],
	vocabulary: [],
	references: [],
	kaidah: [record]
};

describe('G-06 kaidah in the search index', () => {
	it('adds the kaidah kind with a label', () => {
		expect(searchKinds.kaidah).toBe('Kaidah');
	});

	it('finds a kaidah by title, Arabic term, statement and example word', () => {
		const index = indexCatalog(catalog);
		for (const query of ['idafah', 'الاضافة', 'bertanwin', 'بيت']) {
			const hits = searchCatalog(index, query, 'kaidah');
			expect(
				hits.map((hit) => hit.href),
				query
			).toEqual(['kaidah/frasa/#idafah-jar']);
		}
	});

	it('keeps kaidah out of other kinds and still works for an older catalogue', () => {
		expect(searchCatalog(indexCatalog(catalog), 'idafah', 'word')).toEqual([]);
		const { kaidah, ...old } = catalog;
		void kaidah;
		expect(isCatalog(old)).toBe(true);
		expect(searchCatalog(indexCatalog(old), 'idafah', 'kaidah')).toEqual([]);
	});

	it('accepts a catalogue with kaidah records and rejects a malformed one', () => {
		expect(isCatalog(catalog)).toBe(true);
		expect(isCatalog({ ...catalog, kaidah: [{ id: 1 }] })).toBe(false);
		expect(isCatalog({ ...catalog, kaidah: 'x' })).toBe(false);
	});
});
