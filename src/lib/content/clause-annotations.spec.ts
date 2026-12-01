import { describe, expect, it } from 'vitest';
import {
	annotatedText,
	validateAnnotatedSentences,
	type AnnotatedSentence
} from '#lib/domain/grammar/annotation.js';
import { allClauseRules } from './clause-rules-edge.js';
import { annotationsForClauseRule, clauseAnnotations } from './clause-annotations.js';
import { grammarAnnotations } from './grammar-annotations.js';

const nfc = (text: string) => text.normalize('NFC');
const find = (id: string) => clauseAnnotations.find((item) => item.id === id)!;
const roleOf = (item: AnnotatedSentence, n: number) => item.tokens[n - 1]!.role;

describe('VP-01 annotations for G-05', () => {
	it('pass the annotation contract', () => {
		expect(validateAnnotatedSentences(clauseAnnotations)).toEqual([]);
	});

	it('also pass together with the G-01 and G-03 annotations, with no id collision', () => {
		expect(validateAnnotatedSentences([...grammarAnnotations, ...clauseAnnotations])).toEqual([]);
		// The clause annotations are kept out of `grammarAnnotations`, so its coverage counts do not move.
		const ids = new Set(grammarAnnotations.map((item) => item.id));
		for (const item of clauseAnnotations) expect(ids.has(item.id), item.id).toBe(false);
	});

	it('cover all 28 examples of the ten groups, once each', () => {
		expect(clauseAnnotations).toHaveLength(28);
		for (const rule of allClauseRules)
			expect(annotationsForClauseRule(rule.id), rule.id).toHaveLength(rule.examples.length);
		const keys = clauseAnnotations.flatMap((item) => item.origins.map((o) => JSON.stringify(o)));
		expect(new Set(keys).size).toBe(keys.length);
	});

	it('invent no sentence: text, glosses and translation come from the clause examples', () => {
		for (const item of clauseAnnotations)
			for (const origin of item.origins) {
				if (origin.kind !== 'clause-rule') throw new Error('unexpected origin');
				const example = allClauseRules
					.find((rule) => rule.id === origin.ruleId)!
					.examples.find((e) => e.id === origin.exampleId)!;
				const tokens = example.spans.flatMap((span) => [...span.tokens]);
				expect(nfc(annotatedText(item)), item.id).toBe(nfc(tokens.map((t) => t.arabic).join(' ')));
				expect(item.translation).toBe(example.translation);
				expect(item.tokens.map((token) => token.gloss)).toEqual(tokens.map((t) => t.gloss));
			}
	});

	it('mark every analysis as an independent draft with a specific, linkable source', () => {
		for (const item of clauseAnnotations) {
			expect(item.analysis.status).toBe('draft');
			expect(item.analysis.usageType).toBe('independent-original');
			expect(item.analysis.sources.length).toBeGreaterThan(1);
			for (const source of item.analysis.sources) {
				expect(source.url).toMatch(/^https:\/\//);
				expect(source.locator.length).toBeGreaterThan(5);
			}
		}
	});

	it('uses the new clause roles, not the nahwu roles of the phrase pilot, for the linking words', () => {
		expect(roleOf(find('cl-dakhala-thumma-jalasa'), 3)).toBe('harf-athaf');
		expect(roleOf(find('cl-talib-alladhi-yaqrau'), 2)).toBe('ism-mawshul');
		expect(roleOf(find('cl-in-tadrus-tanjah'), 1)).toBe('harf-syarth');
		expect(roleOf(find('cl-talib-farih-li-anna-dars-sahl'), 3)).toBe('harf-nasikh');
		expect(roleOf(find('cl-hadara-tullab-lakin-ghaba-muallim'), 3)).toBe('harf-istidrak');
		expect(roleOf(find('cl-hadara-tullab-illa-taliban'), 3)).toBe('adat-istitsna');
	});

	it('shows the clause as a unit: ṣilah words keep their own role and belong to the ṣilah', () => {
		const item = find('cl-talib-alladhi-yaqrau');
		expect(item.tokens.slice(2, 4).map((token) => [token.role, token.partOf])).toEqual([
			['fiil', 'shilah'],
			['maful-bih', 'shilah']
		]);
		expect(item.relations.find((r) => r.type === 'mawshul-shilah')!.to).toHaveLength(2);
	});

	it('keeps an attached wāw or pronoun inside its word and never splits it off', () => {
		const kataba = find('cl-qaraa-wa-kataba').tokens[3]!;
		expect(kataba.segments!.map((segment) => segment.text)).toEqual(['وَ', 'كَتَبَ']);
		expect(kataba.segments![0]!.kind).toBe('conjunction');
		const qaraatuhu = find('cl-kitab-alladhi-qaraatuhu').tokens[2]!;
		expect(qaraatuhu.segments!.map((segment) => segment.kind)).toEqual([
			'stem',
			'attached-pronoun',
			'attached-pronoun'
		]);
		const huwa = find('cl-jaa-talib-wa-huwa-farih').tokens[2]!;
		expect(huwa.segments!.map((segment) => segment.text)).toEqual(['وَ', 'هُوَ']);
		const lakinnahu = find('cl-dars-tawil-lakinnahu-mufid').tokens[2]!;
		expect(lakinnahu.segments!.at(-1)!.text).toBe('هُ');
	});

	it('records the ‘ā’id of a ṣilah and the pronoun of lākinna as a pronoun–referent relation', () => {
		const aid = find('cl-kitab-alladhi-qaraatuhu').relations.find(
			(r) => r.type === 'dhamir-marji'
		)!;
		expect(aid.from).toEqual(['cl-kitab-alladhi-qaraatuhu.t3']);
		expect(aid.to).toEqual(['cl-kitab-alladhi-qaraatuhu.t2']);
		expect(aid.reason).toContain('الَّذِي');
		const lakinnahu = find('cl-dars-tawil-lakinnahu-mufid').relations.find(
			(r) => r.type === 'dhamir-marji'
		)!;
		expect(lakinnahu.to).toEqual(['cl-dars-tawil-lakinnahu-mufid.t1']);
	});

	it('gives the case of a mustatsnā by its role, not by إِلَّا', () => {
		const subject = find('cl-ma-jaa-illa-muallim').tokens[3]!;
		expect([subject.role, subject.alsoRoles, subject.finalVowel?.case]).toEqual([
			'fail',
			['mustatsna'],
			'raf'
		]);
		const object = find('cl-ma-qaraatu-illa-kitab').tokens[3]!;
		expect([object.role, object.finalVowel?.case]).toEqual(['maful-bih', 'nasb']);
		const badal = find('cl-ma-hadara-tullab-illa-talib').tokens[4]!;
		expect([badal.role, badal.finalVowel?.case]).toEqual(['mustatsna', 'raf']);
		expect(badal.finalVowel!.reason).toContain('badal');
	});

	it('does not give the compound number 11 a case sign and states mabnī instead', () => {
		const item = find('cl-hadara-ahada-ashara-taliban');
		for (const index of [1, 2]) {
			expect(item.tokens[index]!.finalVowel).toBeUndefined();
			expect(item.tokens[index]!.note).toMatch(/mabnī/i);
		}
		expect(item.tokens[3]!.role).toBe('tamyiz');
	});

	it('does not claim the jumlah ḥāl itself carries a naṣb sign on its words', () => {
		const item = find('cl-jaa-talib-wa-huwa-farih');
		expect(item.tokens[3]!.partOf).toBe('hal');
		expect(item.tokens[3]!.finalVowel!.case).toBe('raf');
		expect(item.tokens[3]!.finalVowel!.reason).toContain('klausa');
		expect(item.analysis.limits).toContain('Wikipedia');
	});

	it('labels the counted noun after 3–10 and مِائَة as tamyīz, and the number as the mumayyaz', () => {
		for (const id of ['cl-ishtaraytu-thalatha-kutub', 'cl-ishtaraytu-mi-a-kitab']) {
			const item = find(id);
			expect(item.tokens[1]!.alsoRoles, id).toContain('mumayyaz');
			expect(item.tokens[2]!.alsoRoles, id).toEqual(['tamyiz']);
			expect(
				item.relations.some((r) => r.type === 'tamyiz-mumayyaz'),
				id
			).toBe(true);
		}
	});

	it('parses لِأَنَّ as a preposition plus أَنَّ and marks fā’ and wāw ḥāl as particles, not ‘aṭf', () => {
		const anna = find('cl-talib-farih-li-anna-dars-sahl').tokens[2]!;
		expect(anna.segments!.map((segment) => segment.kind)).toEqual(['preposition', 'stem']);
		const fa = find('cl-in-tadrus-fa-anta-najih').tokens[2]!;
		expect(fa.segments![0]!.kind).toBe('particle');
		const waw = find('cl-jaa-talib-wa-huwa-farih').tokens[2]!;
		expect(waw.segments![0]!.kind).toBe('particle');
		expect(waw.segments![0]!.note).toContain('bukan wāw ‘aṭf');
	});

	it('records طَالِبٌ after nafy as a badal, and the wāw-attached noun with the right word class reason', () => {
		expect(find('cl-ma-hadara-tullab-illa-talib').tokens[4]!.alsoRoles).toContain('badal');
		const subject = find('cl-jaa-muallim-wa-talib').tokens[2]!;
		expect(subject.wordClassReason).toContain('الْـ');
		expect(subject.wordClassReason).not.toContain('tanwin adalah');
	});

	it('limits Al-Ājurrūmiyyah where it does not cover the rule', () => {
		expect(find('cl-talib-alladhi-yaqrau').analysis.limits).toContain(
			'tidak memuat bab isim mawṣūl'
		);
		expect(find('cl-in-tadrus-tanjah').analysis.limits).toContain('jawāzim');
	});

	it('links every annotation back to its group on /kaidah/klausa/', () => {
		for (const item of clauseAnnotations) {
			expect(item.ruleLinks.length).toBeGreaterThan(0);
			for (const link of item.ruleLinks) {
				expect(link.path).toBe('kaidah/klausa/');
				expect(link.hash).toMatch(/^[a-z-]+$/);
			}
		}
	});
});
