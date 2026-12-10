<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const total = $derived(data.groups.reduce((sum, g) => sum + g.readings.length, 0));
	const link = 'inline-flex min-h-11 items-center text-primary underline';
</script>

<PageIntro
	title="Doa harian dan dzikir berdalil"
	section="belajar"
	description="Doa harian, dzikir sesudah shalat, dan dzikir pagi-petang dengan dalil, teks Arab dari sumber, arti, dan rincian kata. Draf yang menunggu tinjauan ustadz."
>
	{#snippet lead()}
		<p>
			{total} bacaan, masing-masing dengan dalilnya. Teks Arab hadits diambil dari sumber dan diperiksa
			terhadapnya saat situs dibangun; arti dan rincian kata ditulis proyek ini. Teks surah dan terjemahan
			ayat tidak ditampilkan; lafaz ayat yang dikutip dalam hadits tampil sebagai bagian hadits.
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
		<a href={`#${group.id}`} class={`${link} font-medium`}>{group.label}</a>
	{/each}
	<a href={resolve('doa/latihan/')} class={`${link} font-medium`}>Latihan makna kata dzikir</a>
	<a href="#sumber" class={`${link} font-medium`}>Sumber dan catatan</a>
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
							<h3 id={`${reading.id}-judul`} class="text-lg font-semibold">
								<MixedText text={reading.title} />
							</h3>
							<p class="text-sm text-muted-foreground">
								<MixedText text={reading.occasion} />{#if reading.alsoIn.length}
									· juga masuk dzikir pagi dan petang{/if}
							</p>
							<p class="mt-1 text-xs font-medium text-muted-foreground">
								Draf · menunggu tinjauan ustadz
							</p>
						</div>

						{#if reading.display === 'rujukan'}
							<p class="rounded-lg bg-accent px-3 py-2 text-sm text-pretty text-accent-foreground">
								Teks surah tidak ditampilkan di sini (ADR-004 D-3, menunggu soal tashih). Baca dari
								mushaf resmi lewat tautan dalil di bawah.
							</p>
						{:else}
							{#if reading.arabic}<ArabicText text={reading.arabic} size="block" />{/if}
							{#if reading.translation}
								<p class="text-pretty"><MixedText text={reading.translation} /></p>
							{:else}
								<p class="text-sm text-pretty text-muted-foreground">
									Terjemahan ayat belum ditampilkan (ADR-004 D-3). Yang ada di bawah hanya glos kata
									tulisan proyek, bukan terjemahan Al-Qur’an.
								</p>
							{/if}
						{/if}
						{#if reading.note}
							<p class="text-sm text-pretty text-muted-foreground">
								Catatan: <MixedText text={reading.note} />
							</p>
						{/if}

						<div class="space-y-1">
							<h4 class="text-sm font-semibold">Dalil</h4>
							<ul class="space-y-1 text-sm">
								{#each reading.dalil as d (d.key)}
									<li>
										<a href={d.href} rel="external" class={link}>{d.label}</a>
										<span class="text-muted-foreground">
											{#if d.kind === 'quran'}
												· {d.role === 'rujukan'
													? 'rujukan surah (mushaf Kemenag), teks tidak disalin'
													: 'kutipan ayat dalam hadits di atas'}
											{:else}
												· {d.role === 'teks' ? 'sumber teks' : 'konteks pembacaan'} ·
												{#if d.gradeKnown}
													penilaian dalam data sumber, apa adanya: {d.grades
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

						{#if reading.words.length}
							<details
								class="rounded-lg bg-accent px-3 py-2 text-accent-foreground"
								open={!reading.translation}
							>
								<summary class="min-h-11 cursor-pointer py-2 font-medium"
									>Rincian kata (tulisan proyek)</summary
								>
								<ul class="space-y-2 pb-2">
									{#each reading.words as word, i (i)}
										<li class="text-pretty">
											<ArabicText text={word.surface} />
											: <MixedText text={word.gloss} />
											{#if word.root}
												· akar <ArabicText text={word.root.split('').join(' ')} />
												{#if word.rootHref}
													· <a href={word.rootHref} class="text-primary underline">keluarga akar</a>
												{:else if word.rootPending}
													· keluarga akar belum tersedia (menunggu DZ-03)
												{/if}
											{/if}
											{#if word.note}<span class="text-sm text-muted-foreground">
													<MixedText text={word.note} /></span
												>{/if}
										</li>
									{/each}
								</ul>
							</details>
						{/if}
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
			Teks hadits: matan dari data hadith-api (Unlicense), hanya hadits yang dikutip, kata utuh dan
			sama persis dengan sumber, dengan tautan ke sunnah.com. Derajat ditampilkan hanya bila sumber
			data mencatatnya, apa adanya.
		</li>
		<li>
			Al-Qur’an: teks dan terjemahan surah tidak ditampilkan karena soal tashih belum terjawab
			(ADR-004 D-3). Surah hanya ditautkan ke
			<a href="https://quran.kemenag.go.id/" rel="external" class="text-primary underline"
				>mushaf Kemenag</a
			>. Kutipan ayat di dalam hadits tidak diberi terjemahan proyek; menunggu terjemahan QuranEnc
			<code>indonesian_affairs</code>.
		</li>
		<li>
			Ḥiṣn al-Muslim hanya dipakai sebagai penunjuk untuk mencari hadits; tidak ada teks, penomoran,
			atau terjemahannya yang disalin.
		</li>
		<li>Arti, rincian kata, dan catatan ditulis proyek ini dan menunggu tinjauan ustadz.</li>
	</ul>
	<h3 class="text-lg font-semibold">Untuk ustadz</h3>
	<ul class="max-w-[65ch] list-disc space-y-1 pl-5 text-pretty">
		<li>
			Hadits yang sumber datanya tidak mencatat derajat ({data.ungraded.length}):
			{#each data.ungraded as item, i (item.id + item.label)}{i > 0 ? '; ' : ''}{item.title} ({item.label}){/each}.
		</li>
		{#each data.ustadzPoints as item (item.id)}
			<li>
				<MixedText text={item.title} />: <MixedText text={item.point} />
				{#each item.refs as ref (ref.href)}
					<a href={ref.href} rel="external" class="text-primary underline">{ref.label}</a>
					<span class="text-muted-foreground">
						({ref.grades.length
							? ref.grades.map((g) => `${g.name}: ${g.grade}`).join('; ')
							: 'derajat belum dicatat'})
					</span>
				{/each}
			</li>
		{/each}
		<li>
			Kata yang akarnya belum punya keluarga akar:
			{#each data.pending as item, i (item.root)}{i > 0 ? '; ' : ''}<ArabicText
					text={item.root.split('').join(' ')}
				/>{/each}.
		</li>
	</ul>
</section>
