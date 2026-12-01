<script lang="ts">
	import { DIAGRAM, edgePath, layoutRootDiagram } from '#lib/domain/roots/diagram.js';
	import { kindSwatchStyle } from '#lib/domain/roots/present.js';
	import { WORD_KIND_LABELS, type RootFamily } from '#lib/domain/roots/types.js';

	/**
	 * KA-05: a plain SVG overview of one root: the root, a node per kind of word and a box per
	 * branch. It is drawn when the page is built (no graph library, no script) and only shows from
	 * the `lg` breakpoint; on a phone the list below is the tree. It repeats what the list says, so
	 * it is hidden from assistive technology. The kind is always written, colour is only a cue.
	 */
	let { family }: { family: RootFamily } = $props();
	let layout = $derived(layoutRootDiagram(family));
	let letters = $derived([...family.root].join(' '));
</script>

<figure class="hidden lg:block" data-root-diagram aria-hidden="true">
	<svg
		viewBox="0 0 {layout.width} {layout.height}"
		width="100%"
		role="presentation"
		focusable="false"
		class="h-auto max-w-[900px] text-foreground"
	>
		<g fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5">
			{#each layout.edges as edge, index (index)}
				<path d={edgePath(edge)} />
			{/each}
		</g>
		<g>
			<rect
				x={DIAGRAM.root.x}
				y={layout.rootY - 28}
				width={DIAGRAM.root.width}
				height="56"
				rx="14"
				fill="var(--card)"
				stroke="var(--border)"
				stroke-width="2"
			/>
			<text
				x={DIAGRAM.root.x + DIAGRAM.root.width / 2}
				y={layout.rootY}
				text-anchor="middle"
				dominant-baseline="central"
				lang="ar"
				class="font-arabic"
				font-size="30"
				fill="currentColor">{letters}</text
			>
		</g>
		{#each layout.kinds as node (node.kind)}
			<g style={kindSwatchStyle(node.kind)} class="kind-node">
				<rect
					x={DIAGRAM.kind.x}
					y={node.y - 20}
					width={DIAGRAM.kind.width}
					height="40"
					rx="20"
					class="kind-box"
					stroke="var(--border)"
				/>
				<circle cx={DIAGRAM.kind.x + 20} cy={node.y} r="7" class="kind-dot" />
				<text
					x={DIAGRAM.kind.x + 36}
					y={node.y}
					dominant-baseline="central"
					font-size="15"
					font-weight="600"
					fill="currentColor">{WORD_KIND_LABELS[node.kind]} ({node.count})</text
				>
			</g>
		{/each}
		{#each layout.leaves as leaf (leaf.id)}
			<g style={kindSwatchStyle(leaf.kind)}>
				<rect
					x={DIAGRAM.leaf.x}
					y={leaf.y - DIAGRAM.leaf.height / 2}
					width={DIAGRAM.leaf.width}
					height={DIAGRAM.leaf.height}
					rx="10"
					fill="var(--card)"
					stroke="var(--border)"
				/>
				<rect
					x={DIAGRAM.leaf.x}
					y={leaf.y - DIAGRAM.leaf.height / 2}
					width="6"
					height={DIAGRAM.leaf.height}
					rx="3"
					class="kind-dot"
				/>
				<text
					x={DIAGRAM.leaf.x + DIAGRAM.leaf.width / 2}
					y={leaf.y}
					text-anchor="middle"
					dominant-baseline="central"
					lang="ar"
					class="font-arabic"
					font-size="24"
					fill="currentColor">{leaf.lemma}</text
				>
			</g>
		{/each}
	</svg>
</figure>

<style>
	.kind-box {
		fill: color-mix(in srgb, var(--kind-swatch) 18%, var(--card));
	}
	.kind-dot {
		fill: var(--kind-swatch);
	}
	:global([data-kind-colour='off']) .kind-box {
		fill: transparent;
	}
	:global([data-kind-colour='off']) .kind-dot {
		display: none;
	}
</style>
