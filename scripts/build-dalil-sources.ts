/**
 * DZ-01: writes the source texts of the dalil that the supplications cite, and nothing else.
 * Run: bun scripts/build-dalil-sources.ts
 *
 * - Hadith matn, with the grades the source records, from the pinned hadith-api snapshot
 *   (registry `hadith-api-arabic`, Unlicense): data/third-party/hadith-api/hadith.json.
 * - Qur'an ayat from the Tanzil Uthmani text 1.1 (registry `tanzil-uthmani`, CC BY 3.0): only
 *   the ayat of the cited ranges, unchanged: data/third-party/tanzil/quran.json.
 *
 * The files are checked by src/lib/domain/dalil/validate.ts against the Arabic of every reading.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { supplications } from '../src/lib/content/doa-dzikir.js';

const SNAPSHOT = 'df57907be35291c91ad6a6691180e22ca9920784';
const EDITIONS = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@${SNAPSHOT}/editions`;
const TANZIL =
	'https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&agree=true';

type SourceRow = {
	hadithnumber: number;
	arabicnumber?: string | number | null;
	text: string;
	grades: { name: string; grade: string }[];
};

const wanted = new Map<string, Set<string>>();
const ranges: { surah: number; from: number; to: number }[] = [];
for (const entry of supplications) {
	for (const dalil of entry.dalil) {
		if (dalil.kind === 'hadith') {
			if (!wanted.has(dalil.book)) wanted.set(dalil.book, new Set());
			wanted.get(dalil.book)!.add(dalil.number);
		} else ranges.push({ surah: dalil.surah, from: dalil.from, to: dalil.to });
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
			retrievedOn: new Date().toISOString().slice(0, 10),
			note: 'Only the hadiths cited by src/lib/content/doa-dzikir.ts. `number` is the number printed on sunnah.com (for Muslim, the arabicnumber). Grades are exactly as the source records them.',
			hadiths
		},
		null,
		'\t'
	) + '\n'
);

const tanzil = (await (await fetch(TANZIL)).text()).split('\n');
const ayat = tanzil
	.filter((line) => /^\d+\|\d+\|/.test(line))
	.map((line) => {
		const [surah, ayah, ...rest] = line.split('|');
		return { surah: Number(surah), ayah: Number(ayah), text: rest.join('|').trim() };
	});
const needed = new Set<string>();
for (const { surah, from, to } of ranges)
	for (let ayah = from; ayah <= to; ayah++) needed.add(`${surah}:${ayah}`);
const selected = ayat.filter((a) => needed.has(`${a.surah}:${a.ayah}`));
if (selected.length !== needed.size)
	throw new Error('Some cited ayat are missing in the Tanzil text');
mkdirSync('data/third-party/tanzil', { recursive: true });
writeFileSync(
	'data/third-party/tanzil/quran.json',
	JSON.stringify(
		{
			schema: 1,
			source: 'tanzil-uthmani',
			url: 'https://tanzil.net/',
			license: 'Creative Commons Attribution 3.0',
			retrievedOn: new Date().toISOString().slice(0, 10),
			copyright: tanzil
				.filter((line) => line.startsWith('#'))
				.map((line) => line.replace(/^#\s?/, '').trimEnd())
				.filter((line) => line.length > 0 && !/^=+$/.test(line)),
			note: 'Only the ayat cited by src/lib/content/doa-dzikir.ts, unchanged. Tanzil prints the basmala in front of ayah 1 of each surah except 1 and 9.',
			ayat: selected
		},
		null,
		'\t'
	) + '\n'
);
console.log(`hadith: ${hadiths.length}, ayat: ${selected.length}`);
