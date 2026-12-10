import { HADITH_BOOK_LABELS } from './types.js';
import type {
	Dalil,
	DalilSources,
	QuranDalil,
	SourceHadith,
	Supplication,
	SupplicationWord
} from './types.js';

/**
 * Words that announce a merit. A reading may state a merit only through its dalil, never in
 * project text. This list is a backstop for obvious wording; it cannot catch every paraphrase,
 * so the ustadz review stays the real check.
 */
export const MERIT_WORDS = [
	'keutamaan',
	'fadilah',
	'fadhilah',
	'pahala',
	'berpahala',
	'ganjaran',
	'balasan',
	'dijamin',
	'terjamin',
	'surga',
	'dihapus',
	'dihapuskan',
	'diampuni',
	'dilindungi',
	'dijaga',
	'dicukupkan',
	'khasiat'
];

/** White space only: the Arabic is compared byte for byte, never normalised. */
const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();
/** Canonical form, used only for the project's own word breakdown. */
const canonical = (text: string) => collapse(text.normalize('NFC'));

const ARABIC_LETTER = /[ء-يٱ-ۓ]/u;
const ARABIC_MARK = /[ً-ٰٟـ]/u;
const isWordChar = (char: string | undefined) =>
	char !== undefined && (ARABIC_LETTER.test(char) || ARABIC_MARK.test(char));

/** True when `part` occurs in `whole` starting and ending on a word boundary. */
export function includesWholeWords(whole: string, part: string): boolean {
	if (!part) return false;
	let from = 0;
	for (;;) {
		const at = whole.indexOf(part, from);
		if (at < 0) return false;
		const before = whole[at - 1];
		const after = whole[at + part.length];
		if (!isWordChar(before) && !isWordChar(after)) return true;
		from = at + 1;
	}
}

export const hadithKey = (book: string, number: string) => `${book}:${number}`;
export const dalilLocator = (dalil: Dalil) =>
	dalil.kind === 'quran'
		? `${dalil.surah}:${dalil.from}${dalil.to === dalil.from ? '' : `-${dalil.to}`}`
		: hadithKey(dalil.book, dalil.number);

export const findHadith = (sources: DalilSources, book: string, number: string) =>
	sources.hadith.find((h) => h.book === book && h.number === number);

/** Grades exactly as the source records them; empty when it records none. */
export const sourceGrades = (hadith: SourceHadith | undefined) => hadith?.grades ?? [];

export type RootLookup = (slug: string) => { root: string; lemmas: readonly string[] } | undefined;

const skeleton = (text: string) =>
	text
		.replace(/[ً-ْٰـ]/g, '')
		.replace(/[أإآٱء]/g, 'ا')
		.replace(/ى/g, 'ي');

function wordIssues(
	at: string,
	arabic: string,
	word: SupplicationWord,
	rootLookup: RootLookup
): string[] {
	const issues: string[] = [];
	if (!word.surface || !includesWholeWords(canonical(arabic), canonical(word.surface)))
		issues.push(`${at}: word ${word.surface} is not a whole word run of the Arabic text`);
	if (word.gloss.trim().length < 2) issues.push(`${at}: word ${word.surface} has no gloss`);
	if (word.rootFamilySlug && word.rootPending)
		issues.push(`${at}: word ${word.surface} cannot be both linked and pending`);
	if ((word.rootFamilySlug || word.rootPending) && !word.root)
		issues.push(`${at}: word ${word.surface} names a root family without the root letters`);
	if (word.rootFamilySlug) {
		const family = rootLookup(word.rootFamilySlug);
		if (!family)
			issues.push(`${at}: word ${word.surface} links to unknown root ${word.rootFamilySlug}`);
		else {
			if (skeleton(family.root) !== skeleton(word.root ?? ''))
				issues.push(`${at}: word ${word.surface} root ${word.root} is not family ${family.root}`);
			if (
				word.lemma &&
				!family.lemmas.some((lemma) => skeleton(lemma) === skeleton(word.lemma ?? ''))
			)
				issues.push(
					`${at}: word ${word.surface} lemma ${word.lemma} is not in family ${word.rootFamilySlug}`
				);
		}
	}
	return issues;
}

const quranDalils = (entry: Supplication) =>
	entry.dalil.filter((d): d is QuranDalil => d.kind === 'quran');

/** Issues in a reading set. An empty list means every rule holds; any issue keeps a reading unpublished. */
export function validateSupplications(
	entries: readonly Supplication[],
	sources: DalilSources,
	rootLookup: RootLookup
): Map<string, string[]> {
	const result = new Map<string, string[]>();
	const ids = new Set<string>();
	for (const entry of entries) {
		const at = `reading ${entry.id}`;
		const issues: string[] = [];
		const reference = entry.display === 'rujukan';
		if (!/^[a-z0-9-]+$/.test(entry.id)) issues.push(`${at}: id must be a lowercase slug`);
		if (ids.has(entry.id)) issues.push(`${at}: duplicate id`);
		ids.add(entry.id);
		if (entry.reviewStatus !== 'draft' || entry.awaitsUstadz !== true)
			issues.push(`${at}: must stay draft and await the ustadz`);
		if (entry.title.trim().length < 3 || entry.occasion.trim().length < 3)
			issues.push(`${at}: title or occasion is missing`);

		if (!entry.dalil.length) issues.push(`${at}: a dalil is required`);
		const quran = quranDalils(entry);
		for (const dalil of quran) {
			if (!(dalil.surah >= 1 && dalil.surah <= 114 && dalil.from >= 1 && dalil.to >= dalil.from))
				issues.push(`${at}: Qur’an reference ${dalilLocator(dalil)} is not a valid range`);
		}
		for (const dalil of entry.dalil) {
			if (dalil.kind === 'hadith') {
				if (dalil.sourceId !== 'hadith-api-arabic')
					issues.push(`${at}: hadith dalil must use hadith-api`);
				if (!findHadith(sources, dalil.book, dalil.number))
					issues.push(
						`${at} dalil ${dalilLocator(dalil)}: hadith not found in the source snapshot`
					);
			}
		}

		for (const ref of entry.ustadzRefs ?? []) {
			if (!entry.ustadz) issues.push(`${at}: ustadzRefs needs an ustadz point`);
			if (!findHadith(sources, ref.book, ref.number))
				issues.push(
					`${at} ustadz ref ${hadithKey(ref.book, ref.number)}: hadith not found in the source snapshot`
				);
		}

		if (reference) {
			// A whole surah: name, dalil and link only. No Qur'an text, translation or words (D-3).
			if (entry.arabic || entry.excerpt || entry.translation || entry.words.length)
				issues.push(`${at}: a surah reference may not carry Arabic, translation or words (D-3)`);
			if (quran.filter((d) => d.role === 'rujukan').length !== 1)
				issues.push(`${at}: a surah reference needs exactly one Qur’an reference`);
			if (!entry.dalil.some((d) => d.kind === 'hadith'))
				issues.push(`${at}: a surah reference needs the hadith that tells to read it`);
		} else {
			if (!entry.arabic?.trim()) issues.push(`${at}: Arabic text is missing`);
			if (quran.some((d) => d.role === 'rujukan'))
				issues.push(`${at}: a whole-surah reference needs display rujukan`);
			const quoted = quran.some((d) => d.role === 'kutipan');
			if (quoted && entry.translation)
				issues.push(`${at}: Qur’an words need no project translation (D-3)`);
			if (!quoted && (entry.translation?.trim().length ?? 0) < 8)
				issues.push(`${at}: translation is missing`);
			if (quoted && !entry.note) issues.push(`${at}: a Qur’an quotation needs an explaining note`);

			const arabic = collapse(entry.arabic ?? '');
			const words = arabic.split(' ');
			if (!entry.excerpt)
				issues.push(`${at}: the first and last word of the excerpt must be recorded`);
			else if (entry.excerpt.start !== words[0] || entry.excerpt.end !== words[words.length - 1])
				issues.push(
					`${at}: the text no longer starts with ${entry.excerpt.start} and ends with ${entry.excerpt.end}`
				);
			const matched = entry.dalil.some((dalil) => {
				if (dalil.kind !== 'hadith' || dalil.role !== 'teks') return false;
				const hadith = findHadith(sources, dalil.book, dalil.number);
				return hadith ? includesWholeWords(collapse(hadith.text), arabic) : false;
			});
			if (!matched)
				issues.push(`${at}: the Arabic text is not a run of whole words of any teks hadith`);
			if (!entry.words.length) issues.push(`${at}: needs a word breakdown`);
			for (const word of entry.words) issues.push(...wordIssues(at, arabic, word, rootLookup));
		}

		const labels = `${entry.title} ${entry.occasion}`;
		const project =
			`${labels} ${entry.translation ?? ''} ${entry.note ?? ''} ${entry.ustadz ?? ''} ${entry.words
				.map((w) => `${w.gloss} ${w.note ?? ''}`)
				.join(' ')}`.toLowerCase();
		for (const term of MERIT_WORDS) {
			if (project.includes(term)) issues.push(`${at}: project text states a merit (“${term}”)`);
		}
		result.set(entry.id, issues);
	}
	return result;
}

/** Only readings with no issue are shown (fail-closed). */
export const publishable = (
	entries: readonly Supplication[],
	issues: ReadonlyMap<string, readonly string[]>
) => entries.filter((entry) => (issues.get(entry.id) ?? ['unchecked']).length === 0);

/** Words whose root family is planned but missing, for the DZ-03 hand-over. */
export const pendingRoots = (entries: readonly Supplication[]) => {
	const pending = new Map<string, string[]>();
	for (const entry of entries)
		for (const word of entry.words)
			if (word.rootPending && word.root) {
				const list = pending.get(word.root) ?? [];
				list.push(`${entry.id}: ${word.surface}`);
				pending.set(word.root, list);
			}
	return pending;
};

/** The number as sunnah.com prints it: the source's `713.01` is `713a` there. */
export const sunnahNumber = (number: string) =>
	number.replace(/\.(\d{2})$/, (_, n: string) => String.fromCharCode(96 + Number(n)));

export const hadithLabel = (book: keyof typeof HADITH_BOOK_LABELS, number: string) =>
	`${HADITH_BOOK_LABELS[book]} ${sunnahNumber(number)}`;
export const hadithHref = (book: string, number: string) =>
	`https://sunnah.com/${book}:${sunnahNumber(number)}`;

/** Official mushaf of the Ministry of Religious Affairs; a link only, no text is copied (D-3). */
export const quranReferenceHref = (surah: number) =>
	`https://quran.kemenag.go.id/quran/per-ayat/surah/${surah}`;
export const quranReferenceLabel = (dalil: QuranDalil) =>
	`QS ${dalil.surah}${dalil.role === 'rujukan' ? '' : `:${dalil.from}${dalil.to > dalil.from ? `–${dalil.to}` : ''}`}`;
