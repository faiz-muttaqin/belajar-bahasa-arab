import { expect, test, type Page } from '@playwright/test';

const OVERFLOW = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

/** Every run of Arabic letters on the page sits inside an element with lang="ar". */
async function arabicOutsideLangAr(page: Page, scope: string) {
	return page.evaluate((selector) => {
		const root = document.querySelector(selector);
		if (!root) return ['scope missing'];
		const bad: string[] = [];
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			const text = node.textContent ?? '';
			if (!/\p{Script=Arabic}/u.test(text)) continue;
			const holder = node.parentElement?.closest('[lang]');
			if (holder?.getAttribute('lang') !== 'ar') bad.push(text.trim().slice(0, 40));
		}
		return bad;
	}, scope);
}

test.describe('index and navigation', () => {
	test('lists the twelve pilot roots and opens one', async ({ page }) => {
		await page.goto('/akar/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Keluarga akar');
		await expect(page.locator('[data-root-index] > li')).toHaveCount(12);
		await page.locator('[data-root-index] a', { hasText: 'غ ف ر' }).click();
		await expect(page).toHaveURL(/\/akar\/ghfr\/$/);
		const heading = page.getByRole('heading', { level: 1 });
		await expect(heading).toHaveText('غ ف ر');
		await expect(heading).toHaveAttribute('lang', 'ar');
		await expect(heading).toHaveAttribute('dir', 'rtl');
	});

	test('back and forward keep working after client-side navigation', async ({ page }) => {
		await page.goto('/akar/');
		await page.locator('[data-root-index] a', { hasText: 'ك ت ب' }).click();
		await expect(page).toHaveURL(/\/akar\/ktb\/$/);
		await page.goBack();
		await expect(page).toHaveURL(/\/akar\/$/);
		await page.goForward();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('ك ت ب');
	});

	test('the reference pages link to the root families', async ({ page }) => {
		await page.goto('/rujukan/');
		await page.getByRole('link', { name: /Keluarga akar/ }).click();
		await expect(page).toHaveURL(/\/akar\/$/);
	});
});

test.describe('the root page of غ ف ر', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/akar/ghfr/');
	});

	test('shows the core meaning with its quotations and sources', async ({ page }) => {
		const core = page.locator('[data-root-core]');
		await expect(core.getByRole('heading', { name: 'Makna inti' })).toBeVisible();
		await expect(core.getByText('menutup atau menyelubungi')).toBeVisible();
		await expect(core.locator('blockquote[lang="ar"][dir="rtl"]').first()).toContainText(
			'الغفر: الستر'
		);
		await expect(
			core.getByText(/Kutipan bahasa Inggris, belum diterjemahkan/).first()
		).toBeVisible();
		await expect(core.getByText(/Maqāyīs al-Lugha/).first()).toBeVisible();
	});

	test('groups the owner’s example words by kind, each with its label', async ({ page }) => {
		const kindOf = async (lemma: string) =>
			page
				.locator('li[id^="ghfr-"]', { has: page.locator('[lang="ar"]', { hasText: lemma }) })
				.first()
				.locator('xpath=ancestor::li[starts-with(@id, "jenis-")]')
				.getByRole('heading', { level: 3 })
				.first()
				.innerText();
		expect(await kindOf('غَافِر')).toContain('Isim fā‘il');
		expect(await kindOf('مَغْفُور')).toContain('Isim maf‘ūl');
		expect(await kindOf('غَفَّار')).toContain('mubālaghah');
		expect(await kindOf('مِغْفَر')).toContain('Isim alat');
		expect(await kindOf('اِسْتِغْفَار')).toContain('Maṣdar');
	});

	test('an ambiguous pattern says the kind comes from a source', async ({ page }) => {
		const branch = page.locator('#ghfr-maghfirah');
		await expect(branch).toContainText('Pola ambigu: jenis dipilih berdasarkan sumber');
		await expect(branch.getByText('Lane’s Lexicon').first()).toBeAttached();
	});

	test('Asmaul Husna words say that the religious explanation awaits ustadz review', async ({
		page
	}) => {
		await expect(page.locator('#ghfr-ghaffar')).toContainText('menunggu tinjauan ustadz');
		await expect(page.locator('#ghfr-ghafara')).not.toContainText('menunggu tinjauan ustadz');
	});

	test('every Arabic run is marked lang="ar" and the words are right-to-left', async ({ page }) => {
		expect(await arabicOutsideLangAr(page, 'main')).toEqual([]);
		const lemma = page.locator('#ghfr-mighfar [lang="ar"]').first();
		await expect(lemma).toHaveAttribute('dir', 'rtl');
	});
});

test.describe('roots with several origins', () => {
	test('صبر keeps the origins apart and numbers each branch', async ({ page }) => {
		await page.goto('/akar/sbr/');
		await expect(page.locator('[data-root-core]')).toContainText('tiga asal');
		await expect(page.locator('#sbr-sabara')).toContainText('Asal ke-1: menahan, bersabar');
		await expect(page.locator('#sbr-subr')).toContainText('Asal ke-2');
	});
});

test.describe('no-colour mode', () => {
	test('hides the colour cue and keeps every label', async ({ page }) => {
		await page.goto('/akar/ghfr/');
		const view = page.locator('[data-root-family]');
		await expect(view).toHaveAttribute('data-kind-colour', 'on');
		const dot = page.locator('[data-root-legend] .kind-dot').first();
		await expect(dot).toBeVisible();
		const labels = await page.locator('[data-root-legend] .kind-chip').allInnerTexts();
		expect(labels.length).toBeGreaterThan(5);

		await page.getByLabel('Tanpa warna jenis kata').check();
		await expect(view).toHaveAttribute('data-kind-colour', 'off');
		await expect(dot).toBeHidden();
		expect(await page.locator('[data-root-legend] .kind-chip').allInnerTexts()).toEqual(labels);
		await expect(page.locator('#jenis-isim-ala h3')).toContainText('Isim alat');

		await page.getByLabel('Tanpa warna jenis kata').uncheck();
		await expect(view).toHaveAttribute('data-kind-colour', 'on');
	});
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the index and a root page are complete static HTML', async ({ page }) => {
		await page.goto('/akar/');
		await expect(page.locator('[data-root-index] > li')).toHaveCount(12);
		await page.goto('/akar/ghfr/');
		await expect(page.locator('#ghfr-ghaffar')).toBeAttached();
		await expect(page.locator('#jenis-isim-ala')).toContainText('مِغْفَر');
		await expect(page.locator('[data-root-core] blockquote').first()).toBeVisible();
		await expect(page.locator('#ghfr-ghafara details summary')).toBeVisible();
		// The colour switch needs JavaScript and is not rendered without it; the labels are.
		await expect(page.getByLabel('Tanpa warna jenis kata')).toHaveCount(0);
		await expect(page.locator('[data-root-legend] .kind-chip').first()).toBeVisible();
	});

	test('the page metadata is in the static document', async ({ page }) => {
		await page.goto('/akar/alm/');
		await expect(page).toHaveTitle(/Akar ع ل م/);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			'content',
			/ع ل م.*cabang kata/
		);
	});
});

test.describe('widths', () => {
	for (const width of [320, 390, 768, 1440]) {
		test(`/akar/ and /akar/ghfr/ do not scroll sideways at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			for (const path of ['/akar/', '/akar/ghfr/', '/akar/sbr/']) {
				await page.goto(path);
				expect(await page.evaluate(OVERFLOW), `${path} at ${width}px`).toBeLessThanOrEqual(0);
			}
		});
	}
});

test.describe('Keluarga kata in the word detail cards', () => {
	test('the verb glossary dialog shows the family of a curated root and links to it', async ({
		page
	}) => {
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		const modal = page.getByRole('dialog');
		const card = modal.locator('[data-root-family-card="ghfr"]');
		await expect(card.getByRole('heading', { name: /Keluarga kata/ })).toBeVisible();
		await expect(card).toContainText('Makna inti:');
		expect(await card.locator('li').count()).toBeLessThanOrEqual(6);
		await expect(card.locator('li', { hasText: 'غَافِر' })).toContainText('Isim fā‘il');
		await card.getByRole('link', { name: /Lihat keluarga akar/ }).click();
		await expect(page).toHaveURL(/\/akar\/ghfr\/$/);
	});

	test('a root that is not curated gets no Keluarga kata section', async ({ page }) => {
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /ضَرَبَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await expect(page.locator('[data-root-family-card]')).toHaveCount(0);
	});

	test('the card leaves out the word it belongs to', async ({ page }) => {
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		const card = page.getByRole('dialog').locator('[data-root-family-card="ghfr"]');
		await expect(card.locator('li', { hasText: 'غَفَرَ' })).toHaveCount(0);
	});

	test('the vocabulary card of an MSA word with a curated root shows its family', async ({
		page
	}) => {
		await page.goto('/kosakata/');
		const card = page.locator('article [data-root-family-card="ktb"]');
		await expect(card).toBeVisible();
		await expect(card.locator('xpath=ancestor::article')).toContainText('buku');
		await expect(card.getByRole('link', { name: /Lihat keluarga akar/ })).toHaveAttribute(
			'href',
			/\/akar\/ktb\/$/
		);
	});
});

test.describe('search', () => {
	test('the akar kind finds a root by its letters and by a branch', async ({ page }) => {
		await page.goto('/cari/?jenis=akar&q=%D8%BA%D9%81%D8%B1');
		const result = page.getByRole('link', { name: /Keluarga akar/ }).first();
		await expect(result).toBeVisible();
		await expect(result).toHaveAttribute('href', /\/akar\/ghfr\/$/);
		await page.getByLabel('Kata atau frasa').fill('مغفرة');
		await expect(page.getByRole('link', { name: /Keluarga akar/ }).first()).toHaveAttribute(
			'href',
			/\/akar\/ghfr\/$/
		);
	});

	test('the kind filter lists Keluarga akar', async ({ page }) => {
		await page.goto('/cari/');
		await expect(page.getByLabel('Jenis materi')).toContainText('Keluarga akar');
	});
});
