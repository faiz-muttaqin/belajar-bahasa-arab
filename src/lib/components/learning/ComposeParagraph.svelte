<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { recordLearningAnswer } from '#lib/progress/answers.js';
	import type { EvidenceItem } from '#lib/domain/roadmap/evidence.js';
	import type { KaidahEvidence } from '#lib/content/kaidah-evidence.js';
	import type { ComposeParagraphItem } from '#lib/content/kaidah-registry.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';

	/**
	 * One step of building a short paragraph: pick the sentence that adds the relation the step
	 * names. The right choice is the only one whose clause card has that kind of clause. Without
	 * JavaScript the choices and the answer are shown as text.
	 */
	let {
		item,
		evidence,
		evidenceItems
	}: {
		item: ComposeParagraphItem;
		evidence: Pick<
			KaidahEvidence,
			'itemId' | 'lessonId' | 'contentRevision' | 'competencyIds' | 'skill'
		>;
		evidenceItems: readonly EvidenceItem[];
	} = $props();

	let ready = $state(false);
	let chosen = $state<string | undefined>();
	let saving = $state(false);
	let saved = $state<'idle' | 'ok' | 'failed'>('idle');
	const uid = $props.id();
	onMount(() => {
		ready = true;
	});

	const right = $derived(item.choices.find((choice) => choice.correct));
	const locked = $derived(chosen !== undefined);

	async function choose(id: string, matches: boolean) {
		if (locked || saving) return;
		chosen = id;
		saving = true;
		try {
			await recordLearningAnswer(
				{
					itemId: evidence.itemId,
					lessonId: evidence.lessonId,
					contentRevision: evidence.contentRevision,
					competencyIds: [...evidence.competencyIds],
					skill: evidence.skill,
					outcome: matches ? 'correct' : 'incorrect',
					assisted: false,
					selfAssessed: false,
					seenWhileAuthoring: false
				},
				evidenceItems
			);
			saved = 'ok';
		} catch {
			saved = 'failed';
		} finally {
			saving = false;
		}
	}
</script>

<article class="space-y-3 rounded-xl border bg-card p-4" data-compose={item.id}>
	<p class="font-semibold text-pretty"><MixedText text={item.prompt} /></p>
	<div class="space-y-2">
		<p class="text-sm font-semibold">Paragraf sejauh ini</p>
		{#each item.context as sentence, position (position)}
			<div class="rounded-lg border bg-background p-3">
				<ArabicText text={sentence.arabic} class="block text-lg" />
				<p class="text-muted-foreground">{sentence.translation}</p>
			</div>
		{/each}
	</div>
	<fieldset class="space-y-2" aria-describedby="{uid}-note">
		<legend class="text-sm font-semibold">Pilih kalimat berikutnya</legend>
		<ul class="space-y-2">
			{#each item.choices as choice (choice.id)}
				<li>
					{#if ready}
						<button
							type="button"
							disabled={locked || saving}
							onclick={() => choose(choice.id, choice.correct)}
							aria-pressed={chosen === choice.id}
							class="block min-h-11 w-full rounded-lg border p-3 text-start hover:bg-secondary disabled:opacity-80 aria-pressed:border-primary"
							data-choice={choice.id}
						>
							<ArabicText text={choice.arabic} class="block text-lg" />
							<span class="block text-muted-foreground">{choice.translation}</span>
						</button>
					{:else}
						<div class="rounded-lg border p-3">
							<ArabicText text={choice.arabic} class="block text-lg" />
							<span class="block text-muted-foreground">{choice.translation}</span>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
		<p id="{uid}-note" class="sr-only">
			Pilihan dikunci setelah dipilih; pembahasan muncul sesudahnya.
		</p>
	</fieldset>
	<p
		role="status"
		class="text-base"
		data-result={locked ? (right?.id === chosen ? 'correct' : 'incorrect') : ''}
	>
		{#if locked}
			{right?.id === chosen ? 'Benar.' : 'Belum tepat.'}
			{#if saved === 'failed'}Hasil belum tersimpan di perangkat ini. Anda tetap bisa berlatih.{/if}
		{/if}
	</p>

	{#if !ready || locked}
		<details class="rounded-lg border px-3 py-1" open={locked}>
			<summary class="min-h-11 cursor-pointer py-2 font-medium">Pembahasan</summary>
			<div class="space-y-2 pb-3">
				{#if right}
					<ArabicText text={right.arabic} class="block text-xl" />
					<p class="text-muted-foreground">{right.translation}</p>
				{/if}
				<p class="text-pretty"><MixedText text={item.reason} /></p>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- resolve() gives the page; the fragment is the kaidah's section -->
				<a
					href={resolve(item.link.page) + '#' + item.link.anchor}
					class="inline-flex min-h-11 items-center text-primary underline">Baca kaidahnya</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
		</details>
	{/if}
</article>
