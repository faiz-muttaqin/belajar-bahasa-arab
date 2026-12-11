import { expect, test, type Locator, type Page } from '@playwright/test';

const url = '/kaidah/kalimat/';

const groups = [
	['nominal', 3],
	['verbal', 4],
	['passive', 4],
	['negation', 4],
	['nawasikh', 3],
	['questions', 4],
	['kana-sisters', 4],
	['inna-sisters', 4],
	['negation-nominal', 3],
	['la-jins', 3],
	['la-nahiyah', 3],
	['hamzah', 2],
	['ism-istifham', 8],
	['khabar-types', 5],
	['two-objects', 2],
	['agreement-plural', 4],
	['amr', 4],
	['an-li-nasb', 4],
	['lam-majzum', 4],
	['lan-mansub', 4],
	['af-al-khamsah', 5],
	['masdar-sarih', 4]
] as const;

const word = (scope: Locator, text: string) =>
	scope.getByRole('button', { name: text, exact: true });
const overflow = (page: Page) =>
	page.evaluate(() => ({
		page: document.documentElement.scrollWidth,
		viewport: document.documentElement.clientWidth
	}));

test('G-04 shows twenty-five sourced groups (twenty-two with the word-role explorer), each with its limit, sources and word-role explorer', async ({
	page
}) => {
	await page.goto(url);
	await expect(page.locator('section[id] figure')).toHaveCount(98);
	for (const [id, count] of groups) {
		const section = page.locator(`section#${id}`);
		await expect(section.locator('figure'), id).toHaveCount(count);
		await expect(section, id).toContainText('Batas kaidah:');
		await expect(section.locator('details', { hasText: 'Sumber kaidah' }), id).toContainText(
			/Madinah Arabic|Wikisource/
		);
		await expect(section.locator('[data-word-role-explorer]'), id).toHaveCount(1);
	}
	await expect(page.locator('[data-scope-note]')).toContainText('لَا larangan');
	await expect(page.locator('nav[aria-label="Pilih kaidah kalimat"] a')).toHaveCount(25);
});

test('G-04 negation, lā and questions show the case or mood each rule teaches', async ({
	page
}) => {
	await page.goto(url);
	const jins = page.locator('#la-jins figure').first();
	await expect(jins.locator('[data-irab="nasb"]')).toContainText('fatḥa tanpa tanwin');
	const nahy = page.locator('#la-nahiyah figure');
	await expect(nahy.nth(0).locator('[data-mood="jussive"]')).toContainText('تَكْتُبْ');
	await expect(nahy.nth(1).locator('[data-mood="indicative"]')).toContainText('تَكْتُبُ');
	const kana = page.locator('#kana-sisters figure').first();
	await expect(kana.locator('[data-role="predicate"][data-irab="nasb"]')).toContainText('جَدِيدًا');
	const inna = page.locator('#inna-sisters figure').first();
	await expect(inna.locator('[data-role="topic"][data-irab="nasb"]')).toContainText('الْكِتَابَ');
	// An interrogative noun is mabnī: it has a role label but no case label.
	const ayna = page.locator('#ism-istifham figure').nth(3);
	await expect(ayna.locator('[data-role="question"]')).toContainText('أَيْنَ');
	await expect(ayna.locator('[data-role="question"]')).toHaveAttribute('data-irab', 'none');
	await expect(
		page.locator('#two-objects figure').first().locator('[data-role="object2"]')
	).toContainText('Maf‘ūl bih kedua');
});

test('G-04 word-role explorer works on a kāna sentence and a lā li-l-jins sentence', async ({
	page
}) => {
	await page.goto(url);
	const kana = page.locator('#kana-sisters [data-word-role-explorer]');
	await expect(kana.getByRole('button').first()).toBeVisible(); // hydrated
	await expect(kana.locator('[data-wr-sentence]')).toHaveCount(4);
	await word(kana, 'الْكِتَابُ').click();
	const panel = kana.locator('[data-wr-panel]');
	await expect(panel).toBeVisible();
	await expect(panel).toContainText('Ism kāna');
	await expect(panel).toContainText('Buku itu tidak baru.');
	await expect(panel).toContainText('Al-Ājurrūmiyyah');
	await expect(panel).toContainText('Status: draf');
	await expect(panel.getByRole('link', { name: 'Kaidah saudara kāna' })).toHaveAttribute(
		'href',
		/\/kaidah\/kalimat\/#kana-sisters$/
	);
	// The word it works on is marked with text, and the khabar answers to it.
	await expect(word(kana, 'جَدِيدًا')).toHaveAttribute('data-state', 'related');

	const la = page.locator('#la-jins [data-word-role-explorer]');
	await word(la, 'رَجُلَ').click();
	await expect(la.locator('[data-wr-panel]')).toContainText('Ism lā');
	await expect(la.locator('[data-wr-panel]')).toContainText('fatḥah tanpa tanwin');

	const questions = page.locator('#ism-istifham [data-word-role-explorer]');
	await word(questions, 'أَيْنَ').click();
	const qPanel = questions.locator('[data-wr-panel]');
	await expect(qPanel).toContainText('Ism istifhām');
	await expect(qPanel).toContainText('Sekaligus: Ẓarf, Khabar');
});

test('G-04 change steps show a kāna and an inna sentence being built, one step at a time', async ({
	page
}) => {
	await page.goto(url);
	const root = page.locator('#nawasikh [data-form-change-steps="cs-nominal-ke-kana"]');
	const lihat = root.getByRole('button', { name: 'Lihat perubahan', exact: true });
	await expect(lihat).toBeVisible(); // hydrated
	await expect(root).toHaveAttribute('data-step', '0');
	await expect(root.locator('[data-fcs-row="before"]')).toContainText('الْكِتَابُ');
	await expect(root.locator('[data-fcs-row="after"]')).toContainText('كَانَ');
	await lihat.click();
	await expect(root.locator('[data-fcs-step="1"]')).toContainText('كَانَ ditambahkan di depan');
	await root.getByRole('button', { name: 'Berikutnya', exact: true }).click();
	await root.getByRole('button', { name: 'Berikutnya', exact: true }).click();
	const last = root.locator('[data-fcs-step="3"]');
	await expect(last).toContainText('جَدِيدٌ');
	await expect(last).toContainText('جَدِيدًا');
	await expect(last).toContainText('naṣb');
	await expect(last.getByRole('link', { name: /Al-Ājurrūmiyyah/ }).first()).toHaveAttribute(
		'href',
		/wikisource\.org/
	);

	await expect(page.locator('#nawasikh [data-form-change-steps]')).toHaveCount(2);
	await expect(page.locator('#negation [data-form-change-steps]')).toContainText('يَكْتُبْ');
	await expect(page.locator('#agreement-plural [data-form-change-steps]')).toContainText('كَتَبُوا');
});

test.describe('G-04 tap-the-word dissection', () => {
	const root = (page: Page, id: string) => page.locator(`[data-dissection="${id}"]`);
	const prompt = (scope: Locator, label: string) =>
		scope.locator('fieldset label', { hasText: label }).first();

	test('checks the learner’s taps for subject and predicate, then reveals the answer', async ({
		page
	}) => {
		await page.goto(url);
		const box = root(page, 'dx-nominal');
		await expect(box.locator('button[data-token-id]').first()).toBeVisible(); // hydrated
		await expect(box.locator('[data-result]')).toHaveCount(0);

		// A wrong choice is said to be wrong without giving the answer away.
		await prompt(box, 'Mubtada’').click();
		await box.locator('[data-token-id$=".t2"]').click();
		await box.getByRole('button', { name: 'Periksa', exact: true }).click();
		await expect(box.locator('[data-result="wrong"]')).toContainText('Belum tepat');
		await expect(box.locator('[data-result="wrong"]')).toContainText('Cari topik');
		await expect(box.locator('[data-dissection-translation]')).toHaveCount(0);

		// Tap again: the word moves to the right prompt.
		await box.locator('[data-token-id$=".t2"]').click();
		await box.locator('[data-token-id$=".t1"]').click();
		await prompt(box, 'Khabar').click();
		await box.locator('[data-token-id$=".t2"]').click();
		await expect(box.locator('[data-token-id$=".t2"]')).toHaveAttribute('aria-pressed', 'true');
		await expect(box.locator('[data-token-id$=".t2"]')).toContainText('Khabar');
		await box.getByRole('button', { name: 'Periksa', exact: true }).click();
		await expect(box.locator('[data-result="correct"]')).toHaveCount(2);
		await expect(box.locator('[data-dissection-live]')).toHaveText('Semua jawaban benar.');
		await expect(box.locator('[data-dissection-translation]')).toHaveText('Buku itu baru.');

		await box.getByRole('button', { name: 'Ulangi', exact: true }).click();
		await expect(box.locator('[data-result]')).toHaveCount(0);
		await expect(box.locator('[data-token-id][aria-pressed="true"]')).toHaveCount(0);

		await box.locator('summary').click();
		await expect(box.locator('details')).toContainText('الْكِتَابُ');
		await expect(box.locator('details')).toContainText('marfū‘');
	});

	test('accepts a multi-word khabar and a fi‘il, fā‘il and maf‘ūl bih split', async ({ page }) => {
		await page.goto(url);
		const syibh = root(page, 'dx-nominal-syibh');
		await expect(syibh.locator('button[data-token-id]').first()).toBeVisible();
		await prompt(syibh, 'Mubtada’').click();
		await syibh.locator('[data-token-id$=".t1"]').click();
		await prompt(syibh, 'Khabar').click();
		await syibh.locator('[data-token-id$=".t2"]').click();
		await syibh.getByRole('button', { name: 'Periksa', exact: true }).click();
		await expect(syibh.locator('[data-result="incomplete"]')).toContainText('Belum lengkap');
		await syibh.locator('[data-token-id$=".t3"]').click();
		await syibh.getByRole('button', { name: 'Periksa', exact: true }).click();
		await expect(syibh.locator('[data-result="correct"]')).toHaveCount(2);

		const verbal = root(page, 'dx-verbal');
		await expect(verbal.locator('button[data-token-id]').first()).toBeVisible();
		for (const [label, n] of [
			['Fi‘il', 1],
			['Fā‘il', 2],
			['Maf‘ūl bih', 3]
		] as const) {
			await prompt(verbal, label).click();
			await verbal.locator(`[data-token-id$=".t${n}"]`).click();
		}
		await verbal.getByRole('button', { name: 'Periksa', exact: true }).click();
		await expect(verbal.locator('[data-result="correct"]')).toHaveCount(3);
	});

	test('works with the keyboard', async ({ page }) => {
		await page.goto(url);
		const box = root(page, 'dx-kana');
		await expect(box.locator('button[data-token-id]').first()).toBeVisible();
		await box.locator('fieldset input[type="radio"]').first().focus();
		await page.keyboard.press('Space');
		const second = box.locator('[data-token-id$=".t2"]');
		await second.focus();
		await page.keyboard.press('Enter');
		await expect(second).toHaveAttribute('aria-pressed', 'true');
		await expect(second).toContainText('Ism kāna');
	});
});

test.describe('G-04 right-to-left text', () => {
	test('every Arabic span is marked Arabic and right to left', async ({ page }) => {
		await page.goto(url);
		const bad = await page.evaluate(() => {
			const spans = [
				...document.querySelectorAll('[data-dissection] [lang="ar"], figure [lang="ar"]')
			];
			return {
				count: spans.length,
				wrong: spans.filter((el) => (el as HTMLElement).dir !== 'rtl').length
			};
		});
		expect(bad.count).toBeGreaterThan(150);
		expect(bad.wrong).toBe(0);
		await expect(page.locator('html')).toHaveAttribute('lang', 'id');
		await expect(
			page.locator('#kana-sisters figure').first().locator('[dir="rtl"]').first()
		).toBeVisible();
	});
});

test.describe('G-04 at 375 px with JavaScript', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('shows the explorer, steps and exercises without horizontal scrolling', async ({ page }) => {
		await page.goto(url);
		const kana = page.locator('#kana-sisters [data-word-role-explorer]');
		await word(kana, 'الْكِتَابُ').click();
		await page
			.locator('#nawasikh [data-form-change-steps]')
			.first()
			.getByRole('button', { name: 'Lihat perubahan' })
			.click();
		const box = page.locator('[data-dissection="dx-two-objects"]');
		await expect(box.locator('button[data-token-id]').first()).toBeVisible();
		await box.locator('details summary').click();
		const sizes = await overflow(page);
		expect(sizes.page).toBeLessThanOrEqual(sizes.viewport);
	});
});

test.describe('G-04 without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('keeps all 98 cards, the steps and the exercises readable, with answers behind native details', async ({
		page
	}) => {
		await page.goto(url);
		await expect(page.locator('section[id] figure')).toHaveCount(98);
		await expect(page.locator('[data-dissection]')).toHaveCount(13);
		// No tap targets without JavaScript; the exercise says what to find and the answer is a details.
		await expect(page.locator('[data-dissection] button')).toHaveCount(0);
		const box = page.locator('[data-dissection="dx-nominal"]');
		await expect(box).toContainText('Temukan peran berikut');
		await expect(box).toContainText('Mubtada’, Khabar');
		await box.locator('summary').click();
		await expect(box.locator('details')).toContainText('جَدِيدٌ');
		// Every rule keeps its own explanation, exercise and sources as native details.
		await page.locator('#la-jins summary').first().click();
		await expect(page.locator('#la-jins details').first()).toContainText('tanpa tanwin');
		await page.locator('#kana-sisters summary').first().click();
		await expect(page.locator('#kana-sisters details').first()).toContainText('marfū‘');
		// Step lists stay in the HTML with their reasons and sources.
		const steps = page.locator('#nawasikh [data-form-change-steps="cs-nominal-ke-kana"]');
		await expect(steps).toContainText('كَانَ ditambahkan di depan');
		await expect(steps).toContainText('Alasan');
		const sizes = await overflow(page);
		expect(sizes.page).toBeLessThanOrEqual(sizes.viewport);
	});
});
