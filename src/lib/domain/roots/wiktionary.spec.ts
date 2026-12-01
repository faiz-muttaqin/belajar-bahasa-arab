import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PILOT_ROOTS, wiktionaryRootTitle } from './pilot-roots.js';
import { draftBranches, fillPattern, parseRootPage, plainText, splitArgs } from './wiktionary.js';

const raw = (slug: string) =>
	readFileSync(`data/third-party/wiktionary-roots/${slug}.wikitext`, 'utf8');

describe('wikitext helpers', () => {
	it('splits template arguments outside links and nested templates', () => {
		expect(splitArgs('a|b=[[x|y]]|c={{l|en|z}}')).toEqual(['a', 'b=[[x|y]]', 'c={{l|en|z}}']);
	});

	it('flattens links, labels and gloss templates to plain text', () => {
		expect(plainText('Related to [[praise|praising]]')).toBe('Related to praising');
		expect(plainText('{{n-g|forms words related to [[gratitude]]}}')).toBe(
			'forms words related to gratitude'
		);
		expect(plainText('to [[subscribe]] {{qualifier|money}}')).toBe('to subscribe (money)');
		expect(plainText('{{lb|ar|relational|nocat=1}} {{l|en|media}}')).toBe('(relational) media');
	});

	it('fills a wazan with the radicals of a root', () => {
		expect(fillPattern('مِفْعَل', 'غفر')).toBe('مِغْفَر');
	});

	it('builds the page title from the root letters', () => {
		expect(wiktionaryRootTitle('غفر')).toBe('Appendix:Arabic roots/غ ف ر');
	});
});

describe('stored Wiktionary pages', () => {
	it('parses غ ف ر: core, verb forms and the nouns of the owner’s example', () => {
		const page = parseRootPage(raw('ghfr'));
		expect(page.core[0]).toBe('related to covering, concealing');
		expect(page.verbForms.find((form) => form.key === 'X')).toMatchObject({
			form: 10,
			gloss: 'to ask to remit'
		});
		const i2 = page.verbForms.find((form) => form.key === 'I2');
		expect(i2?.explicit.vn).toEqual(['غَفْر', 'مَغْفِرَة', 'غُفْرَان']);
		const mighfar = page.terms.find((term) => term.lemma === 'مِغْفَر');
		expect(mighfar?.gloss).toBe('what is worn beneath the helmet');
		expect(page.terms.map((term) => term.lemma)).toContain('غُفَّارَة');
		expect(page.references.map((ref) => ref.name)).toContain('Lane');
	});

	it('does not derive the participles a form marks as absent', () => {
		const branches = draftBranches('غفر', parseRootPage(raw('ghfr')));
		expect(branches.some((b) => b.form === 4 && b.role === 'pp')).toBe(false);
		expect(branches.find((b) => b.lemma === 'اِسْتِغْفَار')).toMatchObject({
			role: 'vn',
			derivation: 'regular',
			classification: { kinds: ['masdar'] }
		});
	});

	it('never settles an ambiguous kind in a draft', () => {
		const branches = draftBranches('غفر', parseRootPage(raw('ghfr')));
		const maghfirah = branches.find((b) => b.lemma === 'مَغْفِرَة');
		expect(maghfirah?.needsReview).toBe(true);
		expect(maghfirah?.classification.kinds).toEqual(['masdar', 'isim-makan-zaman']);
	});

	it('reads the `col` term lists of ع ل م', () => {
		const page = parseRootPage(raw('alm'));
		const terms = new Map(page.terms.map((term) => [term.lemma, term]));
		expect(terms.get('عِلْم')?.gloss).toBe('knowledge');
		expect(terms.get('عِلْمِيّ')?.depth).toBe(3); // under عُلُوم, itself under عِلْم
		expect(terms.has('عَالَم')).toBe(true);
	});

	it('does not derive weak roots and flags them for manual work', () => {
		const branches = draftBranches('قول', parseRootPage(raw('qwl')));
		expect(branches.length).toBeGreaterThan(0);
		for (const branch of branches) {
			expect(branch.needsReview).toBe(true);
			expect(branch.classification.kinds).toEqual([]);
		}
	});

	it('skips Form VIII of a root whose first radical assimilates the ت', () => {
		const branches = draftBranches('صبر', parseRootPage(raw('sbr')));
		expect(branches.some((b) => b.form === 8)).toBe(false);
	});

	it('has a stored page for every pilot root', () => {
		for (const { slug } of PILOT_ROOTS) expect(raw(slug).length).toBeGreaterThan(100);
	});
});
