/**
 * D-06: which example a learner picked on a dynamic-example card.
 *
 * A choice is a UI convenience, not learning evidence: it lives in its own store in the
 * existing progress database and is not part of the JSON backup. Practice answers stay in
 * `attempts` (see answers.ts).
 */
export type DynamicChoice = {
	/** Stable per card, for example `sentence-g04-nominal-1`. */
	cardId: string;
	/** Hash of the original card, so a rewritten card never restores a stale choice. */
	contentRevision: number;
	/** Frame id for D-05 cards (`{ frame }`), or one id per slot for the G-06 builder. */
	selection: Record<string, string>;
	at: number;
};

export const frameSelectionKey = 'frame';

const cardIdPattern = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
const selectionKeyPattern = /^[A-Za-z][A-Za-z0-9]{0,31}$/;

export function isDynamicChoice(value: unknown): value is DynamicChoice {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	const { cardId, contentRevision, selection, at } = value as Record<string, unknown>;
	if (typeof cardId !== 'string' || !cardIdPattern.test(cardId)) return false;
	if (!Number.isSafeInteger(contentRevision) || (contentRevision as number) <= 0) return false;
	if (!Number.isSafeInteger(at) || (at as number) <= 0) return false;
	if (!selection || typeof selection !== 'object' || Array.isArray(selection)) return false;
	const entries = Object.entries(selection);
	return (
		entries.length > 0 &&
		entries.length <= 8 &&
		entries.every(
			([key, id]) =>
				selectionKeyPattern.test(key) && typeof id === 'string' && id.length > 0 && id.length <= 200
		)
	);
}

/** Last write wins; equal timestamps keep the stored record so retries stay idempotent. */
export function newerChoice(current: DynamicChoice | undefined, incoming: DynamicChoice) {
	return current && current.at >= incoming.at ? current : incoming;
}

/**
 * FNV-1a over the JSON of the original card: a positive 31-bit revision that changes only
 * when the curriculum card itself changes, without anyone having to remember to bump it.
 */
export function contentRevisionOf(card: unknown): number {
	const text = JSON.stringify(card) ?? '';
	let hash = 0x811c9dc5;
	for (let index = 0; index < text.length; index++) {
		hash ^= text.charCodeAt(index);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0) & 0x7fffffff || 1;
}

export const choiceNotes = {
	restored: 'Pilihan Anda sebelumnya dipulihkan. Gunakan Reset untuk kembali ke contoh awal.',
	frameGone: 'Pilihan sebelumnya sudah tidak tersedia, jadi contoh awal ditampilkan.',
	cardChanged:
		'Contoh ini sudah diperbarui sejak pilihan terakhir Anda, jadi contoh awal ditampilkan.',
	notSaved:
		'Pilihan tidak disimpan karena penyimpanan browser tidak tersedia, misalnya dalam mode privat. Pilihan hilang saat halaman dimuat ulang.'
} as const;

export type Restored = {
	/** Frame to show; undefined means show the original card. */
	frameId?: string;
	/** Short note for the learner; empty when nothing was stored. */
	note: string;
	/** True when the stored record cannot be used and should be removed. */
	discard: boolean;
};

/** Fail closed: restore only a frame that still exists on a card whose content is unchanged. */
export function restoreFrameChoice(
	record: DynamicChoice | undefined,
	revision: number,
	originalId: string,
	frameExists: (id: string) => boolean
): Restored {
	if (!record) return { note: '', discard: false };
	if (record.contentRevision !== revision) return { note: choiceNotes.cardChanged, discard: true };
	const frameId = record.selection[frameSelectionKey];
	if (frameId === originalId) return { note: '', discard: true };
	if (!frameId || !frameExists(frameId)) return { note: choiceNotes.frameGone, discard: true };
	return { frameId, note: choiceNotes.restored, discard: false };
}
