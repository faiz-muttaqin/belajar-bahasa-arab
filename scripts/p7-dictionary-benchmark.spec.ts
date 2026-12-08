import { describe, expect, it } from 'vitest';
import { runBenchmark } from './p7-dictionary-benchmark.js';

describe('P7.7 paginated index benchmark', () => {
	it('reports index, shard and per-query costs and verifies every full scan', async () => {
		const sample = await runBenchmark([1300]);
		expect(sample.syntheticOnly).toBe(true);
		expect(sample.notes.join(' ')).toContain('issue #79');
		const result = sample.results[0]!;
		expect(result.shardCount).toBe(11);
		expect(result.manifestBytes).toBeLessThan(256);
		expect(result.totalBucketBytes).toBeGreaterThan(0);
		expect(result.maxBucketBrotliBytes).toBeGreaterThan(0);
		expect(result.totalShardGzipBytes).toBeGreaterThan(0);
		const broad = result.queries['ك'] as {
			expectedMatches: number;
			candidateShards: number;
			firstPage: { results: number; exhausted: boolean; requests: { shards: number } };
			fullScan: { results: number; requests: { shards: number } };
		};
		// runBenchmark throws when a full scan differs from the in-memory result.
		expect(broad.expectedMatches).toBe(1300);
		expect(broad.fullScan.results).toBe(1300);
		expect(broad.candidateShards).toBe(11);
		expect(broad.firstPage.results).toBe(20);
		expect(broad.firstPage.exhausted).toBe(false);
		expect(broad.firstPage.requests.shards).toBeLessThan(broad.fullScan.requests.shards);
	});
});
