import { HADITH_BOOK_LABELS } from './types.js';
import type { Dalil, DalilSources, SourceHadith, Supplication, SupplicationWord } from './types.js';

/** The basmala that the Tanzil file prints in front of ayah 1 of every surah except 1 and 9. */
const BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

/** Words that announce a merit; a reading may state one only through its dalil, never in project text. */
const MERIT_WORDS = ['keutamaan', 'pahala', 'fadilah', 'dijamin', 'surga', 'diampuni dosa'];

const collapse = (text: string) => text.normalize('NFC').replace(/\s+/g, ' ').trim();

export const hadithKey = (book: string, number: string) => `${book}:${number}`;
export const dalilLocator = (dalil: Dalil) =>
	dalil.kind === 'quran'
		? `${dalil.surah}:${dalil.from}${dalil.to === dalil.from ? '' : `-${dalil.to}`}`
		: hadithKey(dalil.book, dalil.number);

/** The Tanzil text of a range with the printed basmala removed from ayah 1. */
export function quranText(sources: DalilSources, surah: number, from: number, to: number) {
	const parts: string[] = [];
	for (let ayah = from; ayah <= to; ayah++) {
		const found = sources.quran.find((a) => a.surah === surah && a.ayah === ayah);
		if (!found) return undefined;
		let text = collapse(found.text);
		if (ayah === 1 && surah !== 1 && surah !== 9 && text.startsWith(BASMALA)) {
			text = collapse(text.slice(BASMALA.length));
		}
		parts.push(text);
	}
	return parts.join(' ');
}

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
	if (!word.surface || !collapse(arabic).includes(collapse(word.surface)))
		issues.push(`${at}: word ${word.surface} is not part of the Arabic text`);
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
		if (!/^[a-z0-9-]+$/.test(entry.id)) issues.push(`${at}: id must be a lowercase slug`);
		if (ids.has(entry.id)) issues.push(`${at}: duplicate id`);
		ids.add(entry.id);
		if (entry.reviewStatus !== 'draft' || entry.awaitsUstadz !== true)
			issues.push(`${at}: must stay draft and await the ustadz`);
		if (!entry.arabic.trim()) issues.push(`${at}: Arabic text is missing`);
		if (entry.translation.trim().length < 8) issues.push(`${at}: translation is missing`);
		if (entry.title.trim().length < 3 || entry.occasion.trim().length < 3)
			issues.push(`${at}: title or occasion is missing`);

		if (!entry.dalil.length) issues.push(`${at}: a dalil is required`);
		let textMatched = false;
		for (const dalil of entry.dalil) {
			const where = `${at} dalil ${dalilLocator(dalil)}`;
			if (dalil.kind === 'quran') {
				if (dalil.sourceId !== 'tanzil-uthmani')
					issues.push(`${where}: Qur’an dalil must use Tanzil`);
				const expected = quranText(sources, dalil.surah, dalil.from, dalil.to);
				if (expected === undefined) issues.push(`${where}: ayah not found in the Tanzil source`);
				else if (collapse(entry.arabic) === expected) textMatched = true;
			} else {
				if (dalil.sourceId !== 'hadith-api-arabic')
					issues.push(`${where}: hadith dalil must use hadith-api`);
				const hadith = findHadith(sources, dalil.book, dalil.number);
				if (!hadith) issues.push(`${where}: hadith not found in the source snapshot`);
				else if (dalil.role === 'teks' && collapse(hadith.text).includes(collapse(entry.arabic)))
					textMatched = true;
			}
		}
		if (entry.dalil.length && !textMatched)
			issues.push(`${at}: the Arabic text does not match the text of any dalil`);

		if (!entry.words.length) issues.push(`${at}: needs a word breakdown`);
		for (const word of entry.words) issues.push(...wordIssues(at, entry.arabic, word, rootLookup));

		const project = `${entry.translation} ${entry.note ?? ''} ${entry.words.map((w) => `${w.gloss} ${w.note ?? ''}`).join(' ')}`;
		for (const term of MERIT_WORDS) {
			if (project.toLowerCase().includes(term))
				issues.push(`${at}: project text states a merit (“${term}”)`);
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
