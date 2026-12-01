import { evidenceItems, kaidahComposePractice } from '#lib/content/lessons/index.js';
import { composeOrderItems, composeParagraphItems } from '#lib/content/kaidah-registry.js';

export function load() {
	const evidence = new Map(kaidahComposePractice.map((entry) => [entry.itemId, entry]));
	const withEvidence = <T extends { id: string }>(item: T) => {
		const found = evidence.get(item.id);
		if (!found) throw new Error(`No evidence item for ${item.id}`);
		return {
			item,
			evidence: {
				itemId: found.itemId,
				lessonId: found.lessonId,
				contentRevision: found.contentRevision,
				competencyIds: found.competencyIds,
				skill: found.skill
			}
		};
	};
	return {
		evidenceItems,
		order: composeOrderItems().map(withEvidence),
		paragraph: composeParagraphItems().map(withEvidence)
	};
}
