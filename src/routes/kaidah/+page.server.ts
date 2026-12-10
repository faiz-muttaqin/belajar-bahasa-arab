import { kaidahByLevel } from '#lib/content/jenjang-kaidah.js';

export function load() {
	return { kaidahLevels: kaidahByLevel() };
}
