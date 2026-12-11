<script lang="ts">
	import { onMount } from 'svelte';
	import {
		CONFIDENCE_LABELS,
		groupBranches,
		kindSwatchStyle,
		romanForm,
		sourceLabel
	} from '#lib/domain/roots/present.js';
	import {
		WORD_KIND_HELP,
		WORD_KIND_LABELS,
		type RootBranch,
		type RootFamily
	} from '#lib/domain/roots/types.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';
	import RootFamilyDiagram from './RootFamilyDiagram.svelte';
	import RootKindChip from './RootKindChip.svelte';
	import { rootKindPrefs } from './root-kind-prefs.svelte.js';

	/**
	 * The page body of one root: the core meaning with its quotations, a legend, and the
	 * branches grouped by kind as a vertical tree list. Everything is plain HTML; the only thing
	 * JavaScript adds is the switch for the no-colour mode.
	 */
	let { family }: { family: RootFamily } = $props();

	const uid = $props.id();
	let hydrated = $state(false);
	let groups = $derived(groupBranches(family));
	let colourOn = $derived(!rootKindPrefs.noColour);
	const senseLabel = (branch: RootBranch) =>
		branch.senseIndex === undefined ? undefined : family.core.senses?.[branch.senseIndex];

	onMount(() => {
		hydrated = true;
	});
</script>

<div class="space-y-8" data-root-family={family.slug} data-kind-colour={colourOn ? 'on' : 'off'}>
	<section
		aria-labelledby="{uid}-core"
		class="space-y-4 rounded-2xl border border-t-4 border-t-chart-1 bg-card p-5"
		data-root-core
	>
		<h2 id="{uid}-core" class="text-xl font-semibold">Makna inti</h2>
		{#if family.core.keyAr}
			<ArabicText text={family.core.keyAr} size="block" class="text-3xl" />
		{/if}
		<p class="max-w-[70ch] text-pretty"><MixedText text={family.core.id} /></p>
		{#if family.core.senses}
			<div>
				<h3 class="text-sm font-semibold text-muted-foreground">Asal yang dibedakan sumber</h3>
				<ol class="mt-1 list-inside list-decimal">
					{#each family.core.senses as sense (sense)}
						<li>{sense}</li>
					{/each}
				</ol>
			</div>
		{/if}
		<div class="space-y-3">
			<h3 class="text-sm font-semibold text-muted-foreground">Kutipan singkat dari sumber</h3>
			<ul class="space-y-3">
				{#each family.core.quotes as quote (quote.sourceId + quote.locator + quote.text)}
					<li class="rounded-xl bg-secondary p-3">
						<blockquote
							lang={quote.lang}
							dir={quote.lang === 'ar' ? 'rtl' : 'ltr'}
							class={quote.lang === 'ar' ? 'text-xl arabic-inline' : 'text-base'}
						>
							{quote.text}
						</blockquote>
						<p class="mt-1 text-sm text-muted-foreground">
							{sourceLabel(quote.sourceId)}, <MixedText text={quote.locator} />.
							{#if quote.lang === 'en'}Kutipan bahasa Inggris, belum diterjemahkan.{/if}
						</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<RootFamilyDiagram {family} />

	<section aria-labelledby="{uid}-legend" class="space-y-3" data-root-legend>
		<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
			<h2 id="{uid}-legend" class="text-xl font-semibold">Jenis kata</h2>
			{#if hydrated}
				<label class="inline-flex min-h-11 items-center gap-3 text-sm font-medium">
					<input
						type="checkbox"
						class="size-5 accent-primary"
						bind:checked={rootKindPrefs.noColour}
					/>
					Tanpa warna jenis kata
				</label>
			{/if}
		</div>
		<ul class="grid gap-x-6 gap-y-2 sm:grid-cols-2">
			{#each groups as group (group.kind)}
				<li class="flex items-baseline gap-2 text-sm">
					<RootKindChip kind={group.kind} />
					<span class="text-muted-foreground">{WORD_KIND_HELP[group.kind]}</span>
				</li>
			{/each}
		</ul>
		<p class="text-sm text-muted-foreground">
			Warna hanya pelengkap. Jenis kata selalu tertulis. Bila sebuah pola bisa berarti beberapa
			jenis, jenisnya dipilih berdasarkan sumber dan ditandai “pola ambigu”.
		</p>
	</section>

	<section aria-labelledby="{uid}-branches" class="space-y-4">
		<h2 id="{uid}-branches" class="text-xl font-semibold">
			Cabang kata ({family.branches.length})
		</h2>
		<ul class="space-y-6">
			{#each groups as group (group.kind)}
				<li
					id="jenis-{group.kind}"
					class="scroll-mt-24 space-y-3"
					style={kindSwatchStyle(group.kind)}
				>
					<h3 class="text-lg font-semibold">
						{WORD_KIND_LABELS[group.kind]}
						<span class="text-base font-normal text-muted-foreground"
							>({group.branches.length})</span
						>
					</h3>
					<ul class="branch-tree space-y-3">
						{#each group.branches as branch (branch.id)}
							<li
								id={branch.id}
								class="branch-item scroll-mt-24 space-y-2 rounded-xl bg-card py-3 pe-4"
							>
								<div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
									<ArabicText text={branch.lemma} class="text-3xl" />
									{#if branch.pattern}
										<span class="text-sm text-muted-foreground">
											pola <ArabicText text={branch.pattern} class="text-lg" />
										</span>
									{/if}
									{#if branch.verbForm}
										<span class="text-sm text-muted-foreground"
											>bentuk {romanForm(branch.verbForm)}</span
										>
									{/if}
								</div>
								<p class="text-lg font-medium text-pretty">
									{#if branch.glossId}<MixedText text={branch.glossId} />{:else}<span lang="en"
											>{branch.glossEn}</span
										>
										<span class="text-sm font-normal text-muted-foreground"
											>(belum diterjemahkan)</span
										>{/if}
								</p>
								<p class="max-w-[70ch] text-pretty">
									<span class="font-medium">Dari makna inti:</span>
									<MixedText text={branch.link} />
								</p>
								{#if branch.note}
									<p class="max-w-[70ch] text-sm text-pretty text-muted-foreground">
										<MixedText text={branch.note} />
									</p>
								{/if}
								<ul class="flex flex-wrap gap-2 text-sm">
									{#if senseLabel(branch)}
										<li class="rounded-full border px-2.5 py-0.5">
											Asal ke-{(branch.senseIndex ?? 0) + 1}: {senseLabel(branch)}
										</li>
									{/if}
									{#if branch.register}
										<li class="rounded-full border px-2.5 py-0.5">
											{branch.register === 'qurani'
												? 'Dipakai dalam Al-Qur’an'
												: branch.register === 'klasik'
													? 'Arab klasik'
													: 'Arab modern (MSA)'}
										</li>
									{/if}
									{#if branch.kindEvidence}
										<li class="rounded-full border px-2.5 py-0.5">
											Pola ambigu: jenis dipilih berdasarkan sumber
										</li>
									{/if}
									<li class="rounded-full border px-2.5 py-0.5">
										Keyakinan {CONFIDENCE_LABELS[branch.confidence]}
									</li>
								</ul>
								{#if branch.awaitsUstadz}
									<p
										class="max-w-[70ch] rounded-lg bg-accent p-2 text-sm text-pretty text-accent-foreground"
									>
										Kata ini berkaitan dengan istilah keagamaan, misalnya nama Allah, bacaan shalat,
										ibadah, atau keyakinan. Penjelasan keagamaannya menunggu tinjauan ustadz;
										halaman ini hanya menjelaskan bahasanya.
									</p>
								{/if}
								<details>
									<summary
										class="inline-flex min-h-11 cursor-pointer items-center text-sm text-primary"
										>Sumber ({branch.sources.length})</summary
									>
									<ul class="mt-1 space-y-1 text-sm text-muted-foreground">
										{#each branch.sources as source (source.sourceId + source.locator)}
											<li>{sourceLabel(source.sourceId)}, <MixedText text={source.locator} /></li>
										{/each}
										{#if branch.kindEvidence}
											<li>
												Penetapan jenis: {sourceLabel(branch.kindEvidence.sourceId)}, <MixedText
													text={branch.kindEvidence.locator}
												/>
											</li>
										{/if}
									</ul>
								</details>
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</section>
</div>

<style>
	.branch-tree {
		margin-inline-start: 0.5rem;
		border-inline-start: 2px solid var(--border);
		padding-inline-start: 1rem;
	}
	.branch-item {
		position: relative;
		border-inline-start: 4px solid var(--kind-swatch);
		padding-inline-start: 0.75rem;
	}
	/* The branch connector of the tree. */
	.branch-item::before {
		content: '';
		position: absolute;
		inset-inline-start: calc(-1rem - 4px);
		inset-block-start: 1.5rem;
		inline-size: 1rem;
		border-block-start: 2px solid var(--border);
	}
	:global([data-kind-colour='off']) .branch-item {
		border-inline-start-color: var(--border);
	}
</style>
