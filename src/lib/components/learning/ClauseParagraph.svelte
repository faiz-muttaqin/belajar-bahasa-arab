<script lang="ts">
	import ArabicText from './ArabicText.svelte';
	import { CLAUSE_SPAN_LABELS, type ClauseSpanKind } from '#lib/content/clause-rules.js';
	import {
		PARAGRAPH_LINK_LABELS,
		paragraphExample,
		paragraphSentenceText,
		type ClauseParagraph
	} from '#lib/content/clause-paragraphs.js';

	/**
	 * G-05: the paragraph grows by one sentence per stage. Every stage is plain HTML (no
	 * JavaScript is needed), so the progression reads the same without hydration. Colour marks
	 * the clause function only; the label is always written next to it. Spans use
	 * `data-paragraph-span` so they do not collide with the card spans (`data-span`) above.
	 */
	let { paragraph }: { paragraph: ClauseParagraph } = $props();

	const spanColors: Record<ClauseSpanKind, string> = {
		main: 'border-chart-2/50 bg-chart-2/10',
		link: 'border-chart-4/50 bg-chart-4/10',
		relative: 'border-chart-1/50 bg-chart-1/10',
		condition: 'border-chart-1/50 bg-chart-1/10',
		result: 'border-chart-3/50 bg-chart-3/10',
		reason: 'border-chart-3/50 bg-chart-3/10',
		contrast: 'border-chart-5/50 bg-chart-5/10',
		circumstance: 'border-chart-3/50 bg-chart-3/10',
		exception: 'border-chart-5/50 bg-chart-5/10',
		specification: 'border-chart-4/50 bg-chart-4/10'
	};

	const sentences = $derived(
		paragraph.sentences.map((sentence, index) => ({
			sentence,
			number: index + 1,
			example: paragraphExample(sentence),
			text: paragraphSentenceText(sentence)
		}))
	);
	const lookup = $derived(new Map(sentences.map((item) => [item.sentence.id, item])));
	const numberOf = (id: string) => lookup.get(id)?.number ?? 0;
</script>

<div class="space-y-8" data-clause-paragraph={paragraph.id}>
	{#each paragraph.stages as stage, stageIndex (stage.id)}
		{@const fresh = lookup.get(stage.sentenceIds.at(-1) ?? '')}
		<section
			data-paragraph-stage={stage.id}
			aria-labelledby="{paragraph.id}-{stage.id}-title"
			class="space-y-4 rounded-2xl border bg-card p-4 sm:p-5"
		>
			<h3 id="{paragraph.id}-{stage.id}-title" class="text-lg font-semibold">{stage.title}</h3>
			<p class="max-w-3xl text-sm">{stage.intro}</p>

			<ol
				class="space-y-2"
				aria-label="Paragraf sejauh ini, {stageIndex + 1} dari {paragraph.stages.length} tahap"
			>
				{#each stage.sentenceIds as id (id)}
					{@const item = lookup.get(id)}
					{#if item}
						<li
							data-paragraph-sentence={id}
							data-paragraph-new={id === stage.sentenceIds.at(-1) ? 'true' : 'false'}
							class="rounded-lg border px-3 py-2 {id === stage.sentenceIds.at(-1)
								? 'border-primary/60 bg-primary/5'
								: 'border-border/70'}"
						>
							<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
								<span class="text-xs font-semibold text-muted-foreground">
									Kalimat {item.number}{id === stage.sentenceIds.at(-1)
										? ' · baru di tahap ini'
										: ''}
								</span>
								<ArabicText text={item.text} size="inline" class="text-xl sm:text-2xl" />
							</div>
							<p class="mt-1 text-sm text-muted-foreground">{item.example.translation}</p>
						</li>
					{/if}
				{/each}
			</ol>

			{#if fresh}
				<div class="space-y-3" data-paragraph-detail={fresh.sentence.id}>
					<p class="text-sm font-semibold">
						Kalimat {fresh.number} dalam paragraf:
						<span class="font-normal">{fresh.sentence.role}</span>
					</p>
					<div
						dir="rtl"
						class="flex min-w-0 flex-wrap items-start justify-start gap-3"
						aria-label="Klausa berlabel pada kalimat {fresh.number}"
					>
						{#each fresh.example.spans as span (stage.id + '-' + span.id)}
							<section
								data-paragraph-span={span.kind}
								class="flex max-w-full min-w-0 flex-col gap-2 rounded-xl border p-3 {spanColors[
									span.kind
								]}"
								aria-label={CLAUSE_SPAN_LABELS[span.kind]}
							>
								<div class="text-start" dir="ltr">
									<p class="text-xs font-semibold">{CLAUSE_SPAN_LABELS[span.kind]}</p>
									<p class="max-w-60 text-xs text-muted-foreground">{span.note}</p>
									{#if fresh.sentence.spanRoles[span.id]}
										<p class="mt-1 max-w-60 text-xs" data-paragraph-span-role>
											<strong>Untuk paragraf:</strong>
											{fresh.sentence.spanRoles[span.id]}
										</p>
									{/if}
								</div>
								<div class="flex min-w-0 flex-wrap justify-start gap-2" dir="rtl">
									{#each span.tokens as token, i (span.id + '-' + i)}
										<div
											class="flex max-w-full min-w-0 flex-col items-center gap-1 rounded-lg border border-border/70 bg-background/80 px-2 py-1 text-center"
										>
											<span lang="ar" dir="rtl" class="text-2xl leading-[2]">{token.arabic}</span>
											<span lang="id" dir="ltr" class="text-xs font-semibold">{token.gloss}</span>
										</div>
									{/each}
								</div>
							</section>
						{/each}
					</div>
					<p class="text-xs text-muted-foreground">
						Warna menandai fungsi klausa; label teks di atas tiap kotak tetap berlaku tanpa warna.
					</p>
				</div>
			{/if}
		</section>
	{/each}

	<section
		data-paragraph-links
		aria-labelledby="{paragraph.id}-links-title"
		class="space-y-3 rounded-2xl border bg-card p-4 sm:p-5"
	>
		<h3 id="{paragraph.id}-links-title" class="text-lg font-semibold">
			Hubungan antarkalimat dalam paragraf
		</h3>
		<p class="max-w-3xl text-sm text-muted-foreground">
			Setiap garis di bawah menghubungkan kata pada kalimat yang lebih akhir dengan kata di kalimat
			yang lebih awal. Kata yang sama bisa berperan lain pada kalimat lain.
		</p>
		<ul class="space-y-3">
			{#each paragraph.links as item, index (index)}
				<li
					data-paragraph-link={item.kind}
					class="space-y-1 rounded-xl border p-3 {spanColors[
						item.kind === 'topic' ? 'main' : item.kind === 'athaf' ? 'link' : item.kind
					]}"
				>
					<div class="flex flex-wrap items-center gap-x-3 gap-y-1">
						<span class="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">
							{PARAGRAPH_LINK_LABELS[item.kind]}
						</span>
						<span class="text-sm font-semibold">{item.label}</span>
						<span class="text-sm">
							Kalimat {numberOf(item.from)}
							<ArabicText text={item.fromWord} class="text-lg" />
							<span aria-hidden="true">→</span>
							<span class="sr-only">merujuk ke</span>
							kalimat {numberOf(item.to)}
							<ArabicText text={item.toWord} class="text-lg" />
						</span>
					</div>
					<p class="text-sm">{item.note}</p>
				</li>
			{/each}
		</ul>
	</section>

	<p class="max-w-3xl border-s-4 border-primary ps-4 text-sm">
		<strong>Batas paragraf:</strong>
		{paragraph.limits}
	</p>
</div>
