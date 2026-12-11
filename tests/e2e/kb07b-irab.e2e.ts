import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

// KB-07b: Tahap 9 (nahwu i‘rab), its two lessons, the checkpoint and the i‘rab map page. The first
// test reads the prerendered files; the others run the pages without JavaScript at a phone width,
// because the static HTML is the published product.

const lessons = [
	{
		slug: 'peta-irab',
		title: 'Peta i‘rab: marfū‘āt, manṣūbāt, majrūrāt dan tawābi‘',
		firstExample: 'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
		questions: 8,
		firstPrompt: 'Kata yang diberi tanda « » masuk kelompok mana dalam peta i‘rab?',
		firstChoice: 'Marfū‘āt (yang dirafa‘kan)'
	},
	{
		slug: 'irab-dengan-alasan',
		title: 'I‘rab kalimat baru dengan alasan',
		firstExample: 'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
		questions: 6,
		firstPrompt: 'Apa i‘rab kata yang diberi tanda « » pada kalimat ini?',
		firstChoice: 'Manṣūb (fatḥa) · maf‘ūl bih'
	}
] as const;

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

test('KB-07b prerenders Tahap 9 with two steps, two lessons, the checkpoint and the map page', async () => {
	const map = await readFile('build/belajar/index.html', 'utf8');
	const at = (id: string) => map.indexOf(`data-roadmap-step="${id}"`);
	expect(map).toContain('data-roadmap-stage="stage-9"');
	expect(at('step-m7-modus')).toBeGreaterThan(0);
	expect(at('step-i9-peta')).toBeGreaterThan(at('step-m7-modus'));
	expect(at('step-i9-irab')).toBeGreaterThan(at('step-i9-peta'));
	expect(map).toContain('data-map-lesson="lesson-i9-01"');
	expect(map).toContain('data-map-lesson="lesson-i9-02"');
	expect(map).toContain('belajar/checkpoint-9/');

	for (const lesson of lessons) {
		const html = await readFile(`build/belajar/${lesson.slug}/index.html`, 'utf8');
		expect(html).toContain('<html lang="id">');
		expect(html).toContain(lesson.title);
		expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
		expect(html).toContain(lesson.firstExample);
		expect(html).toContain('Latihan pemahaman');
		expect(html).toContain('Sumber:');
	}
	const analysis = await readFile('build/belajar/irab-dengan-alasan/index.html', 'utf8');
	expect(analysis).toContain('Enam kalimat dibedah kata demi kata');

	const checkpoint = await readFile('build/belajar/checkpoint-9/index.html', 'utf8');
	expect(checkpoint).toContain('Uji i‘rab kalimat baru');
	expect(checkpoint).toContain('id="peta-irab"');
	expect(checkpoint).toContain('id="irab-dengan-alasan"');

	const irabMap = await readFile('build/kaidah/peta-irab/index.html', 'utf8');
	expect(irabMap).toContain('Peta i‘rab');
	expect(irabMap).toContain('data-irab-gap');
});

test.describe('KB-07b without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	for (const lesson of lessons) {
		test(`lesson ${lesson.slug} shows right-to-left Arabic and each reason on request`, async ({
			page
		}) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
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

	test('the Tahap 9 checkpoint lists 20 questions for each of the two abilities', async ({
		page
	}) => {
		await page.goto('/belajar/checkpoint-9/');
		await expect(
			page.getByRole('heading', { level: 1, name: 'Uji i‘rab kalimat baru' })
		).toBeVisible();
		for (const section of ['#peta-irab', '#irab-dengan-alasan']) {
			const practice = page.locator(section).getByRole('region', { name: 'Latihan makna' });
			await expect(practice.getByText('Lihat alasan', { exact: true })).toHaveCount(20);
		}
		expect(await arabicOutsideLangAr(page, 'main')).toEqual([]);
		await noOverflow(page);
	});

	test('the i‘rab map links every item to its kaidah and says where there is none', async ({
		page
	}) => {
		await page.goto('/kaidah/peta-irab/');
		await expect(page.getByRole('heading', { level: 1, name: 'Peta i‘rab' })).toBeVisible();
		for (const id of ['marfuat', 'manshubat', 'majrurat', 'tawabi', 'mudhari', 'tanda'])
			await expect(page.locator(`section#${id}`)).toBeVisible();
		await expect(page.locator('section#marfuat [data-irab-item]')).toHaveCount(7);
		await expect(page.locator('section#manshubat [data-irab-item]')).toHaveCount(13);
		await expect(page.locator('section#majrurat [data-irab-item]')).toHaveCount(3);
		await expect(page.locator('section#tawabi [data-irab-item]')).toHaveCount(4);
		await expect(page.locator('[data-irab-gap]')).toHaveCount(5);
		// The gap sentence appears once per gap item, not repeated by the item's note.
		expect(
			await page
				.locator('[data-irab-gap]')
				.evaluateAll((nodes) =>
					nodes.map(
						(node) => (node.textContent?.match(/Belum ada kaidah di situs ini\./g) ?? []).length
					)
				)
		).toEqual([1, 1, 1, 1, 1]);
		await expect(
			page.locator('[data-irab-item="ism-kana"] [data-irab-kaidah]').first()
		).toHaveAttribute('href', /\/kaidah\/kalimat\/#nawasikh$/);
		await expect(
			page.locator('[data-irab-item="hal"] [data-irab-kaidah="g05.hal-types"]')
		).toHaveAttribute('href', /\/kaidah\/klausa\/#hal-types$/);
		await expect(page.locator('[data-irab-item="fail"] [data-irab-example]')).toContainText(
			'Murid itu membaca buku itu di perpustakaan.'
		);
		expect(await arabicOutsideLangAr(page, 'main')).toEqual([]);
		await noOverflow(page);
	});

	test('the map shows Tahap 9 at L7 and /kaidah/ links to the i‘rab map', async ({ page }) => {
		await page.goto('/belajar/');
		await expect(page.locator('#stage-9')).toBeVisible();
		await expect(page.locator('[data-stage-jenjang="stage-9"]')).toContainText('L7');
		await expect(page.locator('#step-i9-peta [data-map-lesson]')).toHaveAttribute(
			'href',
			/\/belajar\/peta-irab\/$/
		);
		await expect(page.locator('#step-i9-irab [data-map-lesson]')).toHaveAttribute(
			'href',
			/\/belajar\/irab-dengan-alasan\/$/
		);
		expect(await arabicOutsideLangAr(page, '#stage-9')).toEqual([]);
		await page.goto('/kaidah/');
		await expect(page.getByRole('link', { name: /Peta i‘rab/ }).first()).toHaveAttribute(
			'href',
			/\/kaidah\/peta-irab\/$/
		);
	});
});

test.describe('KB-07b on a phone', () => {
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
