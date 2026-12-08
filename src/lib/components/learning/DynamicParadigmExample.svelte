<script lang="ts">
	import { onMount } from 'svelte';
	import ArabicText from './ArabicText.svelte';
	import MixedText from './MixedText.svelte';
	import {
		agentToggle,
		composeParadigmExample,
		initialParadigmState,
		personOptions,
		previewChange,
		slotCandidates,
		tenseOptions,
		validateParadigmState,
		voiceOptions,
		type AxisOption,
		type ParadigmAxis,
		type ParadigmSlot,
		type ParadigmState
	} from '#lib/domain/grammar/paradigm-example.js';
	import { paradigmVerbs, personKeys, tenseKeys } from '#lib/domain/grammar/verb-paradigms.js';
	import { normalizeArabicSearch } from '#lib/domain/sharaf/lexicon.js';
	import { choiceNotes, contentRevisionOf } from '#lib/progress/dynamic-choices.js';
	import { choiceStorage, useSlotChoice } from '#lib/progress/dynamic-choices.svelte.js';

	const slotLabels: Record<ParadigmSlot, string> = {
		verb: 'Fi‘il · pilih kata kerja',
		agent: 'Fā‘il · pelaku isim',
		object: 'Objek atau nā’ib al-fā‘il'
	};

	let selection: ParadigmState = $state({ ...initialParadigmState });
	let activeSlot: ParadigmSlot = $state('verb');
	let query = $state('');
	let hydrated = $state(false);
	let notice = $state('');
	let pickerDialog: HTMLDialogElement;
	let previousTrigger: HTMLButtonElement | undefined;

	let example = $derived(composeParadigmExample(selection));
	let sources = $derived([...new Set(example.evidence.flatMap((item) => item.sourceUrls))]);
	const sourceLabel = (url: string) => {
		try {
			const page = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '');
			return new URL(url).hostname + ': ' + page;
		} catch {
			return url;
		}
	};
	let persons = $derived(personOptions(selection));
	let tenses = $derived(tenseOptions(selection));
	let voices = $derived(voiceOptions(selection));
	let toggle = $derived(agentToggle(selection));
	let candidates = $derived(
		slotCandidates(selection, activeSlot).filter(
			(item) =>
				!normalizeArabicSearch(query) ||
				[item.arabic, item.gloss, item.detail].some((text) =>
					normalizeArabicSearch(text).includes(normalizeArabicSearch(query))
				)
		)
	);
	let refused = $derived(
		[
			{ title: 'Pelaku (ḍamīr)', options: persons },
			{ title: 'Bentuk fi‘il', options: tenses },
			{ title: 'Aktif atau pasif', options: voices }
		]
			.map((group) => ({ ...group, options: group.options.filter((item) => !item.allowed) }))
			.filter((group) => group.options.length)
	);

	const storedKeys = ['verb', 'voice', 'tense', 'person', 'agent', 'object'] as const;
	const persisted = useSlotChoice({
		id: () => 'g06-paradigm',
		revision: () =>
			contentRevisionOf({ initial: initialParadigmState, verbs: paradigmVerbs.map((v) => v.id) })
	});

	function persist() {
		const stored = Object.fromEntries(storedKeys.map((key) => [key, selection[key] || 'none']));
		void persisted.save(stored).then((warning) => {
			if (warning) notice = notice + ' ' + warning;
		});
	}

	/** Fail closed: a saved state is used only if it is a complete, valid state today. */
	function restorable(stored: Record<string, string>): ParadigmState | undefined {
		if (Object.keys(stored).some((key) => !storedKeys.includes(key as never))) return undefined;
		const candidate = { ...initialParadigmState, ...stored } as Record<string, string>;
		if (candidate.agent === 'none') candidate.agent = '';
		// Check every axis before validating: a hand-edited or newer record must not throw.
		if (
			!['active', 'passive'].includes(candidate.voice ?? '') ||
			!(tenseKeys as readonly string[]).includes(candidate.tense ?? '') ||
			!(personKeys as readonly string[]).includes(candidate.person ?? '')
		)
			return undefined;
		const state = candidate as unknown as ParadigmState;
		try {
			return validateParadigmState(state).valid ? state : undefined;
		} catch {
			return undefined;
		}
	}

	onMount(() => {
		hydrated = true;
		void persisted.read().then(async (record) => {
			if (!record) return;
			const restored = restorable(record.selection);
			if (!restored) {
				notice = choiceNotes.frameGone;
				await persisted.discard();
				return;
			}
			selection = restored;
			notice = choiceNotes.restored;
		});
	});

	function apply(key: ParadigmAxis, value: string) {
		const result = previewChange(selection, key, value);
		if (!result.allowed) {
			notice = result.reasons.join(' ');
			return;
		}
		selection = result.state;
		notice = result.notices.length
			? result.notices.join(' ')
			: 'Contoh diperbarui. Perhatikan bentuk fi‘il dan arti kalimat.';
		persist();
	}

	function toggleAgent() {
		if (!toggle.allowed) {
			notice = toggle.reasons.join(' ');
			return;
		}
		selection = toggle.state;
		notice = toggle.notices.length
			? toggle.notices.join(' ')
			: selection.agent
				? 'Pelaku disebut sebagai isim.'
				: 'Pelaku kembali berupa ḍamīr.';
		persist();
	}

	function openPicker(slot: ParadigmSlot, event: MouseEvent) {
		activeSlot = slot;
		query = '';
		previousTrigger =
			event.currentTarget instanceof HTMLButtonElement ? event.currentTarget : undefined;
		pickerDialog.showModal();
	}

	function choose(id: string) {
		apply(activeSlot, id);
		pickerDialog.close();
	}

	function reset() {
		selection = { ...initialParadigmState };
		notice = 'Contoh dikembalikan ke bentuk awal.';
		void persisted.discard();
	}

	const optionLabel = (item: AxisOption) =>
		item.allowed ? item.label : item.label + ' · belum tersedia';
</script>

<section
	class="min-w-0 space-y-4 rounded-2xl border bg-card p-4 sm:p-6"
	aria-label="Tashrif interaktif: pelaku, bentuk dan aktif atau pasif"
	data-paradigm-card
>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div>
			<h3 class="font-semibold">Kalimat verbal · pelaku, bentuk fi‘il dan aktif atau pasif</h3>
			<p class="text-sm text-muted-foreground">
				Bentuk fi‘il diambil dari tabel konjugasi yang tercatat untuk tiap ḍamīr, termasuk fi‘il
				mu‘tal dan pasif.
			</p>
		</div>
		{#if hydrated}
			<button
				type="button"
				onclick={reset}
				class="min-h-11 rounded-lg border px-3 text-sm font-semibold hover:bg-secondary"
				>Reset</button
			>
		{/if}
	</div>

	{#if hydrated}
		<div class="grid min-w-0 gap-3 rounded-xl border bg-secondary/45 p-3 sm:grid-cols-3">
			{#each [{ key: 'person', title: 'Pelaku (ḍamīr)', value: selection.person, options: persons }, { key: 'tense', title: 'Bentuk fi‘il', value: selection.tense, options: tenses }, { key: 'voice', title: 'Aktif atau pasif', value: selection.voice, options: voices }] as const as control (control.key)}
				<label class="block min-w-0 space-y-1">
					<span class="text-sm font-semibold">{control.title}</span>
					<select
						aria-label={control.title}
						value={control.value}
						onchange={(event) => apply(control.key, event.currentTarget.value)}
						class="min-h-12 w-full min-w-0 rounded-lg border bg-background px-3 text-sm"
					>
						{#each control.options as item (item.value)}
							<option value={item.value} disabled={!item.allowed}>{optionLabel(item)}</option>
						{/each}
					</select>
				</label>
			{/each}
		</div>
		<div class="flex flex-wrap items-center gap-3">
			<button
				type="button"
				onclick={toggleAgent}
				disabled={!toggle.allowed}
				data-agent-toggle
				class="min-h-11 rounded-lg border px-3 text-sm font-semibold enabled:hover:bg-secondary disabled:opacity-60"
			>
				{selection.agent ? 'Pakai ḍamīr saja' : 'Sebut pelaku sebagai isim'}
			</button>
			{#if !toggle.allowed}
				<span class="text-xs text-muted-foreground" data-agent-reason
					><MixedText text={toggle.reasons[0] ?? ''} /></span
				>
			{/if}
		</div>
		<details class="rounded-xl border bg-background p-3 text-sm" data-refusals>
			<summary class="min-h-11 cursor-pointer font-semibold">
				Mengapa sebagian pilihan belum tersedia
			</summary>
			<p class="mt-2 text-xs text-muted-foreground">
				Sebagian pilihan nonaktif karena kaidah (alasannya disebut), sebagian lagi hanya karena
				bentuknya belum tercatat atau pasangannya belum dikurasi untuk contoh ini.
			</p>
			{#each refused as group (group.title)}
				<h4 class="mt-3 font-semibold">{group.title}</h4>
				<ul class="mt-1 list-disc space-y-1 ps-5">
					{#each group.options as item (item.value)}
						<li data-refused={item.value}>
							<span class="font-medium"><MixedText text={item.label} /></span>: <MixedText
								text={item.reasons[0] ?? ''}
							/>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="mt-2">Semua pilihan tersedia pada contoh ini.</p>
			{/each}
		</details>
	{/if}

	<figure class="space-y-4">
		<div
			dir="rtl"
			class="flex min-w-0 flex-wrap justify-start gap-3"
			aria-label="Kalimat Arab dengan glos"
		>
			{#each example.tokens as token (token.slot)}
				<div
					class="flex max-w-full min-w-0 flex-col items-center gap-1 rounded-xl border bg-secondary/45 p-3 text-center"
					data-slot={token.slot}
				>
					<span lang="ar" dir="rtl" class="text-3xl leading-[1.9]">{token.arabic}</span>
					<span lang="id" dir="ltr" class="text-sm font-semibold">{token.gloss}</span>
					<span lang="id" dir="ltr" class="text-xs text-muted-foreground">{token.role}</span>
					<span lang="id" dir="ltr" class="max-w-52 text-xs break-words text-muted-foreground"
						><MixedText text={token.marker} /></span
					>
					{#if token.tableForm}
						<span lang="id" dir="ltr" class="text-xs text-muted-foreground" data-table-form
							>Bentuk tabel: <ArabicText text={token.tableForm} /></span
						>
					{/if}
					{#if hydrated && token.slot !== 'operator'}
						<button
							type="button"
							class="mt-2 min-h-11 rounded-lg border border-primary/40 bg-background px-3 text-xs font-semibold text-primary hover:bg-accent"
							aria-label="Ganti {slotLabels[token.slot]}"
							onclick={(event) => openPicker(token.slot as ParadigmSlot, event)}
						>
							Ganti kata
						</button>
					{/if}
				</div>
			{/each}
		</div>
		<figcaption class="border-t pt-3">
			<p class="font-semibold" data-translation>{example.translation}</p>
			<p class="mt-2 text-sm text-muted-foreground"><MixedText text={example.explanation} /></p>
			<p class="mt-2 text-xs text-muted-foreground" data-sources>
				Sumber bentuk fi‘il: sel tabel konjugasi Wiktionary (lisensi CC BY-SA 4.0 dan GFDL), diambil
				lewat MediaWiki API. Kata benda: kata contoh proyek. Semua masih draf.
				{#each sources as url, index (url)}
					{index === 0
						? ''
						: ' · '}<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external lexical source -->
					<a
						href={url}
						target="_blank"
						rel="noopener noreferrer"
						class="underline hover:text-foreground">{sourceLabel(url)}</a
					>
				{/each}
			</p>
		</figcaption>
	</figure>

	{#if hydrated}
		<p aria-live="polite" class="min-h-5 text-sm text-muted-foreground" data-notice>
			<MixedText text={notice} />
		</p>
	{:else}
		<p class="text-xs text-muted-foreground">
			Contoh awal: māḍī, orang ketiga laki-laki, aktif. Pemilih muncul setelah halaman siap.
		</p>
	{/if}

	<dialog
		bind:this={pickerDialog}
		onclose={() => previousTrigger?.focus()}
		onkeydown={(event) => {
			// Search inputs may consume Escape to clear their value. Close the modal regardless.
			if (event.key === 'Escape') {
				event.preventDefault();
				pickerDialog.close();
			}
		}}
		class="w-[min(92vw,38rem)] max-w-none rounded-2xl border bg-card p-0 text-foreground shadow-xl backdrop:bg-black/60"
		aria-label="Cari pengganti kata"
	>
		<div class="max-h-[85dvh] space-y-4 overflow-y-auto p-5 sm:p-6">
			<div class="flex items-start justify-between gap-3">
				<div>
					<h4 class="text-lg font-semibold">Pilih kata pengganti</h4>
					<p class="text-sm text-muted-foreground">{slotLabels[activeSlot]}</p>
				</div>
				<form method="dialog">
					<button type="submit" class="min-h-11 rounded-lg border px-3 text-sm">Tutup</button>
				</form>
			</div>
			<label class="block space-y-2">
				<span class="text-sm font-semibold">Cari Arab, tanpa harakat, atau arti Indonesia</span>
				<input
					type="search"
					bind:value={query}
					placeholder="Contoh: بنى, rumah, menulis"
					class="min-h-12 w-full rounded-xl border bg-background px-3 text-foreground"
					autocomplete="off"
				/>
			</label>
			<ul class="max-h-72 space-y-2 overflow-y-auto" aria-label="Hasil pilihan">
				{#each candidates as item (item.id)}
					<li class="rounded-xl border bg-background p-2">
						<button
							type="button"
							disabled={!item.allowed}
							class="flex min-h-16 w-full flex-wrap items-center justify-between gap-3 rounded-lg px-2 py-2 text-start enabled:hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-65"
							data-choice={item.allowed ? item.id : undefined}
							data-blocked={item.allowed ? undefined : item.id}
							onclick={() => choose(item.id)}
						>
							<span class="flex flex-col items-start">
								<span lang="ar" dir="rtl" class="text-2xl leading-[1.8]">{item.arabic}</span>
								<span class="text-sm font-medium">{item.gloss}</span>
							</span>
							<span class="max-w-44 text-xs text-muted-foreground">{item.detail}</span>
						</button>
						<p class="px-2 text-xs" data-reason={item.id}>
							<MixedText
								text={item.allowed
									? 'Bisa digunakan pada contoh ini.'
									: 'Belum bisa dipilih: ' + item.reasons.join(' ')}
							/>
						</p>
						<p class="px-2 text-xs text-muted-foreground">
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external lexical source -->
							<a
								href={item.evidence.sourceUrls[0]}
								target="_blank"
								rel="noopener noreferrer"
								class="underline hover:text-foreground">Rujukan</a
							>
						</p>
						<p class="px-2 text-xs text-muted-foreground">
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external lexical source -->
							<a
								href={item.evidence.sourceUrls[0]}
								target="_blank"
								rel="noopener noreferrer"
								class="underline hover:text-foreground">Rujukan</a
							>
						</p>
						<p class="px-2 pb-1 text-xs text-muted-foreground">
							Bentuk contoh · draft (belum ditashih guru bahasa Arab)
						</p>
					</li>
				{:else}
					<li class="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
						Tidak ada kata yang cocok dengan pencarian ini.
					</li>
				{/each}
			</ul>
			<p class="text-xs text-muted-foreground" data-choice-storage={choiceStorage.status}>
				{#if choiceStorage.status === 'unavailable'}
					Pilihan tidak disimpan karena penyimpanan browser tidak tersedia, misalnya dalam mode
					privat. Pilihan hilang saat halaman dimuat ulang.
				{:else}
					Pilihan disimpan di perangkat ini dan dipulihkan saat Anda membuka halaman ini lagi.
					Gunakan Reset untuk kembali ke contoh awal.
				{/if}
			</p>
		</div>
	</dialog>
</section>
