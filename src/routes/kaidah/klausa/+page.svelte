<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import ClauseGloss from '#lib/components/learning/ClauseGloss.svelte';
	import ClauseParagraph from '#lib/components/learning/ClauseParagraph.svelte';
	import FormChangeSteps from '#lib/components/learning/FormChangeSteps.svelte';
	import WordRoleExplorer from '#lib/components/learning/WordRoleExplorer.svelte';
	import { annotationsForClauseRule } from '#lib/content/clause-annotations.js';
	import { changeSequencesForClauseRule } from '#lib/content/clause-change-sequences.js';
	import { exercisesForRule } from '#lib/content/clause-exercises.js';
	import { clauseParagraph } from '#lib/content/clause-paragraphs.js';
	import { clauseRules, type ClauseRule } from '#lib/content/clause-rules.js';
	import { allClauseRules, clauseEdgeRules } from '#lib/content/clause-rules-edge.js';
	import { clauseReferences } from '#lib/content/clause-sources.js';

	const coreCount = clauseRules.length;
	const exerciseCount = (rule: ClauseRule) => 1 + exercisesForRule(rule.id).length;
</script>

{#snippet group(rule: ClauseRule, i: number, edge: boolean)}
	<section id={rule.id} class="scroll-mt-24 space-y-5" aria-labelledby="{rule.id}-title">
		<div class="flex flex-wrap items-center gap-3">
			<span class="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
				{i + 1} · Klausa{edge ? ' · kasus tepi' : ''} · draft
			</span>
			<ArabicText text={rule.arabicTerm} />
		</div>
		<h2 id="{rule.id}-title" class="text-2xl font-semibold">{rule.title}</h2>
		<p class="max-w-3xl">{rule.summary}</p>
		<p class="max-w-3xl text-muted-foreground">{rule.keyRule}</p>

		<div class="grid gap-4 lg:grid-cols-2">
			{#each rule.examples as example (example.id)}
				<ClauseGloss {example} />
			{/each}
		</div>

		<p class="max-w-3xl border-s-4 border-primary ps-4 text-sm">
			<strong>Batas kaidah:</strong>
			{rule.limitation}
		</p>

		<div class="max-w-3xl space-y-2" data-exercises={rule.id}>
			<h3 class="text-base font-semibold">Latihan analisis · {exerciseCount(rule)} soal</h3>
			<details class="rounded-xl border bg-card p-4">
				<summary class="min-h-11 cursor-pointer font-semibold">
					Latihan 1 · {rule.exercise.question}
				</summary>
				<div class="space-y-2 pt-3">
					<p class="font-semibold">{rule.exercise.answer}</p>
					<p class="text-sm text-muted-foreground">{rule.exercise.reason}</p>
				</div>
			</details>
			{#each exercisesForRule(rule.id) as exercise, k (exercise.id)}
				<details class="rounded-xl border bg-card p-4" data-exercise={exercise.id}>
					<summary class="min-h-11 cursor-pointer font-semibold">
						Latihan {k + 2} · {exercise.question}
					</summary>
					<div class="space-y-2 pt-3">
						<p class="font-semibold">{exercise.answer}</p>
						<p class="text-sm text-muted-foreground">{exercise.reason}</p>
					</div>
				</details>
			{/each}
		</div>

		<details class="max-w-3xl">
			<summary class="min-h-11 cursor-pointer py-2 text-sm font-semibold text-primary">
				Sumber kaidah
			</summary>
			<ul class="list-disc space-y-2 ps-5 text-sm">
				{#each rule.sources as source (source.url + '|' + source.name)}
					<li>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external references -->
						<a href={source.url} class="break-words underline">{source.name}</a>
					</li>
				{/each}
			</ul>
		</details>

		<details class="max-w-3xl" data-references={rule.id}>
			<summary class="min-h-11 cursor-pointer py-2 text-sm font-semibold text-primary">
				Rujukan lanjutan: kitab nahwu klasik
			</summary>
			<ul class="list-disc space-y-2 ps-5 text-sm">
				{#each clauseReferences[rule.id] ?? [] as reference (reference.name + '|' + reference.locator)}
					<li>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external references -->
						<a href={reference.url} class="break-words underline">{reference.name}</a>
						<span class="text-muted-foreground"> · {reference.locator}</span>
					</li>
				{/each}
			</ul>
		</details>

		<div class="max-w-3xl">
			<WordRoleExplorer
				sentences={annotationsForClauseRule(rule.id)}
				initialLayer="role"
				heading="Jelajahi peran tiap kata pada contoh {rule.title}"
			/>
		</div>

		{#each changeSequencesForClauseRule(rule.id) as sequence (sequence.id)}
			<div class="max-w-3xl">
				<FormChangeSteps {sequence} />
			</div>
		{/each}
	</section>
{/snippet}

<PageIntro
	title="Kalimat majemuk dan hubungan klausa"
	section="kaidah"
	description="Pelajari 'athaf, isim maushul dan shilah, syarat-jawab, sebab-akibat, kontras, hal, pengecualian, dan tamyiz dengan glos tiap kata, lalu lihat bagaimana klausa membentuk paragraf pendek."
>
	{#snippet lead()}
		<p>
			Satu kalimat dapat mempunyai beberapa bagian. Kenali batas klausa, fungsi penghubung, lalu
			periksa mengapa akhir kata atau fi‘il berubah.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-4xl space-y-4">
	<p class="text-muted-foreground">
		Ini adalah tahap <strong>G-05</strong>. Tiap blok berwarna menandai
		<strong>bagian kalimat</strong>, bukan otomatis i‘rab kata-katanya. Glos Indonesia berada di
		bawah tiap token Arab, sedangkan label kecil menjelaskan perannya. Harakat, i‘rab isim, dan mood
		muḍāri‘ tetap harus dianalisis tersendiri.
	</p>
	<p class="text-sm text-muted-foreground">
		Tanda hubung وَ dan فَ ditulis melekat pada kata berikutnya sesuai ejaan Arab. Contoh dan
		penjelasan merupakan materi proyek yang masih berstatus draft.
	</p>
	<p class="text-sm text-muted-foreground" data-scope-note>
		<strong>Cakupan.</strong> Bagian 1–6 memuat enam kelompok dasar. Setelah itu ada satu
		<a href="#paragraf" class="underline">paragraf pendek</a> yang tumbuh dari dua klausa menjadi empat
		kalimat. Bagian 7–10 memuat kasus tepi: istitsnā’ negatif dan tak lengkap, lākin dan lākinna, tamyīz
		bilangan 3–10, 11–99 dan 100 ke atas, serta tiga jenis ḥāl. Setiap bagian menyebut batasnya sendiri
		dan semua masih draf yang belum ditinjau pengajar.
	</p>
	<nav aria-label="Pilih jenis hubungan klausa" class="flex flex-wrap gap-2">
		{#each clauseRules as rule (rule.id)}
			<a
				href="#{rule.id}"
				class="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
			>
				{rule.title}
			</a>
		{/each}
		<a
			href="#paragraf"
			class="inline-flex min-h-11 items-center rounded-full border border-primary/60 bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
		>
			Dari klausa ke paragraf
		</a>
		{#each clauseEdgeRules as rule (rule.id)}
			<a
				href="#{rule.id}"
				class="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
			>
				{rule.title}
			</a>
		{/each}
	</nav>
</div>

<div id="klausa-inti" class="mt-12 max-w-5xl space-y-16">
	{#each clauseRules as rule, i (rule.id)}
		{@render group(rule, i, false)}
	{/each}
</div>

<section
	id="paragraf"
	class="mt-16 max-w-5xl scroll-mt-24 space-y-5"
	aria-labelledby="paragraf-title"
>
	<div class="flex flex-wrap items-center gap-3">
		<span class="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
			Paragraf · {clauseParagraph.sentences.length} kalimat · draft
		</span>
	</div>
	<h2 id="paragraf-title" class="text-2xl font-semibold">{clauseParagraph.title}</h2>
	<p class="max-w-3xl">{clauseParagraph.intro}</p>
	<ClauseParagraph paragraph={clauseParagraph} />
</section>

<div id="klausa-tepi" class="mt-16 max-w-5xl space-y-16">
	{#each clauseEdgeRules as rule, i (rule.id)}
		{@render group(rule, coreCount + i, true)}
	{/each}
</div>

<aside class="mt-14 max-w-4xl space-y-3 rounded-2xl border bg-card p-5">
	<h2 class="text-lg font-semibold">Kembali ke prasyarat</h2>
	<p class="text-muted-foreground">
		Klausa yang tersambung terdiri dari kalimat dan frasa yang telah dipelajari. G-06 memperkenalkan
		contoh dinamis dan latihan membaca paragraf dengan peta prasyarat. Ada {allClauseRules.length} kelompok
		di halaman ini; contoh dinamis D-05c baru tersedia untuk kelompok 1–3.
	</p>
	<nav
		aria-label="Materi dasar terkait"
		class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"
	>
		<a href={resolve('kaidah/')} class="text-primary underline">Peta kaidah</a>
		<a href={resolve('kaidah/praktik/')} class="text-primary underline">Praktik interaktif</a>
		<a href={resolve('kaidah/kalimat/')} class="text-primary underline">Kalimat lengkap</a>
		<a href={resolve('kaidah/frasa/')} class="text-primary underline">Frasa dan i‘rab</a>
		<a href={resolve('belajar/')} class="text-primary underline">Jalur belajar</a>
	</nav>
</aside>
