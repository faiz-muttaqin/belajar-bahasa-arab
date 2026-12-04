/**
 * KA-01: fail-closed classifier from a wazan (pattern) to the kinds of word that can have it.
 *
 * Many patterns serve several kinds: derived-form `مُفْعَل` is at once isim maf‘ūl, maṣdar mīmī and
 * isim makān; Form I `فَعْل` may be a maṣdar or a plain noun; `فَعُول` may be mubālaghah, maṣdar or
 * a passive-sense noun. The classifier never picks one of them. It returns every candidate and
 * marks the pattern for review, and a curated branch may only settle the kind with a source
 * (`kindEvidence`). A pattern it does not know returns no candidate at all.
 */
import type { WordKind } from './types.js';

export type PatternStatus = 'unik' | 'ambigu' | 'tidak-dikenal';

export type PatternClass = {
	status: PatternStatus;
	/** Every kind the pattern can have. One entry when unique, none when unknown. */
	kinds: readonly WordKind[];
	/** Verb form 1 to 10 when the pattern belongs to one. */
	verbForm?: number;
	/** True when a person must decide (ambiguous or unknown). */
	needsReview: boolean;
	/** The pattern after normalisation, as matched. */
	normalized: string;
};

type Rule = { pattern: string; kinds: readonly WordKind[]; verbForm?: number };

const MARK_ORDER = ['ّ', 'َ', 'ُ', 'ِ', 'ْ', 'ٰ', 'ٓ', 'ٔ', 'ٕ'];
const TANWIN = /[ً-ٍ]/gu;
const MARKS = /[ً-ٰٕ]/u;
const WEAK = new Set(['و', 'ي']);
/** Letters a weak radical can surface as. */
const WEAK_SURFACE = new Set(['و', 'ي', 'ا', 'ى', 'ء', 'أ', 'إ', 'ؤ', 'ئ']);

/**
 * A hamza radical (written ء in a root, as Wiktionary does) surfaces as ء أ إ ؤ ئ, as the seat
 * alef, or disappears (خُذْ, مُرْ). Like a weak radical it is matched loosely, and a lemma of a
 * hamza root gets no pattern reading: its wazan must be given explicitly.
 */
const HAMZA_RADICAL = new Set(['ء', 'أ', 'إ', 'ؤ', 'ئ']);
const HAMZA_SURFACE = new Set(['ء', 'ا', 'ؤ', 'ئ']);

const alefForm = (char: string) => ('أإآٱ'.includes(char) ? 'ا' : char);

/** Base letter plus marks in a fixed order, tanwin and tatweel dropped, alef forms unified. */
export function normalizePattern(text: string): string {
	return splitUnits(text)
		.map(({ base, marks }) => alefForm(base) + marks)
		.join('');
}

type Unit = { base: string; marks: string };

function splitUnits(text: string): Unit[] {
	const units: Unit[] = [];
	for (const char of text.normalize('NFC').replace(TANWIN, '').replace(/ـ/gu, '')) {
		if (MARKS.test(char)) {
			const last = units[units.length - 1];
			if (last) last.marks += char;
		} else if (!/\s/u.test(char)) {
			units.push({ base: char, marks: '' });
		}
	}
	for (const unit of units) {
		unit.marks = [...unit.marks]
			.sort((a, b) => MARK_ORDER.indexOf(a) - MARK_ORDER.indexOf(b))
			.join('');
	}
	return units;
}

const I = 'masdar' as const;
const AMBIGUOUS_MIMI = ['isim-maful', 'masdar', 'isim-makan-zaman'] as const;

/** Verbs: unique by shape. */
const VERB_PATTERNS: Rule[] = (
	[
		['فَعَلَ', 1],
		['فَعِلَ', 1],
		['فَعُلَ', 1],
		['يَفْعَلُ', 1],
		['يَفْعِلُ', 1],
		['يَفْعُلُ', 1],
		['فَعَّلَ', 2],
		['يُفَعِّلُ', 2],
		['فَاعَلَ', 3],
		['يُفَاعِلُ', 3],
		['أَفْعَلَ', 4],
		['يُفْعِلُ', 4],
		['تَفَعَّلَ', 5],
		['يَتَفَعَّلُ', 5],
		['تَفَاعَلَ', 6],
		['يَتَفَاعَلُ', 6],
		['اِنْفَعَلَ', 7],
		['يَنْفَعِلُ', 7],
		['اِفْتَعَلَ', 8],
		['يَفْتَعِلُ', 8],
		['اِفْعَلَّ', 9],
		['يَفْعَلُّ', 9],
		['اِسْتَفْعَلَ', 10],
		['يَسْتَفْعِلُ', 10]
	] satisfies [string, number][]
).map(([pattern, verbForm]) => ({ pattern, kinds: ['fiil'] as const, verbForm }));

/** Active participles: unique by shape. Derived forms 2 to 10 and their feminine. */
const FAIL_PATTERNS: [string, number | undefined][] = [
	['فَاعِل', 1],
	['مُفَعِّل', 2],
	['مُفَاعِل', 3],
	['مُفْعِل', 4],
	['مُتَفَعِّل', 5],
	['مُتَفَاعِل', 6],
	['مُنْفَعِل', 7],
	['مُفْتَعِل', 8],
	['مُسْتَفْعِل', 10]
];

/** Derived maṣdar: unique by shape. */
const MASDAR_PATTERNS: [string, number][] = [
	['تَفْعِيل', 2],
	['مُفَاعَلَة', 3],
	['إِفْعَال', 4],
	['تَفَعُّل', 5],
	['تَفَاعُل', 6],
	['اِنْفِعَال', 7],
	['اِفْتِعَال', 8],
	['اِفْعِلَال', 9],
	['اِسْتِفْعَال', 10]
];

/** Passive participle shape of derived forms, shared with maṣdar mīmī and isim makān. */
const MIMI_PATTERNS: [string, number][] = [
	['مُفَعَّل', 2],
	['مُفَاعَل', 3],
	['مُفْعَل', 4],
	['مُتَفَعَّل', 5],
	['مُتَفَاعَل', 6],
	['مُنْفَعَل', 7],
	['مُفْتَعَل', 8],
	['مُسْتَفْعَل', 10]
];

const SINGLE: Rule[] = [
	...FAIL_PATTERNS.map(([pattern, verbForm]) => ({
		pattern,
		kinds: ['isim-fail'] as const,
		verbForm
	})),
	...FAIL_PATTERNS.slice(1).map(([pattern, verbForm]) => ({
		pattern: pattern + 'َة',
		kinds: ['isim-fail'] as const,
		verbForm
	})),
	{ pattern: 'فَاعِلَة', kinds: ['isim-fail', 'masdar'], verbForm: 1 },
	{ pattern: 'مَفْعُول', kinds: ['isim-maful'], verbForm: 1 },
	{ pattern: 'مَفْعُولَة', kinds: ['isim-maful'], verbForm: 1 },
	...MASDAR_PATTERNS.map(([pattern, verbForm]) => ({
		pattern,
		kinds: [I] as const,
		verbForm
	})),
	...MIMI_PATTERNS.map(([pattern, verbForm]) => ({
		pattern,
		kinds: AMBIGUOUS_MIMI,
		verbForm
	})),
	// Form I maṣdar shapes are not predictable; each is also a shape of plain nouns and plurals.
	...[
		'فَعْل',
		'فِعْل',
		'فُعْل',
		'فَعَل',
		'فَعْلَة',
		'فِعْلَة',
		'فُعْلَة',
		'فَعَلَة',
		'فَعَالَة',
		'فِعَالَة',
		'فُعَالَة',
		'فَعَلَان',
		'فِعْلَان',
		'فُعْلَان',
		'فُعُول',
		'فِعَال',
		'فُعَال',
		'فَعَال',
		'فُعُولَة'
	].map((pattern) => ({ pattern, kinds: [I, 'isim-jamid'] as readonly WordKind[] })),
	{ pattern: 'فَعْلَان', kinds: ['sifah-musyabbahah', 'isim-jamid'] },
	{ pattern: 'فَعْلَى', kinds: ['sifah-musyabbahah', 'masdar'] },
	{ pattern: 'فَعِل', kinds: ['sifah-musyabbahah', 'isim-jamid', 'masdar'] },
	{ pattern: 'فَعُل', kinds: ['sifah-musyabbahah', 'isim-jamid'] },
	{
		pattern: 'فَعِيل',
		kinds: ['sifah-musyabbahah', 'mubalaghah', 'isim-maful', 'masdar', 'isim-jamid']
	},
	{ pattern: 'فَعِيلَة', kinds: ['sifah-musyabbahah', 'masdar', 'isim-jamid'] },
	{ pattern: 'أَفْعَل', kinds: ['isim-tafdil', 'sifah-musyabbahah'] },
	{ pattern: 'فُعْلَى', kinds: ['isim-tafdil', 'sifah-musyabbahah'] },
	{ pattern: 'فَعَّال', kinds: ['mubalaghah'] },
	// Also the plural of فَاعِل (كُتَّاب, حُرَّاس), so it is not unique.
	{ pattern: 'فُعَّال', kinds: ['mubalaghah', 'isim-jamid'] },
	{ pattern: 'فَعُول', kinds: ['mubalaghah', 'masdar', 'isim-maful', 'isim-jamid'] },
	{ pattern: 'فَعَّالَة', kinds: ['mubalaghah', 'isim-ala'] },
	{ pattern: 'مِفْعَال', kinds: ['mubalaghah', 'isim-ala'] },
	{ pattern: 'مِفْعِيل', kinds: ['mubalaghah', 'isim-ala'] },
	{ pattern: 'مِفْعَل', kinds: ['isim-ala'] },
	{ pattern: 'مِفْعَلَة', kinds: ['isim-ala'] },
	{ pattern: 'مَفْعَل', kinds: ['isim-makan-zaman', 'masdar'] },
	{ pattern: 'مَفْعِل', kinds: ['isim-makan-zaman', 'masdar'] },
	{ pattern: 'مَفْعَلَة', kinds: ['isim-makan-zaman', 'masdar'] },
	{ pattern: 'مَفْعِلَة', kinds: ['masdar', 'isim-makan-zaman'] },
	{ pattern: 'فُعَيْل', kinds: ['tashghir'] },
	{ pattern: 'فُعَيِّل', kinds: ['tashghir'] },
	{ pattern: 'فُعَيْعِل', kinds: ['tashghir'] },
	// Also a plural pattern (قُضَاة, رُمَاة), so it is not unique.
	{ pattern: 'فُعَلَة', kinds: ['mubalaghah', 'isim-jamid'] },
	{ pattern: 'فُعَيْلَة', kinds: ['tashghir'] },
	{ pattern: 'فُعَيِّلَة', kinds: ['tashghir'] }
];

/** Every pattern the classifier knows, normalised. Exported so tests can cover each one. */
export const PATTERN_RULES: readonly Rule[] = [...VERB_PATTERNS, ...SINGLE].map((rule) => ({
	...rule,
	pattern: normalizePattern(rule.pattern)
}));

const RULE_BY_PATTERN = new Map<string, Rule>();
for (const rule of PATTERN_RULES) {
	if (RULE_BY_PATTERN.has(rule.pattern)) throw new Error(`duplicate pattern ${rule.pattern}`);
	RULE_BY_PATTERN.set(rule.pattern, rule);
}

/** Nisbah: a noun with `ـِيّ` or `ـِيَّة`. The stem must hold all three radical letters. */
const NISBAH = /^(.*)ِيّ(َ?ة)?$/u;

export function classifyPattern(pattern: string): PatternClass {
	const normalized = normalizePattern(pattern);
	const rule = RULE_BY_PATTERN.get(normalized);
	if (rule) {
		return {
			status: rule.kinds.length === 1 ? 'unik' : 'ambigu',
			kinds: rule.kinds,
			verbForm: rule.verbForm,
			needsReview: rule.kinds.length !== 1,
			normalized
		};
	}
	const nisbah = NISBAH.exec(normalized);
	if (nisbah && ['ف', 'ع', 'ل'].every((letter) => nisbah[1]?.includes(letter))) {
		return { status: 'unik', kinds: ['isim-mansub'], needsReview: false, normalized };
	}
	return { status: 'tidak-dikenal', kinds: [], needsReview: true, normalized };
}

/**
 * The positions of the root letters inside a word, as every possible reading. A weak radical
 * (و or ي) can surface as another letter or vanish; a sound radical matches only itself.
 */
function embeddings(units: readonly Unit[], root: string): (number | null)[][] {
	const radicals = [...root];
	const found: (number | null)[][] = [];
	const walk = (radicalIndex: number, from: number, chosen: (number | null)[]) => {
		if (radicalIndex === radicals.length) {
			found.push(chosen);
			return;
		}
		const radical = radicals[radicalIndex] as string;
		const hamza = HAMZA_RADICAL.has(radical);
		const weak = WEAK.has(radical);
		for (let i = from; i < units.length; i++) {
			const base = alefForm((units[i] as Unit).base);
			// A final ه can surface as a hamza: مَاء is read as موه (Lane: مَاءٌ for مَوَهٌ).
			const finalHeh = radical === 'ه' && radicalIndex === radicals.length - 1;
			const match = weak
				? WEAK_SURFACE.has(base)
				: hamza
					? HAMZA_SURFACE.has(base)
					: base === alefForm(radical) || (finalHeh && HAMZA_SURFACE.has(base));
			if (match) walk(radicalIndex + 1, i + 1, [...chosen, i]);
			// A doubled radical written with shadda (عَدَّ for ع د د): one letter closes both.
			if (
				!weak &&
				!hamza &&
				radicals[radicalIndex + 1] === radical &&
				base === alefForm(radical) &&
				(units[i] as Unit).marks.includes('ّ')
			)
				walk(radicalIndex + 2, i + 1, [...chosen, i, i]);
		}
		if (weak || hamza) walk(radicalIndex + 1, from, [...chosen, null]);
	};
	walk(0, 0, []);
	return found;
}

/** True when the consonants of the word can be read as the root. */
export function matchesRoot(lemma: string, root: string): boolean {
	return embeddings(splitUnits(lemma), root).length > 0;
}

const WAZAN_LETTERS = ['ف', 'ع', 'ل'];

/**
 * An affix letter as it appears in the wazan. The ت of Form VIII turns into ط after an emphatic
 * first radical (اِصْطَبَرَ) and into د after ز د ذ (اِزْدَهَرَ); the wazan keeps the ت.
 */
function affixLetter(base: string, index: number, positions: (number | null)[], root: string) {
	const first = positions[0];
	if (first !== null && first !== undefined && index === first + 1) {
		if (base === 'ط' && 'صضطظ'.includes(root[0] ?? '')) return 'ت';
		if (base === 'د' && 'زدذ'.includes(root[0] ?? '')) return 'ت';
	}
	return alefForm(base);
}

/**
 * The wazan of a word of a sound root, with the radicals replaced by ف ع ل. A word can yield
 * several readings when a radical letter also occurs as an affix (for example س in اِسْتَسْلَمَ).
 * Weak roots are not handled: their patterns must be given explicitly.
 */
export function patternsOf(lemma: string, root: string): string[] {
	if (
		[...root].some((radical) => WEAK.has(radical) || HAMZA_RADICAL.has(radical)) ||
		[...root].length !== 3
	)
		return [];
	const units = splitUnits(lemma);
	const patterns = new Set<string>();
	for (const positions of embeddings(units, root)) {
		if (positions.some((position) => position === null)) continue;
		patterns.add(
			units
				.map((unit, index) => {
					const radical = positions.indexOf(index);
					return (
						(radical === -1
							? affixLetter(unit.base, index, positions, root)
							: (WAZAN_LETTERS[radical] as string)) + unit.marks
					);
				})
				.join('')
		);
	}
	return [...patterns];
}

export type LemmaClass = PatternClass & {
	/** The pattern(s) read from the lemma; several when the radicals can be placed differently. */
	readings: string[];
};

/**
 * Classifies a lemma of a sound root. With several readings that give different kinds, the
 * result is ambiguous and lists the union of kinds.
 */
export function classifyLemma(lemma: string, root: string): LemmaClass {
	const readings = patternsOf(lemma, root);
	const classes = readings.map(classifyPattern).filter((item) => item.kinds.length > 0);
	if (classes.length === 0) {
		return {
			status: 'tidak-dikenal',
			kinds: [],
			needsReview: true,
			normalized: readings[0] ?? '',
			readings
		};
	}
	const kinds = [...new Set(classes.flatMap((item) => item.kinds))];
	const only = classes.length === 1 ? classes[0] : undefined;
	return {
		status: kinds.length === 1 ? 'unik' : 'ambigu',
		kinds,
		verbForm: only?.verbForm,
		needsReview: kinds.length !== 1,
		normalized: only?.normalized ?? classes[0]?.normalized ?? '',
		readings
	};
}
