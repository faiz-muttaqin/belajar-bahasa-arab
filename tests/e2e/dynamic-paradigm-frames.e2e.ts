import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * D-05 (extension): G-03 iḍāfah-door, G-04 SentenceGloss and G-05 ClauseGloss cards gain frames
 * whose verbs are cells of the recorded paradigm table. Arabic is compared after NFC
 * normalisation because the curriculum data orders shadda and fatḥa differently from typed text.
 */
const nfc = (text: string) => text.normalize('NFC');
const modalOf = (page: Page) => page.getByRole('dialog', { name: 'Pilih variasi contoh' });
const tokensOf = async (card: Locator) =>
	(await card.locator('[data-irab] > span[lang="ar"]').allInnerTexts()).map(nfc);

async function expectNoOverflow(page: Page) {
	const size = await page.evaluate(() => ({
		scroll: document.documentElement.scrollWidth,
		client: document.documentElement.clientWidth
	}));
	expect(size.scroll).toBeLessThanOrEqual(size.client);
}

async function pickVerb(page: Page, card: Locator, choice: string) {
	await card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' }).click();
	const modal = modalOf(page);
	await expect(modal).toBeVisible();
	await modal.locator(`[data-inline-choice="${choice}"]`).click();
	await expect(modal).not.toBeVisible();
}

test.describe('G-04 cards with paradigm frames', () => {
	test('a pronoun doer replaces the whole sentence: no fā‘il token, plural verb, translation', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="verbal-past"]');
		await pickVerb(page, card, 'pd-they-write');
		expect(await tokensOf(card)).toEqual([nfc('كَتَبُوا'), nfc('الرِّسَالَةَ')]);
		await expect(card.locator('[data-role="agent"]')).toHaveCount(0);
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Mereka (lk) telah menulis surat itu.'
		);
		await expect(card).toContainText('wāw jamā‘ah');
		await card.getByRole('button', { name: 'Reset contoh' }).click();
		await expect(card).toHaveAttribute('data-inline-selected', 'verbal-past');
		expect(await tokensOf(card)).toContain(nfc('كَتَبَ'));
	});

	test('a hollow verb keeps its recorded jussive after لَمْ and a defective verb its subjunctive', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="negation-lam"]');
		await pickVerb(page, card, 'pd-neg-sell');
		expect(await tokensOf(card)).toEqual([nfc('لَمْ'), nfc('يَبِعْ'), nfc('الطَّالِبُ'), nfc('الْكِتَابَ')]);
		await expect(card.locator('[data-role="verb"]')).toHaveAttribute('data-mood', 'jussive');
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Murid itu tidak menjual buku itu (pada waktu lampau).'
		);
		await pickVerb(page, card, 'pd-neg-build');
		expect(await tokensOf(card)).toContain(nfc('يَبْنِيَ'));
		await expect(card.locator('[data-role="verb"]')).toHaveAttribute('data-mood', 'subjunctive');
	});

	test('the passive of a mu‘tal verb and the imperfect passive are real options, not gaps', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="passive-writing"]');
		await card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' }).click();
		const modal = modalOf(page);
		await expect(modal.locator('[data-inline-blocked="gap-passive-mutal"]')).toHaveCount(0);
		await expect(modal.locator('[data-inline-blocked="gap-passive-present"]')).toHaveCount(0);
		await modal.locator('[data-inline-choice="pd-passive-sell"]').click();
		expect(await tokensOf(card)).toEqual([nfc('بِيعَ'), nfc('الْكِتَابُ')]);
		await expect(card.locator('[data-inline-translation]')).toHaveText('Buku itu telah dijual.');
		await card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' }).click();
		await modal.locator('[data-inline-choice="pd-passive-write-present"]').click();
		expect(await tokensOf(card)).toEqual([nfc('يُكْتَبُ'), nfc('الدَّرْسُ')]);
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Pelajaran itu ditulis (konteks nonlampau).'
		);
	});

	test('Escape closes the dialog and returns focus to the trigger', async ({ page }) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="verbal-past"]');
		const trigger = card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' });
		await trigger.focus();
		await page.keyboard.press('Enter');
		const modal = modalOf(page);
		await expect(modal).toBeVisible();
		await modal.getByRole('searchbox').fill('kami');
		await expect(modal.locator('[data-inline-choice="pd-we-sit"]')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(modal).not.toBeVisible();
		await expect(trigger).toBeFocused();
	});
});

test.describe('G-05 condition cards with paradigm frames', () => {
	test('jazm shows as a dropped weak letter on a defective verb', async ({ page }) => {
		await page.goto('/kaidah/klausa/');
		const card = page.locator('figure[data-inline-example="if-study"]');
		await card
			.getByRole('button', { name: /Ganti Fi‘il muḍāri‘/ })
			.first()
			.click();
		const modal = modalOf(page);
		await modal.locator('[data-inline-choice="pd-if-build-sell"]').click();
		await expect(card.locator('[data-inline-translation]')).toHaveText(
			'Jika kamu membangun, kamu akan menjual.'
		);
		const text = nfc(await card.innerText());
		expect(text).toContain(nfc('تَبْنِ'));
		expect(text).toContain(nfc('تَبِعْ'));
		await expect(card).toContainText('gugurnya huruf ‘illat akhir');
		await card.getByRole('button', { name: 'Reset contoh' }).click();
		await expect(card).toHaveAttribute('data-inline-selected', 'if-study');
	});
});

test.describe('G-03 iḍāfah-door', () => {
	test('is interactive: the whole phrase, glosses and translation change together', async ({
		page
	}) => {
		await page.goto('/kaidah/frasa/');
		const card = page.locator('figure[data-inline-example="idafah-door"]');
		await card
			.getByRole('button', { name: /Ganti Muḍāf/ })
			.first()
			.click();
		const modal = modalOf(page);
		await expect(modal).toBeVisible();
		await modal.locator('[data-inline-choice="idafah-door-school"]').click();
		expect(await tokensOf(card)).toEqual([nfc('بَابُ'), nfc('الْمَدْرَسَةِ')]);
		await expect(card.locator('[data-inline-translation]')).toHaveText('Pintu sekolah itu.');
		await card
			.getByRole('button', { name: /Ganti Muḍāf/ })
			.first()
			.click();
		await modal.locator('[data-inline-choice="idafah-door-letter-student"]').click();
		expect(await tokensOf(card)).toEqual([nfc('رِسَالَةُ'), nfc('الطَّالِبِ')]);
		await expect(card.locator('[data-inline-translation]')).toHaveText('Surat murid itu.');
		await card.getByRole('button', { name: 'Reset contoh' }).click();
		expect(await tokensOf(card)).toEqual([nfc('بَابُ'), nfc('الْبَيْتِ')]);
	});
});

test.describe('on a 375 px screen', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('the dialog fits and the page does not overflow after a paradigm frame', async ({
		page
	}) => {
		await page.goto('/kaidah/kalimat/');
		const card = page.locator('figure[data-inline-example="verbal-past"]');
		await card.locator('[data-role="verb"]').getByRole('button', { name: 'Ganti Fi‘il' }).click();
		const modal = modalOf(page);
		const box = await modal.boundingBox();
		expect(box!.x).toBeGreaterThanOrEqual(0);
		expect(box!.x + box!.width).toBeLessThanOrEqual(375);
		await modal.locator('[data-inline-choice="pd-you-f-build"]').click();
		expect(await tokensOf(card)).toEqual([nfc('تَبْنِينَ'), nfc('الْبَيْتَ')]);
		await expectNoOverflow(page);

		await page.goto('/kaidah/frasa/');
		const door = page.locator('figure[data-inline-example="idafah-door"]');
		await door
			.getByRole('button', { name: /Ganti Muḍāf/ })
			.first()
			.click();
		await modal.locator('[data-inline-choice="idafah-door-book-teacher"]').click();
		expect(await tokensOf(door)).toEqual([nfc('كِتَابُ'), nfc('الْأُسْتَاذِ')]);
		await expectNoOverflow(page);
	});
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('the original iḍāfah-door phrase and G-04 sentences stay as text without edit buttons', async ({
		page
	}) => {
		await page.goto('/kaidah/frasa/');
		const door = page.locator('figure[data-inline-example="idafah-door"]');
		expect(await tokensOf(door)).toEqual([nfc('بَابُ'), nfc('الْبَيْتِ')]);
		await expect(door.locator('[data-inline-translation]')).toHaveText('Pintu rumah itu.');
		await expect(door.getByRole('button')).toHaveCount(0);
		await page.goto('/kaidah/kalimat/');
		const verbal = page.locator('figure[data-inline-example="verbal-past"]');
		expect(await tokensOf(verbal)).toContain(nfc('كَتَبَ'));
		await expect(page.getByRole('button', { name: /Ganti/ })).toHaveCount(0);
		await expectNoOverflow(page);
	});
});
