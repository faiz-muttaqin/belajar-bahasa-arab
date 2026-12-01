/** The twelve roots of the KA-03 pilot. */
export const PILOT_ROOTS = [
	{ root: 'غفر', slug: 'ghfr' },
	{ root: 'كتب', slug: 'ktb' },
	{ root: 'علم', slug: 'alm' },
	{ root: 'رحم', slug: 'rhm' },
	{ root: 'قول', slug: 'qwl' },
	{ root: 'سلم', slug: 'slm' },
	{ root: 'فتح', slug: 'fth' },
	{ root: 'نصر', slug: 'nsr' },
	{ root: 'جلس', slug: 'jls' },
	{ root: 'صبر', slug: 'sbr' },
	{ root: 'شكر', slug: 'shkr' },
	{ root: 'حمد', slug: 'hmd' }
] as const;

/** Title of the Wiktionary appendix page for a root: letters separated by spaces. */
export const wiktionaryRootTitle = (root: string) => `Appendix:Arabic roots/${[...root].join(' ')}`;

/**
 * KA-05 wave 1: roots of verbs and words that the lessons use, in the order of
 * `data/roots/ka05-candidates.json` (number of content files that use a form of the root).
 * `lane` is the spelling of the root heading in Lane's Lexicon when it differs from the
 * Wiktionary spelling: Lane writes an initial hamza as ا and a medial or final one as أ, where
 * Wiktionary writes ء.
 */
export const KA05_WAVE1_ROOTS: readonly { root: string; slug: string; lane?: string }[] = [
	{ root: 'طلب', slug: 'tlb' },
	{ root: 'درس', slug: 'drs' },
	{ root: 'قرء', slug: 'qra', lane: 'قرأ' },
	{ root: 'جيء', slug: 'jya', lane: 'جيأ' },
	{ root: 'صغر', slug: 'sghr' },
	{ root: 'دخل', slug: 'dkhl' },
	{ root: 'سهل', slug: 'shl' },
	{ root: 'حضر', slug: 'hdr' },
	{ root: 'حرس', slug: 'hrs' },
	{ root: 'كبر', slug: 'kbr' },
	{ root: 'وصل', slug: 'wsl' },
	{ root: 'فصل', slug: 'fsl' },
	{ root: 'غيب', slug: 'ghyb' },
	{ root: 'ولد', slug: 'wld' },
	{ root: 'وعد', slug: 'wad' },
	{ root: 'سءل', slug: 'sal', lane: 'سأل' },
	{ root: 'عمل', slug: 'aml' },
	{ root: 'ظهر', slug: 'zhr' },
	{ root: 'وضع', slug: 'wda' },
	{ root: 'قرب', slug: 'qrb' },
	{ root: 'جمع', slug: 'jma' },
	{ root: 'خبر', slug: 'khbr' },
	{ root: 'رسل', slug: 'rsl' },
	{ root: 'عرض', slug: 'ard' },
	{ root: 'فرح', slug: 'frh' },
	{ root: 'كسر', slug: 'ksr' },
	{ root: 'دعو', slug: 'daw' },
	{ root: 'وجب', slug: 'wjb' },
	{ root: 'خدم', slug: 'khdm' },
	{ root: 'برد', slug: 'brd' }
];

/** Every root with curated content or a stored Wiktionary page: pilot, then wave 1. */
export const ALL_ROOTS: readonly { root: string; slug: string; lane?: string }[] = [
	...PILOT_ROOTS,
	...KA05_WAVE1_ROOTS
];
