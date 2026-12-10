import {
	isRootCard,
	isRootMap,
	isRootSearchRows,
	normalizeRoot,
	ROOT_MAP_PATH,
	ROOT_SEARCH_PATH,
	rootCardPath,
	type RootCard,
	type RootMap,
	type RootSearchRow
} from '#lib/domain/roots/card-data.js';

export type RootAssetReader = (path: string) => Promise<unknown>;

/**
 * Reads the compact root assets on demand. Successful reads are cached for the page's life, a
 * failed one is not, so the next card or search tries again. A root that is not curated costs
 * nothing: the map is read once and no card file is requested for it, so there is no 404.
 */
export function createRootCardLoader(read: RootAssetReader) {
	let mapPromise: Promise<RootMap> | undefined;
	let searchPromise: Promise<RootSearchRow[]> | undefined;
	const cards = new Map<string, Promise<RootCard>>();

	function getMap() {
		mapPromise ??= read(ROOT_MAP_PATH)
			.then((raw) => {
				if (!isRootMap(raw)) throw new Error('Invalid root map');
				return raw;
			})
			.catch((error: unknown) => {
				mapPromise = undefined;
				throw error;
			});
		return mapPromise;
	}

	return {
		/** Whether the root is curated. Reads only the map, never a card file. */
		async isCurated(root: string | undefined): Promise<boolean> {
			const key = root ? normalizeRoot(root) : '';
			return !!key && Object.hasOwn((await getMap()).roots, key);
		},

		/** The card data of a curated root, or `undefined` when the root is not curated. */
		async cardFor(root: string | undefined): Promise<RootCard | undefined> {
			const key = root ? normalizeRoot(root) : '';
			if (!key) return undefined;
			const { roots } = await getMap();
			if (!Object.hasOwn(roots, key)) return undefined;
			const slug = roots[key]!;
			let pending = cards.get(slug);
			if (!pending) {
				pending = read(rootCardPath(slug))
					.then((raw) => {
						if (!isRootCard(raw) || raw.slug !== slug) throw new Error('Invalid root card');
						return raw;
					})
					.catch((error: unknown) => {
						cards.delete(slug);
						throw error;
					});
				cards.set(slug, pending);
			}
			return pending;
		},

		/** One row per curated root, for /cari/. */
		searchRows(): Promise<RootSearchRow[]> {
			searchPromise ??= read(ROOT_SEARCH_PATH)
				.then((raw) => {
					if (!isRootSearchRows(raw)) throw new Error('Invalid root search index');
					return raw.rows;
				})
				.catch((error: unknown) => {
					searchPromise = undefined;
					throw error;
				});
			return searchPromise;
		}
	};
}
