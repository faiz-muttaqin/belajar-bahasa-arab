import { expect, test } from '@playwright/test';

test.describe('DZ-04 /doa/ without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });

	test('shows readings with dalil, source grade, draft label and no audio', async ({ page }) => {
		await page.goto('/belajar/');
		await page.getByRole('link', { name: 'Doa harian dan dzikir berdalil' }).click();
		await expect(page).toHaveURL(/\/doa\/$/);
		await expect(
			page.getByRole('heading', { name: 'Doa harian dan dzikir berdalil', level: 1 })
		).toBeVisible();
		await expect(page.getByText(/Draf bersumber · menunggu tinjauan ustadz/)).toBeVisible();
		await expect(page.locator('audio')).toHaveCount(0);
		await expect(page.locator('section[id][aria-labelledby$="-judul"]')).toHaveCount(4);
		await expect(page.locator('article')).toHaveCount(33);
		await expect(
			page.locator('article', { hasText: 'Draf · menunggu tinjauan ustadz' })
		).toHaveCount(33);

		const wake = page.locator('li#doa-bangun-tidur');
		await expect(wake.locator('p[lang="ar"][dir="rtl"]')).toContainText('أَحْيَانَا');
		await expect(wake.getByRole('link', { name: 'Shahih al-Bukhari 6324' })).toHaveAttribute(
			'href',
			'https://sunnah.com/bukhari:6324'
		);
		await expect(wake).toContainText('derajat belum dicatat');

		const sleep = page.locator('li#doa-syukur-sebelum-tidur');
		await expect(sleep).toContainText('penilaian dalam data sumber, apa adanya: Al-Albani: Sahih');

		const masjid = page.locator('li#doa-masuk-masjid');
		await expect(masjid.getByRole('link', { name: 'Shahih Muslim 713a' })).toHaveAttribute(
			'href',
			'https://sunnah.com/muslim:713a'
		);

		// A whole surah is a reference only (ADR-004 D-3): name, hadith dalil and a mushaf link.
		const ikhlas = page.locator('li#dzikir-al-ikhlas');
		await expect(ikhlas.getByRole('link', { name: 'QS 112' })).toHaveAttribute(
			'href',
			'https://quran.kemenag.go.id/quran/per-ayat/surah/112'
		);
		await expect(ikhlas.getByRole('link', { name: 'Sunan Abi Dawud 5082' })).toBeVisible();
		await expect(ikhlas).toContainText('penilaian dalam data sumber');
		await expect(ikhlas).toContainText('Teks surah tidak ditampilkan');
		await expect(ikhlas.locator('[lang="ar"]')).toHaveCount(0);
		await expect(ikhlas).toContainText('Draf · menunggu tinjauan ustadz');

		// Qur'an words inside a hadith: no project translation, only labelled glosses.
		const travel = page.locator('li#doa-naik-kendaraan');
		await expect(travel).toContainText('Terjemahan ayat belum ditampilkan');
		await expect(travel.getByRole('link', { name: 'QS 43:13–14' })).toBeVisible();
		await expect(travel.locator('details')).toHaveAttribute('open', '');

		// Native disclosure works without JavaScript and links the existing root family.
		await page.locator('li#doa-keluar-kamar-kecil summary').click();
		await expect(
			page.locator('li#doa-keluar-kamar-kecil').getByRole('link', { name: 'keluarga akar' })
		).toHaveAttribute('href', /\/akar\/ghfr\/$/);
		await page.locator('li#doa-masuk-kamar-kecil summary').click();
		await expect(page.locator('li#doa-masuk-kamar-kecil')).toContainText('menunggu DZ-03');

		await expect(page.locator('#sumber')).toContainText('tidak ditampilkan');
		await expect(page.locator('#sumber')).toContainText('QS 43:13–14');
		await expect(
			page.locator('#sumber').getByRole('link', { name: 'Sunan Abi Dawud 1523' })
		).toHaveAttribute('href', 'https://sunnah.com/abudawud:1523');
		await expect(page.locator('#sumber')).toContainText('tidak ada teks');
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
			375
		);
	});

	test('wraps every Arabic text node in lang="ar" and shows no surah text', async ({ page }) => {
		await page.goto('/doa/');
		const outside = await page.evaluate(() => {
			const walker = document.createTreeWalker(
				document.getElementById('konten')!,
				NodeFilter.SHOW_TEXT
			);
			const bad: string[] = [];
			for (let node = walker.nextNode(); node; node = walker.nextNode()) {
				const text = node.textContent ?? '';
				if (/[\u0600-\u06ff]/.test(text) && !node.parentElement?.closest('[lang="ar"]'))
					bad.push(text.trim().slice(0, 60));
			}
			return bad;
		});
		expect(outside).toEqual([]);
		await expect(page.locator('[dir="rtl"]').first()).toBeVisible();
		await expect(page.locator('#konten')).not.toContainText('قُلْ هُوَ');
	});

	test('states no merit and no hadith grade beyond the source', async ({ page }) => {
		await page.goto('/doa/');
		const text = (await page.locator('article').allInnerTexts()).join(' ').toLowerCase();
		for (const word of [
			'keutamaan',
			'fadilah',
			'fadhilah',
			'pahala',
			'ganjaran',
			'balasan',
			'dijamin',
			'surga',
			'dihapus',
			'diampuni',
			'dijaga',
			'dilindungi'
		])
			expect(text.includes(word), word).toBe(false);
	});
});

test.describe('DZ-05 /doa/latihan/ without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });

	test('is static HTML, labelled draft, with native answer disclosure', async ({ page }) => {
		await page.goto('/doa/latihan/');
		await expect(
			page.getByRole('heading', { name: 'Latihan makna kata dzikir', level: 1 })
		).toBeVisible();
		await expect(page.getByText(/Draf bersumber · menunggu tinjauan ustadz/)).toBeVisible();
		await expect(page.locator('audio')).toHaveCount(0);
		const first = page.locator('#latihan ol > li').first();
		await first.getByText('Lihat alasan', { exact: true }).click();
		await expect(first).toContainText('segala puji');
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
			375
		);
	});
});

test('DZ-05 practice checks a choice and explains the word', async ({ page }) => {
	await page.goto('/doa/latihan/#latihan');
	await expect(page).toHaveTitle(/Latihan makna kata dzikir/);
	await expect(page.getByText(/Draf bersumber/)).toBeVisible();
	const quiz = page.getByRole('region', { name: 'Latihan makna' });
	await quiz.getByRole('radio', { name: 'Segala syukur', exact: true }).check();
	await quiz.getByRole('button', { name: 'Cek jawaban' }).click();
	await expect(quiz.getByText('Belum tepat. Segala puji.')).toBeVisible();
});
