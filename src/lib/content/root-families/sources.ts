/**
 * Source references shared by the curated root families (KA-03). Each helper builds a locator
 * that `root-families.spec.ts` can check against the stored data: Lane by entry ordinal in
 * `data/third-party/lane/root-articles.json`, Wiktionary by page title and revision in
 * `data/third-party/wiktionary-roots/manifest.json`.
 */
import { wiktionaryRootTitle } from '#lib/domain/roots/pilot-roots.js';
import type { RootQuote, RootSourceRef } from '#lib/domain/roots/types.js';

/** Revision of each stored Wiktionary appendix page, pilot then KA-05 wave 1 (see manifest.json; the spec compares). */
export const WIKTIONARY_REVISIONS = {
	ghfr: 93158327,
	ktb: 93306424,
	alm: 93158278,
	rhm: 93157772,
	qwl: 93158514,
	slm: 93157913,
	fth: 93158353,
	nsr: 93158710,
	jls: 93158988,
	sbr: 93157993,
	shkr: 93157965,
	hmd: 93157618,
	tlb: 93158074,
	drs: 93157708,
	qra: 93158467,
	jya: 93157555,
	sghr: 93316478,
	dkhl: 93157704,
	shl: 93316457,
	hdr: 93157596,
	hrs: 93157577,
	kbr: 93158528,
	wsl: 93316490,
	fsl: 93158386,
	ghyb: 93158342,
	wld: 93158856,
	wad: 93158851,
	sal: 93157855,
	aml: 93158286,
	zhr: 93316469,
	wda: 93158846,
	qrb: 93316484,
	jma: 93158995,
	khbr: 93157647,
	rsl: 93157799,
	ard: 94072031,
	frh: 93158356,
	ksr: 93158548,
	daw: 93157713,
	wjb: 93158812,
	khdm: 93157646,
	brd: 83192754
} as const;

export type RootSlug = keyof typeof WIKTIONARY_REVISIONS;
/** @deprecated use RootSlug (the list now holds the KA-05 roots too) */
export type PilotSlug = RootSlug;

/** Wiktionary appendix page of a root, optionally with the part of the page used. */
export function wikt(slug: RootSlug, root: string, part?: string): RootSourceRef {
	return {
		sourceId: 'wiktionary-roots',
		locator: `${wiktionaryRootTitle(root)}, rev. ${WIKTIONARY_REVISIONS[slug]}${part ? `, ${part}` : ''}`
	};
}

/** An entry of Lane's article for the root: file stem (for example 'ug0') and entry ordinal. */
export function lane(file: string, entry: number): RootSourceRef {
	return { sourceId: 'lane', locator: `db/lexica/ara/lan/${file}.xml#entry-${entry}` };
}

/** A verb entry of the Wiktionary (kaikki) data already in the repository, by its ID. */
export function verb(id: string, mazid = false): RootSourceRef {
	return {
		sourceId: 'wiktionary',
		locator: `data/wiktionary/verbs-${mazid ? 'mazid' : 'form-i'}.json#${id}`
	};
}

/** Where in Maqāyīs al-Lugha a statement stands, by the page marker of the digital copy. */
export function maqayisRef(
	volume: number,
	page: number,
	root: string,
	/** The heading in the book when it is not the root itself (قري for قرء). */
	heading?: string
): RootSourceRef {
	return {
		sourceId: 'maqayis',
		locator: `jld. ${volume} hlm. ${page} (salinan OpenITI Shamela0021710, penanda halaman menutup halaman; belum dicek dengan cetakan), entri ${heading ? `${heading}, akar ` : ''}${root}`
	};
}

/** A short quotation from Maqāyīs al-Lugha, located by the page marker of the digital copy. */
export function maqayis(
	volume: number,
	page: number,
	root: string,
	text: string,
	heading?: string
): RootQuote {
	return { ...maqayisRef(volume, page, root, heading), text, lang: 'ar' };
}

/** A short English quotation from Lane's entry, verbatim. */
export function laneQuote(file: string, entry: number, text: string): RootQuote {
	return { ...lane(file, entry), text, lang: 'en' };
}

/** A short English quotation from the core lines of the Wiktionary page, verbatim. */
export function wiktQuote(slug: RootSlug, root: string, text: string): RootQuote {
	return { ...wikt(slug, root, 'bagian Root'), text, lang: 'en' };
}
