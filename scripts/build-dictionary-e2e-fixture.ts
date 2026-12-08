/**
 * Synthetic dictionary index used only by tests/e2e/dictionary-search-paging.e2e.ts. It lets the
 * browser test page through a result set far larger than the one-page pilot. The tokens are fake,
 * the files are gitignored and are never copied into static/ or the published build.
 */
import { writeDictionaryAssets } from './build-dictionary-index.js';
import { buildDictionaryAssets } from '../src/lib/domain/dictionary/shards.js';
import type { DictionaryEntry } from '../src/lib/domain/dictionary/senses.js';

export const E2E_FIXTURE_DIR = 'tests/e2e/.generated/dictionary-wide';
export const E2E_CROWDED_DIR = 'tests/e2e/.generated/dictionary-crowded';
export const E2E_CROWDED_REVISION = 'c0de'.repeat(6);
export const E2E_FIXTURE_REVISION = 'e2e0'.repeat(6);
/** `ك` matches this many entries: two full pages of 20 and a last page of 6. */
export const E2E_FIXTURE_WIDE_MATCHES = 46;

const evidence = {
	sourceId: 'wiktionary' as const,
	url: 'https://en.wiktionary.org/wiki/%D9%83%D8%AA%D8%A8#Arabic',
	checkedOn: '2026-11-21',
	locator: 'Synthetic e2e fixture ONLY; not evidence for any lemma'
};

export function e2eFixtureEntries(): DictionaryEntry[] {
	const letters = [...'ابتثجحخدذر'];
	return Array.from({ length: E2E_FIXTURE_WIDE_MATCHES }, (_, i) => ({
		id: 'wide-' + String(i).padStart(2, '0'),
		lemma: 'ك' + letters[Math.floor(i / 10)]! + letters[i % 10]! + 'ي',
		pos: 'noun' as const,
		evidence,
		senses: [
			{
				id: 's1',
				glossId: i === 45 ? 'zzunik luas' : 'contoh luas ' + i,
				register: 'unspecified' as const,
				evidence
			}
		],
		forms: [],
		reviewStatus: 'draft' as const
	}));
}

/**
 * 64 homographs whose glosses all contain the windows of `antor`, so the first 32 shards hold only
 * false positives. The one real match (`kantor pos`) has the last ordinal.
 */
export function e2eCrowdedEntries(): DictionaryEntry[] {
	return Array.from({ length: 64 }, (_, i) => ({
		id: 'crowd-' + String(i).padStart(3, '0'),
		lemma: 'كتب',
		pos: 'noun' as const,
		evidence,
		senses: [
			{
				id: 's1',
				glossId: i === 63 ? 'kantor pos' : 'kantong motor ' + i,
				register: 'unspecified' as const,
				evidence
			}
		],
		forms: [],
		reviewStatus: 'draft' as const
	}));
}

if (import.meta.main) {
	const assets = buildDictionaryAssets(e2eFixtureEntries(), E2E_FIXTURE_REVISION, 4);
	writeDictionaryAssets(assets, E2E_FIXTURE_DIR);
	writeDictionaryAssets(
		buildDictionaryAssets(e2eCrowdedEntries(), E2E_CROWDED_REVISION, 1),
		E2E_CROWDED_DIR
	);
	console.log(
		'E2E dictionary fixture:',
		assets.manifest.total,
		'synthetic lemmas;',
		assets.manifest.shardCount,
		'shards'
	);
}
