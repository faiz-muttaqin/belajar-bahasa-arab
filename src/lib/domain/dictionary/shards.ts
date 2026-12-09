/**
 * P7.7 static dictionary index (schema 2). See docs/plans/p7-dictionary-expansion.md.
 *
 * Entries are sorted once (normalised lemma, then ID); an entry's position in that order is its
 * ordinal. Shard `n` holds ordinals `n * shardSize` onwards. Search never lists shards in the
 * manifest. It reads postings, which are ascending ordinal lists stored in hash buckets:
 *
 *   e:<word>   normalised lemma or attested form, whole word        (tier 1)
 *   r:<root>   normalised root, whole root                          (tier 2)
 *   x:<gloss>  normalised Indonesian gloss, whole gloss             (tier 3)
 *   w:<key>    first 1-3 characters of a lemma or attested form     (tier 4 candidates)
 *   g:<key>    every 1-3 character substring of a gloss             (tier 4 candidates)
 *   f:<root>   exact root family: [entry IDs, lemmas]               (family buttons)
 *
 * Postings only nominate candidates. Each candidate entry is verified with `searchDictionary`,
 * the same function that ranks the in-memory pilot, so the index can return false positives but
 * never silently drop a result. Different spellings are never merged: two entries that share a
 * normalised spelling keep two ordinals and are both returned.
 */
import { normalizeArabicSearch } from '#lib/domain/sharaf/lexicon.js';
import {
	createDictionaryScorer,
	validateDictionary,
	type DictionaryEntry,
	type DictionaryPos,
	type DictionaryRegister
} from './senses.js';

export const DICTIONARY_MANIFEST_PATH = 'manifest-v2.json';
/** Longest key stored for `w:` and `g:` postings. Longer queries intersect or verify. */
export const DICTIONARY_KEY_LENGTH = 3;
export const DICTIONARY_PAGE_SIZE = 20;
/** Most shards one `next()` call may download. Reaching it pauses the scan; it never drops results. */
export const MAX_DICTIONARY_SHARDS_PER_STEP = 32;

const MIN_CANDIDATES_PER_CHUNK = 16;
const MAX_CANDIDATES_PER_CHUNK = 64;
const MAX_GLOSS_WINDOWS = 4;
const TARGET_BUCKET_BYTES = 32 * 1024;
const MAX_BUCKETS = 4096;
const REVISION_PATTERN = /^[a-f0-9]{16,64}$/;

export type DictionaryManifest = {
	schema: 2;
	revision: string;
	total: number;
	shardSize: number;
	shardCount: number;
	bucketCount: number;
	keyLength: 3;
};

export type DictionaryAssets = {
	manifest: DictionaryManifest;
	shards: DictionaryEntry[][];
	buckets: Record<string, unknown>[];
};

export const dictionaryShardPath = (revision: string, id: number) => revision + '-' + id + '.json';
export const dictionaryBucketPath = (revision: string, id: number) =>
	revision + '-ix-' + id + '.json';

/** Every file a build writes, in a fixed order. */
export function dictionaryAssetPaths(manifest: DictionaryManifest): string[] {
	return [
		DICTIONARY_MANIFEST_PATH,
		...Array.from({ length: manifest.shardCount }, (_, id) =>
			dictionaryShardPath(manifest.revision, id)
		),
		...Array.from({ length: manifest.bucketCount }, (_, id) =>
			dictionaryBucketPath(manifest.revision, id)
		)
	];
}

/** FNV-1a over UTF-16 code units with a final mix. Part of the file format: do not change. */
export function dictionaryBucketId(namespace: string, key: string, bucketCount: number): number {
	const text = namespace + ':' + key;
	let hash = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		hash ^= text.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	hash ^= hash >>> 15;
	hash = Math.imul(hash, 0x2c1b3c6d);
	hash ^= hash >>> 12;
	return (hash >>> 0) & (bucketCount - 1);
}

const exactRoot = (entry: DictionaryEntry) =>
	entry.root?.ar.normalize('NFC').replace(/\s/g, '') ?? '';

function push(map: Map<string, number[]>, key: string, ordinal: number) {
	if (!key) return;
	const list = map.get(key);
	if (!list) map.set(key, [ordinal]);
	else if (list[list.length - 1] !== ordinal) list.push(ordinal);
}

function toDeltas(ordinals: readonly number[]) {
	return ordinals.map((value, i) => (i === 0 ? value : value - ordinals[i - 1]!));
}

const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** Builds shards plus hash-bucketed postings. Output depends only on the entries, never on input order. */
export function buildDictionaryAssets(
	entries: readonly DictionaryEntry[],
	revision: string,
	shardSize = 128
): DictionaryAssets {
	const issues = validateDictionary(entries);
	if (issues.length) throw new Error(issues.join('\n'));
	if (
		!REVISION_PATTERN.test(revision) ||
		!Number.isSafeInteger(shardSize) ||
		shardSize < 1 ||
		shardSize > 512
	)
		throw new Error('Invalid shard configuration');
	const ordered = [...entries].sort((a, b) => {
		const x = normalizeArabicSearch(a.lemma);
		const y = normalizeArabicSearch(b.lemma);
		return x < y ? -1 : x > y ? 1 : compare(a.id, b.id);
	});
	const shards: DictionaryEntry[][] = [];
	const spaces = {
		e: new Map<string, number[]>(),
		r: new Map<string, number[]>(),
		x: new Map<string, number[]>(),
		w: new Map<string, number[]>(),
		g: new Map<string, number[]>()
	};
	const families = new Map<string, { ids: string[]; lemmas: string[] }>();
	for (const [ordinal, entry] of ordered.entries()) {
		const shardId = Math.floor(ordinal / shardSize);
		(shards[shardId] ??= []).push(entry);
		const words = [
			entry.lemma,
			...entry.forms.filter((form) => form.origin === 'attested').map((form) => form.ar)
		].map(normalizeArabicSearch);
		for (const word of words) {
			push(spaces.e, word, ordinal);
			for (let size = 1; size <= DICTIONARY_KEY_LENGTH && size <= word.length; size++)
				push(spaces.w, word.slice(0, size), ordinal);
		}
		push(spaces.r, normalizeArabicSearch(entry.root?.ar ?? ''), ordinal);
		const substrings = new Set<string>();
		for (const sense of entry.senses) {
			const gloss = normalizeArabicSearch(sense.glossId);
			push(spaces.x, gloss, ordinal);
			for (let i = 0; i < gloss.length; i++) {
				for (let size = 1; size <= DICTIONARY_KEY_LENGTH && i + size <= gloss.length; size++)
					substrings.add(gloss.slice(i, i + size));
			}
		}
		for (const key of substrings) push(spaces.g, key, ordinal);
		const root = exactRoot(entry);
		if (root) {
			const family = families.get(root) ?? { ids: [], lemmas: [] };
			family.ids.push(entry.id);
			family.lemmas.push(entry.lemma);
			families.set(root, family);
		}
	}
	const records: [string, unknown][] = [];
	for (const [namespace, map] of Object.entries(spaces))
		for (const [key, ordinals] of map) records.push([namespace + ':' + key, toDeltas(ordinals)]);
	for (const [root, family] of families) records.push(['f:' + root, [family.ids, family.lemmas]]);
	records.sort(([a], [b]) => compare(a, b));
	const approximateBytes = records.reduce(
		(sum, [key, value]) => sum + key.length + JSON.stringify(value).length + 4,
		0
	);
	let bucketCount = 1;
	while (bucketCount < MAX_BUCKETS && bucketCount * TARGET_BUCKET_BYTES < approximateBytes)
		bucketCount *= 2;
	const buckets = Array.from({ length: bucketCount }, () => ({}) as Record<string, unknown>);
	for (const [key, value] of records)
		buckets[dictionaryBucketId(key.slice(0, 1), key.slice(2), bucketCount)]![key] = value;
	return {
		manifest: {
			schema: 2,
			revision,
			total: entries.length,
			shardSize,
			shardCount: shards.length,
			bucketCount,
			keyLength: DICTIONARY_KEY_LENGTH
		},
		shards,
		buckets
	};
}

export type DictionaryReader = (path: string, signal?: AbortSignal) => Promise<unknown>;
export type DictionarySearchOptions = {
	pos?: DictionaryPos | 'all';
	register?: DictionaryRegister | 'all';
	pageSize?: number;
	/**
	 * Cancels a superseded search: no further chunk starts, and a download in flight is aborted
	 * once no other search is waiting for the same file.
	 */
	signal?: AbortSignal;
};
export type DictionaryPage = {
	entries: DictionaryEntry[];
	/** True when no further result exists. Only then is the total known. */
	exhausted: boolean;
	/** The step stopped at the per-step shard limit with a short page. Call `next()` to resume. */
	budgetReached: boolean;
};
export type DictionaryCursor = {
	/** Candidates named by the index. For queries longer than three characters this over-counts. */
	readonly candidates: number;
	/** Distinct shards that hold at least one candidate: the cost of reading everything. */
	readonly candidateShards: number;
	next(): Promise<DictionaryPage>;
};
export type DictionaryFamilyMember = { id: string; lemma: string };

const invalidLocator = () => new Error('Invalid dictionary locator');

function parseManifest(raw: unknown): DictionaryManifest {
	const value = raw as Partial<DictionaryManifest> | null;
	if (
		!value ||
		value.schema !== 2 ||
		typeof value.revision !== 'string' ||
		!REVISION_PATTERN.test(value.revision) ||
		!Number.isSafeInteger(value.total) ||
		!Number.isSafeInteger(value.shardSize) ||
		!Number.isSafeInteger(value.shardCount) ||
		!Number.isSafeInteger(value.bucketCount) ||
		value.keyLength !== DICTIONARY_KEY_LENGTH ||
		value.total! < 0 ||
		value.shardSize! < 1 ||
		value.shardSize! > 512 ||
		value.shardCount !== Math.ceil(value.total! / value.shardSize!) ||
		value.bucketCount! < 1 ||
		value.bucketCount! > MAX_BUCKETS ||
		(value.bucketCount! & (value.bucketCount! - 1)) !== 0
	)
		throw new Error('Invalid dictionary manifest');
	return value as DictionaryManifest;
}

/** Strictly ascending, in-range ordinals stored as deltas. Anything else is corrupt. */
function decodeOrdinals(value: unknown, total: number): number[] {
	if (!Array.isArray(value)) throw invalidLocator();
	const ordinals: number[] = [];
	let current = -1;
	for (const delta of value as unknown[]) {
		if (!Number.isSafeInteger(delta) || (delta as number) < (ordinals.length ? 1 : 0))
			throw invalidLocator();
		current = ordinals.length ? current + (delta as number) : (delta as number);
		if (current >= total) throw invalidLocator();
		ordinals.push(current);
	}
	return ordinals;
}

function union(a: readonly number[], b: readonly number[]): number[] {
	const out: number[] = [];
	let i = 0;
	let j = 0;
	while (i < a.length || j < b.length) {
		const x = i < a.length ? a[i]! : Infinity;
		const y = j < b.length ? b[j]! : Infinity;
		out.push(Math.min(x, y));
		if (x <= y) i++;
		if (y <= x) j++;
	}
	return out;
}

function intersect(lists: readonly (readonly number[])[]): number[] {
	if (!lists.length) return [];
	const [first, ...rest] = [...lists].sort((a, b) => a.length - b.length);
	const sets = rest.map((list) => new Set(list));
	return first!.filter((ordinal) => sets.every((set) => set.has(ordinal)));
}

/** At most four distinct windows. Any subset is enough because verification follows. */
function glossWindows(key: string): string[] {
	const count = Math.max(1, key.length - DICTIONARY_KEY_LENGTH + 1);
	const size = Math.min(DICTIONARY_KEY_LENGTH, key.length);
	const picks = new Set<number>();
	if (count <= MAX_GLOSS_WINDOWS) for (let i = 0; i < count; i++) picks.add(i);
	else
		for (let i = 0; i < MAX_GLOSS_WINDOWS; i++)
			picks.add(Math.round((i * (count - 1)) / (MAX_GLOSS_WINDOWS - 1)));
	return [...picks].map((start) => key.slice(start, start + size));
}

type Flight<T> = {
	promise: Promise<T>;
	controller: AbortController;
	waiters: number;
	done: boolean;
};

/**
 * One request shared by every search that needs the same file. Each caller may pass its own
 * signal; the download is aborted only when every waiter has gone, so a superseded search stops
 * its downloads without breaking a newer search that joined the same request. Failures and
 * aborts are never cached.
 */
function shared<T>(
	cache: Map<string, Flight<T>>,
	key: string,
	start: (signal: AbortSignal) => Promise<T>,
	signal?: AbortSignal,
	onFailure?: () => void
): Promise<T> {
	signal?.throwIfAborted();
	let flight = cache.get(key);
	if (!flight) {
		const created: Flight<T> = {
			controller: new AbortController(),
			waiters: 0,
			done: false,
			promise: undefined as unknown as Promise<T>
		};
		created.promise = start(created.controller.signal).then(
			(value) => {
				created.done = true;
				return value;
			},
			(error: unknown) => {
				if (cache.get(key) === created) cache.delete(key);
				// The revision may have been replaced on the host: read the manifest again next time.
				if (!created.controller.signal.aborted) onFailure?.();
				throw error;
			}
		);
		cache.set(key, created);
		flight = created;
	}
	const joined = flight;
	joined.waiters++;
	if (!signal) return joined.promise;
	return new Promise<T>((resolve, reject) => {
		const leave = () => {
			if (joined.done) return;
			joined.waiters--;
			if (joined.waiters <= 0) {
				joined.controller.abort();
				if (cache.get(key) === joined) cache.delete(key);
			}
		};
		const onAbort = () => {
			leave();
			reject(signal.reason);
		};
		signal.addEventListener('abort', onAbort, { once: true });
		joined.promise
			.then(resolve, reject)
			.finally(() => signal.removeEventListener('abort', onAbort));
	});
}

/** Loader caches successful and in-flight requests; a failed request is retryable. */
export function createDictionaryLoader(read: DictionaryReader) {
	const manifests = new Map<string, Flight<DictionaryManifest>>();
	const shardCache = new Map<string, Flight<DictionaryEntry[]>>();
	const bucketCache = new Map<string, Flight<Record<string, unknown>>>();
	const resetManifest = () => manifests.delete('manifest');

	function getManifest(signal?: AbortSignal) {
		return shared(
			manifests,
			'manifest',
			(own) => read(DICTIONARY_MANIFEST_PATH, own).then(parseManifest),
			signal
		);
	}

	const shardKey = (manifest: DictionaryManifest, id: number) => manifest.revision + ':' + id;

	function getShard(manifest: DictionaryManifest, id: number, signal?: AbortSignal) {
		if (!Number.isSafeInteger(id) || id < 0 || id >= manifest.shardCount)
			throw new Error('Invalid dictionary shard ID');
		const expected = Math.min(manifest.shardSize, manifest.total - id * manifest.shardSize);
		return shared(
			shardCache,
			shardKey(manifest, id),
			(own) =>
				read(dictionaryShardPath(manifest.revision, id), own).then((raw) => {
					if (
						!Array.isArray(raw) ||
						raw.length !== expected ||
						raw.some(
							(entry) => !entry || typeof entry.id !== 'string' || !Array.isArray(entry.senses)
						)
					)
						throw new Error('Invalid dictionary shard');
					return raw as DictionaryEntry[];
				}),
			signal,
			resetManifest
		);
	}

	function getBucket(
		manifest: DictionaryManifest,
		namespace: string,
		key: string,
		signal?: AbortSignal
	) {
		const id = dictionaryBucketId(namespace, key, manifest.bucketCount);
		return shared(
			bucketCache,
			manifest.revision + ':' + id,
			(own) =>
				read(dictionaryBucketPath(manifest.revision, id), own).then((raw) => {
					if (!raw || typeof raw !== 'object' || Array.isArray(raw))
						throw new Error('Invalid dictionary index bucket');
					return raw as Record<string, unknown>;
				}),
			signal,
			resetManifest
		);
	}

	async function posting(
		manifest: DictionaryManifest,
		namespace: string,
		key: string,
		signal?: AbortSignal
	) {
		const bucket = await getBucket(manifest, namespace, key, signal);
		const full = namespace + ':' + key;
		return Object.hasOwn(bucket, full) ? decodeOrdinals(bucket[full], manifest.total) : [];
	}

	return {
		/**
		 * Reads the postings for a query and returns a cursor. No shard is requested yet, and a
		 * corrupt posting fails here, before any shard download starts.
		 */
		async open(query: string, options: DictionarySearchOptions = {}): Promise<DictionaryCursor> {
			const key = normalizeArabicSearch(query);
			const pageSize = options.pageSize ?? DICTIONARY_PAGE_SIZE;
			if (!Number.isSafeInteger(pageSize) || pageSize < 1) throw new Error('Invalid page size');
			const pos = options.pos ?? 'all';
			const register = options.register ?? 'all';
			if (!key)
				return {
					candidates: 0,
					candidateShards: 0,
					next: async () => ({ entries: [], exhausted: true, budgetReached: false })
				};
			const manifest = await getManifest(options.signal);
			const windows = glossWindows(key);
			const [words, roots, glosses, prefixes, ...substrings] = await Promise.all([
				posting(manifest, 'e', key, options.signal),
				posting(manifest, 'r', key, options.signal),
				posting(manifest, 'x', key, options.signal),
				posting(manifest, 'w', key.slice(0, DICTIONARY_KEY_LENGTH), options.signal),
				...windows.map((gram) => posting(manifest, 'g', gram, options.signal))
			]);
			// Candidates in rank order, each ordinal once. Scores 0 and 1 can only come from `e`, score 2
			// only from `r`, score 3 only from `x`; everything else that survives scores 4.
			const seen = new Set<number>();
			const take = (list: readonly number[]) => {
				const kept = list.filter((ordinal) => !seen.has(ordinal));
				kept.forEach((ordinal) => seen.add(ordinal));
				return kept;
			};
			// A strict segment is verified completely before any of it is shown, because its entries can
			// score differently: exact spelling (0) versus normalised (1), or a whole-gloss match that a
			// register filter weakens to score 4. The other segments have one score and can stream.
			type Segment = { ordinals: readonly number[]; strict: boolean; maxScore: number };
			const segments: Segment[] = [
				{ ordinals: take(words), strict: true, maxScore: 1 },
				{ ordinals: take(roots), strict: false, maxScore: 2 },
				{ ordinals: take(glosses), strict: register !== 'all', maxScore: 3 },
				{ ordinals: take(union(prefixes, intersect(substrings))), strict: false, maxScore: 4 }
			];
			const candidateCount = segments.reduce((sum, segment) => sum + segment.ordinals.length, 0);
			const shardIds = new Set(
				segments.flatMap((segment) =>
					segment.ordinals.map((ordinal) => Math.floor(ordinal / manifest.shardSize))
				)
			);
			const score = createDictionaryScorer(query, pos, register);
			type Held = ReturnType<typeof score> & { ordinal: number };
			let state = {
				segments,
				segment: 0,
				at: 0,
				held: [] as Held[],
				ready: [] as DictionaryEntry[]
			};
			const signal = options.signal;
			let chain: Promise<unknown> = Promise.resolve();

			async function step(): Promise<DictionaryPage> {
				const next = {
					...state,
					segments: [...state.segments],
					held: [...state.held],
					ready: [...state.ready]
				};
				let budget = MAX_DICTIONARY_SHARDS_PER_STEP;
				let paused = false;
				while (next.segment < next.segments.length) {
					const current = next.segments[next.segment]!;
					const finished = next.at >= current.ordinals.length;
					// A full page stops reading, but a finished segment is still closed so that the last
					// page reports `exhausted` instead of needing one more empty call.
					if (next.ready.length >= pageSize && !finished) break;
					if (finished) {
						if (current.strict) {
							// Release what kept its tier, best score first. Weaker matches rejoin the last
							// segment by ordinal, which is where searchDictionary ranks them.
							const sorted = [...next.held].sort((x, y) => x.score - y.score);
							const kept = (item: Held) => item.score <= current.maxScore;
							next.ready.push(...sorted.filter(kept).map((item) => item.entry));
							const demoted = sorted
								.filter((item) => !kept(item) && Number.isFinite(item.score))
								.map((item) => item.ordinal)
								.sort((x, y) => x - y);
							if (demoted.length) {
								const last = next.segments.length - 1;
								next.segments[last] = {
									...next.segments[last]!,
									ordinals: union(next.segments[last]!.ordinals, demoted)
								};
							}
							next.held = [];
						}
						next.segment++;
						next.at = 0;
						continue;
					}
					if (budget <= 0) {
						paused = true;
						break;
					}
					signal?.throwIfAborted();
					const chunk: number[] = [];
					const needed = new Set<number>();
					let cost = 0;
					// Read about one page of candidates at a time: a broad query must not over-fetch.
					const limit = Math.min(
						MAX_CANDIDATES_PER_CHUNK,
						Math.max(MIN_CANDIDATES_PER_CHUNK, pageSize - next.ready.length)
					);
					while (next.at + chunk.length < current.ordinals.length && chunk.length < limit) {
						const ordinal = current.ordinals[next.at + chunk.length]!;
						const shard = Math.floor(ordinal / manifest.shardSize);
						const extra = needed.has(shard) || shardCache.has(shardKey(manifest, shard)) ? 0 : 1;
						if (chunk.length > 0 && cost + extra > budget) break;
						needed.add(shard);
						cost += extra;
						chunk.push(ordinal);
					}
					const loaded = new Map(
						await Promise.all(
							[...needed].map(async (id) => [id, await getShard(manifest, id, signal)] as const)
						)
					);
					budget -= cost;
					const scored: Held[] = chunk.map((ordinal) => ({
						...score(
							loaded.get(Math.floor(ordinal / manifest.shardSize))![ordinal % manifest.shardSize]!
						),
						ordinal
					}));
					if (current.strict) next.held.push(...scored);
					else
						next.ready.push(
							...scored.filter((item) => Number.isFinite(item.score)).map((item) => item.entry)
						);
					next.at += chunk.length;
				}
				// Commit only after every request of this step succeeded, so a retry repeats it whole.
				state = { ...next, ready: next.ready.slice(pageSize) };
				const exhausted = next.segment >= next.segments.length && state.ready.length === 0;
				const entries = next.ready.slice(0, pageSize);
				return {
					entries,
					exhausted,
					budgetReached: paused && !exhausted && entries.length < pageSize
				};
			}

			return {
				candidates: candidateCount,
				candidateShards: shardIds.size,
				next() {
					const run = chain.then(step);
					chain = run.catch(() => undefined);
					return run;
				}
			};
		},

		/** Entries that share this exact root. Read on demand, not while paging results. */
		async family(root: string): Promise<DictionaryFamilyMember[]> {
			const key = root.normalize('NFC').replace(/\s/g, '');
			if (!key) return [];
			const manifest = await getManifest();
			const bucket = await getBucket(manifest, 'f', key);
			const full = 'f:' + key;
			if (!Object.hasOwn(bucket, full)) return [];
			const value = bucket[full];
			if (
				!Array.isArray(value) ||
				value.length !== 2 ||
				!Array.isArray(value[0]) ||
				!Array.isArray(value[1]) ||
				value[0].length !== value[1].length ||
				[...value[0], ...value[1]].some((text) => typeof text !== 'string')
			)
				throw new Error('Invalid dictionary root family');
			const ids = value[0] as string[];
			const lemmas = value[1] as string[];
			return ids.map((id, i) => ({ id, lemma: lemmas[i]! }));
		}
	};
}
