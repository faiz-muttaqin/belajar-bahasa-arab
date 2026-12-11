import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

const lessons = [
	{
		slug: 'salam-dan-perkenalan',
		title: 'Salam, perkenalan dan asal',
		firstExample: 'السَّلَامُ عَلَيْكُمْ.',
		questions: 10,
		step: 'step-k1-berkenalan',
		lessonId: 'lesson-k1-01'
	},
	{
		slug: 'profesi-hobi-dan-meminta-pengulangan',
		title: 'Profesi, hobi dan meminta pengulangan',
		firstExample: 'مَا مِهْنَتُكَ يَا أَحْمَدُ؟',
		questions: 10,
		step: 'step-k2-kegiatan',
		lessonId: 'lesson-k2-01'
	},
	{
		slug: 'menulis-ringkasan-dan-paragraf-pendek',
		title: 'Tulis ringkasan dan paragraf pendek',
		firstExample: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ ثُمَّ رَجَعَ.',
		questions: 6,
		step: 'step-w5-menulis',
		lessonId: 'lesson-w5-01'
	}
] as const;

const noOverflow = (page: Page) =>
	page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Every IndexedDB store of the progress database as plain JSON, plus both web storages. */
async function dumpBrowserStorage(page: Page) {
	return page.evaluate(async () => {
		const database = await new Promise<IDBDatabase>((resolve, reject) => {
			const request = indexedDB.open('belajar-bahasa-arab-progres');
			request.onerror = () => reject(request.error);
			request.onsuccess = () => resolve(request.result);
		});
		const stores: Record<string, unknown[]> = {};
		for (const name of Array.from(database.objectStoreNames)) {
			stores[name] = await new Promise<unknown[]>((resolve, reject) => {
				const request = database.transaction(name, 'readonly').objectStore(name).getAll();
				request.onerror = () => reject(request.error);
				request.onsuccess = () => resolve(request.result);
			});
		}
		database.close();
		return JSON.stringify({
			stores,
			local: { ...localStorage },
			session: { ...sessionStorage }
		});
	});
}

test('KB-06 prerenders the three lessons, puts the steps on the map and opens the Percakapan branch', async () => {
	const map = await readFile('build/belajar/index.html', 'utf8');
	const at = (id: string) => map.indexOf(`data-roadmap-step="${id}"`);
	expect(at('step-l3-angka')).toBeGreaterThan(0);
	expect(at('step-k1-berkenalan')).toBeGreaterThan(at('step-l3-angka'));
	expect(at('step-u9-01')).toBeGreaterThan(at('step-k1-berkenalan'));
	expect(at('step-w5-menulis')).toBeGreaterThan(at('step-u11-06'));
	expect(at('step-k2-kegiatan')).toBeGreaterThan(at('step-m7-modus'));
	for (const { lessonId } of lessons) expect(map).toContain(`data-map-lesson="${lessonId}"`);

	// The branch is no longer "Direncanakan" and links to both conversation lessons.
	const branch = map.slice(map.indexOf('id="branch-conversation"'));
	const aside = branch.slice(0, branch.indexOf('</aside>'));
	expect(aside).not.toContain('Direncanakan');
	expect(aside).toContain('/belajar/salam-dan-perkenalan/');
	expect(aside).toContain('/belajar/profesi-hobi-dan-meminta-pengulangan/');

	for (const lesson of lessons) {
		const html = await readFile(`build/belajar/${lesson.slug}/index.html`, 'utf8');
		expect(html).toContain('<html lang="id">');
		expect(html).toContain(lesson.title);
		expect(html).toMatch(/<(?:p|span) lang="ar" dir="rtl"/);
		expect(html).toContain(lesson.firstExample);
		expect(html).toContain('Latihan pemahaman');
		expect(html).toContain('Sumber:');
	}
	const writing = await readFile(`build/belajar/${lessons[2].slug}/index.html`, 'utf8');
	expect(writing).toContain('Latihan menulis');
	for (const id of ['w5-ringkasan', 'w5-deskriptif', 'w5-naratif'])
		expect(writing).toContain(`data-writing-task="${id}"`);
	// No text box is rendered into the static HTML: it exists only after hydration.
	expect(writing).not.toContain('<textarea');
});

for (const lesson of lessons) {
	test.describe(`KB-06 ${lesson.slug} without JavaScript at 375 px`, () => {
		test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

		test('shows right-to-left Arabic, reveals each reason on request and does not scroll sideways', async ({
			page
		}) => {
			await page.goto(`/belajar/${lesson.slug}/`);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
			expect(await page.locator('[lang="ar"][dir="rtl"]').count()).toBeGreaterThan(10);
			const practice = page.getByRole('region', { name: 'Latihan makna' });
			const reveal = practice.getByText('Lihat alasan', { exact: true });
			await expect(reveal).toHaveCount(lesson.questions);
			const reason = practice.locator('details').first().locator('p').nth(1);
			await expect(reason).toBeHidden();
			await reveal.first().click();
			await expect(reason).toBeVisible();
			expect(await noOverflow(page)).toBeLessThanOrEqual(0);
		});
	});
}

test.describe('KB-06 writing lesson without JavaScript at 375 px', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

	test('reads the tasks, the model answers and the rubric as plain text, without a text box', async ({
		page
	}) => {
		await page.goto(`/belajar/${lessons[2].slug}/#menulis`);
		const task = page.locator('[data-writing-task="w5-ringkasan"]');
		await expect(task.getByRole('heading', { name: 'Ringkas sebuah teks pendek' })).toBeVisible();
		await expect(task.locator('textarea')).toHaveCount(0);
		await task.getByText('Contoh jawaban dan rubrik', { exact: true }).click();
		await expect(task.locator('[data-criterion]')).toHaveCount(4);
		await expect(task.getByText(/Penilaian diri butuh JavaScript/)).toBeVisible();
		await expect(task.getByRole('button')).toHaveCount(0);
		await expect(
			task.locator('[data-writing-sample] [lang="ar"][dir="rtl"]').first()
		).toBeVisible();
		expect(await noOverflow(page)).toBeLessThanOrEqual(0);
	});
});

test.describe('KB-06 writing lesson with JavaScript at 375 px', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('records only the self-assessment of a criterion and stores none of the typed text', async ({
		page
	}) => {
		const typed = 'ZZ-teks-bebas-pelajar-jangan-disimpan ذَهَبَ أَحْمَدُ';
		await page.goto(`/belajar/${lessons[2].slug}/`);
		const task = page.locator('[data-writing-task="w5-deskriptif"]');
		const box = task.locator('[data-writing-box]');
		await expect(box).toHaveAttribute('lang', 'ar');
		await expect(box).toHaveAttribute('dir', 'rtl');
		await expect(box).toHaveAttribute('autocomplete', 'off');
		await box.fill(typed);
		await expect(box).toHaveValue(typed);

		await task.getByText('Contoh jawaban dan rubrik', { exact: true }).click();
		const criterion = task.locator('[data-criterion="w5-deskriptif-isi-pokok"]');
		await criterion.getByRole('button', { name: 'Sudah terpenuhi' }).click();
		await expect(criterion.getByRole('status')).toContainText('Tercatat: sudah terpenuhi.');
		const other = task.locator('[data-criterion="w5-deskriptif-keadaan"]');
		await other.getByRole('button', { name: 'Belum' }).click();
		await expect(other.getByRole('status')).toContainText('Tercatat: belum terpenuhi.');

		const stored = await dumpBrowserStorage(page);
		// Nothing the learner typed, in any store or web storage.
		expect(stored).not.toContain('ZZ-teks-bebas');
		expect(stored).not.toContain('ذَهَبَ أَحْمَدُ');
		const { stores } = JSON.parse(stored) as {
			stores: { attempts: { itemId: string; outcome: string; selfAssessed: boolean }[] };
		};
		const attempts = stores.attempts.filter((item) => item.itemId.startsWith('w5-deskriptif-'));
		expect(attempts.map((item) => [item.itemId, item.outcome, item.selfAssessed]).sort()).toEqual([
			['w5-deskriptif-isi-pokok', 'correct', true],
			['w5-deskriptif-keadaan', 'incorrect', true]
		]);

		// The box starts empty after a reload: nothing restores it.
		await page.reload();
		await expect(task.locator('[data-writing-box]')).toHaveValue('');
		expect(await dumpBrowserStorage(page)).not.toContain('ZZ-teks-bebas');
		expect(await noOverflow(page)).toBeLessThanOrEqual(0);
	});

	test('scores a criterion with the keyboard', async ({ page }) => {
		await page.goto(`/belajar/${lessons[2].slug}/`);
		const task = page.locator('[data-writing-task="w5-naratif"]');
		await task.getByText('Contoh jawaban dan rubrik', { exact: true }).click();
		const button = task
			.locator('[data-criterion="w5-naratif-urutan"]')
			.getByRole('button', { name: 'Sudah terpenuhi' });
		await button.focus();
		await expect(button).toBeFocused();
		await page.keyboard.press('Enter');
		await expect(
			task.locator('[data-criterion="w5-naratif-urutan"]').getByRole('status')
		).toContainText('Tercatat: sudah terpenuhi.');
	});
});

test.describe('KB-06 conversation with JavaScript', () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test('opens a conversation lesson from the map branch and answers a question', async ({
		page
	}) => {
		await page.goto('/belajar/');
		const branch = page.locator('#branch-conversation');
		await expect(branch).not.toContainText('Direncanakan');
		await branch.getByRole('link', { name: 'Salam, perkenalan dan asal' }).click();
		await expect(page).toHaveURL(/\/belajar\/salam-dan-perkenalan\/$/);
		await page.getByRole('link', { name: 'Coba latihan makna' }).click();
		const practice = page.getByRole('region', { name: 'Latihan makna' });
		await practice.getByRole('radio', { name: 'وَعَلَيْكُمُ السَّلَامُ.', exact: true }).check();
		await practice.getByRole('button', { name: 'Cek jawaban' }).click();
		await expect(practice.getByText(/Tepat/)).toBeVisible();
		expect(await noOverflow(page)).toBeLessThanOrEqual(0);
	});
});
