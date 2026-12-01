import { evidenceItems, kaidahRecallPractice, lessonsFor } from '#lib/content/lessons/index.js';
import { kaidahViews } from '#lib/content/kaidah-registry.js';

export function load() {
	const lessons = [...lessonsFor('belajar'), ...lessonsFor('iqra')];
	return { evidenceItems, kaidah: kaidahViews(lessons, kaidahRecallPractice) };
}
