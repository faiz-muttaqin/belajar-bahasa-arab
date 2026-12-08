import { expect, test } from '@playwright/test';

const READING_IDS = [
	'pengumuman-perpustakaan',
	'petunjuk-perpustakaan',
	'formulir-pendaftaran-kursus',
	'jadwal-kuliah',
	'surat-permohonan-janji',
	'berita-penutupan-jalan',
	'pemberitahuan-jadwal-ujian',
	'lowongan-layanan-pelanggan'
];

test('formal readings are linked from the learning map and show text, questions and i‘rāb notes', async ({
	page
}) => {
	await page.goto('/belajar/');
	await page.getByRole('link', { name: /Bacaan dokumen formal/ }).click();
	await expect(page).toHaveURL(/\/belajar\/bacaan-dokumen\/$/);
	await expect(
		page.getByRole('heading', { name: 'Bacaan dokumen formal', level: 1 })
	).toBeVisible();
	await expect(page.locator('section[id][aria-labelledby$="-judul"]')).toHaveCount(
		READING_IDS.length
	);
	for (const id of READING_IDS) await expect(page.locator(`section#${id}`)).toBeVisible();

	const jadwal = page.locator('section#jadwal-kuliah');
	await expect(jadwal).toContainText('Draf');
	await expect(jadwal.locator('[id^="jadwal-kuliah-baris-"]')).toHaveCount(5);
	await jadwal.locator('#jadwal-kuliah-q4 summary').click();
	await expect(jadwal.locator('#jadwal-kuliah-q4')).toContainText('Penafian');
	await jadwal.locator('details', { hasText: 'Catatan i‘rāb' }).locator('summary').click();
	await expect(jadwal.locator('#jadwal-kuliah-irab-n2')).toContainText('nā’ib al-fā‘il');
	await expect(jadwal.locator('#jadwal-kuliah-irab-n2 a').first()).toHaveAttribute(
		'href',
		/wikisource\.org/
	);
});

test('a gloss links to an existing vocabulary entry, a root family or a dictionary page', async ({
	page
}) => {
	await page.goto('/belajar/bacaan-dokumen/');
	const section = page.locator('section#pengumuman-perpustakaan');
	await section.locator('details', { hasText: 'Kata kunci' }).locator('summary').click();
	await expect(section.locator('a[href*="/kosakata/#kata-msa-jamiah"]').first()).toBeVisible();
	await expect(section.locator('a[href$="/akar/fth/"]').first()).toBeVisible();
	await expect(section.locator('a[href^="https://en.wiktionary.org/wiki/"]').first()).toBeVisible();
});

test.describe('static-first formal readings', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('renders right-to-left voweled text, answers and notes without scripts and fits 375 px', async ({
		page
	}) => {
		await page.goto('/belajar/bacaan-dokumen/');
		await expect(page.locator('html')).toHaveAttribute('lang', 'id');
		await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
		for (const id of READING_IDS) await expect(page.locator(`section#${id}`)).toHaveCount(1);

		const first = page.locator('#pengumuman-perpustakaan-baris-1 p');
		await expect(first).toHaveAttribute('lang', 'ar');
		await expect(first).toHaveAttribute('dir', 'rtl');
		await expect(first).toContainText('تُعْلِنُ إِدَارَةُ الْجَامِعَةِ');

		const lines = await page
			.locator('section ol > li[id*="-baris-"] [lang="ar"]')
			.allTextContents();
		expect(lines.length).toBeGreaterThanOrEqual(40);
		for (const text of lines) {
			expect(text).toMatch(/[ً-ْ]/);
		}

		await page.locator('#berita-penutupan-jalan-q4 summary').click();
		await expect(page.locator('#berita-penutupan-jalan-q4')).toContainText('belum pasti');
		await page
			.locator('section#lowongan-layanan-pelanggan details', { hasText: 'Catatan i‘rāb' })
			.locator('summary')
			.click();
		await expect(page.locator('#lowongan-layanan-pelanggan-irab-n4')).toContainText('maskulin');

		const dimensions = await page.evaluate(() => ({
			content: document.documentElement.scrollWidth,
			viewport: document.documentElement.clientWidth
		}));
		expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
	});
});
