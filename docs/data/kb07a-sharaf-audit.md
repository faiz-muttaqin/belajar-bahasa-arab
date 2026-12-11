# KB-07a: audit Tahap 8 (sharaf, jenjang L6)

Tanggal: 11 Desember 2026. Status: draf, belum ditinjau ustadz (ADR-004 D-9). Skrip pembuat soal: `scripts/build-tahap8-questions.ts` (deterministik, seed 20261211).

## Cakupan

- Tiga pelajaran draf di `src/lib/content/lessons/sharaf-tahap8.ts`: `lesson-s8-01` (CB-29, mīzān ṣarfī, akar, wazan, lāzim dan muta‘addī), `lesson-s8-02` (CB-30, bentuk II sampai X dan arah maknanya), `lesson-s8-03` (CB-31, jenis kata dari pola).
- Tahap 8 di peta belajar dengan tiga langkah (`step-s8-mizan`, `step-s8-mazid`, `step-s8-jenis`), cabang rujukan `branch-sharaf-reference` (tabel tashrif, kaidah sharaf, isim fā‘il dan maf‘ūl, maṣdar, keluarga akar) dan titik cek `/belajar/checkpoint-8/` (60 soal, 20 per kemampuan).
- Semua dipetakan ke L6 di `jenjang-map.ts`. Tiga kompetensi baru CB-29 sampai CB-31 ada di graf kompetensi.
- Urutan topik L6 pada riset (bagian 3.2 dan 4.5 no. 10): mīzān ṣarfī, lāzim dan muta‘addī, fawā’id al-mazīd, lalu ṣifah musyabbahah, ṣīghah mubālaghah, maṣdar mīmī, isim zamān, makān dan ālah. Topik terakhir ini diajarkan sebagai satu pelajaran "dari pola ke jenis kata" yang memakai cabang keluarga akar.

## Asal data soal

Soal dibuat dari cabang keluarga akar dengan `confidence: high`, tanpa `awaitsUstadz`, dengan `glossId`, bukan register `msa`; dan dari `data/wiktionary/verbs-form-i.json` untuk dua belas kata kerja pilihan (lāzim: جلس ذهب خرج سقط نام سكت; muta‘addī: كتب فتح أكل شرب ضرب غلب), yang semuanya cocok dengan tanda `transitive` Wiktionary. Tanda itu tidak dipakai di luar dua belas kata kerja ini karena tidak andal secara umum. Soal "arah makna" hanya memakai cabang yang catatan `link`-nya menyatakan arah itu sejalan.

`src/lib/content/lessons/sharaf-questions.spec.ts` membandingkan tiap soal dengan data sumbernya: lemma, kepercayaan, `awaitsUstadz`, akar (`matchesRoot`), wazan (`patternsOf`), bentuk (`verbForm`), jenis kata (`kind`) dan lāzim atau muta‘addī. `sharaf-tahap8.spec.ts` memeriksa bahwa contoh satu kata di pelajaran adalah lemma keluarga akar.

## Sumber rujukan pelajaran

- Wikipedia Arab, "ميزان صرفي" (timbangan فعل, contoh شَرِبَ فَعِلَ, قَدَّمَ فَعَّلَ, اسْتَخْرَجَ اسْتَفْعَلَ, اضْطَرَبَ افْتَعَلَ).
- Wikipedia Inggris, "Arabic verbs" (bentuk turunan dan arah makna umum).
- Wiktionary (كتب, جلس) dan Lane's Lexicon lewat keluarga akar proyek.
- Kalimat penjelas, soal dan alasan ditulis oleh proyek; halaman rujukan menjadi bukti istilah dan bentuk, tidak disalin.

## Aturan pemilihan soal

- Soal jenis kata hanya memakai pola yang tercantum di pelajaran 3 (daftar `TAUGHT` di skrip; spec memeriksa tiap pola muncul di teks pelajaran).
- Cabang yang wazannya berubah di permukaan karena i‘lāl (mis. مَعَاذ, بَائِع, اِدَّعَى) dikeluarkan: wazan tercatat harus sama dengan hasil `patternsOf` pada kata sebagaimana tertulis.
- Soal arah makna memakai daftar kurasi `src/lib/content/lessons/sharaf-arah-gloss.ts`: untuk tiap cabang ada satu arti eksplisit (bagian dari `glossId`) yang catatan cabangnya sebut sejalan dengan arah bentuknya. Cabang di luar daftar dilewati (termasuk اِنْتَصَفَ, karena “mencapai pertengahan” tidak refleksif), dan spec membandingkan arti yang tampil dengan daftar itu. Pengecoh tidak boleh berupa arah yang tumpang tindih dengan jawaban (II–IV, IV–V, V–VII, V–VIII, III–VI, VIII–X, II–X, IV–X).
- Pengecoh jenis kata tidak pernah berupa jenis yang boleh dimiliki polanya menurut `classifyPattern`, dan isim fā‘il tidak dijadikan pengecoh untuk ṣifah musyabbahah dan ṣīghah mubālaghah karena sumber menyebut kata-kata itu juga sebagai partisip. Soal jenis kata tidak memakai akar dari kata kerja soal lāzim dan muta‘addī, dan sebisa mungkin satu akar hanya sekali.
- Isim maf‘ūl ditampilkan dengan arti partisip (“yang …”), bukan arti kata benda.
- Arah bentuk IV dirumuskan “membuat atau menjadikan, atau memasuki suatu keadaan” dan tidak dipasangkan dengan bentuk V sebagai pengecoh, karena rumusannya tumpang tindih.

## Celah dan butir untuk ustadz

1. **I‘lāl dan ibdāl belum dibahas.** Pelajaran 1 menyebut batasnya. Disarankan KB-07b (akar lemah dan berhamzah, bentuk IX, XI dan seterusnya, serta pasif).
2. **Arah makna bentuk II sampai X** ditulis sebagai kecenderungan umum, bukan hukum, mengikuti sumber umum. Rumusan tiap arah perlu ditinjau ustadz sebelum dianggap final.
3. **Jenis kata pada pola ambigu.** Menurut `classifyPattern`, pola berikut ambigu: فَعِيل, فَعُول, مِفْعَال, مَفْعَل, مَفْعِل, مَفْعَلَة, مُفْعَل, مُفَعَّل, فِعَال, فِعَالَة, فَعَال dan فَعَلَان. Jenis kata untuk pola-pola ini diambil dari catatan bukti jenis kata tiap cabang (`kindEvidence`; sumbernya Lane, Wiktionary atau Appendix akar Wiktionary), bukan dari pola, dan pelajaran 3 menyebutnya sebagai pola yang bisa lebih dari satu jenis. Pola yang condong ke satu jenis menurut klasifikasi proyek: فَاعِل, مَفْعُول, فَعَّال, مِفْعَل, مُفْعِل, مُفَعِّل dan اِفْتِعَال. Cabang berstatus `medium` atau `low`, bertanda `awaitsUstadz` atau berregister `msa` tidak dipakai, baik di soal maupun di contoh dan latihan pelajaran (diperiksa `sharaf-tahap8.spec.ts`).
4. **ṣifah musyabbahah** hanya diwakili pola فَعِيل. Pola lain (أَفْعَل, فَعْلَان, فَعِل) belum diajarkan, jadi soal tidak memakainya.
5. **Bentuk IX (اِفْعَلَّ)** disebut dan tidak diajarkan.
6. Kaidah `/kaidah/sharaf/`, `/kaidah/participle/` dan `/kaidah/masdar/` tidak diubah; pelajaran hanya menautkannya.
