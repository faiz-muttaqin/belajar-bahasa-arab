import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Automatic accessibility checks for the dynamic example cards. They cover what a script can
 * decide: accessible names, language of Arabic runs, a live region, the reasons for disabled
 * options, dialog focus and keyboard operation. They do not replace a screen reader or a real
 * device (those stay a human task).
 */

/** Text nodes with Arabic letters whose nearest `lang` is not "ar". */
async function arabicOutsideLangAr(scope: Locator): Promise<string[]> {
	return scope.evaluate((root) => {
		const arabic = /[؀-ۿ]/u;
		const bad: string[] = [];
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			const text = node.textContent ?? '';
			if (!arabic.test(text)) continue;
			const parent = node.parentElement;
			if (!parent || parent.closest('script, style, template')) continue;
			// Hidden content (a closed dialog, a closed <details>) is not read.
			if (!parent.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true })) continue;
			const lang = parent.closest('[lang]')?.getAttribute('lang') ?? '';
			if (!lang.startsWith('ar')) bad.push(text.trim().slice(0, 60));
		}
		return bad;
	});
}

/** The converse: an element marked lang="ar" must contain Arabic letters (not Latin text). */
async function langArWithoutArabic(scope: Locator): Promise<string[]> {
	return scope.evaluate((root) => {
		const arabic = /[\u0600-\u06ff]/u;
		const bad: string[] = [];
		for (const element of root.querySelectorAll('[lang="ar"], [lang^="ar-"]')) {
			const text = element.textContent ?? '';
			if (text.trim() && !arabic.test(text)) bad.push(text.trim().slice(0, 60));
		}
		return bad;
	});
}

/** Interactive elements without any accessible name. */
async function unnamedControls(scope: Locator): Promise<string[]> {
	return scope.evaluate((root) => {
		const missing: string[] = [];
		const visible = (element: Element) =>
			(element as HTMLElement).checkVisibility({ checkVisibilityCSS: true });
		for (const element of root.querySelectorAll('button, select, input, summary, a[href]')) {
			if (!visible(element)) continue;
			const labelled = element.getAttribute('aria-labelledby');
			const byLabel = (element as HTMLInputElement).labels?.length
				? [...(element as HTMLInputElement).labels!].map((l) => l.textContent).join(' ')
				: '';
			const name = (
				element.getAttribute('aria-label') ||
				(labelled ? document.getElementById(labelled)?.textContent : '') ||
				byLabel ||
				element.textContent ||
				element.getAttribute('title') ||
				''
			).trim();
			if (!name) missing.push(element.tagName.toLowerCase() + ' ' + element.outerHTML.slice(0, 80));
		}
		return missing;
	});
}

const card = (page: Page) => page.locator('[data-paradigm-card]');

test.describe('tashrif dinamis card', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/kaidah/praktik/');
		await expect(card(page).getByLabel('Pelaku (ḍamīr)', { exact: true })).toBeVisible();
	});

	test('every control has a name and every Arabic run has lang="ar"', async ({ page }) => {
		expect(await unnamedControls(card(page))).toEqual([]);
		expect(await arabicOutsideLangAr(card(page))).toEqual([]);
		// After changes that put Arabic into markers, explanations, notices and reasons.
		await card(page).getByLabel('Pelaku (ḍamīr)', { exact: true }).selectOption('3fs');
		await card(page).getByLabel('Aktif atau pasif', { exact: true }).selectOption('passive');
		await card(page).getByText('Mengapa sebagian pilihan belum tersedia').click();
		expect(await arabicOutsideLangAr(card(page))).toEqual([]);
		expect(await langArWithoutArabic(card(page))).toEqual([]);
		expect(await unnamedControls(card(page))).toEqual([]);
	});

	test('a change is announced in a polite live region', async ({ page }) => {
		const live = card(page).locator('[aria-live="polite"]');
		await expect(live).toHaveCount(1);
		await card(page).getByLabel('Pelaku (ḍamīr)', { exact: true }).selectOption('3mp');
		await expect(live).not.toHaveText('');
		await card(page).getByRole('button', { name: 'Reset', exact: true }).click();
		await expect(live).toContainText('dikembalikan');
	});

	test('every disabled option is explained in the list of reasons', async ({ page }) => {
		await card(page).getByLabel('Aktif atau pasif', { exact: true }).selectOption('passive');
		const disabled = await card(page)
			.locator('select option[disabled]')
			.evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value));
		expect(disabled.length).toBeGreaterThan(5);
		await card(page).getByText('Mengapa sebagian pilihan belum tersedia').click();
		for (const value of disabled) {
			await expect(card(page).locator(`[data-refused="${value}"]`).first(), value).toBeVisible();
		}
	});

	test('can be operated with the keyboard only, and the dialog keeps focus inside', async ({
		page
	}) => {
		// Tab reaches every control of the card in reading order (a select cannot be changed by
		// a script-driven key press on every platform, so the order and Enter/Space are checked).
		await card(page).getByRole('button', { name: 'Reset', exact: true }).focus();
		const reached = new Set<string>();
		for (let i = 0; i < 14; i++) {
			await page.keyboard.press('Tab');
			const name = await page.evaluate(() => {
				const element = document.activeElement as HTMLElement | null;
				if (!element || !element.closest('[data-paradigm-card]')) return '';
				return (element.getAttribute('aria-label') || element.textContent || '')
					.trim()
					.slice(0, 40);
			});
			if (name) reached.add(name);
		}
		for (const expected of ['Pelaku (ḍamīr)', 'Bentuk fi‘il', 'Aktif atau pasif'])
			expect([...reached], expected).toContain(expected);
		expect(
			[...reached].some((name) => name.startsWith('Sebut pelaku') || name.startsWith('Pakai ḍamīr'))
		).toBe(true);
		expect([...reached].some((name) => name.startsWith('Ganti'))).toBe(true);
		const summary = card(page).getByText('Mengapa sebagian pilihan belum tersedia');
		await summary.focus();
		await page.keyboard.press('Enter');
		await expect(card(page).locator('details[data-refusals]')).toHaveAttribute('open', '');
		const trigger = card(page).getByRole('button', { name: /Ganti Fi‘il/ });
		await trigger.focus();
		await page.keyboard.press('Enter');
		const dialog = page.getByRole('dialog', { name: 'Cari pengganti kata' });
		await expect(dialog).toBeVisible();
		// A native modal dialog moves focus inside itself when it opens.
		expect(await dialog.evaluate((node) => node.contains(document.activeElement))).toBe(true);
		for (let i = 0; i < 12; i++) {
			await page.keyboard.press('Tab');
			expect(await dialog.evaluate((node) => node.contains(document.activeElement))).toBe(true);
		}
		expect(await unnamedControls(dialog)).toEqual([]);
		expect(await arabicOutsideLangAr(dialog)).toEqual([]);
		await page.keyboard.press('Escape');
		await expect(trigger).toBeFocused();
	});
});

test.describe('G-03, G-04 and G-05 pickers with the new frames', () => {
	test('the dialog and the chosen frame name every control and mark the Arabic', async ({
		page
	}) => {
		for (const [path, id, button] of [
			['/kaidah/frasa/', 'idafah-door', /Ganti Muḍāf/],
			['/kaidah/kalimat/', 'verbal-past', /Ganti Fi‘il/],
			['/kaidah/klausa/', 'if-study', /Ganti Fi‘il muḍāri‘/]
		] as const) {
			await page.goto(path);
			const figure = page.locator(`figure[data-inline-example="${id}"]`);
			await figure.getByRole('button', { name: button }).first().click();
			const dialog = page.getByRole('dialog', { name: 'Pilih variasi contoh' });
			await expect(dialog).toBeVisible();
			expect(await unnamedControls(dialog), path).toEqual([]);
			expect(await arabicOutsideLangAr(dialog), path).toEqual([]);
			await page.keyboard.press('Escape');
			await expect(dialog).not.toBeVisible();
		}
	});
});

test.describe('G-04 and G-05 cards that host the new frames', () => {
	const cases = [
		['/kaidah/kalimat/', 'nominal-simple', 'Ganti Topik / ism', 'pl-schools'],
		['/kaidah/kalimat/', 'verbal-past', 'Ganti Fi‘il', 'pd-they-write'],
		['/kaidah/klausa/', 'and-two-actions', 'Ganti Fi‘il', 'pd-athaf-sell-find'],
		['/kaidah/klausa/', 'then-sequence', 'Ganti Fi‘il', 'pd-then-sit-absent']
	] as const;

	for (const [path, id, button, frame] of cases) {
		test(`${id}: the card is clean before and after choosing ${frame}`, async ({ page }) => {
			await page.goto(path);
			const figure = page.locator(`figure[data-inline-example="${id}"]`);
			await expect(figure).toBeVisible();
			const scan = async (label: string) => {
				expect(await arabicOutsideLangAr(figure), label).toEqual([]);
				expect(await langArWithoutArabic(figure), label).toEqual([]);
				expect(await unnamedControls(figure), label).toEqual([]);
			};
			await scan('before');
			await figure
				.getByRole('button', { name: new RegExp(button) })
				.first()
				.click();
			const dialog = page.getByRole('dialog', { name: 'Pilih variasi contoh' });
			await dialog.locator(`[data-inline-choice="${frame}"]`).click();
			await expect(dialog).not.toBeVisible();
			await expect(figure).toHaveAttribute('data-inline-selected', frame);
			await scan('after');
		});
	}
});
