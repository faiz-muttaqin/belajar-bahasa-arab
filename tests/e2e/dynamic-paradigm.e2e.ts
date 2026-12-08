import { expect, test, type Locator, type Page } from '@playwright/test';

const OVERFLOW = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const PAGE = '/kaidah/praktik/';

const card = (page: Page) => page.locator('[data-paradigm-card]');
const arabic = (scope: Locator) => scope.locator('[data-slot] > span[lang="ar"]').allTextContents();
const translation = (scope: Locator) => scope.locator('[data-translation]');

const progressDb = 'belajar-bahasa-arab-progres';

/** A write is committed asynchronously; reloading before that would test the browser, not the app. */
async function expectStored(page: Page, present: boolean) {
	await expect
		.poll(() =>
			page.evaluate(
				(db) =>
					new Promise<boolean>((resolve) => {
						const request = indexedDB.open(db);
						request.onerror = () => resolve(false);
						request.onsuccess = () => {
							const database = request.result;
							if (!database.objectStoreNames.contains('dynamicChoices')) {
								database.close();
								resolve(false);
								return;
							}
							const get = database
								.transaction('dynamicChoices', 'readonly')
								.objectStore('dynamicChoices')
								.get('g06-paradigm');
							get.onsuccess = () => {
								database.close();
								resolve(get.result !== undefined);
							};
							get.onerror = () => {
								database.close();
								resolve(false);
							};
						};
					}),
				progressDb
			)
		)
		.toBe(present);
}

async function pick(scope: Locator, label: string, value: string) {
	await scope.getByLabel(label, { exact: true }).selectOption(value);
}

test.describe('tashrif dinamis without JavaScript', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('keeps the original sentence as text and shows no controls', async ({ page }) => {
		await page.goto(PAGE);
		const scope = card(page);
		expect(await arabic(scope)).toEqual(['كَتَبَ', 'الطَّالِبُ', 'الرِّسَالَةَ']);
		await expect(translation(scope)).toHaveText('Murid itu telah menulis surat itu.');
		await expect(scope.getByRole('button')).toHaveCount(0);
		await expect(scope.getByRole('combobox')).toHaveCount(0);
		await expect(scope).toContainText('Pemilih muncul setelah halaman siap');
		expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);
	});
});

test.describe('tashrif dinamis on a 375 px screen', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('fits the screen with the dialog open and reaches every control', async ({ page }) => {
		await page.goto(PAGE);
		const scope = card(page);
		await expect(scope.getByLabel('Pelaku (ḍamīr)', { exact: true })).toBeVisible();
		expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		await pick(scope, 'Bentuk fi‘il', 'subjunctive');
		expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);
		await scope.getByRole('button', { name: /Ganti Objek/ }).click();
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await expect(dialog).toBeVisible();
		const box = await dialog.boundingBox();
		expect(box!.x).toBeGreaterThanOrEqual(0);
		expect(box!.x + box!.width).toBeLessThanOrEqual(375);
		expect(await page.evaluate(OVERFLOW)).toBeLessThanOrEqual(0);
	});
});

test.describe('tashrif dinamis', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto(PAGE);
		await expect(card(page).getByLabel('Pelaku (ḍamīr)', { exact: true })).toBeVisible();
	});

	test('follows gender and number across the pronouns and shows the pronoun as implicit', async ({
		page
	}) => {
		const scope = card(page);
		await pick(scope, 'Pelaku (ḍamīr)', '3fs');
		expect(await arabic(scope)).toEqual(['كَتَبَتِ', 'الطَّالِبَةُ', 'الرِّسَالَةَ']);
		await pick(scope, 'Pelaku (ḍamīr)', '3md');
		expect(await arabic(scope)).toEqual(['كَتَبَا', 'الرِّسَالَةَ']);
		await expect(scope.locator('[data-slot="verb"]')).toContainText(
			'bersambung pada fi‘il, setara هُمَا'
		);
		await pick(scope, 'Pelaku (ḍamīr)', '3fp');
		expect(await arabic(scope)).toEqual(['كَتَبْنَ', 'الرِّسَالَةَ']);
		await pick(scope, 'Pelaku (ḍamīr)', '2fs');
		expect(await arabic(scope)).toEqual(['كَتَبْتِ', 'الرِّسَالَةَ']);
		await expect(translation(scope)).toHaveText('Kamu (pr) telah menulis surat itu.');
		await pick(scope, 'Pelaku (ḍamīr)', '1p');
		await expect(translation(scope)).toHaveText('Kami / kita telah menulis surat itu.');
	});

	test('shows the table form next to a verb that takes a linking vowel, and the sources', async ({
		page
	}) => {
		const scope = card(page);
		await pick(scope, 'Pelaku (ḍamīr)', '3fs');
		await expect(scope.locator('[data-slot="verb"] [data-table-form]')).toContainText('كَتَبَتْ');
		await expect(scope).toContainText('harakat penghubung');
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		await expect(scope.locator('[data-table-form]')).toHaveCount(0);
		const sources = scope.locator('[data-sources]');
		await expect(sources).toContainText('Wiktionary');
		await expect(sources).toContainText('CC BY-SA 4.0');
		await expect(
			sources.locator('a[href^="https://en.wiktionary.org/wiki/"]').first()
		).toBeVisible();
	});

	test('negation uses لَمْ and لَنْ with the recorded forms', async ({ page }) => {
		const scope = card(page);
		await pick(scope, 'Bentuk fi‘il', 'jussive');
		expect(await arabic(scope)).toEqual(['لَمْ', 'يَكْتُبِ', 'الطَّالِبُ', 'الرِّسَالَةَ']);
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		await pick(scope, 'Bentuk fi‘il', 'subjunctive');
		expect(await arabic(scope)).toEqual(['لَنْ', 'يَكْتُبُوا', 'الرِّسَالَةَ']);
		await expect(translation(scope)).toHaveText('Mereka (lk) tidak akan menulis surat itu.');
	});

	test('mu‘tal verbs keep their recorded forms (ajwaf, nāqiṣ, mithāl)', async ({ page }) => {
		const scope = card(page);
		await scope.getByRole('button', { name: /Ganti Fi‘il/ }).click();
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await dialog.locator('[data-choice="wikt-baa"]').click();
		expect(await arabic(scope)).toEqual(['بَاعَ', 'الطَّالِبُ', 'الْكِتَابَ']);
		await pick(scope, 'Pelaku (ḍamīr)', '1s');
		expect((await arabic(scope))[0]).toBe('بِعْتُ');
		await expect(scope).toContainText('mu‘tal ajwaf');
		await scope.getByRole('button', { name: /Ganti Fi‘il/ }).click();
		await dialog.locator('[data-choice="wikt-bana"]').click();
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		expect((await arabic(scope))[0]).toBe('بَنَوُا');
		await scope.getByRole('button', { name: /Ganti Fi‘il/ }).click();
		await dialog.locator('[data-choice="wikt-wajada"]').click();
		await pick(scope, 'Pelaku (ḍamīr)', '2ms');
		await pick(scope, 'Bentuk fi‘il', 'imperative');
		expect((await arabic(scope))[0]).toBe('جِدِ');
	});

	test('passive drops the doer, agrees with the nā’ib and refuses unnatural persons', async ({
		page
	}) => {
		const scope = card(page);
		await pick(scope, 'Aktif atau pasif', 'passive');
		expect(await arabic(scope)).toEqual(['كُتِبَ', 'الْكِتَابُ']);
		await expect(scope.locator('[data-slot="object"]')).toContainText('Nā’ib al-fā‘il');
		await expect(scope.locator('[data-slot="agent"]')).toHaveCount(0);
		await expect(
			scope.getByLabel('Pelaku (ḍamīr)', { exact: true }).locator('option[value="1s"]')
		).toBeDisabled();
		await scope.getByText('Mengapa sebagian pilihan belum tersedia').click();
		await expect(scope.locator('[data-refused="1s"]')).toContainText('tidak lazim');
		await scope.getByRole('button', { name: /Ganti Objek/ }).click();
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await dialog.locator('[data-choice="msa-risalah"]').click();
		expect(await arabic(scope)).toEqual(['كُتِبَتِ', 'الرِّسَالَةُ']);
		await expect(scope.getByLabel('Pelaku (ḍamīr)', { exact: true })).toHaveValue('3fs');
	});

	test('transitive and intransitive verbs differ, and a rejected choice shows its reason', async ({
		page
	}) => {
		const scope = card(page);
		await scope.getByRole('button', { name: /Ganti Fi‘il/ }).click();
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await dialog.locator('[data-choice="wikt-jalasa"]').click();
		expect(await arabic(scope)).toEqual(['جَلَسَ', 'الطَّالِبُ']);
		await expect(scope.locator('[data-slot="object"]')).toHaveCount(0);
		await expect(
			scope.getByLabel('Aktif atau pasif', { exact: true }).locator('option[value="passive"]')
		).toBeDisabled();
		await scope.getByRole('button', { name: /Ganti Fi‘il/ }).click();
		await dialog.locator('[data-choice="wikt-bana"]').click();
		await scope.getByRole('button', { name: /Ganti Objek/ }).click();
		await expect(dialog.locator('[data-reason="msa-risalah"]')).toContainText('dapat dibangun');
		await expect(dialog.locator('[data-blocked="msa-risalah"]')).toBeDisabled();
	});

	test('Escape closes the dialog, focus returns, search filters, Reset restores the original', async ({
		page
	}) => {
		const scope = card(page);
		const trigger = scope.getByRole('button', { name: /Ganti Fi‘il/ });
		await trigger.focus();
		await page.keyboard.press('Enter');
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await expect(dialog).toBeVisible();
		await dialog.getByRole('searchbox').fill('بنى');
		await expect(dialog.locator('[data-choice]')).toHaveCount(1);
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
		await expect(trigger).toBeFocused();
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		await pick(scope, 'Bentuk fi‘il', 'present');
		await expect(translation(scope)).toContainText('menulis');
		await scope.getByRole('button', { name: 'Reset', exact: true }).click();
		expect(await arabic(scope)).toEqual(['كَتَبَ', 'الطَّالِبُ', 'الرِّسَالَةَ']);
		await expect(translation(scope)).toHaveText('Murid itu telah menulis surat itu.');
	});

	test('the choice is restored after a reload and Reset removes it', async ({ page }) => {
		const scope = card(page);
		await pick(scope, 'Pelaku (ḍamīr)', '3mp');
		await expect(translation(scope)).toHaveText('Mereka (lk) telah menulis surat itu.');
		await expectStored(page, true);
		await page.reload();
		await expect(card(page).getByLabel('Pelaku (ḍamīr)', { exact: true })).toHaveValue('3mp');
		await expect(translation(card(page))).toHaveText('Mereka (lk) telah menulis surat itu.');
		await card(page).getByRole('button', { name: 'Reset', exact: true }).click();
		await expectStored(page, false);
		await page.reload();
		await expect(card(page).getByLabel('Pelaku (ḍamīr)', { exact: true })).toHaveValue('3ms');
	});
});
