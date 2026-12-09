import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Remaining D-05 frames: plural subjects (G-04), ‘aṭf with table cells (G-05), and the
 * persistence of a chosen frame. Arabic is compared after NFC normalisation.
 */
const nfc = (text: string) => text.normalize('NFC');
const modalOf = (page: Page) => page.getByRole('dialog', { name: 'Pilih variasi contoh' });
const progressDb = 'belajar-bahasa-arab-progres';

async function text(card: Locator) {
	return nfc(await card.innerText());
}

async function noOverflow(page: Page) {
	const size = await page.evaluate(() => ({
		scroll: document.documentElement.scrollWidth,
		client: document.documentElement.clientWidth
	}));
	expect(size.scroll).toBeLessThanOrEqual(size.client);
}

async function storedCount(page: Page): Promise<number> {
	return page.evaluate(
		(db) =>
			new Promise<number>((resolve) => {
				const request = indexedDB.open(db);
				request.onerror = () => resolve(-1);
				request.onsuccess = () => {
					const database = request.result;
					if (!database.objectStoreNames.contains('dynamicChoices')) {
						database.close();
						resolve(0);
						return;
					}
					const count = database
						.transaction('dynamicChoices', 'readonly')
						.objectStore('dynamicChoices')
						.count();
					count.onsuccess = () => {
						database.close();
						resolve(count.result);
					};
					count.onerror = () => {
						database.close();
						resolve(-1);
					};
				};
			}),
		progressDb
	);
}

test.describe('plural subjects on the G-04 nominal card', () => {
	test('a plural of things takes a feminine singular khabar, as one whole frame', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="nominal-simple"]');
		await card.getByRole('button', { name: 'Ganti Topik / ism' }).click();
		const modal = modalOf(page);
		await expect(modal.locator('[data-inline-choice="pl-houses"]')).toBeEnabled();
		// The dual stays a visible, disabled option with its reason.
		await expect(modal.locator('[data-inline-blocked="gap-dual-subject"]')).toBeDisabled();
		await modal.locator('[data-inline-choice="pl-houses"]').click();
		const content = await text(card);
		expect(content).toContain(nfc('الْبُيُوتُ'));
		expect(content).toContain(nfc('كَبِيرَةٌ'));
		await expect(card.locator('[data-inline-translation]')).toHaveText('Rumah-rumah itu besar.');
		await expect(card).toContainText('feminin tunggal');
		await card.getByRole('button', { name: 'Reset contoh' }).click();
		await expect(card).toHaveAttribute('data-inline-selected', 'nominal-simple');
	});
});

test.describe('‘aṭf clauses with verbs from the table', () => {
	test('the conjunction and a verb that starts with wāw stay one token', async ({ page }) => {
		await page.goto('/kaidah/klausa/');
		const card = page.locator('figure[data-inline-example="and-two-actions"]');
		await card
			.getByRole('button', { name: /Ganti Fi‘il/ })
			.first()
			.click();
		const modal = modalOf(page);
		await modal.locator('[data-inline-choice="pd-athaf-sell-find"]').click();
		const content = await text(card);
		for (const word of ['بَاعَ', 'الطَّالِبُ', 'الْكِتَابَ', 'وَوَجَدَ', 'الرِّسَالَةَ'])
			expect(content, word).toContain(nfc(word));
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Murid itu menjual buku itu dan menemukan surat itu.'
		);
		await card.getByRole('button', { name: 'Reset contoh' }).click();
		await expect(card).toHaveAttribute('data-inline-selected', 'and-two-actions');
	});

	test('a sequence with ثُمَّ and a hollow verb', async ({ page }) => {
		await page.goto('/kaidah/klausa/');
		const card = page.locator('figure[data-inline-example="then-sequence"]');
		await card
			.getByRole('button', { name: /Ganti Fi‘il/ })
			.first()
			.click();
		await modalOf(page).locator('[data-inline-choice="pd-then-sit-absent"]').click();
		const content = await text(card);
		for (const word of ['جَلَسَ', 'ثُمَّ', 'غَابَ']) expect(content, word).toContain(nfc(word));
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Murid itu duduk, kemudian menghilang.'
		);
	});
});

test.describe('a chosen frame is kept and reset', () => {
	test('survives a reload and Reset removes it', async ({ page }) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="verbal-past"]');
		await card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' }).click();
		await modalOf(page).locator('[data-inline-choice="pd-they-write"]').click();
		await expect(card).toHaveAttribute('data-inline-selected', 'pd-they-write');
		await expect.poll(() => storedCount(page)).toBeGreaterThan(0);
		await page.reload();
		const again = page.locator('figure[data-inline-example="verbal-past"]');
		await expect(again).toHaveAttribute('data-inline-selected', 'pd-they-write');
		await expect(again.locator('[data-inline-translation]')).toHaveText(
			'Mereka (lk) telah menulis surat itu.'
		);
		await again.getByRole('button', { name: 'Reset contoh' }).click();
		await expect.poll(() => storedCount(page)).toBe(0);
		await page.reload();
		await expect(page.locator('figure[data-inline-example="verbal-past"]')).toHaveAttribute(
			'data-inline-selected',
			'verbal-past'
		);
	});
});

test.describe('on a 375 px screen', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('the new frames fit and do not overflow', async ({ page }) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="nominal-simple"]');
		await card.getByRole('button', { name: 'Ganti Topik / ism' }).click();
		const modal = modalOf(page);
		const box = await modal.boundingBox();
		expect(box!.x).toBeGreaterThanOrEqual(0);
		expect(box!.x + box!.width).toBeLessThanOrEqual(375);
		await modal.locator('[data-inline-choice="pl-universities"]').click();
		expect(await text(card)).toContain(nfc('الْجَامِعَاتُ'));
		await noOverflow(page);
		await page.goto('/kaidah/klausa/');
		const clause = page.locator('figure[data-inline-example="and-two-actions"]');
		await clause
			.getByRole('button', { name: /Ganti Fi‘il/ })
			.first()
			.click();
		await modal.locator('[data-inline-choice="pd-athaf-build-read"]').click();
		expect(await text(clause)).toContain(nfc('بَنَى'));
		await noOverflow(page);
	});
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('the original cards stay as text and offer no edit button', async ({ page }) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="nominal-simple"]');
		expect(await text(card)).toContain(nfc('الْكِتَابُ'));
		await expect(page.getByRole('button', { name: /Ganti/ })).toHaveCount(0);
		await page.goto('/kaidah/klausa/');
		const clause = page.locator('figure[data-inline-example="then-sequence"]');
		expect(await text(clause)).toContain(nfc('ثُمَّ'));
		await expect(page.getByRole('button', { name: /Ganti/ })).toHaveCount(0);
		await noOverflow(page);
	});
});
