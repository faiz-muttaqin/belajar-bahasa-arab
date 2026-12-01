import { describe, expect, it } from 'vitest';
import { MAX_QUOTE_LENGTH, validateRootFamilies } from './validate.js';
import type { RootBranch, RootFamily } from './types.js';

const SOURCES = new Set(['wiktionary-roots', 'lane', 'maqayis']);
const ref = { sourceId: 'wiktionary-roots', locator: 'Appendix:Arabic roots/غ ف ر' };

const branch = (over: Partial<RootBranch> = {}): RootBranch => ({
	id: 'ghfr-ghafir',
	lemma: 'غَافِر',
	kind: 'isim-fail',
	pattern: 'فَاعِل',
	glossId: 'yang menutup, yang mengampuni',
	link: 'Pelaku dari perbuatan menutup.',
	sources: [ref],
	confidence: 'high',
	...over
});

const family = (
	branches: RootBranch[] = [branch()],
	over: Partial<RootFamily> = {}
): RootFamily => ({
	root: 'غفر',
	slug: 'ghfr',
	core: {
		short: 'Menutup.',
		id: 'Makna inti: menutup.',
		quotes: [
			{ text: 'الغفر: الستر', lang: 'ar', sourceId: 'maqayis', locator: 'jilid 4, hlm. 385' }
		]
	},
	branches,
	sources: ['wiktionary-roots', 'lane'],
	reviewStatus: 'draft',
	...over
});

const messages = (families: RootFamily[]) =>
	validateRootFamilies(families, SOURCES).map((issue) => issue.message);

describe('validateRootFamilies', () => {
	it('accepts a well-formed family', () => {
		expect(messages([family()])).toEqual([]);
	});

	it('rejects a branch without a source', () => {
		expect(messages([family([branch({ sources: [] })])])).toContain('cabang tanpa sumber');
	});

	it('rejects an unregistered source and an empty locator', () => {
		const result = messages([
			family([branch({ sources: [{ sourceId: 'tidak-ada', locator: ' ' }] })])
		]);
		expect(result).toContain('sumber tidak terdaftar: tidak-ada');
		expect(result).toContain('locator sumber kosong');
	});

	it('rejects a lemma whose consonants do not match the root', () => {
		const result = messages([family([branch({ lemma: 'كَاتِب', pattern: 'فَاعِل' })])]);
		expect(result.some((m) => m.includes('tidak cocok dengan akar'))).toBe(true);
	});

	it('rejects a pattern that is not the wazan of the lemma', () => {
		const result = messages([family([branch({ pattern: 'مَفْعُول', kind: 'isim-maful' })])]);
		expect(result.some((m) => m.includes('tidak cocok dengan lema'))).toBe(true);
	});

	it('rejects a kind that contradicts a unique pattern', () => {
		const result = messages([family([branch({ kind: 'masdar' })])]);
		expect(result.some((m) => m.includes('tidak cocok dengan pola'))).toBe(true);
	});

	describe('ambiguous patterns', () => {
		const ambiguous = (over: Partial<RootBranch> = {}) =>
			branch({
				id: 'ghfr-maghfirah',
				lemma: 'مَغْفِرَة',
				pattern: 'مَفْعِلَة',
				kind: 'masdar',
				...over
			});

		it('rejects a kind guessed without evidence', () => {
			const result = messages([family([ambiguous()])]);
			expect(result.some((m) => m.includes('ditebak dari pola ambigu'))).toBe(true);
		});

		it('rejects a kind that is not among the candidates, even with evidence', () => {
			const result = messages([family([ambiguous({ kind: 'isim-fail', kindEvidence: ref })])]);
			expect(result.some((m) => m.includes('bukan kandidat'))).toBe(true);
		});

		it('accepts a candidate kind that a registered source fixes', () => {
			expect(messages([family([ambiguous({ kindEvidence: ref })])])).toEqual([]);
		});

		it('accepts “belum-ditentukan” without evidence', () => {
			expect(messages([family([ambiguous({ kind: 'belum-ditentukan' })])])).toEqual([]);
		});

		it('works without a given pattern by reading the lemma', () => {
			const result = messages([family([ambiguous({ pattern: undefined })])]);
			expect(result.some((m) => m.includes('ditebak dari pola ambigu'))).toBe(true);
		});
	});

	it('needs evidence for a kind when the pattern is unknown', () => {
		const odd = branch({
			id: 'ghfr-ghufar',
			lemma: 'غُفَارَى',
			pattern: undefined,
			kind: 'isim-jamid'
		});
		expect(messages([family([odd])]).some((m) => m.includes('pola tidak dikenal'))).toBe(true);
		expect(messages([family([{ ...odd, kindEvidence: ref }])])).toEqual([]);
	});

	it('rejects a quote over the limit', () => {
		const long = 'ا'.repeat(MAX_QUOTE_LENGTH + 1);
		const result = messages([
			family([branch()], {
				core: {
					short: 'x',
					id: 'x',
					quotes: [{ text: long, lang: 'ar', sourceId: 'maqayis', locator: 'a' }]
				}
			})
		]);
		expect(result.some((m) => m.includes('kutipan lebih dari'))).toBe(true);
	});

	it('rejects duplicate ids, slugs and roots', () => {
		const result = messages([family(), family()]);
		expect(result).toContain('akar ganda');
		expect(result.some((m) => m.startsWith('slug ganda'))).toBe(true);
		expect(result.some((m) => m.startsWith('ID cabang ganda'))).toBe(true);
	});

	it('requires a link, a gloss, harakat and a draft status', () => {
		const result = messages([
			family([branch({ link: '', glossId: undefined, lemma: 'غافر' })], {
				reviewStatus: 'approved' as 'draft'
			})
		]);
		expect(result).toContain('kalimat percabangan dari makna inti kosong');
		expect(result).toContain('perlu glossId atau glossEn');
		expect(result).toContain('lema harus berharakat');
		expect(result).toContain('reviewStatus harus draft');
	});

	it('accepts an English-only gloss for a branch that awaits translation', () => {
		expect(messages([family([branch({ glossId: undefined, glossEn: 'one who covers' })])])).toEqual(
			[]
		);
	});

	it('accepts a weak root with an explicit pattern', () => {
		const qawl: RootFamily = family(
			[
				branch({
					id: 'qwl-maqal',
					lemma: 'مَقَال',
					pattern: 'مَفْعَل',
					kind: 'masdar',
					kindEvidence: ref
				})
			],
			{ root: 'قول', slug: 'qwl' }
		);
		expect(messages([qawl])).toEqual([]);
	});
});
