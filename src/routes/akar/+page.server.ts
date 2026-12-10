import { rootFamilies } from '#lib/content/root-families/index.js';
import { toRootListingRow } from '#lib/domain/roots/card-data.js';
import type { PageServerLoad } from './$types';

/**
 * Runs at build time only: the listing is written into the static HTML, so the page's JavaScript
 * does not carry the root data.
 */
export const load: PageServerLoad = () => ({ roots: rootFamilies.map(toRootListingRow) });
