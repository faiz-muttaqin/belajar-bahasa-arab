/** The twelve roots of the KA-03 pilot, used by the builder, the content and the tests. */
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
