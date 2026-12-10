import { resolve } from '$app/paths';
import { CATALOG_PATH } from './types.js';
import { createRootCardLoader } from './root-cards.js';

/** The page's own loader: same-origin static JSON, never an external service. */
export const rootCards = createRootCardLoader(async (path) => {
	const url = new URL(path.slice('data/'.length), new URL(resolve(CATALOG_PATH), location.href));
	const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
	if (!response.ok) throw new Error('Root asset unavailable');
	return response.json();
});
