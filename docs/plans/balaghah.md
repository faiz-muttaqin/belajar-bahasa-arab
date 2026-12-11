# Balāghah (L8) dan pilihan lanjutan (L9): rencana rinci

**11 Desember 2026 · KB-08 · Sebagian diimplementasikan: BL-01 (tasybīh) sudah ada sebagai draf di cabang Pendalaman; BL-02 dan seterusnya belum dikerjakan**

Rencana ini menjabarkan baris KB-08 di [kurikulum berjenjang](./kurikulum-berjenjang.md) untuk kekurangan 13 dan 14 pada [riset kurikulum](../research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md) (bagian 3.2, 3.3, 3.7 dan 4.5). Keputusan yang berlaku: [ADR-004](../decisions/0004-content-decisions.md) D-2, D-3, D-8 sampai D-11 dan [kebijakan hak cipta](../data/copyright-policy.md).

## 1. Prinsip

- **Cabang Pendalaman, bukan jalur utama.** Riset menaruh balāghah di "cabang Pendalaman dulu" (kekurangan 13). Pelajaran balāghah tidak menjadi langkah di tahap mana pun, tidak mengunci langkah lain dan tidak masuk hitungan jalur utama. Jenjang L8 tetap ada di [lapisan jenjang](./kurikulum-berjenjang.md) dengan keterangan "belum ada langkah di jalur utama".
- **Draf bersumber.** Mengikuti D-9, setiap butir terbit sebagai `draft` dengan sumber yang bisa diperiksa dan label "menunggu tinjauan ustadz". Tinjauan dilakukan sekali menyeluruh di akhir jalur.
- **Pendampingan pengajar dianjurkan** (D-11 butir 1) dan ditulis di setiap halaman balāghah.
- **Buku BTU Kemenag dan buku madrasah lain hanya menjadi urutan** (D-11 butir 2). Teks, latihan dan gambarnya tidak disalin.
- **Contoh Al-Qur’an hanya satu ayat pendek per butir**, teks Tanzil Uthmani apa adanya (D-2), terjemahan Kemenag melalui QuranEnc `indonesian_affairs` apa adanya, dengan versi per ayat dan catatan bahwa redaksinya bisa berbeda dari edisi terbaru Kemenag (D-3; [hasil pemeriksaan edisi](../content/quranenc-kemenag-cek-edisi.md)), tanpa terjemahan buatan proyek, tanpa surah utuh dan dengan label menunggu tinjauan ustadz. Penafsiran sifat yang dibandingkan tidak ditulis proyek.
- **Contoh syair klasik** hanya dari karya domain publik yang salinan digitalnya terbuka. Harakat yang tidak ada di sumber ditambahkan proyek dan diberi label.
- **Contoh MSA** (kalimat pendek) ditulis proyek dengan kosakata sederhana. Sebagian kata sudah ada di kosakata situs (أسد, قمر, بحر, جبل, سماء, صديق) dan halaman menautkannya; kata lain (misalnya مرآة, ثعبان, بحيرة) diberi glos di halaman pelajaran, tulisan penyusun yang belum ditinjau ustadz. Dua kalimat (`tamm-asad`, `mufassal-asad`) adalah adaptasi contoh Wikipedia Arab (CC BY-SA 4.0), dengan perubahan kata dicatat di halaman.

## 2. Urutan cabang balāghah

**Ini pilihan desain penyusun yang bisa dibalik pemilik produk.** Riset (bagian 3.7) menyebut bahwa urutan bayān, lalu ma‘ānī, lalu badī‘ bukan urutan mayoritas sumber, melainkan usulan penyusun. Bukti untuk kedua urutan:

| Urutan               | Sumber yang memakainya                                                                                                                                                                                                                                                                                                       |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bayān, ma‘ānī, badī‘ | KD KMA 183 Kelompok C kelas XII dan buku K13 (fashāhah dan tasybīh; isti‘ārah dan majāz; kināyah dan khabar; insyā’ dan qaṣr; badī‘ di semester genap); KMA 939/2024 Muadalah Salafiyah; Kepdirjen 6842/2015 Muallimin (IV bayān, V ma‘ānī, VI badī‘); UIN SGD (Bayān, Ma‘ānī, Badī‘); Unpad 2013; Gontor kelas 6 (sekunder) |
| Ma‘ānī, bayān, badī‘ | CP 9941 dan 3302 MAPK Fase F; MAPK BTU 2025 dan Tingkat Lanjut XII; KMA 942/2024 PDF Ulya yang merujuk al-Jauhar al-Maknūn dan ‘Uqūd al-Jumān; UIN Jakarta (ma‘ānī di semester 3) dan handbook Balāghah Tarjamah                                                                                                             |

Alasan memilih bayān dulu:

1. Tasybīh, majāz dan kināyah bisa diajarkan pada kalimat pendek tanpa i‘rab yang dalam.
2. Ma‘ānī (khabar dan insyā’, qaṣr, faṣl dan waṣl) bergantung pada nahwu L7, jadi wajar sesudahnya.
3. Urutan ini resmi di K13 dan muadalah pesantren.

Jika pemilik memilih urutan ma‘ānī dulu (selaras dengan CP 9941), cukup menukar urutan BL di bagian 4; tidak ada pelajaran yang sudah terbit yang bergantung pada urutan ini. Lihat pertanyaan 1 di bagian 9.

## 3. Prasyarat

| Tahapan                     | Prasyarat dari peta                                                                         | Keterangan                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Bayān (BL-01 sampai BL-04)  | Kalimat nominal dan iḍāfah (L1, L2), saudara inna termasuk كَأَنَّ (kaidah L5), kata ganti (L2) | Cukup memahami kalimat pendek; tidak membutuhkan i‘rab lengkap                                         |
| Ma‘ānī (BL-06 sampai BL-09) | **Sesudah L7**: i‘rab lengkap, jenis khabar, hamzah dan kata tanya, nahwu klausa dan iḍāfah | Khabar dan insyā’ membedakan kalimat berita dan permintaan; qaṣr dan faṣl-waṣl memakai struktur klausa |
| Badī‘ (BL-10 dan BL-11)     | Bayān selesai; sebagian ma‘ānī                                                              | Jinās, ṭibāq, muqābalah dan sejenisnya memakai kosakata dan struktur yang sudah dikenal                |

Kompetensi balāghah belum ada di [graf kompetensi](../curriculum/COMPETENCY_GRAPH.md). Sampai pemilik menyetujui penambahannya (pertanyaan 4), cabang balāghah tidak menautkan kompetensi dan latihan maknanya belum mencatat bukti ke peta.

## 4. Tahapan

Tiap tahapan menjadi satu halaman pelajaran di cabang Pendalaman, kecuali BL-05, BL-09 dan BL-12 yang berupa titik cek. Status: ✅ sudah ada sebagai draf, ⬜ belum.

| ID    | Isi                                                                                                         | Sumber utama (lihat bagian 7)                                                                  | Status                          |
| ----- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------- |
| BL-00 | Pengantar fashāhah dan balāghah (ringkas, bisa menyusul sesudah BL-01)                                      | Wikipedia Arab; urutan dari riset                                                              | ⬜                              |
| BL-01 | **Tasybīh**: empat unsur dan empat jenis dasar                                                              | Wikipedia Arab «تشبيه»; Mafātīḥ al-‘Ulūm; Mu‘allaqah Imru’ al-Qays; Tanzil dan QuranEnc        | ✅ `/belajar/balaghah-tasybih/` |
| BL-02 | Majāz (lughawī dan ‘aqlī, mursal): makna asli dan makna kiasan                                              | Wikipedia Arab «مجاز (بلاغة)» (halaman harus dicek); karya klasik di Wikisource                | ⬜                              |
| BL-03 | Isti‘ārah: tasybīh yang salah satu sisinya dibuang; jenis dasar                                             | Wikipedia Arab «استعارة»; Asrār al-Balāghah bila teksnya tersedia di Wikisource (pertanyaan 3) | ⬜                              |
| BL-04 | Kināyah                                                                                                     | Wikipedia Arab «كناية»                                                                         | ⬜                              |
| BL-05 | Titik cek bayān: pada kalimat baru, menunjuk unsur tasybīh dan menjelaskan makna kiasan dengan kata sendiri | Rencana ini (titik cek usulan riset bagian 3.3)                                                | ⬜ direncanakan                 |
| BL-06 | Khabar dan insyā’ (ma‘ānī); sesudah L7                                                                      | Wikipedia Arab «علم المعاني (بلاغة)»; Dalā’il al-I‘jāz bila sebagian teksnya dibutuhkan        | ⬜                              |
| BL-07 | Qaṣr                                                                                                        | Idem                                                                                           | ⬜                              |
| BL-08 | Faṣl dan waṣl; ījāz, iṭnāb, musāwāh                                                                         | Idem; handbook UIN Jakarta hanya sebagai urutan                                                | ⬜                              |
| BL-09 | Titik cek ma‘ānī: membedakan khabar dan insyā’ pada kalimat baru                                            | Rencana ini                                                                                    | ⬜ direncanakan                 |
| BL-10 | Badī‘ ma‘nawiyyah (ṭibāq, muqābalah, tauriyah dan sejenisnya)                                               | Wikipedia Arab «علم البديع»; Mafātīḥ al-‘Ulūm untuk definisi klasik bila ada                   | ⬜                              |
| BL-11 | Badī‘ lafẓiyyah (jinās, saj‘ dan sejenisnya)                                                                | Idem                                                                                           | ⬜                              |
| BL-12 | Titik cek L8 menyeluruh                                                                                     | Rencana ini                                                                                    | ⬜ direncanakan                 |

Daftar topik BL-02 sampai BL-11 mengikuti bagian 3.2 riset (baris L8): "bayān (tasybīh, majāz, isti‘ārah, kināyah), ma‘ānī (khabar, insyā’, qaṣr; faṣl-waṣl; ījāz, iṭnāb, musāwāh), badī‘ (ma‘nawiyyah, lafẓiyyah)". Contoh di dalam kurung pada BL-10 dan BL-11 adalah tambahan penyusun; isi pastinya ditentukan saat tahapan itu ditulis, dari sumber yang tercatat.

## 5. Titik cek

Riset (bagian 3.3) mengusulkan satu titik cek L8: "Pada kalimat baru: menunjuk unsur tasybīh, membedakan khabar dan insyā’, menjelaskan makna kiasan dengan kata sendiri" (CP 9941 MAPK Fase F, balāghah, PDF 106). Ini dipecah menjadi tiga titik cek kecil supaya bisa diterbitkan bertahap:

| Titik cek | Setelah | Bukti yang diamati                                                      | Status       |
| --------- | ------- | ----------------------------------------------------------------------- | ------------ |
| BL-05     | BL-04   | Menunjuk unsur tasybīh dan menjelaskan makna kiasan dengan kata sendiri | direncanakan |
| BL-09     | BL-08   | Membedakan khabar dan insyā’ pada kalimat baru                          | direncanakan |
| BL-12     | BL-11   | Gabungan ketiganya pada kalimat atau petikan baru                       | direncanakan |

Titik cek ini belum berupa soal. Latihan makna BL-01 saat ini belum mencatat bukti ke peta (tidak ada kompetensi yang dituju), sama seperti latihan varian tasyahud di cabang CB-02.

## 6. Batas berkas

Pekerjaan balāghah dibuat agar tabrakan dengan sesi lain (Tahap 8, Tahap 9 dan Percakapan) sekecil mungkin.

| Berkas                                                                                | Isi bagian balāghah                                                                                                 |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/lib/content/balaghah-*.ts` (baru, satu modul per pelajaran)                      | Isi, sumber dan soal tiap pelajaran                                                                                 |
| `src/routes/belajar/balaghah-*/` (baru)                                               | Halaman pelajaran, sama seperti `belajar/varian-tasyahud/`                                                          |
| `src/lib/content/roadmap.ts`                                                          | Hanya tautan di `balaghahLinks` dan satu cabang `branch-balaghah`; tidak menyentuh tahap, langkah atau titik cek    |
| `src/lib/content/jenjang-map.ts`                                                      | Satu baris di `branchLevels` dan satu catatan di `mappingNotes`                                                     |
| `src/lib/components/learning/JenjangOverview.svelte`                                  | Daftar cabang di kartu jenjang (berlaku untuk jenjang mana pun yang punya cabang)                                   |
| `data/sources/registry.json`                                                          | Sumber dan catatan per halaman yang dipakai balāghah                                                                |
| `src/lib/content/competencies.ts`, `IMPLEMENTATION_STATUS.md` dan kepala rencana lain | **Tidak diubah** oleh KB-08                                                                                         |
| `docs/plans/implementation-status.json`                                               | Satu entri `balaghah.md` ditambahkan karena uji audit rencana mewajibkan setiap berkas di `docs/plans/` punya entri |

Cabang ditaruh di `stage-7` hanya karena setiap cabang membutuhkan satu tahap sebagai tempat tampil (tahap terakhir yang ada saat BL-01 ditulis); itu bukan pernyataan bahwa balāghah mengikuti Tahap 7. Memindahkannya cukup mengubah `stageId`.

## 7. Sumber per topik

Hanya sumber yang lolos [kebijakan hak cipta](../data/copyright-policy.md) yang didaftarkan di `data/sources/registry.json`.

### Terdaftar atau akan didaftarkan

| Sumber                                                              | Status lisensi                                                      | Pemakaian                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wikipedia Arab (`wikipedia-ar`)                                     | CC BY-SA 4.0                                                        | Rujukan konsep per artikel; artikel «تشبيه» juga memberi dua contoh yang diadaptasi dengan atribusi (status `kutipan` di registri); kalimat lain ditulis proyek. Artikel «تشبيه» (revisi 76459664) terdaftar; «استعارة», «كناية», «علم البيان», «علم المعاني (بلاغة)» dan «علم البديع» ada di Wikipedia dan didaftarkan saat tahapannya ditulis, setelah dibaca penuh |
| Wikisource Arab: Mafātīḥ al-‘Ulūm (al-Khwārizmī, w. 387 H)          | Teks domain publik; salinan CC BY-SA 4.0                            | Satu definisi pendek, dikutip dengan atribusi (terdaftar)                                                                                                                                                                                                                                                                                                             |
| Wikisource Arab: Dalā’il al-I‘jāz (al-Jurjānī, w. 471 H)            | Teks domain publik; salinan CC BY-SA 4.0                            | Rujukan ejaan (dua kata disebut di catatan selisih naskah; status `kutipan` di registri) dan, untuk BL-06, rujukan bab ma‘ānī                                                                                                                                                                                                                                         |
| Wikisource Arab: Mu‘allaqah Imru’ al-Qays                           | Syair domain publik; salinan CC BY-SA 4.0                           | Dua syatr (setengah bait) contoh (terdaftar)                                                                                                                                                                                                                                                                                                                          |
| Tanzil Uthmani 1.1 (`tanzil-uthmani`)                               | CC BY 3.0, teks apa adanya, atribusi dan tautan ke tanzil.net       | Potongan ayat; sudah terdaftar                                                                                                                                                                                                                                                                                                                                        |
| QuranEnc `indonesian_affairs` 1.0.1 (`quranenc-indonesian-affairs`) | Syarat QuranEnc (D-3): tanpa perubahan, atribusi, versi ditampilkan | Terjemahan ayat yang dikutip (terdaftar)                                                                                                                                                                                                                                                                                                                              |

Wikisource menggolongkan halaman Mafātīḥ al-‘Ulūm dan Mu‘allaqah sebagai berasal dari sumber yang tidak diketahui (diperiksa sesi utama, 11 Desember 2026), jadi edisi cetak yang disalin tidak tercatat; ini dicatat di registri dan di [kebijakan hak cipta](../data/copyright-policy.md). Ketiga halaman Wikisource berstatus `kutipan` di registri karena teks pendeknya disalin dengan atribusi.

### Hanya sebagai urutan atau pembanding

- Buku BTU Kemenag, KD KMA 183, CP 9941 dan 3302, KMA 939 dan 942/2024, Kepdirjen 6842/2015, silabus perguruan tinggi dan handbook UIN Jakarta: dipakai untuk urutan dan daftar topik saja, tanpa menyalin teks (D-11 butir 2). Rinciannya ada di riset kurikulum.

### Tidak dipakai, dan pertanyaan untuk pemilik

- **Jawāhir al-Balāghah (Aḥmad al-Hāshimī, w. 1943).** Kitab yang sangat sering dipakai di madrasah dan pesantren. Saat KB-08 ditulis, pencarian judul itu di Wikisource Arab tidak menemukan salinan. OpenITI adalah sumber teks klasik terbuka yang sudah tercatat di registri (`openiti`), tetapi berlisensi CC BY-NC-SA 4.0, sehingga syarat NonCommercial harus diselaraskan dengan lisensi konten proyek sebelum impor; apakah OpenITI memuat kitab ini tidak diperiksa. Penulisnya berstatus wafat 1943 menurut Wikipedia Arab; apakah kitabnya domain publik di yurisdiksi yang relevan dan apakah suntingan modern punya hak sendiri adalah soal hukum yang tidak disimpulkan di sini dan sebaiknya ditanyakan ke penasihat hukum. **Kitab ini tidak dipakai sampai ada salinan terbuka yang statusnya tercatat** (pertanyaan 2).
- **Asrār al-Balāghah (al-Jurjānī).** Halaman judulnya ada di Wikisource Arab, tetapi isinya tidak tersedia sebagai teks di halaman itu saat dicek. Tidak dipakai sampai teksnya ditemukan (pertanyaan 3).
- Buku modern (Hifni Nashif, ‘Alī al-Jārim dan Muṣṭafā Amīn, dan sejenisnya), situs kitab dengan lisensi tidak jelas dan terjemahan Indonesia berhak cipta: tidak dipakai.

### Gerbang khusus contoh Al-Qur’an dan syair

Riset (kekurangan 13) menyebut contoh Qur’ani dan syair membutuhkan gerbang khusus. Usulan gerbang untuk setiap butir balāghah:

1. Ayat: satu ayat pendek, teks Tanzil apa adanya dengan pemberitahuan Tanzil, terjemahan QuranEnc apa adanya dengan kredit Kemenag, versi QuranEnc disimpan per ayat dan ditampilkan, label "menunggu tinjauan ustadz", tanpa tafsir proyek. Unsur yang tafsirnya diperselisihkan (misalnya sifat yang sama pada tasybīh) ditulis "tidak disebut dalam ayat" dan diserahkan ke ustadz.
2. Syair: karya domain publik, baris dikutip dengan penulis, karya dan tautan salinan; rangka huruf mengikuti salinan, harakat tambahan diberi label; terjemahan dan glos diberi label penyusun.
3. Kutipan karya klasik hanya definisi atau contoh pendek, tidak satu bab.
4. Selisih naskah dicatat, dan butir yang selisihnya belum diperiksa tidak dipakai (contoh: الحشف dan الخشف pada bait Imru’ al-Qays tentang hati burung; lihat halaman BL-01).

Gerbang ini adalah usulan; yang sudah berlaku hanya D-2, D-3, D-9 dan D-10.

## 8. Catatan cakupan L9 (opsional)

L9 di luar cakupan jalur utama dan tidak ada di madrasah (riset bagian 3.2 dan 4.5, kekurangan 14). Riset menyebut isinya: ‘arūḍ dan qawāfī, fiqh al-lughah, dilālah dan ma‘ājim, aṣwāt, tarjamah dua arah, serta Alfiyyah dan Mughnī al-Labīb. **‘Arūḍ, fiqh al-lughah dan tarjamah tidak diusulkan** untuk jalur utama maupun untuk cabang saat ini. KB-08 tidak membuat pelajaran L9. Pelajar yang ingin lanjut sendiri memakai tautan pendamping L9 dari KB-09 (tautan saja).

## 9. Pertanyaan untuk pemilik

1. **Urutan.** Tetap bayān, ma‘ānī, badī‘ (bagian 2), atau ma‘ānī dulu agar selaras dengan CP 9941 dan MAPK BTU 2025?
2. **Jawāhir al-Balāghah.** Adakah salinan terbuka yang boleh dipakai (dan status lisensinya tercatat), atau kitab ini sengaja tidak dipakai?
3. **Asrār al-Balāghah dan karya klasik lain.** Bolehkah penyusun mencari teksnya di tempat terbuka lain (misalnya Wikisource dengan teks bab), dengan aturan yang sama?
4. **Kompetensi balāghah.** Apakah kompetensi baru (misalnya CB-29 dan seterusnya) ditambahkan ke graf kompetensi agar latihan makna balāghah mencatat bukti ke peta, atau latihan dibiarkan terlepas seperti latihan varian tasyahud?
5. **Tempat cabang.** Cabang `branch-balaghah` ditaruh di Tahap 7 sebagai tempat tampil. Apakah lebih baik dipindah ke tahap lain atau dijadikan tahap opsional sendiri (seperti Iqra) setelah Tahap 8 dan 9 ada?
6. **Edisi terjemahan.** Sesi utama mencocokkan QuranEnc 1.0.1 dengan quran.kemenag.go.id pada 11 Desember 2026: 101:4 dan 55:58 sama, 101:5 dan beberapa ayat Al-Fatihah berbeda. Hasil lengkap di [pemeriksaan edisi](../content/quranenc-kemenag-cek-edisi.md); nama edisi QuranEnc belum bisa dipastikan. Apakah situs tetap memakai QuranEnc dengan catatan beda edisi, dan siapa yang menanyakan nama edisinya?
7. **Balāghah di jalur utama atau cabang.** ADR-004 D-11 butir 1 menyebut jalur utama mencakup balāghah, sedangkan riset (kekurangan 13) dan rencana ini menaruhnya di cabang Pendalaman dulu. Mana yang dikehendaki pemilik, dan kapan balāghah naik ke jalur utama?

## 10. Yang belum dikerjakan (celah)

- BL-00 dan BL-02 sampai BL-12 belum ditulis.
- Semua butir BL-01 menunggu tinjauan ustadz akhir (D-9). Yang perlu perhatian khusus: terjemahan dan glos dua syatr Imru’ al-Qays, harakat tambahan pada kedua baris, nama jenis tasybīh pada kalimat contoh dan penyebutan "sifat yang sama" pada tiap kalimat.
- Latihan makna BL-01 belum mencatat bukti ke peta (tanpa kompetensi; pertanyaan 4).
- Nama edisi QuranEnc 1.0.1 belum pasti dan 101:5 berbeda dari edisi Kemenag terbaru (pertanyaan 6). Uji perangkat nyata untuk huruf Arab dan harakat belum dilakukan.
- Pemeriksaan bahasa dilakukan penyusun terhadap sumber yang tercantum; tidak ada pemeriksaan bahasa terpisah (aturan sesi: tanpa Fable dan tanpa agen).
