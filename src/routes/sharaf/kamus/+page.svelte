<script lang="ts">
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { CATALOG_PATH } from '#lib/catalog/types.js';
	import {
		createDictionaryLoader,
		DICTIONARY_MANIFEST_PATH,
		type DictionaryCursor,
		type DictionaryFamilyMember
	} from '#lib/domain/dictionary/shards.js';
	import { signalWithTimeout } from '#lib/domain/dictionary/abort.js';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ArabicText from '#lib/components/learning/ArabicText.svelte';
	import { dictionaryPilot } from '#lib/content/dictionary-pilot.js';
	import {
		rootFamily,
		searchDictionary,
		type DictionaryEntry,
		type DictionaryPos,
		type DictionaryRegister
	} from '#lib/domain/dictionary/senses.js';

	type FamilyState =
		| { status: 'loading' }
		| { status: 'failed' }
		| { status: 'ready'; members: DictionaryFamilyMember[] };

	let query = $state('');
	let pos = $state<DictionaryPos | 'all'>('all');
	let register = $state<DictionaryRegister | 'all'>('all');
	/** Bumped by "Coba lagi" so the search effect restarts after a failed first load. */
	let attempt = $state(0);
	let cursor = $state.raw<DictionaryCursor | undefined>();
	/** Verified results shown so far. `undefined` means the index has not answered this search. */
	let loaded = $state.raw<DictionaryEntry[] | undefined>();
	let exhausted = $state(true);
	let budgetReached = $state(false);
	let loading = $state(false);
	let loadingMore = $state(false);
	let loadFailed = $state(false);
	let moreFailed = $state(false);
	let offline = $state(false);
	/** A 404 means the site was redeployed while paging: only a fresh search can recover. */
	let restartNeeded = $state(false);
	let families = $state.raw<Record<string, FamilyState>>({});

	const loader = createDictionaryLoader(async (path, abort) => {
		const url = new URL(
			'dictionary-generated/' + path,
			new URL(resolve(CATALOG_PATH), location.href)
		);
		// A superseded search cancels its downloads; every request also times out.
		const { signal, dispose } = signalWithTimeout(abort, 15_000);
		try {
			const response = await fetch(url, {
				cache: path === DICTIONARY_MANIFEST_PATH ? 'no-cache' : 'default',
				signal
			});
			if (!response.ok)
				throw Object.assign(new Error('Dictionary asset unavailable'), { status: response.status });
			return await response.json();
		} finally {
			dispose();
		}
	});
	const rootKey = (root: string) => root.normalize('NFC').replace(/\s/g, '');
	let usingIndex = $derived(loaded !== undefined);
	let results = $derived(loaded ?? searchDictionary(dictionaryPilot, query, pos, register));

	$effect(() => {
		const requested = query.trim();
		const filters = { pos, register };
		void attempt;
		let current = true;
		const controller = new AbortController();
		cursor = undefined;
		loaded = undefined;
		exhausted = true;
		budgetReached = false;
		loadFailed = false;
		moreFailed = false;
		restartNeeded = false;
		loadingMore = false;
		loading = !!requested;
		// Short pause so each keystroke does not start its own downloads.
		const timer = requested
			? setTimeout(async () => {
					try {
						const opened = await loader.open(requested, { ...filters, signal: controller.signal });
						const page = await opened.next();
						if (!current) return;
						cursor = opened;
						loaded = page.entries;
						exhausted = page.exhausted;
						budgetReached = page.budgetReached;
					} catch {
						if (!current) return;
						loadFailed = true;
						offline = !navigator.onLine;
					} finally {
						if (current) loading = false;
					}
				}, 200)
			: undefined;
		return () => {
			current = false;
			controller.abort();
			clearTimeout(timer);
		};
	});

	async function loadMore() {
		const active = cursor;
		if (!active || loadingMore) return;
		loadingMore = true;
		moreFailed = false;
		try {
			const page = await active.next();
			if (cursor !== active) return;
			loaded = [...(loaded ?? []), ...page.entries];
			exhausted = page.exhausted;
			budgetReached = page.budgetReached;
			await tick();
			// Keep keyboard and screen reader position at the start of the new results.
			const first = page.entries[0];
			(
				(first && document.getElementById(first.id)) ||
				document.getElementById('dictionary-status')
			)?.focus();
		} catch (error) {
			if (cursor !== active) return;
			restartNeeded = (error as { status?: number }).status === 404;
			moreFailed = true;
			offline = !navigator.onLine;
		} finally {
			if (cursor === active) loadingMore = false;
		}
	}

	function retry() {
		if (loadFailed || restartNeeded) attempt += 1;
		else void loadMore();
	}

	async function showFamily(root: string) {
		const key = rootKey(root);
		families = { ...families, [key]: { status: 'loading' } };
		try {
			const members = await loader.family(root);
			families = { ...families, [key]: { status: 'ready', members } };
		} catch {
			families = { ...families, [key]: { status: 'failed' } };
		}
	}

	const registerLabels = {
		msa: 'MSA',
		classical: 'Klasik',
		historical: 'Historis',
		unspecified: 'Register belum ditentukan'
	};
	const labels = {
		noun: 'Nomina',
		adjective: 'Sifat',
		verb: 'Fi’il',
		adverb: 'Adverbia',
		pronoun: 'Pronomina',
		particle: 'Kata tugas',
		expression: 'Ungkapan',
		other: 'Lainnya'
	};
</script>

<PageIntro
	title="Kamus Arab–Indonesia"
	section="rujukan"
	description="Pilot kamus per makna dan keluarga akar. Lema, bentuk kata, dan makna mempunyai bukti masing-masing."
/>

<p class="mt-4 text-sm text-muted-foreground">
	Indeks awal keluarga ك ت ب; belum kamus lengkap. Semua entri masih draf. Sebagian register belum
	ditentukan, dan hubungan akar tidak berarti maknanya sama. Rujukan: kontributor English Wiktionary
	(CC BY-SA 4.0 / GFDL); glos Indonesia ditulis untuk proyek ini.
</p>
<noscript>
	<p class="mt-4 text-sm">
		Pencarian memerlukan JavaScript. Tanpa JavaScript, hanya lema pilot di bawah yang ditampilkan.
	</p>
</noscript>
<section class="mt-8 space-y-4" aria-label="Cari kamus">
	<label for="dictionary-query" class="block font-medium">Lema, akar, bentuk, atau arti</label>
	<input
		id="dictionary-query"
		type="search"
		dir="auto"
		bind:value={query}
		class="min-h-12 w-full rounded-xl border bg-card px-4"
		placeholder="كتب, kantor, buku"
	/>
	<div class="flex flex-wrap gap-4">
		<label class="flex flex-col gap-1 text-sm">
			Kelas kata
			<select bind:value={pos} class="min-h-11 rounded-lg border bg-card px-3">
				<option value="all">Semua</option>
				<option value="noun">Nomina</option>
				<option value="verb">Fi’il</option>
			</select>
		</label>
		<label class="flex flex-col gap-1 text-sm">
			Register
			<select bind:value={register} class="min-h-11 rounded-lg border bg-card px-3">
				<option value="all">Semua</option>
				<option value="msa">MSA</option>
				<option value="classical">Klasik</option>
				<option value="historical">Historis</option>
				<option value="unspecified">Belum ditentukan</option>
			</select>
		</label>
	</div>
</section>

<section class="mt-8 space-y-4" aria-label="Hasil kamus">
	<h2 class="text-xl font-semibold">
		{#if usingIndex && !exhausted && results.length === 0}
			Belum ada lema yang ditemukan
		{:else}
			{results.length} lema{usingIndex && !exhausted ? ' pertama' : ''}
		{/if}
	</h2>
	<p id="dictionary-status" tabindex="-1" class="text-sm text-muted-foreground" role="status">
		{#if loading}
			Memuat kamus…
		{:else if loadFailed}
			{offline
				? 'Tidak ada koneksi internet, jadi kamus belum bisa dimuat.'
				: 'Kamus belum bisa dimuat.'}
			Untuk sementara hanya lema pilot yang tampil.
			{offline
				? 'Periksa koneksi internet, lalu tekan “Coba lagi”.'
				: 'Tunggu sebentar, lalu tekan “Coba lagi”.'}
		{:else if moreFailed && restartNeeded}
			Hasil berikutnya belum bisa dimuat karena kamus baru saja diperbarui. Tekan “Coba lagi” untuk
			mengulang pencarian dari awal.
		{:else if moreFailed}
			{offline
				? 'Tidak ada koneksi internet, jadi hasil berikutnya belum bisa dimuat.'
				: 'Hasil berikutnya belum bisa dimuat.'}
			{results.length > 0 ? 'Hasil yang sudah tampil tetap ada.' : ''}
			{offline
				? 'Periksa koneksi internet, lalu tekan “Coba lagi”.'
				: 'Tunggu sebentar, lalu tekan “Coba lagi”.'}
		{:else if loadingMore}
			Memuat hasil berikutnya…
		{:else if usingIndex && !exhausted && results.length === 0}
			Pencarian belum selesai. Belum ada hasil di bagian yang sudah diperiksa.
		{:else if usingIndex && !exhausted}
			Menampilkan {results.length} lema. Mungkin masih ada hasil lain.
		{:else if usingIndex}
			Semua hasil sudah ditampilkan.
		{/if}
	</p>
	{#if loadFailed || moreFailed}
		<button type="button" class="min-h-11 rounded-lg border px-4" onclick={retry}>
			Coba lagi
		</button>
	{/if}
	{#if results.length === 0 && !loading && !loadFailed && (!usingIndex || exhausted)}
		<p>
			{usingIndex
				? 'Tidak ada lema yang cocok. Coba kata lain atau hapus filter.'
				: 'Tidak ada dalam pilot ini. Coba kata lain atau hapus filter.'}
		</p>
	{/if}
	{#each results as entry (entry.id)}
		<article
			id={entry.id}
			tabindex="-1"
			class="scroll-mt-24 rounded-xl border bg-card p-5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
		>
			<h3 class="text-xl font-semibold"><ArabicText text={entry.lemma} size="block" /></h3>
			<p class="text-sm text-muted-foreground">
				{labels[entry.pos]} · Draf{entry.bab ? ' · Bab ' + entry.bab.number : ''}
			</p>
			<ol class="mt-4 list-inside list-decimal space-y-2">
				{#each entry.senses as sense (sense.id)}
					<li>
						{sense.glossId}
						<span class="text-sm text-muted-foreground">({registerLabels[sense.register]})</span>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external source -->
						<a href={sense.evidence.url} class="text-sm text-primary underline">Sumber</a>
						<span class="text-sm text-muted-foreground">{sense.evidence.locator}</span>
					</li>
				{/each}
			</ol>
			{#if entry.forms.some((form) => form.origin === 'attested')}
				<h4 class="mt-4 font-medium">Bentuk tercatat</h4>
				<ul class="mt-2 space-y-1">
					{#each entry.forms.filter((form) => form.origin === 'attested') as form (form)}
						<li>
							<ArabicText text={form.ar} /> · {form.kind}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external source -->
							<a href={form.evidence.url} class="text-sm text-primary underline">Sumber</a>
						</li>
					{/each}
				</ul>
			{/if}
			{#if entry.root}
				{@const root = entry.root.ar}
				<h4 class="mt-4 font-medium">
					Keluarga akar <ArabicText text={root} />
				</h4>
				{#if !usingIndex}
					<div class="mt-2 flex flex-wrap gap-2">
						{#each rootFamily(dictionaryPilot, entry) as related (related.id)}
							<button
								type="button"
								class="min-h-11 rounded-lg border px-3"
								onclick={() => {
									pos = 'all';
									register = 'all';
									query = related.lemma;
								}}><ArabicText text={related.lemma} /></button
							>
						{/each}
					</div>
				{:else}
					{@const family = families[rootKey(root)]}
					{#if family?.status === 'ready'}
						{@const others = family.members.filter((member) => member.id !== entry.id)}
						{#if others.length}
							<div class="mt-2 flex flex-wrap gap-2">
								{#each others as related (related.id)}
									<button
										type="button"
										class="min-h-11 rounded-lg border px-3"
										onclick={() => {
											pos = 'all';
											register = 'all';
											query = related.lemma;
										}}><ArabicText text={related.lemma} /></button
									>
								{/each}
							</div>
						{:else}
							<p class="mt-2 text-sm text-muted-foreground">
								Belum ada lema lain dengan akar ini di kamus.
							</p>
						{/if}
					{:else}
						<button
							type="button"
							class="mt-2 min-h-11 rounded-lg border px-3"
							disabled={family?.status === 'loading'}
							onclick={() => showFamily(root)}
						>
							{family?.status === 'loading'
								? 'Memuat keluarga akar…'
								: family?.status === 'failed'
									? 'Gagal memuat keluarga akar. Coba lagi.'
									: 'Tampilkan keluarga akar'}
						</button>
					{/if}
				{/if}
			{/if}
		</article>
	{/each}
	{#if usingIndex && !exhausted && !loadFailed && !restartNeeded}
		<div class="space-y-2">
			{#if budgetReached}
				<p id="dictionary-more-note" class="text-sm text-muted-foreground">
					Pencarian dijeda agar tidak memakai terlalu banyak data. Pencarian belum selesai; tekan
					“Lanjutkan pencarian” untuk meneruskannya.
				</p>
			{/if}
			<button
				type="button"
				class="min-h-11 rounded-lg border px-4"
				disabled={loadingMore}
				aria-describedby={budgetReached ? 'dictionary-more-note' : undefined}
				onclick={loadMore}
			>
				{budgetReached ? 'Lanjutkan pencarian' : 'Muat hasil berikutnya'}
			</button>
		</div>
	{/if}
</section>
