import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { levelIds } from './jenjang.js';
import {
	COMPANION_CHECKED_ON,
	companionLevelNotes,
	companions,
	companionsFor,
	formatCheckedOn,
	type CompanionSlot
} from './jenjang-companions.js';

type Registry = { sources: { id: string; url?: string; usage: string; copyrightStatus: string }[] };
const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as Registry;
const byRegistryId = new Map(registry.sources.map((source) => [source.id, source]));
const isDate = (value: string) =>
	/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

describe('KB-09 pendamping per jenjang', () => {
	it('memberi setiap jenjang L0 sampai L9 nol sampai dua pendamping', () => {
		for (const level of levelIds) {
			const count = companionsFor(level).length;
			expect(count, level).toBeGreaterThanOrEqual(0);
			expect(count, level).toBeLessThanOrEqual(2);
		}
	});

	it('menyatakan L8 belum punya pendamping terverifikasi, dengan catatannya', () => {
		expect(companionsFor('L8')).toHaveLength(0);
		expect(companionLevelNotes.L8).toContain('Belum ada pendamping terverifikasi');
	});

	it('memberi catatan pada setiap jenjang tanpa pendamping', () => {
		for (const level of levelIds)
			if (!companionsFor(level).length) expect(companionLevelNotes[level], level).toBeTruthy();
	});

	it('mencatat celah menyimak dengan dua pendamping yang berbahasa Arab', () => {
		const listening = companionsFor('menyimak');
		expect(listening).toHaveLength(2);
		for (const item of listening) expect(item.language).toMatch(/^Arab/);
		expect(companionLevelNotes.menyimak).toContain('celah');
	});

	it('memberi setiap butir judul, kanal, URL, bahasa, alasan dan tanggal pemeriksaan', () => {
		for (const item of companions) {
			for (const key of ['title', 'publisher', 'language', 'size', 'reason'] as const)
				expect(item[key].trim().length, `${item.id} ${key}`).toBeGreaterThan(0);
			expect(item.checkedOn).toBe(COMPANION_CHECKED_ON);
			expect(isDate(item.checkedOn), item.id).toBe(true);
		}
	});

	it('memakai URL https ke youtube.com yang valid untuk kanal dan playlist', () => {
		for (const item of companions) {
			for (const link of [item.channelUrl, item.playlistUrl]) {
				const url = new URL(link);
				expect(url.protocol, item.id).toBe('https:');
				expect(url.hostname, item.id).toBe('www.youtube.com');
			}
		}
	});

	it('menjaga ID dan ID sumber tetap unik', () => {
		expect(new Set(companions.map((item) => item.id)).size).toBe(companions.length);
		expect(new Set(companions.map((item) => item.sourceId)).size).toBe(companions.length);
	});

	it('mencatat setiap tautan di registri sumber sebagai reference-only, dengan URL yang sama', () => {
		for (const item of companions) {
			const source = byRegistryId.get(item.sourceId);
			expect(source, item.sourceId).toBeDefined();
			expect(source!.usage, item.sourceId).toBe('reference-only');
			expect(source!.copyrightStatus, item.sourceId).toBe('copyrighted');
			expect(source!.url, item.sourceId).toBe(item.playlistUrl);
		}
	});

	it('tidak memakai tanda pisah panjang di data', () => {
		const text = readFileSync('src/lib/content/jenjang-companions.ts', 'utf8');
		expect(text).not.toMatch(/[\u2014\u2013]/u);
	});

	it('menulis tanggal pemeriksaan dalam bahasa Indonesia', () => {
		expect(formatCheckedOn('2026-12-10')).toBe('10 Desember 2026');
		expect(() => formatCheckedOn('2026-13-01')).toThrow();
	});

	it('menjaga slot hanya jenjang yang dikenal atau celah menyimak', () => {
		const allowed = new Set<CompanionSlot>([...levelIds, 'menyimak']);
		for (const item of companions) expect(allowed.has(item.slot), item.id).toBe(true);
	});
});
