<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import MixedText from '#lib/components/learning/MixedText.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import { rootFamilies } from '#lib/content/root-families/index.js';

	const branchTotal = rootFamilies.reduce((sum, family) => sum + family.branches.length, 0);
</script>

<PageIntro
	title="Keluarga akar"
	section="rujukan"
	description={`Makna inti ${rootFamilies.length} akar kata Arab dan ${branchTotal} cabang kata turunannya, lengkap dengan jenis kata, arti Indonesia, dan sumber.`}
>
	{#snippet lead()}
		<p>
			Banyak kata Arab yang berbeda bentuk berasal dari akar yang sama. Pilih sebuah akar untuk
			melihat makna intinya dan kata-kata yang bercabang darinya.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 space-y-8">
	<p class="max-w-[70ch] rounded-xl bg-accent p-4 text-accent-foreground">
		<span class="font-semibold">Perhatikan.</span> Ini draf dengan {rootFamilies.length} akar: dua belas
		akar pilot dan akar verba serta kosakata yang dipakai di pelajaran. Makna inti dan cabangnya adalah
		asosiasi makna menurut kitab yang dikutip, bukan klaim tentang sejarah bahasa. Setiap cabang menyebut
		sumbernya, dan seluruhnya menunggu tinjauan ustadz.
	</p>

	<ul class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-root-index>
		{#each rootFamilies as family (family.slug)}
			<li>
				<a
					href={resolve(`akar/${family.slug}/`)}
					class="block h-full rounded-2xl border border-t-4 border-t-chart-1 bg-card p-5 transition-colors hover:bg-secondary"
				>
					<ArabicText text={[...family.root].join(' ')} size="block" class="text-4xl" />
					<span class="mt-3 block text-pretty text-muted-foreground"
						><MixedText text={family.core.short} /></span
					>
					<span class="mt-3 block text-sm text-muted-foreground"
						>{family.branches.length} cabang kata</span
					>
				</a>
			</li>
		{/each}
	</ul>

	<p class="max-w-[70ch] text-sm text-muted-foreground">
		Sumber: halaman akar Wiktionary (CC BY-SA 4.0), Lane’s Lexicon (CC BY-SA 3.0 US), dan kutipan
		pendek dari Maqāyīs al-Lugha karya Ibnu Fāris. Teks penjelasan ditulis oleh proyek.
	</p>
</div>
