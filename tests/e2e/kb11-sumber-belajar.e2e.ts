import { expect, test } from '@playwright/test';

test('filter katalog KB-11 bekerja dari kartu jenjang dan URL yang bisa dibagikan', async ({
	page
}) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto('/belajar/');
	await page.locator('#jenjang-l3').getByText('Pendamping eksternal (tautan saja)').click();
	await page.getByRole('link', { name: 'Sumber belajar L3', exact: true }).click();
	await expect(page).toHaveURL(/\/belajar\/sumber\/\?jenjang=L3$/);
	await expect(page.getByRole('combobox', { name: 'Jenjang', exact: true })).toHaveValue('L3');
	await expect(page.getByRole('heading', { name: 'Bahasa Arab MTs Kelas VIII' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Perguruan Tinggi' })).toHaveCount(0);
	await expect(page.getByRole('link', { name: 'Buka episode angka' })).toHaveAttribute(
		'href',
		'https://www.youtube.com/watch?v=205EZZ7os-U'
	);

	await page.getByLabel('Jenis sumber').selectOption('buku');
	const topic = page.getByLabel('Topik atau judul');
	await topic.fill('السَّاعَة');
	await topic.press('Enter');
	await expect(page.getByRole('status')).toHaveText('1 sumber');
	await expect(page.getByRole('heading', { name: 'YouTube' })).toHaveCount(0);
	const filteredUrl = page.url();
	await page.reload();
	await expect(page).toHaveURL(filteredUrl);
	await expect(topic).toHaveValue('السَّاعَة');
	await expect(page.getByRole('status')).toHaveText('1 sumber');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

	await topic.fill('belum-ada-topik-ini');
	await topic.press('Enter');
	await expect(page.getByText('Belum ada sumber yang cocok.')).toBeVisible();
	await page.goBack();
	await expect(page.getByRole('status')).toHaveText('1 sumber');
	await page.getByRole('link', { name: 'Hapus filter' }).click();
	await expect(page.getByRole('heading', { name: 'Perguruan Tinggi' })).toBeVisible();
});

test('katalog dan pelajaran L3 serta L6 punya tautan dua arah tanpa JavaScript', async ({
	browser
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	try {
		const page = await context.newPage();
		await page.goto('/belajar/');
		await page.getByRole('link', { name: 'Sumber belajar', exact: true }).click();
		await expect(page).toHaveTitle('Sumber belajar · Belajar Bahasa Arab');
		await expect(page.getByRole('heading', { name: 'YouTube', exact: true })).toBeVisible();
		const book = page.getByRole('region', { name: 'Buku Madrasah' });
		await book.getByRole('link', { name: 'Baca angka, jam, hari dan bulan' }).click();
		const related = page.getByRole('region', { name: 'Sumber terkait' });
		await expect(related.getByRole('link', { name: /Santri Nabawi/ })).toBeVisible();
		await related.getByRole('link', { name: 'Bahasa Arab MTs Kelas VIII' }).click();
		await expect(page).toHaveURL(/#sumber-buku-kemenag-mts-viii-2020$/u);
		const college = page.getByRole('region', { name: 'Perguruan Tinggi' });
		await college.getByRole('link', { name: /Bentuk bertambah/ }).click();
		await expect(page).toHaveURL(/\/belajar\/fawaid-al-mazid\/$/u);
		await related.getByRole('link', { name: 'Sharaf', exact: true }).click();
		await expect(page).toHaveURL(/#sumber-uin-jakarta-tarjamah-sharaf$/u);
	} finally {
		await context.close();
	}
});
