<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { isLevelId, levels } from '#lib/content/jenjang.js';
	import { learningSourceKinds } from '#lib/content/learning-sources.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let interactive = $state(false);
	onMount(() => {
		interactive = true;
	});

	const kindOptions = Object.entries(learningSourceKinds);
	const selectClass = 'min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-3';
	const sourcePath = resolve('belajar/sumber/');
	const queryKeys = ['jenis', 'jenjang', 'topik'] as const;
	const visibleUrl = $derived(page.shallow?.url ?? page.url);
	const query = $derived(interactive ? visibleUrl.searchParams : undefined);
	const requestedKind = $derived(query?.get('jenis') ?? '');
	const kind = $derived(kindOptions.find(([id]) => id === requestedKind)?.[0] ?? '');
	const requestedLevel = $derived(query?.get('jenjang') ?? '');
	const level = $derived(
		isLevelId(requestedLevel) || requestedLevel === 'menyimak' ? requestedLevel : ''
	);
	const topic = $derived((query?.get('topik') ?? '').trim().slice(0, 100));
	const terms = $derived(topic ? normalize(topic).split(/\s+/u) : []);
	const results = $derived(
		data.sources.filter((source) => {
			if ((kind && source.kind !== kind) || (level && source.slot !== level)) return false;
			const text = normalize(
				[
					source.title,
					source.publisher,
					source.detail,
					source.description,
					...source.lessons.map((lesson) => lesson.topic)
				].join(' ')
			);
			return terms.every((term) => text.includes(term));
		})
	);

	function normalize(text: string) {
		return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('id');
	}

	function applyFilters(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		const fields = new FormData(event.currentTarget);
		const search = new SvelteURLSearchParams();
		for (const key of queryKeys) {
			const value = String(fields.get(key) ?? '').trim();
			if (value) search.set(key, value);
		}
		const suffix = search.size ? `?${search}` : '';
		if (suffix !== visibleUrl.search || visibleUrl.hash) {
			void goto(resolve(`belajar/sumber/${suffix}`), { shallow: true, state: page.state });
		}
	}
</script>

<div class="mb-5">
	<a
		href={resolve('belajar/')}
		class="inline-flex min-h-11 items-center gap-1 font-medium text-primary hover:underline"
	>
		<ChevronLeft class="size-5" aria-hidden="true" />
		Peta belajar
	</a>
</div>

<PageIntro
	title="Sumber belajar"
	section="belajar"
	description="Cari rujukan buku madrasah, video YouTube, dan mata kuliah Bahasa Arab, lalu buka pelajaran yang berkaitan di peta belajar."
>
	{#snippet lead()}
		<p>Temukan buku madrasah, video, dan panduan kuliah yang berkaitan dengan pelajaran.</p>
	{/snippet}
</PageIntro>

{#if interactive}
	<form class="mt-8 max-w-5xl space-y-4" onsubmit={applyFilters} aria-label="Filter sumber">
		<div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
			<div class="grid min-w-0 gap-1.5">
				<label for="sumber-jenis" class="font-medium">Jenis sumber</label>
				<select id="sumber-jenis" name="jenis" value={kind} class={selectClass}>
					<option value="">Semua jenis</option>
					{#each kindOptions as [id, label] (id)}
						<option value={id}>{label}</option>
					{/each}
				</select>
			</div>
			<div class="grid min-w-0 gap-1.5">
				<label for="sumber-jenjang" class="font-medium">Jenjang</label>
				<select id="sumber-jenjang" name="jenjang" value={level} class={selectClass}>
					<option value="">Semua jenjang</option>
					{#each levels as entry (entry.id)}
						<option value={entry.id}>{entry.id} · {entry.title}</option>
					{/each}
					<option value="menyimak">Menyimak</option>
				</select>
			</div>
			<div class="grid min-w-0 gap-1.5">
				<label for="sumber-topik" class="font-medium">Topik atau judul</label>
				<Input
					id="sumber-topik"
					name="topik"
					type="search"
					value={topic}
					maxlength={100}
					dir="auto"
					class="min-h-11 md:text-base"
				/>
			</div>
		</div>
		<div class="flex flex-wrap items-center gap-3">
			<Button type="submit">Terapkan filter</Button>
			{#if kind || level || topic}
				<Button variant="outline" href={sourcePath}>Hapus filter</Button>
			{/if}
			<p role="status" class="text-base text-muted-foreground">{results.length} sumber</p>
		</div>
	</form>
{/if}

<div class="mt-10 max-w-5xl space-y-10">
	{#if !results.length}
		<p class="rounded-2xl border bg-card p-5">
			Belum ada sumber yang cocok. Ubah topik atau pilih jenjang lain.
		</p>
	{/if}
	{#each kindOptions as [id, label] (id)}
		{@const group = results.filter((source) => source.kind === id)}
		{#if group.length}
			<section aria-labelledby={`jenis-${id}`} class="space-y-4">
				<h2 id={`jenis-${id}`} class="text-2xl font-semibold">{label}</h2>
				<ul class="grid items-start gap-4 md:grid-cols-2">
					{#each group as source (source.id)}
						<li
							id={`sumber-${source.id}`}
							class="min-w-0 scroll-mt-24 space-y-3 rounded-2xl border bg-card p-5"
						>
							<div class="space-y-1">
								<p class="text-base font-medium text-primary">
									{source.slot === 'menyimak' ? 'Menyimak' : `Jenjang ${source.slot}`}
								</p>
								<h3 class="text-xl font-semibold"><MixedText text={source.title} /></h3>
								<p class="text-base text-muted-foreground"><MixedText text={source.publisher} /></p>
							</div>
							<p class="text-base"><MixedText text={source.detail} /></p>
							<p class="text-pretty"><MixedText text={source.description} /></p>
							{#if source.caveat}
								<p class="text-base text-muted-foreground"><MixedText text={source.caveat} /></p>
							{/if}
							<p class="text-base text-muted-foreground">
								{source.kind === 'youtube' ? 'Judul atau deskripsi diperiksa' : 'Dokumen diperiksa'}
								{source.checkedOn}.
							</p>
							<div class="flex flex-wrap gap-x-4">
								<!-- eslint-disable svelte/no-navigation-without-resolve -- external reference URLs -->
								<a
									href={source.url}
									class="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
									>{source.kind === 'youtube' ? 'Buka playlist' : 'Buka sumber'}</a
								>
								{#if source.episodeUrl}
									<a
										href={source.episodeUrl}
										class="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
										>Buka episode angka</a
									>
								{/if}
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							</div>
							{#if source.lessons.length}
								<div class="space-y-1 border-t pt-3">
									<p class="font-semibold">Pelajaran terkait</p>
									<ul class="space-y-2">
										{#each source.lessons as lesson (lesson.slug)}
											<li>
												<p class="text-base text-muted-foreground">
													Usulan padanan · {lesson.topic}
												</p>
												<a
													href={resolve(`belajar/${lesson.slug}/`)}
													class="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
													><MixedText text={lesson.title} /></a
												>
											</li>
										{/each}
									</ul>
								</div>
							{:else}
								<p class="text-base text-muted-foreground">
									Pendamping jenjang. Padanan pelajaran sedang dilengkapi.
								</p>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	{/each}
</div>
