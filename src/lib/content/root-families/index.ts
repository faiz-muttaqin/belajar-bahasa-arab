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
import { tlb } from './tlb.js';
import { drs } from './drs.js';
import { qra } from './qra.js';
import { jya } from './jya.js';
import { sghr } from './sghr.js';
import { dkhl } from './dkhl.js';
import { shl } from './shl.js';
import { hdr } from './hdr.js';
import { hrs } from './hrs.js';
import { kbr } from './kbr.js';
import { wsl } from './wsl.js';
import { fsl } from './fsl.js';
import { ghyb } from './ghyb.js';
import { wld } from './wld.js';
import { wad } from './wad.js';
import { sal } from './sal.js';
import { aml } from './aml.js';
import { zhr } from './zhr.js';
import { wda } from './wda.js';
import { qrb } from './qrb.js';
import { jma } from './jma.js';
import { khbr } from './khbr.js';
import { rsl } from './rsl.js';
import { ard } from './ard.js';
import { frh } from './frh.js';
import { ksr } from './ksr.js';
import { daw } from './daw.js';
import { wjb } from './wjb.js';
import { khdm } from './khdm.js';
import { brd } from './brd.js';
import { bwb } from './bwb.js';
import { byt } from './byt.js';
import { mwh } from './mwh.js';
import { fal } from './fal.js';
import { swq } from './swq.js';
import { qlm } from './qlm.js';
import { wzf } from './wzf.js';
import { rjl } from './rjl.js';
import { nzf } from './nzf.js';
import { sbb } from './sbb.js';
import { mrd } from './mrd.js';
import { rwd } from './rwd.js';
import { qdm } from './qdm.js';
import { add } from './add.js';
import { sjl } from './sjl.js';
import { qsr } from './qsr.js';
import { lab } from './lab.js';
import { bda } from './bda.js';
import { hmr } from './hmr.js';
import { aln } from './aln.js';
import { azm } from './azm.js';
import { akhr } from './akhr.js';
import { mtr } from './mtr.js';
import { awd } from './awd.js';
import { nzm } from './nzm.js';
import { urd } from './urd.js';
import { dwr } from './dwr.js';
import { hsn } from './hsn.js';
import { rkz } from './rkz.js';
import { shrk } from './shrk.js';
import { dhkr } from './dhkr.js';
import { qrr } from './qrr.js';

/**
 * The curated root families: the KA-03 pilot, then KA-05 wave 1 and wave 2 (roots of verbs and
 * words used in the lessons, in the order of data/roots/ka05-candidates.json). Everything is
 * `draft` (ADR-004 D-9).
 */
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
	hmd,
	tlb,
	drs,
	qra,
	jya,
	sghr,
	dkhl,
	shl,
	hdr,
	hrs,
	kbr,
	wsl,
	fsl,
	ghyb,
	wld,
	wad,
	sal,
	aml,
	zhr,
	wda,
	qrb,
	jma,
	khbr,
	rsl,
	ard,
	frh,
	ksr,
	daw,
	wjb,
	khdm,
	brd,
	bwb,
	byt,
	mwh,
	fal,
	swq,
	qlm,
	wzf,
	rjl,
	nzf,
	sbb,
	mrd,
	rwd,
	qdm,
	add,
	sjl,
	qsr,
	lab,
	bda,
	hmr,
	aln,
	azm,
	akhr,
	mtr,
	awd,
	nzm,
	urd,
	dwr,
	hsn,
	rkz,
	shrk,
	dhkr,
	qrr
];

const bySlug = new Map(rootFamilies.map((family) => [family.slug, family]));
const byRoot = new Map(rootFamilies.map((family) => [family.root, family]));

export const rootFamilyBySlug = (slug: string) => bySlug.get(slug);

/** Accepts letters with or without spaces ('غفر' or 'غ ف ر'). */
export const rootFamilyByRoot = (root: string | undefined) =>
	root ? byRoot.get([...root.replace(/\s+/gu, '')].join('')) : undefined;
