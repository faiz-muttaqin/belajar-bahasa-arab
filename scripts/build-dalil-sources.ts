/**
 * DZ-01: writes the source texts of the hadiths that the supplications cite, and nothing else.
 * Run: bun scripts/build-dalil-sources.ts
 *
 * Hadith matn, with the grades the source records, from the pinned hadith-api snapshot
 * (registry `hadith-api-arabic`, Unlicense): data/third-party/hadith-api/hadith.json. The output
 * is deterministic for a given snapshot. No Qur'an text is written (ADR-004 D-3).
 *
 * The file is checked by src/lib/domain/dalil/validate.ts against the Arabic of every reading.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { supplications } from '../src/lib/content/doa-dzikir.js';

const SNAPSHOT = 'df57907be35291c91ad6a6691180e22ca9920784';
const EDITIONS = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@${SNAPSHOT}/editions`;

type SourceRow = {
	hadithnumber: number;
	arabicnumber?: string | number | null;
	text: string;
	grades: { name: string; grade: string }[];
};

const wanted = new Map<string, Set<string>>();
for (const entry of supplications) {
	for (const dalil of entry.dalil) {
		if (dalil.kind === 'hadith') {
			if (!wanted.has(dalil.book)) wanted.set(dalil.book, new Set());
			wanted.get(dalil.book)!.add(dalil.number);
		}
	}
	for (const ref of entry.ustadzRefs ?? []) {
		if (!wanted.has(ref.book)) wanted.set(ref.book, new Set());
		wanted.get(ref.book)!.add(ref.number);
	}
}

const hadiths: unknown[] = [];
for (const [book, numbers] of [...wanted].sort(([a], [b]) => a.localeCompare(b))) {
	const rows = (await (await fetch(`${EDITIONS}/ara-${book}.json`)).json()).hadiths as SourceRow[];
	for (const number of [...numbers].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
		// Muslim: sunnah.com numbers are the `arabicnumber`, not the running `hadithnumber`.
		const row =
			rows.find((r) => String(r.arabicnumber ?? '') === number) ??
			(book === 'muslim' ? undefined : rows.find((r) => String(r.hadithnumber) === number));
		if (!row) throw new Error(`Hadith ${book}:${number} not found in the snapshot`);
		hadiths.push({
			book,
			number,
			hadithnumber: row.hadithnumber,
			text: row.text,
			grades: row.grades.map(({ name, grade }) => ({ name, grade }))
		});
	}
}
mkdirSync('data/third-party/hadith-api', { recursive: true });
writeFileSync(
	'data/third-party/hadith-api/hadith.json',
	JSON.stringify(
		{
			schema: 1,
			source: 'hadith-api-arabic',
			snapshot: SNAPSHOT,
			url: `https://github.com/fawazahmed0/hadith-api/tree/${SNAPSHOT}`,
			license: 'Unlicense',
			note: 'Only the hadiths cited by src/lib/content/doa-dzikir.ts. `number` is the number printed on sunnah.com (for Muslim, the arabicnumber). Grades are exactly as the source records them.',
			hadiths
		},
		null,
		'\t'
	) + '\n'
);

console.log(`hadith: ${hadiths.length}`);
