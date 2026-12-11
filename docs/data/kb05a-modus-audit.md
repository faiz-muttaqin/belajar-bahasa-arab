# KB-05a: audit kaidah modus muḍāri‘ dan perintah

**Tanggal:** 11 Desember 2026 · **Status konten:** `draft`. Ini bukan sertifikasi keakuratan linguistik dan bukan pengganti tinjauan ustadz akhir (ADR-004 D-9, D-11).

KB-05a adalah bagian pertama dari KB-05 di [rencana kurikulum berjenjang](../plans/kurikulum-berjenjang.md): amr, larangan, muḍāri‘ manṣūb dan majzūm, al-af‘āl al-khamsah dan maṣdar ṣarīḥ. Dasar urutan: riset kurikulum bagian 3.2 (baris L4 dan L5) dan 4.5 (kekurangan 6). KB-05b (munādā, ta‘ajjub, isim tafḍīl, bilangan urutan) dikerjakan di sesi lain dan tidak termasuk di sini.

Semua kalimat Arab, glos, terjemahan, soal dan penjelasan ditulis untuk situs ini. Sumber yang dikutip hanya memeriksa istilah, kaidah dan bentuk kata; tidak ada kalimat, latihan atau tabel yang disalin. Pemeriksaan bahasa dilakukan sendiri oleh sesi pengerjaan terhadap dokumen sumber, tanpa Fable dan tanpa agen penulis atau peninjau.

## Apa yang ditambahkan

| Bagian                    | Isi                                                                                                                              | Lokasi                                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Kaidah G-04               | Enam kelompok baru, 25 kartu bersumber, anotasi peran kata (VP-01) untuk semua kartu                                             | `sentence-rules-mood.ts`, `sentence-annotations-mood.ts` |
| Kaidah yang dipakai ulang | Lā nāhiyah sudah ada sebagai kelompok G-04 (`la-nahiyah`, tiga kartu); tidak diduplikasi                                         | `sentence-rules-extended.ts`                             |
| Latihan G-06              | Enam tugas menyusun kalimat baru, satu per kaidah; soal hafalan otomatis untuk tiap kaidah                                       | `kaidah-composition.ts`                                  |
| Pelajaran                 | Dua pelajaran draf: perintah dan larangan (CB-27), muḍāri‘ setelah lam, lan, an dan lām kay (CB-28); masing-masing 12 soal makna | `lessons/modus-fiil.ts`                                  |
| Peta belajar              | Tahap 7 dengan dua langkah dan titik cek 40 soal (20 per kompetensi) di `/belajar/checkpoint-7/`                                 | `roadmap.ts`, `checkpoints-stage7.ts`                    |
| Kompetensi                | CB-27 dan CB-28 beserta empat prasyarat lunak                                                                                    | `competencies.ts`, `COMPETENCY_GRAPH.md`                 |
| Jenjang                   | Pemetaan kaidah, kompetensi dan langkah (lihat bagian jenjang)                                                                   | `jenjang-map.ts`                                         |

Peran baru di penjelajah peran kata: `harf-nashb` (harf naṣb, dipakai untuk أَنْ). لَمْ dan لَنْ memakai peran `harf-nafi` yang sudah ada, sama seperti kartu negasi G-04 yang lama.

## Sumber dan cara diperiksa

| Sumber                                                      | Cara dikutip                                                          | Yang dibaca pada 11 Desember 2026                                                                                                                                                                                                                       |
| ----------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Al-Ājurrūmiyyah (Wikisource Arab)                           | Tingkat bab                                                           | Teks halaman: tiga jenis fi‘il dan “amr majzūm selalu”; sepuluh pemaṣab (termasuk أَنْ, لَنْ, كَيْ, lām kay); delapan belas pejazm (termasuk لَمْ, lām amr, لَا larangan); lima fi‘il (af‘āl khamsah) marfū‘ dengan nūn, manṣūb dan majzūm dengan pembuangan nūn |
| Madinah Arabic, pelajaran 36                                | Judul dan bagian 1                                                    | Muḍāri‘ punya tiga keadaan (marfū‘, manṣūb, majzūm); أَنْ dan لَنْ memaṣabkan; لَمْ dan لَا larangan menjazmkan; contoh لَنْ أَسْكُنَ                                                                                                                                |
| Madinah Arabic, pelajaran 37                                | Judul dan bagian 1                                                    | Af‘āl khamsah marfū‘ dengan nūn; naṣb dan jazm dengan membuang nūn                                                                                                                                                                                      |
| Madinah Arabic, pelajaran 40                                | Judul dan bagian 1                                                    | Tiga tanda amr mabnī: sukūn, pembuangan nūn (orang kedua feminin tunggal, dual, jamak maskulin), pembuangan huruf ‘illah pada fi‘il nāqiṣ (contoh اُدْعُ، اِسْعَ، اِمْشِ)                                                                                        |
| Madinah Arabic, pelajaran 35 dan 50                         | Hanya judul pelajaran                                                 | Judul dari indeks (“The Five Verbs”, “Verbal Nouns”); isinya tidak dibaca                                                                                                                                                                               |
| Wikipedia Arab, المصدر المؤول                               | Halaman                                                               | Huruf maṣdar أَنْ, أَنْ + muḍāri‘ ditafsirkan sebagai maṣdar, i‘rab menurut tempat, أَنْ tersembunyi setelah lām at-ta‘līl                                                                                                                                    |
| Wiktionary, tabel konjugasi                                 | Sel tabel yang dicatat proyek (`data/wiktionary/verb-paradigms.json`) | Delapan fi‘il Form I; semua bentuk di kartu dan soal adalah sel tabel ini                                                                                                                                                                               |
| Elementary Arabic 5.2 (LibreTexts) dan pasangan maṣdar G-02 | Rujukan konsep                                                        | maṣdar كِتَابَةٌ dan قِرَاءَةٌ, sudah dicatat OER-02                                                                                                                                                                                                            |

## Kartu dan sel tabel

| Kaidah          | Kartu                        | Arab                    | Terjemahan                                                                   | Sel tabel Wiktionary                    |
| --------------- | ---------------------------- | ----------------------- | ---------------------------------------------------------------------------- | --------------------------------------- |
| `amr`           | `am-iktub-huna`              | اُكْتُبْ هُنَا                | Tulislah di sini.                                                            | kataba · amr 2ms                        |
| `amr`           | `am-iftahi-bab`              | اِفْتَحِي الْبَابَ             | Bukalah pintu itu (kata-kata kepada perempuan).                              | fataha · amr 2fs                        |
| `amr`           | `am-ibni-baytan`             | اِبْنِ بَيْتًا                | Bangunlah sebuah rumah.                                                      | bana · amr 2ms                          |
| `amr`           | `am-bi-baytan`               | بِعْ بَيْتًا                 | Juallah sebuah rumah.                                                        | baa · amr 2ms                           |
| `an-li-nasb`    | `an-jalasa-liyaqraa`         | جَلَسَ الطَّالِبُ لِيَقْرَأَ الْكِتَابَ | Murid itu duduk untuk membaca buku itu.                                      | jalasa · lampau 3ms; qaraa · manṣūb 3ms |
| `an-li-nasb`    | `an-fataha-liaqraa`          | فَتَحْتُ الْكِتَابَ لِأَقْرَأَ       | Saya membuka buku itu untuk membaca.                                         | fataha · lampau 1s; qaraa · manṣūb 1s   |
| `an-li-nasb`    | `an-min-almufid-an`          | مِنَ الْمُفِيدِ أَنْ تَقْرَأَ       | Bermanfaat bahwa kamu membaca. (Artinya: membaca itu bermanfaat.)            | qaraa · manṣūb 2ms                      |
| `an-li-nasb`    | `an-jalasa-liyabii-a`        | جَلَسَ الطَّالِبُ لِيَبِيعَ الْكِتَابَ | Murid itu duduk untuk menjual buku itu.                                      | jalasa · lampau 3ms; baa · manṣūb 3ms   |
| `lam-majzum`    | `lm-lam-tajlis-huna`         | لَمْ تَجْلِسْ هُنَا             | Kamu tidak duduk di sini (tadi).                                             | jalasa · majzūm 2ms                     |
| `lam-majzum`    | `lm-lam-yabi-baytan`         | لَمْ يَبِعْ بَيْتًا             | Dia tidak menjual sebuah rumah.                                              | baa · majzūm 3ms                        |
| `lam-majzum`    | `lm-lam-yabni-baytan`        | لَمْ يَبْنِ بَيْتًا             | Dia tidak membangun sebuah rumah.                                            | bana · majzūm 3ms                       |
| `lam-majzum`    | `lm-lam-yajid-kitaban`       | لَمْ يَجِدْ كِتَابًا            | Dia tidak menemukan sebuah buku.                                             | wajada · majzūm 3ms                     |
| `lan-mansub`    | `ln-lan-aktuba-huna`         | لَنْ أَكْتُبَ هُنَا             | Saya tidak akan menulis di sini.                                             | kataba · manṣūb 1s                      |
| `lan-mansub`    | `ln-lan-yabii-baytan`        | لَنْ يَبِيعَ بَيْتًا            | Dia tidak akan menjual sebuah rumah.                                         | baa · manṣūb 3ms                        |
| `lan-mansub`    | `ln-lan-yabniya-baytan`      | لَنْ يَبْنِيَ بَيْتًا            | Dia tidak akan membangun sebuah rumah.                                       | bana · manṣūb 3ms                       |
| `lan-mansub`    | `ln-lan-tajida-kitaban`      | لَنْ تَجِدَ كِتَابًا            | Kamu tidak akan menemukan sebuah buku.                                       | wajada · manṣūb 2ms                     |
| `af-al-khamsah` | `kh-tullab-yaktubuna`        | الطُّلَّابُ يَكْتُبُونَ هُنَا       | Para murid menulis di sini.                                                  | kataba · muḍāri‘ 3mp                    |
| `af-al-khamsah` | `kh-tullab-lan-yaktubu`      | الطُّلَّابُ لَنْ يَكْتُبُوا هُنَا    | Para murid tidak akan menulis di sini.                                       | kataba · manṣūb 3mp                     |
| `af-al-khamsah` | `kh-tullab-lam-yaktubu`      | الطُّلَّابُ لَمْ يَكْتُبُوا هُنَا    | Para murid tidak menulis di sini (tadi).                                     | kataba · majzūm 3mp                     |
| `af-al-khamsah` | `kh-anti-lan-taktubi`        | أَنْتِ لَنْ تَكْتُبِي هُنَا        | Kamu (perempuan) tidak akan menulis di sini.                                 | kataba · manṣūb 2fs                     |
| `af-al-khamsah` | `kh-huma-lam-yaktuba`        | هُمَا لَمْ يَكْتُبَا هُنَا        | Mereka berdua tidak menulis di sini (tadi).                                  | kataba · majzūm 3md                     |
| `masdar-sarih`  | `ms-alqiraa-mufidah`         | الْقِرَاءَةُ مُفِيدَةٌ           | Membaca itu bermanfaat.                                                      | maṣdar قِرَاءَةٌ (kata benda)               |
| `masdar-sarih`  | `ms-an-taqraa-mufid`         | أَنْ تَقْرَأَ مُفِيدٌ            | Membaca itu bermanfaat. (Secara harfiah: bahwa kamu membaca itu bermanfaat.) | qaraa · manṣūb 2ms                      |
| `masdar-sarih`  | `ms-min-almuhimm-kitabah`    | مِنَ الْمُهِمِّ كِتَابَةُ الدَّرْسِ    | Menulis pelajaran itu penting.                                               | maṣdar كِتَابَةٌ (kata benda)               |
| `masdar-sarih`  | `ms-min-almuhimm-an-taktuba` | مِنَ الْمُهِمِّ أَنْ تَكْتُبَ الدَّرْسَ  | Penting untuk menulis pelajaran itu.                                         | kataba · manṣūb 2ms                     |

Uji `sentence-rules-mood.spec.ts` membandingkan setiap kata Arab di kartu, soal, contoh pelajaran dan latihan dengan sel tabel itu. Kata yang bukan sel tabel harus ada di daftar singkat isim, kata ganti dan partikel di dalam uji. Bentuk fi‘il yang tidak tercatat membuat uji gagal, sehingga tidak ada bentuk yang ditebak.

## Soal

Soal pelajaran (12 + 12) dan soal titik cek Tahap 7 (20 + 20) dibangkitkan dari sel tabel dengan skrip penulis, lalu disimpan sebagai data statis di `lessons/modus-fiil-questions.ts`. Pilihan jawaban yang salah selalu sel tabel lain (muḍāri‘ marfū‘, lampau, majzūm atau manṣūb dari orang yang sama, atau bentuk orang ketiga), jadi setiap pengecoh adalah bentuk nyata. Soal arti ditulis tangan dan diperiksa terhadap sel yang sama. Posisi jawaban benar disebar ke tiga posisi. ID titik cek memakai awalan `rm06-stage7-`.

## Jenjang

- **Kaidah:** `g04.amr`, `g04.an-li-nasb`, `g04.lam-majzum`, `g04.lan-mansub` dan `g04.masdar-sarih` ke L4 (riset bagian 3.2, 4.3 dan 4.5). `g04.af-al-khamsah` ke L5 (riset bagian 3.2: al-af‘āl al-khamsah ada di baris L5).
- **Kompetensi:** CB-27 dan CB-28 ke L4.
- **Langkah:** `step-m7-amr` dan `step-m7-modus` ke L5, bukan L4. Uji KB-01 mensyaratkan jenjang awal tiap tahap tidak turun dari tahap sebelumnya. Tahap 6 berjenjang L5, jadi Tahap 7 tidak boleh mulai di L4. Isinya tetap bahan L4 dan itu dicatat sebagai catatan pemetaan (asumsi penyusun). Alternatif, mengubah aturan uji atau menaruh Tahap 7 sebelum Tahap 6, tidak diambil karena di luar cakupan tugas.

## Mesin tashrif dan bingkai dinamis

Mesin tashrif (`verb-paradigms.ts`, `paradigm-example.ts`) sudah menampung muḍāri‘ manṣūb, majzūm dan amr untuk delapan fi‘il, termasuk ajwaf, nāqiṣ, mitsāl dan berhamzah, lengkap dengan alasan jika sel tidak ada. Karena itu tidak ada perubahan mesin yang diperlukan, dan keenam kelompok baru berupa kartu statis dengan anotasi, mengikuti kelompok G-04 lanjutan (issue #17). Bingkai dinamis untuk kartu baru tidak dibuat; itu pekerjaan lanjutan.

## Batas dan hal untuk tinjauan ustadz akhir

- Ketentuan umum yang tidak dirumuskan oleh sumber yang dikutip (dicatat di batas kaidah masing-masing): pola hamzah waṣl amr (ḍamma pada اُكْتُبْ, kasrah pada اِجْلِسْ, hanya diamati dari sel tabel), sebab gugurnya yā’ tengah pada fi‘il ajwaf (dua sukūn bertemu), alif sesudah wāw jamā‘ah yang hanya tulisan, dan khabar maskulin tunggal setelah maṣdar mu’awwal (Wikipedia Arab hanya memberi contoh).
- Al-Ājurrūmiyyah menamai amr majzūm, Madinah Arabic menamainya mabnī; kartu memakai istilah mabnī dan menyebut tandanya.
- Lām kay dan أَنْ tersembunyi bersumber Wikipedia Arab; Al-Ājurrūmiyyah hanya menyebut lām kay dalam daftar pemaṣab.
- Pelajaran 35 dan 50 Madinah Arabic hanya dicocokkan lewat judul.
- Tabel Wiktionary adalah tabel yang dihasilkan otomatis dan disunting komunitas; tidak ada saksi kedua untuk setiap sel.
- لَنْ dan nuansa penegasannya tidak dibahas; hanya makna dasar “tidak akan”.
- Hanya delapan fi‘il Form I; fi‘il mazīd, hamzah di awal dan mu‘tal lafīf tidak dicontohkan.
- `lm-lam-yabi-baytan` dan `ln-lan-yabii-baytan` menjadi pasangan pembanding; keduanya memakai بَيْتًا nakirah supaya sukūn tidak bertemu hamzah waṣl.
- Semua butir berstatus draf dan belum ditinjau ustadz.

## Uji

- Unit: `sentence-rules-mood.spec.ts` (struktur kaidah, tanda mood, nūn gugur, anotasi, jenjang, sel tabel, soal), `sentence-rules-extended.spec.ts`, `grammar-annotations.spec.ts`, `competencies.spec.ts`, `roadmap.spec.ts`, `presentation.spec.ts`.
- E2E (tanpa JavaScript dan ponsel 375 px): `kb05a-modus.e2e.ts`; angka di `learning-roadmap`, `roadmap-progress`, `g06-kaidah`, `sentence-rules`, `sentence-rules-extended` dan `dynamic-sentence-clause` diperbarui.
- Gerbang lokal: `bun run verify:local`.
