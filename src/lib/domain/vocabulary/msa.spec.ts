import { describe, expect, it } from 'vitest';
import { msaBusinessVocabulary } from '#lib/content/msa-business-vocabulary.js';
import { msaFormalVocabulary } from '#lib/content/msa-formal-vocabulary.js';
import { msaHealthVocabulary } from '#lib/content/msa-health-vocabulary.js';
import { msaModernVocabulary } from '#lib/content/msa-modern-vocabulary.js';
import { msaNewsScienceVocabulary } from '#lib/content/msa-news-science-vocabulary.js';
import { msaVocabulary } from '#lib/content/msa-vocabulary.js';
import { publishedVocabulary } from '#lib/content/vocabulary.js';
import { MSA_CLASSES, MSA_TOPICS, validateVocab } from './types.js';

describe('curated MSA nouns, adjectives and expressions', () => {
	it('contains 313 stable draft items from twenty-six themes', () => {
		// 223 earlier entries plus the 90 thematic entries of KB-03.
		expect(msaVocabulary).toHaveLength(313);
		expect(Object.keys(MSA_TOPICS)).toHaveLength(26);
		expect(new Set(msaVocabulary.map((item) => item.id)).size).toBe(313);
		expect(publishedVocabulary('msa').length).toBe(313);
		expect(msaVocabulary.every((item) => item.reviewStatus === 'draft')).toBe(true);
		expect(msaVocabulary.every((item) => item.register === 'msa')).toBe(true);
		expect(msaVocabulary.flatMap(validateVocab)).toEqual([]);
	});

	it('does not confuse adjectives or forms of address with fiil', () => {
		const count = (kind: keyof typeof MSA_CLASSES) =>
			msaVocabulary.filter((item) => item.msa?.wordClass === kind).length;
		expect(count('noun')).toBe(243);
		expect(count('adjective')).toBe(44);
		expect(count('numeral')).toBe(14);
		expect(count('expression')).toBe(11);
		expect(count('particle')).toBe(1);
		expect(msaVocabulary.find((item) => item.id === 'msa-ya-nida')?.msa?.wordClass).toBe(
			'particle'
		);
	});

	it('stores selected lexical plurals and female adjectives without generating unknown forms', () => {
		const get = (id: string) => msaVocabulary.find((item) => item.id === `msa-${id}`);
		expect(get('imraah')?.msa?.plural).toEqual({ value: 'نِسَاءٌ', kind: 'lexical' });
		expect(get('kitab')?.msa?.plural?.kind).toBe('broken');
		expect(get('saghir')?.msa?.feminine).toBe('صَغِيرَةٌ');
		expect(get('qahwah')?.msa?.plural).toBeUndefined();
		expect(get('khubz')?.msa?.plural).toBeUndefined();
	});

	it('distinguishes borrowings from Arabic-derived neologisms', () => {
		const get = (id: string) => msaVocabulary.find((item) => item.id === `msa-${id}`)?.msa;
		expect(get('internet')?.formation).toBe('loanword');
		expect(get('hasub')?.formation).toBe('derived');
		expect(get('hasub')?.root).toBe('حسب');
		expect(get('hatif-dhaki')?.formation).toBe('compound');
	});

	it('includes the individually sourced P6 batch without promoting partial audits', () => {
		const batch = msaModernVocabulary;
		expect(batch).toHaveLength(8);
		expect(batch.filter((item) => item.msa?.formation === 'loanword')).toHaveLength(5);
		expect(batch.every((item) => item.research?.status === 'partial')).toBe(true);
		expect(
			batch.every((item) =>
				item.research?.claims.every((claim) => item.sources.includes(claim.sourceUrl))
			)
		).toBe(true);
		const key = (item: (typeof msaVocabulary)[number]) =>
			item.arabic.normalize('NFC').replace(/\p{M}/gu, '') + '|' + item.msa?.wordClass;
		// رِجْل (foot, KB-03) and رَجُل (man) differ only in harakat, so the foot entry is exempt.
		const checked = msaVocabulary.filter((item) => item.id !== 'msa-rijl');
		expect(new Set(checked.map(key)).size).toBe(checked.length);
	});

	it('adds formal contexts with selected attested plurals but no inferred etymology', () => {
		expect(msaFormalVocabulary).toHaveLength(18);
		expect(msaFormalVocabulary.filter((item) => item.msa?.plural)).toHaveLength(17);
		expect(msaFormalVocabulary.flatMap((item) => item.research?.claims ?? [])).toHaveLength(72);
		expect(msaFormalVocabulary.every((item) => item.research?.status === 'partial')).toBe(true);
		expect(
			msaFormalVocabulary.every((item) =>
				item.research?.claims.every((claim) => item.sources.includes(claim.sourceUrl))
			)
		).toBe(true);
		const get = (id: string) => msaFormalVocabulary.find((item) => item.id === `msa-${id}`);
		expect(get('faturah')?.msa?.formation).toBe('loanword');
		expect(get('wathiqah')?.msa?.plural?.value).toBe('وَثَائِقُ');
		expect(get('mawid')?.msa?.plural).toBeUndefined();
		expect(get('manhaj')?.msa?.formation).toBeUndefined();
	});

	it('keeps business and employment senses distinct and does not infer missing forms', () => {
		expect(msaBusinessVocabulary).toHaveLength(17);
		expect(msaBusinessVocabulary.filter((item) => item.msa?.plural)).toHaveLength(15);
		expect(msaBusinessVocabulary.flatMap((item) => item.research?.claims ?? [])).toHaveLength(66);
		expect(
			msaBusinessVocabulary.every(
				(item) => item.research?.status === 'partial' && !item.msa?.formation
			)
		).toBe(true);
		const get = (id: string) => msaBusinessVocabulary.find((item) => item.id === `msa-${id}`);
		expect(get('aqd')?.research?.claims.find((claim) => claim.field === 'meaning')?.section).toBe(
			'Arabic > Etymology 1.4 > Noun, sense 3'
		);
		expect(get('iqtisad')?.msa?.plural).toBeUndefined();
		expect(get('irad')?.msa?.plural).toBeUndefined();
		expect(get('ratib')?.msa?.plural?.value).toBe('رَوَاتِبُ');
	});

	it('keeps health and news/science additions as source-scoped drafts', () => {
		expect(msaHealthVocabulary).toHaveLength(14);
		expect(msaNewsScienceVocabulary).toHaveLength(9);
		expect(msaHealthVocabulary.filter((item) => item.msa?.plural)).toHaveLength(11);
		expect(msaNewsScienceVocabulary.filter((item) => item.msa?.plural)).toHaveLength(7);
		expect(
			[...msaHealthVocabulary, ...msaNewsScienceVocabulary].every(
				(item) => item.research?.status === 'partial' && item.sources.length > 0
			)
		).toBe(true);
		const patient = msaVocabulary.find((item) => item.id === 'msa-marid-patient');
		expect(patient?.msa?.plural).toBeUndefined();
	});

	it('does not permit a foreign-register classification or unsupported MSA subgroup', () => {
		const item = msaVocabulary[0]!;
		expect(
			validateVocab({ ...item, register: 'classical' }).map((issue) => issue.message)
		).toContain('MSA collection must use msa register');
		expect(validateVocab({ ...item, msa: undefined }).map((issue) => issue.message)).toContain(
			'MSA lexical metadata is required'
		);
	});
});
