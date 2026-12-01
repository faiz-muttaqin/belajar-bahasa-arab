import { describe, expect, it } from 'vitest';
import { DIAGRAM, edgePath, layoutRootDiagram } from './diagram.js';
import type { RootFamily } from './types.js';

const branch = (id: string, kind: RootFamily['branches'][number]['kind']) => ({
	id,
	lemma: 'غَفَرَ',
	kind,
	glossId: 'x',
	link: 'x',
	sources: [{ sourceId: 'lane', locator: 'x' }],
	confidence: 'high' as const
});
const family = {
	root: 'غفر',
	slug: 'ghfr',
	core: { short: 'x', id: 'x', quotes: [] },
	sources: ['lane'],
	reviewStatus: 'draft',
	branches: [
		branch('ghfr-a', 'masdar'),
		branch('ghfr-b', 'fiil'),
		branch('ghfr-c', 'masdar'),
		branch('ghfr-d', 'isim-fail')
	]
} satisfies RootFamily;

describe('layoutRootDiagram', () => {
	const layout = layoutRootDiagram(family);

	it('puts one box per branch, grouped by kind in taxonomy order', () => {
		expect(layout.leaves.map((leaf) => leaf.id)).toEqual(['ghfr-b', 'ghfr-a', 'ghfr-c', 'ghfr-d']);
		expect(layout.kinds.map((node) => [node.kind, node.count])).toEqual([
			['fiil', 1],
			['masdar', 2],
			['isim-fail', 1]
		]);
	});

	it('stacks the rows without overlap and centres each kind on its boxes', () => {
		const ys = layout.leaves.map((leaf) => leaf.y);
		for (let i = 1; i < ys.length; i++)
			expect((ys[i] as number) - (ys[i - 1] as number)).toBe(DIAGRAM.rowHeight);
		const masdar = layout.kinds.find((node) => node.kind === 'masdar');
		expect(masdar?.y).toBe(((ys[1] as number) + (ys[2] as number)) / 2);
		expect(layout.height).toBe(DIAGRAM.padding * 2 + 4 * DIAGRAM.rowHeight);
		expect(layout.rootY).toBe(layout.height / 2);
	});

	it('draws one edge from the root to each kind and one from each kind to each box', () => {
		expect(layout.edges).toHaveLength(3 + 4);
		expect(edgePath(layout.edges[0] as (typeof layout.edges)[number])).toMatch(
			/^M [\d.]+ [\d.]+ C /u
		);
	});
});
