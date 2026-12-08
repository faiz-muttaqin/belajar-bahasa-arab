import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	AUDIT_STATUSES,
	auditFingerprint,
	buildOerClaimAudit,
	CLAIM_KINDS,
	MATERIALS
} from './oer-claim-audit.js';
import { formalReadings } from './formal-readings.js';
import { masdarTasks } from './masdar-lessons.js';
import { nisbahTasks } from './nisbah-lessons.js';
import { participleTasks } from './participle-lessons.js';
import { oerReviewLedger } from './oer-review-ledger.js';

const rows = buildOerClaimAudit();
const doc = readFileSync('docs/data/oer-claim-audit.md', 'utf8');

describe('OER-05 claim audit register', () => {
	it('covers every material with a row for each claim kind it makes', () => {
		for (const material of MATERIALS) {
			const own = rows.filter((row) => row.material === material);
			expect(own.length, material).toBeGreaterThan(0);
			for (const claim of ['kaidah', 'contoh', 'pedagogis'] as const) {
				expect(
					own.some((row) => row.claim === claim),
					`${material}/${claim}`
				).toBe(true);
			}
		}
		expect(CLAIM_KINDS).toHaveLength(4);
		expect(rows.some((row) => row.claim === 'leksikal')).toBe(true);
	});

	it('has one contoh row and one pedagogis row for every exercise', () => {
		const count = (material: string, claim: string, prefix: string) =>
			rows.filter(
				(row) => row.material === material && row.claim === claim && row.id.startsWith(prefix)
			).length;
		expect(count('nisbah', 'contoh', 'nis-')).toBe(nisbahTasks.length);
		expect(count('masdar', 'pedagogis', 'm')).toBe(masdarTasks.length);
		expect(count('participle', 'contoh', 'part-')).toBe(participleTasks.length);
		const lines = formalReadings.reduce((sum, reading) => sum + reading.lines.length, 0);
		expect(rows.filter((row) => row.id.includes(':baris-')).length).toBe(lines);
		const questions = formalReadings.reduce((sum, reading) => sum + reading.questions.length, 0);
		expect(rows.filter((row) => row.id.includes(':soal-')).length).toBe(questions);
	});

	it('uses only known statuses and gives every row evidence', () => {
		for (const row of rows) {
			expect(AUDIT_STATUSES).toContain(row.status);
			expect(row.evidence.trim().length, `${row.material}/${row.id}`).toBeGreaterThan(5);
		}
	});

	it('marks no sentence or question as reviewed without a source of review', () => {
		for (const row of rows.filter((r) => r.claim === 'contoh' || r.claim === 'pedagogis')) {
			expect(['model', 'model-catatan', 'belum']).toContain(row.status);
			expect(row.evidence).toMatch(/audit|Fable|tinjauan/);
		}
	});

	it('refers in the ledger only to items that exist', () => {
		const known = new Set(
			rows.map((row) => `${row.material}:${row.id}`.replace(/^bacaan-dokumen:/, ''))
		);
		const keys = new Set(rows.map((row) => row.id));
		for (const entry of oerReviewLedger.changed) {
			for (const key of entry.keys) {
				const plain = key.replace(/^(nisbah|masdar|participle|amal):/, '');
				expect(known.has(key) || keys.has(plain) || keys.has(key), key).toBe(true);
			}
		}
	});

	it('keeps docs/data/oer-claim-audit.md in step with the content', () => {
		const match = doc.match(/<!-- oer-claim-audit rows=(\d+) fingerprint=([0-9a-f]+) -->/);
		expect(match, 'register header missing; run bun scripts/gen-oer-claim-audit.ts').not.toBeNull();
		expect(Number(match![1])).toBe(rows.length);
		expect(match![2]).toBe(auditFingerprint(rows));
	});
});
