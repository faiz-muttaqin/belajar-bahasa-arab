/**
 * A root with a curated family. `lane` is the spelling of the root heading in Lane's Lexicon when
 * it differs from the Wiktionary spelling. `appendix: false` marks a root without a Wiktionary
 * `Appendix:Arabic roots/…` page: nothing is fetched or stored for it, and its family rests on
 * Lane's article and the other sources instead.
 */
export type ListedRoot = {
	root: string;
	slug: string;
	lane?: string;
	appendix?: false;
	/**
	 * Titles of Wiktionary entries (main namespace, letters without harakat) that are fetched and
	 * stored beside the appendix pages, for roots whose Lane article is too short to carry the
	 * words that the lessons use. Each is cited as a source of its own (`wiktLemma`).
	 */
	lemmas?: readonly string[];
};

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
export const KA05_WAVE1_ROOTS: readonly ListedRoot[] = [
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

/**
 * KA-05 wave 2: the next roots of the ranking in `data/roots/ka05-candidates.json`, among them
 * the roots that wave 1 skipped because no Appendix page or no Lane article was found (the audit
 * of wave 2 records which source each root rests on). The ranking misreads a few roots (it lists
 * ماء under مءي and موء, باب under بوب and بيب); the roots here are the real ones, chosen by hand.
 */
export const KA05_WAVE2_ROOTS: readonly ListedRoot[] = [
	{ root: 'بوب', slug: 'bwb', appendix: false },
	{ root: 'بيت', slug: 'byt', appendix: false },
	{ root: 'موه', slug: 'mwh', appendix: false, lemmas: ['ماء', 'مياه', 'موه'] },
	{ root: 'فعل', slug: 'fal' },
	{ root: 'سوق', slug: 'swq', appendix: false },
	{ root: 'قلم', slug: 'qlm', appendix: false, lemmas: ['قلم', 'مقلمة', 'تقليم'] },
	{ root: 'وظف', slug: 'wzf', appendix: false, lemmas: ['وظيفة', 'موظف', 'توظيف', 'وظف'] },
	{ root: 'رجل', slug: 'rjl', appendix: false },
	{ root: 'نظف', slug: 'nzf', appendix: false, lemmas: ['نظيف', 'نظافة', 'تنظيف', 'نظف'] },
	{ root: 'سبب', slug: 'sbb' },
	{ root: 'مرض', slug: 'mrd' },
	{ root: 'رود', slug: 'rwd', appendix: false },
	{ root: 'قدم', slug: 'qdm' },
	{ root: 'عدد', slug: 'add' },
	{ root: 'سجل', slug: 'sjl', appendix: false },
	{ root: 'قصر', slug: 'qsr' },
	{ root: 'لعب', slug: 'lab', appendix: false },
	{ root: 'بدء', slug: 'bda', lane: 'بدأ', appendix: false },
	{ root: 'حمر', slug: 'hmr' },
	{ root: 'علن', slug: 'aln' },
	{ root: 'عظم', slug: 'azm' },
	{ root: 'ءخر', slug: 'akhr', lane: 'اخر' },
	{ root: 'مطر', slug: 'mtr' },
	{ root: 'عود', slug: 'awd' },
	{ root: 'نظم', slug: 'nzm' },
	{ root: 'ءرض', slug: 'urd', lane: 'ارض' },
	{ root: 'دور', slug: 'dwr' },
	{ root: 'حسن', slug: 'hsn' },
	{ root: 'ركز', slug: 'rkz' },
	{ root: 'شرك', slug: 'shrk' },
	{ root: 'ذكر', slug: 'dhkr' },
	{ root: 'قرر', slug: 'qrr' }
];

/**
 * KA-05 wave 3: the next roots of the ranking in `data/roots/ka05-candidates.json`, chosen by hand
 * because the ranking misreads some roots (it lists فيد as `أفاد`, ندو as `نادى`, لقي as `لاقى`,
 * and so on). A final weak radical is written as Wiktionary writes it; Lane writes it as ى (`lane`).
 * The audit of wave 3 records which source each root rests on.
 */
export const KA05_WAVE3_ROOTS: readonly ListedRoot[] = [
	{ root: 'غلق', slug: 'glq' },
	{
		root: 'فيد',
		slug: 'fyd',
		appendix: false,
		lemmas: ['مفيد', 'فائدة', 'أفاد', 'إفادة']
	},
	{ root: 'وحد', slug: 'whd' },
	{ root: 'سمو', slug: 'smw' },
	{ root: 'لقي', slug: 'lqy', lane: 'لقى' },
	{ root: 'وقع', slug: 'wqa', appendix: false, lemmas: ['موقع', 'توقيع', 'وقع'] },
	{ root: 'ندو', slug: 'ndw', lane: 'ندى' },
	{ root: 'هتف', slug: 'htf' },
	{ root: 'قبل', slug: 'qbl' },
	{ root: 'بني', slug: 'bny', lane: 'بنى' },
	{ root: 'سعد', slug: 'sad' },
	{ root: 'شرع', slug: 'shra' },
	{ root: 'مكن', slug: 'mkn' },
	{ root: 'جرب', slug: 'jrb' },
	{ root: 'وجد', slug: 'wjd' },
	{ root: 'تجر', slug: 'tjr', appendix: false, lemmas: ['تجارة', 'تاجر', 'متجر', 'تجر'] },
	{ root: 'شهد', slug: 'shd' },
	{ root: 'عطو', slug: 'ata' },
	{ root: 'طفل', slug: 'tfl', appendix: false, lemmas: ['طفل', 'طفولة'] },
	{ root: 'مرر', slug: 'mrr', lane: 'مر' },
	{ root: 'نقص', slug: 'nqs' },
	{ root: 'نزل', slug: 'nzl' },
	{ root: 'ملء', slug: 'mla', lane: 'ملأ' },
	{ root: 'لفف', slug: 'lff', lane: 'لف' },
	{ root: 'فضل', slug: 'fdl' },
	{ root: 'وفق', slug: 'wfq' },
	{ root: 'خير', slug: 'khyr' },
	{ root: 'غير', slug: 'ghyr' },
	{ root: 'ثلج', slug: 'thlj', lemmas: ['ثلاجة'] },
	{ root: 'قضي', slug: 'qdy', lane: 'قضى' }
];

/**
 * DZ-03: roots of the words of the daily supplications and dhikr (docs/plans/doa-dzikir.md §3) that
 * had no root family yet, chosen by hand from the key words of those texts. Five of them have no
 * Wiktionary appendix page and rest on Lane's article and the Wiktionary entries of single words;
 * three more (قوي، وكل، ملك) have an appendix page and a short Lane article, and also get entries of single words.
 * Lane writes the root هلل under the two-letter heading هل, and the roots قوي and كفي with a final ى.
 */
export const DZ03_ROOTS: readonly ListedRoot[] = [
	{ root: 'سبح', slug: 'sbh' },
	{ root: 'عوذ', slug: 'awdh' },
	{ root: 'هلل', slug: 'hll', lane: 'هل', appendix: false, lemmas: ['هلل', 'تهليل'] },
	{ root: 'صلو', slug: 'slw', appendix: false, lemmas: ['صلاة', 'مصلى', 'صلى'] },
	{ root: 'برك', slug: 'brk' },
	{ root: 'توب', slug: 'twb', appendix: false, lemmas: ['توبة', 'تواب', 'تاب'] },
	{ root: 'حول', slug: 'hwl' },
	{ root: 'قوي', slug: 'qwy', lane: 'قوى', lemmas: ['قوة', 'قوي'] },
	{ root: 'كفي', slug: 'kfy', lane: 'كفى', appendix: false, lemmas: ['كفى', 'كاف', 'كفاية'] },
	{ root: 'وقي', slug: 'wqy', lane: 'وقى', appendix: false, lemmas: ['وقاية', 'تقوى', 'وقى'] },
	{ root: 'عفو', slug: 'afw' },
	{ root: 'وكل', slug: 'wkl', lemmas: ['وكيل', 'توكل', 'متوكل'] },
	{ root: 'حسب', slug: 'hsb' },
	{ root: 'ظلم', slug: 'zlm' },
	{ root: 'ملك', slug: 'mlk', lemmas: ['ملك', 'مالك', 'مملكة'] },
	{ root: 'قدر', slug: 'qdr' }
];

/**
 * KA-05 wave 4: roots of lesson verbs and of the thematic vocabulary (KB-03) that still had no
 * family, chosen by hand from `data/roots/ka05-candidates.json` (the ranking misreads some roots).
 * Every one has a Wiktionary appendix page and a Lane article; a final weak radical is written as
 * Wiktionary writes it and Lane spells it as ى (`lane`), and a hamza is written ء here and أ in Lane.
 */
export const KA05_WAVE4_ROOTS: readonly ListedRoot[] = [
	{ root: 'ركب', slug: 'rkb' },
	{ root: 'بيع', slug: 'bya' },
	{ root: 'عبد', slug: 'abd' },
	{ root: 'ثوب', slug: 'thwb' },
	{ root: 'صور', slug: 'swr' },
	{ root: 'جمل', slug: 'jml' },
	{ root: 'كرم', slug: 'krm' },
	{ root: 'رسم', slug: 'rsm' },
	{ root: 'طعم', slug: 'tam' },
	{ root: 'قلب', slug: 'qlb' },
	{ root: 'نصف', slug: 'nsf' },
	{ root: 'نسي', slug: 'nsy', lane: 'نسو and نسى' },
	{ root: 'خرج', slug: 'khrj' },
	{ root: 'درب', slug: 'drb' },
	{ root: 'ءكل', slug: 'akl', lane: 'اكل' },
	{ root: 'ذهب', slug: 'dhhb' },
	{ root: 'سمع', slug: 'smaa' },
	{ root: 'قعد', slug: 'qad' },
	{ root: 'صنع', slug: 'sna' },
	{ root: 'فهم', slug: 'fhm' },
	{ root: 'شرب', slug: 'shrb' },
	{ root: 'ضرب', slug: 'dhrb' },
	{ root: 'دفع', slug: 'dfa' },
	{ root: 'ربح', slug: 'rbh' },
	{ root: 'عقد', slug: 'aqd' },
	{ root: 'حكم', slug: 'hkm' },
	{ root: 'رءس', slug: 'ras', lane: 'رأس' },
	{ root: 'جسم', slug: 'jsm' },
	{ root: 'شعر', slug: 'shar' },
	{ root: 'ءمر', slug: 'amr', lane: 'امر' }
];

/** Every root with curated content: pilot, KA-05 waves 1 to 4, and DZ-03. */
export const ALL_ROOTS: readonly ListedRoot[] = [
	...PILOT_ROOTS,
	...KA05_WAVE1_ROOTS,
	...KA05_WAVE2_ROOTS,
	...KA05_WAVE3_ROOTS,
	...DZ03_ROOTS,
	...KA05_WAVE4_ROOTS
];

/** The roots whose Wiktionary appendix page is fetched and stored. */
export const APPENDIX_ROOTS: readonly ListedRoot[] = ALL_ROOTS.filter(
	(item) => item.appendix !== false
);

/** Wiktionary entry file for the i-th lemma of a root (see `lemmas` in the manifest). */
export const lemmaFile = (slug: string, index: number) => `lemmas/${slug}-${index + 1}.wikitext`;
