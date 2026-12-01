/**
 * KA-05: layout of the optional branch diagram on /akar/<akar>/. A pure function that places the
 * root, one node per kind and one box per branch in three columns, so the page can draw plain SVG
 * at build time without a graph library. The diagram repeats what the list below it says; it adds
 * no information of its own.
 */
import { groupBranches } from './present.js';
import type { RootFamily, WordKind } from './types.js';

export const DIAGRAM = {
	width: 900,
	rowHeight: 46,
	padding: 24,
	root: { x: 24, width: 150 },
	kind: { x: 300, width: 190 },
	leaf: { x: 590, width: 286, height: 36 }
} as const;

export type DiagramLeaf = { id: string; lemma: string; kind: WordKind; y: number };
export type DiagramKind = { kind: WordKind; count: number; y: number };
export type DiagramEdge = { from: [number, number]; to: [number, number] };
export type RootDiagram = {
	width: number;
	height: number;
	rootY: number;
	kinds: DiagramKind[];
	leaves: DiagramLeaf[];
	edges: DiagramEdge[];
};

export function layoutRootDiagram(family: RootFamily): RootDiagram {
	const { rowHeight, padding } = DIAGRAM;
	const kinds: DiagramKind[] = [];
	const leaves: DiagramLeaf[] = [];
	let row = 0;
	for (const group of groupBranches(family)) {
		const first = row;
		for (const branch of group.branches) {
			leaves.push({
				id: branch.id,
				lemma: branch.lemma,
				kind: group.kind,
				y: padding + row * rowHeight + rowHeight / 2
			});
			row += 1;
		}
		const top = padding + first * rowHeight;
		const bottom = padding + row * rowHeight;
		kinds.push({ kind: group.kind, count: group.branches.length, y: (top + bottom) / 2 });
	}
	const height = padding * 2 + row * rowHeight;
	const rootY = height / 2;
	const rootEnd = DIAGRAM.root.x + DIAGRAM.root.width;
	const kindStart = DIAGRAM.kind.x;
	const kindEnd = DIAGRAM.kind.x + DIAGRAM.kind.width;
	const edges: DiagramEdge[] = [
		...kinds.map((node): DiagramEdge => ({ from: [rootEnd, rootY], to: [kindStart, node.y] })),
		...leaves.map((leaf): DiagramEdge => {
			const node = kinds.find((item) => item.kind === leaf.kind) as DiagramKind;
			return { from: [kindEnd, node.y], to: [DIAGRAM.leaf.x, leaf.y] };
		})
	];
	return { width: DIAGRAM.width, height, rootY, kinds, leaves, edges };
}

/** A smooth cubic curve between two points that leaves and enters horizontally. */
export function edgePath({ from, to }: DiagramEdge): string {
	const middle = (from[0] + to[0]) / 2;
	return `M ${from[0]} ${from[1]} C ${middle} ${from[1]}, ${middle} ${to[1]}, ${to[0]} ${to[1]}`;
}
