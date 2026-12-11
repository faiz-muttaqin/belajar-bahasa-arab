<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';

	let { data }: PageProps = $props();
</script>

<PageIntro
	title="Peta i‘rab"
	section="kaidah"
	description="Rujukan ringkas: yang marfū‘, manṣūb, majrūr dan tābi‘, dengan tautan ke kaidah yang sudah ada di situs ini."
>
	{#snippet lead()}
		<p>
			Peta ini mengikuti daftar Al-Ājurrūmiyyah dan hanya menaut ke kaidah yang sudah ada. Butir
			yang belum punya kaidah ditandai terus terang, bukan diisi dengan penjelasan baru.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-4xl space-y-10" id="peta-irab">
	<p class="text-base text-muted-foreground" data-irab-map-note>
		Draf dan belum ditinjau ustadz. Contoh kalimat ditulis untuk situs ini; Al-Ājurrūmiyyah (<a
			href="https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A7%D9%84%D9%86%D8%AD%D9%88"
			class="underline">Wikisource Arab</a
		>) dikutip hanya untuk daftar dan istilahnya. Latihan memakai peta ini ada di
		<a href={resolve('belajar/')} class="underline">peta belajar, Tahap 9</a>.
	</p>
	<nav aria-label="Kelompok peta i‘rab" class="flex flex-wrap gap-2">
		{#each data.groups as group (group.id)}
			<a
				href="#{group.id}"
				class="inline-flex min-h-11 items-center rounded-md border px-3 py-2 text-base hover:bg-muted"
				><MixedText text={group.title} /></a
			>
		{/each}
	</nav>

	{#each data.groups as group (group.id)}
		<section id={group.id} class="scroll-mt-24 space-y-4" aria-labelledby="{group.id}-title">
			<h2 id="{group.id}-title" class="text-2xl font-semibold">
				<MixedText text={group.title} />
			</h2>
			<ArabicText text={group.term} size="block" />
			<p class="max-w-[68ch] text-muted-foreground"><MixedText text={group.summary} /></p>
			<ul class="space-y-4">
				{#each group.items as item (item.id)}
					<li class="space-y-2 rounded-lg border p-4" data-irab-item={item.id}>
						<h3 class="font-semibold"><MixedText text={item.name} /></h3>
						<p class="text-base text-muted-foreground">
							Tanda: <MixedText text={item.sign} />
						</p>
						{#if item.example}
							<figure class="space-y-1" data-irab-example>
								<ArabicText text={item.example.sentence} size="block" />
								<figcaption class="text-base text-muted-foreground">
									{item.example.translation} Kata: <ArabicText text={item.example.word} />
								</figcaption>
							</figure>
						{/if}
						{#if item.links.length}
							<ul class="flex flex-wrap gap-2" aria-label="Kaidah terkait">
								{#each item.links as link (link.id)}
									<li>
										<a
											href={resolve(`${link.page}#${link.anchor}`)}
											class="inline-flex min-h-11 items-center text-primary underline"
											data-irab-kaidah={link.id}><MixedText text={link.title} /></a
										>
									</li>
								{/each}
							</ul>
						{:else}
							<p class="text-base" data-irab-gap>
								<strong>Belum ada kaidah di situs ini.</strong>
								{#if item.note}<MixedText text={item.note} />{/if}
							</p>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
