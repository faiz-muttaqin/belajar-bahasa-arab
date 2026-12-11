/**
 * Source references shared by the curated root families (KA-03). Each helper builds a locator
 * that `root-families.spec.ts` can check against the stored data: Lane by entry ordinal in
 * `data/third-party/lane/root-articles.json`, Wiktionary by page title and revision in
 * `data/third-party/wiktionary-roots/manifest.json`.
 */
import { wiktionaryRootTitle } from '#lib/domain/roots/pilot-roots.js';
import type { RootQuote, RootSourceRef } from '#lib/domain/roots/types.js';

/**
 * Revision of each stored Wiktionary appendix page, pilot, KA-05 waves 1 to 4, DZ-03 (see manifest.json;
 * the spec compares). Roots of waves 2 and 3 without an appendix page have no entry here.
 */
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
	brd: 83192754,
	fal: 93158385,
	sbb: 93157857,
	mrd: 93158631,
	qdm: 93630409,
	add: 93421421,
	qsr: 93158495,
	hmr: 93157624,
	aln: 93158277,
	azm: 93158259,
	akhr: 93158888,
	mtr: 93158634,
	awd: 93158292,
	nzm: 93158728,
	urd: 93157125,
	dwr: 93157731,
	hsn: 93157589,
	rkz: 93157808,
	shrk: 93157949,
	dhkr: 93157751,
	qrr: 93158469,
	glq: 93158328,
	whd: 93158823,
	smw: 93157906,
	lqy: 93158600,
	ndw: 93158686,
	htf: 93158770,
	qbl: 93158416,
	bny: 93158929,
	sad: 93157880,
	shra: 96192564,
	mkn: 93158640,
	jrb: 93158969,
	wjd: 93158818,
	shd: 93157974,
	ata: 93158253,
	mrr: 93158622,
	nqs: 93316493,
	nzl: 93158690,
	mla: 93158641,
	lff: 93158583,
	fdl: 93158382,
	wfq: 93158854,
	khyr: 93157694,
	ghyr: 93158349,
	thlj: 93158963,
	qdy: 93158498,
	sbh: 93157858,
	awdh: 93158290,
	brk: 93157180,
	hwl: 91634051,
	qwy: 93158518,
	afw: 93158262,
	wkl: 93158862,
	hsb: 95868626,
	zlm: 93158088,
	mlk: 93158642,
	qdr: 93760393,
	rkb: 93157816,
	bya: 93158940,
	abd: 93158092,
	thwb: 93158968,
	swr: 93158030,
	jml: 93383249,
	krm: 93158540,
	rsm: 93157792,
	tam: 93158066,
	qlb: 93158500,
	nsf: 93158712,
	nsy: 93158701,
	khrj: 93157651,
	drb: 93157710,
	akl: 93630375,
	dhhb: 93157761,
	smaa: 93157908,
	qad: 96159804,
	sna: 93158025,
	fhm: 93158395,
	shrb: 93157938,
	dhrb: 93158042,
	dfa: 93157725,
	rbh: 93157758,
	aqd: 93158268,
	hkm: 93157619,
	ras: 93157760,
	jsm: 93158983,
	shar: 93157953,
	amr: 93157155
} as const;

/**
 * Revision of each stored Wiktionary entry of a single word (roots whose Lane article is too short,
 * `lemmas` in pilot-roots.ts; see `lemmas` in manifest.json; the spec compares).
 */
export const WIKTIONARY_LEMMA_REVISIONS = {
	mwh: { ماء: 96022878, مياه: 93332382, موه: 33098299 },
	qlm: { قلم: 96016944, مقلمة: 95813615, تقليم: 93323837 },
	wzf: { وظيفة: 93333300, موظف: 93332356, توظيف: 93324164, وظف: 95375093 },
	nzf: { نظيف: 93332722, نظافة: 93332717, تنظيف: 93324042, نظف: 88978122 },
	fyd: { مفيد: 93331789, فائدة: 95375028, أفاد: 95873901, إفادة: 93320373 },
	wqa: { موقع: 95809544, توقيع: 93324168, وقع: 95942515 },
	tjr: { تجارة: 95942824, تاجر: 92961467, متجر: 93330460, تجر: 92915959 },
	tfl: { طفل: 95942595, طفولة: 93327845 },
	thlj: { ثلاجة: 93324261 },
	hll: { هلل: 95967809, تهليل: 93324096 },
	slw: { صلاة: 95942305, مصلى: 93331462, صلى: 95942433 },
	twb: { توبة: 93324134, تواب: 95943569, تاب: 95942451 },
	kfy: { كفى: 93329803, كاف: 91161262, كفاية: 93329796 },
	wqy: { وقاية: 95866248, تقوى: 95942951, وقى: 95942740 },
	qwy: { قوة: 93774812, قوي: 93008623 },
	wkl: { وكيل: 93333329, توكل: 93421384, متوكل: 93330621 },
	mlk: { ملك: 95942353, مالك: 93330366, مملكة: 93332067 }
} as const;

export type LemmaSlug = keyof typeof WIKTIONARY_LEMMA_REVISIONS;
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

/** The Wiktionary entry of a word, for a root listed with `lemmas`; optionally the part of the entry used. */
export function wiktLemma<S extends LemmaSlug>(
	slug: S,
	title: keyof (typeof WIKTIONARY_LEMMA_REVISIONS)[S] & string,
	part?: string
): RootSourceRef {
	const revision = (WIKTIONARY_LEMMA_REVISIONS[slug] as Record<string, number>)[title];
	return {
		sourceId: 'wiktionary-roots',
		locator: `Wiktionary, entri ${title}, rev. ${revision}${part ? `, ${part}` : ''}`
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
