<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import MeaningPractice from '#lib/components/learning/MeaningPractice.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageIntro
	title="Latihan makna kata dzikir"
	section="belajar"
	description="Latihan DZ-05 untuk mengenali arti kata kunci dalam doa harian dan dzikir: puji, ampunan, penyucian, perlindungan, dan lainnya."
>
	{#snippet lead()}
		<p>Pilih arti kata yang diambil dari bacaan di halaman doa. Setiap soal menaut ke dalilnya.</p>
	{/snippet}
</PageIntro>

<p class="mt-5 max-w-[65ch] rounded-lg border bg-accent px-4 py-3 text-sm text-accent-foreground">
	Draf bersumber · menunggu tinjauan ustadz. Latihan ini menguji arti kata, tanpa audio.
</p>

<nav aria-label="Navigasi latihan dzikir" class="mt-4 flex flex-wrap gap-x-6">
	<a
		href={resolve('doa/')}
		class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Ke daftar doa dan dzikir</a
	>
	<a href="#latihan" class="inline-flex min-h-11 items-center font-medium text-primary underline">
		Langsung ke latihan
	</a>
</nav>

<section id="latihan" class="mt-8 scroll-mt-24 space-y-4" aria-labelledby="latihan-heading">
	<h2 id="latihan-heading" class="text-2xl font-semibold">Latihan pemahaman</h2>
	<MeaningPractice questions={data.questions} />
</section>
