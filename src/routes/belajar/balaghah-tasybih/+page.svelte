<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import MeaningPractice from '#lib/components/learning/MeaningPractice.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const roleOrder = ['musyabbah', 'musyabbah-bih', 'adat', 'wajh'] as const;
	const kindOrder = ['tamm', 'mursal-mujmal', 'muakkad-mufassal', 'baligh'] as const;
	const check = (value: boolean) => (value ? 'disebut' : 'dibuang');
</script>

<PageIntro
	title="Balāghah: tasybīh"
	section="belajar"
	description="Pendalaman balāghah (L8): empat unsur tasybīh, jenis dasarnya, contoh klasik bersumber, dua potongan ayat dengan label menunggu tinjauan ustadz, dan latihan makna."
>
	{#snippet lead()}
		<p>
			Tasybīh adalah menyerupakan satu hal dengan hal lain. Pelajaran ini mengenalkan empat unsur
			dan empat jenis dasarnya pada kalimat pendek.
		</p>
	{/snippet}
</PageIntro>

<p
	class="mt-5 max-w-[65ch] rounded-lg border bg-accent px-4 py-3 text-sm text-accent-foreground"
	data-draft-notice
>
	{data.notice}
</p>

<nav aria-label="Navigasi pelajaran tasybīh" class="mt-4 flex flex-wrap gap-x-6">
	<a
		href={resolve('belajar/#branch-balaghah')}
		class="inline-flex min-h-11 items-center font-medium text-primary underline">Ke Peta Belajar</a
	>
	<a href="#unsur" class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Empat unsur</a
	>
	<a href="#jenis" class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Jenis dasar</a
	>
	<a href="#latihan" class="inline-flex min-h-11 items-center font-medium text-primary underline"
		>Langsung ke latihan</a
	>
</nav>

<section class="mt-8 space-y-4" aria-labelledby="apa-heading">
	<h2 id="apa-heading" class="text-2xl font-semibold">Apa itu tasybīh</h2>
	<p class="max-w-[65ch] text-pretty">
		Tasybīh menyatakan bahwa dua hal sama dalam satu sifat. Salah satunya dijadikan pembanding untuk
		menggambarkan yang lain, biasanya dengan kata penghubung seperti
		<ArabicText text="كَـ" /> atau <ArabicText text="كَأَنَّ" />. Ini bahasa kiasan, jadi kalimatnya
		tidak berarti hal pertama benar-benar menjadi hal kedua.
	</p>
	<figure class="max-w-[65ch] space-y-2 rounded-lg border bg-card p-4">
		<ArabicText text={data.definition.arabic} size="block" />
		<figcaption class="text-sm text-muted-foreground">
			<MixedText text={data.definition.attribution} />. {data.definition.meaning}
			<a href={data.definition.source.href} rel="external" class="text-primary underline"
				>Salinan sumber</a
			>
			(<a href={data.licenseUrl} rel="external" class="text-primary underline">CC BY-SA 4.0</a>).
		</figcaption>
	</figure>
	<p class="max-w-[65ch] text-sm text-muted-foreground">
		Istilah dan pembagian jenis mengikuti
		<a href={data.sources.wikipedia.href} rel="external" class="text-primary underline"
			>artikel Wikipedia Arab tentang tasybīh</a
		> (CC BY-SA 4.0). Dua kalimat contoh adalah adaptasi dari contoh artikel itu dan ditandai; kalimat
		lain ditulis proyek.
	</p>
</section>

<section id="unsur" class="mt-10 scroll-mt-24 space-y-4" aria-labelledby="unsur-heading">
	<h2 id="unsur-heading" class="text-2xl font-semibold">Empat unsur</h2>
	<p class="max-w-[65ch] text-pretty text-muted-foreground">
		Tasybīh yang lengkap punya empat unsur. Kalimat contoh di bawah menyebut semuanya.
	</p>
	<dl class="grid gap-3 sm:grid-cols-2" data-roles>
		{#each roleOrder as role (role)}
			<div class="min-w-0 space-y-1 rounded-lg border bg-card p-3" data-role={role}>
				<dt class="font-semibold">
					{data.roles[role].id}
					<ArabicText text={data.roles[role].arabic} />
				</dt>
				<dd class="text-pretty text-muted-foreground">
					<MixedText text={data.roles[role].hint} />
				</dd>
			</div>
		{/each}
	</dl>
	{#each data.sentences.filter((item) => item.id === 'tamm-asad') as item (item.id)}
		<article class="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5" data-sentence={item.id}>
			<ArabicText text={item.arabic} size="block" />
			<p class="text-pretty">{item.meaning}</p>
			<ul class="space-y-1">
				{#each item.parts as part, i (i)}
					<li class="flex flex-wrap items-baseline gap-x-2">
						<ArabicText text={part.arabic} />
						<span class="text-muted-foreground">{data.roles[part.role].id}</span>
					</li>
				{/each}
			</ul>
			{#if item.note}<p class="text-sm text-muted-foreground">
					<MixedText text={item.note} />
				</p>{/if}
		</article>
	{/each}
</section>

<section id="jenis" class="mt-10 scroll-mt-24 space-y-4" aria-labelledby="jenis-heading">
	<h2 id="jenis-heading" class="text-2xl font-semibold">Jenis dasar menurut unsur yang disebut</h2>
	<p class="max-w-[65ch] text-pretty text-muted-foreground">
		Dua unsur, yaitu alat tasybīh dan sifat yang sama, boleh dibuang. Dari sana muncul empat jenis.
		Musyabbah dan musyabbah bih selalu ada.
	</p>
	<div class="space-y-4">
		{#each kindOrder as kind (kind)}
			{@const info = data.kinds[kind]}
			<article class="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5" data-kind={kind}>
				<h3 class="text-lg font-semibold">
					{info.id}
					<ArabicText text={info.arabic} />
				</h3>
				<p class="text-pretty">{info.explanation}</p>
				<p class="text-sm text-muted-foreground">
					Alat tasybīh {check(info.hasAdat)}; sifat yang sama {check(info.hasWajh)}.
				</p>
				<ul class="space-y-3">
					{#each data.sentences.filter((item) => item.kind === kind) as item (item.id)}
						<li
							class="space-y-1 rounded-lg bg-accent px-3 py-2 text-accent-foreground"
							data-sentence={item.id}
						>
							<ArabicText text={item.arabic} size="block" />
							<p class="text-pretty">{item.meaning}</p>
							<p class="text-sm">
								{#each item.parts as part, i (i)}{i > 0 ? ' · ' : ''}<ArabicText
										text={part.arabic}
									/>
									({data.roles[part.role].id}){/each}
							</p>
							{#if item.note}<p class="text-sm"><MixedText text={item.note} /></p>{/if}
							{#if item.adaptedFrom}
								<p class="text-sm" data-adapted>
									<MixedText text={item.adaptedFrom} />
									<a href={data.sources.wikipedia.href} rel="external" class="underline"
										>Artikel sumber</a
									>
									(<a href={data.licenseUrl} rel="external" class="underline">CC BY-SA 4.0</a>).
								</p>
							{/if}
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</section>

<section id="kata" class="mt-10 scroll-mt-24 space-y-3" aria-labelledby="kata-heading">
	<h2 id="kata-heading" class="text-2xl font-semibold">Kata baru dalam contoh</h2>
	<p class="max-w-[65ch] text-pretty text-muted-foreground">
		Kata yang sudah ada di kosakata situs memakai artinya di sana dan bertautan ke entrinya. Kata
		lain diberi glos penyusun untuk pelajaran ini, yang belum ditinjau ustadz.
	</p>
	<ul class="grid gap-x-6 gap-y-1 sm:grid-cols-2" data-glossary>
		{#each data.glossary as word (word.arabic)}
			<li class="min-w-0">
				<ArabicText text={word.arabic} /> · {word.meaning}
				{#if word.vocabularyId}
					(<a
						href={resolve(`kosakata/#kata-${word.vocabularyId}`)}
						class="text-primary underline"
						data-vocabulary-link>di kosakata</a
					>){/if}
				{#if word.note}<span class="block text-sm text-muted-foreground"
						><MixedText text={word.note} /></span
					>{/if}
			</li>
		{/each}
	</ul>
</section>

<section id="klasik" class="mt-10 scroll-mt-24 space-y-4" aria-labelledby="klasik-heading">
	<h2 id="klasik-heading" class="text-2xl font-semibold">Contoh klasik bersumber</h2>
	<p class="max-w-[65ch] text-pretty text-muted-foreground">
		Dua syatr (setengah bait) dari Mu‘allaqah Imru’ al-Qays. Teks syair adalah domain publik;
		salinan digitalnya di Wikisource Arab berlisensi CC BY-SA 4.0. Terjemahan dan glos adalah
		tulisan penyusun dan menunggu tinjauan ustadz.
	</p>
	<div class="grid gap-4 md:grid-cols-2">
		{#each data.classical as item (item.id)}
			<article
				class="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5"
				data-classical={item.id}
			>
				<ArabicText text={item.arabic} size="block" />
				<p class="text-pretty">{item.meaning}</p>
				<p class="text-sm">
					{#each item.parts as part, i (i)}{i > 0 ? ' · ' : ''}<ArabicText text={part.arabic} />
						({data.roles[part.role].id}){/each}
				</p>
				<p class="text-sm text-muted-foreground"><MixedText text={item.note} /></p>
				<p class="text-sm text-muted-foreground"><MixedText text={item.textNote} /></p>
				<p class="text-sm">
					<MixedText text={item.attribution} />.
					<a href={item.source.href} rel="external" class="text-primary underline"
						>Buka salinan sumber</a
					>
					(<a href={data.licenseUrl} rel="external" class="text-primary underline">CC BY-SA 4.0</a>)
				</p>
			</article>
		{/each}
	</div>
	<p class="max-w-[65ch] text-sm text-muted-foreground"><MixedText text={data.variantNote} /></p>
</section>

<section id="quran" class="mt-10 scroll-mt-24 space-y-4" aria-labelledby="quran-heading">
	<h2 id="quran-heading" class="text-2xl font-semibold">{data.quranGateLabel}</h2>
	<p
		class="max-w-[65ch] rounded-lg border bg-accent px-4 py-3 text-sm text-accent-foreground"
		data-quran-notice
	>
		Dua ayat pendek, masing-masing satu ayat dan bukan surah utuh. Teks Arab: {data.tanzilNotice},
		<a href="https://tanzil.net" rel="external" class="underline">{data.tanzilTextVersion}</a>
		(<a href={data.tanzilLicenseUrl} rel="external" class="underline">lisensi</a>), disalin persis
		tanpa perubahan. Terjemahan: Terjemahan Kemenag melalui QuranEnc.com (<a
			href={data.sources.quranenc.href}
			rel="external"
			class="underline">indonesian_affairs</a
		>), versi tertera per ayat, tanpa perubahan.
		<span data-quranenc-edition>{data.quranencEditionNote}</span>
		Proyek tidak menulis terjemahan atau tafsir ayat; halaman ini hanya menunjuk unsur tasybīh pada teksnya.
	</p>
	<div class="grid gap-4 md:grid-cols-2">
		{#each data.quran as item (item.id)}
			<article class="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5" data-quran={item.id}>
				<h3 class="text-lg font-semibold">QS {item.surah}:{item.ayah} · {item.surahName}</h3>
				<ArabicText text={item.tanzil} size="block" />
				<blockquote class="border-s-4 ps-3 text-pretty" cite="https://quranenc.com">
					{item.translation}
				</blockquote>
				<p class="text-sm text-muted-foreground" data-translation-credit>
					Terjemahan Kemenag melalui QuranEnc.com, versi {item.quranencVersion}.
				</p>
				<ul class="space-y-1 text-sm">
					{#each item.elements as element, i (i)}
						<li>
							{data.roles[element.role].id}:
							{#if element.arabic}<ArabicText text={element.arabic} />,
							{/if}<MixedText text={element.text} />
						</li>
					{/each}
				</ul>
				<p class="text-sm text-muted-foreground"><MixedText text={item.note} /></p>
			</article>
		{/each}
	</div>
	<p class="text-sm text-muted-foreground">
		Sumber teks:
		<a href={data.sources.tanzil.href} rel="external" class="text-primary underline"
			>lisensi Tanzil</a
		>
		·
		<a href={data.sources.quranenc.href} rel="external" class="text-primary underline"
			>QuranEnc indonesian_affairs</a
		>
	</p>
</section>

<section id="latihan" class="mt-10 scroll-mt-24 space-y-4" aria-labelledby="latihan-heading">
	<h2 id="latihan-heading" class="text-2xl font-semibold">Latihan pemahaman</h2>
	<p class="max-w-[65ch] text-pretty text-muted-foreground">
		Sepuluh soal. Tujuh memakai contoh yang sudah tampil di halaman ini (kalimat pelajaran, baris
		klasik atau ayat) dan tiga memakai kalimat yang belum tampil. Jawaban latihan ini belum dicatat
		di peta belajar.
	</p>
	<MeaningPractice questions={data.questions} />
</section>

<section id="catatan" class="mt-10 scroll-mt-24 space-y-3" aria-labelledby="catatan-heading">
	<h2 id="catatan-heading" class="text-2xl font-semibold">Catatan</h2>
	<ul class="max-w-[65ch] list-disc space-y-2 ps-5 text-pretty text-muted-foreground">
		<li>
			Cabang Pendalaman tidak mengunci langkah mana pun dan tidak masuk hitungan jalur utama.
			Pendampingan pengajar dianjurkan untuk balāghah.
		</li>
		<li>
			Pelajaran berikutnya (majāz, isti‘ārah, kināyah, lalu ma‘ānī dan badī‘) tercantum di
			<a
				href="https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/plans/balaghah.md"
				rel="external"
				class="text-primary underline">rencana balāghah</a
			>; belum ditulis.
		</li>
		<li>
			Kalimat <ArabicText text="كَأَنَّ الْبُحَيْرَةَ مِرْآةٌ" /> memakai
			<ArabicText text="كَأَنَّ" />; lihat kaidahnya di
			<a href={resolve('kaidah/kalimat/')} class="text-primary underline">kaidah kalimat</a>.
		</li>
	</ul>
</section>
