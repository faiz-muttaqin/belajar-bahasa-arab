# KB-07a: audit Tahap 8 (sharaf, jenjang L6)

Tanggal: 11 Desember 2026. Status: draf, belum ditinjau ustadz (ADR-004 D-9). Skrip pembuat soal: `scripts/build-tahap8-questions.ts` (deterministik, seed 20261211).

## Cakupan

- Tiga pelajaran draf di `src/lib/content/lessons/sharaf-tahap8.ts`: `lesson-s8-01` (CB-29, mīzān ṣarfī, akar, wazan, lāzim dan muta‘addī), `lesson-s8-02` (CB-30, bentuk II sampai X dan arah maknanya), `lesson-s8-03` (CB-31, jenis kata dari pola).
- Tahap 8 di peta belajar dengan tiga langkah (`step-s8-mizan`, `step-s8-mazid`, `step-s8-jenis`), cabang rujukan `branch-sharaf-reference` (tabel tashrif, kaidah sharaf, isim fā‘il dan maf‘ūl, maṣdar, keluarga akar) dan titik cek `/belajar/checkpoint-8/` (60 soal, 20 per kemampuan).
- Semua dipetakan ke L6 di `jenjang-map.ts`. Tiga kompetensi baru CB-29 sampai CB-31 ada di graf kompetensi.
- Urutan topik L6 pada riset (bagian 3.2 dan 4.5 no. 10): mīzān ṣarfī, lāzim dan muta‘addī, fawā’id al-mazīd, lalu ṣifah musyabbahah, ṣīghah mubālaghah, maṣdar mīmī, isim zamān, makān dan ālah. Topik terakhir ini diajarkan sebagai satu pelajaran "dari pola ke jenis kata" yang memakai cabang keluarga akar.

## Asal data soal

Soal dibuat dari cabang keluarga akar dengan `confidence: high`, tanpa `awaitsUstadz`, dengan `glossId`, bukan register `msa`; dan dari `data/wiktionary/verbs-form-i.json` untuk dua belas kata kerja pilihan (lāzim: جلس ذهب خرج قعد نام سكت; muta‘addī: كتب فتح أكل شرب ضرب غلب), yang semuanya cocok dengan tanda `transitive` Wiktionary. Tanda itu tidak dipakai di luar dua belas kata kerja ini karena tidak andal secara umum. Soal "arah makna" hanya memakai cabang yang catatan `link`-nya menyatakan arah itu sejalan.

`src/lib/content/lessons/sharaf-questions.spec.ts` membandingkan tiap soal dengan data sumbernya: lemma, kepercayaan, `awaitsUstadz`, akar (`matchesRoot`), wazan (`patternsOf`), bentuk (`verbForm`), jenis kata (`kind`) dan lāzim atau muta‘addī. `sharaf-tahap8.spec.ts` memeriksa bahwa contoh satu kata di pelajaran adalah lemma keluarga akar.

## Sumber rujukan pelajaran

- Wikipedia Arab, "ميزان صرفي" (timbangan فعل, contoh شَرِبَ فَعِلَ, قَدَّمَ فَعَّلَ, اسْتَخْرَجَ اسْتَفْعَلَ, اضْطَرَبَ افْتَعَلَ).
- Wikipedia Inggris, "Arabic verbs" (bentuk turunan dan arah makna umum).
- Wiktionary (كتب, جلس) dan Lane's Lexicon lewat keluarga akar proyek.
- Kalimat penjelas, soal dan alasan ditulis oleh proyek; halaman rujukan menjadi bukti istilah dan bentuk, tidak disalin.

## Celah dan butir untuk ustadz

1. **I‘lāl dan ibdāl belum dibahas.** Pelajaran 1 menyebut batasnya. Disarankan KB-07b (akar lemah dan berhamzah, bentuk IX, XI dan seterusnya, serta pasif).
2. **Arah makna bentuk II sampai X** ditulis sebagai kecenderungan umum, bukan hukum, mengikuti sumber umum. Rumusan tiap arah perlu ditinjau ustadz sebelum dianggap final.
3. **Jenis kata pada pola ambigu** (فَعِيل, مَفْعَل, فِعَال) diambil dari catatan bukti jenis kata tiap cabang (`kindEvidence`, bersumber Lane), bukan dari pola. Cabang berstatus `medium` atau `low` tidak dipakai.
4. **ṣifah musyabbahah** hanya diwakili pola فَعِيل. Pola lain (أَفْعَل, فَعْلَان, فَعِل) belum tercakup.
5. **Bentuk IX (اِفْعَلَّ)** disebut dan tidak diajarkan.
6. Kaidah `/kaidah/sharaf/`, `/kaidah/participle/` dan `/kaidah/masdar/` tidak diubah; pelajaran hanya menautkannya.
