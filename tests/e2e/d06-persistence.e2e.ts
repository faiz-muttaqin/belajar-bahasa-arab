import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

const progressDb = 'belajar-bahasa-arab-progres';

/** Rewrites one stored choice in the real progress database, as an old release might have left it. */
async function editStoredChoice(
	page: Page,
	cardId: string,
	change: (record: Record<string, unknown>) => Record<string, unknown>
) {
	await page.evaluate(
		({ db, cardId, patch }) =>
			new Promise<void>((resolve, reject) => {
				const request = indexedDB.open(db);
				request.onerror = () => reject(request.error);
				request.onsuccess = () => {
					const tx = request.result.transaction('dynamicChoices', 'readwrite');
					const store = tx.objectStore('dynamicChoices');
					const read = store.get(cardId);
					read.onsuccess = () => store.put(Object.assign(read.result, JSON.parse(patch)));
					tx.oncomplete = () => {
						request.result.close();
						resolve();
					};
					tx.onerror = () => reject(tx.error);
				};
			}),
		{ db: progressDb, cardId, patch: JSON.stringify(change({})) }
	);
}

/** A write is committed asynchronously; reloading before that would test the browser, not the app. */
async function expectStored(page: Page, cardId: string, present: boolean) {
	await expect
		.poll(() =>
			page.evaluate(
				({ db, cardId }) =>
					new Promise<boolean>((resolve) => {
						const request = indexedDB.open(db);
						request.onerror = () => resolve(false);
						request.onsuccess = () => {
							const database = request.result;
							if (!database.objectStoreNames.contains('dynamicChoices')) {
								database.close();
								resolve(false);
								return;
							}
							const get = database
								.transaction('dynamicChoices', 'readonly')
								.objectStore('dynamicChoices')
								.get(cardId);
							get.onsuccess = () => {
								database.close();
								resolve(get.result !== undefined);
							};
							get.onerror = () => {
								database.close();
								resolve(false);
							};
						};
					}),
				{ db: progressDb, cardId }
			)
		)
		.toBe(present);
}

test('D-06 a chosen G-01 example survives a reload and Reset clears it', async ({ page }) => {
	await page.goto('/kaidah/');
	const card = page.locator('figure[data-inline-example="sifat-nakirah"]');
	await card.getByRole('button', { name: /Ganti Man‘ūt/ }).click();
	const modal = page.getByRole('dialog', { name: 'Pilih variasi contoh' });
	await expect(modal.locator('[data-choice-storage]')).toContainText('disimpan di perangkat ini');
	await modal.locator('[data-inline-choice="sifat-feminin"]').click();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-feminin');
	await expectStored(page, 'grammar-sifat-nakirah', true);

	await page.reload();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-feminin');
	await expect(card.locator('[aria-live="polite"]')).toContainText(
		'Pilihan Anda sebelumnya dipulihkan'
	);
	await expect(card.locator('[data-inline-translation]')).toHaveText('Sebuah sekolah besar.');

	await card.getByRole('button', { name: 'Reset contoh' }).click();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-nakirah');
	await expectStored(page, 'grammar-sifat-nakirah', false);
	await page.reload();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-nakirah');
	await expect(card.locator('[aria-live="polite"]')).not.toContainText('dipulihkan');
});

test('D-06 a choice whose frame or card changed falls back to the original with a note', async ({
	page
}) => {
	await page.goto('/kaidah/');
	const card = page.locator('figure[data-inline-example="sifat-nakirah"]');
	await card.getByRole('button', { name: /Ganti Man‘ūt/ }).click();
	await page
		.getByRole('dialog', { name: 'Pilih variasi contoh' })
		.locator('[data-inline-choice="sifat-feminin"]')
		.click();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-feminin');
	await expectStored(page, 'grammar-sifat-nakirah', true);

	await editStoredChoice(page, 'grammar-sifat-nakirah', () => ({
		selection: { frame: 'frame-yang-sudah-dihapus' }
	}));
	await page.reload();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-nakirah');
	await expect(card.locator('[aria-live="polite"]')).toContainText(
		'Pilihan sebelumnya sudah tidak tersedia'
	);
	// The unusable record is removed, so the note does not come back.
	await page.reload();
	await expect(card.locator('[aria-live="polite"]')).not.toContainText('tidak tersedia');

	await card.getByRole('button', { name: /Ganti Man‘ūt/ }).click();
	await page
		.getByRole('dialog', { name: 'Pilih variasi contoh' })
		.locator('[data-inline-choice="sifat-feminin"]')
		.click();
	await expectStored(page, 'grammar-sifat-nakirah', true);
	await editStoredChoice(page, 'grammar-sifat-nakirah', () => ({ contentRevision: 7 }));
	await page.reload();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-nakirah');
	await expect(card.locator('[aria-live="polite"]')).toContainText(
		'Contoh ini sudah diperbarui sejak pilihan terakhir'
	);
});

test('D-06 G-04 and G-05 cards persist their chosen frame too', async ({ page }) => {
	for (const path of ['/kaidah/kalimat/', '/kaidah/klausa/']) {
		await page.goto(path);
		const card = page.locator('figure[data-inline-example]').filter({
			has: page.getByRole('button', { name: /^Ganti / })
		});
		const first = card.first();
		const original = await first.getAttribute('data-inline-example');
		await first
			.getByRole('button', { name: /^Ganti / })
			.first()
			.click();
		const modal = page.getByRole('dialog', { name: 'Pilih variasi contoh' });
		const choice = modal.locator('[data-inline-choice]:not([aria-current])').first();
		const picked = await choice.getAttribute('data-inline-choice');
		await choice.click();
		await expect(first).toHaveAttribute('data-inline-selected', picked!);
		await expectStored(
			page,
			`${path.includes('kalimat') ? 'sentence' : 'clause'}-${original}`,
			true
		);
		await page.reload();
		await expect(page.locator(`figure[data-inline-example="${original}"]`)).toHaveAttribute(
			'data-inline-selected',
			picked!
		);
	}
});

test('D-06 the G-06 builder keeps its slots across reload and Reset', async ({ page }) => {
	await page.goto('/kaidah/praktik/');
	const verbal = page.getByRole('region', { name: 'Contoh Arab interaktif verbal' });
	await verbal.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' }).click();
	const modal = page.getByRole('dialog', { name: 'Cari pengganti kata' });
	await modal.locator('[data-choice="fiil-fataha"]').click();
	await expect(verbal.locator('[data-slot="verb"]')).toContainText('فَتَحَ');
	await expectStored(page, 'g06-verbal', true);

	await page.reload();
	await expect(verbal.locator('[data-slot="verb"]')).toContainText('فَتَحَ');
	await expect(verbal.locator('[data-slot="object"]')).toContainText('الْبَابَ');
	await expect(verbal.locator('[aria-live="polite"]')).toContainText(
		'Pilihan Anda sebelumnya dipulihkan'
	);
	// The nominal card is a separate record and stays original.
	const nominal = page.getByRole('region', { name: 'Contoh Arab interaktif nominal' });
	await expect(nominal.locator('[data-slot="subject"]')).toContainText('الْكِتَابُ');

	await verbal.getByLabel('Bentuk fi‘il').selectOption('present');
	await expect(verbal.locator('[data-translation]')).toContainText('konteks nonlampau');
	await expect
		.poll(async () => {
			const rows = await page.evaluate(
				() =>
					new Promise<string>((resolve) => {
						const request = indexedDB.open('belajar-bahasa-arab-progres');
						request.onsuccess = () => {
							const get = request.result
								.transaction('dynamicChoices')
								.objectStore('dynamicChoices')
								.get('g06-verbal');
							get.onsuccess = () => {
								request.result.close();
								resolve(JSON.stringify(get.result?.selection ?? {}));
							};
						};
					})
			);
			return rows;
		})
		.toContain('"verbFrame":"present"');
	await page.reload();
	await expect(verbal.getByLabel('Bentuk fi‘il')).toHaveValue('present');

	await verbal.getByRole('button', { name: 'Reset' }).click();
	await expectStored(page, 'g06-verbal', false);
	await page.reload();
	await expect(verbal.locator('[data-slot="verb"]')).toContainText('كَتَبَ');
	await expect(verbal.getByLabel('Bentuk fi‘il')).toHaveValue('past');
});

test('D-06 an unusable stored G-06 state falls back to the original example', async ({ page }) => {
	await page.goto('/kaidah/praktik/');
	const verbal = page.getByRole('region', { name: 'Contoh Arab interaktif verbal' });
	await verbal.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' }).click();
	await page
		.getByRole('dialog', { name: 'Cari pengganti kata' })
		.locator('[data-choice="fiil-fataha"]')
		.click();
	await expectStored(page, 'g06-verbal', true);
	await editStoredChoice(page, 'g06-verbal', () => ({
		selection: { verb: 'fiil-tidak-ada', verbFrame: 'past', agent: 'msa-talib', object: 'bab' }
	}));
	await page.reload();
	await expect(verbal.locator('[data-slot="verb"]')).toContainText('كَتَبَ');
	await expect(verbal.locator('[aria-live="polite"]')).toContainText(
		'Pilihan sebelumnya sudah tidak tersedia'
	);
});

test('D-06 verb picker searches the full dictionary lazily, read-only, with a windowed list', async ({
	page
}) => {
	await page.goto('/kaidah/praktik/');
	const verbal = page.getByRole('region', { name: 'Contoh Arab interaktif verbal' });
	const trigger = verbal.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' });
	await trigger.click();
	const modal = page.getByRole('dialog', { name: 'Cari pengganti kata' });
	const bulk = modal.locator('[data-bulk-verbs]');
	await expect(bulk.locator('[data-bulk-status]')).toContainText('minimal dua huruf');

	await modal.getByRole('searchbox').fill('ك');
	await expect(bulk.locator('[data-bulk-status]')).toContainText('minimal dua huruf');
	await expect(bulk.locator('[data-bulk-verb]')).toHaveCount(0);

	await modal.getByRole('searchbox').fill('است');
	await expect(bulk.locator('[data-bulk-verb]').first()).toBeVisible({ timeout: 30_000 });
	await expect(bulk.locator('[data-bulk-status]')).toContainText(/\d+ verba ditemukan/);
	// The count passes through a transient "1 verba" before the full lexicon is merged: wait for it.
	const readTotal = async () =>
		Number(
			(await bulk.locator('[data-bulk-status]').textContent())
				?.match(/([\d.]+) verba/)?.[1]
				?.replace(/\./g, '')
		);
	await expect.poll(readTotal, { timeout: 30_000 }).toBeGreaterThan(200);
	const total = await readTotal();
	// Windowed: far fewer DOM rows than matches, and none of them can be chosen.
	expect(await bulk.locator('[data-bulk-verb]').count()).toBeLessThan(Math.min(total, 60));
	await expect(bulk.getByRole('button')).toHaveCount(0);
	await expect(bulk.getByRole('list', { name: 'Hasil kamus verba lengkap' })).toBeVisible();

	// Other slots never load or show the dictionary section.
	await page.keyboard.press('Escape');
	await expect(modal).not.toBeVisible();
	await expect(trigger).toBeFocused();
	await verbal.getByRole('button', { name: 'Ganti Fā‘il · maskulin tunggal marfū‘' }).click();
	await expect(modal.locator('[data-bulk-verbs]')).toHaveCount(0);
});

test('D-06 after the first load the verb dictionary search still works offline', async ({
	page,
	context
}) => {
	await page.goto('/kaidah/praktik/');
	await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
	await expect
		.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
		.toBe(true);
	const trigger = page
		.getByRole('region', { name: 'Contoh Arab interaktif verbal' })
		.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' });
	const modal = page.getByRole('dialog', { name: 'Cari pengganti kata' });
	await trigger.click();
	await modal.getByRole('searchbox').fill('كتب');
	await expect(modal.locator('[data-bulk-verb]').first()).toBeVisible({ timeout: 30_000 });
	// Wait until the lexicon is stored in IndexedDB, which is what offline use reads.
	await expect
		.poll(() =>
			page.evaluate(
				() =>
					new Promise<boolean>((resolve) => {
						const request = indexedDB.open('belajar-bahasa-arab-materi');
						request.onerror = () => resolve(false);
						request.onsuccess = () => {
							const db = request.result;
							if (!db.objectStoreNames.contains('sharaf-lexicon')) {
								db.close();
								resolve(false);
								return;
							}
							const get = db
								.transaction('sharaf-lexicon', 'readonly')
								.objectStore('sharaf-lexicon')
								.get('active');
							get.onsuccess = () => {
								db.close();
								resolve(Boolean(get.result));
							};
							get.onerror = () => {
								db.close();
								resolve(false);
							};
						};
					})
			)
		)
		.toBe(true);
	// Meanings must survive browser HTTP-cache eviction as well as a full page reload.
	await expect
		.poll(
			() =>
				page.evaluate(
					() =>
						new Promise<boolean>((resolve) => {
							const request = indexedDB.open('belajar-bahasa-arab-materi');
							request.onerror = () => resolve(false);
							request.onsuccess = () => {
								const db = request.result;
								const get = db
									.transaction('sharaf-lexicon')
									.objectStore('sharaf-lexicon')
									.get('enrichment');
								get.onsuccess = () => {
									const ready = Boolean(get.result?.revision && get.result?.data?.wk?.length);
									db.close();
									resolve(ready);
								};
								get.onerror = () => {
									db.close();
									resolve(false);
								};
							};
						})
				),
			{ timeout: 30_000 }
		)
		.toBe(true);
	const cdp = await context.newCDPSession(page);
	await cdp.send('Network.enable');
	await cdp.send('Network.clearBrowserCache');
	await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

	await context.setOffline(true);
	await page.goto('/kaidah/praktik/');
	await trigger.click();
	await modal.getByRole('searchbox').fill('كتب');
	await expect(modal.locator('[data-bulk-verb]').first()).toBeVisible({ timeout: 30_000 });
	await expect(modal.locator('[data-bulk-status]')).toContainText(/verba ditemukan/);
	await modal.getByRole('searchbox').fill('menulis');
	await expect(
		modal
			.locator('[data-bulk-verb]')
			.filter({ hasText: /menulis/i })
			.first()
	).toBeVisible({
		timeout: 30_000
	});
	// Curated choices work offline as before.
	await modal.getByRole('searchbox').fill('فتح');
	await expect(modal.locator('[data-choice="fiil-fataha"]')).toBeEnabled();
});

test('D-06 refuses a mismatched enrichment download and can retry', async ({ page }) => {
	let sendMismatch = true;
	await page.route('**/data/verbs-enrich-v1.json?*', async (route) => {
		if (sendMismatch) {
			// Valid schema with deliberately wrong bytes; the revision must not be mislabeled.
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify({
					schema: 1,
					attribution: 'test fixture',
					totals: { wiktionary: 0, recall: 0 },
					wk: [],
					rc: []
				})
			});
		} else await route.continue();
	});
	await page.goto('/kaidah/praktik/');
	const trigger = page
		.getByRole('region', { name: 'Contoh Arab interaktif verbal' })
		.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' });
	const modal = page.getByRole('dialog', { name: 'Cari pengganti kata' });
	await trigger.click();
	await modal.getByRole('searchbox').fill('سطر');
	await expect(modal.locator('[data-bulk-status]')).toContainText(
		'Arti Indonesia belum dapat dimuat',
		{
			timeout: 30_000
		}
	);
	const stored = await page.evaluate(
		() =>
			new Promise<unknown>((resolve, reject) => {
				const request = indexedDB.open('belajar-bahasa-arab-materi');
				request.onerror = () => reject(request.error);
				request.onsuccess = () => {
					const db = request.result;
					const get = db
						.transaction('sharaf-lexicon')
						.objectStore('sharaf-lexicon')
						.get('enrichment');
					get.onsuccess = () => {
						db.close();
						resolve(get.result);
					};
					get.onerror = () => {
						db.close();
						reject(get.error);
					};
				};
			})
	);
	expect(stored).toBeUndefined();

	sendMismatch = false;
	await page.keyboard.press('Escape');
	await trigger.click();
	await modal.getByRole('searchbox').fill('menulis');
	await expect(
		modal
			.locator('[data-bulk-verb]')
			.filter({ hasText: /menulis/i })
			.first()
	).toBeVisible({
		timeout: 30_000
	});
});

test('D-06 a G-06 reading self-assessment is an RM-05 attempt that exports and imports', async ({
	page,
	browser,
	baseURL
}) => {
	await page.goto('/kaidah/praktik/');
	const question = page.locator('details', { hasText: 'Apa kegiatan pertama dan kedua?' });
	await question.locator('summary').click();
	await question.getByRole('button', { name: 'Jawaban saya cocok' }).click();
	await expect(question.getByRole('status')).toContainText('Menurut penilaian Anda');

	await page.goto('/progres/');
	await page.getByText('Cadangan progres', { exact: true }).click();
	await expect(page.getByText('1 jawaban latihan tersimpan')).toBeVisible();
	const [download] = await Promise.all([
		page.waitForEvent('download'),
		page.getByRole('button', { name: 'Ekspor progres' }).click()
	]);
	const bytes = await readFile(await download.path());
	const backup = JSON.parse(bytes.toString());
	expect(backup.schemaVersion).toBe(2);
	expect(backup.attempts).toHaveLength(1);
	expect(backup.attempts[0]).toMatchObject({
		itemId: 'g06-reading-action-order',
		lessonId: 'lesson-u10-01',
		competencyIds: ['CB-22'],
		skill: 'structure',
		outcome: 'correct',
		selfAssessed: true
	});
	// Example choices are a convenience, not evidence: they are not exported.
	expect(Object.keys(backup).sort()).toEqual(['attempts', 'lessons', 'marks', 'schemaVersion']);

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

test('D-06 without IndexedDB every card still works and says once that choices are not saved', async ({
	page
}) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await page.addInitScript(() => {
		Object.defineProperty(window, 'indexedDB', {
			get: () => {
				throw new DOMException('Blocked', 'SecurityError');
			}
		});
	});

	await page.goto('/kaidah/');
	const card = page.locator('figure[data-inline-example="sifat-nakirah"]');
	await card.getByRole('button', { name: /Ganti Man‘ūt/ }).click();
	const modal = page.getByRole('dialog', { name: 'Pilih variasi contoh' });
	await modal.locator('[data-inline-choice="sifat-feminin"]').click();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-feminin');
	await expect(card.locator('[aria-live="polite"]')).toContainText(
		'Pilihan tidak disimpan karena penyimpanan browser tidak tersedia'
	);
	await card.getByRole('button', { name: /Ganti Man‘ūt/ }).click();
	await expect(modal.locator('[data-choice-storage]')).toContainText('tidak disimpan');
	await page.keyboard.press('Escape');
	await card.getByRole('button', { name: 'Reset contoh' }).click();
	await expect(card).toHaveAttribute('data-inline-selected', 'sifat-nakirah');

	await page.goto('/kaidah/praktik/');
	const verbal = page.getByRole('region', { name: 'Contoh Arab interaktif verbal' });
	await verbal.getByRole('button', { name: 'Ganti Fi‘il · pilih kata kerja' }).click();
	await page
		.getByRole('dialog', { name: 'Cari pengganti kata' })
		.locator('[data-choice="fiil-fataha"]')
		.click();
	await expect(verbal.locator('[data-slot="verb"]')).toContainText('فَتَحَ');
	await expect(verbal.locator('[aria-live="polite"]')).toContainText(
		'Pilihan tidak disimpan karena penyimpanan browser tidak tersedia'
	);

	const question = page.locator('details', { hasText: 'Apa kegiatan pertama dan kedua?' });
	await question.locator('summary').click();
	await question.getByRole('button', { name: 'Jawaban saya cocok' }).click();
	await expect(question.getByRole('status')).toContainText('belum tersimpan');
	expect(errors).toEqual([]);
});
