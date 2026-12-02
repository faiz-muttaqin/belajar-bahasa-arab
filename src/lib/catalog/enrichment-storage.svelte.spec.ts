import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readEnrichmentCache, saveEnrichmentCache } from './storage.js';
import { ENRICHMENT_REVISION, type VerbEnrichment } from '#lib/domain/sharaf/enrichment.js';

// TEST FIXTURE — the browser runner uses an isolated origin, not the owner's database.
const fixture: VerbEnrichment = {
	schema: 1,
	attribution: 'test fixture',
	totals: { wiktionary: 1, recall: 0 },
	wk: [['كَتَبَ', 1, '', '', '', '', '', 'menulis', '', 'كتب']],
	rc: []
};
const database = 'belajar-bahasa-arab-materi';

async function reset() {
	await new Promise<void>((resolve, reject) => {
		const request = indexedDB.deleteDatabase(database);
		request.onsuccess = () => resolve();
		request.onerror = () => reject(request.error);
		request.onblocked = () => reject(new Error('Test database is still open'));
	});
}

async function seed(revision: string, data: unknown) {
	const db = await new Promise<IDBDatabase>((resolve, reject) => {
		const request = indexedDB.open(database, 2);
		request.onupgradeneeded = () => {
			request.result.createObjectStore('packages');
			request.result.createObjectStore('sharaf-lexicon');
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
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
		expect(await readEnrichmentCache()).toBeUndefined();
		expect(await saveEnrichmentCache(fixture)).toBe(true);
		expect(await readEnrichmentCache()).toEqual(fixture);
		const db = await new Promise<IDBDatabase>((resolve, reject) => {
			const request = indexedDB.open(database);
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
		const values = await Promise.all(
			['packages', 'sharaf-lexicon'].map(
				(store) =>
					new Promise<unknown>((resolve, reject) => {
						const request = db.transaction(store).objectStore(store).get('active');
						request.onsuccess = () => resolve(request.result);
						request.onerror = () => reject(request.error);
					})
			)
		);
		expect(db.version).toBe(2);
		db.close();
		expect(values).toEqual(['original catalog', 'original lexicon']);
	});

	it('ignores corrupt records and never overwrites a good copy with invalid data', async () => {
		await seed(ENRICHMENT_REVISION, { ...fixture, wk: [null] });
		expect(await readEnrichmentCache()).toBeUndefined();
		expect(await saveEnrichmentCache(fixture)).toBe(true);
		expect(await saveEnrichmentCache({ ...fixture, wk: [null] } as unknown as VerbEnrichment)).toBe(
			false
		);
		expect(await readEnrichmentCache()).toEqual(fixture);
	});
});
