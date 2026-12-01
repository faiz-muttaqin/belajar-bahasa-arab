import type { EvidenceOutcome, LearningAttempt } from '#lib/domain/roadmap/evidence.js';

/**
 * G-06: the newest recall answer per item, for the "Terakhir" label on the kaidah list.
 * Attempts stay immutable; this only reads them.
 */
export function lastOutcomes(
	attempts: readonly LearningAttempt[]
): ReadonlyMap<string, Extract<EvidenceOutcome, 'correct' | 'incorrect'>> {
	const newest = new Map<string, LearningAttempt>();
	for (const attempt of attempts) {
		if (attempt.skill !== 'recall' || attempt.outcome === 'dont_know') continue;
		const current = newest.get(attempt.itemId);
		if (!current || attempt.at > current.at) newest.set(attempt.itemId, attempt);
	}
	return new Map(
		[...newest].map(([id, attempt]) => [id, attempt.outcome as 'correct' | 'incorrect'])
	);
}
