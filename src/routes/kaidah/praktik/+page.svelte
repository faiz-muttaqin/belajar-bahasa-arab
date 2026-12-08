<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import DynamicSentenceExample from '#lib/components/learning/DynamicSentenceExample.svelte';
	import DynamicParadigmExample from '#lib/components/learning/DynamicParadigmExample.svelte';
	import ClauseGloss from '#lib/components/learning/ClauseGloss.svelte';
	import SelfAssessment from '#lib/components/learning/SelfAssessment.svelte';
	import {
		grammarStages,
		practiceReading,
		readingQuestions,
		type GrammarStageId
	} from '#lib/content/grammar-pathway.js';

	let { data }: PageProps = $props();
	const evidenceByQuestion = $derived(
		new Map(data.readingEvidence.map((entry) => [entry.questionId, entry]))
	);

	const stageLinks: Record<GrammarStageId, string> = {
		g01: resolve('kaidah/'),
		g02: resolve('kaidah/sharaf/'),
		g03: resolve('kaidah/frasa/'),
		g04: resolve('kaidah/kalimat/'),
		g05: resolve('kaidah/klausa/'),
		g06: resolve('kaidah/praktik/')
	};
</script>

<PageIntro
	title="Praktik bahasa Arab: dari kata ke paragraf"
	section="kaidah"
	description="Peta prasyarat G-01 sampai G-06, latihan menyusun kalimat dengan kata yang bisa diganti dari kamus, dan pemahaman dua kalimat Arab."
>
	{#snippet lead()}
		<p>
			Pilih bentuk dan kata yang sudah dikenali, bandingkan susunannya, lalu coba membaca kalimat
			yang saling terhubung.
		</p>
	{/snippet}
</PageIntro>

<section class="mt-8 max-w-5xl space-y-4" aria-labelledby="prereq-title">
	<h2 id="prereq-title" class="text-xl font-semibold">Peta prasyarat</h2>
	<p class="text-sm text-muted-foreground">
		G-02 dan G-03 sama-sama berangkat dari fondasi G-01; keduanya diperlukan sebelum mendalami
		kalimat di G-04. Dari sana, lanjut ke klausa dan praktik. Peta ini menunjukkan hubungan materi,
		bukan rekam kemajuan pribadi.
	</p>
	<ol class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-3">
		{#each grammarStages as stage (stage.id)}
			<li class="min-w-0 rounded-xl border bg-card p-4">
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- URLs are resolved in stageLinks using $app/paths -->
				<a href={stageLinks[stage.id]} class="group block space-y-2">
					<span class="text-xs font-semibold text-primary">{stage.label}</span>
					<h3 class="font-semibold group-hover:underline">{stage.title}</h3>
					<p class="text-sm text-muted-foreground">{stage.outcome}</p>
					<p class="text-xs text-muted-foreground">
						Prasyarat: {stage.prerequisites.length
							? stage.prerequisites.map((id) => id.toUpperCase().replace('G', 'G-')).join(', ')
							: 'mulai di sini'}
					</p>
				</a>
			</li>
		{/each}
	</ol>
</section>

<section class="mt-14 max-w-5xl space-y-5" aria-labelledby="builder-title">
	<div>
		<h2 id="builder-title" class="text-2xl font-semibold">Contoh dinamis dengan pemilihan kata</h2>
		<p class="mt-2 max-w-3xl text-muted-foreground">
			Ketuk <strong>Ganti kata</strong> untuk membuka pencarian dalam kamus terpilih. Pilihannya dibatasi
			oleh fungsi kata, gender, kasus, dan kecocokan makna. Bukan sembarang kata dari kamus dapat dimasukkan
			ke semua posisi.
		</p>
	</div>
	<div class="grid gap-5 lg:grid-cols-2">
		<DynamicSentenceExample mode="nominal" />
		<DynamicSentenceExample mode="verbal" />
	</div>
	<p class="text-sm text-muted-foreground">
		Ini pilot dengan lema sumber MSA/kamus sharaf proyek dan bentuk yang sudah ditetapkan untuk
		contoh ini. Fi‘il verbal kini mendukung sebagian bentuk māḍī, muḍāri‘, لَمْ, لَنْ, dan amr
		berdasarkan contoh atau data tashrif yang tercatat, dengan opsi tidak tersedia dinonaktifkan.
		Bentuk biasa tetap menggunakan fā‘il maskulin tunggal; amr memakai pelaku tersirat orang kedua.
		Objek dibatasi berdasarkan kecocokan makna, bukan hasil konjugasi otomatis untuk seluruh kamus.
		Pilihan Anda disimpan di perangkat ini. Kamus verba lengkap baru dimuat saat Anda mengganti
		fi‘il. Setelah itu kamus bisa dicari tanpa internet, tetapi arti Indonesia mungkin tidak tampil.
	</p>
	<nav aria-label="Kamus terkait" class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
		<a href={resolve('kosakata/')} class="text-primary underline">Kamus MSA</a>
		<a href={resolve('sharaf/')} class="text-primary underline">Cari akar dan wazan</a>
		<a href={resolve('rujukan/fiil/')} class="text-primary underline">Tabel 22 wazan</a>
	</nav>
</section>

<section class="mt-14 max-w-5xl space-y-5" aria-labelledby="paradigm-title">
	<div>
		<h2 id="paradigm-title" class="text-2xl font-semibold">
			Tashrif dinamis: pelaku, bentuk fi‘il dan pasif
		</h2>
		<p class="mt-2 max-w-3xl text-muted-foreground">
			Ganti ḍamīr, bentuk waktu atau voice, lalu lihat bentuk fi‘il yang tercatat. Delapan fi‘il,
			termasuk fi‘il mu‘tal (ajwaf, nāqiṣ dan mithāl), memakai tabel konjugasi Wiktionary; bentuk
			yang tidak ada di tabel tidak dibuat. Pilihan yang belum tersedia tetap terlihat dengan
			alasannya.
		</p>
	</div>
	<div class="max-w-3xl">
		<DynamicParadigmExample />
	</div>
	<p class="text-sm text-muted-foreground">
		Sumber bentuk tampil di bawah contoh. Batas cakupan dan hasil pemeriksaan bahasa dicatat dalam
		dokumen audit di repositori proyek (<code>docs/data</code>). Semua bentuk masih draf dan
		menunggu tinjauan guru bahasa Arab.
	</p>
</section>

<section class="mt-14 max-w-5xl space-y-5" aria-labelledby="reading-title">
	<div>
		<h2 id="reading-title" class="text-2xl font-semibold">Baca rangkaian dua kalimat</h2>
		<p class="mt-2 max-w-3xl text-muted-foreground">
			Gunakan kemampuan G-04 untuk mengenali pelaku dan objek, lalu G-05 untuk memahami penghubung
			serta pelaku yang tidak diulang. Teks dapat dibaca tanpa JavaScript.
		</p>
	</div>
	<div class="max-w-3xl">
		<ClauseGloss example={practiceReading} />
	</div>
	<div class="grid gap-3 lg:grid-cols-3">
		{#each readingQuestions as question (question.id)}
			<details class="rounded-xl border bg-card p-4">
				<summary class="min-h-11 cursor-pointer font-semibold">
					{question.question}
				</summary>
				<p class="mt-3 font-semibold">{question.answer}</p>
				<p class="mt-2 text-sm text-muted-foreground">{question.reason}</p>
				{#if evidenceByQuestion.get(question.id)}
					{@const evidence = evidenceByQuestion.get(question.id)!}
					<SelfAssessment
						itemId={evidence.itemId}
						lessonId={evidence.lessonId}
						contentRevision={evidence.contentRevision}
						competencyIds={evidence.competencyIds}
						skill={evidence.skill}
						evidenceItems={data.evidenceItems}
					/>
				{/if}
			</details>
		{/each}
	</div>
	<p class="text-sm text-muted-foreground">
		Ini latihan mandiri dengan pembahasan terbuka. Penilaian diri Anda disimpan di perangkat ini
		sebagai bukti latihan dan ikut diekspor serta diimpor di halaman Progres. Jawaban tidak
		diperiksa secara otomatis. Materi dan contoh masih berstatus draft untuk audit kebahasaan.
	</p>
</section>

<section class="mt-14 max-w-5xl space-y-4" aria-labelledby="lanjut-title">
	<h2 id="lanjut-title" class="text-2xl font-semibold">Hafalan dan latihan menyusun</h2>
	<p class="max-w-3xl text-muted-foreground">
		Dua halaman melengkapi praktik ini. Daftar kaidah menghubungkan tiap kaidah ke kompetensi,
		pelajaran, wazan dan kosakata, serta menyediakan mode hafalan. Latihan menyusun membawa Anda
		dari frasa ke kalimat, klausa dan paragraf pendek.
	</p>
	<nav aria-label="Hafalan dan latihan menyusun" class="grid gap-3 sm:grid-cols-2">
		<a
			href={resolve('kaidah/daftar/')}
			class="group flex min-h-28 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
		>
			<strong class="group-hover:text-primary">Daftar kaidah dan hafalan</strong>
			<span class="text-sm text-muted-foreground"
				>Semua kaidah G-01 sampai G-05, materi terkait, serta mode hafalan.</span
			>
		</a>
		<a
			href={resolve('kaidah/komposisi/')}
			class="group flex min-h-28 flex-col gap-2 rounded-xl border bg-card p-4 hover:border-primary"
		>
			<strong class="group-hover:text-primary">Latihan menyusun</strong>
			<span class="text-sm text-muted-foreground"
				>Frasa, kalimat, dua klausa, lalu paragraf pendek dari contoh kaidah yang sudah ada.</span
			>
		</a>
	</nav>
</section>

<aside class="mt-14 max-w-4xl space-y-3 rounded-2xl border bg-card p-5">
	<h2 class="font-semibold">Kembali ke jalur belajar</h2>
	<p class="text-sm text-muted-foreground">
		Peta ini adalah pelengkap konsep, bukan pengganti pelajaran dan latihan utama.
	</p>
	<nav class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold" aria-label="Materi lanjutan">
		<a href={resolve('kaidah/')} class="text-primary underline">Peta kaidah</a>
		<a href={resolve('belajar/')} class="text-primary underline">Pelajaran lengkap</a>
		<a href={resolve('latihan/')} class="text-primary underline">Latihan kurikulum</a>
	</nav>
</aside>
