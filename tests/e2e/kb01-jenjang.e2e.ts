import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

const overflow = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
async function noOverflow(page: Page) {
	expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0);
}

test('KB-01 prerenders the level layer in the static HTML of /belajar/ and /kaidah/', async () => {
	const belajar = await readFile('build/belajar/index.html', 'utf8');
	expect([...belajar.matchAll(/data-jenjang-card="(L\d)"/g)].map((m) => m[1])).toEqual([
		'L0',
		'L1',
		'L2',
		'L3',
		'L4',
		'L5',
		'L6',
		'L7',
		'L8',
		'L9'
	]);
	// Every one of the 27 steps carries a level badge.
	const steps = [...belajar.matchAll(/data-roadmap-step="([^"]+)"/g)].length;
	expect(steps).toBeGreaterThan(0);
	expect([...belajar.matchAll(/data-jenjang="L\d"/g)].length).toBeGreaterThanOrEqual(steps);
	expect(belajar).toContain('asumsi penyusun');
	const kaidah = await readFile('build/kaidah/index.html', 'utf8');
	expect(kaidah).toContain('data-kaidah-jenjang');
	expect([...kaidah.matchAll(/data-kaidah-link="/g)].length).toBeGreaterThanOrEqual(60);
});

for (const width of [320, 375, 1280]) {
	test.describe(`KB-01 without JavaScript at ${width}px`, () => {
		test.use({ javaScriptEnabled: false, viewport: { width, height: 900 } });

		test('/belajar/ lists L0 to L9 with checkpoints, hours and the gaps', async ({ page }) => {
			await page.goto('/belajar/');
			await expect(page.locator('[data-jenjang-card]')).toHaveCount(10);
			const l3 = page.locator('[data-jenjang-card="L3"]');
			await expect(l3.getByRole('heading', { name: 'Angka, waktu dan rutinitas' })).toBeVisible();
			await expect(l3.locator('[data-jenjang-empty="L3"]')).toContainText('KB-02');
			await expect(page.locator('[data-jenjang-card="L9"]')).toContainText('tidak diusulkan');
			// Checkpoints sit in a native disclosure that works without JavaScript.
			const l1 = page.locator('[data-jenjang-card="L1"]');
			await l1.getByText('Isi dan titik cek', { exact: true }).click();
			await expect(l1.getByText('Titik cek usulan')).toBeVisible();
			await expect(l1).toContainText('30 sampai 50 jam');
			await noOverflow(page);
		});

		test('each step shows its level and links to the level summary', async ({ page }) => {
			await page.goto('/belajar/');
			const step = page.locator('#step-u5');
			const badge = step.locator('[data-jenjang]');
			await expect(badge).toHaveText(/Jenjang L2 · Frasa dan milik/);
			await badge.click();
			await expect(page).toHaveURL(/\/belajar\/#jenjang-l2$/);
			await expect(page.locator('#jenjang-l2')).toBeInViewport();
			await expect(page.locator('[data-stage-jenjang="stage-4"]')).toContainText('L2 sampai L6');
		});

		test('/kaidah/ groups every kaidah by level and links to its section', async ({ page }) => {
			await page.goto('/kaidah/');
			const links = page.locator('[data-kaidah-link]');
			expect(await links.count()).toBeGreaterThanOrEqual(60);
			await expect(page.locator('[data-kaidah-level="L1"]')).toBeVisible();
			await expect(page.locator('[data-kaidah-level="L0"]')).toHaveCount(0);
			await expect(page.locator('[data-kaidah-link="g04.verbal"]')).toHaveAttribute(
				'href',
				/\/kaidah\/kalimat\/#verbal$/
			);
			// The G-01 sections carry a level badge.
			await expect(page.locator('#idafah [data-jenjang]')).toHaveText(/Jenjang L2/);
			await noOverflow(page);
			await page.locator('[data-kaidah-link="g04.verbal"]').click();
			await expect(page).toHaveURL(/\/kaidah\/kalimat\/#verbal$/);
			await expect(page.locator('#verbal')).toBeVisible();
		});
	});
}

test.describe('KB-01 with JavaScript', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('keyboard reaches a level badge and the roadmap keeps working', async ({ page }) => {
		await page.goto('/belajar/');
		const badge = page.locator('#step-u4 [data-jenjang]');
		await badge.focus();
		await expect(badge).toBeFocused();
		await page.keyboard.press('Enter');
		await expect(page).toHaveURL(/#jenjang-l2$/);
		await page.goBack();
		await expect(page.locator('[data-roadmap-step]').first()).toBeVisible();
		await noOverflow(page);
	});

	test('the level list on /kaidah/ opens a section from the keyboard', async ({ page }) => {
		await page.goto('/kaidah/');
		const link = page.locator('[data-kaidah-link="g05.relative-clauses"]');
		await link.focus();
		await page.keyboard.press('Enter');
		await expect(page).toHaveURL(/\/kaidah\/klausa\/#relative-clauses$/);
		await page.goBack();
		await expect(page).toHaveURL(/\/kaidah\/$/);
	});
});
