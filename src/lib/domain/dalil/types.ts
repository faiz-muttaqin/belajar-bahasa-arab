/**
 * DZ-01: data contract for daily supplications (doa) and remembrance (dzikir) with a dalil.
 *
 * Rules the contract enforces (see `validateSupplications`), all fail-closed:
 * - Every reading has at least one dalil: a hadith from the pinned hadith-api snapshot, by book
 *   and number as printed on sunnah.com, or a Qur'an reference.
 * - The Arabic of a reading is taken from the source and is checked against it byte for byte
 *   (white space aside): it must be a run of whole words of the matn of one `teks` hadith, never
 *   cut inside a word. A hadith may also be `konteks`: it names the occasion, not the words.
 * - No Qur'an text and no Qur'an translation is shipped here (ADR-004 D-3). A whole surah is a
 *   reading of display `rujukan`: only its name, the hadith that tells to read it and a link to
 *   the official mushaf. Qur'an words quoted inside a hadith (`kutipan`) carry no project
 *   translation, only the project's per-word glosses, labelled as such.
 * - A hadith grade is never written in content. It is read from the source data when the source
 *   records one, and shown as “derajat belum dicatat” when it does not.
 * - Project text (translation, glosses, notes, title, occasion) states no merit (keutamaan).
 *
 * Pure TypeScript: no UI, no storage. Content lives in `#lib/content/doa-dzikir.ts`.
 */
export type HadithBook = 'bukhari' | 'muslim' | 'abudawud' | 'nasai' | 'ibnmajah' | 'tirmidhi';

export const HADITH_BOOK_LABELS: Record<HadithBook, string> = {
	bukhari: 'Shahih al-Bukhari',
	muslim: 'Shahih Muslim',
	abudawud: 'Sunan Abi Dawud',
	nasai: 'Sunan an-Nasa’i',
	ibnmajah: 'Sunan Ibn Majah',
	tirmidhi: 'Jami‘ at-Tirmidzi'
};

/**
 * A pointer to the Qur'an, never its text. `rujukan`: the whole surah is the reading (shown as a
 * link only). `kutipan`: the Arabic of the reading quotes these ayat, as a hadith records it.
 */
export type QuranDalil = {
	kind: 'quran';
	surah: number;
	from: number;
	to: number;
	role: 'rujukan' | 'kutipan';
};

export type HadithDalil = {
	kind: 'hadith';
	sourceId: 'hadith-api-arabic';
	book: HadithBook;
	/** The number as printed on sunnah.com, for example `6324` or `713.01` for Muslim. */
	number: string;
	/** `teks`: the Arabic is part of this matn. `konteks`: the hadith only names the occasion. */
	role: 'teks' | 'konteks';
};

export type Dalil = QuranDalil | HadithDalil;

export type SupplicationWord = {
	/**
	 * A whole-word run of `arabic`. It is the project's own segmentation, so it is compared after
	 * NFC normalisation (the sources write shadda before the vowel); `arabic` itself is byte-exact.
	 */
	surface: string;
	gloss: string;
	/** Root letters without spaces, for example `غفر`. */
	root?: string;
	/** An existing root family on /akar/<slug>/. */
	rootFamilySlug?: string;
	/** The branch lemma in that family, so the link can be verified. */
	lemma?: string;
	/** The root family is planned (DZ-03) but does not exist yet. */
	rootPending?: boolean;
	note?: string;
};

export type SupplicationGroup = 'harian' | 'sesudah-shalat' | 'pagi-petang';

export const SUPPLICATION_GROUP_LABELS: Record<SupplicationGroup, string> = {
	harian: 'Doa harian',
	'sesudah-shalat': 'Dzikir sesudah shalat',
	'pagi-petang': 'Dzikir pagi dan petang'
};

export type Supplication = {
	/** Stable, for example `doa-bangun-tidur`. */
	id: string;
	group: SupplicationGroup;
	/** Other groups the reading also belongs to (shown as a remark, listed once). */
	alsoIn?: readonly SupplicationGroup[];
	/** When it is read, in the words of the dalil as far as possible. */
	occasion: string;
	title: string;
	/**
	 * `teks`: Arabic, translation and words are shown. `rujukan`: a whole surah, shown as its name,
	 * dalil and a link only, with no Arabic, translation or words.
	 */
	display?: 'teks' | 'rujukan';
	/** Verbatim from the hadith-api matn; absent for `rujukan`. */
	arabic?: string;
	/**
	 * The recorded first and last word of the excerpt, as the matn writes them. Required with
	 * `arabic`. Dropping or adding a word at either end changes the text but not this record, so
	 * the validator refuses it until the record is changed on purpose.
	 */
	excerpt?: { start: string; end: string };
	/** Indonesian meaning written by the project; absent for `rujukan` and for Qur'an `kutipan`. */
	translation?: string;
	dalil: readonly [Dalil, ...Dalil[]];
	words: readonly SupplicationWord[];
	/** A short remark on wording or on how the dalil is read; never a claim of merit. */
	note?: string;
	/** A point that waits for the ustadz; listed on the page under “Untuk ustadz”. */
	ustadz?: string;
	/** Hadiths the `ustadz` point cites (book and number), so the page can link them and show their grade. */
	ustadzRefs?: readonly { book: HadithBook; number: string }[];
	reviewStatus: 'draft';
	awaitsUstadz: true;
};

/** One source hadith as stored in data/third-party/hadith-api/hadith.json. */
export type SourceHadith = {
	book: HadithBook;
	number: string;
	text: string;
	grades: readonly { name: string; grade: string }[];
};

export type DalilSources = {
	hadith: readonly SourceHadith[];
};
