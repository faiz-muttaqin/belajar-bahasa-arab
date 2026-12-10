<script lang="ts">
	import { resolve } from '$app/paths';
	import { levelById } from '#lib/content/jenjang.js';
	import type { KaidahLevelGroup } from '#lib/content/jenjang-kaidah.js';
	import { mappingAssumption } from '#lib/content/jenjang-map.js';
	import MixedText from './MixedText.svelte';

	/**
	 * Semua kaidah G-01 sampai G-05 per jenjang, dengan tautan ke bagiannya. HTML statis. Judul
	 * lewat MixedText agar huruf Arab pada judul berlang="ar" dan berarah kanan-ke-kiri.
	 */
	let { groups }: { groups: readonly KaidahLevelGroup[] } = $props();
	const total = $derived(groups.reduce((sum, group) => sum + group.items.length, 0));
</script>

<section
	id="jenjang"
	class="mt-12 max-w-5xl scroll-mt-24 space-y-5"
	aria-labelledby="kaidah-jenjang-title"
	data-kaidah-jenjang
>
	<div class="space-y-2">
		<h2 id="kaidah-jenjang-title" class="text-2xl font-semibold">Kaidah menurut jenjang</h2>
		<p class="max-w-3xl text-muted-foreground">
			{total} kaidah G-01 sampai G-05 dikelompokkan ke jenjang; jenjang tanpa kaidah tidak ditampilkan.
			Pilih jenjang untuk melihat kaidah yang mulai dipelajari di sana. Nama dan batas jenjang adalah
			usulan kerja, dan situs belum melacak jenjang pelajar; lihat penjelasannya di
			<a href={resolve('belajar/#jenjang')} class="text-primary underline">peta belajar</a>. {mappingAssumption}
		</p>
		<nav aria-label="Pilih jenjang kaidah" class="flex flex-wrap gap-2">
			{#each groups as group (group.level)}
				<a
					href="#jenjang-{group.level.toLowerCase()}"
					aria-label="Jenjang {group.level}, {levelById.get(group.level)?.title}"
					class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-card px-3 text-sm font-semibold hover:border-primary hover:text-primary"
					>{group.level}</a
				>
			{/each}
		</nav>
	</div>
	<div class="grid gap-4 lg:grid-cols-2">
		{#each groups as group (group.level)}
			{@const info = levelById.get(group.level)}
			<section
				id="jenjang-{group.level.toLowerCase()}"
				class="min-w-0 scroll-mt-24 space-y-2 rounded-xl border bg-card p-4"
				aria-labelledby="jenjang-{group.level.toLowerCase()}-title"
				data-kaidah-level={group.level}
			>
				<h3 id="jenjang-{group.level.toLowerCase()}-title" class="text-lg font-semibold">
					Jenjang {group.level}{#if info}
						· {info.title}{/if}
					<span class="text-base font-normal text-muted-foreground"
						>({group.items.length} kaidah)</span
					>
				</h3>
				<ul class="space-y-1">
					{#each group.items as item (item.id)}
						<li>
							<a
								href={resolve(`${item.page}#${item.anchor}`)}
								class="inline-flex min-h-11 items-center text-primary underline"
								data-kaidah-link={item.id}><MixedText text={item.title} /></a
							>
							{#if item.note}
								<p class="text-base text-muted-foreground" data-kaidah-note={item.id}>
									Catatan jenjang: <MixedText text={item.note} />
								</p>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
	<p class="max-w-3xl text-base text-muted-foreground">
		Lihat ringkasan tiap jenjang di <a
			href={resolve('belajar/#jenjang')}
			class="text-primary underline">peta belajar</a
		>.
	</p>
</section>
