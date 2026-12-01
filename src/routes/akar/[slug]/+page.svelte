<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import RootFamilyTree from '#lib/components/learning/RootFamilyTree.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let letters = $derived([...data.family.root].join(' '));
</script>

<PageIntro
	title={`Akar ${letters}`}
	heading={letters}
	headingLang="ar"
	section="rujukan"
	description={`Makna inti akar ${letters} dan ${data.family.branches.length} cabang katanya, dikelompokkan menurut jenis kata dengan arti Indonesia dan sumber.`}
>
	{#snippet lead()}
		<p><MixedText text={data.family.core.short} /></p>
	{/snippet}
</PageIntro>

<div class="mt-8 space-y-8">
	<a href={resolve('akar/')} class="inline-flex min-h-11 items-center text-primary underline"
		>Semua akar</a
	>
	<p class="max-w-[70ch] rounded-xl bg-accent p-4 text-accent-foreground">
		<span class="font-semibold">Draf.</span> Penjelasan ditulis proyek dari sumber yang tercantum pada
		tiap butir dan menunggu tinjauan ustadz. Hubungan makna adalah asosiasi menurut kitab, bukan klaim
		tentang sejarah bahasa.
	</p>
	<RootFamilyTree family={data.family} />
</div>
