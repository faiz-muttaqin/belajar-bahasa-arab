import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readEnrichmentCache, saveEnrichmentCache } from './storage.js';
import { ENRICHMENT_REVISION, type VerbEnrichment } from '#lib/domain/sharaf/enrichment.js';

// TEST FIXTURE — other browser specs can run concurrently on the same origin.
const fixture: VerbEnrichment = {
	schema: 1,
	attribution: 'test fixture',
	totals: { wiktionary: 1, recall: 0 },
	wk: [['كَتَبَ', 1, '', '', '', '', '', 'menulis', '', 'كتب']],
	rc: []
};
const database = 'belajar-bahasa-arab-enrichment-fixture';

async function reset() {
	await new Promise<void>((resolve, reject) => {
		const request = indexedDB.deleteDatabase(database);
		request.onsuccess = () => resolve();
		request.onerror = () => reject(request.error);
		request.onblocked = () => reject(new Error('Test database is still open'));
	});
}

function openFixtureCatalog() {
	return new Promise<IDBDatabase>((resolve, reject) => {
		const request = indexedDB.open(database, 2);
		request.onupgradeneeded = () => {
			request.result.createObjectStore('packages');
			request.result.createObjectStore('sharaf-lexicon');
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}

async function seed(revision: string, data: unknown) {
	const db = await openFixtureCatalog();
	await new Promise<void>((resolve, reject) => {
		const tx = db.transaction(['packages', 'sharaf-lexicon'], 'readwrite');
		tx.objectStore('packages').put('original catalog', 'active');
		tx.objectStore('sharaf-lexicon').put('original lexicon', 'active');
		tx.objectStore('sharaf-lexicon').put({ revision, data }, 'enrichment');
		tx.oncomplete = () => resolve();
		tx.onabort = () => reject(tx.error);
	});
	db.close();
}

beforeEach(reset);
afterEach(reset);

describe('offline verb enrichment cache', () => {
	it('replaces an outdated copy without altering the existing catalog or lexicon', async () => {
		await seed('older-revision', fixture);
		expect(await readEnrichmentCache(openFixtureCatalog)).toBeUndefined();
		expect(await saveEnrichmentCache(fixture, openFixtureCatalog)).toBe(true);
		expect(await readEnrichmentCache(openFixtureCatalog)).toEqual(fixture);
		const db = await new Promise<IDBDatabase>((resolve, reject) => {
			const request = indexedDB.open(database);
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
		const tx = db.transaction(['packages', 'sharaf-lexicon']);
		const catalog = tx.objectStore('packages').get('active');
		const lexicon = tx.objectStore('sharaf-lexicon').get('active');
		await new Promise<void>((resolve, reject) => {
			tx.oncomplete = () => resolve();
			tx.onabort = () => reject(tx.error);
		});
		expect(db.version).toBe(2);
		db.close();
		expect([catalog.result, lexicon.result]).toEqual(['original catalog', 'original lexicon']);
	});

	it('ignores corrupt records and never overwrites a good copy with invalid data', async () => {
		await seed(ENRICHMENT_REVISION, { ...fixture, wk: [null] });
		expect(await readEnrichmentCache(openFixtureCatalog)).toBeUndefined();
		expect(await saveEnrichmentCache(fixture, openFixtureCatalog)).toBe(true);
		expect(
			await saveEnrichmentCache(
				{ ...fixture, wk: [null] } as unknown as VerbEnrichment,
				openFixtureCatalog
			)
		).toBe(false);
		expect(await readEnrichmentCache(openFixtureCatalog)).toEqual(fixture);
	});

	it('continues without a cache when browser storage is unavailable', async () => {
		const unavailable = async (): Promise<IDBDatabase> => {
			throw new Error('blocked');
		};
		expect(await readEnrichmentCache(unavailable)).toBeUndefined();
		expect(await saveEnrichmentCache(fixture, unavailable)).toBe(false);
	});
});
