# Wiktionary root appendix pages (wikitext)

Raw wikitext of the English Wiktionary pages `Appendix:Arabic roots/<root letters separated by spaces>` for the twelve roots of the root-family pilot, the 30 roots of KA-05 wave 1 and 20 roots of KA-05 wave 2 (docs/plans/keluarga-akar.md, KA-02 and KA-05): 62 pages. Wave 1 was fetched on 1 December 2026 and wave 2 on 4 December 2026 with `bun scripts/build-root-families.ts --roots <roots>`; pages already stored were not fetched again.

Twelve roots of wave 2 have no appendix page on Wiktionary (they rest on Lane's article and the other sources), so nothing is stored for them here. For four of them whose Lane article is too short to carry the words that the lessons use (موه، قلم، وظف، نظف) `lemmas/<slug>-<n>.wikitext` holds the main-namespace Wiktionary entries of 14 single words (`ماء`, `مياه`, `موه`; `قلم`, `مقلمة`, `تقليم`; `وظيفة`, `موظف`, `توظيف`, `وظف`; `نظيف`, `نظافة`, `تنظيف`, `نظف`), fetched on 4 December 2026 in the same way and under the same licence. They are cited as `Wiktionary, entri <title>, rev. <revision>`.

- **Source:** English Wiktionary, <https://en.wiktionary.org/wiki/Appendix:Arabic_roots>. Contributors are credited in each page's history (`action=history`) at the revision below.
- **Licence:** [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (Wikimedia content is also available under GFDL). This folder keeps its own licence and is not covered by the licence of the site code.
- **Revision and checksum of every page:** `manifest.json` (page title, URL, `revisionId`, fetch date, SHA-256 of the stored file; entries of single words under `lemmas`). Each `<slug>.wikitext` and `lemmas/<slug>-<n>.wikitext` is the page text exactly as the MediaWiki API (`action=parse&prop=wikitext`) returned it; only a final newline was added.
- **Changes:** none to the stored text. Parsed drafts (`data/roots/wiktionary-drafts.json`) are derived by `scripts/build-root-families.ts` and are not Wiktionary text.
- **Reproduce:** `bun scripts/build-root-families.ts --refresh` fetches again (one request at a time, a pause between requests, User-Agent `arabic-learning-research/1.0`). `--offline` only parses what is stored.

The data are references for drafting. Curated Indonesian explanations are written by the project and cite these pages by title and revision.
