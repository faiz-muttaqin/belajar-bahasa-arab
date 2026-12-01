import { describe, expect, it } from 'vitest';
import {
	clauseParagraph,
	paragraphExample,
	paragraphSentenceText,
	validateClauseParagraph,
	type ClauseParagraph
} from './clause-paragraphs.js';

describe('G-05 paragraph progression', () => {
	it('passes its own contract', () => {
		expect(validateClauseParagraph(clauseParagraph)).toEqual([]);
	});

	it('grows from one two-clause sentence to a four-sentence paragraph, one sentence per stage', () => {
		expect(clauseParagraph.stages.map((stage) => stage.sentenceIds.length)).toEqual([1, 2, 3, 4]);
		expect(clauseParagraph.stages.map((stage) => stage.adds)).toEqual([
			'link',
			'relative',
			'reason',
			'contrast'
		]);
		expect(clauseParagraph.sentences).toHaveLength(4);
	});

	it('reuses four existing clause cards and invents no Arabic', () => {
		expect(clauseParagraph.sentences.map((s) => s.ref.exampleId)).toEqual([
			'and-two-actions',
			'relative-male',
			'because-sentence',
			'but-lesson'
		]);
		expect(paragraphSentenceText(clauseParagraph.sentences[0]!).normalize('NFC')).toBe(
			'قَرَأَ الطَّالِبُ الْكِتَابَ وَكَتَبَ الدَّرْسَ'.normalize('NFC')
		);
	});

	it('shows the four relations the issue names: athaf link, mawṣūl–ṣilah, cause and contrast', () => {
		const kinds = clauseParagraph.sentences.flatMap((s) =>
			paragraphExample(s).spans.map((span) => span.kind)
		);
		for (const kind of ['link', 'relative', 'reason', 'contrast'] as const)
			expect(kinds).toContain(kind);
		expect(clauseParagraph.links.map((l) => l.kind)).toEqual([
			'topic',
			'relative',
			'reason',
			'contrast'
		]);
	});

	it('explains in Indonesian how the clauses serve the paragraph', () => {
		for (const sentence of clauseParagraph.sentences) {
			expect(sentence.role.length).toBeGreaterThan(20);
			expect(Object.keys(sentence.spanRoles).length).toBeGreaterThanOrEqual(3);
		}
		for (const stage of clauseParagraph.stages) expect(stage.intro.length).toBeGreaterThan(40);
	});

	it('links later sentences to earlier ones with words copied from the sentences', () => {
		for (const link of clauseParagraph.links) {
			expect(link.from > link.to).toBe(true);
			expect(link.note.length).toBeGreaterThan(30);
		}
	});

	it('rejects a paragraph with a drifting word, an unknown span or two sentences added at once', () => {
		const drifted: ClauseParagraph = {
			...clauseParagraph,
			links: [{ ...clauseParagraph.links[0]!, toWord: 'كَلِمَةٌ' }]
		};
		expect(validateClauseParagraph(drifted).join()).toContain('is not in p1');
		const unknownSpan: ClauseParagraph = {
			...clauseParagraph,
			sentences: [
				{ ...clauseParagraph.sentences[0]!, spanRoles: { nope: 'x' } },
				...clauseParagraph.sentences.slice(1)
			]
		};
		expect(validateClauseParagraph(unknownSpan).join()).toContain('unknown span nope');
		const jump: ClauseParagraph = {
			...clauseParagraph,
			stages: [clauseParagraph.stages[0]!, clauseParagraph.stages[2]!, clauseParagraph.stages[3]!]
		};
		expect(validateClauseParagraph(jump).join()).toContain('each stage adds exactly one sentence');
	});

	it('stays a draft', () => {
		expect(clauseParagraph.reviewStatus).toBe('draft');
		expect(clauseParagraph.limits).toMatch(/draf/);
	});
});
