<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { recordLearningAnswer } from '#lib/progress/answers.js';
	import type { EvidenceItem } from '#lib/domain/roadmap/evidence.js';
	import type { KaidahEvidence } from '#lib/content/kaidah-evidence.js';
	import type { ComposeOrderItem } from '#lib/content/kaidah-registry.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';

	/**
	 * Put the words of a source example in the order its rule gives. Words are buttons, so the
	 * exercise works with the keyboard and touch. Without JavaScript the words and the answer
	 * are shown as text. A check is an explicit learner action and is recorded as an attempt.
	 */
	let {
		item,
		evidence,
		evidenceItems
	}: {
		item: ComposeOrderItem;
		evidence: Pick<
			KaidahEvidence,
			'itemId' | 'lessonId' | 'contentRevision' | 'competencyIds' | 'skill'
		>;
		evidenceItems: readonly EvidenceItem[];
	} = $props();

	let ready = $state(false);
	let picked = $state<number[]>([]);
	let result = $state<'correct' | 'incorrect' | undefined>();
	let saving = $state(false);
	let saved = $state<'idle' | 'ok' | 'failed'>('idle');
	let levelNote = $state('');
	const uid = $props.id();
	onMount(() => {
		ready = true;
	});

	let complete = $derived(picked.length === item.pool.length);
	let locked = $derived(result !== undefined);

	function add(index: number) {
		if (locked || picked.includes(index)) return;
		picked = [...picked, index];
	}
	function remove(position: number) {
		if (locked) return;
		picked = picked.filter((_, at) => at !== position);
	}
	function reset() {
		picked = [];
		result = undefined;
		saved = 'idle';
		levelNote = '';
	}
	async function check() {
		if (!complete || saving || locked) return;
		const matches = picked.every((index, at) => item.pool[index] === item.answer[at]);
		result = matches ? 'correct' : 'incorrect';
		saving = true;
		try {
			const { changes } = await recordLearningAnswer(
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
			levelNote = changes[0]?.label ?? '';
		} catch {
			saved = 'failed';
		} finally {
			saving = false;
		}
	}
</script>

<article class="space-y-3 rounded-xl border bg-card p-4" data-compose={item.id}>
	<p class="font-semibold text-pretty"><MixedText text={item.instruction} /></p>
	<p class="text-muted-foreground">Arti: {item.translation}</p>

	{#if ready}
		<div class="space-y-3">
			<div>
				<p id="{uid}-pool" class="text-sm font-semibold">Potongan yang tersedia</p>
				<ul
					class="mt-1 flex flex-wrap gap-2"
					aria-labelledby="{uid}-pool"
					lang="ar"
					dir="rtl"
					data-pool
				>
					{#each item.pool as unit, index (index)}
						<li>
							<button
								type="button"
								disabled={locked || picked.includes(index)}
								onclick={() => add(index)}
								class="min-h-11 rounded-lg border px-3 arabic-inline hover:bg-secondary disabled:opacity-40"
								>{unit}</button
							>
						</li>
					{/each}
				</ul>
			</div>
			<div>
				<p id="{uid}-answer" class="text-sm font-semibold">Susunan Anda</p>
				<ol
					class="mt-1 flex min-h-11 flex-wrap gap-2 rounded-lg border border-dashed p-2"
					aria-labelledby="{uid}-answer"
					lang="ar"
					dir="rtl"
					data-answer
				>
					{#each picked as index, position (position)}
						<li>
							<button
								type="button"
								disabled={locked}
								onclick={() => remove(position)}
								aria-label="Lepas potongan nomor {position + 1}: {item.pool[index]}"
								class="min-h-11 rounded-lg border bg-secondary px-3 arabic-inline disabled:opacity-100"
								>{item.pool[index]}</button
							>
						</li>
					{/each}
				</ol>
			</div>
			<div class="flex flex-wrap gap-2">
				<button
					type="button"
					disabled={!complete || locked || saving}
					onclick={check}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
					>Periksa susunan</button
				>
				<button
					type="button"
					disabled={!picked.length && !locked}
					onclick={reset}
					class="min-h-11 rounded-lg border px-3 text-base font-medium hover:bg-secondary disabled:opacity-60"
					>{locked ? 'Coba lagi' : 'Kosongkan'}</button
				>
			</div>
			<p role="status" class="text-base" data-result={result ?? ''}>
				{#if result === 'correct'}
					Benar.
				{:else if result === 'incorrect'}
					Belum sesuai dengan peran yang diminta. Susunan yang diminta ada di pembahasan.
				{/if}
				{#if saved === 'failed'}
					Hasil belum tersimpan di perangkat ini. Anda tetap bisa berlatih.
				{:else if saved === 'ok' && levelNote}
					Tingkat bukti: {levelNote}.
				{/if}
			</p>
		</div>
	{:else}
		<div>
			<p class="text-sm font-semibold">Potongan yang tersedia</p>
			<ul class="mt-1 flex flex-wrap gap-2" lang="ar" dir="rtl">
				{#each item.pool as unit, index (index)}
					<li class="rounded-lg border px-3 py-2 arabic-inline">{unit}</li>
				{/each}
			</ul>
		</div>
	{/if}

	{#if !ready || locked}
		<details class="rounded-lg border px-3 py-1" open={locked}>
			<summary class="min-h-11 cursor-pointer py-2 font-medium">Pembahasan</summary>
			<div class="space-y-2 pb-3">
				<p class="font-semibold">Susunan yang diminta</p>
				<ArabicText text={item.answer.join(' ')} class="block text-xl" />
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
