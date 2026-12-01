import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const first = '/belajar/kata-inti-shalat/';
const second = '/belajar/menunjuk-dan-bertanya/';

test('RM-05 U1 answers are persisted, labelled and shared with the map and progress page', async ({
	page,
	context
}) => {
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await practice.getByRole('radio', { name: 'Tuhanku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke Paham pada contoh');
	await practice.getByRole('button', { name: 'Coba contoh baru' }).click();
	await practice.getByRole('radio', { name: 'Bukuku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke Bisa pada contoh baru');

	const other = await context.newPage();
	try {
		await other.goto('/belajar/');
		await expect(other.locator('#step-u1 [data-step-understanding]')).toContainText(
			'1 dari 1 kemampuan bisa pada contoh baru'
		);
		await other.getByRole('button', { name: 'Rincian langkah: Kata inti shalat' }).click();
		await expect(
			other.getByRole('dialog').locator('[data-competency-level="CB-01"]')
		).toContainText('Bisa pada contoh baru');
		await other.goto('/progres/');
		await expect(other.locator('[data-evidence-stage="stage-1"]')).toContainText(
			'1 dari 1 kemampuan'
		);
		await expect(other.getByText('2 jawaban latihan tersimpan')).toBeVisible();
	} finally {
		await other.close();
	}
});

test('RM-05 answered transfer is not novel on retry; author review caps it at 2', async ({
	page
}) => {
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await practice.getByRole('button', { name: 'Belum tahu' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke Mengenal');
	await practice.getByRole('button', { name: 'Coba contoh baru' }).click();
	await practice.getByRole('button', { name: 'Belum tahu' }).click();
	await expect(practice.getByRole('status')).toContainText('Tetap Mengenal');
	await practice.getByRole('button', { name: 'Coba lagi' }).click();
	await practice.getByRole('radio', { name: 'Bukuku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke Paham pada contoh');
	await page.reload();
	await page.goto('/belajar/');
	await page.getByRole('button', { name: 'Rincian langkah: Kata inti shalat' }).click();
	await expect(page.getByRole('dialog').locator('[data-competency-level="CB-01"]')).toContainText(
		'Paham pada contoh'
	);
});

test('RM-05 explicit author-seen checkbox prevents level 3', async ({ page }) => {
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await practice.getByRole('button', { name: 'Belum tahu' }).click();
	await practice.getByRole('button', { name: 'Coba contoh baru' }).click();
	await practice.getByRole('checkbox', { name: /sudah melihat soal ini saat menyusun/i }).check();
	await practice.getByRole('radio', { name: 'Bukuku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke Paham pada contoh');
});

test('RM-05 U2 self-check is labelled self-reported, never transfer evidence', async ({ page }) => {
	await page.goto(second);
	await page.locator('[data-self-assessment="u2-key-question"]').waitFor({ state: 'attached' });
	await page.locator('#soal-1').getByText('Lihat pembahasan', { exact: true }).click();
	const selfCheck = page.locator('[data-self-assessment="u2-key-question"]');
	await expect(selfCheck).toBeVisible();
	await selfCheck.getByRole('button', { name: 'Jawaban saya cocok' }).click();
	await expect(selfCheck.getByRole('status')).toContainText('Menurut penilaian Anda');
	await page.goto('/belajar/');
	await page.getByRole('button', { name: 'Rincian langkah: Menunjuk dan bertanya' }).click();
	await expect(page.getByRole('dialog').locator('[data-competency-level="CB-04"]')).toContainText(
		'Paham pada contoh · menurut penilaian Anda'
	);
	await page.getByRole('dialog').getByRole('button', { name: 'Tutup', exact: true }).click();
	await page.locator('#step-u1').getByRole('button', { name: 'Saya sudah bisa, lewati' }).click();
	await expect(page.locator('#step-u1 [data-step-status]')).toContainText('Dilewati');
	await page.goto('/progres/');
	await expect(page.locator('[data-competency-level="CB-03"]')).toContainText(
		'Saya bisa mengenali makna kata untuk benda di sekitar. · Belum ada latihan dengan jawaban'
	);
	await expect(page.locator('[data-competency-level="CB-04"]')).toContainText(
		'Saya bisa memahami pertanyaan tentang benda atau orang yang ditunjuk. · Paham pada contoh'
	);
});

test('RM-05 exports and merges attempts across devices without duplicates', async ({
	page,
	browser,
	baseURL
}) => {
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await practice.getByRole('radio', { name: 'Tuhanku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByRole('status')).toContainText('Naik ke');
	await page.goto('/progres/');
	await page.getByText('Cadangan progres', { exact: true }).click();
	const [download] = await Promise.all([
		page.waitForEvent('download'),
		page.getByRole('button', { name: 'Ekspor progres' }).click()
	]);
	const bytes = await readFile(await download.path());
	const backup = JSON.parse(bytes.toString());
	expect(backup).toMatchObject({
		schemaVersion: 2,
		attempts: [
			{ itemId: 'u1-rabbi-meaning', lessonId: 'lesson-u1-01', skill: 'meaning', outcome: 'correct' }
		]
	});
	const other = await browser.newContext({ baseURL });
	try {
		const target = await other.newPage();
		await target.goto('/progres/');
		await target.getByText('Cadangan progres', { exact: true }).click();
		const input = target.locator('input[type=file]');
		for (let repeat = 0; repeat < 2; repeat++) {
			await input.setInputFiles({
				name: 'backup.json',
				mimeType: 'application/json',
				buffer: bytes
			});
			await expect(target.getByText('1 jawaban latihan tersimpan')).toBeVisible();
		}
		await target.reload();
		await expect(target.getByText('1 jawaban latihan tersimpan')).toBeVisible();
	} finally {
		await other.close();
	}
});

test('RM-05 storage failure does not hide feedback or falsely claim saving', async ({ page }) => {
	await page.addInitScript(() => {
		Object.defineProperty(navigator.storage, 'persist', {
			value: async () => {
				sessionStorage.setItem('fixture-persist-called', 'yes');
				return true;
			}
		});
		Object.defineProperty(window, 'indexedDB', {
			get: () => {
				throw new DOMException('Blocked', 'SecurityError');
			}
		});
	});
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await practice.getByRole('radio', { name: 'Tuhanku', exact: true }).check();
	await practice.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(practice.getByText('Tepat. Tuhanku.', { exact: true })).toBeVisible();
	await expect(practice.getByRole('status')).toContainText('Jawaban belum tersimpan');
	expect(await page.evaluate(() => sessionStorage.getItem('fixture-persist-called'))).toBeNull();
});

test('RM-05 requests persistence once after commit and updates an already open map', async ({
	page,
	context
}) => {
	await page.addInitScript(() => {
		Object.defineProperty(navigator.storage, 'persist', {
			value: async () => {
				const committed = await new Promise<number>((resolve, reject) => {
					const request = indexedDB.open('belajar-bahasa-arab-progres');
					request.onerror = () => reject(request.error);
					request.onsuccess = () => {
						const db = request.result;
						const tx = db.transaction('attempts', 'readonly');
						const count = tx.objectStore('attempts').count();
						tx.oncomplete = () => {
							db.close();
							resolve(count.result);
						};
						tx.onabort = () => {
							db.close();
							reject(tx.error);
						};
					};
				});
				const counts: number[] = JSON.parse(
					sessionStorage.getItem('fixture-persist-counts') ?? '[]'
				);
				sessionStorage.setItem('fixture-persist-counts', JSON.stringify([...counts, committed]));
				return true;
			}
		});
	});
	await page.goto('/belajar/');
	await expect(page.locator('#step-u1 [data-step-understanding]')).toContainText('belum dicoba');
	await page.goto(first);
	const practice = page.getByRole('region', { name: 'Latihan makna' });
	await expect(practice.getByRole('button', { name: 'Belum tahu' })).toBeVisible();
	expect(await page.evaluate(() => sessionStorage.getItem('fixture-persist-counts'))).toBeNull();
	const other = await context.newPage();
	try {
		await other.goto('/belajar/');
		await expect(other.locator('#step-u1 [data-step-understanding]')).toContainText('belum dicoba');
		await other.getByRole('button', { name: 'Rincian langkah: Kata inti shalat' }).click();
		const level = other.getByRole('dialog').locator('[data-competency-level="CB-01"]');
		await practice.getByRole('radio', { name: 'Tuhanku', exact: true }).check();
		await practice.getByRole('button', { name: 'Cek jawaban' }).click();
		await expect(level).toContainText('Paham pada contoh');
		await expect
			.poll(() => page.evaluate(() => sessionStorage.getItem('fixture-persist-counts')))
			.toBe('[1]');
		await practice.getByRole('button', { name: 'Coba contoh baru' }).click();
		await practice.getByRole('radio', { name: 'Bukuku', exact: true }).check();
		await practice.getByRole('button', { name: 'Cek jawaban' }).click();
		await expect(practice.getByRole('status')).toContainText('Bisa pada contoh baru');
		await expect(level).toContainText('Bisa pada contoh baru');
		expect(await page.evaluate(() => sessionStorage.getItem('fixture-persist-counts'))).toBe('[1]');
	} finally {
		await other.close();
	}
});

test('RM-05 upgrades an existing v2 database without losing completion or marks', async ({
	page
}) => {
	await page.goto('/belajar/');
	await page.evaluate(async () => {
		const databaseName = 'belajar-bahasa-arab-progres';
		await new Promise<void>((resolve, reject) => {
			const request = indexedDB.deleteDatabase(databaseName);
			request.onsuccess = () => resolve();
			request.onerror = () => reject(request.error);
			request.onblocked = () => reject(new Error('Existing database is blocked'));
		});
		await new Promise<void>((resolve, reject) => {
			const request = indexedDB.open(databaseName, 2);
			request.onupgradeneeded = () => {
				request.result.createObjectStore('lessons', { keyPath: 'lessonId' });
				request.result.createObjectStore('marks', { keyPath: 'stepId' });
			};
			request.onerror = () => reject(request.error);
			request.onsuccess = () => {
				const db = request.result;
				const tx = db.transaction(['lessons', 'marks'], 'readwrite');
				tx.objectStore('lessons').put({
					lessonId: 'lesson-u1-01',
					contentRevision: 1,
					completedRevision: 1,
					lastOpenedAt: 100
				});
				tx.objectStore('marks').put({ stepId: 'step-u2', mark: 'skipped', at: 101 });
				tx.oncomplete = () => {
					db.close();
					resolve();
				};
				tx.onabort = () => {
					db.close();
					reject(tx.error);
				};
			};
		});
	});
	await page.reload();
	await expect(page.locator('#step-u1 [data-step-status]')).toContainText('Selesai');
	await expect(page.locator('#step-u2 [data-step-status]')).toContainText('Dilewati');
	await expect(page.getByRole('link', { name: 'Ke posisi saya' })).toHaveAttribute(
		'href',
		'#step-u3-01'
	);
	const snapshot = await page.evaluate(
		() =>
			new Promise<{ version: number; stores: string[] }>((resolve, reject) => {
				const request = indexedDB.open('belajar-bahasa-arab-progres');
				request.onerror = () => reject(request.error);
				request.onsuccess = () => {
					const db = request.result;
					resolve({ version: db.version, stores: [...db.objectStoreNames] });
					db.close();
				};
			})
	);
	expect(snapshot).toEqual({
		version: 4,
		stores: ['attempts', 'dynamicChoices', 'lessons', 'marks']
	});
});

test.describe('RM-05 no-JavaScript fallback', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
	test('keeps sourced exercise text and disclosures fully readable', async ({ page }) => {
		await page.goto(second);
		await page.locator('#soal-1').getByText('Lihat pembahasan', { exact: true }).click();
		await expect(page.locator('#soal-1')).toContainText('مَا هَذَا');
		await expect(page.getByRole('button', { name: 'Jawaban saya cocok' })).toHaveCount(0);
	});
});
