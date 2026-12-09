import { describe, expect, it, vi } from 'vitest';
import { dictionaryPilot } from '#lib/content/dictionary-pilot.js';
import { normalizeArabicSearch } from '#lib/domain/sharaf/lexicon.js';
import {
	buildDictionaryAssets,
	createDictionaryLoader,
	dictionaryAssetPaths,
	dictionaryBucketId,
	dictionaryBucketPath,
	dictionaryShardPath,
	DICTIONARY_MANIFEST_PATH,
	MAX_DICTIONARY_SHARDS_PER_STEP,
	type DictionaryAssets,
	type DictionaryCursor
} from './shards.js';
import { searchDictionary, type DictionaryEntry } from './senses.js';

const revision = 'a'.repeat(16);
const seed = dictionaryPilot[0]!;
const seedSense = seed.senses[0]!;
const isShardPath = (path: string) => /^[a-f0-9]+-\d+\.json$/.test(path);

/** In-memory static host that records every path requested. */
function host(assets: DictionaryAssets, onRead?: (path: string) => void) {
	// Copies, so a test that corrupts one file cannot leak into the next test.
	const copy = structuredClone(assets);
	const files = new Map<string, unknown>([[DICTIONARY_MANIFEST_PATH, copy.manifest]]);
	copy.shards.forEach((shard, id) =>
		files.set(dictionaryShardPath(copy.manifest.revision, id), shard)
	);
	copy.buckets.forEach((bucket, id) =>
		files.set(dictionaryBucketPath(copy.manifest.revision, id), bucket)
	);
	const requests: string[] = [];
	const read = async (path: string) => {
		requests.push(path);
		onRead?.(path);
		if (!files.has(path)) throw new Error('404 ' + path);
		return structuredClone(files.get(path));
	};
	return { files, requests, read };
}

async function drain(cursor: DictionaryCursor) {
	const ids: string[] = [];
	let pages = 0;
	for (;;) {
		const page = await cursor.next();
		pages++;
		ids.push(...page.entries.map((entry) => entry.id));
		if (page.exhausted) return { ids, pages };
		if (pages > 10_000) throw new Error('cursor does not terminate');
	}
}

/** Entries with shared prefixes, homographs, forms, roots and shared gloss text. */
function corpus(count: number): DictionaryEntry[] {
	const letters = [...'كتبمعلسرد'];
	return Array.from({ length: count }, (_, i) => {
		const lemma =
			letters[i % 9]! + letters[Math.floor(i / 9) % 9]! + letters[Math.floor(i / 81) % 9]! + 'ا';
		return {
			...seed,
			id: 'c' + i,
			lemma: i % 7 === 0 ? lemma + 'َ' : lemma,
			root: i % 3 === 0 ? { ...seed.root!, ar: 'كتب' } : i % 3 === 1 ? undefined : seed.root,
			senses: [
				{
					...seedSense,
					id: 's',
					glossId: ['membaca buku', 'kantor', 'buku', 'menulis surat'][i % 4]!
				},
				...(i % 5 === 0 ? [{ ...seedSense, id: 't', glossId: 'tulisan ' + (i % 11) }] : [])
			],
			forms: i % 6 === 0 ? [{ ...seed.forms[0]!, ar: lemma + 'ات' }] : []
		};
	});
}

describe('P7.7 paginated static index: completeness', () => {
	const queries = [
		'ك',
		'كت',
		'كتب',
		'كُتُب',
		'كتاب',
		'كتابات',
		'مكتب',
		'م',
		'zzz',
		'b',
		'bu',
		'buku',
		'ukuk',
		'menulis',
		'membaca buku',
		'tulis',
		'tulisan 3',
		'kantor',
		'antor',
		'x'
	];
	for (const [name, entries, shardSize, pageSize] of [
		['pilot, one entry per shard', [...dictionaryPilot], 1, 2],
		['mixed corpus, small shards and pages', corpus(400), 7, 5],
		['mixed corpus, default page size', corpus(400), 128, 20]
	] as const) {
		it('returns exactly the in-memory search result, in the same order: ' + name, async () => {
			const assets = buildDictionaryAssets(entries, revision, shardSize);
			const ordered = assets.shards.flat();
			const loader = createDictionaryLoader(host(assets).read);
			for (const query of queries) {
				for (const [pos, register] of [
					['all', 'all'],
					['verb', 'all'],
					['all', 'msa']
				] as const) {
					const cursor = await loader.open(query, { pos, register, pageSize });
					const { ids } = await drain(cursor);
					expect(ids, query + ' ' + pos + ' ' + register).toEqual(
						searchDictionary(ordered, query, pos, register).map((entry) => entry.id)
					);
				}
			}
		});
	}

	it('keeps homographs and different spellings as separate results', async () => {
		const spelled = ['كَتَبَ', 'كُتِبَ', 'كتب'].map((lemma, i) => ({
			...seed,
			id: 'h' + i,
			lemma,
			forms: [],
			root: undefined
		}));
		const assets = buildDictionaryAssets(spelled, revision, 1);
		const loader = createDictionaryLoader(host(assets).read);
		const { ids } = await drain(await loader.open('كتب'));
		expect(ids.sort()).toEqual(['h0', 'h1', 'h2']);
		// Exact spelling still ranks ahead of the normalised spelling.
		const exact = await (await loader.open('كُتِبَ')).next();
		expect(exact.entries[0]!.id).toBe('h1');
	});

	it('finds one-letter words and long queries whose first trigram is common', async () => {
		const entries = Array.from({ length: 300 }, (_, i) => ({
			...seed,
			id: 'g' + i,
			lemma:
				i === 0
					? 'و'
					: 'ك' + String.fromCharCode(0x0628 + (i % 20)) + String.fromCharCode(0x0628 + (i % 7)),
			forms: [],
			root: undefined,
			senses: [{ ...seedSense, glossId: 'contoh umum ' + i }]
		}));
		const assets = buildDictionaryAssets(entries, revision, 4);
		const { requests, read } = host(assets);
		const loader = createDictionaryLoader(read);
		expect((await (await loader.open('و')).next()).entries.map((e) => e.id)).toEqual(['g0']);
		const before = requests.length;
		const narrow = await loader.open('contoh umum 299');
		expect((await narrow.next()).entries.map((entry) => entry.id)).toEqual(['g299']);
		// The trigram intersection nominates a handful of entries, not all 300.
		expect(narrow.candidates).toBeLessThan(30);
		expect(requests.slice(before).filter((path) => path.includes('-ix-')).length).toBeLessThan(8);
	});
});

describe('P7.7 paginated static index: broad queries', () => {
	const wide = Array.from({ length: 200 }, (_, i) => ({
		...seed,
		id: 'w' + i,
		lemma:
			'ك' +
			String.fromCharCode(0x0627 + (i % 24)) +
			String.fromCharCode(0x0627 + Math.floor(i / 24)),
		root: undefined,
		forms: [],
		senses: [{ ...seedSense, glossId: i === 0 ? 'unik' : 'umum ' + i }]
	}));

	it('shows the first page of a one-letter query without reading every shard', async () => {
		const assets = buildDictionaryAssets(wide, revision, 1);
		expect(assets.manifest.shardCount).toBe(200);
		const { requests, read } = host(assets);
		const loader = createDictionaryLoader(read);
		const cursor = await loader.open('ك', { pageSize: 20 });
		expect(cursor.candidates).toBe(200);
		expect(cursor.candidateShards).toBe(200);
		expect(requests.filter(isShardPath)).toEqual([]);
		const first = await cursor.next();
		expect(first.entries).toHaveLength(20);
		expect(first.exhausted).toBe(false);
		const shardRequests = requests.filter(isShardPath);
		expect(shardRequests.length).toBeLessThanOrEqual(MAX_DICTIONARY_SHARDS_PER_STEP);
		expect(shardRequests.length).toBeLessThan(200);
	});

	it('pages through every result exactly once and ends with an exhausted flag', async () => {
		const assets = buildDictionaryAssets(wide, revision, 1);
		const { requests, read } = host(assets);
		const cursor = await createDictionaryLoader(read).open('ك', { pageSize: 20 });
		const { ids, pages } = await drain(cursor);
		expect(ids).toHaveLength(200);
		expect(new Set(ids).size).toBe(200);
		expect(pages).toBe(10);
		const shardRequests = requests.filter(isShardPath);
		expect(new Set(shardRequests).size).toBe(shardRequests.length);
		expect((await cursor.next()).entries).toEqual([]);
	});

	it('pauses at the per-step shard limit instead of dropping or hiding matches', async () => {
		// All 200 entries share the prefix كاا, but only one matches the long query.
		const crowded = wide.map((entry, i) => ({
			...entry,
			lemma:
				'كاا' +
				String.fromCharCode(0x0628 + (i % 20)) +
				String.fromCharCode(0x0628 + Math.floor(i / 20))
		}));
		const assets = buildDictionaryAssets(crowded, revision, 1);
		const { requests, read } = host(assets);
		const target = crowded[137]!.lemma;
		const cursor = await createDictionaryLoader(read).open(target, { pageSize: 20 });
		expect(cursor.candidates).toBeGreaterThan(MAX_DICTIONARY_SHARDS_PER_STEP);
		const ids: string[] = [];
		let steps = 0;
		let sawPause = false;
		for (;;) {
			const before = requests.filter(isShardPath).length;
			const page = await cursor.next();
			steps++;
			const fetched = requests.filter(isShardPath).length - before;
			expect(fetched).toBeLessThanOrEqual(MAX_DICTIONARY_SHARDS_PER_STEP);
			sawPause ||= page.budgetReached;
			ids.push(...page.entries.map((entry) => entry.id));
			if (page.exhausted) break;
			expect(steps).toBeLessThan(50);
		}
		expect(ids).toEqual(['w137']);
		expect(sawPause).toBe(true);
	});

	it('is resumable after a failed shard request and never repeats or skips results', async () => {
		const assets = buildDictionaryAssets(wide, revision, 1);
		let failures = 1;
		const { read } = host(assets, (path) => {
			if (path === dictionaryShardPath(revision, 3) && failures-- > 0) throw new Error('offline');
		});
		const cursor = await createDictionaryLoader(read).open('ك', { pageSize: 10 });
		await expect(cursor.next()).rejects.toThrow('offline');
		const { ids } = await drain(cursor);
		expect(ids).toHaveLength(200);
		expect(new Set(ids).size).toBe(200);
		expect(ids).toEqual(searchDictionary(assets.shards.flat(), 'ك').map((entry) => entry.id));
	});
});

describe('P7.7 ranking across chunks', () => {
	const sense = (glossId: string, register: 'msa' | 'classical', id = 's') => ({
		...seedSense,
		id,
		glossId,
		register
	});
	const entry = (
		id: string,
		lemma: string,
		senses: DictionaryEntry['senses']
	): DictionaryEntry => ({
		...seed,
		id,
		lemma,
		root: undefined,
		forms: [],
		senses
	});

	it('keeps exact vocalised spellings ahead of other homographs when they outnumber a page', async () => {
		// 25 unvocalised entries sort first by ID; the 5 exact كَتَبَ entries come last.
		const homographs = [
			...Array.from({ length: 25 }, (_, i) =>
				entry('h' + String(i).padStart(2, '0'), 'كتب', [sense('x', 'msa')])
			),
			...Array.from({ length: 5 }, (_, i) => entry('h' + (25 + i), 'كَتَبَ', [sense('x', 'msa')]))
		];
		const assets = buildDictionaryAssets(homographs, revision, 3);
		const loader = createDictionaryLoader(host(assets).read);
		const expected = searchDictionary(assets.shards.flat(), 'كَتَبَ').map((e) => e.id);
		expect(expected.slice(0, 5)).toEqual(['h25', 'h26', 'h27', 'h28', 'h29']);
		const cursor = await loader.open('كَتَبَ', { pageSize: 5 });
		const first = await cursor.next();
		expect(first.entries.map((e) => e.id)).toEqual(expected.slice(0, 5));
		const rest = await drain(cursor);
		expect([...first.entries.map((e) => e.id), ...rest.ids]).toEqual(expected);
	});

	it('ranks whole-gloss matches ahead of weaker ones when a register filter weakens some', async () => {
		const books = [
			// The whole-gloss sense is classical, so under "msa" these only match weakly (score 4).
			...Array.from({ length: 10 }, (_, i) =>
				entry('r' + String(i).padStart(2, '0'), 'ا' + String.fromCharCode(0x0628 + i), [
					sense('buku', 'classical', 'a'),
					sense('buku tulis', 'msa', 'b')
				])
			),
			...Array.from({ length: 20 }, (_, i) =>
				entry('r' + (10 + i), 'ب' + String.fromCharCode(0x0628 + i), [sense('buku', 'msa')])
			),
			// An ordinary weak match that sits between the demoted ones by ordinal.
			entry('r05x', 'ا' + String.fromCharCode(0x062d), [sense('perbukuan', 'msa')])
		];
		const assets = buildDictionaryAssets(books, revision, 4);
		const ordered = assets.shards.flat();
		const loader = createDictionaryLoader(host(assets).read);
		for (const pageSize of [3, 7, 50]) {
			for (const register of ['msa', 'all', 'classical'] as const) {
				const expected = searchDictionary(ordered, 'buku', 'all', register).map((e) => e.id);
				const { ids } = await drain(await loader.open('buku', { register, pageSize }));
				expect(ids, register + ' ' + pageSize).toEqual(expected);
			}
		}
		const first = await (await loader.open('buku', { register: 'msa', pageSize: 3 })).next();
		expect(first.entries.map((e) => e.id)).toEqual(['r10', 'r11', 'r12']);
	});
});

describe('P7.7 paused search without results', () => {
	it('reports paused and empty, not exhausted, while false positives fill the shard limit', async () => {
		const crowded = Array.from({ length: 80 }, (_, i) => ({
			...seed,
			id: 'p' + String(i).padStart(2, '0'),
			lemma: 'كتب',
			root: undefined,
			forms: [],
			senses: [{ ...seedSense, glossId: i === 79 ? 'kantor pos' : 'kantong motor ' + i }]
		}));
		const assets = buildDictionaryAssets(crowded, revision, 1);
		const { requests, read } = host(assets);
		const cursor = await createDictionaryLoader(read).open('antor', { pageSize: 20 });
		expect(cursor.candidates).toBe(80);
		const first = await cursor.next();
		expect(first.entries).toEqual([]);
		expect(first.exhausted).toBe(false);
		expect(first.budgetReached).toBe(true);
		expect(requests.filter(isShardPath)).toHaveLength(MAX_DICTIONARY_SHARDS_PER_STEP);
		const rest = await drain(cursor);
		expect(rest.ids).toEqual(['p79']);
	});

	it('stops a superseded search before its next chunk', async () => {
		const crowded = Array.from({ length: 80 }, (_, i) => ({
			...seed,
			id: 'q' + String(i).padStart(2, '0'),
			lemma: 'كتب',
			root: undefined,
			forms: [],
			senses: [{ ...seedSense, glossId: 'kantong motor ' + i }]
		}));
		const { requests, read } = host(buildDictionaryAssets(crowded, revision, 1));
		const controller = new AbortController();
		const cursor = await createDictionaryLoader(read).open('antor', {
			pageSize: 20,
			signal: controller.signal
		});
		controller.abort();
		await expect(cursor.next()).rejects.toThrow();
		expect(requests.filter(isShardPath)).toEqual([]);
	});
});

describe('P7.7 cancellation of superseded searches', () => {
	const crowded = Array.from({ length: 40 }, (_, i) => ({
		...seed,
		id: 'a' + String(i).padStart(2, '0'),
		lemma: 'كتب',
		root: undefined,
		forms: [],
		senses: [{ ...seedSense, glossId: 'kantong motor ' + i }]
	}));
	const assets = buildDictionaryAssets(crowded, revision, 1);

	/** A host whose shard downloads stay open until released or aborted. */
	function slowHost() {
		const aborted: string[] = [];
		const releases: (() => void)[] = [];
		const fast = host(assets);
		const read = async (path: string, signal?: AbortSignal) => {
			if (!isShardPath(path)) return fast.read(path);
			return new Promise((resolve, reject) => {
				fast.requests.push(path);
				const finish = () => resolve(structuredClone(fast.files.get(path)));
				releases.push(finish);
				signal?.addEventListener('abort', () => {
					aborted.push(path);
					reject(signal.reason);
				});
			});
		};
		return { read, aborted, releases, requests: fast.requests };
	}

	it('aborts shard downloads when the only search waiting for them is cancelled', async () => {
		const { read, aborted, requests } = slowHost();
		const controller = new AbortController();
		const cursor = await createDictionaryLoader(read).open('antor', { signal: controller.signal });
		const pending = cursor.next();
		await vi.waitFor(() => expect(requests.filter(isShardPath).length).toBeGreaterThan(0));
		controller.abort();
		await expect(pending).rejects.toThrow();
		expect(aborted.length).toBe(requests.filter(isShardPath).length);
	});

	it('keeps a shared download alive for a newer search that joined it', async () => {
		const { read, aborted, releases, requests } = slowHost();
		const loader = createDictionaryLoader(read);
		const oldController = new AbortController();
		const oldCursor = await loader.open('antor', { signal: oldController.signal });
		const newCursor = await loader.open('antor');
		const oldPending = oldCursor.next();
		const newPending = newCursor.next();
		await vi.waitFor(() => expect(requests.filter(isShardPath).length).toBeGreaterThan(0));
		oldController.abort();
		await expect(oldPending).rejects.toThrow();
		expect(aborted).toEqual([]);
		// Release every shard request as it appears until the new search finishes.
		const finished = newPending.then(() => true);
		for (let i = 0; i < 20; i++) {
			releases.splice(0).forEach((release) => release());
			await Promise.resolve();
		}
		await expect(finished).resolves.toBe(true);
	});

	it('does not cache an aborted download, so the same file can be requested again', async () => {
		const { read, requests } = slowHost();
		const loader = createDictionaryLoader(read);
		const controller = new AbortController();
		const first = await loader.open('antor', { signal: controller.signal });
		void first.next().catch(() => undefined);
		await vi.waitFor(() => expect(requests.filter(isShardPath).length).toBeGreaterThan(0));
		const before = requests.filter(isShardPath).length;
		controller.abort();
		const second = await loader.open('antor');
		void second.next().catch(() => undefined);
		await vi.waitFor(() => expect(requests.filter(isShardPath).length).toBeGreaterThan(before));
	});
});

describe('P7.7 recovery after the host replaced the revision', () => {
	it('reads the manifest again after a missing file, so the next search can use the new revision', async () => {
		const oldAssets = buildDictionaryAssets(dictionaryPilot, revision, 1);
		const newRevision = 'b'.repeat(16);
		const newAssets = buildDictionaryAssets(dictionaryPilot, newRevision, 1);
		let current = oldAssets;
		const reads: string[] = [];
		const read = async (path: string) => {
			reads.push(path);
			const asset = current;
			if (path === DICTIONARY_MANIFEST_PATH) return structuredClone(asset.manifest);
			const bucket = asset.buckets.findIndex(
				(_, id) => path === dictionaryBucketPath(asset.manifest.revision, id)
			);
			if (bucket >= 0) return structuredClone(asset.buckets[bucket]);
			const shard = asset.shards.findIndex(
				(_, id) => path === dictionaryShardPath(asset.manifest.revision, id)
			);
			if (shard >= 0) return structuredClone(asset.shards[shard]);
			throw Object.assign(new Error('404 ' + path), { status: 404 });
		};
		const loader = createDictionaryLoader(read);
		const cursor = await loader.open('kantor');
		current = newAssets; // the host now serves only the new revision
		await expect(cursor.next()).rejects.toMatchObject({ status: 404 });
		const fresh = await loader.open('kantor');
		expect(reads.filter((path) => path === DICTIONARY_MANIFEST_PATH)).toHaveLength(2);
		expect((await fresh.next()).entries.map((entry) => entry.id)).toEqual(['maktab']);
		expect(reads.some((path) => path.startsWith(newRevision))).toBe(true);
	});
});

describe('P7.7 deterministic static assets', () => {
	it('builds identical files regardless of input order and names shards from the revision', () => {
		const forward = buildDictionaryAssets(dictionaryPilot, revision, 2);
		const reversed = buildDictionaryAssets([...dictionaryPilot].reverse(), revision, 2);
		expect(reversed).toEqual(forward);
		expect(JSON.stringify(reversed)).toBe(JSON.stringify(forward));
		expect(dictionaryAssetPaths(forward.manifest)).toEqual([
			'manifest-v2.json',
			revision + '-0.json',
			revision + '-1.json',
			revision + '-2.json',
			revision + '-ix-0.json'
		]);
	});

	it('keeps the bucket hash stable because it is part of the file format', () => {
		expect(dictionaryBucketId('w', 'كتب', 1)).toBe(0);
		const sample = ['e', 'r', 'x', 'w', 'g', 'f'].flatMap((namespace) =>
			['ك', 'كتب', 'con', 'buku'].map((key) => dictionaryBucketId(namespace, key, 256))
		);
		expect(sample).toMatchInlineSnapshot(`
			[
			  204,
			  56,
			  169,
			  122,
			  34,
			  221,
			  35,
			  78,
			  56,
			  252,
			  42,
			  208,
			  21,
			  74,
			  86,
			  220,
			  241,
			  94,
			  158,
			  69,
			  178,
			  35,
			  208,
			  125,
			]
		`);
	});

	it('spreads keys over buckets and keeps every bucket small', () => {
		const assets = buildDictionaryAssets(corpus(3000), revision, 128);
		expect(assets.manifest.bucketCount).toBeGreaterThan(1);
		const sizes = assets.buckets.map((bucket) => JSON.stringify(bucket).length);
		expect(Math.min(...sizes)).toBeGreaterThan(0);
		expect(Math.max(...sizes)).toBeLessThan(12 * 32 * 1024);
		const keys = assets.buckets.flatMap((bucket) => Object.keys(bucket));
		expect(new Set(keys).size).toBe(keys.length);
	});
});

describe('P7.7 manifest size budget', () => {
	it('stays a few hundred bytes and does not grow with the corpus', () => {
		const small = buildDictionaryAssets(corpus(50), revision).manifest;
		const large = buildDictionaryAssets(corpus(6000), revision).manifest;
		const bytes = (manifest: unknown) => JSON.stringify(manifest).length;
		expect(bytes(large)).toBeLessThanOrEqual(256);
		expect(bytes(large) - bytes(small)).toBeLessThanOrEqual(8);
		expect(Object.keys(large).sort()).toEqual(
			['bucketCount', 'keyLength', 'revision', 'schema', 'shardCount', 'shardSize', 'total'].sort()
		);
	});
});

describe('P7.7 invalid locators and corrupt assets', () => {
	const assets = buildDictionaryAssets(dictionaryPilot, revision, 1);
	const bucketPath = (namespace: string, key: string) =>
		dictionaryBucketPath(revision, dictionaryBucketId(namespace, key, assets.manifest.bucketCount));

	async function openWith(mutate: (files: Map<string, unknown>) => void, query = 'كتب') {
		const { files, requests, read } = host(assets);
		mutate(files);
		const loader = createDictionaryLoader(read);
		return { requests, run: () => loader.open(query) };
	}

	for (const [label, value] of [
		['an ordinal past the end', [999]],
		['a negative ordinal', [-1]],
		['a fractional ordinal', [0.5]],
		['a string ordinal', ['1']],
		['a repeated ordinal (zero delta)', [0, 0]],
		['an unsorted posting (negative delta)', [3, -1]],
		['a non-array posting', { 0: 1 }]
	] as const) {
		it('rejects ' + label + ' before any shard request', async () => {
			const { requests, run } = await openWith((files) => {
				const bucket = files.get(bucketPath('e', 'كتب')) as Record<string, unknown>;
				bucket['e:كتب'] = value;
			});
			await expect(run()).rejects.toThrow('Invalid dictionary locator');
			expect(requests.filter(isShardPath)).toEqual([]);
		});
	}

	it('rejects a bucket that is not an object', async () => {
		const { run } = await openWith((files) => files.set(bucketPath('e', 'كتب'), [1, 2]));
		await expect(run()).rejects.toThrow('Invalid dictionary index bucket');
	});

	it('rejects invalid manifests', async () => {
		for (const patch of [
			{ schema: 1 },
			{ revision: 'xyz' },
			{ bucketCount: 3 },
			{ bucketCount: 0 },
			{ shardCount: 99 },
			{ shardSize: 0 },
			{ total: -1 },
			{ keyLength: 4 }
		]) {
			const { run } = await openWith((files) =>
				files.set(DICTIONARY_MANIFEST_PATH, { ...assets.manifest, ...patch })
			);
			await expect(run(), JSON.stringify(patch)).rejects.toThrow('Invalid dictionary manifest');
		}
	});

	it('rejects a shard whose length does not match the manifest', async () => {
		const { run } = await openWith((files) =>
			files.set(dictionaryShardPath(revision, 0), [...assets.shards[0]!, ...assets.shards[0]!])
		);
		const cursor = await run();
		await expect(cursor.next()).rejects.toThrow('Invalid dictionary shard');
	});

	it('rejects a malformed root family', async () => {
		const { files, read } = host(assets);
		const bucket = files.get(bucketPath('f', 'كتب')) as Record<string, unknown>;
		bucket['f:كتب'] = [['a'], ['b', 'c']];
		await expect(createDictionaryLoader(read).family('كتب')).rejects.toThrow(
			'Invalid dictionary root family'
		);
	});
});

describe('P7.7 retry and offline behaviour', () => {
	it('retries a failed manifest request', async () => {
		const assets = buildDictionaryAssets(dictionaryPilot, revision, 2);
		let online = false;
		const { read } = host(assets, () => {
			if (!online) throw new Error('offline');
		});
		const loader = createDictionaryLoader(read);
		await expect(loader.open('kantor')).rejects.toThrow('offline');
		online = true;
		const { ids } = await drain(await loader.open('kantor'));
		expect(ids).toEqual(['maktab']);
	});

	it('retries a failed bucket request and does not cache the failure', async () => {
		const assets = buildDictionaryAssets(dictionaryPilot, revision, 2);
		let failures = 1;
		const { read } = host(assets, (path) => {
			if (path.includes('-ix-') && failures-- > 0) throw new Error('offline');
		});
		const loader = createDictionaryLoader(read);
		await expect(loader.open('kantor')).rejects.toThrow('offline');
		const { ids } = await drain(await loader.open('kantor'));
		expect(ids).toEqual(['maktab']);
	});

	it('works from cache after the network disappears', async () => {
		const assets = buildDictionaryAssets(dictionaryPilot, revision, 2);
		let online = true;
		const { read } = host(assets, () => {
			if (!online) throw new Error('offline');
		});
		const loader = createDictionaryLoader(read);
		await drain(await loader.open('kantor'));
		online = false;
		const { ids } = await drain(await loader.open('kantor'));
		expect(ids).toEqual(['maktab']);
		await expect(loader.open('buku').then(drain)).rejects.toThrow('offline');
	});

	it('requests nothing until a search is started and nothing for a blank query', async () => {
		const assets = buildDictionaryAssets(dictionaryPilot, revision, 2);
		const { requests, read } = host(assets);
		const loader = createDictionaryLoader(read);
		expect(requests).toEqual([]);
		expect((await (await loader.open('  ')).next()).entries).toEqual([]);
		expect((await (await loader.open('ً')).next()).exhausted).toBe(true);
		expect(requests).toEqual([]);
	});
});

describe('P7.7 root families', () => {
	it('lists attested family members on demand, from one bucket', async () => {
		const assets = buildDictionaryAssets(dictionaryPilot, revision, 1);
		const { requests, read } = host(assets);
		const loader = createDictionaryLoader(read);
		const family = await loader.family('كتب');
		expect(family.map((member) => member.id).sort()).toEqual(
			dictionaryPilot
				.filter((entry) => entry.root?.ar === 'كتب')
				.map((entry) => entry.id)
				.sort()
		);
		expect(requests).toEqual([
			DICTIONARY_MANIFEST_PATH,
			dictionaryBucketPath(revision, dictionaryBucketId('f', 'كتب', assets.manifest.bucketCount))
		]);
		expect(await loader.family('ذذذ')).toEqual([]);
		expect(await loader.family('')).toEqual([]);
		expect(normalizeArabicSearch('كتب')).toBe('كتب');
	});
});
