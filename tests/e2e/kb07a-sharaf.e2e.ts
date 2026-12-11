import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

// KB-07a: Tahap 8 (sharaf, jenjang L6): three lessons and a 60-question checkpoint. The first test
// reads the prerendered files; the others run the pages without JavaScript at a phone width,
// because the static HTML is the published product.

const lessons = [
	{
		slug: 'mizan-sharfi-dan-akar',
		title: 'Mīzān ṣarfī: akar, wazan, lāzim dan muta‘addī',
		firstExample: 'كَتَبَ',
		questions: 9,
		firstPrompt: 'Dalam timbangan فَعَّلَ, huruf yang digandakan sesuai dengan huruf akar yang mana?',
		firstChoice: 'huruf akar kedua (ع)'
	},
	{
		slug: 'fawaid-al-mazid',
		title: 'Bentuk bertambah (fawā’id al-mazīd)',
		firstExample: 'سَمِعَ',
		questions: 6,
		firstPrompt: 'Akar kata kerja ini ش ر ع. Pada bentuk (wazan) ke berapa ia berada?',
		firstChoice: 'Bentuk II (فَعَّلَ)'
	},
	{
		slug: 'dari-pola-ke-jenis-kata',
		title: 'Dari pola ke jenis kata',
		firstExample: 'رَاكِب',
		questions: 6,
		firstPrompt:
			'Kata ini berpola مِفْعَل dan berarti “pelindung kepala dari jalinan besi yang dipakai di bawah helm”. Termasuk jenis kata apa?',
		firstChoice: 'Isim ālah'
	}
] as const;

const groups = ['mizan-akar-wazan', 'bentuk-bertambah', 'pola-ke-jenis'] as const;

/** Every run of Arabic letters inside the scope sits in an element with lang="ar" and dir="rtl". */
const arabicOutsideLangAr = (page: Page, selector: string) =>
	page.evaluate((scope) => {
		const roots = Array.from(document.querySelectorAll(scope));
		if (!roots.length) return ['scope missing: ' + scope];
		const bad: string[] = [];
		for (const root of roots) {
			const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
			for (let node = walker.nextNode(); node; node = walker.nextNode()) {
				const text = node.textContent ?? '';
				if (!/\p{Script=Arabic}/u.test(text)) continue;
				const holder = node.parentElement?.closest('[lang]');
				if (holder?.getAttribute('lang') !== 'ar' || holder.getAttribute('dir') !== 'rtl')
					bad.push(text.trim().slice(0, 40));
			}
		}
		return bad;
	}, selector);

const noOverflow = async (page: Page) => {
	const widths = await page.evaluate(() => ({
		scroll: document.documentElement.scrollWidth,
		client: document.documentElement.clientWidth
	}));
	expect(widths.scroll).toBeLessThanOrEqual(widths.client);
};

test('KB-07a prerenders Tahap 8 with three steps, three lessons and a 60-question checkpoint', async () => {
	const map = await readFile('build/belajar/index.html', 'utf8');
	const at = (id: string) => map.indexOf(`data-roadmap-step="${id}"`);
	expect(map).toContain('data-roadmap-stage="stage-8"');
	expect(at('step-s8-mizan')).toBeGreaterThan(at('step-m7-modus'));
	expect(at('step-s8-mazid')).toBeGreaterThan(at('step-s8-mizan'));
	expect(at('step-s8-jenis')).toBeGreaterThan(at('step-s8-mazid'));
	for (const id of ['lesson-s8-01', 'lesson-s8-02', 'lesson-s8-03'])
		expect(map).toContain(`data-map-lesson="${id}"`);
	expect(map).toContain('belajar/checkpoint-8/');

	for (const lesson of lessons) {
		const html = await readFile(`build/belajar/${lesson.slug}/index.html`, 'utf8');
		expect(html).toContain('<html lang="id">');
		expect(html).toContain(lesson.title);
		expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
		expect(html).toContain(lesson.firstExample);
		expect(html).toContain('Latihan pemahaman');
		expect(html).toContain('Sumber:');
	}

	const checkpoint = await readFile('build/belajar/checkpoint-8/index.html', 'utf8');
	expect(checkpoint).toContain('Uji sharaf: akar, wazan dan jenis kata');
	expect(checkpoint).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
	for (const id of groups) expect(checkpoint).toContain(`id="${id}"`);
});

test.describe('KB-07a without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	for (const lesson of lessons) {
		test(`lesson ${lesson.slug} shows right-to-left Arabic and each reason on request`, async ({
			page
		}) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
			expect(await page.locator('[lang="ar"][dir="rtl"]').count()).toBeGreaterThan(10);
			expect(await arabicOutsideLangAr(page, 'main')).toEqual([]);
			await page.goto(`/belajar/${lesson.slug}/#latihan`);
			const practice = page.getByRole('region', { name: 'Latihan makna' });
			const reveal = practice.getByText('Lihat alasan', { exact: true });
			await expect(reveal).toHaveCount(lesson.questions);
			const reason = practice.locator('details').first().locator('p').nth(1);
			await expect(reason).toBeHidden();
			await reveal.first().click();
			await expect(reason).toBeVisible();
			await noOverflow(page);
		});
	}

	test('the Tahap 8 checkpoint lists 20 questions for each of the three abilities', async ({
		page
	}) => {
		await page.goto('/belajar/checkpoint-8/');
		await expect(
			page.getByRole('heading', { level: 1, name: 'Uji sharaf: akar, wazan dan jenis kata' })
		).toBeVisible();
		for (const id of groups) {
			const practice = page.locator(`#${id}`).getByRole('region', { name: 'Latihan makna' });
			await expect(practice.getByText('Lihat alasan', { exact: true })).toHaveCount(20);
		}
		expect(await arabicOutsideLangAr(page, 'main header')).toEqual([]);
		await noOverflow(page);
	});

	test('the map shows Tahap 8 at jenjang L6 and its reference branch', async ({ page }) => {
		await page.goto('/belajar/');
		await expect(page.locator('#stage-8')).toBeVisible();
		await expect(page.locator('[data-stage-jenjang="stage-8"]')).toContainText('L6');
		for (const [step, slug] of [
			['step-s8-mizan', 'mizan-sharfi-dan-akar'],
			['step-s8-mazid', 'fawaid-al-mazid'],
			['step-s8-jenis', 'dari-pola-ke-jenis-kata']
		] as const)
			await expect(page.locator(`#${step} [data-map-lesson]`)).toHaveAttribute(
				'href',
				new RegExp(`/belajar/${slug}/$`)
			);
		expect(await arabicOutsideLangAr(page, '#stage-8')).toEqual([]);
		await noOverflow(page);
	});
});

test.describe('KB-07a on a phone', () => {
	test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

	for (const lesson of lessons) {
		test(`checks an answer in ${lesson.slug} and keeps the page inside the screen`, async ({
			page
		}) => {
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
			await expect(practice.getByText(/^Tepat\./)).toBeVisible();
			await noOverflow(page);
		});
	}
});
