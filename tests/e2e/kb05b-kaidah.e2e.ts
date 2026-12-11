import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

const OVERFLOW = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const noOverflow = async (page: Page) =>
	expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);

const rules = [
	{
		page: '/kaidah/kalimat/',
		id: 'munada',
		title: 'Seruan dengan yā: munādā',
		cards: 4,
		arabic: 'يَا طَالِبَ الْعِلْمِ'.split(' ').slice(1),
		role: 'Munādā / yang dipanggil'
	},
	{
		page: '/kaidah/kalimat/',
		id: 'taajjub',
		title: 'Ta‘ajjub: mā af‘ala dan af‘il bi',
		cards: 4,
		arabic: ['أَسْرَعَ', 'بِالْحَدِيقَةِ'],
		role: 'Fi‘il'
	},
	{
		page: '/kaidah/kalimat/',
		id: 'ism-tafdil',
		title: 'Isim tafḍīl: af‘al, fu‘lā dan af‘al min',
		cards: 5,
		arabic: ['الْكُبْرَى', 'أَصْغَرُ'],
		role: 'Khabar'
	},
	{
		page: '/kaidah/frasa/',
		id: 'ordinal-numbers',
		title: 'Bilangan urutan: pertama sampai kesepuluh',
		cards: 4,
		arabic: ['الْأُولَى', 'الثَّالِثُ'],
		role: 'Na‘t'
	}
] as const;

test('KB-05b prerenders the four kaidah as static RTL cards and lists them by level', async () => {
	const kalimat = await readFile('build/kaidah/kalimat/index.html', 'utf8');
	const frasa = await readFile('build/kaidah/frasa/index.html', 'utf8');
	for (const id of ['munada', 'taajjub', 'ism-tafdil']) expect(kalimat).toContain(`id="${id}"`);
	expect(frasa).toContain('id="ordinal-numbers"');
	expect(kalimat).toMatch(/lang="ar" dir="rtl"/);
	const index = await readFile('build/kaidah/index.html', 'utf8');
	for (const href of [
		'kaidah/kalimat/#munada',
		'kaidah/kalimat/#taajjub',
		'kaidah/kalimat/#ism-tafdil',
		'kaidah/frasa/#ordinal-numbers'
	])
		expect(index).toContain(`href="../${href}"`);
	const daftar = await readFile('build/kaidah/daftar/index.html', 'utf8');
	for (const id of ['g04.munada', 'g04.taajjub', 'g04.ism-tafdil', 'g03.ordinal-numbers'])
		expect(daftar).toContain(`data-kaidah="${id}"`);
});

test.describe('KB-05b without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	for (const rule of rules) {
		test(`${rule.id}: cards, limit, sources and answer are readable`, async ({ page }) => {
			await page.goto(`${rule.page}#${rule.id}`);
			const section = page.locator(`section#${rule.id}`);
			await expect(section.getByRole('heading', { name: rule.title })).toBeVisible();
			await expect(section.locator('figure')).toHaveCount(rule.cards);
			for (const word of rule.arabic)
				await expect(
					section.locator('[lang="ar"][dir="rtl"]').filter({ hasText: word }).first()
				).toBeVisible();
			await expect(section).toContainText('Batas kaidah:');
			await expect(section).toContainText(rule.role);
			const exercise = section.locator('details', { hasText: 'Latihan' }).first();
			await exercise.locator('summary').click();
			await expect(exercise.locator('p').first()).toBeVisible();
			const sources = section.locator('details', { hasText: /Sumber kaidah|Rujukan kaidah/ });
			await sources.locator('summary').first().click();
			await expect(sources.locator('li').first()).toBeVisible();
			await noOverflow(page);
		});
	}

	test('the list, the composition page and the level list include the new kaidah', async ({
		page
	}) => {
		await page.goto('/kaidah/daftar/');
		const card = page.locator('[data-kaidah="g04.munada"]');
		await expect(card.locator('[data-kaidah-statement]')).toBeVisible();
		await card.getByText('Materi terkait').click();
		await expect(card.getByRole('link', { name: 'Baca bagian ini di halamannya' })).toHaveAttribute(
			'href',
			/\/kaidah\/kalimat\/#munada$/
		);
		await noOverflow(page);

		await page.goto('/kaidah/komposisi/');
		for (const id of [
			'kaidah-compose-frasa-bilangan-urutan',
			'kaidah-compose-kalimat-munada',
			'kaidah-compose-kalimat-taajjub',
			'kaidah-compose-kalimat-tafdil'
		]) {
			const task = page.locator(`[data-compose="${id}"]`);
			await expect(task).toBeVisible();
			await task.getByText('Pembahasan', { exact: true }).click();
			await expect(task.locator('[lang="ar"]').first()).toBeVisible();
		}
		await noOverflow(page);

		await page.goto('/kaidah/#jenjang');
		const levels = page.locator('[data-kaidah-jenjang]');
		await expect(levels.locator('[data-kaidah-level="L3"]')).toContainText(
			'Bilangan urutan: pertama sampai kesepuluh'
		);
		await expect(levels.locator('[data-kaidah-level="L5"]')).toContainText(
			'Seruan dengan yā: munādā'
		);
		await expect(levels.locator('[data-kaidah-level="L7"]')).toContainText('Ta‘ajjub');
		await noOverflow(page);
	});
});

test.describe('KB-05b mixed Arabic and Indonesian text', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('Arabic inside the prose, the scope note and the sources is marked lang="ar" dir="rtl"', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const scope = page.locator('[data-scope-note]');
		await expect(scope.locator('[lang="ar"][dir="rtl"]').first()).toBeVisible();
		await expect(scope).toContainText('لَا larangan');
		const munada = page.locator('section#munada');
		await expect(munada.locator('p [lang="ar"][dir="rtl"]').first()).toBeVisible();
		for (const id of ['munada', 'taajjub', 'ism-tafdil']) {
			const section = page.locator(`section#${id}`);
			// No Arabic letter may sit in a paragraph outside an element marked as Arabic.
			const bare = await section.locator('p, summary, li').evaluateAll((nodes) =>
				nodes.flatMap((node) => {
					const clone = node.cloneNode(true) as HTMLElement;
					clone.querySelectorAll('[lang="ar"]').forEach((el) => el.remove());
					return /[\u0600-\u06FF]/u.test(clone.textContent ?? '')
						? [clone.textContent!.slice(0, 60)]
						: [];
				})
			);
			expect(bare, id).toEqual([]);
		}
		await page.goto('/kaidah/frasa/');
		const ordinal = page.locator('section#ordinal-numbers');
		await expect(ordinal.locator('p [lang="ar"][dir="rtl"]').first()).toBeVisible();
	});

	test('the ordinal rule shows a sourced table of 1 to 10 in both genders', async ({ page }) => {
		await page.goto('/kaidah/frasa/#ordinal-numbers');
		const table = page.locator('[data-ordinal-table]');
		await expect(table.getByRole('table')).toBeVisible();
		await expect(table.locator('tr[id^="bilangan-urutan-urutan-"]')).toHaveCount(10);
		await expect(table).toContainText('الْأُولَى');
		await expect(table).toContainText('الثَّانِي');
		await expect(table).toContainText('الْعَاشِرَة');
		// The row explanations quote Arabic: it must be marked, not plain text.
		for (const row of ['urutan-1', 'urutan-2', 'urutan-6'])
			await expect(
				table.locator(`[id$="${row}-explanation"] [lang="ar"][dir="rtl"]`).first()
			).toBeAttached();
		await expect(page.locator('[data-scope-note]')).toContainText('Bagian 1–5');
		await expect(page.locator('[data-scope-note]')).toContainText('Bagian 6–12');
		await expect(page.locator('[data-scope-note]')).toContainText('Bagian 13');
		await noOverflow(page);
	});
});
