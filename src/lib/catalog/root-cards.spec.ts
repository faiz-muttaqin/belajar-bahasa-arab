import { describe, expect, it } from 'vitest';
import { rootFamilies } from '#lib/content/root-families/index.js';
import {
	ROOT_MAP_PATH,
	ROOT_SEARCH_PATH,
	rootCardPath,
	toRootCard,
	toRootMap,
	toRootSearchRow
} from '#lib/domain/roots/card-data.js';
import { createRootCardLoader } from './root-cards.js';

/** A synthetic root (three identical letters, no Arabic word has it): never curated, so these tests do not break when a wave adds a real root. */
const SYNTHETIC_ROOT = 'ظظظ';

function host(overrides: Record<string, () => unknown> = {}) {
	const requests: string[] = [];
	const files: Record<string, unknown> = {
		[ROOT_MAP_PATH]: toRootMap(rootFamilies),
		[ROOT_SEARCH_PATH]: { schema: 1, rows: rootFamilies.map(toRootSearchRow) },
		...Object.fromEntries(rootFamilies.map((f) => [rootCardPath(f.slug), toRootCard(f)]))
	};
	const read = async (path: string) => {
		requests.push(path);
		if (overrides[path]) return overrides[path]!();
		if (!(path in files)) throw new Error('404 ' + path);
		return structuredClone(files[path]);
	};
	return { read, requests };
}

describe('root card loader', () => {
	it('reads the map once and only the card of a curated root', async () => {
		const { read, requests } = host();
		const loader = createRootCardLoader(read);
		expect(requests).toEqual([]);
		const card = await loader.cardFor('غ ف ر');
		expect(card?.slug).toBe('ghfr');
		await loader.cardFor('غفر');
		await loader.cardFor('كتب');
		expect(requests).toEqual([ROOT_MAP_PATH, rootCardPath('ghfr'), rootCardPath('ktb')]);
	});

	it('requests nothing for a root that is not curated, so there is no 404', async () => {
		const { read, requests } = host();
		const loader = createRootCardLoader(read);
		expect(await loader.cardFor(SYNTHETIC_ROOT)).toBeUndefined();
		expect(await loader.cardFor('')).toBeUndefined();
		expect(await loader.cardFor(undefined)).toBeUndefined();
		expect(requests).toEqual([ROOT_MAP_PATH]);
	});

	it('answers whether a root is curated from the map alone', async () => {
		const { read, requests } = host();
		const loader = createRootCardLoader(read);
		expect(await loader.isCurated('غ ف ر')).toBe(true);
		expect(await loader.isCurated(SYNTHETIC_ROOT)).toBe(false);
		expect(await loader.isCurated(undefined)).toBe(false);
		expect(requests).toEqual([ROOT_MAP_PATH]);
	});

	it('shares an in-flight read between cards of the same root', async () => {
		const { read, requests } = host();
		const loader = createRootCardLoader(read);
		await Promise.all([loader.cardFor('غفر'), loader.cardFor('غفر'), loader.cardFor('غ ف ر')]);
		expect(requests.filter((path) => path === rootCardPath('ghfr'))).toHaveLength(1);
		expect(requests.filter((path) => path === ROOT_MAP_PATH)).toHaveLength(1);
	});

	it('does not cache a failure, for the map, a card or the search rows', async () => {
		let failing = true;
		const { read } = host({
			[ROOT_MAP_PATH]: () => {
				if (failing) throw new Error('offline');
				return toRootMap(rootFamilies);
			},
			[rootCardPath('ghfr')]: () => {
				if (failing) throw new Error('offline');
				return toRootCard(rootFamilies.find((f) => f.slug === 'ghfr')!);
			},
			[ROOT_SEARCH_PATH]: () => {
				if (failing) throw new Error('offline');
				return { schema: 1, rows: rootFamilies.map(toRootSearchRow) };
			}
		});
		const loader = createRootCardLoader(read);
		await expect(loader.cardFor('غفر')).rejects.toThrow('offline');
		await expect(loader.searchRows()).rejects.toThrow('offline');
		failing = false;
		expect((await loader.cardFor('غفر'))?.slug).toBe('ghfr');
		expect((await loader.searchRows()).length).toBe(rootFamilies.length);
	});

	it('rejects a card that is malformed or belongs to another root', async () => {
		const other = toRootCard(rootFamilies.find((f) => f.slug === 'ktb')!);
		const { read } = host({ [rootCardPath('ghfr')]: () => other });
		await expect(createRootCardLoader(read).cardFor('غفر')).rejects.toThrow('Invalid root card');
		const bad = host({ [ROOT_MAP_PATH]: () => ({ schema: 2 }) });
		await expect(createRootCardLoader(bad.read).cardFor('غفر')).rejects.toThrow('Invalid root map');
		const badSearch = host({ [ROOT_SEARCH_PATH]: () => ({ schema: 1, rows: [{}] }) });
		await expect(createRootCardLoader(badSearch.read).searchRows()).rejects.toThrow(
			'Invalid root search index'
		);
	});

	it('reads the search rows once', async () => {
		const { read, requests } = host();
		const loader = createRootCardLoader(read);
		await loader.searchRows();
		await loader.searchRows();
		expect(requests).toEqual([ROOT_SEARCH_PATH]);
	});
});
