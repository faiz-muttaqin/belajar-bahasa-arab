import { expect, test, type Route } from '@playwright/test';

/** Loading, failure and retry states of the two places that read the compact root files. */

// The service worker would answer these requests from its precache and bypass the mocked routes.
test.use({ serviceWorkers: 'block' });

/** Holds a request until `release()`; lets a test look at the loading state. */
function hold(page: import('@playwright/test').Page, pattern: string) {
	let release!: () => void;
	const released = new Promise<void>((resolve) => (release = resolve));
	void page.route(pattern, async (route: Route) => {
		await released;
		await route.continue();
	});
	return release;
}

test.describe('/cari/ root results', () => {
	const url = '/cari/?jenis=akar&q=%D8%BA%D9%81%D8%B1';

	test('shows a loading state instead of "0 hasil" until the root file arrives', async ({
		page
	}) => {
		const release = hold(page, '**/data/akar/search.json');
		await page.goto(url);
		await expect(page.getByText('Hasil keluarga akar sedang dimuat')).toBeVisible();
		await expect(page.getByText('0 hasil')).toHaveCount(0);
		await expect(page.getByText('Coba kata yang lebih pendek')).toHaveCount(0);
		release();
		await expect(page.getByRole('link', { name: /Keluarga akar/ }).first()).toHaveAttribute(
			'href',
			/\/akar\/ghfr\/$/
		);
		await expect(page.getByText('Hasil keluarga akar sedang dimuat')).toHaveCount(0);
	});

	test('says so when the root file cannot be read and recovers with "Coba lagi"', async ({
		page
	}) => {
		let failing = true;
		await page.route('**/data/akar/search.json', (route) =>
			failing ? route.abort('failed') : route.continue()
		);
		await page.goto(url);
		await expect(page.getByText('Hasil keluarga akar belum bisa dimuat')).toBeVisible();
		await expect(page.getByText('0 hasil')).toHaveCount(0);
		failing = false;
		// The catalogue has its own "Coba lagi" only on error; this one belongs to the root results.
		await page.getByRole('button', { name: 'Coba lagi memuat hasil keluarga akar' }).click();
		await expect(page.getByRole('link', { name: /Keluarga akar/ }).first()).toHaveAttribute(
			'href',
			/\/akar\/ghfr\/$/
		);
		await expect(page.getByText('Hasil keluarga akar belum bisa dimuat')).toHaveCount(0);
	});

	test('with the default kind and no query, no root message is shown', async ({ page }) => {
		const release = hold(page, '**/data/akar/search.json');
		await page.goto('/cari/');
		await expect(page.getByLabel('Kata atau frasa')).toBeVisible();
		await expect(page.getByText('Hasil keluarga akar')).toHaveCount(0);
		release();
	});

	test('other kinds are not held back while the root file is still loading', async ({ page }) => {
		const release = hold(page, '**/data/akar/search.json');
		await page.goto('/cari/?jenis=lesson&q=salam');
		await expect(page.getByText('hasil', { exact: false }).first()).toBeVisible();
		await expect(page.getByText('Hasil keluarga akar sedang dimuat')).toHaveCount(0);
		release();
	});
});

test.describe('"Keluarga kata" card states', () => {
	async function openGhafara(page: import('@playwright/test').Page) {
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
	}

	test('reserves space and says it is loading once the root is known to be curated', async ({
		page
	}) => {
		const release = hold(page, '**/data/akar/ghfr.json');
		await openGhafara(page);
		const loading = page.getByRole('dialog').getByText('Memuat keluarga kata');
		await expect(loading).toBeVisible();
		const placeholder = page.getByRole('dialog').locator('section[aria-busy="true"]');
		const reserved = (await placeholder.boundingBox())!.height;
		expect(reserved).toBeGreaterThanOrEqual(200);
		release();
		const card = page.getByRole('dialog').locator('[data-root-family-card="ghfr"]');
		await expect(card).toBeVisible();
		await expect(loading).toHaveCount(0);
		expect((await card.boundingBox())!.height).toBeGreaterThanOrEqual(reserved - 1);
	});

	test('a failed card read shows a line and retries on "Coba lagi"', async ({ page }) => {
		let failing = true;
		await page.route('**/data/akar/ghfr.json', (route) =>
			failing ? route.abort('failed') : route.continue()
		);
		await openGhafara(page);
		await expect(
			page.getByRole('dialog').getByText('Keluarga kata belum bisa dimuat')
		).toBeVisible();
		failing = false;
		await page
			.getByRole('dialog')
			.getByRole('button', { name: 'Coba lagi memuat keluarga kata' })
			.click();
		await expect(page.getByRole('dialog').locator('[data-root-family-card="ghfr"]')).toBeVisible();
	});

	test('a root that is not curated, or an unreadable map, adds no text and no space', async ({
		page
	}) => {
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /جَذَبَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.waitForLoadState('networkidle');
		await expect(page.getByRole('dialog').getByText(/keluarga kata/i)).toHaveCount(0);

		await page.keyboard.press('Escape');
		await page.route('**/data/akar/roots.json', (route) => route.abort('failed'));
		await page.reload();
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.waitForLoadState('networkidle');
		await expect(page.getByRole('dialog').getByText(/keluarga kata/i)).toHaveCount(0);
	});
});
