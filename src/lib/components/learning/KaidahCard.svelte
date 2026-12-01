<script lang="ts">
	import { resolve } from '$app/paths';
	import { recordLearningAnswer } from '#lib/progress/answers.js';
	import type { EvidenceItem } from '#lib/domain/roadmap/evidence.js';
	import type { KaidahView } from '#lib/content/kaidah-registry.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';

	/**
	 * One kaidah on the list page. Without JavaScript the statement is always shown. With
	 * JavaScript, "mode hafalan" hides it: the learner says it from memory, opens it, and
	 * records "Saya ingat" or "Ulangi" as a recall self-assessment (RM-05, skill `recall`).
	 */
	let {
		item,
		evidenceItems,
		hafalan,
		last
	}: {
		item: KaidahView;
		evidenceItems: readonly EvidenceItem[];
		hafalan: boolean;
		last: 'correct' | 'incorrect' | undefined;
	} = $props();

	let revealed = $state(false);
	let saving = $state(false);
	let message = $state('');
	let error = $state(false);
	let shown = $derived(!hafalan || revealed);
	const uid = $props.id();

	// Switching the mode on or off always starts from the hidden state.
	$effect(() => {
		void hafalan;
		revealed = false;
		message = '';
		error = false;
	});

	async function record(remembered: boolean) {
		if (saving) return;
		saving = true;
		error = false;
		message = '';
		try {
			const result = await recordLearningAnswer(
				{
					itemId: item.recall.itemId,
					lessonId: item.recall.lessonId,
					contentRevision: item.recall.contentRevision,
					competencyIds: [...item.recall.competencyIds],
					skill: item.recall.skill,
					outcome: remembered ? 'correct' : 'incorrect',
					assisted: false,
					selfAssessed: true,
					seenWhileAuthoring: false
				},
				evidenceItems
			);
			const change = result.changes[0];
			message = `${remembered ? 'Tercatat: ingat.' : 'Tercatat: perlu diulang.'}${
				change ? ` ${change.label}.` : ''
			}`;
			if (!remembered) revealed = false;
		} catch {
			error = true;
		} finally {
			saving = false;
		}
	}
</script>

<article
	id={item.id}
	class="scroll-mt-24 space-y-3 rounded-xl border bg-card p-4"
	aria-labelledby="{uid}-title"
	data-kaidah={item.id}
>
	<div class="space-y-1">
		<h3 id="{uid}-title" class="text-lg font-semibold">{item.title}</h3>
		{#if item.arabicTerm}
			<ArabicText text={item.arabicTerm} class="block text-xl" />
		{/if}
		{#if last}
			<p class="text-sm text-muted-foreground" data-kaidah-last={last}>
				Terakhir dicatat: {last === 'correct' ? 'ingat' : 'perlu diulang'}.
			</p>
		{/if}
	</div>

	{#if shown}
		<p class="text-pretty" data-kaidah-statement>
			<MixedText text={item.statement} />
		</p>
	{:else}
		<p class="text-muted-foreground" data-kaidah-hidden>
			Isi kaidah disembunyikan. Ucapkan dulu dari ingatan, lalu buka untuk mencocokkan.
		</p>
	{/if}

	{#if hafalan}
		<div class="flex flex-wrap gap-2">
			{#if !revealed}
				<button
					type="button"
					aria-expanded="false"
					onclick={() => (revealed = true)}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary"
					>Buka isi kaidah</button
				>
			{:else}
				<button
					type="button"
					disabled={saving}
					onclick={() => record(true)}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
					>Saya ingat</button
				>
				<button
					type="button"
					disabled={saving}
					onclick={() => record(false)}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
					>Ulangi</button
				>
				<button
					type="button"
					onclick={() => (revealed = false)}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary"
					>Sembunyikan lagi</button
				>
			{/if}
		</div>
		<p role="status" class="text-base">
			{#if saving}Menyimpan…{:else if error}Catatan belum tersimpan. Anda tetap bisa berlatih.{:else}{message}{/if}
		</p>
	{/if}

	<details class="rounded-lg border px-3 py-1">
		<summary class="min-h-11 cursor-pointer py-2 font-medium">Materi terkait</summary>
		<div class="space-y-3 pb-3 text-base">
			<p>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- resolve() gives the page; the fragment is this kaidah's section -->
				<a
					href={resolve(item.page) + '#' + item.anchor}
					class="inline-flex min-h-11 items-center text-primary underline"
					>Baca bagian ini di halamannya</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</p>
			<div>
				<p class="font-semibold">Kompetensi di peta belajar</p>
				<ul class="list-disc ps-5">
					{#each item.competencies as competency (competency.id)}
						<li>{competency.id} · {competency.title}</li>
					{/each}
				</ul>
			</div>
			{#if item.lessons.length}
				<div>
					<p class="font-semibold">Pelajaran</p>
					<ul class="list-disc ps-5">
						{#each item.lessons as lesson (lesson.id)}
							<li>
								<a
									href={resolve(lesson.path as '/')}
									class="inline-flex min-h-11 items-center text-primary underline">{lesson.title}</a
								>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
			{#if item.wazan}
				<div>
					<p class="font-semibold">Wazan</p>
					<ul class="list-disc ps-5">
						<li>
							<a
								href={resolve('rujukan/fiil/')}
								class="inline-flex min-h-11 items-center text-primary underline">Tabel 22 wazan</a
							>
						</li>
						<li>
							<a
								href={resolve('sharaf/')}
								class="inline-flex min-h-11 items-center text-primary underline"
								>Cari akar dan wazan</a
							>
						</li>
					</ul>
				</div>
			{/if}
			{#if item.words.length}
				<div>
					<p class="font-semibold">Kosakata pada contoh</p>
					<ul class="flex flex-wrap gap-x-4 gap-y-1">
						{#each item.words as word (word.id)}
							<li>
								<!-- eslint-disable svelte/no-navigation-without-resolve -- the fragment selects the word card on the vocabulary page -->
								<a
									href={resolve('kosakata/') + '#kata-' + word.id}
									class="inline-flex min-h-11 items-center gap-2 text-primary underline"
								>
									<ArabicText text={word.arabic} /><span>{word.meaning}</span>
								</a>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							</li>
						{/each}
					</ul>
					<p class="text-sm text-muted-foreground">
						Kata dicocokkan lewat ejaan, bukan lewat makna; buka kartunya untuk memeriksa artinya.
					</p>
				</div>
			{/if}
		</div>
	</details>
</article>
