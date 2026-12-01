import { error } from '@sveltejs/kit';
import { rootFamilies, rootFamilyBySlug } from '#lib/content/root-families/index.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => rootFamilies.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const family = rootFamilyBySlug(params.slug);
	if (!family) error(404, 'Akar tidak ditemukan');
	return { family };
};
