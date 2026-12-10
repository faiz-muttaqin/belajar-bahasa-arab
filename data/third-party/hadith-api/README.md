# hadith-api (cited hadiths only)

- Source: `hadith-api-arabic` in `data/sources/registry.json`, snapshot `df57907be35291c91ad6a6691180e22ca9920784` of <https://github.com/fawazahmed0/hadith-api>.
- Licence: Unlicense (public domain). The classical Arabic matn is public domain; grades are the data set's own and are shown with the grader's name.
- Content: `hadith.json` holds only the hadiths cited by `src/lib/content/doa-dzikir.ts`, not the collections. Matn is shown whole words only and byte for byte; no Qur'an text is stored (ADR-004 D-3). `number` is the number on sunnah.com (for Muslim, the `arabicnumber`).
- Regenerate: `bun scripts/build-dalil-sources.ts`. The validator `src/lib/domain/dalil/validate.ts` checks every Arabic reading against this file.
- Used for: DZ-01/DZ-02 (doa harian dan dzikir). Draft; awaits ustadz review.
