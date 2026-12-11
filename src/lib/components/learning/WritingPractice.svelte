<script lang="ts">
	import { onMount } from 'svelte';
	import { recordLearningAnswer } from '#lib/progress/answers.js';
	import type { EvidenceItem } from '#lib/domain/roadmap/evidence.js';
	import type { WritingTask } from '#lib/content/lessons/types.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';

	/**
	 * Writing practice (KB-06). The learner writes in a box that keeps nothing, compares with the
	 * model answer and scores each rubric criterion. Only that score is recorded, as a
	 * self-assessed attempt per criterion ID. The text in the box lives in this component's memory
	 * and is never written to storage, exported or sent: it is not passed to
	 * `recordLearningAnswer` and no storage API is used on it (ONBOARDING_SPEC section 6).
	 * Without JavaScript the tasks, model answers and rubrics are plain readable text.
	 */
	let {
		tasks,
		lessonId,
		contentRevision,
		competencyIds,
		evidenceItems
	}: {
		tasks: readonly WritingTask[];
		lessonId: string;
		contentRevision: number;
		competencyIds: readonly string[];
		evidenceItems: readonly EvidenceItem[];
	} = $props();

	let ready = $state(false);
	let saving = $state(false);
	let messages = $state<Record<string, string>>({});
	let failed = $state<Record<string, boolean>>({});
	onMount(() => {
		ready = true;
	});

	async function assess(criterionId: string, met: boolean) {
		if (saving) return;
		saving = true;
		failed[criterionId] = false;
		messages[criterionId] = '';
		try {
			const result = await recordLearningAnswer(
				{
					itemId: criterionId,
					lessonId,
					contentRevision,
					competencyIds: [...competencyIds],
					skill: 'structure',
					outcome: met ? 'correct' : 'incorrect',
					assisted: false,
					selfAssessed: true,
					seenWhileAuthoring: false
				},
				evidenceItems
			);
			const label = result.changes[0]?.label;
			messages[criterionId] =
				`${met ? 'Tercatat: sudah terpenuhi.' : 'Tercatat: belum terpenuhi.'}${label ? ` ${label}.` : ''}`;
		} catch {
			failed[criterionId] = true;
		} finally {
			saving = false;
		}
	}
</script>

<section id="menulis" aria-labelledby="menulis-heading" class="scroll-mt-24 space-y-6">
	<div class="space-y-2">
		<h2 id="menulis-heading" class="text-2xl font-semibold">Latihan menulis</h2>
		<p class="max-w-[68ch] text-muted-foreground">
			Tulis di kertas atau di kotak yang tersedia. Isi kotak itu tidak disimpan di perangkat ini,
			tidak diekspor dan tidak dikirim ke mana pun; ia hilang saat halaman ditutup. Yang disimpan
			hanya penilaian diri Anda per butir rubrik.
		</p>
	</div>
	{#each tasks as task (task.id)}
		<article
			id={task.id}
			class="scroll-mt-24 space-y-4 rounded-2xl border bg-card p-4 sm:p-6"
			data-writing-task={task.id}
		>
			<h3 class="text-xl font-semibold"><MixedText text={task.title} /></h3>
			<p class="max-w-[68ch] text-pretty"><MixedText text={task.prompt} /></p>

			{#if task.source}
				<div class="space-y-1 rounded-xl border bg-background p-3">
					<p class="text-sm font-semibold">Teks yang diringkas</p>
					<ArabicText text={task.source.arabic} size="block" class="wrap-break-word" />
					<details>
						<summary class="min-h-11 cursor-pointer py-2 font-medium text-primary"
							>Arti teks</summary
						>
						<p class="pb-2">{task.source.meaning}</p>
					</details>
				</div>
			{/if}

			<details class="rounded-lg border px-3 py-1">
				<summary class="min-h-11 cursor-pointer py-2 font-medium">Kata dan kerangka kalimat</summary
				>
				<div class="space-y-3 pb-3">
					<ul class="grid gap-x-6 gap-y-1 sm:grid-cols-2">
						{#each task.words as word (word.arabic)}
							<li class="flex flex-wrap items-baseline gap-x-3">
								<ArabicText text={word.arabic} class="text-lg" /><span>{word.meaning}</span>
							</li>
						{/each}
					</ul>
					<ul class="space-y-1">
						{#each task.frames as frame (frame.arabic)}
							<li class="flex flex-wrap items-baseline gap-x-3">
								<ArabicText text={frame.arabic} class="text-lg" /><span>{frame.meaning}</span>
							</li>
						{/each}
					</ul>
				</div>
			</details>

			{#if ready}
				<div class="space-y-1">
					<label for="{task.id}-box" class="block font-medium">Ruang tulis (tidak disimpan)</label>
					<textarea
						id="{task.id}-box"
						rows="4"
						lang="ar"
						dir="rtl"
						autocomplete="off"
						autocapitalize="off"
						spellcheck="false"
						class="w-full rounded-lg border border-input bg-background p-3 text-lg arabic-inline"
						data-writing-box={task.id}></textarea>
				</div>
			{/if}

			<details class="rounded-lg border px-3 py-1" data-writing-sample={task.id}>
				<summary class="min-h-11 cursor-pointer py-2 font-semibold text-primary"
					>Contoh jawaban dan rubrik</summary
				>
				<div class="space-y-4 pb-3">
					<div class="space-y-1">
						<p class="font-semibold">Contoh jawaban</p>
						<ArabicText text={task.sample.arabic} size="block" class="wrap-break-word" />
						<p>{task.sample.meaning}</p>
						<p class="text-muted-foreground"><MixedText text={task.sample.note} /></p>
					</div>
					<div class="space-y-2">
						<p class="font-semibold">Nilai tulisan Anda</p>
						{#if !ready}
							<p class="text-base text-muted-foreground">
								Penilaian diri butuh JavaScript. Tanpa itu, baca butir di bawah dan periksa tulisan
								Anda sendiri.
							</p>
						{/if}
						<ul class="space-y-3">
							{#each task.criteria as criterion (criterion.id)}
								<li class="space-y-2 rounded-lg border p-3" data-criterion={criterion.id}>
									<p id="{criterion.id}-text"><MixedText text={criterion.text} /></p>
									{#if ready}
										<div
											role="group"
											aria-labelledby="{criterion.id}-text"
											class="flex flex-wrap gap-2"
										>
											<button
												type="button"
												disabled={saving}
												onclick={() => assess(criterion.id, true)}
												class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
												>Sudah terpenuhi</button
											>
											<button
												type="button"
												disabled={saving}
												onclick={() => assess(criterion.id, false)}
												class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
												>Belum</button
											>
										</div>
										<p role="status" class="text-base">
											{#if failed[criterion.id]}Penilaian belum tersimpan. Anda tetap bisa berlatih.{:else}{messages[
													criterion.id
												] ?? ''}{/if}
										</p>
									{/if}
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</details>
		</article>
	{/each}
	<p class="max-w-[68ch] text-base text-muted-foreground">
		Penilaian diri disimpan di perangkat ini, ikut diekspor di halaman Progres, dan paling tinggi
		menunjukkan tingkat “Paham pada contoh”. Tulisan Anda tidak ikut disimpan. Rubrik dan contoh
		masih berstatus draf dan belum ditinjau pengajar.
	</p>
</section>
