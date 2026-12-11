<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import JenjangBadge from '#lib/components/learning/JenjangBadge.svelte';
	import JenjangKaidahList from '#lib/components/learning/JenjangKaidahList.svelte';
	import GrammarExample from '#lib/components/learning/GrammarExample.svelte';
	import InlineGrammarGlossary from '#lib/components/learning/InlineGrammarGlossary.svelte';
	import FormChangeSteps from '#lib/components/learning/FormChangeSteps.svelte';
	import WordRoleExplorer from '#lib/components/learning/WordRoleExplorer.svelte';
	import {
		annotationsForGrammarRule,
		type AnnotatedGrammarRuleId
	} from '#lib/content/grammar-annotations.js';
	import { changeSequencesForGrammarRule } from '#lib/content/change-sequences.js';
	import { grammarRules } from '#lib/content/grammar-rules.js';
	import { kaidahLevels } from '#lib/content/jenjang-map.js';
	import type { LevelId } from '#lib/content/jenjang.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageIntro
	title="Kaidah nahwu dan sharaf"
	section="kaidah"
	description="Pelajari kaidah susunan frasa dan kalimat Arab dengan penanda fungsi kata, glos Indonesia tepat di bawah teks Arab, dan latihan singkat."
>
	{#snippet lead()}
		<p>
			Mulai dari kata, lihat bagaimana susunannya mengubah makna. Setiap warna juga punya label
			fungsi kata.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-4xl space-y-3">
	<div class="text-muted-foreground">
		<InlineGrammarGlossary
			text={[
				'Peta ini menghubungkan ',
				{ term: 'nahwu' },
				' (fungsi kata dalam susunan) dengan ',
				{ term: 'sharaf' },
				' (perubahan bentuk kata). Contoh berstatus draf. Sumber kaidah tersedia di setiap topik.'
			]}
		/>
	</div>
	<nav aria-label="Pilih kaidah" class="flex flex-wrap gap-2">
		{#each grammarRules as rule (rule.id)}
			<a
				href="#{rule.id}"
				class="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
			>
				{rule.title}
			</a>
		{/each}
	</nav>
</div>

<nav
	aria-label="Tahapan kaidah lanjutan"
	class="mt-8 grid max-w-5xl grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-3"
>
	<a
		href={resolve('kaidah/sharaf/')}
		aria-label="Pelajari perubahan kata (sharaf)"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-02 · Bentuk kata</span>
		<strong class="group-hover:text-primary">Pelajari perubahan kata (sharaf)</strong>
		<span class="text-sm text-muted-foreground">Akar, wazan, istilahi, dan lughawi.</span>
	</a>
	<a
		href={resolve('kaidah/frasa/')}
		aria-label="Pelajari frasa dan i‘rab"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-03 · Frasa</span>
		<strong class="group-hover:text-primary">Pelajari frasa dan i‘rab</strong>
		<span class="text-sm text-muted-foreground">Sifat, idafah, dan perubahan tanda akhir.</span>
	</a>
	<a
		href={resolve('kaidah/kalimat/')}
		aria-label="Pelajari susunan kalimat lengkap"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-04 · Kalimat</span>
		<strong class="group-hover:text-primary">Pelajari susunan kalimat lengkap</strong>
		<span class="text-sm text-muted-foreground">Nominal, verbal, pasif, negasi, dan nawāsikh.</span>
	</a>
	<a
		href={resolve('kaidah/klausa/')}
		aria-label="Pelajari hubungan klausa"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-05 · Klausa</span>
		<strong class="group-hover:text-primary">Pelajari hubungan klausa</strong>
		<span class="text-sm text-muted-foreground"
			>Kata hubung, ṣilah, syarat, sebab, dan kontras.</span
		>
	</a>
	<a
		href={resolve('kaidah/masdar/')}
		aria-label="Pelajari maṣdar dan nama kegiatan"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-02 · OER-02 · sharaf</span>
		<strong class="group-hover:text-primary">Maṣdar untuk memahami dokumen</strong>
		<span class="text-sm text-muted-foreground">13 pasangan fi‘il dan maṣdar, 52 bacaan draf.</span>
	</a>
	<a
		href={resolve('kaidah/nisbah/')}
		aria-label="Baca istilah formal dengan sifat nisbah"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">Materi bersumber · MSA</span>
		<strong class="group-hover:text-primary">Nisbah dan istilah formal</strong>
		<span class="text-sm text-muted-foreground"
			>Resmi, digital, medis; 20 contoh dan pembahasan.</span
		>
	</a>
	<a
		href={resolve('kaidah/praktik/')}
		aria-label="Praktik interaktif dan contoh dinamis"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-06 · Praktik</span>
		<strong class="group-hover:text-primary">Praktik interaktif dan contoh dinamis</strong>
		<span class="text-sm text-muted-foreground"
			>Peta prasyarat, modal pengganti kata, dan paragraf.</span
		>
	</a>
	<a
		href={resolve('kaidah/daftar/')}
		aria-label="Daftar kaidah dan mode hafalan"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-06 · Hafalan</span>
		<strong class="group-hover:text-primary">Daftar kaidah dan hafalan</strong>
		<span class="text-sm text-muted-foreground"
			>Semua kaidah, materi terkait, dan latihan mengingat.</span
		>
	</a>
	<a
		href={resolve('kaidah/komposisi/')}
		aria-label="Latihan menyusun frasa sampai paragraf"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">G-06 · Menyusun</span>
		<strong class="group-hover:text-primary">Latihan menyusun</strong>
		<span class="text-sm text-muted-foreground">Frasa, kalimat, klausa, lalu paragraf pendek.</span>
	</a>
	<a
		href={resolve('kaidah/peta-irab/')}
		aria-label="Peta i‘rab: marfū‘āt, manṣūbāt, majrūrāt dan tawābi‘"
		class="group flex min-h-32 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
	>
		<span class="text-xs font-semibold text-muted-foreground">Rujukan · I‘rab</span>
		<strong class="group-hover:text-primary">Peta i‘rab</strong>
		<span class="text-sm text-muted-foreground"
			>Yang marfū‘, manṣūb, majrūr dan tābi‘, dengan tautan ke kaidahnya.</span
		>
	</a>
</nav>

<JenjangKaidahList groups={data.kaidahLevels} />

<div class="mt-12 max-w-5xl space-y-16">
	{#each grammarRules as rule, i (rule.id)}
		<section id={rule.id} class="scroll-mt-24 space-y-5" aria-labelledby="{rule.id}-title">
			<div class="flex flex-wrap items-center gap-3">
				<span class="rounded-full border bg-secondary px-3 py-1 text-xs font-semibold">
					{i + 1} · {rule.kind === 'frasa' ? 'Frasa' : 'Kalimat lengkap'}
				</span>
				<ArabicText text={rule.arabicTerm} />
				<JenjangBadge level={kaidahLevels['g01.' + rule.id] as LevelId} />
			</div>
			<h2 id="{rule.id}-title" class="text-2xl font-semibold">{rule.title}</h2>
			<p class="max-w-3xl">{rule.summary}</p>
			<p class="max-w-3xl text-muted-foreground">{rule.keyRule}</p>

			<div class="grid gap-4 lg:grid-cols-2">
				{#each rule.examples as example (example.id)}
					<GrammarExample {example} />
				{/each}
			</div>

			<p class="max-w-3xl border-s-4 border-primary ps-4 text-sm">{rule.contrast}</p>

			<details class="max-w-3xl rounded-xl border p-4">
				<summary class="min-h-11 cursor-pointer font-semibold">
					Latihan · {rule.exercise.question}
				</summary>
				<div class="space-y-2 pt-3">
					<p class="font-semibold">{rule.exercise.answer}</p>
					<p class="text-sm text-muted-foreground">{rule.exercise.reason}</p>
				</div>
			</details>

			<details class="max-w-3xl">
				<summary class="min-h-11 cursor-pointer py-2 text-sm font-semibold text-primary">
					Sumber kaidah
				</summary>
				<ul class="list-disc space-y-2 ps-5 text-sm">
					{#each rule.sources as source (source.url)}
						<li>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external bibliographic links -->
							<a href={source.url} class="break-words underline">{source.name}</a>
						</li>
					{/each}
				</ul>
			</details>

			<div class="max-w-3xl">
				<WordRoleExplorer
					sentences={annotationsForGrammarRule(rule.id as AnnotatedGrammarRuleId)}
					initialLayer="role"
					heading="Jelajahi peran tiap kata pada contoh {rule.title}"
				/>
			</div>

			{#each changeSequencesForGrammarRule(rule.id) as sequence (sequence.id)}
				<div class="max-w-3xl">
					<FormChangeSteps {sequence} />
				</div>
			{/each}
		</section>
	{/each}
</div>

<aside class="mt-16 max-w-3xl space-y-3 rounded-2xl border bg-card p-5">
	<h2 class="text-xl font-semibold">Lanjutkan ke materi terkait</h2>
	<p class="text-muted-foreground">
		Lihat bentuk kata dari tabel tashrif, cocokkan dengan kamus, lalu terapkan dalam pelajaran
		membaca yang sudah tersedia.
	</p>
	<nav aria-label="Materi terkait" class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
		<a href={resolve('rujukan/fiil/')} class="text-primary underline">Tabel tashrif</a>
		<a href={resolve('rujukan/isim/')} class="text-primary underline">Pola isim</a>
		<a href={resolve('kosakata/')} class="text-primary underline">Kosakata</a>
		<a href={resolve('belajar/')} class="text-primary underline">Jalur belajar</a>
	</nav>
</aside>
