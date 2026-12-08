# Audit D-05 (lanjutan): bingkai bertenaga tabel tashrif untuk G-03, G-04 dan G-05

**Tanggal:** 8 Desember 2026 · **Status:** semua bingkai berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran, di bawah) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit tashrif dinamis](dynamic-example-paradigm-audit.md), [audit D-05b/c](dynamic-clauses-d05bc-audit.md) dan [bingkai statis G-05](g05-static-card-frames-audit.md); tracking [issue #24](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/24).

## Apa yang berubah

- **G-04 (`SentenceGloss`)**: 21 bingkai baru dalam keluarga fi‘il–fā‘il, negasi dan pasif. Fi‘il mu‘tal (`بَاعَ`, `بَنَى`, `وَجَدَ`), pelaku berupa ḍamīr (jamak, dual, feminin, orang pertama dan kedua), negasi `لَمْ` dan `لَنْ` pada fi‘il mu‘tal, serta pasif mu‘tal dan pasif muḍāri‘. Dua celah lama (`gap-passive-mutal`, `gap-passive-present`) tidak ada lagi karena bentuknya kini tercatat. Celah `gap-dual-subject` (mubtada mutsanna) tetap: isim dual dan jamak belum tercatat.
- **G-05 (`ClauseGloss`)**: tiga bingkai syarat `إِنْ` dengan fi‘il ṣaḥīḥ, mahmūz, ajwaf, nāqiṣ dan mithāl, sebagai pasangan minimal untuk bentuk jazm.
- **G-03 `idafah-door`**: kartu yang tadinya statis kini interaktif dengan empat frasa iḍāfah tulisan penulis. `InlineFrameSpec` mendapat `authored` dan `variantOf`; contoh asli kurikulum tetap `idafah-door` dan tampil tanpa JavaScript.
- **Dual dan jamak:** dicakup pada tingkat fi‘il (ḍamīr dual dan jamak, tabel tercatat). Isim dual dan jamak sebagai mubtada, fā‘il atau nā’ib tidak ditambah karena bentuknya tidak tercatat; opsi itu tetap tampil nonaktif dengan alasan.

## Validator dan alasan yang ditampilkan

| Aturan                              | Fungsi                                                                                                                                                                                | Kode alasan                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Sel tabel (`paradigm-form`)         | Ejaan, orang, gender, jumlah, aspek, voice dan mood fi‘il harus sama persis dengan sel tabel yang disebut; sel yang tidak ada ditolak                                                 | `paradigm-cell`                       |
| Templat `verbal-pronoun`            | Fi‘il dengan pelaku di dalam atau pada fi‘il; orang, gender dan jumlah diambil dari sel; valensi diperiksa                                                                            | `verb-person`, `valency`              |
| Penanda akhir muḍāri‘               | Tanda yang diterima bertambah menurut sel: `ḍamma muqaddarah`, `thubūt nūn`, `ḥadhf nūn`, `ḥadhf ḥarf ‘illat`, `mabnī (nūn an-niswah)`; tanda yang salah untuk mood-nya tetap ditolak | `case-marker`                         |
| Syarat dan jawab (D-04 antarklausa) | `evaluateConditionRelation`: fi‘l asy-syarṭ dan jawāb bermood sama (majzūm), dan keduanya menyebut pelaku yang sama (orang, gender, jumlah) karena pelaku tidak ditulis ulang         | `mood-mismatch`, `subject-continuity` |
| Makna (D-04)                        | Untuk fi‘il yang punya sifat makna (`semantic-constraints.ts`): objek atau nā’ib harus punya sifat yang dibutuhkan fi‘il, pelaku harus orang                                          | `semantic-meaning`                    |
| Pasif                               | Templat pasif menerima māḍī dan muḍāri‘ marfū‘; nā’ib berasal dari objek bingkai aktif berpasangan yang sama                                                                          | `passive-pair`                        |
| Iḍāfah G-03                         | `evaluateIdafa` (D-04b): muḍāf tanpa tanwin dan tanpa ال, muḍāf ilaih ma‘rifah dan jarr; pasangan kata terdaftar per bingkai                                                          | kode D-04b                            |

Semua gagal tertutup. Alasan menyebut bahwa pasangan itu _belum dikurasi_, bukan bahwa bahasa Arabnya salah. Fi‘il yang tidak ada di registri makna tidak dinilai maknanya; bingkai asli kurikulum lolos validator makna yang sama (diuji).

## Daftar bingkai

Arab fi‘il pada G-04 dan G-05 dibaca dari sel tabel oleh `paradigmCell` (tidak diketik); uji unit membandingkan tiap token dengan selnya. "Varian dari" menyebut bentuk tercetak yang menjadi asal variasi penulis. Sumber: sel Wiktionary tiap fi‘il (lihat [audit tashrif dinamis](dynamic-example-paradigm-audit.md)) dan sumber kaidah tiap kartu.

| ID                         | Kartu · pola                     | Arab                  | Terjemahan                                                       | Sel tabel                                                   |
| -------------------------- | -------------------------------- | --------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------- |
| `pd-sell`                  | G-04 · fi‘il + fā‘il + objek     | بَاعَ الطَّالِبُ الْكِتَابَ     | Murid itu telah menjual buku itu.                                | wikt-baa aktif past 3ms                                     |
| `pd-build`                 | G-04 · fi‘il + fā‘il + objek     | بَنَى الْأُسْتَاذُ الْبَيْتَ     | Guru itu telah membangun rumah itu.                              | wikt-bana aktif past 3ms; varian dari الْبَيْتِ                 |
| `pd-find`                  | G-04 · fi‘il + fā‘il + objek     | وَجَدَ الْوَلَدُ الْكِتَابَ      | Anak laki-laki itu telah menemukan buku itu.                     | wikt-wajada aktif past 3ms                                  |
| `pd-write-present`         | G-04 · fi‘il + fā‘il + objek     | يَكْتُبُ الطَّالِبُ الدَّرْسَ     | Murid itu menulis pelajaran itu (konteks nonlampau).             | fiil-kataba aktif present 3ms                               |
| `pd-they-write`            | G-04 · fi‘il dengan ḍamīr pelaku | كَتَبُوا الرِّسَالَةَ         | Mereka (lk) telah menulis surat itu.                             | fiil-kataba aktif past 3mp                                  |
| `pd-two-women-read`        | G-04 · fi‘il dengan ḍamīr pelaku | قَرَأَتَا الْكِتَابَ          | Mereka berdua (pr) telah membaca buku itu.                       | fiil-qaraa aktif past 3fd                                   |
| `pd-i-sell`                | G-04 · fi‘il dengan ḍamīr pelaku | بِعْتُ الْكِتَابَ            | Aku telah menjual buku itu.                                      | wikt-baa aktif past 1s                                      |
| `pd-you-f-build`           | G-04 · fi‘il dengan ḍamīr pelaku | تَبْنِينَ الْبَيْتَ           | Kamu (pr) membangun rumah itu (konteks nonlampau).               | wikt-bana aktif present 2fs; varian dari الْبَيْتِ              |
| `pd-you-all-find`          | G-04 · fi‘il dengan ḍamīr pelaku | وَجَدْتُمْ الْكِتَابَ          | Kalian (lk) telah menemukan buku itu.                            | wikt-wajada aktif past 2mp                                  |
| `pd-we-sit`                | G-04 · fi‘il dengan ḍamīr pelaku | جَلَسْنَا                 | Kami telah duduk.                                                | wikt-jalasa aktif past 1p                                   |
| `pd-neg-sell`              | G-04 · negasi                    | لَمْ يَبِعْ الطَّالِبُ الْكِتَابَ  | Murid itu tidak menjual buku itu (pada waktu lampau).            | wikt-baa aktif jussive 3ms                                  |
| `pd-neg-build`             | G-04 · negasi                    | لَنْ يَبْنِيَ الْأُسْتَاذُ الْبَيْتَ | Guru itu tidak akan membangun rumah itu.                         | wikt-bana aktif subjunctive 3ms; varian dari الْبَيْتِ          |
| `pd-neg-find`              | G-04 · negasi                    | لَمْ يَجِدْ الْوَلَدُ الْكِتَابَ   | Anak laki-laki itu tidak menemukan buku itu (pada waktu lampau). | wikt-wajada aktif jussive 3ms                               |
| `pd-active-sell`           | G-04 · fi‘il + fā‘il + objek     | بَاعَ الطَّالِبُ الْكِتَابَ     | Murid itu telah menjual buku itu.                                | wikt-baa aktif past 3ms                                     |
| `pd-passive-sell`          | G-04 · pasif berpasangan         | بِيعَ الْكِتَابُ            | Buku itu telah dijual.                                           | wikt-baa pasif past 3ms                                     |
| `pd-active-build`          | G-04 · fi‘il + fā‘il + objek     | بَنَى الْأُسْتَاذُ الْبَيْتَ     | Guru itu telah membangun rumah itu.                              | wikt-bana aktif past 3ms; varian dari الْبَيْتِ                 |
| `pd-passive-build`         | G-04 · pasif berpasangan         | بُنِيَ الْبَيْتُ             | Rumah itu telah dibangun.                                        | wikt-bana pasif past 3ms; varian dari الْبَيْتِ                 |
| `pd-active-find`           | G-04 · fi‘il + fā‘il + objek     | وَجَدَ الْوَلَدُ الْكِتَابَ      | Anak laki-laki itu telah menemukan buku itu.                     | wikt-wajada aktif past 3ms                                  |
| `pd-passive-find`          | G-04 · pasif berpasangan         | وُجِدَ الْكِتَابُ            | Buku itu telah ditemukan.                                        | wikt-wajada pasif past 3ms                                  |
| `pd-active-write-present`  | G-04 · fi‘il + fā‘il + objek     | يَكْتُبُ الطَّالِبُ الدَّرْسَ     | Murid itu menulis pelajaran itu (konteks nonlampau).             | fiil-kataba aktif present 3ms                               |
| `pd-passive-write-present` | G-04 · pasif berpasangan         | يُكْتَبُ الدَّرْسُ            | Pelajaran itu ditulis (konteks nonlampau).                       | fiil-kataba pasif present 3ms; varian dari الدَّرْسَ            |
| `pd-if-sit-read`           | G-05 · syarat                    | إِنْ تَجْلِسْ تَقْرَأْ          | Jika kamu duduk, kamu akan membaca.                              | wikt-jalasa aktif jussive 2ms; fiil-qaraa aktif jussive 2ms |
| `pd-if-read-find`          | G-05 · syarat                    | إِنْ تَقْرَأْ تَجِدْ           | Jika kamu membaca, kamu akan menemukan.                          | fiil-qaraa aktif jussive 2ms; wikt-wajada aktif jussive 2ms |
| `pd-if-build-sell`         | G-05 · syarat                    | إِنْ تَبْنِ تَبِعْ            | Jika kamu membangun, kamu akan menjual.                          | wikt-bana aktif jussive 2ms; wikt-baa aktif jussive 2ms     |

### G-03 `idafah-door`

| ID                           | Arab         | Terjemahan                | Asal bentuk                      |
| ---------------------------- | ------------ | ------------------------- | -------------------------------- |
| `idafah-door-school`         | بَابُ الْمَدْرَسَةِ  | Pintu sekolah itu.        | الْمَدْرَسَةِ dari الْمَدْرَسَةُ             |
| `idafah-door-book-teacher`   | كِتَابُ الْأُسْتَاذِ | Buku guru itu.            | الْأُسْتَاذِ dari الْأُسْتَاذُ             |
| `idafah-door-house-boy`      | بَيْتُ الْوَلَدِ    | Rumah anak laki-laki itu. | بَيْتُ dari الْبَيْتِ, الْوَلَدِ dari الْوَلَدُ |
| `idafah-door-letter-student` | رِسَالَةُ الطَّالِبِ | Surat murid itu.          | رِسَالَةُ dari الرِّسَالَةُ               |

## Batas dan hal yang tidak dilakukan

- Pasangan syarat–jawab pada G-05 adalah pasangan minimal untuk bentuk jazm, bukan ungkapan baku; penjelasannya menyebut itu.
- Sukūn akhir pada bentuk tabel dicetak apa adanya sebelum الْ (kartu asli kurikulum melakukan hal yang sama); penjelasan bingkai terkait menyebut harakat penghubung yang dipakai dalam bacaan bersambung.
- Kartu G-05 lain (‘aṭf, mawṣūl, sebab, kontras, ḥāl, istitsnā’, tamyīz) tidak mendapat bingkai paradigma baru pada PR ini.
- Isim dual dan jamak, fā‘il jamak, fi‘il muḍā‘af dan lafīf, dan bentuk mazid belum tercatat dan tidak dibuat.
- Terjemahan memakai pola tetap (`telah`, `konteks nonlampau`, `pada waktu lampau`, `tidak akan`).

## Pemeriksaan bahasa oleh Fable

**FABLE**

## Uji

- Unit: `paradigm-frames.spec.ts` (semua bingkai lolos; token sama dengan sel; kasus negatif: ejaan salah, orang salah, objek tak sesuai makna, pelaku bukan orang, pasangan pasif salah, mood dan pelaku berbeda pada syarat; penanda akhir semua sel), `inline-curated-examples.spec.ts` (G-03), dan pembaruan `sentence-clause-frames.spec.ts`.
- E2E: `tests/e2e/dynamic-paradigm-frames.e2e.ts` (pelaku ḍamīr, jazm fi‘il mu‘tal, pasif mu‘tal dan muḍāri‘, syarat, iḍāfah-door, Reset, Escape dan fokus, lebar 375 px, tanpa JavaScript) dan `dynamic-sentence-clause.e2e.ts` yang diperbarui.

Hijau pada uji berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker G-03 sampai G-05 tidak diubah menjadi `linguist-reviewed`.
