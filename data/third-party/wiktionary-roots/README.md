# Wiktionary root appendix pages (wikitext)

Raw wikitext of the English Wiktionary pages `Appendix:Arabic roots/<root letters separated by spaces>` for the twelve roots of the root-family pilot and the 30 roots of KA-05 wave 1 (docs/plans/keluarga-akar.md, KA-02 and KA-05). Wave 1 was fetched on 1 December 2026 with `bun scripts/build-root-families.ts --roots <roots>`; the pilot pages were not fetched again.

- **Source:** English Wiktionary, <https://en.wiktionary.org/wiki/Appendix:Arabic_roots>. Contributors are credited in each page's history (`action=history`) at the revision below.
- **Licence:** [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (Wikimedia content is also available under GFDL). This folder keeps its own licence and is not covered by the licence of the site code.
- **Revision and checksum of every page:** `manifest.json` (page title, URL, `revisionId`, fetch date, SHA-256 of the stored file). Each `<slug>.wikitext` is the page text exactly as the MediaWiki API (`action=parse&prop=wikitext`) returned it; only a final newline was added.
- **Changes:** none to the stored text. Parsed drafts (`data/roots/wiktionary-drafts.json`) are derived by `scripts/build-root-families.ts` and are not Wiktionary text.
- **Reproduce:** `bun scripts/build-root-families.ts --refresh` fetches again (one request at a time, a pause between requests, User-Agent `arabic-learning-research/1.0`). `--offline` only parses what is stored.

The data are references for drafting. Curated Indonesian explanations are written by the project and cite these pages by title and revision.
