import { resolve } from '$app/paths';
import {
	ENRICHMENT_PATH,
	ENRICHMENT_REVISION,
	isVerbEnrichment,
	type VerbEnrichment
} from '#lib/domain/sharaf/enrichment.js';
import { CATALOG_PATH } from './types.js';

/** Fetches the versioned verb enrichment asset and checks its shape. */
export async function fetchEnrichment(): Promise<VerbEnrichment> {
	const url = new URL(
		ENRICHMENT_PATH.slice('data/'.length),
		new URL(resolve(CATALOG_PATH), location.href)
	);
	url.searchParams.set('rev', ENRICHMENT_REVISION);
	// A stale deployment must not be saved under a newer (or older tab's) revision.
	const digest = ENRICHMENT_REVISION.match(/../g)!
		.map((byte) => String.fromCharCode(Number.parseInt(byte, 16)))
		.join('');
	const response = await fetch(url, {
		cache: 'force-cache',
		integrity: `sha256-${btoa(digest)}`,
		signal: AbortSignal.timeout(30_000)
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const parsed: unknown = await response.json();
	if (!isVerbEnrichment(parsed)) throw new Error('Skema tidak sesuai');
	return parsed;
}
