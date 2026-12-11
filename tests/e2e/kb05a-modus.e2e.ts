import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

// KB-05a: kaidah on the mood of the muḍāri‘ and on the command, the two lessons of Tahap 7 and the
// Tahap 7 checkpoint. The first group of tests reads the prerendered files; the second runs the
// pages without JavaScript at a phone width, because the static HTML is the published product.

const lessons = [
	{
		slug: 'perintah-dan-larangan',
		title: 'Perintah dan larangan',
		firstExample: 'اُكْتُبْ هُنَا.',
		questions: 12,
		firstPrompt:
			'Guru meminta satu murid laki-laki untuk menulis di sini. Pilih bentuk perintah yang tepat.',
		firstChoice: 'اُكْتُبْ'
	},
	{
		slug: 'mudhari-setelah-partikel',
		title: 'Muḍāri‘ setelah lam, lan, an dan lām kay',
		firstExample: 'هُوَ يَجْلِسُ هُنَا.',
		questions: 12,
		firstPrompt: 'Saya tidak akan menulis di sini. Pilih bentuk muḍāri‘ yang tepat.',
		firstChoice: 'أَكْتُبَ'
	}
] as const;

const groups = [
	{ id: 'amr', count: 4, first: 'اُكْتُبْ', translation: 'Tulislah di sini.' },
	{
		id: 'an-li-nasb',
		count: 4,
		first: 'لِيَقْرَأَ',
		translation: 'Murid itu duduk untuk membaca buku itu.'
	},
	{ id: 'lam-majzum', count: 4, first: 'تَجْلِسْ', translation: 'Kamu tidak duduk di sini (tadi).' },
	{
		id: 'lan-mansub',
		count: 4,
		first: 'أَكْتُبَ',
		translation: 'Saya tidak akan menulis di sini.'
	},
	{
		id: 'af-al-khamsah',
		count: 5,
		first: 'يَكْتُبُونَ',
		translation: 'Para murid menulis di sini.'
	},
	{ id: 'masdar-sarih', count: 4, first: 'الْقِرَاءَةُ', translation: 'Membaca itu bermanfaat.' }
] as const;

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

test('KB-05a prerenders Tahap 7 with two steps, two lessons and a 40-question checkpoint', async () => {
	const map = await readFile('build/belajar/index.html', 'utf8');
	const at = (id: string) => map.indexOf(`data-roadmap-step="${id}"`);
	expect(map).toContain('data-roadmap-stage="stage-7"');
	expect(at('step-u12')).toBeGreaterThan(0);
	expect(at('step-m7-amr')).toBeGreaterThan(at('step-u12'));
	expect(at('step-m7-modus')).toBeGreaterThan(at('step-m7-amr'));
	expect(map).toContain('data-map-lesson="lesson-m7-01"');
	expect(map).toContain('data-map-lesson="lesson-m7-02"');
	expect(map).toContain('belajar/checkpoint-7/');

	for (const lesson of lessons) {
		const html = await readFile(`build/belajar/${lesson.slug}/index.html`, 'utf8');
		expect(html).toContain('<html lang="id">');
		expect(html).toContain(lesson.title);
		expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
		expect(html).toContain(lesson.firstExample);
		expect(html).toContain('Latihan pemahaman');
		expect(html).toContain('Sumber:');
	}

	const checkpoint = await readFile('build/belajar/checkpoint-7/index.html', 'utf8');
	expect(checkpoint).toContain('Uji perintah dan modus muḍāri‘');
	expect(checkpoint).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
	expect(checkpoint).toContain('id="perintah-larangan"');
	expect(checkpoint).toContain('id="modus-mudhari"');
});

test.describe('KB-05a without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	for (const lesson of lessons) {
		test(`lesson ${lesson.slug} shows right-to-left Arabic and each reason on request`, async ({
			page
		}) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
			expect(await page.locator('[lang="ar"][dir="rtl"]').count()).toBeGreaterThan(10);
			// The goal and the introduction hold Arabic words inside Indonesian text.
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

	test('the Tahap 7 checkpoint lists 20 questions for each of the two abilities', async ({
		page
	}) => {
		await page.goto('/belajar/checkpoint-7/');
		await expect(
			page.getByRole('heading', { level: 1, name: 'Uji perintah dan modus muḍāri‘' })
		).toBeVisible();
		for (const section of ['#perintah-larangan', '#modus-mudhari']) {
			const practice = page.locator(section).getByRole('region', { name: 'Latihan makna' });
			await expect(practice.getByText('Lihat alasan', { exact: true })).toHaveCount(20);
		}
		// The introduction names the particles in Arabic: each run is tagged.
		expect(await arabicOutsideLangAr(page, 'main header')).toEqual([]);
		await noOverflow(page);
	});

	test('/kaidah/kalimat/ shows the six new groups with their cards, sources and limits', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		for (const group of groups) {
			const section = page.locator(`section#${group.id}`);
			await expect(section.locator('figure'), group.id).toHaveCount(group.count);
			await expect(section, group.id).toContainText('Batas kaidah:');
			await expect(section.locator('[data-word-role-explorer]'), group.id).toHaveCount(1);
			await expect(
				section.locator('details', { hasText: 'Sumber kaidah' }),
				group.id
			).toContainText(/Madinah Arabic|Wikisource|Wikipedia/);
			const first = section.locator('figure').first();
			await expect(first, group.id).toContainText(group.first);
			await expect(first, group.id).toContainText(group.translation);
			expect(await first.locator('[lang="ar"][dir="rtl"]').count(), group.id).toBeGreaterThan(0);
		}
		await expect(page.locator('#lan-mansub figure').first()).toContainText('Manṣūb');
		await expect(page.locator('#lam-majzum figure').first()).toContainText('Majzūm');
		await expect(page.locator('#af-al-khamsah figure').nth(1)).toContainText('pembuangan nūn');
		await expect(page.locator('[data-scope-note]')).toContainText('Bagian 17–22');
		expect(await arabicOutsideLangAr(page, '[data-scope-note]')).toEqual([]);
		await noOverflow(page);
	});

	test('the kaidah overview, list and composition pages carry the new rules', async ({ page }) => {
		await page.goto('/kaidah/');
		for (const group of groups)
			await expect(page.locator(`[data-kaidah-link="g04.${group.id}"]`)).toHaveAttribute(
				'href',
				new RegExp(`/kaidah/kalimat/#${group.id}$`)
			);
		await expect(page.locator('[data-kaidah-note="g04.af-al-khamsah"]')).toContainText('L5');
		expect(await arabicOutsideLangAr(page, '[data-kaidah-note="g04.af-al-khamsah"]')).toEqual([]);
		await page.goto('/kaidah/daftar/');
		for (const group of groups)
			await expect(page.locator(`[data-kaidah="g04.${group.id}"]`)).toBeVisible();
		await page.goto('/kaidah/komposisi/');
		const task = page.locator('[data-compose="kaidah-compose-kalimat-lan"]');
		await expect(task).toContainText('لَنْ');
		await task.getByText('Pembahasan', { exact: true }).click();
		await expect(task.locator('span[lang="ar"]').filter({ hasText: /^يَبْنِيَ$/ })).toBeVisible();
		await noOverflow(page);
	});

	test('the map shows Tahap 7 with its jenjang', async ({ page }) => {
		await page.goto('/belajar/');
		await expect(page.locator('#stage-7')).toBeVisible();
		await expect(page.locator('[data-stage-jenjang="stage-7"]')).toContainText('L5');
		await expect(page.locator('#step-m7-amr [data-map-lesson]')).toHaveAttribute(
			'href',
			/\/belajar\/perintah-dan-larangan\/$/
		);
		await expect(page.locator('#step-m7-modus [data-map-lesson]')).toHaveAttribute(
			'href',
			/\/belajar\/mudhari-setelah-partikel\/$/
		);
		// The lesson goals shown on the map hold Arabic words inside Indonesian text.
		expect(await arabicOutsideLangAr(page, '#stage-7')).toEqual([]);
		await noOverflow(page);
	});
});

test.describe('KB-05a on a phone', () => {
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
