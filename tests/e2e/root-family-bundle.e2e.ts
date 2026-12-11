import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

/**
 * The curated root families are about 1.25 MB of text. They must stay out of the JavaScript the
 * browser downloads: the /akar/ pages are static HTML, and cards and search read small static
 * files under data/akar/ when they need them (see src/lib/catalog/root-cards.ts).
 */
// Mocked routes and request counts must see the network, not the service worker's precache.
test.use({ serviceWorkers: 'block' });

const BUILD = 'build';
const IMMUTABLE = join(BUILD, '_app/immutable');

function walk(dir: string, extension: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
		entry.isDirectory()
			? walk(join(dir, entry.name), extension)
			: entry.name.endsWith(extension)
				? [join(dir, entry.name)]
				: []
	);
}

/** Every branch ID in the curated sources, such as 'ghfr-mighfar'. They never occur in UI code. */
function branchIds(): string[] {
	const dir = 'src/lib/content/root-families';
	return readdirSync(dir)
		.filter((name) => name.endsWith('.ts') && name !== 'index.ts' && !name.endsWith('.spec.ts'))
		.flatMap((name) => {
			const source = readFileSync(join(dir, name), 'utf8');
			return [...source.matchAll(/\bid: '([a-z]+-[a-z0-9-]+)'/g)].map((match) => match[1]!);
		});
}

test('no client JavaScript chunk carries the root family data', () => {
	const ids = branchIds();
	expect(ids.length).toBeGreaterThan(1000);
	const chunks = walk(IMMUTABLE, '.js');
	expect(chunks.length).toBeGreaterThan(10);
	for (const file of chunks) {
		const text = readFileSync(file, 'utf8');
		const hit = ids.find((id) => text.includes(`'${id}'`) || text.includes(`"${id}"`));
		expect(hit, `${file} contains the root branch ${hit}`).toBeUndefined();
		expect(text, file).not.toContain('Ibnu Fāris menyebut akar');
	}
});

test('the chunks that read the root assets stay small', () => {
	const readers = walk(IMMUTABLE, '.js').filter((file) =>
		readFileSync(file, 'utf8').includes('data/akar/')
	);
	// The loader is shared by the card and /cari/; it is code, not data.
	expect(readers.length).toBeGreaterThan(0);
	for (const file of readers) expect(statSync(file).size, file).toBeLessThanOrEqual(40 * 1024);
});

test('the static root files stay within budget', () => {
	const files = walk(join(BUILD, 'data/akar'), '.json');
	expect(files.length).toBeGreaterThanOrEqual(150 + 2);
	const size = (name: string) => statSync(join(BUILD, 'data/akar', name)).size;
	expect(size('roots.json')).toBeLessThanOrEqual(8 * 1024);
	expect(size('search.json')).toBeLessThanOrEqual(220 * 1024);
	for (const file of files) {
		if (/(roots|search)\.json$/.test(file)) continue;
		expect(statSync(file).size, file).toBeLessThanOrEqual(6 * 1024);
	}
});

test('a root page is complete static HTML and does not need the card files', async ({
	browser
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	try {
		const page = await context.newPage();
		const requested: string[] = [];
		page.on('request', (request) => {
			if (request.url().includes('/data/akar/')) requested.push(request.url());
		});
		await page.goto('/akar/ghfr/');
		await expect(page.locator('#ghfr-ghaffar')).toBeAttached();
		await expect(page.locator('[data-root-core] blockquote').first()).toBeVisible();
		await page.goto('/akar/');
		await expect(page.locator('[data-root-index] > li')).toHaveCount(150);
		expect(requested).toEqual([]);
	} finally {
		await context.close();
	}
});

test.describe('root assets are read only when needed', () => {
	test('the verb glossary reads nothing until a card is shown, then one map and one card', async ({
		page
	}) => {
		const requested: string[] = [];
		const failed: string[] = [];
		page.on('request', (request) => {
			if (request.url().includes('/data/akar/')) requested.push(new URL(request.url()).pathname);
		});
		page.on('response', (response) => {
			if (response.url().includes('/data/akar/') && !response.ok()) failed.push(response.url());
		});
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.waitForLoadState('networkidle');
		expect(requested).toEqual([]);
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		const card = page.getByRole('dialog').locator('[data-root-family-card="ghfr"]');
		await expect(card).toBeVisible();
		expect(requested.map((path) => path.split('/').pop()).sort()).toEqual([
			'ghfr.json',
			'roots.json'
		]);
		expect(failed).toEqual([]);
	});

	test('a word with a root that is not curated asks for the map only, with no failing request', async ({
		page
	}) => {
		const requested: string[] = [];
		const failed: string[] = [];
		page.on('request', (request) => {
			if (request.url().includes('/data/akar/')) requested.push(new URL(request.url()).pathname);
		});
		page.on('response', (response) => {
			if (response.url().includes('/data/akar/') && !response.ok()) failed.push(response.url());
		});
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /جَذَبَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
		// Let the whole request chain settle: a stray card request would follow the map.
		await page.waitForLoadState('networkidle');
		expect(requested.map((path) => path.split('/').pop())).toEqual(['roots.json']);
		await expect(page.locator('[data-root-family-card]')).toHaveCount(0);
		expect(failed).toEqual([]);
	});

	test('the vocabulary page reads a card file only for the roots it shows', async ({ page }) => {
		const requested: string[] = [];
		const failed: string[] = [];
		page.on('request', (request) => {
			if (request.url().includes('/data/akar/')) requested.push(new URL(request.url()).pathname);
		});
		page.on('response', (response) => {
			if (response.url().includes('/data/akar/') && !response.ok()) failed.push(response.url());
		});
		await page.goto('/kosakata/');
		await expect(page.locator('article [data-root-family-card="ktb"]')).toBeVisible();
		await page.waitForLoadState('networkidle');
		const names = requested.map((path) => path.split('/').pop()!);
		expect(names).toContain('roots.json');
		expect(names).toContain('ktb.json');
		expect(names).not.toContain('search.json');
		// One request per file, and far fewer than the 150 roots.
		expect(new Set(names).size).toBe(names.length);
		expect(names.length).toBeLessThan(40);
		expect(failed).toEqual([]);
	});

	test('search reads the root search file only on /cari/', async ({ page }) => {
		const requested: string[] = [];
		page.on('request', (request) => {
			if (request.url().includes('/data/akar/')) requested.push(new URL(request.url()).pathname);
		});
		await page.goto('/cari/?jenis=akar&q=%D9%85%D8%BA%D9%81%D8%B1%D8%A9');
		await expect(page.getByRole('link', { name: /Keluarga akar/ }).first()).toHaveAttribute(
			'href',
			/\/akar\/ghfr\/$/
		);
		expect(requested.map((path) => path.split('/').pop())).toEqual(['search.json']);
	});

	test('a card still appears after a failed first read, once the next card tries again', async ({
		page
	}) => {
		let fail = true;
		await page.route('**/data/akar/roots.json', (route) =>
			fail ? route.abort('failed') : route.continue()
		);
		await page.goto('/rujukan/fiil/kata-kerja/2/');
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
		// The word card is usable without the family section.
		await expect(page.locator('[data-root-family-card]')).toHaveCount(0);
		await page.keyboard.press('Escape');
		fail = false;
		await page.getByRole('button', { name: /غَفَرَ/ }).first().click();
		await expect(page.locator('[data-root-family-card="ghfr"]')).toBeVisible();
	});
});
