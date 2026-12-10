/**
 * DZ-01: data contract for daily supplications (doa) and remembrance (dzikir) with a dalil.
 *
 * Rules the contract enforces (see `validateSupplications`), all fail-closed:
 * - Every reading has at least one dalil: a Qur'an range from Tanzil, or a hadith from the
 *   pinned hadith-api snapshot, by book and number as printed on sunnah.com.
 * - The Arabic text is taken from the source and is checked against it: a hadith excerpt must
 *   be a verbatim part of the matn of one `teks` dalil; a Qur'an reading must equal the Tanzil
 *   text of its range. A hadith may also be `konteks`: it names the occasion, not the words.
 * - A hadith grade is never written in content. It is read from the source data when the source
 *   records one, and shown as “derajat belum dicatat” when it does not.
 * - Translations and word glosses are written by the project; nothing here is copied.
 * - No claim of merit (keutamaan) is written beyond what the dalil says; this module bans the
 *   usual words for it in project text.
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

export type QuranDalil = {
	kind: 'quran';
	sourceId: 'tanzil-uthmani';
	surah: number;
	from: number;
	to: number;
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
	/** The word exactly as written in `arabic` (a verbatim part of it). */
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
	/** Verbatim from the source (Tanzil or hadith-api). */
	arabic: string;
	/** Indonesian meaning written by the project. */
	translation: string;
	dalil: readonly [Dalil, ...Dalil[]];
	words: readonly SupplicationWord[];
	/** A short remark on wording or on how the dalil is read; never a claim of merit. */
	note?: string;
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

/** One source ayah as stored in data/third-party/tanzil/quran.json. */
export type SourceAyah = { surah: number; ayah: number; text: string };

export type DalilSources = {
	hadith: readonly SourceHadith[];
	quran: readonly SourceAyah[];
};
