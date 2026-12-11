import { describe, expect, it } from 'vitest';
import { COLLECTION_LABELS, MSA_TOPICS } from '#lib/domain/vocabulary/types.js';
import { g02Rules } from './g02-rules.js';
import { competencies } from './competencies.js';
import {
	formatHours,
	isLevelId,
	levelById,
	levelIds,
	levelLabel,
	levelRange,
	levels,
	sumHours
} from './jenjang.js';
import { kaidahByLevel, kaidahRefs } from './jenjang-kaidah.js';
import {
	allowedInversions,
	branchLevels,
	competencyLevels,
	kaidahLevels,
	mappingNotes,
	msaTopicLevels,
	stepLevels,
	vocabularyCollectionLevels
} from './jenjang-map.js';
import { roadmap } from './roadmap.js';

const allSteps = roadmap.stages.flatMap((stage) => stage.steps);

describe('KB-01 definisi jenjang', () => {
	it('memuat L0 sampai L9 berurutan, tanpa ID ganda', () => {
		expect(levels.map((item) => item.id)).toEqual([...levelIds]);
		levels.forEach((item, index) => {
			expect(item.number).toBe(index);
			expect(item.id).toBe(`L${index}`);
			expect(item.title.trim().length).toBeGreaterThan(0);
			expect(item.summary.trim().length).toBeGreaterThan(20);
			expect(item.topics.length).toBeGreaterThan(0);
			expect(item.reviewStatus).toBe('draft');
			expect(item.sources.length).toBeGreaterThan(0);
			for (const source of item.sources) expect(source.href).toMatch(/^https:\/\//);
		});
		expect(levelById.size).toBe(10);
		expect(isLevelId('L9')).toBe(true);
		expect(isLevelId('L10')).toBe(false);
	});

	it('memberi titik cek usulan dan jam untuk L0 sampai L8, dan tidak untuk L9', () => {
		for (const item of levels.slice(0, 9)) {
			expect(item.checkpoint, item.id).toBeTruthy();
			expect(item.hours, item.id).toBeDefined();
			expect(item.hours!.min).toBeLessThan(item.hours!.max);
		}
		const last = levelById.get('L9')!;
		expect(last.checkpoint).toBeUndefined();
		expect(last.hours).toBeUndefined();
	});

	it('menjumlah jam mendekati baris total di riset (asumsi; riset membulatkan 445 ke 450)', () => {
		expect(sumHours(['L1', 'L2', 'L3', 'L4', 'L5'])).toEqual({ min: 220, max: 350 });
		expect(sumHours(['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'])).toEqual({
			min: 445,
			max: 720
		});
		expect(formatHours({ min: 30, max: 50 })).toBe('30 sampai 50 jam');
	});

	it('memberi label dan rentang jenjang', () => {
		expect(levelLabel('L3')).toBe('Jenjang L3 · Angka, waktu dan rutinitas');
		expect(levelRange(['L4', 'L2', 'L6'])).toEqual({ from: 'L2', to: 'L6' });
		expect(levelRange([])).toBeUndefined();
	});

	it('menandai jenjang yang belum punya langkah dengan tugas rencana yang mengisinya', () => {
		const used = new Set(Object.values(stepLevels));
		for (const item of levels) {
			// L9 tidak diusulkan untuk jalur utama, jadi tanpa langkah dan tanpa rencana.
			if (!used.has(item.id) && item.id !== 'L9')
				expect(item.plannedBy, `${item.id} kosong tanpa rencana`).toBeTruthy();
		}
		expect(levelById.get('L9')!.plannedBy).toBeUndefined();
		// KB-02 mengisi L3 dengan langkah angka, jam, hari dan bulan.
		expect(used.has('L3')).toBe(true);
	});

	it('menaruh balāghah di cabang Pendalaman L8 sementara jalur utama belum punya langkah L8', () => {
		expect(new Set(Object.values(stepLevels)).has('L8')).toBe(false);
		expect(branchLevels['branch-balaghah']).toBe('L8');
		expect(mappingNotes['branch-balaghah']).toContain('cabang Pendalaman');
		expect(levelById.get('L8')!.plannedBy).toBe('KB-08');
	});
});

/** Setiap kunci terpetakan, tidak ada kunci yatim, dan semua nilai adalah jenjang yang sah. */
function expectCovers(
	map: Readonly<Record<string, string>>,
	keys: readonly string[],
	label: string
) {
	expect(Object.keys(map).sort(), label).toEqual([...keys].sort());
	for (const [key, value] of Object.entries(map))
		expect(isLevelId(value), `${label}: ${key}`).toBe(true);
}

describe('KB-01 pemetaan ke jenjang', () => {
	it('memberi jenjang pada setiap langkah peta', () => {
		expectCovers(
			stepLevels,
			allSteps.map((step) => step.id),
			'langkah'
		);
	});

	it('memberi jenjang pada setiap cabang peta', () => {
		expectCovers(
			branchLevels,
			roadmap.branches.map((branch) => branch.id),
			'cabang'
		);
	});

	it('memberi jenjang pada setiap kompetensi RM-02', () => {
		expectCovers(
			competencyLevels,
			competencies.map((item) => item.id),
			'kompetensi'
		);
	});

	it('memberi jenjang pada setiap kaidah G-01 sampai G-05, tanpa kaidah yatim', () => {
		expect(kaidahRefs.length).toBeGreaterThanOrEqual(60);
		expect(new Set(kaidahRefs.map((ref) => ref.id)).size).toBe(kaidahRefs.length);
		expectCovers(
			kaidahLevels,
			kaidahRefs.map((ref) => ref.id),
			'kaidah'
		);
	});

	it('memberi jenjang pada setiap koleksi dan tema kosakata', () => {
		expectCovers(msaTopicLevels, Object.keys(MSA_TOPICS), 'tema MSA');
		expectCovers(vocabularyCollectionLevels, Object.keys(COLLECTION_LABELS), 'koleksi');
	});

	it('menurunkan rentang tiap tahap dari langkahnya, naik dari tahap ke tahap', () => {
		let previousFrom = 0;
		for (const stage of roadmap.stages) {
			const range = levelRange(stage.steps.map((step) => stepLevels[step.id]!));
			expect(range, stage.id).toBeDefined();
			const from = levelById.get(range!.from)!.number;
			expect(from, stage.id).toBeGreaterThanOrEqual(previousFrom);
			previousFrom = from;
		}
		expect(stepLevels['step-a1']).toBe('L0');
		expect(roadmap.stages[0]!.steps.every((step) => stepLevels[step.id] === 'L0')).toBe(true);
	});

	it('mencatat alasan hanya untuk butir yang ada', () => {
		const known = new Set([
			...Object.keys(stepLevels),
			...Object.keys(branchLevels),
			...Object.keys(competencyLevels),
			...Object.keys(kaidahLevels)
		]);
		for (const key of Object.keys(mappingNotes)) expect(known.has(key), key).toBe(true);
	});

	it('mengelompokkan semua kaidah per jenjang tanpa kehilangan satu pun', () => {
		const groups = kaidahByLevel();
		expect(groups.flatMap((group) => group.items)).toHaveLength(kaidahRefs.length);
		for (const group of groups)
			for (const item of group.items) {
				expect(item.level).toBe(group.level);
				expect(item.page).toMatch(/^kaidah\//);
				expect(item.anchor.length).toBeGreaterThan(0);
			}
		expect(groups.map((group) => group.level)).toEqual(
			[...groups.map((group) => group.level)].sort()
		);
	});

	it('memberi jenjang kalimat verbal pada kaidah verbal dan sharaf pada kaidah akar', () => {
		expect(kaidahLevels['g04.verbal']).toBe('L4');
		expect(kaidahLevels['g02.akar-dan-wazan']).toBe('L6');
		expect(kaidahLevels['g01.mubtada-khabar']).toBe('L1');
	});

	const number = (id: string) => Number(id.slice(1));

	it('mencatat setiap inversi prasyarat antarjenjang dan tidak menerima yang baru', () => {
		const found: string[] = [];
		for (const item of competencies)
			for (const need of item.prerequisites)
				if (number(competencyLevels[need.id]!) > number(competencyLevels[item.id]!))
					found.push(`${item.id}>${need.id}`);
		for (const rule of g02Rules)
			for (const need of rule.prerequisites.rules)
				if (number(kaidahLevels[need]!) > number(kaidahLevels[rule.id]!))
					found.push(`${rule.id}>${need}`);
		expect(found.sort()).toEqual(
			allowedInversions.map((item) => `${item.item}>${item.needs}`).sort()
		);
		for (const item of allowedInversions) expect(item.reason.length).toBeGreaterThan(20);
	});

	it('tidak menaruh langkah lebih awal dari kompetensi utamanya, dan mencatat langkah lintas jenjang', () => {
		for (const step of allSteps) {
			const own = number(stepLevels[step.id]!);
			const primary = step.primaryCompetencyIds.map((id) => number(competencyLevels[id]!));
			if (!primary.length) continue;
			expect(own, step.id).toBeGreaterThanOrEqual(Math.max(...primary));
			if (new Set(primary).size > 1) expect(mappingNotes[step.id], step.id).toBeTruthy();
		}
	});

	it('memberi catatan pada setiap langkah yang berjenjang lain dari langkah pertama tahapnya', () => {
		for (const stage of roadmap.stages) {
			const first = number(stepLevels[stage.steps[0]!.id]!);
			for (const step of stage.steps)
				if (number(stepLevels[step.id]!) !== first)
					expect(mappingNotes[step.id], `${step.id} lintas jenjang tanpa catatan`).toBeTruthy();
		}
	});
});
