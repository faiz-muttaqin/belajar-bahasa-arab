<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		formalLemmaUrl,
		READING_KIND_LABELS,
		READING_LEVEL_LABELS,
		type FormalReading,
		type GlossLink
	} from '#lib/content/formal-readings.js';
	import { formalLemmas } from '#lib/content/formal-readings.js';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';

	/**
	 * One OER-03 reading, fully static: the text first, then the translation, glosses, questions
	 * and i‘rāb notes behind native <details> so that nothing needs JavaScript.
	 */
	let { reading }: { reading: FormalReading } = $props();

	const CHOICE_LABELS = ['A', 'B', 'C'] as const;
	const SKILL_LABELS = {
		gagasan: 'Gagasan pokok',
		rincian: 'Rincian',
		'batas-teks': 'Batas teks',
		istilah: 'Istilah',
		bentuk: 'Bentuk kata'
	} as const;

	const internalHref = (link: GlossLink): string | null => {
		if (link.kind === 'kosakata') return `${resolve('kosakata/')}#kata-${link.id}`;
		if (link.kind === 'akar') return resolve(`akar/${link.slug}/`);
		return null;
	};
	const linkLabel = (link: GlossLink) =>
		link.kind === 'kosakata'
			? 'Kosakata MSA'
			: link.kind === 'akar'
				? 'Keluarga akar'
				: 'Entri kamus';
</script>

{#snippet externalLink(href: string, label: string)}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- external bibliographic source -->
	<a {href} class="text-primary underline underline-offset-4">{label}</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{/snippet}

<section
	id={reading.id}
	class="scroll-mt-24 space-y-5 rounded-xl border bg-card p-4 sm:p-6"
	aria-labelledby="{reading.id}-judul"
>
	<header class="space-y-2">
		<p class="text-sm text-muted-foreground">
			{READING_KIND_LABELS[reading.kind]} · {READING_LEVEL_LABELS[reading.level]} · Draf
		</p>
		<h2 id="{reading.id}-judul" class="text-2xl font-semibold">{reading.title}</h2>
		<p class="max-w-[66ch] text-muted-foreground">Tujuan: {reading.aim}</p>
	</header>

	<div class="space-y-3 rounded-lg bg-muted/40 p-4">
		<p lang="ar" dir="rtl" class="arabic-block font-bold" data-reading-title>{reading.titleAr}</p>
		<ol class="space-y-2">
			{#each reading.lines as line, index (index)}
				<li id="{reading.id}-baris-{index + 1}" class="min-w-0">
					<ArabicText text={line.arabic} size="block" />
				</li>
			{/each}
		</ol>
	</div>

	<details class="rounded-xl border p-3">
		<summary class="min-h-11 cursor-pointer py-2 font-medium">Terjemahan Indonesia</summary>
		<ol class="mt-2 list-decimal space-y-2 ps-5">
			{#each reading.lines as line, index (index)}
				<li>{line.translation}</li>
			{/each}
		</ol>
		<p class="mt-3 text-sm text-muted-foreground">
			Terjemahan disusun untuk proyek ini dan menjaga susunan kalimat Arab; rumus tetap
			diterjemahkan sebagai satu kesatuan.
		</p>
	</details>

	<details class="rounded-xl border p-3">
		<summary class="min-h-11 cursor-pointer py-2 font-medium"
			>Kata kunci ({reading.glosses.length})</summary
		>
		<ul class="mt-2 grid gap-3 sm:grid-cols-2">
			{#each reading.glosses as gloss (gloss.form)}
				{@const href = internalHref(gloss.link)}
				<li class="min-w-0 space-y-1 rounded-lg border p-3">
					<p class="flex flex-wrap items-baseline gap-x-3">
						<ArabicText text={gloss.form} class="font-semibold" />
						<span>{gloss.meaning}</span>
					</p>
					<p class="text-sm text-muted-foreground">
						Lema <ArabicText text={gloss.lemma} />
					</p>
					{#if gloss.note}
						<p class="text-sm"><MixedText text={gloss.note} /></p>
					{/if}
					<p class="text-sm">
						{#if href}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href already built with resolve() -->
							<a {href} class="text-primary underline underline-offset-4">{linkLabel(gloss.link)}</a
							>
						{:else if gloss.link.kind === 'lemma'}
							{@render externalLink(
								formalLemmaUrl(formalLemmas[gloss.link.id]!.page),
								`${linkLabel(gloss.link)} (Wiktionary)`
							)}
						{/if}
					</p>
				</li>
			{/each}
		</ul>
	</details>

	<div class="space-y-3">
		<h3 class="text-xl font-semibold">Soal pemahaman</h3>
		<ol class="space-y-4">
			{#each reading.questions as question, qIndex (question.id)}
				<li id="{reading.id}-{question.id}" class="min-w-0 space-y-2 rounded-lg border p-4">
					<p class="text-sm text-muted-foreground">
						Soal {qIndex + 1} · {SKILL_LABELS[question.skill]}
					</p>
					<p class="font-medium"><MixedText text={question.prompt} /></p>
					<ul class="space-y-1">
						{#each question.choices as choice, cIndex (cIndex)}
							<li class="flex gap-2">
								<span class="font-semibold">{CHOICE_LABELS[cIndex]}.</span>
								<span><MixedText text={choice} /></span>
							</li>
						{/each}
					</ul>
					<details class="border-t pt-2">
						<summary class="min-h-11 cursor-pointer py-2 font-medium text-primary"
							>Lihat jawaban dan alasan</summary
						>
						<p class="mt-2">
							<strong>Jawaban: {CHOICE_LABELS[question.correct]}.</strong>
							<MixedText text={question.reason} />
						</p>
					</details>
				</li>
			{/each}
		</ol>
	</div>

	<details class="rounded-xl border p-3">
		<summary class="min-h-11 cursor-pointer py-2 font-medium"
			>Catatan i‘rāb ({reading.irab.length})</summary
		>
		<ol class="mt-2 space-y-4">
			{#each reading.irab as note (note.id)}
				<li id="{reading.id}-irab-{note.id}" class="min-w-0 space-y-2 rounded-lg border p-3">
					<p class="text-sm text-muted-foreground">Baris {note.lineIndex + 1}</p>
					<ArabicText text={note.phrase} size="block" />
					<p class="max-w-[66ch]"><MixedText text={note.note} /></p>
					{#if note.caveat}
						<p class="max-w-[66ch] text-sm text-muted-foreground">
							<strong>Batas:</strong>
							<MixedText text={note.caveat} />
						</p>
					{/if}
					<ul class="list-disc space-y-1 ps-5 text-sm">
						{#each note.sources as source (source.locator)}
							<li>
								{@render externalLink(source.url, source.label)}
								<span class="text-muted-foreground"> · <MixedText text={source.locator} /></span>
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
		<p class="mt-3 text-sm text-muted-foreground">
			Catatan ini ditulis tangan dan diperiksa ke bab sumber yang disebut; analisis bukan hasil
			penganalisis otomatis.
		</p>
	</details>

	<aside class="space-y-1 border-t pt-3">
		<h3 class="text-lg font-semibold">Titik kritis</h3>
		<p class="max-w-[66ch] text-muted-foreground"><MixedText text={reading.criticalNote} /></p>
	</aside>
</section>
