<script lang="ts">
	import { onMount } from 'svelte';
	import {
		checkPrompt,
		type PromptResult,
		type ResolvedDissection
	} from '#lib/domain/grammar/dissection.js';

	let { exercise }: { exercise: ResolvedDissection } = $props();

	const uid = $props.id();

	let hydrated = $state(false);
	/** Id of the prompt that the next tap on a word answers. */
	let activeId = $state<string | null>(null);
	/** Token ids tapped for each prompt. A token answers at most one prompt. */
	let picks = $state<Record<string, string[]>>({});
	let results = $state<Record<string, PromptResult> | null>(null);
	let announcement = $state('');

	const active = $derived(activeId ?? exercise.prompts[0]?.id ?? '');
	const allCorrect = $derived(
		results !== null && exercise.prompts.every((prompt) => results![prompt.id] === 'correct')
	);

	onMount(() => {
		hydrated = true;
	});

	const promptOf = (tokenId: string) =>
		exercise.prompts.find((prompt) => picks[prompt.id]?.includes(tokenId));

	function tap(tokenId: string) {
		const current = picks[active] ?? [];
		if (current.includes(tokenId)) picks[active] = current.filter((id) => id !== tokenId);
		else {
			// Moving a word to another prompt takes it away from the first one.
			for (const prompt of exercise.prompts) {
				if (prompt.id !== active && picks[prompt.id]?.includes(tokenId))
					picks[prompt.id] = picks[prompt.id]!.filter((id) => id !== tokenId);
			}
			picks[active] = [...current, tokenId];
		}
		results = null;
		announcement = '';
	}

	function check() {
		const next: Record<string, PromptResult> = {};
		for (const prompt of exercise.prompts)
			next[prompt.id] = checkPrompt(prompt.answer, picks[prompt.id] ?? []);
		results = next;
		const done = exercise.prompts.filter((prompt) => next[prompt.id] === 'correct').length;
		announcement =
			done === exercise.prompts.length
				? 'Semua jawaban benar.'
				: `${done} dari ${exercise.prompts.length} jawaban benar.`;
	}

	function reset() {
		picks = {};
		results = null;
		announcement = 'Pilihan dihapus.';
	}

	const RESULT_LABELS: Record<PromptResult, string> = {
		correct: 'Benar',
		incomplete: 'Belum lengkap',
		wrong: 'Belum tepat'
	};
</script>

<section
	class="space-y-4 rounded-2xl border bg-card p-4 sm:p-5"
	aria-labelledby="{uid}-title"
	data-dissection={exercise.id}
>
	<div class="space-y-1">
		<h3 id="{uid}-title" class="text-lg font-semibold">{exercise.kindLabel}</h3>
		<p class="text-sm text-muted-foreground">
			{#if hydrated}
				Pilih peran di bawah, lalu ketuk kata yang menjalankannya. Tekan “Periksa” untuk melihat
				hasilnya.
			{:else}
				Temukan peran berikut pada kalimat ini, lalu buka jawabannya:
				{exercise.prompts.map((prompt) => prompt.label).join(', ')}.
			{/if}
		</p>
	</div>

	<div
		class="flex flex-wrap justify-start gap-2"
		dir="rtl"
		role="group"
		aria-label="Kata-kata dalam kalimat"
	>
		{#each exercise.tokens as token (token.id)}
			{@const assigned = promptOf(token.id)}
			{#if hydrated}
				<button
					type="button"
					class="flex min-h-11 min-w-14 flex-col items-center gap-1 rounded-xl border bg-background px-3 py-2 text-center hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-primary/10"
					aria-pressed={assigned ? 'true' : 'false'}
					data-token-id={token.id}
					data-assigned={assigned?.id ?? 'none'}
					onclick={() => tap(token.id)}
				>
					<span lang="ar" dir="rtl" class="text-2xl leading-[1.9]">{token.text}</span>
					<span lang="id" dir="ltr" class="text-xs text-muted-foreground">{token.gloss}</span>
					{#if assigned}
						<span
							lang="id"
							dir="ltr"
							class="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium"
						>
							{assigned.label}
						</span>
					{/if}
				</button>
			{:else}
				<span
					class="flex min-w-14 flex-col items-center gap-1 rounded-xl border bg-background px-3 py-2 text-center"
					data-token-id={token.id}
				>
					<span lang="ar" dir="rtl" class="text-2xl leading-[1.9]">{token.text}</span>
					<span lang="id" dir="ltr" class="text-xs text-muted-foreground">{token.gloss}</span>
				</span>
			{/if}
		{/each}
	</div>

	{#if hydrated}
		<fieldset class="min-w-0">
			<legend class="mb-2 text-sm font-semibold text-muted-foreground">Yang sedang dicari</legend>
			<div class="flex flex-wrap gap-2">
				{#each exercise.prompts as prompt (prompt.id)}
					<label
						class="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border bg-background px-4 text-sm font-semibold has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
					>
						<input
							type="radio"
							class="sr-only"
							name="{uid}-prompt"
							value={prompt.id}
							checked={active === prompt.id}
							onchange={() => (activeId = prompt.id)}
						/>
						<span>{prompt.label}</span>
						<span class="text-xs font-normal" aria-hidden="true">
							({picks[prompt.id]?.length ?? 0})
						</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<div class="flex flex-wrap items-center gap-3">
			<button
				type="button"
				class="min-h-11 rounded-lg border bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				onclick={check}
			>
				Periksa
			</button>
			<button
				type="button"
				class="min-h-11 rounded-lg border px-4 text-sm font-semibold hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				onclick={reset}
			>
				Ulangi
			</button>
		</div>

		<p class="sr-only" aria-live="polite" data-dissection-live>{announcement}</p>

		{#if results}
			<ul class="space-y-1 text-sm" data-dissection-results>
				{#each exercise.prompts as prompt (prompt.id)}
					<li data-result={results[prompt.id]}>
						<strong>{prompt.label}:</strong>
						{RESULT_LABELS[results[prompt.id]!]}.
						{#if results[prompt.id] !== 'correct'}
							<span class="text-muted-foreground">{prompt.hint}</span>
						{/if}
					</li>
				{/each}
			</ul>
			{#if allCorrect}
				<p class="font-medium" data-dissection-translation>{exercise.translation}</p>
			{/if}
		{/if}
	{/if}

	<details class="border-t pt-2">
		<summary class="min-h-11 cursor-pointer py-2 font-medium text-primary">
			Lihat jawaban dan alasannya
		</summary>
		<div class="space-y-2 pt-2 text-sm">
			<ul class="space-y-1">
				{#each exercise.prompts as prompt (prompt.id)}
					<li>
						<strong>{prompt.label}:</strong>
						<span lang="ar" dir="rtl" class="text-lg">{prompt.answerText}</span>
					</li>
				{/each}
			</ul>
			<p class="text-muted-foreground">{exercise.explanation}</p>
			<p>{exercise.translation}</p>
		</div>
	</details>
</section>
