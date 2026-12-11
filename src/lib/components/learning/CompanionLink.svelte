<script lang="ts">
	import { formatCheckedOn, type Companion } from '#lib/content/jenjang-companions.js';
	import MixedText from './MixedText.svelte';

	/**
	 * Satu pendamping eksternal: tautan teks ke playlist, lalu alasan dan catatan. Tanpa embed,
	 * thumbnail atau materi kursus (docs/data/copyright-policy.md). HTML statis.
	 */
	let { companion }: { companion: Companion } = $props();
</script>

<li>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- external YouTube link, not a site route -->
	<a
		href={companion.playlistUrl}
		rel="noopener noreferrer"
		class="block min-h-11 rounded-lg border p-3 text-primary hover:bg-secondary"
		data-companion={companion.id}
	>
		<span class="block font-semibold underline underline-offset-4"
			><MixedText text={companion.title} /></span
		>
		<span class="block text-sm text-muted-foreground">
			Kanal atau penerbit: <MixedText text={companion.publisher} /> · <MixedText
				text={companion.language}
			/> · {companion.size} · diperiksa {formatCheckedOn(companion.checkedOn)} · membuka YouTube · belum
			ditinjau ustadz
		</span>
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<p class="mt-1 text-muted-foreground"><MixedText text={companion.reason} /></p>
	{#if companion.caveat}
		<p class="text-sm text-muted-foreground"><MixedText text={companion.caveat} /></p>
	{/if}
</li>
