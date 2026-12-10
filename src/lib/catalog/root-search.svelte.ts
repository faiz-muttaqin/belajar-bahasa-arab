import type { RootSearchRow } from '#lib/domain/roots/card-data.js';
import { rootCards } from './root-cards-client.js';

/** Searchable text of the curated roots; empty until `data/akar/search.json` has been read. */
export const rootSearchState = $state<{ rows: RootSearchRow[]; busy: boolean; error: boolean }>({
	rows: [],
	busy: false,
	error: false
});

export async function prepareRootSearch() {
	if (rootSearchState.rows.length || rootSearchState.busy) return;
	rootSearchState.busy = true;
	rootSearchState.error = false;
	try {
		rootSearchState.rows = await rootCards.searchRows();
	} catch {
		rootSearchState.error = true;
	} finally {
		rootSearchState.busy = false;
	}
}
