import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

const path = '/belajar/balaghah-tasybih/';

async function noOverflow(page: Page) {
	const width = page.viewportSize()!.width;
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
		width
	);
}

test('KB-08 prerenders the tasybīh page as static right-to-left HTML with its sources', async () => {
	const html = await readFile('build/belajar/balaghah-tasybih/index.html', 'utf8');
	expect(html).toContain('<html lang="id">');
	expect(html).toContain('Balāghah: tasybīh');
	expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
	expect(html).toContain('Draf bersumber · menunggu tinjauan ustadz');
	expect(html).toContain('Pendampingan pengajar dianjurkan');
	// Qur'an fragments are verbatim Tanzil text with the unchanged QuranEnc translation.
	expect(html).toContain('وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ');
	expect(html).toContain('dan gunung-gunung seperti bulu yang dihambur-hamburkan.');
	expect(html).toContain('كَأَنَّهُنَّ ٱلْيَاقُوتُ وَٱلْمَرْجَانُ');
	expect(html).toContain('Seakan-akan mereka itu permata yakut dan marjan.');
	const map = await readFile('build/belajar/index.html', 'utf8');
	expect(map).toContain('id="branch-balaghah"');
	expect(map).toContain('/belajar/balaghah-tasybih/');
	// The branch is not a main-path step.
	expect(map).not.toMatch(/data-roadmap-step="[^"]*balaghah/);
	expect(map).toContain('data-jenjang-branches="L8"');
	// Glossary links to existing vocabulary entries must point at real anchors.
	const vocabulary = await readFile('build/kosakata/index.html', 'utf8');
	for (const id of ['asad', 'qamar', 'bahr', 'jabal', 'sama', 'sadiq'])
		expect(vocabulary, id).toContain(`id="kata-msa-${id}"`);
	// Tanzil text keeps its source byte order (shadda before fatha on 55:58).
	expect(html).toContain('\u0646\u0651\u064E\u0647\u064F\u0646\u0651\u064E');
});

test.describe('KB-08 tasybīh without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('the optional branch on the map leads to the page, which shows every part in order', async ({
		page
	}) => {
		await page.goto('/belajar/#branch-balaghah');
		const branch = page.locator('#branch-balaghah');
		await expect(branch).toContainText('Cabang opsional');
		await expect(branch).toContainText('Pendalaman: balāghah');
		await branch.getByRole('link', { name: 'Balāghah: tasybīh (BL-01)' }).click();
		await expect(page).toHaveURL(/\/belajar\/balaghah-tasybih\/$/);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Balāghah: tasybīh');
		await expect(page.locator('[data-draft-notice]')).toContainText('menunggu tinjauan ustadz');

		await expect(page.locator('[data-roles] [data-role]')).toHaveCount(4);
		await expect(page.locator('[data-kind]')).toHaveCount(4);
		await expect(page.locator('[data-classical]')).toHaveCount(2);
		await expect(page.locator('[data-quran]')).toHaveCount(2);
		await expect(
			page.getByRole('heading', { name: /Contoh Al-Qur’an · menunggu tinjauan ustadz/ })
		).toBeVisible();
		await expect(page.locator('[data-quran-notice] a[href="https://tanzil.net"]')).toBeVisible();
		await expect(page.locator('[data-quran-notice]')).toContainText(
			'Tanzil Quran Text © 2007–2021 Tanzil Project'
		);
		await expect(page.locator('[data-quran-notice]')).toContainText('Tanzil Uthmani 1.1');
		await expect(page.locator('[data-quranenc-edition]')).toContainText('101:5');
		const credits = page.locator('[data-translation-credit]');
		await expect(credits).toHaveCount(2);
		await expect(credits.first()).toContainText(
			'Terjemahan Kemenag melalui QuranEnc.com, versi 1.0.1'
		);
		// Arabic inside the element notes is isolated right-to-left too.
		await expect(
			page.locator('[data-quran="qs-55-58"] li [lang="ar"][dir="rtl"]').first()
		).toBeVisible();
		await expect(page.locator('[data-glossary] li')).toHaveCount(16);
		await expect(page.locator('[data-glossary] [data-vocabulary-link]')).toHaveCount(6);
		await expect(page.locator('[data-adapted]')).toHaveCount(2);

		// Every Arabic run is isolated right-to-left.
		const arabic = page.locator('[lang="ar"][dir="rtl"]');
		expect(await arabic.count()).toBeGreaterThan(40);
		await noOverflow(page);
	});

	test('reveals each reason with native disclosure and keeps the ten questions', async ({
		page
	}) => {
		await page.goto(`${path}#latihan`);
		const practice = page.getByRole('region', { name: 'Latihan makna' });
		const reveal = practice.getByText('Lihat alasan', { exact: true });
		await expect(reveal).toHaveCount(10);
		const reason = practice.locator('details').first().locator('p').nth(1);
		await expect(reason).toBeHidden();
		await reveal.first().click();
		await expect(reason).toBeVisible();
		await noOverflow(page);
	});

	test('the jenjang L8 card keeps the main path empty and points to the branch', async ({
		page
	}) => {
		await page.goto('/belajar/');
		const l8 = page.locator('[data-jenjang-card="L8"]');
		await expect(l8.locator('[data-jenjang-empty="L8"]')).toContainText(
			'Belum ada langkah di jalur utama'
		);
		await expect(l8.locator('[data-jenjang-branches="L8"]')).toContainText('Pendalaman: balāghah');
		// Each level names its own branch instead of a generic label.
		await expect(page.locator('[data-jenjang-branches="L0"]')).toContainText(
			'Bunyi yang sering tertukar'
		);
		await expect(page.locator('[data-jenjang-branches="L1"]')).toContainText('Percakapan');
		await expect(page.locator('[data-jenjang-branches="L1"]')).toContainText(
			'Varian bacaan shalat'
		);
		await expect(page.locator('[data-jenjang-branches="L6"]')).toContainText('Pendalaman');
		await expect(page.locator('[data-jenjang-branches="L0"]')).not.toContainText(
			'Cabang Pendalaman'
		);
		await l8.getByRole('link', { name: 'Pendalaman: balāghah' }).click();
		await expect(page).toHaveURL(/\/belajar\/#branch-balaghah$/);
	});
});

test('checks a choice and shows the reason, then moves to the next question', async ({ page }) => {
	await page.goto(`${path}#latihan`);
	const quiz = page.getByRole('region', { name: 'Latihan makna' });
	await quiz.getByRole('radio', { name: 'فِي pada فِي الشَّجَاعَةِ', exact: true }).check();
	await quiz.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(quiz.getByText(/^Belum tepat\./)).toBeVisible();
	await quiz.getByRole('button', { name: 'Coba contoh baru' }).click();
	await expect(
		quiz.getByText('Mana musyabbah bih, yaitu yang dijadikan pembanding?')
	).toBeVisible();
	await quiz.getByRole('radio', { name: 'الْبَحْرِ', exact: true }).check();
	await quiz.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(quiz.getByText(/^Tepat\./)).toBeVisible();
});
