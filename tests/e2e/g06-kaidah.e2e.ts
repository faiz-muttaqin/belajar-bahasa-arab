import { expect, test, type Page } from '@playwright/test';

const OVERFLOW = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

async function noOverflow(page: Page) {
	expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);
}

test.describe('daftar kaidah without JavaScript', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('lists every kaidah with its statement and related material', async ({ page }) => {
		await page.goto('/kaidah/daftar/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'Daftar kaidah dan materi terkait'
		);
		await expect(page.locator('article[data-kaidah]')).toHaveCount(69);
		const card = page.locator('[data-kaidah="g03.idafah-jar"]');
		await expect(card.locator('[data-kaidah-statement]')).toBeVisible();
		await expect(card.getByText('Kompetensi di peta belajar')).toBeHidden();
		await card.getByText('Materi terkait').click();
		await expect(card.getByText('CB-09 · Milik: iḍāfah')).toBeVisible();
		await expect(card.getByRole('link', { name: 'Baca bagian ini di halamannya' })).toHaveAttribute(
			'href',
			/\/kaidah\/frasa\/#idafah-jar$/
		);
		await expect(page.getByText(/Mode hafalan memerlukan JavaScript/)).toBeVisible();
		await noOverflow(page);
	});

	test('the composition page shows the words and the answer as text', async ({ page }) => {
		await page.goto('/kaidah/komposisi/');
		const task = page.locator('[data-compose="kaidah-compose-frasa-idafah"]');
		await expect(task).toContainText('muḍāf lebih dulu');
		await task.getByText('Pembahasan', { exact: true }).click();
		await expect(task.locator('[lang="ar"]').filter({ hasText: 'بَابُ الْبَيْتِ' })).toBeVisible();
		await noOverflow(page);
	});
});

test.describe('hafalan kontrol', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('hides, opens and records a recall answer with the keyboard', async ({ page }) => {
		await page.goto('/kaidah/daftar/');
		const toggle = page.getByRole('button', { name: /Mode hafalan: nonaktif/ });
		await toggle.focus();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('button', { name: /Mode hafalan: aktif/ })).toHaveAttribute(
			'aria-pressed',
			'true'
		);
		const card = page.locator('[data-kaidah="g01.idafah"]');
		await expect(card.locator('[data-kaidah-statement]')).toHaveCount(0);
		await expect(card.locator('[data-kaidah-hidden]')).toBeVisible();

		const open = card.getByRole('button', { name: 'Buka isi kaidah' });
		await open.focus();
		await page.keyboard.press('Enter');
		await expect(card.locator('[data-kaidah-statement]')).toBeVisible();

		await card.getByRole('button', { name: 'Ulangi' }).click();
		await expect(card.getByRole('status')).toContainText('Tercatat: perlu diulang.');
		await expect(card.locator('[data-kaidah-statement]')).toHaveCount(0);
		await expect(card.locator('[data-kaidah-last="incorrect"]')).toBeVisible();

		await card.getByRole('button', { name: 'Buka isi kaidah' }).click();
		await card.getByRole('button', { name: 'Saya ingat' }).click();
		await expect(card.getByRole('status')).toContainText('Tercatat: ingat.');
		await expect(card.locator('[data-kaidah-last="correct"]')).toBeVisible();
		await noOverflow(page);

		// The answer survives a reload and is the newest one.
		await page.reload();
		await expect(
			page.locator('[data-kaidah="g01.idafah"] [data-kaidah-last="correct"]')
		).toBeVisible();
	});

	test('the progress page counts the recall answer in the export', async ({ page }) => {
		await page.goto('/kaidah/daftar/');
		await page.getByRole('button', { name: /Mode hafalan: nonaktif/ }).click();
		const card = page.locator('[data-kaidah="g04.nominal"]');
		await card.getByRole('button', { name: 'Buka isi kaidah' }).click();
		await card.getByRole('button', { name: 'Saya ingat' }).click();
		await expect(card.getByRole('status')).toContainText('Tercatat: ingat.');
		const attempts = await page.evaluate(
			() =>
				new Promise<{ itemId: string; skill: string }[]>((resolve, reject) => {
					const open = indexedDB.open('belajar-bahasa-arab-progres');
					open.onerror = () => reject(open.error);
					open.onsuccess = () => {
						const request = open.result
							.transaction('attempts', 'readonly')
							.objectStore('attempts')
							.getAll();
						request.onsuccess = () => {
							open.result.close();
							resolve(request.result);
						};
					};
				})
		);
		expect(attempts).toContainEqual(
			expect.objectContaining({ itemId: 'kaidah-recall-g04-nominal', skill: 'recall' })
		);
	});
});

test.describe('latihan menyusun', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('orders words with the keyboard and checks against the rule', async ({ page }) => {
		await page.goto('/kaidah/komposisi/');
		const task = page.locator('[data-compose="kaidah-compose-frasa-idafah"]');
		const pool = task.locator('[data-pool] button');
		await expect(pool).toHaveCount(2);
		await expect(task.getByRole('button', { name: 'Periksa susunan' })).toBeDisabled();

		// Wrong order first: the pool is shown reversed, so pressing in pool order is wrong.
		await pool.nth(0).focus();
		await page.keyboard.press('Enter');
		await task.locator('[data-pool] button:not([disabled])').first().focus();
		await page.keyboard.press('Enter');
		await task.getByRole('button', { name: 'Periksa susunan' }).click();
		await expect(task.locator('[data-result]')).toHaveAttribute('data-result', 'incorrect');
		await expect(task.getByText('Susunan yang diminta', { exact: true })).toBeVisible();

		await task.getByRole('button', { name: 'Coba lagi' }).click();
		await expect(task.locator('[data-answer] button')).toHaveCount(0);
		await task.locator('[data-pool] button', { hasText: 'بَابُ' }).click();
		await task.locator('[data-pool] button', { hasText: 'الْبَيْتِ' }).click();
		await task.getByRole('button', { name: 'Periksa susunan' }).click();
		await expect(task.locator('[data-result]')).toHaveAttribute('data-result', 'correct');
		await noOverflow(page);
	});

	test('records the answer as an attempt that survives a reload', async ({ page }) => {
		await page.goto('/kaidah/komposisi/');
		const task = page.locator('[data-compose="kaidah-compose-kalimat-verbal"]');
		// The pool is shown as الطَّالِبُ, كَتَبَ, الدَّرْسَ; the rule order is verb, agent, object.
		const pool = task.locator('[data-pool] button');
		for (const index of [1, 0, 2]) await pool.nth(index).click();
		await task.getByRole('button', { name: 'Periksa susunan' }).click();
		await expect(task.locator('[data-result]')).toHaveAttribute('data-result', 'correct');
		await expect(task.getByText(/Tingkat bukti/)).toBeVisible();
		const stored = await page.evaluate(
			() =>
				new Promise<{ itemId: string; outcome: string }[]>((resolve, reject) => {
					const open = indexedDB.open('belajar-bahasa-arab-progres');
					open.onerror = () => reject(open.error);
					open.onsuccess = () => {
						const request = open.result
							.transaction('attempts', 'readonly')
							.objectStore('attempts')
							.getAll();
						request.onsuccess = () => {
							open.result.close();
							resolve(request.result);
						};
					};
				})
		);
		expect(stored).toContainEqual(
			expect.objectContaining({ itemId: 'kaidah-compose-kalimat-verbal', outcome: 'correct' })
		);
	});

	test('the paragraph step locks the choice and explains it', async ({ page }) => {
		await page.goto('/kaidah/komposisi/');
		const task = page.locator('[data-compose="kaidah-compose-paragraf-silah"]');
		await task.locator('[data-choice="conditions.if-study"]').click();
		await expect(task.locator('[data-result]')).toHaveAttribute('data-result', 'incorrect');
		await expect(task.locator('[data-choice]').first()).toBeDisabled();
		await expect(task.getByText('Pembahasan', { exact: true })).toBeVisible();
		await expect(task.locator('details[open]')).toContainText('الَّذِي');
		await noOverflow(page);
	});
});

test.describe('kaidah di pencarian', () => {
	test('finds a kaidah by a transliteration without marks and opens its section', async ({
		page
	}) => {
		const download = page.waitForResponse(
			(response) => response.url().includes('/data/materi.json') && response.ok()
		);
		await page.goto('/cari/?jenis=kaidah&q=idafah');
		await download;
		await expect(page.getByLabel('Jenis materi')).toHaveValue('kaidah');
		const result = page.getByRole('link', { name: /Iḍāfah/ }).first();
		await expect(result).toBeVisible();
		await expect(result).toContainText('Kaidah');
		await result.click();
		await expect(page).toHaveURL(/\/kaidah\/.*#/);
	});
});

test('the praktik and kaidah pages link to the new pages', async ({ page }) => {
	await page.goto('/kaidah/praktik/');
	await page.getByRole('link', { name: /Daftar kaidah dan hafalan/ }).click();
	await expect(page).toHaveURL(/\/kaidah\/daftar\/$/);
	await page.goBack();
	await page.getByRole('link', { name: /Latihan menyusun/ }).click();
	await expect(page).toHaveURL(/\/kaidah\/komposisi\/$/);
	await page.goBack();
	await expect(page).toHaveURL(/\/kaidah\/praktik\/$/);
});
