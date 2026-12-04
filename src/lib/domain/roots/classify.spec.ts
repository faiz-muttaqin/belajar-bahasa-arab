import { describe, expect, it } from 'vitest';
import {
	classifyLemma,
	classifyPattern,
	matchesRoot,
	normalizePattern,
	patternsOf,
	PATTERN_RULES
} from './classify.js';
import { WORD_KINDS, type WordKind } from './types.js';

/** A root with no letter that doubles as an affix, so every pattern has exactly one reading. */
const PLAIN_ROOT = 'كبر';
const instantiate = (pattern: string) =>
	[...pattern].map((char) => ({ ف: 'ك', ع: 'ب', ل: 'ر' })[char] ?? char).join('');

describe('every pattern in the taxonomy', () => {
	it.each(PATTERN_RULES.map((rule) => [rule.pattern, rule] as const))(
		'%s is classified as listed',
		(pattern, rule) => {
			const cls = classifyPattern(pattern);
			expect(cls.kinds).toEqual(rule.kinds);
			expect(cls.status).toBe(rule.kinds.length === 1 ? 'unik' : 'ambigu');
			expect(cls.needsReview).toBe(rule.kinds.length !== 1);
			expect(cls.verbForm).toBe(rule.verbForm);
		}
	);

	// A repeated radical (اِفْعِلَال, فُعَيْعِل) cannot be read back from one word of a plain root.
	const repeats = (pattern: string) =>
		['ف', 'ع', 'ل'].some((letter) => pattern.split(letter).length > 2);
	it.each(
		PATTERN_RULES.filter((rule) => !repeats(rule.pattern)).map(
			(rule) => [rule.pattern, rule] as const
		)
	)('%s is read back from a word of a sound root', (pattern, rule) => {
		const word = instantiate(pattern);
		expect(matchesRoot(word, PLAIN_ROOT)).toBe(true);
		expect(patternsOf(word, PLAIN_ROOT).map(normalizePattern)).toContain(pattern);
		const cls = classifyLemma(word, PLAIN_ROOT);
		expect(cls.kinds).toEqual(rule.kinds);
		if (rule.verbForm) expect(cls.verbForm).toBe(rule.verbForm);
	});

	it('has no duplicate normalised pattern', () => {
		const patterns = PATTERN_RULES.map((rule) => rule.pattern);
		expect(new Set(patterns).size).toBe(patterns.length);
	});

	it('covers every kind of the taxonomy that a pattern can show', () => {
		const shown = new Set<WordKind>(PATTERN_RULES.flatMap((rule) => [...rule.kinds]));
		shown.add('isim-mansub'); // by suffix rule
		const patternless = new Set<WordKind>(['belum-ditentukan']);
		for (const kind of WORD_KINDS) if (!patternless.has(kind)) expect(shown.has(kind)).toBe(true);
	});
});

describe('words of the pilot', () => {
	it.each([
		['غَفَرَ', 'غفر', ['fiil'], 1],
		['يَغْفِرُ', 'غفر', ['fiil'], 1],
		['اِسْتَغْفَرَ', 'غفر', ['fiil'], 10],
		['غَافِر', 'غفر', ['isim-fail'], 1],
		['مَغْفُور', 'غفر', ['isim-maful'], 1],
		['غَفَّار', 'غفر', ['mubalaghah'], undefined],
		['مِغْفَر', 'غفر', ['isim-ala'], undefined],
		['اِسْتِغْفَار', 'غفر', ['masdar'], 10],
		['كُتَيِّب', 'كتب', ['tashghir'], undefined],
		['كِتَابِيّ', 'كتب', ['isim-mansub'], undefined]
	] as const)('%s is unique', (word, root, kinds, verbForm) => {
		const cls = classifyLemma(word, root);
		expect(cls.kinds).toEqual(kinds);
		expect(cls.status).toBe('unik');
		expect(cls.verbForm).toBe(verbForm);
	});

	it.each([
		['مَغْفِرَة', 'غفر', ['masdar', 'isim-makan-zaman']],
		['غَفُور', 'غفر', ['mubalaghah', 'masdar', 'isim-maful', 'isim-jamid']],
		['غُفْرَان', 'غفر', ['masdar', 'isim-jamid']],
		['مَكْتَب', 'كتب', ['isim-makan-zaman', 'masdar']],
		['مُكَتَّب', 'كتب', ['isim-maful', 'masdar', 'isim-makan-zaman']]
	] as const)('%s lists every candidate and is marked for review', (word, root, kinds) => {
		const cls = classifyLemma(word, root);
		expect(cls.kinds).toEqual(kinds);
		expect(cls.status).toBe('ambigu');
		expect(cls.needsReview).toBe(true);
	});

	it('reads a radical that doubles as an affix in every possible way', () => {
		// اِسْتَسْلَمَ: the first س may be the affix or the radical.
		const readings = patternsOf('اِسْتَسْلَمَ', 'سلم').map(normalizePattern);
		expect(readings).toContain(normalizePattern('اِسْتَفْعَلَ'));
		expect(readings.length).toBeGreaterThan(1);
	});
});

describe('fail closed', () => {
	it('returns no candidate for a pattern it does not know', () => {
		const cls = classifyPattern('فَعْلَلَة');
		expect(cls).toMatchObject({ status: 'tidak-dikenal', kinds: [], needsReview: true });
	});

	it('does not read a noun ending in ـِيّ as a nisbah unless all three radicals are in the stem', () => {
		expect(classifyPattern('فَعِيّ').kinds).toEqual([]);
		expect(classifyPattern('فَعْلِيّ').kinds).toEqual(['isim-mansub']);
	});

	it('refuses to read the wazan of a weak root', () => {
		expect(patternsOf('قَالَ', 'قول')).toEqual([]);
		expect(classifyLemma('قَالَ', 'قول').status).toBe('tidak-dikenal');
	});

	it('ignores tanwin, tatweel and alef variants when matching', () => {
		expect(normalizePattern('إِفْعَالٌ')).toBe(normalizePattern('اِفْعَال'));
		expect(normalizePattern('فَعَّالٌ')).toBe(normalizePattern('فَـعَّال'));
	});
});

describe('weak roots in matchesRoot', () => {
	it.each(['قَالَ', 'قَوْل', 'مَقُول', 'قَائِل', 'قِيل', 'يَقُولُ'])('%s fits قول', (word) => {
		expect(matchesRoot(word, 'قول')).toBe(true);
	});
	it('rejects a word of another root', () => {
		expect(matchesRoot('كَتَبَ', 'قول')).toBe(false);
	});
});

describe('hamza roots (KA-05)', () => {
	it.each([
		['قَرَأَ', 'قرء'],
		['يَقْرَأُ', 'قرء'],
		['قِرَاءَة', 'قرء'],
		['مَقْرُوء', 'قرء'],
		['قُرْآن', 'قرء'],
		['سَأَلَ', 'سءل'],
		['سُؤَال', 'سءل'],
		['مَسْؤُول', 'سءل'],
		['جَاءَ', 'جيء'],
		['مَجِيء', 'جيء']
	])('%s fits %s', (word, root) => {
		expect(matchesRoot(word, root)).toBe(true);
	});
	it('rejects a word of another root', () => {
		expect(matchesRoot('كَتَبَ', 'قرء')).toBe(false);
		expect(matchesRoot('سَجَدَ', 'سءل')).toBe(false);
	});
	it('gives no pattern reading, so the wazan must be stated', () => {
		expect(patternsOf('قَرَأَ', 'قرء')).toEqual([]);
		expect(classifyLemma('قَرَأَ', 'قرء').status).toBe('tidak-dikenal');
	});
});

describe('a final ه that surfaces as a hamza (KA-05 wave 2)', () => {
	it('reads مَاء as the root موه, and only in the last position', () => {
		expect(matchesRoot('مَاء', 'موه')).toBe(true);
		expect(matchesRoot('مِيَاه', 'موه')).toBe(true);
		expect(matchesRoot('مَاء', 'هوم')).toBe(false);
		expect(matchesRoot('مَاء', 'مكر')).toBe(false);
	});
});

describe('doubled radicals written with shadda (KA-05 wave 2)', () => {
	it.each([
		['عَدَّ', 'عدد'],
		['مُعَدّ', 'عدد'],
		['سَبّ', 'سبب'],
		['مَقَرّ', 'قرر'],
		['اِسْتَقَرَّ', 'قرر'],
		['عَدَد', 'عدد']
	])('%s fits %s', (word, root) => {
		expect(matchesRoot(word, root)).toBe(true);
	});
	it('does not let shadda stand for a letter that is not doubled in the root', () => {
		expect(matchesRoot('عَدَّ', 'عدل')).toBe(false);
		expect(matchesRoot('سَبّ', 'سقط')).toBe(false);
	});
});

describe('assimilation of the ت of Form VIII', () => {
	it('reads اِصْطِبَار of صبر as اِفْتِعَال', () => {
		expect(patternsOf('اِصْطِبَار', 'صبر').map(normalizePattern)).toContain(normalizePattern('اِفْتِعَال'));
		expect(classifyLemma('اِصْطَبَرَ', 'صبر')).toMatchObject({ kinds: ['fiil'], verbForm: 8 });
	});
	it('reads اِزْدِهَار of زهر as اِفْتِعَال', () => {
		expect(patternsOf('اِزْدِهَار', 'زهر').map(normalizePattern)).toContain(normalizePattern('اِفْتِعَال'));
	});
});
