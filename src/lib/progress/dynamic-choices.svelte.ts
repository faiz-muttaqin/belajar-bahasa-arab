import {
	choiceNotes,
	frameSelectionKey,
	restoreFrameChoice,
	type DynamicChoice
} from './dynamic-choices.js';
import { deleteDynamicChoice, readDynamicChoices, saveDynamicChoice } from './storage.js';

/**
 * Shared by every card on a page. `unavailable` means IndexedDB refused (private mode,
 * blocked storage): cards keep working in memory and say once that choices are not saved.
 */
export const choiceStorage = $state<{ status: 'unknown' | 'saved' | 'unavailable' }>({
	status: 'unknown'
});

let loaded: Promise<Map<string, DynamicChoice> | undefined> | undefined;

/** One read serves all cards on the page; a failure is remembered for this page view. */
function loadChoices() {
	loaded ??= readDynamicChoices().then(
		(rows) => {
			choiceStorage.status = 'saved';
			return new Map(rows.map((row) => [row.cardId, row]));
		},
		() => {
			choiceStorage.status = 'unavailable';
			return undefined;
		}
	);
	return loaded;
}

async function write(action: (cache: Map<string, DynamicChoice>) => Promise<void>) {
	const cache = await loadChoices();
	try {
		// Without a readable store there is nothing safe to write to either.
		if (!cache) throw new Error('unavailable');
		await action(cache);
		choiceStorage.status = 'saved';
		return true;
	} catch {
		choiceStorage.status = 'unavailable';
		return false;
	}
}

/** Test seam: forget what this page view already read. */
export function resetChoiceCache() {
	loaded = undefined;
	choiceStorage.status = 'unknown';
}

/** Persistence for one D-05 card that swaps a whole frame. */
export function useFrameChoice(card: {
	id: () => string;
	revision: () => number;
	originalId: () => string;
}) {
	return {
		/** Returns the frame to show and a note, or an empty result when nothing was stored. */
		async restore(frameExists: (id: string) => boolean) {
			const cache = await loadChoices();
			if (!cache) return { note: '', frameId: undefined as string | undefined };
			const found = cache.get(card.id());
			const result = restoreFrameChoice(found, card.revision(), card.originalId(), frameExists);
			if (result.discard) void this.clear();
			return { note: result.note, frameId: result.frameId };
		},
		/** Resolves to a sentence for the learner when the choice could not be saved. */
		async save(frameId: string) {
			if (frameId === card.originalId()) {
				await this.clear();
				return '';
			}
			const choice: DynamicChoice = {
				cardId: card.id(),
				contentRevision: card.revision(),
				selection: { [frameSelectionKey]: frameId },
				at: Date.now()
			};
			const saved = await write(async (cache) => {
				await saveDynamicChoice(choice);
				cache.set(choice.cardId, choice);
			});
			return saved ? '' : choiceNotes.notSaved;
		},
		async clear() {
			const cache = await loadChoices();
			if (!cache?.has(card.id())) return;
			await write(async (map) => {
				await deleteDynamicChoice(card.id());
				map.delete(card.id());
			});
		}
	};
}

/** Persistence for the G-06 builder, which keeps one id per slot. */
export function useSlotChoice(card: { id: () => string; revision: () => number }) {
	return {
		async read() {
			const cache = await loadChoices();
			const found = cache?.get(card.id());
			return found && found.contentRevision === card.revision() ? found : undefined;
		},
		async discard() {
			const cache = await loadChoices();
			if (!cache?.has(card.id())) return;
			await write(async (map) => {
				await deleteDynamicChoice(card.id());
				map.delete(card.id());
			});
		},
		async save(selection: Record<string, string>) {
			const choice: DynamicChoice = {
				cardId: card.id(),
				contentRevision: card.revision(),
				selection,
				at: Date.now()
			};
			const saved = await write(async (cache) => {
				await saveDynamicChoice(choice);
				cache.set(choice.cardId, choice);
			});
			return saved ? '' : choiceNotes.notSaved;
		}
	};
}
