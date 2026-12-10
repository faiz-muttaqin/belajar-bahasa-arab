<script lang="ts">
	import { resolve } from '$app/paths';
	import { levelLabel, type LevelId } from '#lib/content/jenjang.js';

	/** Label “Jenjang Lx” sebagai tautan ke ringkasan jenjang di `/belajar/`. HTML statis. */
	let {
		level,
		to,
		class: className
	}: { level: LevelId; to?: 'belajar'; class?: string } = $props();
	const label = $derived(levelLabel(level));
</script>

{#if to === 'belajar'}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- resolve() gives the page; the fragment is the level summary -->
	<a
		href={resolve('belajar/') + '#jenjang-' + level.toLowerCase()}
		class="inline-flex min-h-11 items-center rounded-full border bg-secondary px-3 text-sm font-semibold text-primary underline-offset-4 hover:underline {className ??
			''}"
		data-jenjang={level}>{label}</a
	>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<span
		class="inline-flex items-center rounded-full border bg-secondary px-3 py-1 text-sm font-semibold {className ??
			''}"
		data-jenjang={level}>{label}</span
	>
{/if}
