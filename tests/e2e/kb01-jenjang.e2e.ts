import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

/** Every run of Arabic letters inside the scope sits in an element with lang="ar" and dir="rtl". */
async function arabicOutsideLangAr(page: Page, selector: string) {
	return page.evaluate((scope) => {
		const root = document.querySelector(scope);
		if (!root) return ['scope missing'];
		const bad: string[] = [];
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			const text = node.textContent ?? '';
			if (!/\p{Script=Arabic}/u.test(text)) continue;
			const holder = node.parentElement?.closest('[lang]');
			if (holder?.getAttribute('lang') !== 'ar' || holder.getAttribute('dir') !== 'rtl')
				bad.push(text.trim().slice(0, 40));
		}
		return bad;
	}, selector);
}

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
			// KB-02 filled L3 with the numbers, time, days and months step.
			await expect(l3.locator('[data-jenjang-empty="L3"]')).toHaveCount(0);
			await expect(
				page.locator('[data-jenjang-card="L8"]').locator('[data-jenjang-empty="L8"]')
			).toContainText('KB-08');
			await expect(page.locator('[data-jenjang-card="L9"]')).toContainText('tidak diusulkan');
			// Checkpoints sit in a native disclosure that works without JavaScript.
			const l1 = page.locator('[data-jenjang-card="L1"]');
			await l1.getByText('Isi, titik cek, jam dan langkah', { exact: true }).click();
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
			await expect(page.locator('[data-stage-jenjang="stage-4"]')).toContainText(
				'satu tahap dapat mencakup beberapa jenjang'
			);
			// Steps that leave their stage's level carry a visible note.
			await expect(page.locator('#step-u9-06 [data-jenjang-note]')).toContainText('L2');
			await expect(page.locator('#step-u4 [data-jenjang-note]')).toContainText('ḍamīr munfaṣil');
			expect(await arabicOutsideLangAr(page, '[data-jenjang-overview]')).toEqual([]);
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
			// Arabic in kaidah titles (ruba‘i, tamyiz numbers) and notes is tagged lang="ar" dir="rtl".
			expect(await arabicOutsideLangAr(page, '[data-kaidah-jenjang]')).toEqual([]);
			await expect(
				page.locator('[data-kaidah-link="g02.ruba-i-mujarrad"] [lang="ar"]')
			).toHaveCount(1);
			await expect(page.locator('[data-kaidah-note="g03.jumlah-dan-gender"]')).toContainText('L5');
			await page.locator('[data-kaidah-link="g04.verbal"]').click();
			await expect(page).toHaveURL(/\/kaidah\/kalimat\/#verbal$/);
			await expect(page.locator('#verbal')).toBeVisible();
		});
	});
}

test.describe('KB-01 phone width', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });

	test('the level overview sits below the roadmap and stays short', async ({ page }) => {
		await page.goto('/belajar/');
		const geometry = await page.evaluate(() => {
			const stage = document.querySelector('[data-roadmap-stage]')!.getBoundingClientRect();
			const overview = document.querySelector('[data-jenjang-overview]')!.getBoundingClientRect();
			return {
				stageTop: stage.top + scrollY,
				overviewTop: overview.top + scrollY,
				height: overview.height
			};
		});
		expect(geometry.overviewTop).toBeGreaterThan(geometry.stageTop);
		// Budget = measured height plus about 10 percent. Measured 11 December 2026 at 320 px, without
		// JavaScript, after KB-09 added the companion disclosures and the listening gap: 6355 px.
		// 6355 * 1.1 is about 6990, rounded up to 7000. Re-measure and adjust if the overview grows.
		expect(geometry.height, 'overview height at 320px').toBeLessThan(7000);
		await page.getByRole('link', { name: 'Lihat jenjang L0 sampai L9' }).click();
		await expect(page).toHaveURL(/#jenjang$/);
		await expect(page.locator('#jenjang')).toBeInViewport();
	});
});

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

test.describe('KB-09 pendamping eksternal', () => {
	test('the static HTML of /belajar/ carries every companion link with noopener noreferrer', async () => {
		const html = await readFile('build/belajar/index.html', 'utf8');
		const companionLinks = [...html.matchAll(/data-companion="([^"]+)"/g)].map((match) => match[1]);
		// Eighteen level companions and two listening companions; L8 has none.
		expect(companionLinks).toHaveLength(20);
		expect(new Set(companionLinks).size).toBe(20);
		expect(html).toContain(
			'href="https://www.youtube.com/playlist?list=PL_hA9XP6XajX248MhA0iprRuPBye8lMpU"'
		);
		const external = [
			...html.matchAll(/<a [^>]*href="https:\/\/www\.youtube\.com\/[^"]*"[^>]*>/g)
		].map((match) => match[0]);
		expect(external.length).toBeGreaterThanOrEqual(20);
		for (const tag of external) expect(tag, tag).toContain('rel="noopener noreferrer"');
		expect(html).toContain('Belum ada pendamping terverifikasi');
		expect(html).toContain('Celah: menyimak');
		expect(html).toContain('belum ditinjau ustadz');
	});
});

for (const width of [320, 1280]) {
	test.describe(`KB-09 companions without JavaScript at ${width}px`, () => {
		test.use({ javaScriptEnabled: false, viewport: { width, height: 900 } });

		test('each level shows its companion links, and L8 shows the gap note', async ({ page }) => {
			await page.goto('/belajar/');
			await expect(page.locator('a[data-companion]')).toHaveCount(20);
			const l3 = page.locator('[data-jenjang-card="L3"]');
			await l3.getByText('Pendamping eksternal (tautan saja)', { exact: true }).click();
			const link = l3.locator('a[data-companion="l3-takallam-1"]');
			await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
			await expect(link).toHaveAttribute(
				'href',
				/youtube\.com\/playlist\?list=PLmW55tj4-ikBMr9piSPnZOvbUEFA2Kb3g$/
			);
			await expect(link).toContainText('diperiksa 10 Desember 2026');
			await expect(link).toContainText('membuka YouTube');
			await expect(link).toContainText('belum ditinjau ustadz');
			const l8 = page.locator('[data-jenjang-card="L8"]');
			await l8.getByText('Pendamping eksternal (tautan saja)', { exact: true }).click();
			await expect(l8.locator('[data-companion-note="L8"]')).toContainText(
				'Belum ada pendamping terverifikasi'
			);
			await expect(l8.locator('a[data-companion]')).toHaveCount(0);
			await noOverflow(page);
		});

		test('the listening gap links to two Arabic companions', async ({ page }) => {
			await page.goto('/belajar/#celah-menyimak');
			const gap = page.locator('[data-listening-gap]');
			await expect(gap.locator('a[data-companion]')).toHaveCount(2);
			await expect(gap).toContainText('belum ada yang berbahasa Indonesia atau ditinjau');
			await expect(gap.locator('a').first()).toHaveAttribute('rel', 'noopener noreferrer');
			await noOverflow(page);
		});
	});
}
