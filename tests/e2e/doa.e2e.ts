import { expect, test } from '@playwright/test';

test.describe('DZ-04 /doa/ without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });

	test('shows readings with dalil, source grade, draft label and no audio', async ({ page }) => {
		await page.goto('/belajar/');
		await page.getByRole('link', { name: 'Doa harian dan dzikir berdalil' }).click();
		await expect(page).toHaveURL(/\/doa\/$/);
		await expect(
			page.getByRole('heading', { name: 'Doa harian dan dzikir berdalil', level: 1 })
		).toBeVisible();
		await expect(page.getByText(/Draf bersumber · menunggu tinjauan ustadz/)).toBeVisible();
		await expect(page.locator('audio')).toHaveCount(0);
		await expect(page.locator('section[id][aria-labelledby$="-judul"]')).toHaveCount(4);
		await expect(page.locator('article')).toHaveCount(33);

		const wake = page.locator('li#doa-bangun-tidur');
		await expect(wake.locator('p[lang="ar"][dir="rtl"]')).toContainText('أَحْيَانَا');
		await expect(wake.getByRole('link', { name: 'Shahih al-Bukhari 6324' })).toHaveAttribute(
			'href',
			'https://sunnah.com/bukhari:6324'
		);
		await expect(wake).toContainText('derajat belum dicatat');

		const sleep = page.locator('li#doa-syukur-sebelum-tidur');
		await expect(sleep).toContainText('derajat menurut sumber: Al-Albani: Sahih');

		const masjid = page.locator('li#doa-masuk-masjid');
		await expect(masjid.getByRole('link', { name: 'Shahih Muslim 713a' })).toHaveAttribute(
			'href',
			'https://sunnah.com/muslim:713a'
		);

		const ikhlas = page.locator('li#dzikir-al-ikhlas');
		await expect(ikhlas.getByRole('link', { name: 'QS 112:1–4' })).toHaveAttribute(
			'href',
			'https://tanzil.net/#112:1'
		);

		// Native disclosure works without JavaScript and links the existing root family.
		await page.locator('li#doa-keluar-kamar-kecil summary').click();
		await expect(
			page.locator('li#doa-keluar-kamar-kecil').getByRole('link', { name: 'keluarga akar' })
		).toHaveAttribute('href', /\/akar\/ghfr\/$/);
		await page.locator('li#doa-masuk-kamar-kecil summary').click();
		await expect(page.locator('li#doa-masuk-kamar-kecil')).toContainText('menunggu DZ-03');

		await expect(page.locator('#sumber')).toContainText('Tanzil Project');
		await expect(page.locator('#sumber')).toContainText('tidak ada teks');
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
			375
		);
	});

	test('states no merit and no hadith grade beyond the source', async ({ page }) => {
		await page.goto('/doa/');
		const text = (await page.locator('article').allInnerTexts()).join(' ').toLowerCase();
		for (const word of ['keutamaan', 'pahala', 'fadilah', 'dijamin', 'surga'])
			expect(text.includes(word), word).toBe(false);
	});
});

test('DZ-05 practice checks a choice and explains the word', async ({ page }) => {
	await page.goto('/doa/latihan/#latihan');
	await expect(page).toHaveTitle(/Latihan makna kata dzikir/);
	await expect(page.getByText(/Draf bersumber/)).toBeVisible();
	const quiz = page.getByRole('region', { name: 'Latihan makna' });
	await quiz.getByRole('radio', { name: 'Segala syukur', exact: true }).check();
	await quiz.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(quiz.getByText('Belum tepat. Segala puji.')).toBeVisible();
});
