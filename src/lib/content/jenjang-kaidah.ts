/**
 * KB-01: kaidah per jenjang untuk `/kaidah/`. Daftar kaidah tidak dibuat ulang di sini: semuanya
 * berasal dari registry G-06 (`kaidah-registry.ts`), dan hanya jenjangnya yang ditambahkan.
 * Modul berat; dipanggil dari `+page.server.ts` dan uji, tidak dari komponen.
 *
 * Kaidah tanpa jenjang membuat build gagal (dan uji unit): ini disengaja agar kaidah baru tidak
 * terbit tanpa jenjang. Tambahkan satu baris di `kaidahLevels`.
 */
import { kaidahEntries } from './kaidah-registry.js';
import type { KaidahPage } from './kaidah-competencies.js';
import { kaidahLevels, mappingNotes } from './jenjang-map.js';
import { levelIds, type LevelId } from './jenjang.js';

export type KaidahRef = {
	id: string;
	title: string;
	stage: 'g01' | 'g02' | 'g03' | 'g04' | 'g05';
	page: KaidahPage;
	anchor: string;
};

/** Judul di modul aturan memakai tanda pisah untuk rentang; di daftar jenjang ditulis dengan kata. */
const plainTitle = (title: string) =>
	title.replace(/(\d)–(\d)/gu, '$1 sampai $2').replaceAll('–', ' dan ');

export const kaidahRefs: readonly KaidahRef[] = kaidahEntries.map((entry) => ({
	id: entry.id,
	title: plainTitle(entry.title),
	stage: entry.stage,
	page: entry.page,
	anchor: entry.anchor
}));

export type KaidahLevelItem = KaidahRef & { level: LevelId; note?: string };
export type KaidahLevelGroup = { level: LevelId; items: readonly KaidahLevelItem[] };

/** Kaidah dikelompokkan per jenjang, urut jenjang lalu urutan registry. Jenjang kosong dilewati. */
export function kaidahByLevel(): KaidahLevelGroup[] {
	const withLevel = kaidahRefs.map((ref): KaidahLevelItem => {
		const level = kaidahLevels[ref.id];
		if (!level) throw new Error(`Kaidah tanpa jenjang: ${ref.id}`);
		const note = mappingNotes[ref.id];
		return { ...ref, level, ...(note ? { note } : {}) };
	});
	return levelIds
		.map((level) => ({ level, items: withLevel.filter((item) => item.level === level) }))
		.filter((group) => group.items.length > 0);
}
