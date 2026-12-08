import { readFile } from 'node:fs/promises';
import { expect, test, type Page, type Route } from '@playwright/test';

/**
 * Pages through a synthetic wide index (46 fake lemmas match `ك`, 20 per page). The fixture is
 * built by scripts/build-dictionary-e2e-fixture.ts, kept outside static/ and never published.
 */
const fixtureDir = 'tests/e2e/.generated/dictionary-wide';

async function serveWideIndex(
	page: Page,
	state: { failing: boolean; requests: string[] },
	dir = fixtureDir
) {
	await page.route('**/data/dictionary-generated/**', async (route: Route) => {
		const name = new URL(route.request().url()).pathname.split('/').pop()!;
		state.requests.push(name);
		if (state.failing) return route.abort('internetdisconnected');
		await route.fulfill({
			contentType: 'application/json',
			body: await readFile(dir + '/' + name, 'utf8')
		});
	});
}

test('a broad query shows the first page and loads the rest from a keyboard-reachable button', async ({
	page
}) => {
	const state = { failing: false, requests: [] as string[] };
	await serveWideIndex(page, state);
	await page.goto('/sharaf/kamus/');
	await page.getByRole('searchbox').fill('ك');
	await expect(page.getByRole('heading', { name: '20 lema pertama' })).toBeVisible();
	await expect(page.locator('#dictionary-status')).toContainText('Mungkin masih ada hasil lain');
	await expect(page.getByRole('article')).toHaveCount(20);
	// 12 shards exist; the first page must not download them all.
	const shardRequests = () =>
		state.requests.filter((name) => /^e2e0e2e0e2e0e2e0e2e0e2e0-\d+\.json$/.test(name));
	expect(shardRequests().length).toBeLessThanOrEqual(6);

	// Keyboard only: from the search box, Tab through the filters to the next-page button.
	await page.getByRole('searchbox').focus();
	const next = page.getByRole('button', { name: 'Muat hasil berikutnya' });
	for (let i = 0; i < 40 && !(await next.evaluate((el) => el === document.activeElement)); i++)
		await page.keyboard.press('Tab');
	await expect(next).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('heading', { name: '40 lema pertama' })).toBeVisible();
	// Focus moves to the first new result so keyboard and screen reader users keep their place.
	await expect(page.getByRole('article').nth(20)).toBeFocused();

	await page.getByRole('button', { name: 'Muat hasil berikutnya' }).focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('heading', { name: '46 lema', exact: true })).toBeVisible();
	await expect(page.getByRole('article')).toHaveCount(46);
	await expect(page.getByRole('button', { name: 'Muat hasil berikutnya' })).toHaveCount(0);
	await expect(page.locator('#dictionary-status')).toContainText('Semua hasil');
	await expect(page.getByRole('article').nth(40)).toBeFocused();
	// Every shard was requested at most once across all three pages.
	expect(new Set(shardRequests()).size).toBe(shardRequests().length);
});

test('a narrow query on the wide index needs no paging and finds the one match', async ({
	page
}) => {
	const state = { failing: false, requests: [] as string[] };
	await serveWideIndex(page, state);
	await page.goto('/sharaf/kamus/');
	await page.getByRole('searchbox').fill('zzunik');
	await expect(page.getByRole('heading', { name: '1 lema', exact: true })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Muat hasil berikutnya' })).toHaveCount(0);
	expect(
		state.requests.filter((name) => /-\d+\.json$/.test(name) && !name.includes('-ix-'))
	).toHaveLength(1);
});

test('losing the connection keeps shown results and offers a retry that resumes', async ({
	page,
	context
}) => {
	const state = { failing: false, requests: [] as string[] };
	await serveWideIndex(page, state);
	await page.goto('/sharaf/kamus/');
	await page.getByRole('searchbox').fill('ك');
	await expect(page.getByRole('heading', { name: '20 lema pertama' })).toBeVisible();

	await context.setOffline(true);
	state.failing = true;
	await page.getByRole('button', { name: 'Muat hasil berikutnya' }).click();
	await expect(page.locator('#dictionary-status')).toContainText('koneksi internet');
	await expect(page.locator('#dictionary-status')).toContainText('tetap ada');
	await expect(page.getByRole('article')).toHaveCount(20);
	await expect(page.getByRole('button', { name: 'Coba lagi' })).toBeVisible();

	await context.setOffline(false);
	state.failing = false;
	await page.getByRole('button', { name: 'Coba lagi' }).click();
	await expect(page.getByRole('heading', { name: '40 lema pertama' })).toBeVisible();
	await expect(page.getByRole('article')).toHaveCount(40);
	await expect(page.getByRole('button', { name: 'Coba lagi' })).toHaveCount(0);
});

test('a first search that fails offline falls back to the pilot and recovers on retry', async ({
	page,
	context
}) => {
	const state = { failing: true, requests: [] as string[] };
	await serveWideIndex(page, state);
	await page.goto('/sharaf/kamus/');
	await context.setOffline(true);
	await page.getByRole('searchbox').fill('kantor');
	await expect(page.locator('#dictionary-status')).toContainText('koneksi internet');
	await expect(page.locator('#dictionary-status')).toContainText('lema pilot');
	// The pilot is still searchable from the page itself.
	await expect(page.locator('#maktab')).toContainText('kantor');
	await expect(page.getByRole('button', { name: 'Coba lagi' })).toBeVisible();

	await context.setOffline(false);
	state.failing = false;
	await page.getByRole('button', { name: 'Coba lagi' }).click();
	// The fixture index holds fake lemmas only, so a real query now finds nothing.
	await expect(page.locator('#dictionary-status')).toContainText('Semua hasil');
	await expect(page.getByText('Tidak ada lema yang cocok')).toBeVisible();
});

test('without JavaScript the pilot is readable and the page says search needs JavaScript', async ({
	browser
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	try {
		const page = await context.newPage();
		await page.goto('/sharaf/kamus/');
		// Playwright's text locators skip <noscript>, so read the served markup.
		expect(await page.content()).toContain('Pencarian memerlukan JavaScript');
		await expect(page.getByRole('heading', { name: '5 lema', exact: true })).toBeVisible();
		await expect(page.locator('#maktab')).toContainText('kantor');
		await expect(page.getByRole('button', { name: 'Muat hasil berikutnya' })).toHaveCount(0);
	} finally {
		await context.close();
	}
});

test('the generated pilot index is a tiny manifest plus buckets, and shards load only after a search', async ({
	page
}) => {
	const requests: string[] = [];
	page.on('request', (request) => {
		if (request.url().includes('/dictionary-generated/')) requests.push(request.url());
	});
	await page.goto('/sharaf/kamus/');
	expect(requests).toEqual([]);
	const manifest = await page.evaluate(async () => {
		const response = await fetch('/data/dictionary-generated/manifest-v2.json');
		return { ok: response.ok, text: await response.text() };
	});
	expect(manifest.ok).toBe(true);
	expect(manifest.text.length).toBeLessThan(256);
	expect(JSON.parse(manifest.text)).toMatchObject({ schema: 2, total: 5 });
});

test('a search paused at the shard limit with no result yet never says nothing matched', async ({
	page
}) => {
	const state = { failing: false, requests: [] as string[] };
	await serveWideIndex(page, state, 'tests/e2e/.generated/dictionary-crowded');
	await page.goto('/sharaf/kamus/');
	await page.getByRole('searchbox').fill('antor');
	await expect(page.getByRole('heading', { name: 'Belum ada lema yang ditemukan' })).toBeVisible();
	await expect(page.locator('#dictionary-status')).toContainText('Pencarian belum selesai');
	await expect(page.getByText('Tidak ada lema yang cocok')).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Lanjutkan pencarian' })).toBeVisible();
	await expect(page.getByRole('article')).toHaveCount(0);

	await page.getByRole('button', { name: 'Lanjutkan pencarian' }).click();
	await expect(page.getByRole('heading', { name: '1 lema', exact: true })).toBeVisible();
	await expect(page.getByRole('article')).toHaveCount(1);
	await expect(page.locator('#dictionary-status')).toContainText('Semua hasil');
});
