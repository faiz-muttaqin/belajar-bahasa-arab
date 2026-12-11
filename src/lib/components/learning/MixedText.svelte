<script lang="ts">
	import { splitMixedText } from '#lib/domain/arabic/mixed-text.js';
	import ArabicText from './ArabicText.svelte';

	let { text }: { text: string } = $props();

	// Arabic runs in an Indonesian label are rendered with lang="ar" and dir="rtl" (AGENTS.md).
	let segments = $derived(splitMixedText(text));
</script>

{#each segments as segment, i (i)}{#if segment.arabic}<ArabicText
			text={segment.text}
		/>{:else}{segment.text}{/if}{/each}
