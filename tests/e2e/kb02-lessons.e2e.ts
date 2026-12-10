import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const lessons = [
	{
		slug: 'kata-tanya-dan-tunjuk-jauh',
		title: 'Tanya di mana, berapa, kapan dan mengapa',
		firstExample: 'أَيْنَ الْمَدْرَسَةُ؟',
		questions: 16,
		firstPrompt: 'Apa yang ditanyakan?',
		firstChoice: 'Tempat',
		firstFeedback: 'Tepat. Tempat.'
	},
	{
		slug: 'angka-jam-hari-dan-bulan',
		title: 'Baca angka, jam, hari dan bulan',
		firstExample: 'كَمِ السَّاعَةُ؟',
		questions: 19,
		firstPrompt: 'Angka berapa ini?',
		firstChoice: '8',
		firstFeedback: 'Tepat. 8.'
	}
] as const;

test('KB-02 prerenders both lessons as static RTL Arabic pages and places them on the map', async () => {
	const map = await readFile('build/belajar/index.html', 'utf8');
	const at = (id: string) => map.indexOf(`data-roadmap-step="${id}"`);
	expect(at('step-u3-02')).toBeGreaterThan(0);
	expect(at('step-l1-tanya')).toBeGreaterThan(at('step-u3-02'));
	expect(at('step-u4')).toBeGreaterThan(at('step-l1-tanya'));
	expect(at('step-u8')).toBeGreaterThan(0);
	expect(at('step-l3-angka')).toBeGreaterThan(at('step-u8'));
	expect(at('step-u9-01')).toBeGreaterThan(at('step-l3-angka'));
	expect(map).toContain('data-map-lesson="lesson-l1-01"');
	expect(map).toContain('data-map-lesson="lesson-l3-01"');

	for (const lesson of lessons) {
		const html = await readFile(`build/belajar/${lesson.slug}/index.html`, 'utf8');
		expect(html).toContain('<html lang="id">');
		expect(html).toContain(lesson.title);
		expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
		expect(html).toContain(lesson.firstExample);
		expect(html).toContain('Latihan pemahaman');
		expect(html).toContain('Lihat alasan');
		expect(html).toContain('Sumber:');
	}
});

for (const lesson of lessons) {
	test.describe(`KB-02 ${lesson.slug} without JavaScript at 375 px`, () => {
		test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

		test('shows right-to-left Arabic, reveals each reason on request and does not scroll sideways', async ({
			page
		}) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
			const arabic = page.locator('[lang="ar"][dir="rtl"]');
			expect(await arabic.count()).toBeGreaterThan(10);

			await page.goto(`/belajar/${lesson.slug}/#latihan`);
			const practice = page.getByRole('region', { name: 'Latihan makna' });
			const reveal = practice.getByText('Lihat alasan', { exact: true });
			await expect(reveal).toHaveCount(lesson.questions);
			const reason = practice.locator('details').first().locator('p').nth(1);
			await expect(reason).toBeHidden();
			await reveal.first().click();
			await expect(reason).toBeVisible();
			await expect(
				practice
					.locator('details')
					.first()
					.getByRole('link', { name: /^Sumber:/ })
			).not.toHaveCount(0);

			const widths = await page.evaluate(() => ({
				scroll: document.documentElement.scrollWidth,
				client: document.documentElement.clientWidth
			}));
			expect(widths.scroll).toBeLessThanOrEqual(widths.client);
		});
	});

	test.describe(`KB-02 ${lesson.slug} on a phone`, () => {
		test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

		test('checks an answer, keeps Arabic right to left and fits the screen', async ({ page }) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await page.getByRole('link', { name: 'Coba latihan makna' }).tap();
			const practice = page.getByRole('region', { name: 'Latihan makna' });
			const check = practice.getByRole('button', { name: 'Cek jawaban' });
			await expect(check).toBeDisabled();
			await expect(
				practice.getByRole('heading', { name: lesson.firstPrompt, exact: true })
			).toBeVisible();
			await expect(practice.locator('p[lang="ar"]').first()).toHaveAttribute('dir', 'rtl');

			await practice.getByRole('radio', { name: lesson.firstChoice, exact: true }).check();
			await check.tap();
			await expect(practice.getByText(lesson.firstFeedback, { exact: true })).toBeVisible();
			await practice.getByRole('button', { name: 'Coba contoh baru' }).tap();
			await expect(check).toBeDisabled();

			const widths = await page.evaluate(() => ({
				scroll: document.documentElement.scrollWidth,
				client: document.documentElement.clientWidth
			}));
			expect(widths.scroll).toBeLessThanOrEqual(widths.client);
		});
	});
}
