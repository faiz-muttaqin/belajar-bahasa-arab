/**
 * OER-05: audit of four kinds of claims (kaidah, leksikal, contoh, pedagogis) for every OER item.
 * The register in docs/data/oer-claim-audit.md is generated from this module so that the item
 * list can never drift away from the content; the status of each item comes from the review
 * ledger below, which lists what earlier audits and the OER-05 review actually covered.
 *
 * A status is never inferred from the existence of a source alone: `bersumber` means a chapter or
 * entry-level source supports the claim and the item has no recorded limit; `model` means no
 * source can check an original sentence or question and an independent language review (Fable)
 * covered the item without a remaining finding. Nothing here replaces the ustadz review of
 * ADR-004 D-9.
 */
import { amalExamples, amalRules, amalTasks } from './participle-amal.js';
import { formalReadings } from './formal-readings.js';
import { masdarLexemes, masdarRules, masdarTasks } from './masdar-lessons.js';
import { nisbahRules, nisbahSources, nisbahTasks } from './nisbah-lessons.js';
import { participlePairs, participleRules, participleTasks } from './participle-lessons.js';
import { msaVocabulary } from './msa-vocabulary.js';
import { rootFamilyBySlug } from './root-families/index.js';
import { oerReviewLedger } from './oer-review-ledger.js';

export const CLAIM_KINDS = ['kaidah', 'leksikal', 'contoh', 'pedagogis'] as const;
export type ClaimKind = (typeof CLAIM_KINDS)[number];

export const CLAIM_KIND_LABELS: Record<ClaimKind, string> = {
	kaidah: 'Kaidah',
	leksikal: 'Leksikal',
	contoh: 'Contoh',
	pedagogis: 'Pedagogis'
};

export const AUDIT_STATUSES = ['bersumber', 'sebagian', 'model', 'model-catatan', 'belum'] as const;
export type AuditStatus = (typeof AUDIT_STATUSES)[number];

export const AUDIT_STATUS_MEANING: Record<AuditStatus, string> = {
	bersumber: 'Sumber tingkat bab atau entri mendukung klaim ini dan tidak ada batas yang tercatat.',
	sebagian:
		'Ada sumber, tetapi satu sumber saja, atau sebagian klaim adalah penerapan penulis, atau teks sumber rusak atau hanya sebagian dibaca. Batasnya tercatat.',
	model:
		'Tidak ada sumber yang dapat memeriksa kalimat atau soal orisinal; pemeriksa bahasa independen (Fable) memeriksanya dan tidak ada temuan yang tersisa.',
	'model-catatan':
		'Seperti `model`, tetapi pemeriksa menandai butir ini tidak pasti atau berkeyakinan rendah dan butir dibiarkan; catatan tercatat.',
	belum: 'Belum ada pemeriksaan tingkat butir.'
};

export const MATERIALS = ['nisbah', 'masdar', 'participle', 'amal', 'bacaan-dokumen'] as const;
export type MaterialId = (typeof MATERIALS)[number];

export const MATERIAL_LABELS: Record<MaterialId, { title: string; route: string }> = {
	nisbah: { title: 'Nisbah (L-02)', route: '/kaidah/nisbah/' },
	masdar: { title: 'Maṣdar (OER-02a)', route: '/kaidah/masdar/' },
	participle: { title: 'Isim fā‘il dan maf‘ūl (OER-02b)', route: '/kaidah/participle/' },
	amal: { title: '‘Amal isim fā‘il dan maf‘ūl', route: '/kaidah/participle/amal/' },
	'bacaan-dokumen': { title: 'Bacaan dokumen formal (OER-03)', route: '/belajar/bacaan-dokumen/' }
};

export type AuditRow = {
	material: MaterialId;
	id: string;
	claim: ClaimKind;
	status: AuditStatus;
	evidence: string;
	note?: string;
};

const ledgerNote = (key: string) => oerReviewLedger.notes[key];
const audited = (key: string, base: AuditStatus): AuditStatus => {
	if (base !== 'model') return base;
	return oerReviewLedger.flagged.includes(key) ? 'model-catatan' : 'model';
};
const changedIn = (key: string) =>
	oerReviewLedger.changed
		.filter((entry) => entry.keys.includes(key))
		.map((entry) => `disunting ${entry.round}`)
		.join(', ');
const withChange = (key: string, evidence: string) => {
	const change = changedIn(key);
	return change ? `${evidence}; ${change}` : evidence;
};

const AUDIT_NOV20 = 'audit 20 Nov 2026';
const AUDIT_NOV25_B = 'audit 25 Nov 2026 (Form III–IX)';
const AUDIT_NOV25_C = 'audit 25 Nov 2026 (lanjutan)';
const OER05 = 'tinjauan Fable OER-05';

const number = (id: string) => Number(id.replace(/\D/g, ''));
const participleTaskAudit = (id: string) => {
	const n = number(id);
	return n <= 24 ? AUDIT_NOV20 : n <= 60 ? AUDIT_NOV25_B : AUDIT_NOV25_C;
};
const masdarTaskAudit = (id: string) => {
	const n = number(id);
	return n <= 20 ? OER05 : n <= 44 ? AUDIT_NOV25_B : AUDIT_NOV25_C;
};
const pairAudit = (index: number) =>
	index < 6 ? AUDIT_NOV20 : index < 15 ? AUDIT_NOV25_B : AUDIT_NOV25_C;

const AMAL_LIMITED = new Set(['g02.amal-isim-fail', 'g02.amal-isim-maful', 'g02.amal-batas']);

const vocabById = new Map(msaVocabulary.map((item) => [item.id, item]));

export function buildOerClaimAudit(): AuditRow[] {
	const rows: AuditRow[] = [];
	const add = (row: AuditRow) => rows.push(row);

	// Nisbah
	for (const rule of nisbahRules) {
		const key = `nisbah:${rule.id}`;
		add({
			material: 'nisbah',
			id: rule.id,
			claim: 'kaidah',
			status: audited(key, 'sebagian'),
			evidence: withChange(
				key,
				'LibreTexts Intro to Arabic II 1.6 (CC BY 4.0); Madinah hanya urutan topik'
			),
			note: ledgerNote(key)
		});
	}
	for (const id of ['arabic', 'official', 'digital', 'medical'] as const) {
		add({
			material: 'nisbah',
			id: `lema-${id}`,
			claim: 'leksikal',
			status: 'sebagian',
			evidence: `Wiktionary ${nisbahSources[id].label}; satu sumber`
		});
	}
	for (const task of nisbahTasks) {
		const key = `nisbah:${task.id}`;
		add({
			material: 'nisbah',
			id: task.id,
			claim: 'contoh',
			status: audited(key, 'model'),
			evidence: withChange(key, OER05),
			note: ledgerNote(key)
		});
		add({
			material: 'nisbah',
			id: task.id,
			claim: 'pedagogis',
			status: audited(key, 'model'),
			evidence: withChange(key, OER05)
		});
	}

	// Masdar
	for (const rule of masdarRules) {
		const key = `masdar:${rule.id}`;
		add({
			material: 'masdar',
			id: rule.id,
			claim: 'kaidah',
			status: audited(key, rule.id === 'masdar-form-ii-iv' ? 'sebagian' : 'sebagian'),
			evidence: withChange(
				key,
				'LibreTexts Elementary Arabic 5.2 (konsep) dan baris tabel verba Wiktionary'
			),
			note: ledgerNote(key)
		});
	}
	masdarLexemes.forEach((lexeme, index) => {
		add({
			material: 'masdar',
			id: lexeme.id,
			claim: 'leksikal',
			status: 'sebagian',
			evidence: `Wiktionary ${lexeme.dataId}; ${index < 5 ? OER05 : index < 12 ? AUDIT_NOV25_B : AUDIT_NOV25_C}`
		});
	});
	for (const task of masdarTasks) {
		const key = `masdar:${task.id}`;
		const evidence = withChange(key, masdarTaskAudit(task.id));
		add({
			material: 'masdar',
			id: task.id,
			claim: 'contoh',
			status: audited(key, 'model'),
			evidence,
			note: ledgerNote(key)
		});
		add({
			material: 'masdar',
			id: task.id,
			claim: 'pedagogis',
			status: audited(key, 'model'),
			evidence
		});
	}

	// Participle
	for (const rule of participleRules) {
		add({
			material: 'participle',
			id: rule.id,
			claim: 'kaidah',
			status: 'sebagian',
			evidence:
				'LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026'
		});
	}
	participlePairs.forEach((pair, index) => {
		add({
			material: 'participle',
			id: pair.id,
			claim: 'leksikal',
			status: 'sebagian',
			evidence: `Wiktionary ${pair.dataId}; ${pairAudit(index)}`
		});
	});
	for (const task of participleTasks) {
		const key = `participle:${task.id}`;
		const evidence = withChange(key, participleTaskAudit(task.id));
		add({
			material: 'participle',
			id: task.id,
			claim: 'contoh',
			status: audited(key, 'model'),
			evidence,
			note: ledgerNote(key)
		});
		add({
			material: 'participle',
			id: task.id,
			claim: 'pedagogis',
			status: audited(key, 'model'),
			evidence
		});
	}

	// Amal
	for (const rule of amalRules) {
		add({
			material: 'amal',
			id: rule.id,
			claim: 'kaidah',
			status: AMAL_LIMITED.has(rule.id) ? 'sebagian' : 'bersumber',
			evidence:
				'Wikipedia Arab (CC BY-SA 4.0): اسم الفاعل dan نائب الفاعل; audit 25 Nov 2026 lanjutan',
			note: AMAL_LIMITED.has(rule.id)
				? 'Artikel rusak atau hanya sebagian dibaca; sebagian aturan tidak dinyatakan sumber (lihat peringatan di halaman).'
				: undefined
		});
	}
	for (const example of amalExamples) {
		const key = `amal:${example.id}`;
		add({
			material: 'amal',
			id: example.id,
			claim: 'contoh',
			status: example.id === 'amal-ex-05' ? 'model-catatan' : 'model',
			evidence: AUDIT_NOV25_C,
			note:
				example.id === 'amal-ex-05'
					? 'Kedudukan الْغُرْفَةَ sebagai maf‘ūl bih adalah penyederhanaan lazim; dibiarkan oleh pemeriksa.'
					: ledgerNote(key)
		});
	}
	for (const task of amalTasks) {
		add({
			material: 'amal',
			id: task.id,
			claim: 'pedagogis',
			status: 'model',
			evidence: AUDIT_NOV25_C
		});
	}

	// Formal readings
	for (const reading of formalReadings) {
		const where = (suffix: string) => `${reading.id}:${suffix}`;
		reading.lines.forEach((_, index) => {
			const key = where(`baris-${index + 1}`);
			add({
				material: 'bacaan-dokumen',
				id: key,
				claim: 'contoh',
				status: audited(key, 'model'),
				evidence: withChange(key, OER05),
				note: ledgerNote(key)
			});
		});
		for (const note of reading.irab) {
			const key = where(`irab-${note.id}`);
			add({
				material: 'bacaan-dokumen',
				id: key,
				claim: 'kaidah',
				status: audited(key, note.caveat ? 'sebagian' : 'bersumber'),
				evidence: withChange(
					key,
					note.sources.map((source) => source.label.replace(' (Wikisource Arab)', '')).join('; ')
				),
				note: note.caveat
			});
		}
		for (const gloss of reading.glosses) {
			const key = where(`gloss-${gloss.form}`);
			let status: AuditStatus = 'sebagian';
			let evidence = 'entri kamus tunggal (Wiktionary)';
			if (gloss.link.kind === 'kosakata') {
				const item = vocabById.get(gloss.link.id);
				status = item?.research?.status === 'research_verified' ? 'bersumber' : 'sebagian';
				evidence = `kosakata MSA ${gloss.link.id} (${item?.research?.status ?? 'tanpa audit riset'})`;
			} else if (gloss.link.kind === 'akar') {
				const family = rootFamilyBySlug(gloss.link.slug);
				const branch = family?.branches.find(
					(b) => b.lemma.replace(/[ً-ْ]/g, '') === gloss.lemma.replace(/[ً-ْ]/g, '')
				);
				status = branch?.confidence === 'high' ? 'bersumber' : 'sebagian';
				evidence = `keluarga akar ${gloss.link.slug} (keyakinan ${branch?.confidence ?? 'tidak tercatat'})`;
			}
			add({
				material: 'bacaan-dokumen',
				id: key,
				claim: 'leksikal',
				status: audited(key, status),
				evidence: withChange(key, evidence),
				note: gloss.note
			});
		}
		for (const question of reading.questions) {
			const key = where(`soal-${question.id}`);
			add({
				material: 'bacaan-dokumen',
				id: key,
				claim: 'pedagogis',
				status: audited(key, 'model'),
				evidence: withChange(key, OER05),
				note: ledgerNote(key)
			});
		}
	}
	return rows;
}

/** Counts per material, claim kind and status, for the summary table and the drift test. */
export function summariseAudit(rows: readonly AuditRow[]) {
	const summary = new Map<string, number>();
	for (const row of rows) {
		const key = `${row.material}|${row.claim}|${row.status}`;
		summary.set(key, (summary.get(key) ?? 0) + 1);
	}
	return summary;
}

/** Small stable fingerprint of the register (FNV-1a), so a stale document is caught by a test. */
export function auditFingerprint(rows: readonly AuditRow[]): string {
	let hash = 0x811c9dc5;
	const text = rows
		.map((row) =>
			[row.material, row.id, row.claim, row.status, row.evidence, row.note ?? ''].join('␟')
		)
		.join('␞');
	for (let i = 0; i < text.length; i++) {
		hash ^= text.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193) >>> 0;
	}
	return hash.toString(16).padStart(8, '0');
}

const cell = (text: string | undefined) => (text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

/** The generated part of docs/data/oer-claim-audit.md. */
export function renderAuditRegister(rows: readonly AuditRow[]): string {
	const out: string[] = [];
	const summary = summariseAudit(rows);
	out.push(`<!-- oer-claim-audit rows=${rows.length} fingerprint=${auditFingerprint(rows)} -->`);
	out.push('');
	out.push('### Ringkasan');
	out.push('');
	out.push('| Materi | Klaim | ' + AUDIT_STATUSES.join(' | ') + ' |');
	out.push('| --- | --- | ' + AUDIT_STATUSES.map(() => '---:').join(' | ') + ' |');
	for (const material of MATERIALS) {
		for (const claim of CLAIM_KINDS) {
			const counts = AUDIT_STATUSES.map(
				(status) => summary.get(`${material}|${claim}|${status}`) ?? 0
			);
			if (counts.every((n) => n === 0)) continue;
			out.push(
				`| ${MATERIAL_LABELS[material].title} | ${CLAIM_KIND_LABELS[claim]} | ${counts.join(' | ')} |`
			);
		}
	}
	for (const material of MATERIALS) {
		const own = rows.filter((row) => row.material === material);
		out.push('');
		out.push(`### ${MATERIAL_LABELS[material].title}`);
		out.push('');
		out.push(`Halaman: \`${MATERIAL_LABELS[material].route}\` · ${own.length} butir klaim.`);
		out.push('');
		for (const row of own) {
			const note = row.note ? ` — ${cell(row.note)}` : '';
			out.push(
				`- \`${cell(row.id)}\` · ${CLAIM_KIND_LABELS[row.claim]} · **${row.status}** · ${cell(row.evidence)}${note}`
			);
		}
	}
	return out.join('\n');
}
