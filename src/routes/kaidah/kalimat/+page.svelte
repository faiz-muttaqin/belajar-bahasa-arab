<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import FormChangeSteps from '#lib/components/learning/FormChangeSteps.svelte';
	import SentenceDissection from '#lib/components/learning/SentenceDissection.svelte';
	import SentenceGloss from '#lib/components/learning/SentenceGloss.svelte';
	import WordRoleExplorer from '#lib/components/learning/WordRoleExplorer.svelte';
	import { changeSequencesForSentenceRule } from '#lib/content/change-sequences.js';
	import { annotationsForSentenceRule } from '#lib/content/grammar-annotations.js';
	import { dissectionsForSentenceRule } from '#lib/content/sentence-dissection.js';
	import {
		allSentenceRules as sentenceRules,
		sentenceExtraRules
	} from '#lib/content/sentence-rules-extended.js';
	import { sentenceKb05bRules } from '#lib/content/sentence-rules-kb05b.js';
	import { sentenceMoodRules } from '#lib/content/sentence-rules-mood.js';
	import { sentenceRules as firstRules } from '#lib/content/sentence-rules.js';

	/** The first G-04 release (basic) and the later groups; section numbers come from the data. */
	const basicCount = firstRules.length;
	const numberOf = (id: string) => sentenceRules.findIndex((rule) => rule.id === id) + 1;
	const rangeOf = (list: readonly { id: string }[]) =>
		`${numberOf(list[0]!.id)}–${numberOf(list[list.length - 1]!.id)}`;
	const firstRange = rangeOf(firstRules);
	const extraRange = rangeOf(sentenceExtraRules);
	const moodRange = rangeOf(sentenceMoodRules);
	const kbRange = rangeOf(sentenceKb05bRules);
	const scopeText = `Bagian ${firstRange} memperkenalkan kalimat nominal, verbal, pasif, negasi, kāna dan inna, serta هَلْ. Bagian ${extraRange} menambahkan saudara kāna dan inna, negasi nominal (لَيْسَ، مَا), لَا li-l-jins dan لَا larangan, hamzah dan kata tanya berupa isim, bentuk khabar, fi‘il berobjek dua, serta kesesuaian fi‘il dengan pelaku jamak. Bagian ${moodRange} menambahkan fi‘il amr, muḍāri‘ manṣūb setelah أَنْ dan lām kay, muḍāri‘ majzūm setelah لَمْ, muḍāri‘ manṣūb setelah لَنْ, al-af‘āl al-khamsah, serta maṣdar ṣarīḥ dan maṣdar mu’awwal. Bagian ${kbRange} menambahkan seruan dengan يَا (munādā), ungkapan takjub (مَا أَفْعَلَ dan أَفْعِلْ بِ), dan isim tafḍīl (أَفْعَلُ مِنْ, الْأَكْبَرُ dan الْكُبْرَى, serta iḍāfah). Setiap bagian menyebut batasnya sendiri. Penjelajah peran kata, urutan perubahan dan latihan ketuk-kata tersedia setelah JavaScript dimuat (belum untuk bagian ${kbRange}); contoh, penjelasan dan jawaban latihan tetap terbaca tanpa JavaScript. Semua masih draf dan belum ditinjau pengajar.`;
</script>

<PageIntro
	title="Susunan kalimat bahasa Arab"
	section="kaidah"
	description="Bangun kalimat Arab utuh: mubtada-khabar, fi'il-fa'il-maf'ul bih, aktif-pasif, negasi, kana dan inna beserta saudaranya, la nafiyah li-l-jins dan la nahiyah, kata tanya, khabar jumlah, dua objek, kesesuaian fi'il, perintah, muḍāri' manṣūb dan majzūm, af'al khamsah, maṣdar sarih, seruan dengan ya, ta'ajjub dan isim tafdil."
>
	{#snippet lead()}
		<p>
			Mulai dari siapa/apa yang dibicarakan, siapa bertindak, dan apa yang dikenai tindakan.
			Terjemahan Indonesia berada tepat di bawah tiap kata Arab.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-4xl space-y-4">
	<p class="text-muted-foreground">
		Ini adalah tahap <strong>G-04</strong>. Warna menunjukkan
		<strong>fungsi kata dalam kalimat</strong>, sedangkan label kecil membedakan
		<strong>kasus isim</strong>
		dan
		<strong>mood fi‘il muḍāri‘</strong>. Kata kerja lampau bukan isim yang dapat langsung diberi
		label rafa‘/naṣb/jarr.
	</p>
	<p class="text-sm text-muted-foreground">
		Contoh dan terjemahan ditulis untuk situs ini, berstatus draft dan disertai sumber kaidah.
		Kalimat Arab dibaca dari kanan ke kiri; urutan glos mengikuti kata masing-masing.
	</p>
	<p class="text-sm text-muted-foreground" data-scope-note>
		<strong>Cakupan.</strong>
		<MixedText text={scopeText} />
	</p>
	<nav aria-label="Pilih kaidah kalimat" class="flex flex-wrap gap-2">
		{#each sentenceRules as rule (rule.id)}
			<a
				href="#{rule.id}"
				class="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
			>
				<MixedText text={rule.title} />
			</a>
		{/each}
	</nav>
</div>

<div class="mt-12 max-w-5xl space-y-16">
	{#each sentenceRules as rule, i (rule.id)}
		<section id={rule.id} class="scroll-mt-24 space-y-5" aria-labelledby="{rule.id}-title">
			<div class="flex flex-wrap items-center gap-3">
				<span class="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
					{i + 1} · Kalimat · {i < basicCount ? 'dasar' : 'lanjutan'} · draft
				</span>
				<ArabicText text={rule.arabicTerm} />
			</div>
			<h2 id="{rule.id}-title" class="text-2xl font-semibold"><MixedText text={rule.title} /></h2>
			<p class="max-w-3xl"><MixedText text={rule.summary} /></p>
			<p class="max-w-3xl text-muted-foreground"><MixedText text={rule.keyRule} /></p>

			<div class="grid gap-4 lg:grid-cols-2">
				{#each rule.examples as example (example.id)}
					<SentenceGloss {example} />
				{/each}
			</div>

			<p class="max-w-3xl border-s-4 border-primary ps-4 text-sm">
				<strong>Batas kaidah:</strong>
				<MixedText text={rule.limitation} />
			</p>

			<details class="max-w-3xl rounded-xl border bg-card p-4">
				<summary class="min-h-11 cursor-pointer font-semibold">
					Latihan · <MixedText text={rule.exercise.question} />
				</summary>
				<div class="space-y-2 pt-3">
					<p class="font-semibold"><MixedText text={rule.exercise.answer} /></p>
					<p class="text-sm text-muted-foreground"><MixedText text={rule.exercise.reason} /></p>
				</div>
			</details>

			<details class="max-w-3xl">
				<summary class="min-h-11 cursor-pointer py-2 text-sm font-semibold text-primary">
					Sumber kaidah
				</summary>
				<ul class="list-disc space-y-2 ps-5 text-sm">
					{#each rule.sources as source (source.url + source.name)}
						<li>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external references -->
							<a href={source.url} class="break-words underline"><MixedText text={source.name} /></a
							>
						</li>
					{/each}
				</ul>
			</details>

			{#if annotationsForSentenceRule(rule.id).length}
				<div class="max-w-3xl">
					<WordRoleExplorer
						sentences={annotationsForSentenceRule(rule.id)}
						initialLayer="role"
						heading="Jelajahi peran tiap kata pada contoh {rule.title}"
					/>
				</div>
			{/if}

			{#each changeSequencesForSentenceRule(rule.id) as sequence (sequence.id)}
				<div class="max-w-3xl">
					<FormChangeSteps {sequence} />
				</div>
			{/each}

			{#each dissectionsForSentenceRule(rule.id) as exercise (exercise.id)}
				<div class="max-w-3xl">
					<SentenceDissection {exercise} />
				</div>
			{/each}
		</section>
	{/each}
</div>

<aside class="mt-9 max-w-4xl rounded-xl border bg-card p-5">
	<h2 class="text-lg font-semibold">Berikutnya: hubungan antarklausa</h2>
	<p class="mt-2 text-muted-foreground">
		Gunakan kata hubung, isim mawṣūl, klausa syarat, alasan, dan kontras untuk membuat kalimat lebih
		panjang tanpa kehilangan fungsi tiap unsur.
	</p>
	<a
		href={resolve('kaidah/klausa/')}
		class="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline"
	>
		Lanjutkan ke kalimat majemuk
	</a>
</aside>

<aside class="mt-9 max-w-4xl rounded-xl border bg-card p-5">
	<h2 class="text-lg font-semibold">Coba contoh yang dapat diubah</h2>
	<p class="mt-2 text-muted-foreground">
		Ganti mubtada, khabar, fi‘il, pelaku, atau objek melalui pencarian kata yang sesuai dengan
		struktur kalimat. Data pengganti terhubung ke kamus dan tabel sharaf.
	</p>
	<a
		href={resolve('kaidah/praktik/')}
		class="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline"
	>
		Buka contoh dinamis
	</a>
</aside>

<aside class="mt-14 max-w-4xl space-y-3 rounded-2xl border bg-card p-5">
	<h2 class="text-lg font-semibold">Kaitkan dengan kaidah sebelumnya</h2>
	<p class="text-muted-foreground">
		Kembali ke frasa, i‘rab, dan akar kata untuk memahami mengapa unsur yang sama memiliki fungsi
		dan bentuk berbeda. Klausa yang saling terhubung akan dilanjutkan pada G-05.
	</p>
	<nav
		aria-label="Materi dasar terkait"
		class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"
	>
		<a href={resolve('kaidah/')} class="text-primary underline">Peta kaidah</a>
		<a href={resolve('kaidah/frasa/')} class="text-primary underline">Frasa dan i‘rab</a>
		<a href={resolve('kaidah/sharaf/')} class="text-primary underline">Akar dan wazan</a>
		<a href={resolve('belajar/')} class="text-primary underline">Jalur belajar</a>
	</nav>
</aside>
