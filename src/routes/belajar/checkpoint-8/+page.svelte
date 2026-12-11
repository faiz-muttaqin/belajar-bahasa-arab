<script lang="ts">
	import { resolve } from '$app/paths';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import MeaningPractice from '#lib/components/learning/MeaningPractice.svelte';
	import { stage8CheckpointGroups } from '#lib/content/checkpoints-stage8.js';
	import { evidenceItems } from '#lib/content/lessons/index.js';
</script>

<svelte:head>
	<title>Titik cek Tahap 8 · Belajar Bahasa Arab</title>
	<meta
		name="description"
		content="60 soal baru untuk menguji pembacaan akar dan wazan, bentuk kata kerja bertambah, dan jenis kata dari pola."
	/>
</svelte:head>

<main class="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
	<a
		href={resolve('belajar/')}
		class="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
		>Kembali ke peta belajar</a
	>
	<header class="space-y-3">
		<p class="font-medium text-primary">Titik cek · Tahap 8</p>
		<h1 class="text-3xl font-bold">Uji sharaf: akar, wazan dan jenis kata</h1>
		<p class="max-w-[65ch] text-muted-foreground">
			<MixedText
				text="Timbang kata dengan فَعَلَ untuk mencari akar dan wazannya, kenali bentuk kata kerja bertambah beserta arah maknanya, lalu tebak jenis kata dari pola dan artinya. Ada 60 butir orisinal, masing-masing 20 pada tiga kemampuan."
			/>
		</p>
		<p class="text-base text-muted-foreground">
			Draf · bersumber pada keluarga akar proyek (Lane dan Wiktionary), data kata kerja Wiktionary
			dan Wikipedia, dan belum ditinjau ustadz. Jawaban menjadi bukti pemahaman, bukan kelulusan
			otomatis atau penyelesaian pelajaran.
		</p>
	</header>

	{#each stage8CheckpointGroups as group (group.id)}
		<section id={group.id} class="scroll-mt-24 space-y-4" aria-label={group.title}>
			<h2 class="text-2xl font-semibold">{group.title}</h2>
			<p class="text-base text-muted-foreground">
				{group.questions.length} soal · kemampuan {group.competencyId}
			</p>
			<MeaningPractice
				questions={group.questions}
				lessonId={group.lessonId}
				contentRevision={group.contentRevision}
				competencyIds={[group.competencyId]}
				skill={group.skill ?? 'meaning'}
				{evidenceItems}
			/>
		</section>
	{/each}
	<a
		href={resolve('belajar/')}
		class="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
		>Lihat hasil pada peta belajar</a
	>
</main>
