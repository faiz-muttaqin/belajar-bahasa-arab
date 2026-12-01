<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ComposeOrder from '#lib/components/learning/ComposeOrder.svelte';
	import ComposeParagraph from '#lib/components/learning/ComposeParagraph.svelte';
	import { COMPOSITION_LEVEL_LABELS } from '#lib/content/kaidah-composition.js';

	let { data }: PageProps = $props();
	const levels = ['frasa', 'kalimat', 'klausa'] as const;
</script>

<PageIntro
	title="Latihan menyusun: dari frasa sampai paragraf"
	section="kaidah"
	description="Susun kata menjadi frasa, kalimat dan dua klausa, lalu tambahkan kalimat ke paragraf pendek. Semua contoh berasal dari kaidah G-03 sampai G-05."
>
	{#snippet lead()}
		<p>
			Mulai dari frasa pendek, naik ke kalimat, lalu ke hubungan antarklausa dan paragraf. Setiap
			tahap memakai contoh yang sudah ada di bagian kaidahnya.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-5xl space-y-12">
	<p class="max-w-3xl text-muted-foreground">
		Bahasa Arab membolehkan beberapa urutan kata. Karena itu tiap soal menyebut peran kata yang
		harus disusun, dan jawabannya mengikuti kaidah yang disebut di pembahasan. Latihan ini tidak
		menilai urutan lain yang juga benar dalam teks sungguhan.
	</p>

	{#each levels as level (level)}
		{@const group = data.order.filter((entry) => entry.item.level === level)}
		<section aria-labelledby="judul-{level}" class="space-y-4">
			<h2 id="judul-{level}" class="text-2xl font-semibold">{COMPOSITION_LEVEL_LABELS[level]}</h2>
			<div class="grid gap-4 lg:grid-cols-2">
				{#each group as entry (entry.item.id)}
					<ComposeOrder
						item={entry.item}
						evidence={entry.evidence}
						evidenceItems={data.evidenceItems}
					/>
				{/each}
			</div>
		</section>
	{/each}

	<section aria-labelledby="judul-paragraf" class="space-y-4">
		<h2 id="judul-paragraf" class="text-2xl font-semibold">{COMPOSITION_LEVEL_LABELS.paragraf}</h2>
		<p class="max-w-3xl text-muted-foreground">
			Paragraf tumbuh satu kalimat demi satu kalimat. Pada tiap langkah, pilih kalimat yang
			menambahkan hubungan klausa yang diminta. Kalimat berasal dari contoh klausa G-05, dan
			jawabannya bisa dicek dari jenis klausa pada contohnya.
		</p>
		<div class="grid gap-4 lg:grid-cols-2">
			{#each data.paragraph as entry (entry.item.id)}
				<ComposeParagraph
					item={entry.item}
					evidence={entry.evidence}
					evidenceItems={data.evidenceItems}
				/>
			{/each}
		</div>
	</section>

	<p class="max-w-3xl text-sm text-muted-foreground">
		Jawaban Anda disimpan di perangkat ini sebagai bukti latihan dan serta dapat diekspor atau
		diimpor di halaman Progres. Soal yang diperiksa otomatis menunjukkan tingkat setinggi-tingginya
		“Paham pada contoh”, karena jawabannya terlihat di bagian kaidah. Materi masih draf dan belum
		diaudit kebahasaannya.
	</p>

	<nav class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold" aria-label="Materi lanjutan">
		<a href={resolve('kaidah/daftar/')} class="text-primary underline">Daftar kaidah</a>
		<a href={resolve('kaidah/praktik/')} class="text-primary underline">Praktik kaidah</a>
		<a href={resolve('progres/')} class="text-primary underline">Progres</a>
	</nav>
</div>
