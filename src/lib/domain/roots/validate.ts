/**
 * KA-01: validator for root families.
 *
 * Fails closed. It rejects a branch without a source, a branch whose consonants do not match the
 * root, a pattern that does not fit the lemma, and a kind that was guessed from an ambiguous or
 * unknown pattern. A kind from an ambiguous pattern is accepted only when `kindEvidence` names a
 * registered source that fixes it.
 */
import { hasHarakat } from '#lib/domain/arabic/harakat.js';
import {
	classifyLemma,
	classifyPattern,
	matchesRoot,
	normalizePattern,
	patternsOf
} from './classify.js';
import {
	WORD_KINDS,
	type RootBranch,
	type RootFamily,
	type RootQuote,
	type RootSourceRef
} from './types.js';

export type RootIssue = { path: string; message: string };

export const MAX_QUOTE_LENGTH = 120;
const ROOT_LETTERS = /^\p{Script=Arabic}{3,4}$/u;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const CONFIDENCE = ['high', 'medium', 'low'] as const;

export function validateRootFamilies(
	families: readonly RootFamily[],
	sourceIds: ReadonlySet<string>
): RootIssue[] {
	const issues: RootIssue[] = [];
	const slugs = new Set<string>();
	const roots = new Set<string>();
	const branchIds = new Set<string>();
	const fail = (path: string, message: string) => issues.push({ path, message });

	const checkRef = (path: string, ref: RootSourceRef | undefined) => {
		if (!ref) return;
		if (!sourceIds.has(ref.sourceId)) fail(path, `sumber tidak terdaftar: ${ref.sourceId}`);
		if (!ref.locator?.trim()) fail(path, 'locator sumber kosong');
	};

	const checkQuote = (path: string, quote: RootQuote) => {
		checkRef(path, quote);
		if (!quote.text.trim()) fail(path, 'kutipan kosong');
		if (quote.text.length > MAX_QUOTE_LENGTH)
			fail(path, `kutipan lebih dari ${MAX_QUOTE_LENGTH} karakter (${quote.text.length})`);
		if (quote.lang !== 'ar' && quote.lang !== 'en') fail(path, 'lang kutipan harus ar atau en');
	};

	const checkBranch = (family: RootFamily, branch: RootBranch, where: string) => {
		if (!ID_PATTERN.test(branch.id))
			fail(where, `ID cabang tidak stabil atau tidak valid: ${branch.id}`);
		if (branchIds.has(branch.id)) fail(where, `ID cabang ganda: ${branch.id}`);
		branchIds.add(branch.id);
		if (!branch.id.startsWith(`${family.slug}-`))
			fail(where, `ID cabang harus diawali ${family.slug}-`);

		if (!branch.lemma.trim() || !hasHarakat(branch.lemma)) fail(where, 'lema harus berharakat');
		else if (!matchesRoot(branch.lemma, family.root))
			fail(where, `huruf lema ${branch.lemma} tidak cocok dengan akar ${family.root}`);

		if (!branch.sources?.length) fail(where, 'cabang tanpa sumber');
		branch.sources?.forEach((ref, i) => checkRef(`${where}.sources[${i}]`, ref));
		checkRef(`${where}.kindEvidence`, branch.kindEvidence);

		if (!branch.link?.trim()) fail(where, 'kalimat percabangan dari makna inti kosong');
		if (!branch.glossId?.trim() && !branch.glossEn?.trim())
			fail(where, 'perlu glossId atau glossEn');
		if (!CONFIDENCE.includes(branch.confidence)) fail(where, 'confidence tidak valid');
		if (!WORD_KINDS.includes(branch.kind)) fail(where, `jenis tidak dikenal: ${branch.kind}`);
		if (branch.verbForm !== undefined && !(branch.verbForm >= 1 && branch.verbForm <= 10))
			fail(where, 'verbForm harus 1 sampai 10');
		if (
			branch.senseIndex !== undefined &&
			!(branch.senseIndex >= 0 && branch.senseIndex < (family.core.senses?.length ?? 0))
		)
			fail(where, 'senseIndex di luar core.senses');

		// The pattern must be the wazan of this lemma, not just any known pattern.
		if (branch.pattern) {
			const readings = patternsOf(branch.lemma, family.root);
			if (
				readings.length > 0 &&
				!readings.map(normalizePattern).includes(normalizePattern(branch.pattern))
			)
				fail(where, `pola ${branch.pattern} tidak cocok dengan lema ${branch.lemma}`);
		}

		if (branch.kind === 'belum-ditentukan') return;
		const cls = branch.pattern
			? classifyPattern(branch.pattern)
			: classifyLemma(branch.lemma, family.root);
		if (cls.kinds.length === 0) {
			if (!branch.kindEvidence)
				fail(where, 'pola tidak dikenal: jenis butuh kindEvidence atau “belum-ditentukan”');
			return;
		}
		if (cls.kinds.length === 1) {
			if (cls.kinds[0] !== branch.kind)
				fail(where, `jenis ${branch.kind} tidak cocok dengan pola (${cls.kinds[0]})`);
		} else if (!cls.kinds.includes(branch.kind)) {
			fail(where, `jenis ${branch.kind} bukan kandidat dari pola ambigu (${cls.kinds.join(', ')})`);
		} else if (!branch.kindEvidence) {
			fail(
				where,
				`jenis ${branch.kind} ditebak dari pola ambigu (${cls.kinds.join(', ')}): butuh kindEvidence`
			);
		}
		if (
			branch.verbForm !== undefined &&
			cls.verbForm !== undefined &&
			cls.verbForm !== branch.verbForm
		)
			fail(where, `verbForm ${branch.verbForm} tidak cocok dengan pola (bentuk ${cls.verbForm})`);
	};

	families.forEach((family, index) => {
		const where = `families[${index}] ${family.root}`;
		if (!ROOT_LETTERS.test(family.root) || /\p{M}/u.test(family.root))
			fail(where, 'akar harus 3 atau 4 huruf Arab tanpa harakat atau spasi');
		if (roots.has(family.root)) fail(where, 'akar ganda');
		roots.add(family.root);
		if (!ID_PATTERN.test(family.slug)) fail(where, `slug tidak valid: ${family.slug}`);
		if (slugs.has(family.slug)) fail(where, `slug ganda: ${family.slug}`);
		slugs.add(family.slug);
		if (family.reviewStatus !== 'draft') fail(where, 'reviewStatus harus draft');
		if (!family.core.id.trim()) fail(where, 'penjelasan makna inti kosong');
		if (!family.core.short?.trim()) fail(where, 'ringkasan makna inti kosong');
		if (family.core.senses?.some((label) => !label.trim())) fail(where, 'label sense kosong');
		if (!family.sources.length) fail(where, 'akar tanpa sumber');
		for (const id of family.sources)
			if (!sourceIds.has(id)) fail(where, `sumber tidak terdaftar: ${id}`);
		family.core.quotes.forEach((quote, i) => checkQuote(`${where}.core.quotes[${i}]`, quote));
		if (!family.branches.length) fail(where, 'akar tanpa cabang');
		for (const branch of family.branches) checkBranch(family, branch, `${where} ${branch.id}`);
	});

	return issues;
}
