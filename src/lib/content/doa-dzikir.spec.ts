import { describe, expect, it } from 'vitest';
import { checkSupplications } from './doa-dzikir-check.js';
import { supplications } from './doa-dzikir.js';
import { pendingRoots, findHadith } from '#lib/domain/dalil/validate.js';

describe('doa dan dzikir (DZ-02)', () => {
	const { issues, sources } = checkSupplications();

	it('has no validation issue: every reading matches its dalil in the source files', () => {
		const all = [...issues.entries()].filter(([, list]) => list.length > 0);
		expect(all).toEqual([]);
	});
	it('covers the three groups with about twenty daily doa', () => {
		const count = (g: string) => supplications.filter((s) => s.group === g).length;
		expect(count('harian')).toBeGreaterThanOrEqual(18);
		expect(count('sesudah-shalat')).toBeGreaterThanOrEqual(5);
		expect(count('pagi-petang')).toBeGreaterThanOrEqual(5);
	});
	it('keeps every reading a draft that awaits the ustadz, with a dalil', () => {
		for (const s of supplications) {
			expect(s.reviewStatus).toBe('draft');
			expect(s.awaitsUstadz).toBe(true);
			expect(s.dalil.length).toBeGreaterThan(0);
		}
	});
	it('stores no grade in content; grades come from the source files only', () => {
		// The narrator name “al-Hasan” (Bukhari 844) is not a grade.
		expect(JSON.stringify(supplications).replaceAll('al-Hasan', '')).not.toMatch(
			/sahih|shahih|hasan|dhaif|da‘if/i
		);
		const abuDawud = findHadith(sources, 'abudawud', '5053');
		expect(abuDawud?.grades.length).toBeGreaterThan(0);
		expect(findHadith(sources, 'bukhari', '6324')?.grades).toEqual([]);
	});
	it('ships no Qur’an text and no Qur’an translation (ADR-004 D-3)', () => {
		const surahs = supplications.filter((s) => s.display === 'rujukan');
		expect(surahs.map((s) => s.id)).toEqual([
			'dzikir-al-ikhlas',
			'dzikir-al-falaq',
			'dzikir-an-nas'
		]);
		for (const surah of surahs) {
			expect(surah.arabic).toBeUndefined();
			expect(surah.translation).toBeUndefined();
			expect(surah.words).toHaveLength(0);
		}
		// Qur'an words quoted in a hadith carry no project translation.
		const travel = supplications.find((s) => s.id === 'doa-naik-kendaraan');
		expect(travel?.translation).toBeUndefined();
		expect(travel?.dalil.some((d) => d.kind === 'quran' && d.role === 'kutipan')).toBe(true);
		expect(JSON.stringify(supplications)).not.toContain('قُلْ هُوَ');
	});
	it('puts al-Falaq and an-Nas only where the hadith that names them places them', () => {
		for (const id of ['dzikir-al-falaq', 'dzikir-an-nas'])
			expect(supplications.find((s) => s.id === id)?.group).toBe('pagi-petang');
		for (const s of supplications.filter((s) => s.display === 'rujukan'))
			expect(s.dalil.some((d) => d.kind === 'hadith' && d.number === '1523')).toBe(false);
	});
	it('names the roots that DZ-03 still has to create', () => {
		expect([...pendingRoots(supplications).keys()].sort()).toEqual(['برك', 'سبح', 'عوذ']);
	});
});
