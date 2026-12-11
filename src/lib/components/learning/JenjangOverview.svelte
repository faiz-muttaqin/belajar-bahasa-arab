<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Roadmap } from '#lib/domain/roadmap/types.js';
	import { COLLECTION_LABELS, MSA_TOPICS } from '#lib/domain/vocabulary/types.js';
	import { formatHours, levels, sumHours, type LevelId } from '#lib/content/jenjang.js';
	import {
		kaidahLevels,
		mappingAssumption,
		msaTopicLevels,
		stepLevels,
		branchLevels,
		vocabularyCollectionLevels
	} from '#lib/content/jenjang-map.js';
	import { companionLevelNotes, companionsFor } from '#lib/content/jenjang-companions.js';
	import MixedText from './MixedText.svelte';
	import CompanionLink from './CompanionLink.svelte';

	/**
	 * Ringkasan jenjang L0 sampai L9 untuk `/belajar/`. Tiap jenjang adalah kartu dengan judul dan
	 * ringkasan; isi, titik cek, jam dan langkah ada di dalam disclosure tertutup agar halaman tetap
	 * pendek di ponsel. Semua HTML statis, tanpa JavaScript.
	 */
	let { roadmap }: { roadmap: Roadmap } = $props();

	const steps = $derived(roadmap.stages.flatMap((stage) => stage.steps));
	function stepsAt(level: LevelId) {
		return steps.filter((step) => stepLevels[step.id] === level);
	}
	function branchesAt(level: LevelId) {
		return roadmap.branches.filter((branch) => branchLevels[branch.id] === level);
	}
	function kaidahCount(level: LevelId) {
		return Object.values(kaidahLevels).filter((value) => value === level).length;
	}
	function themesAt(level: LevelId) {
		return [
			...Object.entries(vocabularyCollectionLevels)
				.filter(([, value]) => value === level)
				.map(([key]) => COLLECTION_LABELS[key as keyof typeof COLLECTION_LABELS] ?? key),
			...Object.entries(msaTopicLevels)
				.filter(([, value]) => value === level)
				.map(([key]) => MSA_TOPICS[key as keyof typeof MSA_TOPICS] ?? key)
		];
	}
	const listening = companionsFor('menyimak');
	const core = sumHours(['L1', 'L2', 'L3', 'L4', 'L5']);
	const total = sumHours(['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8']);
	// Riset membulatkan total ke puluhan (sekitar 450 sampai 720 jam).
	const all = { min: Math.round(total.min / 10) * 10, max: Math.round(total.max / 10) * 10 };
</script>

<section
	id="jenjang"
	class="mt-14 max-w-5xl scroll-mt-24 space-y-5"
	aria-labelledby="jenjang-title"
	data-jenjang-overview
>
	<div class="space-y-2">
		<h2 id="jenjang-title" class="text-2xl font-semibold">Jenjang L0 sampai L9</h2>
		<p class="max-w-3xl text-muted-foreground">
			Jenjang adalah lapisan di atas tahap peta: tiap langkah, kaidah dan tema kosakata masuk ke
			satu jenjang, misalnya “Jenjang L3 · Angka, waktu dan rutinitas”. Situs belum melacak jenjang
			pelajar; label ini hanya menunjukkan letak materi. Tahap dan langkah yang ada tidak berubah,
			dan satu tahap dapat mencakup beberapa jenjang.
		</p>
		<p class="max-w-3xl text-base text-muted-foreground">
			Nama dan batas jenjang adalah usulan kerja. Titik cek, perkiraan jam dan jumlah kosakata
			adalah asumsi penyusun, bukan hasil studi tentang pelajar dewasa mandiri; titik cek usulan
			belum tersedia sebagai soal, tidak seperti titik cek tahap di atas. Jam adalah belajar
			terbimbing di luar ulangan, untuk merencanakan dan bukan menilai. {mappingAssumption}
		</p>
		<nav aria-label="Pilih jenjang" class="flex flex-wrap gap-2">
			{#each levels as level (level.id)}
				<a
					href="#jenjang-{level.id.toLowerCase()}"
					aria-label="Jenjang {level.id}, {level.title}"
					class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-card px-3 text-sm font-semibold hover:border-primary hover:text-primary"
					>{level.id}</a
				>
			{/each}
		</nav>
	</div>

	<ol class="grid gap-4 lg:grid-cols-2">
		{#each levels as level (level.id)}
			{@const levelSteps = stepsAt(level.id)}
			{@const themes = themesAt(level.id)}
			<li
				id="jenjang-{level.id.toLowerCase()}"
				class="min-w-0 scroll-mt-24 space-y-3 rounded-xl border bg-card p-4"
				data-jenjang-card={level.id}
			>
				<div class="space-y-1">
					<p class="text-sm font-semibold text-primary">Jenjang {level.id}</p>
					<h3 class="text-xl font-semibold">{level.title}</h3>
					<p class="text-pretty text-muted-foreground">{level.summary}</p>
				</div>
				{#if !levelSteps.length}
					<p class="text-base text-muted-foreground" data-jenjang-empty={level.id}>
						Belum ada langkah di jalur utama{level.plannedBy
							? `; direncanakan lewat ${level.plannedBy}`
							: '; tidak diusulkan untuk jalur utama'}.
					</p>
				{/if}
				{#if branchesAt(level.id).length}
					<ul class="space-y-1 text-base" data-jenjang-branches={level.id}>
						{#each branchesAt(level.id) as branch (branch.id)}
							<li>
								Cabang opsional:
								<a
									href="#{branch.id}"
									class="inline-flex min-h-11 items-center text-primary underline">{branch.title}</a
								>
							</li>
						{/each}
					</ul>
				{/if}
				<details class="rounded-lg border px-3 py-1">
					<summary class="min-h-11 cursor-pointer py-2 font-medium"
						>Isi, titik cek, jam dan langkah</summary
					>
					<div class="space-y-3 pb-3 text-base">
						<ul class="list-disc space-y-1 ps-5">
							{#each level.topics as topic (topic)}
								<li><MixedText text={topic} /></li>
							{/each}
						</ul>
						<p>
							<strong>Titik cek usulan:</strong>
							{level.checkpoint ?? 'tidak diusulkan untuk jalur utama.'}
						</p>
						<dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
							<dt class="font-semibold">Jam (asumsi)</dt>
							<dd>{level.hours ? formatHours(level.hours) : 'belum ada angka'}</dd>
							{#if level.vocabulary}
								<dt class="font-semibold">Kosakata kumulatif (asumsi)</dt>
								<dd>{level.vocabulary}</dd>
							{/if}
							<dt class="font-semibold">Kaidah</dt>
							<dd>
								{#if kaidahCount(level.id)}
									<a
										href={resolve(`kaidah/#jenjang-${level.id.toLowerCase()}`)}
										class="inline-flex min-h-11 items-center text-primary underline"
										>{kaidahCount(level.id)} kaidah</a
									>
								{:else}
									belum ada
								{/if}
							</dd>
						</dl>
						{#if levelSteps.length}
							<div>
								<p class="font-semibold">Langkah di peta ({levelSteps.length})</p>
								<ul class="list-disc ps-5">
									{#each levelSteps as step (step.id)}
										<li>
											<a
												href="#{step.id}"
												class="inline-flex min-h-11 items-center text-primary underline"
												>{step.title}</a
											>
										</li>
									{/each}
								</ul>
								{#if level.plannedBy}
									<p class="text-muted-foreground">Dilengkapi lewat {level.plannedBy}.</p>
								{/if}
							</div>
						{/if}
						{#if themes.length}
							<p>
								<strong>Tema kosakata mulai di sini:</strong>
								{themes.join(', ')}.
							</p>
						{/if}
					</div>
				</details>
				<details class="rounded-lg border px-3 py-1" data-companions={level.id}>
					<summary class="min-h-11 cursor-pointer py-2 font-medium"
						>Pendamping eksternal (tautan saja)</summary
					>
					<div class="space-y-3 pb-3 text-base">
						{#if companionsFor(level.id).length}
							<ul class="space-y-3">
								{#each companionsFor(level.id) as companion (companion.id)}
									<CompanionLink {companion} />
								{/each}
							</ul>
						{/if}
						{#if companionLevelNotes[level.id]}
							<p data-companion-note={level.id}>
								<MixedText text={companionLevelNotes[level.id] ?? ''} />
							</p>
						{/if}
						<a
							href={resolve(`belajar/sumber/?jenjang=${level.id}`)}
							class="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
							>Sumber belajar {level.id}</a
						>
					</div>
				</details>
			</li>
		{/each}
	</ol>

	<section
		id="celah-menyimak"
		class="max-w-3xl scroll-mt-24 space-y-3 rounded-xl border bg-card p-4"
		aria-labelledby="celah-menyimak-title"
		data-listening-gap
	>
		<h3 id="celah-menyimak-title" class="text-lg font-semibold">Celah: menyimak</h3>
		<p class="text-base text-muted-foreground">
			<MixedText text={companionLevelNotes.menyimak ?? ''} />
		</p>
		{#if listening.length}
			<ul class="space-y-3">
				{#each listening as companion (companion.id)}
					<CompanionLink {companion} />
				{/each}
			</ul>
		{/if}
	</section>

	<p class="max-w-3xl text-base text-muted-foreground">
		Jenjang L1 sampai L5 memakai asumsi {formatHours(core)} belajar terbimbing; L0 sampai L8 sekitar
		{formatHours(all)}. Angka ini diganti dengan jam nyata sesudah uji pakai (RM-07). Menyimak
		adalah celah yang tercatat, lihat
		<a href="#celah-menyimak" class="text-primary underline">pendamping menyimak</a>.
	</p>
	<p class="max-w-3xl text-base text-muted-foreground">
		Pendamping di tiap jenjang adalah usulan penyusun dari riset kursus YouTube (10 Desember 2026).
		Penyusun tidak menonton video; bukti hanya judul, deskripsi dan halaman kanal. Tautan membuka
		YouTube. Situs tidak menyimpan atau menyalin materinya, dan belum ditinjau ustadz.
	</p>
</section>
