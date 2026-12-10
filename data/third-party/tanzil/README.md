# Tanzil Quran text (cited ayat only)

- Source: `tanzil-uthmani` in `data/sources/registry.json`: Tanzil Quran Text (Uthmani, version 1.1), <https://tanzil.net/>.
- Licence: Creative Commons Attribution 3.0. Terms of use (kept in `quran.json` under `copyright`): copy and distribute verbatim only, **changing the text is not allowed**; the source (Tanzil Project) must be clearly indicated with a link to tanzil.net; the copyright notice stays with every copy.
- Content: `quran.json` holds only the ayat cited by `src/lib/content/doa-dzikir.ts` (Surah 112, 113, 114), unchanged. Tanzil prints the basmala in front of ayah 1; the validator strips it only when comparing.
- Regenerate: `bun scripts/build-dalil-sources.ts`.
- Used for: DZ-01/DZ-02. The page `/doa/` shows the attribution and the link to tanzil.net. Draft; awaits ustadz review.
