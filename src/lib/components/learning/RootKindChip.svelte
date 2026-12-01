<script lang="ts">
	import { WORD_KIND_LABELS, type WordKind } from '#lib/domain/roots/types.js';
	import { kindSwatchStyle } from '#lib/domain/roots/present.js';

	/**
	 * The kind of a word as a text label. Colour is only an extra cue on top of the label
	 * (WCAG 1.4.1): the dot and tint disappear in the no-colour mode of the surrounding view
	 * (`data-kind-colour="off"`), the label never does.
	 */
	let { kind }: { kind: WordKind } = $props();
</script>

<span class="kind-chip" data-kind={kind} style={kindSwatchStyle(kind)}>
	<span class="kind-dot" aria-hidden="true"></span>
	{WORD_KIND_LABELS[kind]}
</span>

<style>
	.kind-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		border: 1px solid var(--border);
		border-radius: 9999px;
		padding: 0.125rem 0.625rem;
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.5;
		background-color: color-mix(in srgb, var(--kind-swatch) 18%, var(--card));
	}
	.kind-dot {
		inline-size: 0.75rem;
		block-size: 0.75rem;
		flex: none;
		border-radius: 9999px;
		background-color: var(--kind-swatch);
	}
	:global([data-kind-colour='off']) .kind-chip {
		background-color: transparent;
	}
	:global([data-kind-colour='off']) .kind-dot {
		display: none;
	}
</style>
