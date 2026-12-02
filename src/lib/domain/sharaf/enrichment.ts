/**
 * Overlay for the tashrif modal: meanings, mudhari, mashdar and participles from Wiktionary
 * (Form I and mazid), and model-recalled meanings for the Qutrub/Arramooz word list.
 * The data is a separate static asset (static/data/verbs-enrich-v1.json), built by
 * scripts/build-verb-enrichment.mjs; see docs/data/wiktionary-verbs.md and model-recall.md.
 */
import { BULK_SHARAF_GLOSS_MISSING } from './bulk.js';
import type { SharafEntry, SharafForm } from './lexicon.js';
import type { GlossAudit } from './wiktionary-verbs.js';
import { patternCatalog } from './patterns.js';

export const ENRICHMENT_PATH = 'data/verbs-enrich-v1.json';
/** SHA-256 of the published asset; the build test requires updates when its contents change. */
export const ENRICHMENT_REVISION =
	'c9b746dcc309969e20cc186d34e2af94b27ca46543bac612e14c488470be4eb7';

/** [lemma, bab, translit, mudhari, mashdar (، separated), fail, maful, idMeaning, enMeaning, pageTitle] */
type WiktionaryTuple = [
	string,
	number,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	GlossAudit?
];
/** [lemma, root, bab, kind 0 padanan | 1 deskripsi | 2 unknown, text, confidence 0-3, model 0-1, code] */
type RecallTuple = [string, string, number, number, string, number, number, string, GlossAudit?];

export type VerbEnrichment = {
	schema: 1;
	attribution: string;
	totals: { wiktionary: number; recall: number };
	wk: WiktionaryTuple[];
	rc: RecallTuple[];
};

export function isVerbEnrichment(value: unknown): value is VerbEnrichment {
	if (!value || typeof value !== 'object') return false;
	const data = value as Partial<VerbEnrichment>;
	return (
		data.schema === 1 &&
		typeof data.attribution === 'string' &&
		Array.isArray(data.wk) &&
		Array.isArray(data.rc) &&
		data.wk.length === data.totals?.wiktionary &&
		data.rc.length === data.totals?.recall &&
		data.wk.every(
			(row) =>
				Array.isArray(row) &&
				(row.length === 10 || row.length === 11) &&
				Number.isInteger(row[1]) &&
				[0, 2, 3, 4, 5, 6, 7, 8, 9].every((i) => typeof row[i] === 'string') &&
				(row.length === 10 || isGlossAudit(row[10]))
		) &&
		data.rc.every(
			(row) =>
				Array.isArray(row) &&
				(row.length === 8 || row.length === 9) &&
				[0, 1, 4, 7].every((i) => typeof row[i] === 'string') &&
				[2, 3, 5, 6].every((i) => Number.isInteger(row[i])) &&
				(row.length === 8 || isGlossAudit(row[8]))
		)
	);
}

function isGlossAudit(value: unknown): value is GlossAudit {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	const audit = value as Record<string, unknown>;
	return (
		typeof audit.source === 'string' &&
		['note', 'sourceId', 'lane'].every(
			(key) => audit[key] === undefined || typeof audit[key] === 'string'
		) &&
		(audit.sourceRole === undefined ||
			audit.sourceRole === 'utama' ||
			audit.sourceRole === 'pembanding')
	);
}

const confidence = ['-', 'rendah', 'sedang', 'tinggi'] as const;
const models = ['Claude Sonnet 5.5', 'Claude Fable 5.2', 'Codex'] as const;
const nfc = (s: string) => s.normalize('NFC');
const wiktionaryUrl = (title: string) =>
	`https://en.wiktionary.org/wiki/${encodeURIComponent(title)}`;

function formsFrom([, , , nonPast, masdar, fail, maful]: WiktionaryTuple): SharafForm[] {
	const forms: SharafForm[] = [];
	if (nonPast) forms.push({ label: 'mudhari', value: nonPast });
	if (masdar) forms.push({ label: 'mashdar', value: masdar.split('،')[0]! });
	if (fail) forms.push({ label: 'fail', value: fail });
	if (maful) forms.push({ label: 'maful', value: maful });
	return forms;
}

function auditSources(
	sources: readonly string[],
	comparisonSources: readonly string[] | undefined,
	audit: GlossAudit | undefined
): Pick<SharafEntry, 'sources' | 'comparisonSources'> {
	if (!audit) return { sources, comparisonSources };
	if (audit.sourceRole === 'pembanding') {
		return {
			sources: sources.filter((source) => source !== audit.source),
			comparisonSources: [...new Set([...(comparisonSources ?? []), audit.source])]
		};
	}
	return { sources: [...new Set([...sources, audit.source])], comparisonSources };
}

function auditExplanation(audit: GlossAudit): string {
	return ['Padanan Indonesia disusun dengan rujukan kamus dan menunggu peninjauan.', audit.note]
		.filter(Boolean)
		.join(' ');
}

const mergedCache = new WeakMap<
	readonly SharafEntry[],
	WeakMap<VerbEnrichment, readonly SharafEntry[]>
>();

/**
 * Returns the entries with enrichment applied. Entries that curators wrote by hand (ids not
 * starting with "bulk-") are never changed. Unmatched Wiktionary verbs become new entries,
 * which is how bab 7 to 22 get thousands of real words.
 */
export function mergeEnrichment(
	entries: readonly SharafEntry[],
	data: VerbEnrichment | undefined
): readonly SharafEntry[] {
	if (!data) return entries;
	const cached = mergedCache.get(entries)?.get(data);
	if (cached) return cached;

	const wkByKey = new Map<string, WiktionaryTuple | null>();
	for (const tuple of data.wk) {
		const key = `${nfc(tuple[0])}|${tuple[1]}`;
		// Multiple senses with the same vocalization and bab need separate reference entries.
		wkByKey.set(key, wkByKey.has(key) ? null : tuple);
	}
	const rcByKey = new Map<string, RecallTuple>();
	for (const tuple of data.rc) rcByKey.set(`${nfc(tuple[0])}|${tuple[1]}|${tuple[2]}`, tuple);

	const used = new Set<string>();
	const rows: SharafEntry[] = [];
	const curated = new Set<string>();
	for (const entry of entries) {
		if (
			entry.partOfSpeech === 'verb' &&
			entry.bab &&
			!entry.id.startsWith('bulk-') &&
			entry.meaning !== BULK_SHARAF_GLOSS_MISSING
		) {
			curated.add(`${nfc(entry.lemma)}|${entry.bab.number}`);
		}
	}

	for (const entry of entries) {
		if (
			entry.partOfSpeech !== 'verb' ||
			!entry.bab ||
			(!entry.id.startsWith('bulk-') && entry.meaning !== BULK_SHARAF_GLOSS_MISSING)
		) {
			rows.push(entry);
			continue;
		}
		const key = `${nfc(entry.lemma)}|${entry.bab.number}`;
		const wk = wkByKey.get(key);
		if (wk) {
			used.add(key);
			const meaning = wk[7] || wk[8];
			rows.push({
				...entry,
				meaning: meaning || entry.meaning,
				meaningSource: wk[10]
					? 'draf-kamus'
					: wk[7]
						? 'terjemahan'
						: wk[8]
							? 'wiktionary'
							: undefined,
				forms: formsFrom(wk),
				formBehavior: 'unverified',
				explanation: wk[10]
					? `${entry.explanation} ${auditExplanation(wk[10])}`
					: `${entry.explanation} Mudhari, mashdar, isim fa‘il dan maf‘ul serta arti Inggris dari Wiktionary` +
						(wk[7]
							? '; arti Indonesia adalah terjemahan Claude dari arti Inggris itu, belum ditinjau.'
							: '.'),
				...auditSources([...entry.sources, wiktionaryUrl(wk[9])], entry.comparisonSources, wk[10])
			});
			continue;
		}
		const rc = rcByKey.get(`${nfc(entry.lemma)}|${entry.root ?? ''}|${entry.bab.number}`);
		if (rc && rc[3] !== 2 && rc[4]) {
			rows.push({
				...entry,
				meaning: rc[4],
				...auditSources(entry.sources, entry.comparisonSources, rc[8]),
				meaningSource: rc[8] ? 'draf-kamus' : rc[3] === 1 ? 'deskripsi-model' : 'model',
				explanation: rc[8]
					? `${entry.explanation} ${auditExplanation(rc[8])}`
					: `${entry.explanation} Arti ini berasal dari pengetahuan model ${models[rc[6]] ?? 'Claude'}` +
						` (keyakinan ${confidence[rc[5]] ?? '-'}), bukan dari kamus, dan belum diverifikasi.` +
						(rc[3] === 1 ? ' Ini deskripsi, bukan padanan satu kata.' : '')
			});
			continue;
		}
		rows.push(rc && rc[3] === 2 ? { ...entry, meaningSource: 'belum-diketahui' } : entry);
	}

	// Wiktionary verbs that no existing entry covers, grouped under their own bab.
	const counters = new Map<string, number>();
	for (const tuple of data.wk) {
		const key = `${nfc(tuple[0])}|${tuple[1]}`;
		const pageKey = `${tuple[1]}|${tuple[9]}`;
		const n = (counters.get(pageKey) ?? 0) + 1;
		counters.set(pageKey, n);
		if (used.has(key) || (curated.has(key) && wkByKey.get(key))) continue;
		const pattern = patternCatalog.find((candidate) => candidate.number === tuple[1]);
		if (!pattern) continue;
		const meaning = tuple[7] || tuple[8];
		rows.push({
			id: `wk-${tuple[1]}-${tuple[9]}-${n}`,
			lemma: tuple[0],
			meaning: meaning || BULK_SHARAF_GLOSS_MISSING,
			meaningSource: tuple[10]
				? 'draf-kamus'
				: tuple[7]
					? 'terjemahan'
					: tuple[8]
						? 'wiktionary'
						: undefined,
			partOfSpeech: 'verb',
			bab: {
				number: tuple[1],
				exemplar: pattern.madhi,
				pattern: `${pattern.madhi} – ${pattern.mudhari}`
			},
			forms: formsFrom(tuple),
			babSelection: 'lexical',
			formBehavior: 'unverified',
			explanation: tuple[10]
				? auditExplanation(tuple[10])
				: `Dari Wiktionary (transliterasi ${tuple[2] || 'tidak tercatat'}); bab dari nomor bentuknya. ` +
					'Arti Indonesia adalah terjemahan Claude dari arti Inggris Wiktionary dan belum ditinjau. ' +
					'Akar tidak dicatat oleh sumber ini.',
			...auditSources([wiktionaryUrl(tuple[9])], undefined, tuple[10]),
			reviewStatus: 'draft'
		});
	}

	let byData = mergedCache.get(entries);
	if (!byData) {
		byData = new WeakMap();
		mergedCache.set(entries, byData);
	}
	byData.set(data, rows);
	return rows;
}
