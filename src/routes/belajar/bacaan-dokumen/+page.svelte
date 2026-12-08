<script lang="ts">
	import { resolve } from '$app/paths';
	import FormalReading from '#lib/components/learning/FormalReading.svelte';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import {
		formalReadings,
		READING_KIND_LABELS,
		READING_LEVEL_LABELS
	} from '#lib/content/formal-readings.js';

	const levels = [1, 2, 3] as const;
</script>

<div class="mx-auto max-w-4xl space-y-10 py-2">
	<a
		href={resolve('belajar/')}
		class="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
		>Kembali ke peta belajar</a
	>

	<PageIntro
		title="Bacaan dokumen formal"
		description="Delapan bacaan orisinal dalam bahasa Arab baku modern: pengumuman, jadwal, instruksi, formulir, surat resmi, berita, pemberitahuan dan iklan lowongan, lengkap dengan harakat, glos, soal dan catatan i‘rāb."
		section="belajar"
	>
		{#snippet lead()}
			<p>
				Dari pengumuman pendek sampai pemberitahuan dan iklan yang lebih panjang. Baca teks Arab
				dahulu, baru buka terjemahan, kata kunci dan soal.
			</p>
		{/snippet}
	</PageIntro>

	<section class="space-y-2 rounded-xl border p-4" aria-label="Status dan sumber">
		<p class="font-medium">Draf · bersumber, belum ditinjau ustadz.</p>
		<p class="max-w-[66ch] text-base text-muted-foreground">
			Semua teks Arab, terjemahan dan soal ditulis untuk proyek ini; tidak ada yang disalin dari
			kursus atau kamus. Sumber hanya mendukung kaidah (bab kitab nahwu terbuka di Wikisource) dan
			arti kata (entri kamus atau keluarga akar yang sudah ada). Setiap catatan i‘rāb menyebut bab
			yang dipakai dan batasnya. Tinjauan pengajar dan uji pembaca (OER-06) belum dilakukan.
		</p>
	</section>

	<nav aria-label="Daftar bacaan" class="space-y-4">
		{#each levels as level (level)}
			<div class="space-y-2">
				<h2 class="text-lg font-semibold">Tingkat {level} · {READING_LEVEL_LABELS[level]}</h2>
				<ul class="flex flex-wrap gap-3">
					{#each formalReadings.filter((reading) => reading.level === level) as reading (reading.id)}
						<li>
							<a
								href={`#${reading.id}`}
								class="inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-medium text-primary"
								>{READING_KIND_LABELS[reading.kind]}: {reading.title}</a
							>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>

	{#each formalReadings as reading (reading.id)}
		<FormalReading {reading} />
	{/each}

	<a
		href={resolve('belajar/')}
		class="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
		>Kembali ke peta belajar</a
	>
</div>
