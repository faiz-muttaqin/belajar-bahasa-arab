import { expect, test, type Locator, type Page } from '@playwright/test';

const url = '/kaidah/klausa/';
const groups = [
	'coordination',
	'relative-clauses',
	'conditions',
	'reasons',
	'contrast',
	'adjuncts',
	'istitsna-edge',
	'lakin-lakinna',
	'tamyiz-numbers',
	'hal-types'
];

const explorer = (page: Page, group: string) =>
	page.locator(`#${group} [data-word-role-explorer]`).first();
/** A word by its annotation token id: the accessible name would depend on mark order. */
const word = (scope: Locator, tokenId: string) =>
	scope.locator(`[data-token="${tokenId}"]`).getByRole('button');

/** Arabic marks can be stored in more than one order; compare in canonical (NFC) form. */
async function expectArabic(locator: Locator, text: string) {
	await expect
		.poll(async () => (await locator.first().innerText()).normalize('NFC'))
		.toContain(text.normalize('NFC'));
}

async function expectNoOverflow(page: Page) {
	const sizes = await page.evaluate(() => ({
		page: document.documentElement.scrollWidth,
		viewport: document.documentElement.clientWidth
	}));
	expect(sizes.page).toBeLessThanOrEqual(sizes.viewport);
}

test.describe('G-05 paragraph progression', () => {
	test('grows from one two-clause sentence to four sentences, one relation per stage', async ({
		page
	}) => {
		await page.goto(url);
		const stages = page.locator('[data-paragraph-stage]');
		await expect(stages).toHaveCount(4);
		for (const [index, count] of [1, 2, 3, 4].entries())
			await expect(stages.nth(index).locator('[data-paragraph-sentence]')).toHaveCount(count);

		// Each stage marks exactly one new sentence and labels its clause spans in words.
		for (let index = 0; index < 4; index++)
			await expect(stages.nth(index).locator('[data-paragraph-new="true"]')).toHaveCount(1);
		await expect(stages.nth(0).locator('[data-paragraph-span="link"]')).toContainText('Penghubung');
		await expectArabic(stages.nth(0).locator('[data-paragraph-span="link"]'), 'وَكَتَبَ');
		await expect(stages.nth(1).locator('[data-paragraph-span="relative"]')).toContainText(
			'Ṣilah / klausa relatif'
		);
		await expectArabic(stages.nth(1).locator('[data-paragraph-span="link"]'), 'الَّذِي');
		await expect(stages.nth(2).locator('[data-paragraph-span="reason"]')).toContainText(
			'Sebab / alasan'
		);
		await expect(stages.nth(3).locator('[data-paragraph-span="contrast"]')).toContainText(
			'Kontras'
		);
		await expectArabic(stages.nth(3).locator('[data-paragraph-span="link"]'), 'لَكِنَّهُ');
	});

	test('explains in Indonesian how each clause serves the paragraph and links sentences', async ({
		page
	}) => {
		await page.goto(url);
		const last = page.locator('[data-paragraph-stage]').nth(3);
		await expect(last.locator('[data-paragraph-detail="p4"]')).toContainText(
			'Menutup dengan pembanding'
		);
		await expect(last.locator('[data-paragraph-span-role]').first()).toContainText(
			'Untuk paragraf:'
		);

		const links = page.locator('[data-paragraph-links] [data-paragraph-link]');
		await expect(links).toHaveCount(4);
		for (const kind of ['topic', 'relative', 'reason', 'contrast'])
			await expect(page.locator(`[data-paragraph-link="${kind}"]`)).toHaveCount(1);
		await expect(page.locator('[data-paragraph-link="relative"]')).toContainText('Kalimat 2');
		await expect(page.locator('[data-paragraph-link="relative"]')).toContainText(/kalimat 1/i);
	});

	test('keeps Arabic right to left and in its own language', async ({ page }) => {
		await page.goto(url);
		const arabic = page.locator('#paragraf [lang="ar"]');
		expect(await arabic.count()).toBeGreaterThan(8);
		const dirs = await arabic.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('dir')));
		expect(new Set(dirs)).toEqual(new Set(['rtl']));
		await expect(page.locator('html')).toHaveAttribute('lang', 'id');
	});
});

test.describe('G-05 edge cases', () => {
	test('lists ten groups with three examples in each new one', async ({ page }) => {
		await page.goto(url);
		for (const id of groups) await expect(page.locator(`section#${id}`)).toHaveCount(1);
		await expect(page.locator('#klausa-tepi section[id] figure')).toHaveCount(12);
		for (const id of groups.slice(6)) await expect(page.locator(`#${id} figure`)).toHaveCount(3);
		await expect(page.locator('nav[aria-label="Pilih jenis hubungan klausa"] a')).toHaveCount(11);
	});

	test('shows negative and incomplete istitsnā’ with the case set by the role', async ({
		page
	}) => {
		await page.goto(url);
		const card = (id: string) => page.locator(`#istitsna-edge figure[data-inline-example="${id}"]`);
		await expectArabic(card('negative-complete').locator('[data-span="exception"]'), 'طَالِبٌ');
		await expect(card('negative-complete').locator('[data-irab="raf"]')).toHaveCount(2);
		await expectArabic(
			card('incomplete-subject').locator('[data-span="exception"] [data-irab="raf"]'),
			'الْمُعَلِّمُ'
		);
		await expectArabic(
			card('incomplete-object').locator('[data-span="exception"] [data-irab="nasb"]'),
			'الْكِتَابَ'
		);
		await expect(page.locator('#istitsna-edge')).toContainText('badal');
	});

	test('separates lākinna with a nāsikh from lākin without one', async ({ page }) => {
		await page.goto(url);
		const noun = page.locator('#lakin-lakinna figure[data-inline-example="lakinna-noun"]');
		await expect(noun.locator('[data-span="link"]')).toContainText('Harf nāsikh');
		await expectArabic(noun.locator('[data-span="contrast"] [data-irab="nasb"]'), 'الْكِتَابَ');
		const verbal = page.locator('#lakin-lakinna figure[data-inline-example="lakin-verbal"]');
		await expect(verbal.locator('[data-span="link"]')).toContainText('Harf istidrāk');
		await expectArabic(verbal.locator('[data-span="contrast"] [data-irab="raf"]'), 'الْمُعَلِّمُ');
	});

	test('separates tamyīz by number range and the three ḥāl types', async ({ page }) => {
		await page.goto(url);
		const range = (id: string) =>
			page.locator(
				`#tamyiz-numbers figure[data-inline-example="${id}"] [data-span="specification"]`
			);
		await expectArabic(range('range-three-ten').locator('[data-irab="jarr"]'), 'كُتُبٍ');
		await expectArabic(range('range-eleven').locator('[data-irab="nasb"]'), 'طَالِبًا');
		await expectArabic(range('range-hundred').locator('[data-irab="jarr"]'), 'كِتَابٍ');

		const hal = (id: string) =>
			page.locator(`#hal-types figure[data-inline-example="${id}"] [data-span="circumstance"]`);
		await expectArabic(hal('hal-single').locator('[data-irab="nasb"]'), 'فَرِحًا');
		await expectArabic(hal('hal-nominal'), 'وَهُوَ');
		await expectArabic(hal('hal-nominal').locator('[data-irab="raf"]'), 'فَرِحٌ');
		await expectArabic(hal('hal-verbal').locator('[data-mood="indicative"]'), 'يَبْتَسِمُ');
	});

	test('keeps the edge cards static: no replacement button without a curated frame', async ({
		page
	}) => {
		await page.goto(url);
		await expect(page.locator('#klausa-tepi').getByRole('button', { name: /Ganti/ })).toHaveCount(
			0
		);
		// The D-05c cards stay interactive.
		await expect(
			page
				.locator('figure[data-inline-example="relative-male"]')
				.getByRole('button', { name: /Ganti/ })
				.first()
		).toBeVisible();
	});
});

test.describe('G-05 analysis exercises', () => {
	test('gives every group at least three questions, revealed one at a time', async ({ page }) => {
		await page.goto(url);
		for (const id of groups)
			expect(
				await page.locator(`[data-exercises="${id}"] details`).count(),
				id
			).toBeGreaterThanOrEqual(3);
		const second = page.locator('[data-exercises="istitsna-edge"] details').nth(1);
		await expect(second.locator('p').first()).not.toBeVisible();
		await second.locator('summary').click();
		await expect(second).toHaveAttribute('open', '');
		await expectArabic(second, 'fā‘il جَاءَ');
		await expect(
			page.locator('[data-exercises="istitsna-edge"] details').first()
		).not.toHaveAttribute('open', '');
	});
});

test.describe('G-05 word roles and change steps', () => {
	test('opens a clause word with its clause role, source and limits', async ({ page }) => {
		await page.goto(url);
		const box = explorer(page, 'relative-clauses');
		await expect(box.getByRole('button').first()).toBeVisible(); // hydrated
		const mawshul = word(box, 'cl-talib-alladhi-yaqrau.t2');
		await mawshul.focus();
		await page.keyboard.press('Enter');
		await expect(mawshul).toHaveAttribute('aria-expanded', 'true');
		const panel = box.locator('[data-wr-panel]');
		await expect(panel).toContainText('Isim mawṣūl');
		await expect(panel).toContainText('Status: draf');
		await expect(panel.getByRole('link', { name: /Qaṭr an-Nadā/ }).first()).toBeVisible();
		await expect(panel.getByRole('link', { name: 'Kaidah isim mawṣūl dan ṣilah' })).toBeVisible();
	});

	test('shows the ṣilah words as part of the ṣilah on the role layer', async ({ page }) => {
		await page.goto(url);
		const box = explorer(page, 'relative-clauses');
		await expect(box.getByRole('button').first()).toBeVisible();
		const verb = word(box, 'cl-talib-alladhi-yaqrau.t3');
		await verb.focus();
		await page.keyboard.press('Enter');
		await expect(box.locator('[data-wr-panel]')).toContainText('Ṣilah');
	});

	test('walks through the lākinna to lākin change one step at a time', async ({ page }) => {
		await page.goto(url);
		const root = page.locator('#lakin-lakinna [data-form-change-steps="cs-lakinna-ke-lakin"]');
		await expect(root.getByRole('button', { name: 'Lihat perubahan', exact: true })).toBeVisible();
		await expect(root).toHaveAttribute('data-step', '0');
		await expectArabic(root.locator('[data-fcs-row="before"]'), 'لَكِنَّهُ');
		await expectArabic(root.locator('[data-fcs-row="after"]'), 'لَكِنْ');
		await root.getByRole('button', { name: 'Lihat perubahan', exact: true }).click();
		await expect(root).toHaveAttribute('data-step', '1');
		await expect(root.locator('[data-fcs-step="1"]')).toContainText('Tasydid hilang');
		for (const id of ['istitsna-edge', 'hal-types'])
			await expect(page.locator(`#${id} [data-form-change-steps]`)).toHaveCount(1);
	});
});

test.describe('G-05 without JavaScript on a 375 px screen', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('shows the paragraph, edge cases, every exercise, roles and steps as plain HTML', async ({
		page
	}) => {
		await page.goto(url);
		await expect(page.locator('[data-paragraph-stage]')).toHaveCount(4);
		await expect(page.locator('#klausa-tepi section[id] figure')).toHaveCount(12);
		for (const id of groups)
			expect(
				await page.locator(`[data-exercises="${id}"] details`).count(),
				id
			).toBeGreaterThanOrEqual(3);

		const second = page.locator('[data-exercises="hal-types"] details').nth(1);
		await second.locator('summary').click();
		await expect(second).toContainText('ḥāl');

		// The role explorer and the steps keep a plain-HTML fallback.
		await expect(page.locator('#relative-clauses [data-word-role-explorer]')).toHaveCount(1);
		await expect(page.locator('#relative-clauses')).toContainText('Isim mawṣūl');
		await expect(page.locator('#relative-clauses')).toContainText('tidak memuat bab isim mawṣūl');
		await expectArabic(page.locator('#lakin-lakinna [data-form-change-steps]'), 'لَكِنَّهُ');
		await expectNoOverflow(page);
	});
});

test.describe('G-05 with JavaScript on a 375 px screen', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('has no horizontal overflow and keeps the paragraph readable', async ({ page }) => {
		await page.goto(url);
		await expect(page.locator('[data-paragraph-stage]').nth(3)).toBeVisible();
		await expectNoOverflow(page);
		const box = await page.locator('[data-paragraph-stage]').nth(3).boundingBox();
		expect(box!.x).toBeGreaterThanOrEqual(0);
		expect(box!.x + box!.width).toBeLessThanOrEqual(375);
	});
});
