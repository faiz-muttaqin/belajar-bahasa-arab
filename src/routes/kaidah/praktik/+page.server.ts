import { evidenceItems, g06ReadingEvidence } from '#lib/content/lessons/index.js';

export function load() {
	return { evidenceItems, readingEvidence: g06ReadingEvidence };
}
