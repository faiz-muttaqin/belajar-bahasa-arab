import type { RootFamily } from '#lib/domain/roots/types.js';
import { ghfr } from './ghfr.js';
import { ktb } from './ktb.js';
import { alm } from './alm.js';
import { rhm } from './rhm.js';
import { qwl } from './qwl.js';
import { slm } from './slm.js';
import { fth } from './fth.js';
import { nsr } from './nsr.js';
import { jls } from './jls.js';
import { sbr } from './sbr.js';
import { shkr } from './shkr.js';
import { hmd } from './hmd.js';

/** The curated root families of the KA-03 pilot. Everything is `draft` (ADR-004 D-9). */
export const rootFamilies: readonly RootFamily[] = [
	ghfr,
	ktb,
	alm,
	rhm,
	qwl,
	slm,
	fth,
	nsr,
	jls,
	sbr,
	shkr,
	hmd
];

const bySlug = new Map(rootFamilies.map((family) => [family.slug, family]));
const byRoot = new Map(rootFamilies.map((family) => [family.root, family]));

export const rootFamilyBySlug = (slug: string) => bySlug.get(slug);

/** Accepts letters with or without spaces ('غفر' or 'غ ف ر'). */
export const rootFamilyByRoot = (root: string | undefined) =>
	root ? byRoot.get([...root.replace(/\s+/gu, '')].join('')) : undefined;
