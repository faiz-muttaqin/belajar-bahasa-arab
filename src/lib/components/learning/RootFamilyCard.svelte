<script lang="ts">
	import { resolve } from '$app/paths';
	import { rootCards } from '#lib/catalog/root-cards-client.js';
	import type { RootCard } from '#lib/domain/roots/card-data.js';
	import { previewBranches } from '#lib/domain/roots/present.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';
	import RootKindChip from './RootKindChip.svelte';
	import { rootKindPrefs } from './root-kind-prefs.svelte.js';

	/**
	 * Compact “Keluarga kata” section for a word card: the core meaning of the root, up to six
	 * branches with their kind, and a link to the root page. Only for curated roots; for any
	 * other root nothing is rendered. The data is a small static file read when the card is shown,
	 * so the full root data is not part of the page's JavaScript (see root-cards.ts).
	 */
	let {
		root,
		lemma,
		level = 3
	}: {
		/** Root letters, with or without spaces. */
		root?: string;
		/** The word the card belongs to; it is left out of the list. */
		lemma?: string;
		level?: 3 | 4;
	} = $props();

	let family = $state.raw<RootCard | undefined>();
	let branches = $derived(family ? previewBranches(family, lemma) : []);

	$effect(() => {
		const requested = root;
		let current = true;
		family = undefined;
		// A card is an extra: if the file cannot be read, the word card simply has no family section.
		void rootCards
			.cardFor(requested)
			.then((card) => {
				if (current) family = card;
			})
			.catch(() => {});
		return () => {
			current = false;
		};
	});
	const uid = $props.id();
</script>

{#if family}
	<section
		aria-labelledby="{uid}-title"
		class="space-y-3 rounded-xl border bg-card p-4"
		data-root-family-card={family.slug}
		data-kind-colour={rootKindPrefs.noColour ? 'off' : 'on'}
	>
		<svelte:element
			this={`h${level}`}
			id="{uid}-title"
			class="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold"
		>
			Keluarga kata
			<span class="text-sm font-normal text-muted-foreground"
				>akar <ArabicText text={[...family.root].join(' ')} class="text-lg" /></span
			>
		</svelte:element>
		<p class="text-pretty">
			<span class="font-medium">Makna inti:</span>
			<MixedText text={family.short} />
		</p>
		<ul class="space-y-2">
			{#each branches as branch (branch.id)}
				<li class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<ArabicText text={branch.lemma} class="text-xl" />
					<RootKindChip kind={branch.kind} />
					<span class="text-sm text-pretty">
						{#if branch.glossId}<MixedText text={branch.glossId} />{:else}<span lang="en"
								>{branch.glossEn}</span
							>
							<span class="text-muted-foreground">(belum diterjemahkan)</span>{/if}
					</span>
				</li>
			{/each}
		</ul>
		<a
			href={resolve(`akar/${family.slug}/`)}
			class="inline-flex min-h-11 items-center font-medium text-primary underline"
			>Lihat keluarga akar
			<span class="sr-only">&nbsp;<ArabicText text={[...family.root].join(' ')} /></span></a
		>
	</section>
{/if}
