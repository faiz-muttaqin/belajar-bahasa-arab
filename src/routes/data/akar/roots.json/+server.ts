import { rootFamilies } from '#lib/content/root-families/index.js';
import { toRootMap } from '#lib/domain/roots/card-data.js';

export const prerender = true;
export const trailingSlash = 'never';

/** Root letters to slug. Lets a card know whether a root is curated without a failing request. */
export function GET(): Response {
	return new Response(JSON.stringify(toRootMap(rootFamilies)), {
		headers: { 'content-type': 'application/json; charset=utf-8' }
	});
}
