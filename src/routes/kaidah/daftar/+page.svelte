<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import KaidahCard from '#lib/components/learning/KaidahCard.svelte';
	import { KAIDAH_STAGE_LABELS, type KaidahStage } from '#lib/content/kaidah-competencies.js';
	import { useProgress } from '#lib/progress/browser.svelte.js';
	import { lastOutcomes } from '#lib/progress/kaidah-recall.js';

	let { data }: PageProps = $props();
	const stages = Object.keys(KAIDAH_STAGE_LABELS) as KaidahStage[];
	const progress = useProgress();
	const last = $derived(lastOutcomes(progress.attempts));

	// The hafalan control needs JavaScript; without it every statement stays readable.
	let ready = $state(false);
	let hafalan = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<PageIntro
	title="Daftar kaidah dan materi terkait"
	section="kaidah"
	description="Semua kaidah G-01 sampai G-05 dalam satu daftar, dengan tautan ke kompetensi, pelajaran, wazan dan kosakata, serta mode hafalan."
>
	{#snippet lead()}
		<p>
			Setiap kaidah tersambung ke peta belajar lewat kompetensi yang sama. Gunakan mode hafalan
			untuk menutup isi kaidah, mengucapkannya dari ingatan, lalu mencocokkannya.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-5xl space-y-6">
	<nav aria-label="Tahap kaidah" class="flex flex-wrap gap-2">
		{#each stages as stage (stage)}
			<a
				href="#tahap-{stage}"
				class="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
				>{KAIDAH_STAGE_LABELS[stage]}</a
			>
		{/each}
	</nav>

	<div class="space-y-2 rounded-xl border bg-card p-4">
		{#if ready}
			<button
				type="button"
				aria-pressed={hafalan}
				onclick={() => (hafalan = !hafalan)}
				class="min-h-11 rounded-lg border px-4 text-base font-semibold hover:bg-secondary aria-pressed:border-primary aria-pressed:text-primary"
				>{hafalan ? 'Mode hafalan: aktif' : 'Mode hafalan: nonaktif'}</button
			>
			<p class="text-base text-muted-foreground">
				{hafalan
					? 'Isi kaidah disembunyikan. Buka satu per satu, lalu catat “Saya ingat” atau “Ulangi”.'
					: 'Aktifkan untuk menyembunyikan isi kaidah dan berlatih mengingatnya.'}
			</p>
		{:else}
			<p class="text-base text-muted-foreground">
				Mode hafalan memerlukan JavaScript. Tanpa JavaScript, isi setiap kaidah tetap bisa dibaca.
			</p>
		{/if}
		<p class="text-base text-muted-foreground">
			Catatan “ingat” dan “ulangi” adalah penilaian diri: disimpan di perangkat ini, dapat diekspor
			di halaman Progres, dan paling tinggi menunjukkan tingkat “Mengenal”. Daftar ini masih draf.
			Pemetaan kaidah ke kompetensi adalah asumsi penyusunan dan belum ditinjau pengajar.
		</p>
	</div>

	{#each stages as stage (stage)}
		{@const group = data.kaidah.filter((item) => item.stage === stage)}
		<section id="tahap-{stage}" class="scroll-mt-24 space-y-4" aria-labelledby="judul-{stage}">
			<h2 id="judul-{stage}" class="text-2xl font-semibold">
				{KAIDAH_STAGE_LABELS[stage]}
				<span class="text-base font-normal text-muted-foreground">({group.length} kaidah)</span>
			</h2>
			<div class="grid gap-4 lg:grid-cols-2">
				{#each group as item (item.id)}
					<KaidahCard
						{item}
						evidenceItems={data.evidenceItems}
						{hafalan}
						last={last.get(item.recall.itemId)}
					/>
				{/each}
			</div>
		</section>
	{/each}

	<nav class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold" aria-label="Materi lanjutan">
		<a href={resolve('kaidah/komposisi/')} class="text-primary underline"
			>Latihan menyusun frasa sampai paragraf</a
		>
		<a href={resolve('kaidah/praktik/')} class="text-primary underline">Praktik kaidah</a>
		<a href={resolve('kaidah/')} class="text-primary underline">Peta kaidah</a>
	</nav>
</div>
