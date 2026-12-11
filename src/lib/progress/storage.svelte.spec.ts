import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { LessonProgress, ProgressBackup } from './lessons.js';
import {
	deleteDynamicChoice,
	importProgressBackup,
	progressDatabaseVersion,
	readDynamicChoices,
	readProgressSnapshot,
	saveProgress,
	saveAttempt,
	saveDynamicChoice
} from './storage.js';
import type { DynamicChoice } from './dynamic-choices.js';
import { parseProgressBackup, serializeProgress } from './lessons.js';
import { kaidahComposePractice, kaidahRecallPractice } from '#lib/content/lessons/index.js';
import { writingTasks } from '#lib/content/lessons/menulis.js';
import type { LearningAttempt } from '#lib/domain/roadmap/evidence.js';

// TEST FIXTURE — NOT A LESSON. The browser runner uses its own isolated origin.
const completed: LessonProgress = {
	lessonId: 'lesson-fixture-batch',
	contentRevision: 2,
	lastOpenedAt: 100,
	completedRevision: 2
};
const reopened: LessonProgress = {
	lessonId: completed.lessonId,
	contentRevision: 3,
	lastOpenedAt: 200
};

async function clearTestProgress() {
	await new Promise<void>((resolve, reject) => {
		const request = indexedDB.deleteDatabase('belajar-bahasa-arab-progres');
		request.onsuccess = () => resolve();
		request.onerror = () => reject(request.error);
		request.onblocked = () => reject(new Error('Test database is still open'));
	});
}

beforeEach(clearTestProgress);
afterEach(clearTestProgress);

describe('progress transactions preserve every record in a batch', () => {
	it('keeps completion when the same lesson is reopened later in the batch', async () => {
		const saved = await saveProgress([completed, reopened]);
		const expected = { ...reopened, completedRevision: 2 };
		expect(saved.get(completed.lessonId)).toEqual(expected);
		expect((await readProgressSnapshot()).lessons).toEqual([expected]);
	});

	for (const reversed of [false, true]) {
		it(`merges duplicate backup records without resurrecting a cleared mark (reversed=${reversed})`, async () => {
			const backup: ProgressBackup = {
				schemaVersion: 2,
				lessons: [completed, reopened],
				marks: [
					{ stepId: 'step-fixture', mark: 'cleared', at: 300 },
					{ stepId: 'step-fixture', mark: 'learning', at: 100 }
				],
				attempts: []
			};
			if (reversed) {
				backup.lessons.reverse();
				backup.marks.reverse();
			}
			await importProgressBackup(backup);
			expect(await readProgressSnapshot()).toEqual({
				lessons: [{ ...reopened, completedRevision: 2 }],
				marks: [{ stepId: 'step-fixture', mark: 'cleared', at: 300 }],
				attempts: []
			});
		});
	}
});

describe('RM-05 immutable attempt transactions', () => {
	const answer: LearningAttempt = {
		id: 'fixture-attempt-001',
		itemId: 'u1-rabbi-meaning',
		lessonId: 'lesson-u1-01',
		contentRevision: 1,
		competencyIds: ['CB-01'],
		skill: 'meaning',
		outcome: 'correct',
		assisted: false,
		selfAssessed: false,
		seenWhileAuthoring: false,
		at: 100
	};

	it('requests persistence eligibility only for the first newly saved answer', async () => {
		expect(await saveAttempt(answer)).toEqual({ firstAnswer: true });
		expect(await saveAttempt(answer)).toEqual({ firstAnswer: false });
		expect((await readProgressSnapshot()).attempts).toEqual([answer]);
	});

	it('merges duplicates and preserves other stores in one transaction', async () => {
		const backup: ProgressBackup = {
			schemaVersion: 2,
			lessons: [completed],
			marks: [{ stepId: 'step-fixture', mark: 'skipped', at: 10 }],
			attempts: [answer, answer]
		};
		await importProgressBackup(backup);
		await importProgressBackup(backup);
		expect(await readProgressSnapshot()).toEqual({
			lessons: [completed],
			marks: backup.marks,
			attempts: [answer]
		});
	});

	it('accepts the same answer with reordered JSON properties in saves and imports', async () => {
		const reordered = Object.fromEntries(Object.entries(answer).reverse()) as LearningAttempt;
		await saveAttempt(answer);
		expect(await saveAttempt(reordered)).toEqual({ firstAnswer: false });
		await importProgressBackup({
			schemaVersion: 2,
			lessons: [completed],
			marks: [],
			attempts: [reordered, answer]
		});
		expect(await readProgressSnapshot()).toEqual({
			lessons: [completed],
			marks: [],
			attempts: [answer]
		});
	});

	for (const invalid of [false, true]) {
		it(`rejects a bad batch promptly and rolls back every store (invalid=${invalid})`, async () => {
			const malformed = invalid
				? { ...answer, at: 0 }
				: { ...answer, outcome: 'incorrect' as const };
			const importing = importProgressBackup({
				schemaVersion: 2,
				lessons: [completed],
				marks: [{ stepId: 'step-fixture', mark: 'skipped', at: 10 }],
				attempts: [answer, malformed]
			});
			// Also catch a pending promise, without leaving a leaked connection between tests.
			let timer: ReturnType<typeof setTimeout>;
			const timeout = new Promise<string>((resolve) => {
				timer = setTimeout(() => resolve('pending'), 500);
			});
			const outcome = await Promise.race([
				importing.then(
					() => 'resolved',
					() => 'rejected'
				),
				timeout
			]);
			clearTimeout(timer!);
			expect(outcome).toBe('rejected');
			expect(await readProgressSnapshot()).toEqual({ lessons: [], marks: [], attempts: [] });
		});
	}

	it('aborts an entire import on conflicting immutable answer IDs', async () => {
		await saveAttempt(answer);
		const conflict: ProgressBackup = {
			schemaVersion: 2,
			lessons: [completed],
			marks: [{ stepId: 'step-fixture', mark: 'skipped', at: 10 }],
			attempts: [{ ...answer, outcome: 'incorrect' }]
		};
		await expect(importProgressBackup(conflict)).rejects.toThrow();
		expect(await readProgressSnapshot()).toEqual({
			lessons: [],
			marks: [],
			attempts: [answer]
		});
	});
});

describe('D-06 schema v4 migration and example choices', () => {
	const choice: DynamicChoice = {
		cardId: 'sentence-fixture-card',
		contentRevision: 5,
		selection: { frame: 'fixture-frame-b' },
		at: 100
	};
	const answer: LearningAttempt = {
		id: 'fixture-g06-attempt',
		itemId: 'g06-reading-action-order',
		lessonId: 'lesson-u10-01',
		contentRevision: 1,
		competencyIds: ['CB-22'],
		skill: 'structure',
		outcome: 'correct',
		assisted: false,
		selfAssessed: true,
		seenWhileAuthoring: false,
		at: 100
	};

	/** Builds the v3 database exactly as the previous release created it, with data in every store. */
	async function createVersion3() {
		await new Promise<void>((resolve, reject) => {
			const request = indexedDB.open('belajar-bahasa-arab-progres', 3);
			request.onupgradeneeded = () => {
				const db = request.result;
				db.createObjectStore('lessons', { keyPath: 'lessonId' }).put(completed);
				db.createObjectStore('marks', { keyPath: 'stepId' }).put({
					stepId: 'step-fixture',
					mark: 'skipped',
					at: 10
				});
				db.createObjectStore('attempts', { keyPath: 'id' }).put(answer);
			};
			request.onsuccess = () => {
				request.result.close();
				resolve();
			};
			request.onerror = () => reject(request.error);
		});
	}

	it('upgrades v3 to v4 in place: existing records survive and the new store exists', async () => {
		expect(progressDatabaseVersion).toBe(4);
		await createVersion3();
		expect(await readProgressSnapshot()).toEqual({
			lessons: [completed],
			marks: [{ stepId: 'step-fixture', mark: 'skipped', at: 10 }],
			attempts: [answer]
		});
		expect(await readDynamicChoices()).toEqual([]);
		const names = await new Promise<string[]>((resolve, reject) => {
			const request = indexedDB.open('belajar-bahasa-arab-progres');
			request.onsuccess = () => {
				const names = [...request.result.objectStoreNames].sort();
				const version = request.result.version;
				request.result.close();
				resolve([...names, 'v' + version]);
			};
			request.onerror = () => reject(request.error);
		});
		expect(names).toEqual(['attempts', 'dynamicChoices', 'lessons', 'marks', 'v4']);
	});

	it('creates a fresh database straight at v4 without a second database', async () => {
		await saveDynamicChoice(choice);
		const databases = (await indexedDB.databases()).filter(
			(item) => item.name === 'belajar-bahasa-arab-progres'
		);
		expect(databases).toHaveLength(1);
		expect(databases[0]!.version).toBe(4);
	});

	it('saves, reads, replaces with the newest write, and deletes a choice', async () => {
		await saveDynamicChoice(choice);
		await saveDynamicChoice({ ...choice, at: 300, selection: { frame: 'fixture-frame-c' } });
		await saveDynamicChoice({ ...choice, at: 200, selection: { frame: 'older' } });
		expect(await readDynamicChoices()).toEqual([
			{ ...choice, at: 300, selection: { frame: 'fixture-frame-c' } }
		]);
		await deleteDynamicChoice(choice.cardId);
		expect(await readDynamicChoices()).toEqual([]);
		await expect(deleteDynamicChoice('never-saved')).resolves.toBeUndefined();
	});

	it('rejects an invalid choice and ignores malformed stored rows', async () => {
		await expect(saveDynamicChoice({ ...choice, selection: {} })).rejects.toThrow();
		await saveDynamicChoice(choice);
		await new Promise<void>((resolve, reject) => {
			const request = indexedDB.open('belajar-bahasa-arab-progres');
			request.onsuccess = () => {
				const tx = request.result.transaction('dynamicChoices', 'readwrite');
				tx.objectStore('dynamicChoices').put({ cardId: 'broken', selection: 'nope' });
				tx.oncomplete = () => {
					request.result.close();
					resolve();
				};
				tx.onerror = () => reject(tx.error);
			};
			request.onerror = () => reject(request.error);
		});
		expect(await readDynamicChoices()).toEqual([choice]);
	});

	it('keeps choices out of the snapshot and the backup, so progress export is unchanged', async () => {
		await saveDynamicChoice(choice);
		expect(await readProgressSnapshot()).toEqual({ lessons: [], marks: [], attempts: [] });
	});

	it('merges a G-06 attempt by id through backup import, idempotently', async () => {
		const backup: ProgressBackup = {
			schemaVersion: 2,
			lessons: [],
			marks: [],
			attempts: [answer]
		};
		await saveAttempt(answer);
		await importProgressBackup(backup);
		await importProgressBackup({
			...backup,
			attempts: [{ ...answer, id: 'fixture-g06-attempt-2', at: 200 }, answer]
		});
		const { attempts } = await readProgressSnapshot();
		expect(attempts.map((item) => item.id).sort()).toEqual([
			'fixture-g06-attempt',
			'fixture-g06-attempt-2'
		]);
	});

	it('stores G-06 recall and composition answers in `attempts` and round-trips them through export and import', async () => {
		// No new store: recall and composition use the RM-05 attempt model, so the database stays at v4.
		expect(progressDatabaseVersion).toBe(4);
		const recall = kaidahRecallPractice[0]!;
		const compose = kaidahComposePractice[0]!;
		const attempts: LearningAttempt[] = [
			{
				id: 'fixture-kaidah-recall',
				itemId: recall.itemId,
				lessonId: recall.lessonId,
				contentRevision: recall.contentRevision,
				competencyIds: [...recall.competencyIds],
				skill: recall.skill,
				outcome: 'correct',
				assisted: false,
				selfAssessed: true,
				seenWhileAuthoring: false,
				at: 100
			},
			{
				id: 'fixture-kaidah-compose',
				itemId: compose.itemId,
				lessonId: compose.lessonId,
				contentRevision: compose.contentRevision,
				competencyIds: [...compose.competencyIds],
				skill: compose.skill,
				outcome: 'incorrect',
				assisted: false,
				selfAssessed: false,
				seenWhileAuthoring: false,
				at: 200
			}
		];
		for (const attempt of attempts) await saveAttempt(attempt);
		const exported = serializeProgress([], [], (await readProgressSnapshot()).attempts);
		await clearTestProgress();
		expect((await readProgressSnapshot()).attempts).toEqual([]);
		await importProgressBackup(parseProgressBackup(exported));
		// Importing the same file again changes nothing.
		await importProgressBackup(parseProgressBackup(exported));
		const { attempts: restored } = await readProgressSnapshot();
		expect(restored.map((item) => item.id).sort()).toEqual([
			'fixture-kaidah-compose',
			'fixture-kaidah-recall'
		]);
		expect(restored.find((item) => item.itemId === recall.itemId)?.skill).toBe('recall');
	});

	it('keeps only the self-assessment of a writing criterion: no text field in the store or the backup (KB-06)', async () => {
		// No new store: a writing self-assessment is a normal attempt, so the database stays at v4.
		expect(progressDatabaseVersion).toBe(4);
		const criterion = writingTasks[0]!.criteria[0]!;
		const attempt: LearningAttempt = {
			id: 'fixture-writing-criterion',
			itemId: criterion.id,
			lessonId: 'lesson-w5-01',
			contentRevision: 1,
			competencyIds: ['CB-33'],
			skill: 'structure',
			outcome: 'correct',
			assisted: false,
			selfAssessed: true,
			seenWhileAuthoring: false,
			at: 100
		};
		await saveAttempt(attempt);
		const { attempts } = await readProgressSnapshot();
		expect(attempts).toHaveLength(1);
		expect(Object.keys(attempts[0]!).sort()).toEqual(
			[
				'assisted',
				'at',
				'competencyIds',
				'contentRevision',
				'id',
				'itemId',
				'lessonId',
				'outcome',
				'selfAssessed',
				'seenWhileAuthoring',
				'skill'
			].sort()
		);
		const exported = serializeProgress([], [], attempts);
		expect(exported).toContain(criterion.id);
		await clearTestProgress();
		await importProgressBackup(parseProgressBackup(exported));
		expect((await readProgressSnapshot()).attempts.map((item) => item.itemId)).toEqual([
			criterion.id
		]);
	});
});
