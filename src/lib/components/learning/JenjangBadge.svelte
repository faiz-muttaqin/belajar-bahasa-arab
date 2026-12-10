<script lang="ts">
	import { resolve } from '$app/paths';
	import { levelLabel, type LevelId } from '#lib/content/jenjang.js';

	/** Label “Jenjang Lx” sebagai tautan ke ringkasan jenjang di `/belajar/`. HTML statis. */
	let { level, class: className }: { level: LevelId; class?: string } = $props();
</script>

<a
	href={resolve(`belajar/#jenjang-${level.toLowerCase()}`)}
	class="inline-flex min-h-11 items-center rounded-full border bg-secondary px-3 text-sm font-semibold text-primary underline-offset-4 hover:underline {className ??
		''}"
	data-jenjang={level}>{levelLabel(level)}</a
>
