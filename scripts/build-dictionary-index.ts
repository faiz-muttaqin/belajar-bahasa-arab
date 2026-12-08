import { createHash } from 'node:crypto';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dictionaryPilot } from '../src/lib/content/dictionary-pilot.js';
import {
	buildDictionaryAssets,
	dictionaryBucketPath,
	dictionaryShardPath,
	DICTIONARY_MANIFEST_PATH,
	type DictionaryAssets
} from '../src/lib/domain/dictionary/shards.js';

/** Writes every static dictionary file: manifest, entry shards and index buckets. */
export function writeDictionaryAssets(assets: DictionaryAssets, output: string) {
	const { manifest } = assets;
	rmSync(output, { recursive: true, force: true });
	mkdirSync(output, { recursive: true });
	const write = (path: string, value: unknown) =>
		writeFileSync(output + '/' + path, JSON.stringify(value) + '\n');
	for (const [id, shard] of assets.shards.entries())
		write(dictionaryShardPath(manifest.revision, id), shard);
	for (const [id, bucket] of assets.buckets.entries())
		write(dictionaryBucketPath(manifest.revision, id), bucket);
	write(DICTIONARY_MANIFEST_PATH, manifest);
}

if (import.meta.main) {
	const entries = dictionaryPilot;
	const revision = createHash('sha256').update(JSON.stringify(entries)).digest('hex').slice(0, 24);
	const assets = buildDictionaryAssets(entries, revision);
	writeDictionaryAssets(assets, 'static/data/dictionary-generated');
	console.log(
		'Dictionary index:',
		assets.manifest.total,
		'lemmas;',
		assets.manifest.shardCount,
		'shards;',
		assets.manifest.bucketCount,
		'index buckets; revision',
		revision
	);
}
