import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { roadmap } from './roadmap.js';

/** OER-01: the crosswalk must keep covering every roadmap step and every grammar block. */
const doc = readFileSync('docs/data/oer-crosswalk.md', 'utf8');
const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as {
	pages: { id: string }[];
};

describe('OER-01 crosswalk', () => {
	it('has a section for every U step on the learning map', () => {
		const steps = roadmap.stages
			.flatMap((stage) => stage.steps)
			.filter((s) => /^step-u/.test(s.id));
		expect(steps.length).toBe(23);
		for (const step of steps) {
			const unit = step.id.replace('step-', '').toUpperCase();
			expect(doc, unit).toMatch(new RegExp(`^### ${unit} · `, 'm'));
		}
	});

	it('has a section for G-01 to G-06', () => {
		for (const id of ['G-01', 'G-02', 'G-03', 'G-04', 'G-05', 'G-06']) {
			expect(doc, id).toMatch(new RegExp(`^### ${id} · `, 'm'));
		}
	});

	it('records every skill, gap and exclusion field per section', () => {
		const sections = doc
			.split(/^### /m)
			.slice(1)
			.filter((s) => /^(U|G-)/.test(s));
		expect(sections.length).toBeGreaterThanOrEqual(29);
		for (const section of sections) {
			const name = section.split('\n')[0];
			expect(section, name).toContain('**Keterampilan sasaran:**');
			expect(section, name).toContain('**Celah:**');
			expect(section, name).toContain('**Pengecualian:**');
		}
	});

	it('lists a licence row in the appendix for every LibreTexts page it links', () => {
		const at = doc.indexOf('## Lampiran');
		const appendix = doc.slice(at);
		const linkPattern =
			/\]\((?:<(https:\/\/human\.libretexts\.org[^>]+)>|(https:\/\/human\.libretexts\.org[^)\s]+))\)/g;
		const linked = new Set([...doc.slice(0, at).matchAll(linkPattern)].map((m) => (m[1] ?? m[2])!));
		expect(linked.size).toBeGreaterThan(60);
		for (const url of linked) expect(appendix, url).toContain(url);
		const rows = appendix.split('\n').filter((line) => line.startsWith('| ['));
		expect(rows.length).toBe(linked.size);
		for (const row of rows) expect(row).toMatch(/CC BY 4\.0/);
	});

	it('cites only registry page notes that exist', () => {
		const ids = new Set(registry.pages.map((page) => page.id));
		const cited = [...doc.matchAll(/catatan registry `([a-z0-9-]+)`/g)].map((m) => m[1]!);
		expect(cited.length).toBeGreaterThan(3);
		for (const id of cited) expect(ids.has(id), id).toBe(true);
	});

	describe('consistency rules the document relies on', () => {
		const at = doc.indexOf('## Metode');
		const body = doc.slice(0, at);
		const sections = new Map<string, string>();
		for (const part of body.split(/^### /m).slice(1)) {
			const name = part.split('\n')[0]!;
			const id = name.split(' ')[0]!;
			if (/^(U|G-)/.test(id)) sections.set(id, part);
		}
		const linkLines = (text: string) =>
			text.split('\n').filter((line) => /^\s*- \[[A-Z0-9]{2} \d/.test(line));

		it('ends the last grammar section before the Metode section', () => {
			expect(sections.get('G-06')).not.toContain('## Metode');
			expect(sections.get('G-06')).not.toContain('Lampiran');
		});

		it('names E2 wherever a flagged page is listed and E3 wherever an EL page is listed', () => {
			for (const [id, text] of sections) {
				const pengecualian = text.match(/\*\*Pengecualian:\*\* (.*)/)?.[1] ?? '';
				const lines = linkLines(text);
				if (lines.some((line) => /⚠ (tautan|keterangan)/.test(line))) {
					expect(pengecualian, `${id} E2`).toContain('E2');
				}
				if (lines.some((line) => /^\s*- \[EL /.test(line))) {
					expect(pengecualian, `${id} E3`).toContain('E3');
				}
				if (/Madinah|Al Jazeera/.test(text.replace(/\*\*Pengecualian:\*\*.*/, ''))) {
					expect(pengecualian, `${id} E4`).toContain('E4');
				}
			}
		});

		it('keeps the Ringkasan page and flag counts equal to the sections', () => {
			const rows = doc
				.slice(doc.indexOf('## Ringkasan'), doc.indexOf('## Unit peta belajar'))
				.split('\n')
				.filter((line) => /^\| (U\d|G-\d)\S* /.test(line));
			expect(rows.length).toBe(sections.size);
			for (const row of rows) {
				const cells = row.split('|').map((cell) => cell.trim());
				const id = cells[1]!.split(' ')[0]!;
				const lines = linkLines(sections.get(id)!);
				const flagged = lines.filter((line) => /⚠ (tautan|keterangan)/.test(line)).length;
				const expected = flagged ? `${lines.length} (${flagged} ⚠)` : String(lines.length);
				expect(cells[2], id).toBe(expected);
			}
		});
	});
});
