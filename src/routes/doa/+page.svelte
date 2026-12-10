<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const total = $derived(data.groups.reduce((sum, g) => sum + g.readings.length, 0));
</script>

<PageIntro
	title="Doa harian dan dzikir berdalil"
	section="belajar"
	description="Doa harian, dzikir sesudah shalat, dan dzikir pagi-petang dengan dalil, teks Arab dari sumber, arti, dan rincian kata. Draf yang menunggu tinjauan ustadz."
>
	{#snippet lead()}
		<p>
			{total} bacaan, masing-masing dengan dalilnya. Teks Arab diambil dari sumber dan diperiksa terhadapnya
			saat situs dibangun; arti dan rincian kata ditulis proyek ini.
		</p>
	{/snippet}
</PageIntro>

<p class="mt-5 max-w-[65ch] rounded-lg border bg-accent px-4 py-3 text-sm text-accent-foreground">
	Draf bersumber · menunggu tinjauan ustadz. Tanpa audio. Halaman ini tidak menyebut keutamaan di
	luar apa yang tertulis dalam dalil, dan tidak menyatakan derajat hadits selain yang dicatat
	sumbernya.
</p>

<nav aria-label="Isi halaman doa" class="mt-4 flex flex-wrap gap-x-6">
	{#each data.groups as group (group.id)}
		<a
			href={`#${group.id}`}
			class="inline-flex min-h-11 items-center font-medium text-primary underline">{group.label}</a
		>
	{/each}
	<a
		href={resolve('doa/latihan/')}
		class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Latihan makna kata dzikir</a
	>
	<a href="#sumber" class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Sumber dan catatan</a
	>
</nav>

{#each data.groups as group (group.id)}
	<section id={group.id} class="mt-10 scroll-mt-24 space-y-4" aria-labelledby={`${group.id}-judul`}>
		<h2 id={`${group.id}-judul`} class="text-2xl font-semibold">{group.label}</h2>
		<ul class="space-y-5">
			{#each group.readings as reading (reading.id)}
				<li id={reading.id} class="scroll-mt-24">
					<article
						class="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5"
						aria-labelledby={`${reading.id}-judul`}
					>
						<div>
							<h3 id={`${reading.id}-judul`} class="text-lg font-semibold">{reading.title}</h3>
							<p class="text-sm text-muted-foreground">
								{reading.occasion}{#if reading.alsoIn.length}
									· juga masuk dzikir pagi dan petang{/if}
							</p>
						</div>
						<ArabicText text={reading.arabic} size="block" />
						<p class="text-pretty">{reading.translation}</p>
						{#if reading.note}
							<p class="text-sm text-pretty text-muted-foreground">Catatan: {reading.note}</p>
						{/if}

						<div class="space-y-1">
							<h4 class="text-sm font-semibold">Dalil</h4>
							<ul class="space-y-1 text-sm">
								{#each reading.dalil as d (d.key)}
									<li>
										<a
											href={d.href}
											rel="external"
											class="inline-flex min-h-11 items-center text-primary underline">{d.label}</a
										>
										<span class="text-muted-foreground">
											· {d.role === 'teks'
												? 'sumber teks'
												: 'konteks pembacaan'}{#if d.href.startsWith('https://sunnah.com') && d.role === 'teks'}
												·
												{#if d.gradeKnown}
													derajat menurut sumber: {d.grades
														.map((g) => `${g.name}: ${g.grade}`)
														.join('; ')}
												{:else}
													derajat belum dicatat
												{/if}
											{/if}
										</span>
									</li>
								{/each}
							</ul>
						</div>

						<details class="rounded-lg bg-accent px-3 py-2 text-accent-foreground">
							<summary class="min-h-11 cursor-pointer py-2 font-medium">Rincian kata</summary>
							<ul class="space-y-2 pb-2">
								{#each reading.words as word, i (i)}
									<li class="text-pretty">
										<ArabicText text={word.surface} />
										: {word.gloss}
										{#if word.root}
											· akar <ArabicText text={word.root.split('').join(' ')} />
											{#if word.rootHref}
												· <a href={word.rootHref} class="text-primary underline">keluarga akar</a>
											{:else if word.rootPending}
												· keluarga akar belum tersedia (menunggu DZ-03)
											{/if}
										{/if}
										{#if word.note}<span class="text-sm text-muted-foreground">
												{word.note}</span
											>{/if}
									</li>
								{/each}
							</ul>
						</details>
					</article>
				</li>
			{/each}
		</ul>
	</section>
{/each}

<section id="sumber" class="mt-10 scroll-mt-24 space-y-3" aria-labelledby="sumber-judul">
	<h2 id="sumber-judul" class="text-2xl font-semibold">Sumber dan catatan</h2>
	<ul class="max-w-[65ch] list-disc space-y-2 pl-5 text-pretty">
		<li>
			Teks hadits: matan dari data hadith-api (Unlicense), hanya hadits yang dikutip, dengan tautan
			ke sunnah.com. Derajat ditampilkan hanya bila sumber data mencatatnya.
		</li>
		<li>
			Teks Al-Qur’an: <a href="https://tanzil.net/" rel="external" class="text-primary underline"
				>Tanzil Project (tanzil.net)</a
			>, Uthmani 1.1, lisensi CC BY 3.0, tidak diubah.
			<span class="text-sm text-muted-foreground">{data.tanzilCopyright.join(' · ')}</span>
		</li>
		<li>
			Ḥiṣn al-Muslim hanya dipakai sebagai penunjuk untuk mencari hadits; tidak ada teks, penomoran,
			atau terjemahannya yang disalin.
		</li>
		<li>Arti dan rincian kata ditulis proyek ini dan menunggu tinjauan ustadz.</li>
	</ul>
	<h3 class="text-lg font-semibold">Untuk ustadz</h3>
	<ul class="max-w-[65ch] list-disc space-y-1 pl-5 text-pretty">
		<li>
			Hadits yang sumber datanya tidak mencatat derajat ({data.ungraded.length}):
			{#each data.ungraded as item, i (item.id + item.label)}{i > 0 ? '; ' : ''}{item.title} ({item.label}){/each}.
		</li>
		<li>
			Kata yang akarnya belum punya keluarga akar:
			{#each data.pending as item, i (item.root)}{i > 0 ? '; ' : ''}<ArabicText
					text={item.root.split('').join(' ')}
				/>{/each}.
		</li>
	</ul>
</section>
