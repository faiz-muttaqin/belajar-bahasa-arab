/**
 * P7.7: synthetic-only scale benchmark. No lexical claims, dictionary export,
 * or published entries are produced by this script.
 *
 * It builds the real schema-2 static assets in memory, then runs the real loader against them
 * with a request-counting reader, so first-page cost and full-scan cost are measured on the same
 * code that ships. Every full scan is also checked against the in-memory search result.
 */
import { performance } from 'node:perf_hooks';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
	buildDictionaryAssets,
	createDictionaryLoader,
	dictionaryAssetPaths,
	dictionaryBucketPath,
	dictionaryShardPath,
	DICTIONARY_MANIFEST_PATH,
	DICTIONARY_PAGE_SIZE,
	MAX_DICTIONARY_SHARDS_PER_STEP
} from '../src/lib/domain/dictionary/shards.js';
import { searchDictionary, type DictionaryEntry } from '../src/lib/domain/dictionary/senses.js';

const digits = [...'ابتثجحخدذر'];
const symbol = (index: number) => {
	let value = index;
	let text = '';
	do {
		text = digits[value % 10] + text;
		value = Math.floor(value / 10);
	} while (value > 0);
	return text.padStart(5, 'ا');
};

const fakeEvidence = {
	sourceId: 'wiktionary' as const,
	url: 'https://en.wiktionary.org/wiki/%D9%83%D8%AA%D8%A8#Arabic',
	checkedOn: '2026-11-21',
	locator: 'Synthetic performance fixture ONLY; not evidence for any invented lemma'
};

/** Fake alphabetic tokens, not curated Arabic; never ship this data to learners. */
function fixtureEntries(count: number): DictionaryEntry[] {
	return Array.from({ length: count }, (_, i) => ({
		id: 'synthetic-' + i,
		lemma: 'ك' + symbol(i),
		pos: 'noun' as const,
		evidence: fakeEvidence,
		senses: [
			{
				id: 's1',
				glossId: 'contoh' + i.toString(36),
				register: 'unspecified' as const,
				evidence: fakeEvidence
			}
		],
		forms: [],
		reviewStatus: 'draft' as const
	}));
}

type Size = { raw: number; gzip: number; brotli: number };

export const BENCHMARK_QUERIES = [
	'ك',
	'كا',
	'كتب',
	'كاااب',
	'con',
	'contoh',
	'contohzz',
	's1'
] as const;

/**
 * Regression guards for the static index, checked against the synthetic benchmark in CI. They stop
 * the format from growing by accident; they are not claims about a real corpus, whose limits are
 * decided after issue #79.
 */
export const BENCHMARK_BUDGETS = {
	manifestBytes: 256,
	maxBucketBytes: 256 * 1024,
	firstPageShards: MAX_DICTIONARY_SHARDS_PER_STEP,
	firstPageBuckets: 8,
	firstPageGzipBytes: 200 * 1024
} as const;

type BudgetedResult = Awaited<ReturnType<typeof runBenchmark>>['results'][number];

export function benchmarkBudgetViolations(result: BudgetedResult): string[] {
	const found: string[] = [];
	const at = result.syntheticLemmas + ' lemmas: ';
	if (result.manifestBytes > BENCHMARK_BUDGETS.manifestBytes)
		found.push(at + 'manifest ' + result.manifestBytes + ' B');
	if (result.maxBucketBytes > BENCHMARK_BUDGETS.maxBucketBytes)
		found.push(at + 'largest bucket ' + result.maxBucketBytes + ' B');
	for (const [query, raw] of Object.entries(result.queries)) {
		const { firstPage } = raw as {
			firstPage: { requests: { shards: number; buckets: number }; gzipBytes: number };
		};
		if (firstPage.requests.shards > BENCHMARK_BUDGETS.firstPageShards)
			found.push(at + query + ' first page reads ' + firstPage.requests.shards + ' shards');
		if (firstPage.requests.buckets > BENCHMARK_BUDGETS.firstPageBuckets)
			found.push(at + query + ' first page reads ' + firstPage.requests.buckets + ' buckets');
		if (firstPage.gzipBytes > BENCHMARK_BUDGETS.firstPageGzipBytes)
			found.push(at + query + ' first page is ' + firstPage.gzipBytes + ' B gzip');
	}
	return found;
}

export async function runBenchmark(sizes: readonly number[] = [10000, 25000, 50000]) {
	const results = [];
	for (const total of sizes) {
		if (!Number.isSafeInteger(total) || total < 1 || total > 50000)
			throw new Error('Invalid synthetic benchmark size');
		const entries = fixtureEntries(total);
		const start = performance.now();
		const assets = buildDictionaryAssets(entries, 'a'.repeat(24));
		const buildMs = Math.round(performance.now() - start);
		const { manifest } = assets;
		if (manifest.total !== total || manifest.shardCount !== Math.ceil(total / manifest.shardSize))
			throw new Error('Benchmark lost entries');
		if (assets.shards.some((shard) => shard.length === 0 || shard.length > manifest.shardSize))
			throw new Error('Invalid shard size');

		const shardPaths = assets.shards.map((_, id) => dictionaryShardPath(manifest.revision, id));
		const bucketPaths = assets.buckets.map((_, id) => dictionaryBucketPath(manifest.revision, id));
		const payloads = new Map<string, unknown>([[DICTIONARY_MANIFEST_PATH, manifest]]);
		assets.shards.forEach((shard, id) => payloads.set(shardPaths[id]!, shard));
		assets.buckets.forEach((bucket, id) => payloads.set(bucketPaths[id]!, bucket));
		if (dictionaryAssetPaths(manifest).some((path) => !payloads.has(path)))
			throw new Error('Benchmark asset list is incomplete');

		// Each static file is compressed on its own, not as one archive, like a static host would.
		const sizeCache = new Map<string, Size>();
		const sizeOf = (path: string): Size => {
			let size = sizeCache.get(path);
			if (!size) {
				const buffer = Buffer.from(JSON.stringify(payloads.get(path)), 'utf8');
				size = {
					raw: buffer.byteLength,
					gzip: gzipSync(buffer).byteLength,
					brotli: brotliCompressSync(buffer).byteLength
				};
				sizeCache.set(path, size);
			}
			return size;
		};
		const sum = (paths: readonly string[]): Size => ({
			raw: paths.reduce((acc, path) => acc + sizeOf(path).raw, 0),
			gzip: paths.reduce((acc, path) => acc + sizeOf(path).gzip, 0),
			brotli: paths.reduce((acc, path) => acc + sizeOf(path).brotli, 0)
		});
		const largest = (paths: readonly string[]): Size => ({
			raw: Math.max(...paths.map((path) => sizeOf(path).raw)),
			gzip: Math.max(...paths.map((path) => sizeOf(path).gzip)),
			brotli: Math.max(...paths.map((path) => sizeOf(path).brotli))
		});
		const shardSet = new Set(shardPaths);
		const bucketSet = new Set(bucketPaths);
		const tally = (requested: readonly string[]) => {
			const unique = [...new Set(requested)];
			const transfer = sum(unique);
			return {
				requests: {
					manifest: unique.filter((path) => path === DICTIONARY_MANIFEST_PATH).length,
					buckets: unique.filter((path) => bucketSet.has(path)).length,
					shards: unique.filter((path) => shardSet.has(path)).length
				},
				rawBytes: transfer.raw,
				gzipBytes: transfer.gzip,
				brotliBytes: transfer.brotli
			};
		};

		const queries: Record<string, unknown> = {};
		for (const query of BENCHMARK_QUERIES) {
			const requested: string[] = [];
			const loader = createDictionaryLoader(async (path) => {
				requested.push(path);
				return payloads.get(path);
			});
			const cursor = await loader.open(query);
			const first = await cursor.next();
			const firstPage = {
				results: first.entries.length,
				exhausted: first.exhausted,
				budgetReached: first.budgetReached,
				...tally(requested)
			};
			const foundIds = first.entries.map((entry) => entry.id);
			let pages = 1;
			for (let page = first; !page.exhausted; pages++) {
				page = await cursor.next();
				foundIds.push(...page.entries.map((entry) => entry.id));
			}
			// Same IDs in the same order, not just the same count.
			const expectedIds = searchDictionary(entries, query).map((entry) => entry.id);
			if (foundIds.length !== expectedIds.length || foundIds.some((id, i) => id !== expectedIds[i]))
				throw new Error('Benchmark result differs from in-memory search for ' + query);
			const found = foundIds.length;
			const expected = expectedIds.length;
			queries[query] = {
				expectedMatches: expected,
				candidates: cursor.candidates,
				// Shards a design that reads every candidate shard up front would fetch.
				candidateShards: cursor.candidateShards,
				candidateShardPercent:
					Math.round((cursor.candidateShards / manifest.shardCount) * 10000) / 100,
				firstPage,
				fullScan: { pages, results: found, ...tally(requested) }
			};
		}

		const index = sum(bucketPaths);
		const shards = sum(shardPaths);
		const manifestSize = sizeOf(DICTIONARY_MANIFEST_PATH);
		const maxBucket = largest(bucketPaths);
		const maxShard = largest(shardPaths);
		results.push({
			syntheticLemmas: total,
			shardCount: manifest.shardCount,
			bucketCount: manifest.bucketCount,
			manifestBytes: manifestSize.raw,
			manifestGzipBytes: manifestSize.gzip,
			manifestBrotliBytes: manifestSize.brotli,
			totalBucketBytes: index.raw,
			totalBucketGzipBytes: index.gzip,
			totalBucketBrotliBytes: index.brotli,
			maxBucketBytes: maxBucket.raw,
			maxBucketGzipBytes: maxBucket.gzip,
			maxBucketBrotliBytes: maxBucket.brotli,
			totalShardBytes: shards.raw,
			totalShardGzipBytes: shards.gzip,
			totalShardBrotliBytes: shards.brotli,
			maxShardBytes: maxShard.raw,
			maxShardGzipBytes: maxShard.gzip,
			maxShardBrotliBytes: maxShard.brotli,
			buildMs,
			queries,
			peakRssBytesObserved: process.memoryUsage().rss
		});
	}
	return {
		schema: 2,
		syntheticOnly: true,
		noLinguisticValidation: true,
		benchmarkHardwareDependent: true,
		pageSize: DICTIONARY_PAGE_SIZE,
		maxShardsPerStep: MAX_DICTIONARY_SHARDS_PER_STEP,
		notes: [
			'Synthetic data only: fake tokens, one sense per lemma, extremely repetitive. Sizes, compression ratios and fan-out do not describe a real Arabic or Indonesian dictionary. Real-corpus measurement waits for issue #79.',
			'Build timings are indicative, not stable CI assertions.',
			'firstPage is a cold-cache first page; fullScan reads every page until the cursor is exhausted and is checked against the in-memory search result.',
			'candidateShards is what a design without pagination would read for the same query (the old behaviour, which refused above 32).',
			'Gzip/Brotli estimates compress each file separately with Node defaults; CDN headers, transport overhead, cache and mobile performance are not measured.',
			'No synthetic entries or source text are persisted or published.'
		],
		results
	};
}

const out = process.argv[2];
if (out && import.meta.main) {
	const path = resolve(out);
	mkdirSync(dirname(path), { recursive: true });
	const result = await runBenchmark();
	// Write the report first, so a failed budget still leaves the numbers for diagnosis.
	writeFileSync(path, JSON.stringify(result, null, 2) + '\n');
	console.log(JSON.stringify(result));
	const violations = result.results.flatMap(benchmarkBudgetViolations);
	if (violations.length) throw new Error('Index budget exceeded:\n' + violations.join('\n'));
}
