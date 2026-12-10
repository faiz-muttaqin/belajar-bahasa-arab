import { error } from '@sveltejs/kit';
import { rootFamilies, rootFamilyBySlug } from '#lib/content/root-families/index.js';
import { toRootCard } from '#lib/domain/roots/card-data.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;
export const trailingSlash = 'never';

export const entries: EntryGenerator = () => rootFamilies.map(({ slug }) => ({ slug }));

/** The part of one root a “Keluarga kata” card shows. The full text stays on /akar/<slug>/. */
export const GET: RequestHandler = ({ params }) => {
	const family = rootFamilyBySlug(params.slug);
	if (!family) error(404, 'Akar tidak ditemukan');
	return new Response(JSON.stringify(toRootCard(family)), {
		headers: { 'content-type': 'application/json; charset=utf-8' }
	});
};
