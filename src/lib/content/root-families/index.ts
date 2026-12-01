import type { RootFamily } from '#lib/domain/roots/types.js';
import { ghfr } from './ghfr.js';

/** The curated root families of the KA-03 pilot. Everything is `draft` (ADR-004 D-9). */
export const rootFamilies: readonly RootFamily[] = [ghfr];

const bySlug = new Map(rootFamilies.map((family) => [family.slug, family]));
const byRoot = new Map(rootFamilies.map((family) => [family.root, family]));

export const rootFamilyBySlug = (slug: string) => bySlug.get(slug);

/** Accepts letters with or without spaces ('غفر' or 'غ ف ر'). */
export const rootFamilyByRoot = (root: string | undefined) =>
	root ? byRoot.get([...root.replace(/\s+/gu, '')].join('')) : undefined;
