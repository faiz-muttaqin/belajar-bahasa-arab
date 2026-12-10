import { rootFamilies } from '#lib/content/root-families/index.js';
import { toRootSearchRow } from '#lib/domain/roots/card-data.js';

export const prerender = true;
export const trailingSlash = 'never';

/** Searchable text of every curated root, read only by /cari/. */
export function GET(): Response {
	return new Response(JSON.stringify({ schema: 1, rows: rootFamilies.map(toRootSearchRow) }), {
		headers: { 'content-type': 'application/json; charset=utf-8' }
	});
}
