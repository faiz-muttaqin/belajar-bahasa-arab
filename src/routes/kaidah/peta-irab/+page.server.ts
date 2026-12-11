import { irabMapGroups } from '#lib/content/irab-map.js';
import { kaidahIndex } from '#lib/content/kaidah-registry.js';

/** Resolves each kaidah ID of the i‘rab map to its title and its section, at build time. */
export function load() {
	return {
		groups: irabMapGroups.map((group) => ({
			...group,
			items: group.items.map((item) => ({
				...item,
				links: item.kaidah.map((id) => {
					const entry = kaidahIndex.get(id);
					if (!entry) throw new Error(`Peta i‘rab: kaidah tidak dikenal ${id}`);
					return { id, title: entry.title, page: entry.page, anchor: entry.anchor };
				})
			}))
		}))
	};
}
