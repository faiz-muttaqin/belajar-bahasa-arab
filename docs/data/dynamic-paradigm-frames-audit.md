# Audit D-05 (lanjutan): bingkai bertenaga tabel tashrif untuk G-03, G-04 dan G-05

**Tanggal:** 8 Desember 2026 · **Status:** semua bingkai berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran, di bawah) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit tashrif dinamis](dynamic-example-paradigm-audit.md), [audit D-05b/c](dynamic-clauses-d05bc-audit.md) dan [bingkai statis G-05](g05-static-card-frames-audit.md); tracking [issue #24](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/24).

## Apa yang berubah

- **G-04 (`SentenceGloss`)**: 21 bingkai baru dalam keluarga fi‘il–fā‘il, negasi dan pasif. Fi‘il mu‘tal (`بَاعَ`, `بَنَى`, `وَجَدَ`), pelaku berupa ḍamīr (jamak, dual, feminin, orang pertama dan kedua), negasi `لَمْ` dan `لَنْ` pada fi‘il mu‘tal, serta pasif mu‘tal dan pasif muḍāri‘. Dua celah lama (`gap-passive-mutal`, `gap-passive-present`) tidak ada lagi karena bentuknya kini tercatat. Celah `gap-dual-subject` (mubtada mutsanna) tetap: isim dual dan jamak belum tercatat.
- **G-05 (`ClauseGloss`)**: tiga bingkai syarat `إِنْ` dengan fi‘il ṣaḥīḥ, mahmūz, ajwaf, nāqiṣ dan mithāl, sebagai pasangan minimal untuk bentuk jazm.
- **G-03 `idafah-door`**: kartu yang tadinya statis kini interaktif dengan empat frasa iḍāfah tulisan penulis. `InlineFrameSpec` mendapat `authored` dan `variantOf`; contoh asli kurikulum tetap `idafah-door` dan tampil tanpa JavaScript.
- **Dual dan jamak:** dicakup pada tingkat fi‘il (ḍamīr dual dan jamak, tabel tercatat). Isim dual dan jamak sebagai mubtada, fā‘il atau nā’ib tidak ditambah karena bentuknya tidak tercatat; opsi itu tetap tampil nonaktif dengan alasan.

## Validator dan alasan yang ditampilkan

| Aturan                              | Fungsi                                                                                                                                                                                                                                                                                                                                                                          | Kode alasan                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Sel tabel (`paradigm-form`)         | Ejaan, orang, gender, jumlah, aspek, voice dan mood fi‘il harus sama persis dengan sel tabel yang disebut; sel yang tidak ada ditolak                                                                                                                                                                                                                                           | `paradigm-cell`                              |
| Templat `verbal-pronoun`            | Fi‘il dengan pelaku di dalam atau pada fi‘il; hanya muḍāri‘ marfū‘ atau māḍī; orang, gender dan jumlah diambil dari sel; valensi diperiksa                                                                                                                                                                                                                                      | `verb-person`, `feature-mismatch`, `valency` |
| Penanda akhir muḍāri‘               | Token biasa hanya menerima tanda klasik (`ḍamma`, `sukūn`, `fatḥa`). Token berbasis sel tabel boleh memakai tanda lain (`ḍamma muqaddarah`, `fatḥa muqaddarah`, `thubūt nūn`, `ḥadhf nūn`, `ḥadhf ḥarf ‘illat`, `mabnī (nūn an-niswah)`) dan tandanya harus sama dengan tanda yang dihitung untuk sel itu                                                                       | `case-marker`, `paradigm-cell`               |
| Syarat dan jawab (D-04 antarklausa) | `evaluateConditionRelation`, sebagai batas himpunan terkurasi (bukan kaidah Arab): kedua fi‘il sama-sama majzūm dan menyebut pelaku yang sama. Bersama `evaluateCondition` (yang sudah mewajibkan jazm dan orang kedua maskulin tunggal) ia kini pagar tambahan: baru menambah alasan bila bingkai rusak di lebih dari satu hal atau kelak ada bingkai syarat dengan orang lain | `mood-mismatch`, `subject-continuity`        |
| Makna (D-04)                        | Untuk fi‘il yang punya sifat makna (`semantic-constraints.ts`): objek atau nā’ib harus punya sifat yang dibutuhkan fi‘il, pelaku harus orang                                                                                                                                                                                                                                    | `semantic-meaning`                           |
| Pasif                               | Templat pasif menerima māḍī dan muḍāri‘ marfū‘; nā’ib berasal dari objek bingkai aktif berpasangan yang sama                                                                                                                                                                                                                                                                    | `passive-pair`                               |
| Iḍāfah G-03                         | `evaluateIdafa` (D-04b): muḍāf tanpa tanwin dan tanpa ال, muḍāf ilaih ma‘rifah dan jarr; pasangan kata terdaftar per bingkai. `variantProblems` memeriksa `variantOf`: tiap token tercetak di kurikulum atau diturunkan dari bentuk tercetak atau bentuk kamus kosakata, dan asal bentuk tampil di pemilih                                                                      | kode D-04b, `variantProblems`                |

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

Bahan pemeriksaan: seluruh bingkai di atas (token, glos, peran, penanda akhir, terjemahan, penjelasan, pasangan aktif–pasif) dan frasa G-03.

**Catatan koreksi:** pada versi pertama PR ini, bagian ini hanya berisi penanda kosong (`**FABLE**`) karena pengganti teks gagal berjalan diam-diam setelah pemformat mengubah penandanya. Peninjau sesi utama menemukannya; ringkasan di bawah ditulis sesudahnya dari catatan dua putaran yang memang sudah dijalankan.

**Putaran 1.** Tidak ada kesalahan kesesuaian, kasus atau bentuk fi‘il. Temuan ada pada teks tulisan penulis: 1 penjelasan salah, 5 menyesatkan, beberapa catatan kecil.

- **Salah:** `pd-you-f-build` menyebut huruf ‘illat akhir "muncul kembali sebelum yā’" padahal yā’ pada تَبْنِينَ adalah yā’ mukhāṭabah dan huruf akar justru gugur. Penjelasan ditulis ulang (yā’ mukhāṭabah, nūn tanda raf‘, ejaan yang sama untuk kalian perempuan).
- Sukūn sebelum الْ pada `pd-neg-sell`, `pd-neg-find` dan `pd-you-all-find` tanpa penjelasan: penjelasan kini menyebut bacaan bersambung dan ejaan berharakat (`يَبِعِ الطَّالِبُ`, `يَجِدِ الْوَلَدُ`, `وَجَدْتُمُ الْكِتَابَ`).
- `pd-they-write` ("tidak ada fā‘il yang ditulis" padahal wāw jamā‘ah adalah fā‘il) dan `pd-two-women-read` ("تَا" menggabungkan dua morfem) ditulis ulang; `pd-i-sell` terlalu sempit atau terlalu kuat (ditulis ulang pada putaran 2).
- Dua pasangan syarat terlalu janggal (`إِنْ تَبِعْ تَجِدْ`, `إِنْ تَبْنِ تَقْرَأْ`): diganti `إِنْ تَقْرَأْ تَجِدْ` dan `إِنْ تَبْنِ تَبِعْ`; `pd-if-sit-read` dipertahankan.
- Catatan kecil (kalian laki-laki juga kelompok campuran, نَا kami atau kita, penjelasan `pd-write-present`, "alif berganti yā’" pada بِيعَ, "jazm hanya menambah sukūn") diubah.

**Putaran 2** (dump baru). Semua perbaikan putaran 1 benar; tidak ada kesalahan bentuk, kesesuaian atau kasus. Temuan: 3 penjelasan menyesatkan (terlalu umum) dan beberapa catatan kecil, semuanya diperbaiki.

- `pd-i-sell`: "sebelum akhiran berkonsonan" keliru (tā’ ta’nīth juga konsonan tetapi alif tetap pada بَاعَتْ); pemicunya ḍamīr rafa‘ berharakat yang membuat huruf akhir akar bersukūn. "Pada fi‘il ajwaf harakat awal menjadi kasra" dibatasi pada بَاعَ.
- `pd-if-sit-read`: "pelaku yang sama tidak ditulis ulang" menjadi "pelaku أَنْتَ tersimpan di dalam kedua fi‘il (ḍamīr mustatir) dan tidak ditulis".
- Catatan kecil: `pd-find` ("verba ini"), jazm nāqiṣ ("bentuk tanpa akhiran ḍamīr"; pada تَبِعْ tanda jazm tetap sukūn), `pd-write-present`, glos fi‘il dengan pelaku, penulisan "ber-ḍamma" dan "thubūt", "Pelaku tidak disebut" pada `pd-passive-build`, ejaan yang sama dengan هِيَ pada ketiga syarat, kalimat G-03.

**Tinjauan sesi utama** (peninjau kode dan Fable, sesudah PR dibuka), butir yang diperbaiki di PR ini:

- Bagian ini sendiri masih penanda kosong: ditulis ulang di atas.
- `pd-i-sell`: aturan "ajwaf wāwī memakai ḍamma" salah untuk tipe خَافَ / نَامَ (خِفْتُ): dibatasi pada pola قَالَ – يَقُولُ dengan catatan خِفْتُ; daftar ḍamīr diberi تُمَا.
- Templat `verbal-pronoun` menerima mood apa pun: kini hanya muḍāri‘ marfū‘ (default `verbBasics`); ada kasus uji negatif.
- Alasan antarklausa menyatakan batas kurasi sebagai kaidah Arab: dua pesan ditulis ulang sebagai batas himpunan terkurasi. `evaluateConditionRelation` pada bingkai sekarang hanya menjadi pagar tambahan: validator per klausa (`evaluateCondition`) sudah mewajibkan jazm dan orang kedua maskulin tunggal, sehingga relasi ini baru menambah alasan bila bingkai rusak di lebih dari satu hal atau bila kelak ada bingkai syarat dengan orang lain.
- Frasa iḍāfah G-03: `variantOf` kini divalidasi terhadap bentuk yang tercetak di kurikulum atau bentuk kamus kosakata terbit (`variantProblems`), ditampilkan di pemilih sebagai baris asal bentuk ("Frasa tulisan penulis, bukan contoh kurikulum ..."), dan catatan bukti tidak lagi menyebut "dari teks kurikulum" untuk frasa tulisan penulis. Penjelasan menyebut bahwa i‘rab muḍāf mengikuti kedudukannya. Penanda "varian dari" pada `الدَّرْسُ` dicabut (bentuk itu sudah tercetak).
- Penanda akhir muḍāri‘: daftar tanda yang diperluas hanya berlaku untuk token yang adalah sel tabel (`paradigm: true`), dan atestasi sel kini membandingkan penanda token dengan penanda yang dihitung untuk sel itu. `fatḥa muqaddarah` ditambahkan untuk subjunctive pasif fi‘il nāqiṣ (يُبْنَى).

**Putaran 3** (satu putaran Fable atas butir yang diubah setelah tinjauan sesi utama). Tidak ada kesalahan Arab atau klaim kaidah yang salah. Temuan dan penanganannya:

- Baris asal bentuk di pemilih G-03 ("bukan contoh kurikulum: ... tercetak di kurikulum ... disusun dari") terbaca kontradiktif: diganti "Frasa susunan proyek, bukan contoh kurikulum. Kata penyusunnya: ... tercetak di kurikulum; ... diturunkan dari ...".
- Catatan kecil yang diubah: "sebelum ال" (bukan الْ) pada contoh dengan الطَّالِبُ, "raf‘" seragam, `بَاعَتْ` hanya satu contoh dari bentuk lain, "juga merupakan bentuk kalian perempuan", "persona, gender dan jumlah sama", "i‘rābnya", dan dua kalimat penjelasan `pd-if-build-sell`.
- Dipertahankan: terjemahan G-03 diakhiri titik seperti kartu kurikulum asli; label "Latihan bentuk" tidak ditambahkan karena penjelasan ketiga syarat sudah menyebut bahwa itu contoh bentuk.

**Keterbatasan:** perbaikan sesudah putaran 3 diperiksa oleh uji unit dan E2E, bukan putaran Fable berikutnya. Fable adalah model bahasa, bukan penutur atau guru bahasa Arab; hasilnya pemeriksaan bahasa tahap awal, bukan tashih.

## Uji

- Unit: `paradigm-frames.spec.ts` (semua bingkai lolos; token sama dengan sel; kasus negatif: ejaan salah, orang salah, objek tak sesuai makna, pelaku bukan orang, pasangan pasif salah, mood dan pelaku berbeda pada syarat; penanda akhir semua sel), `inline-curated-examples.spec.ts` (G-03), dan pembaruan `sentence-clause-frames.spec.ts`.
- E2E: `tests/e2e/dynamic-paradigm-frames.e2e.ts` (pelaku ḍamīr, jazm fi‘il mu‘tal, pasif mu‘tal dan muḍāri‘, syarat, iḍāfah-door, Reset, Escape dan fokus, lebar 375 px, tanpa JavaScript) dan `dynamic-sentence-clause.e2e.ts` yang diperbarui.

Hijau pada uji berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker G-03 sampai G-05 tidak diubah menjadi `linguist-reviewed`.
