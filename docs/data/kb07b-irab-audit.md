# KB-07b: audit Tahap 9 nahwu i‘rab

**Tanggal:** 12 Desember 2026 · **Status konten:** `draft`. Ini bukan sertifikasi keakuratan linguistik dan bukan pengganti tinjauan ustadz akhir (ADR-004 D-9, D-11).

KB-07b menambahkan Tahap 9 (jenjang L7) di peta belajar: latihan i‘rab kalimat baru dengan alasan, peta marfū‘āt, manṣūbāt, majrūrāt dan tawābi‘ sebagai rujukan, dan titik cek. Dasar urutan: [rencana kurikulum berjenjang](../plans/kurikulum-berjenjang.md) (KB-07) dan riset bagian 3.2 (baris L7) serta 4.5 (kekurangan 8 dan 11). Kalimat, soal dan penjelasan ditulis proyek; sumber hanya memeriksa daftar, istilah dan kaidah. Pemeriksaan bahasa dilakukan sendiri oleh sesi pengerjaan terhadap dokumen sumber, tanpa Fable dan tanpa agen.

## Cakupan: tidak ada kaidah baru

Semua topik kekurangan 8 sudah punya kaidah di `/kaidah/`. Yang ditambahkan adalah jalur, titik cek dan peta rujukan.

| Topik                | Kaidah yang sudah ada                |
| -------------------- | ------------------------------------ |
| Kāna dan saudaranya  | `g04.nawasikh`, `g04.kana-sisters`   |
| Inna dan saudaranya  | `g04.nawasikh`, `g04.inna-sisters`   |
| Al-asmā’ al-khamsa   | `g03.asma-khamsa`                    |
| Khabar muqaddam      | `g04.khabar-types`                   |
| Lā nāfiyah li-l-jins | `g04.la-jins`                        |
| Istitsnā’            | `g05.istitsna-edge`, `g05.adjuncts`  |
| Tamyīz               | `g05.adjuncts`, `g05.tamyiz-numbers` |
| Ḥāl                  | `g05.hal-types`, `g05.adjuncts`      |
| Syarat               | `g05.conditions`                     |

Butir peta yang **belum** punya kaidah, ditandai di `/kaidah/peta-irab/` dan tidak diisi dengan penjelasan baru: maṣdar sebagai maf‘ūl muṭlaq, maf‘ūl min ajlih, maf‘ūl ma‘ah, tawkīd dan badal. Kelimanya adalah bahan untuk tugas lanjutan.

## Yang ditambahkan

| Bagian       | Isi                                                                                                                                                                                                                                      | Lokasi                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Kompetensi   | CB-40 (peta i‘rab) dan CB-41 (i‘rab kalimat baru dengan alasan), lima prasyarat lunak. ID dipilih CB-40 dan CB-41 supaya tidak bentrok dengan CB-29 sampai CB-31 milik Tahap 8 (KB-07a) dan tugas paralel lain; lompatan nomor disengaja | `competencies.ts`, `COMPETENCY_GRAPH.md`                |
| Pelajaran    | `lesson-i9-01` (8 soal makna, 11 contoh) dan `lesson-i9-02` (6 soal makna, bedah per kata enam kalimat)                                                                                                                                  | `lessons/irab-lessons.ts`                               |
| Tahap 9      | Dua langkah dan titik cek 40 soal di `/belajar/checkpoint-9/`, ID `rm06-stage9-*`                                                                                                                                                        | `roadmap.ts`, `checkpoints-stage9.ts`                   |
| Peta rujukan | `/kaidah/peta-irab/`: enam kelompok, 38 butir, tautan ke kaidah, contoh dari bank kalimat, tautan sumber; cabang rujukan `branch-irab-reference` di Tahap 9                                                                              | `irab-map.ts`, `routes/kaidah/peta-irab/`, `roadmap.ts` |
| Jenjang      | CB-40, CB-41 dan kedua langkah ke L7                                                                                                                                                                                                     | `jenjang-map.ts`                                        |

## Sumber dan cara diperiksa

| Sumber                                                                    | Yang dibaca pada 12 Desember 2026                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Al-Ājurrūmiyyah (Wikisource Arab)                                         | Daftar: marfū‘āt tujuh, manṣūbāt (teks berkata lima belas dan menyebut empat belas nama), makhfūḍāt tiga, tawābi‘ empat; bab ḥāl, tamyīz, istitsnā’, lā, munādā, ‘aṭf                                                                                                                                                                                                                                   |
| Madinah Arabic, pelajaran 5, 9, 36, 55, 56, 57, 58, 59, 60, 61, 64 dan 66 | Bagian pembuka (bagian 1) dibaca pada 12 Desember 2026. Dipakai: 5 (muḍāf dan muḍāf ilaih), 9 (frasa sifat), 36 (kasus muḍāri‘), 55 (dual), 56 (jamak mudzakkar sālim), 57 (enam isim), 59, 60 dan 61 (kāna, inna, lā), 64 (pelaku), 66 (objek langsung). Pelajaran 58 dibaca tetapi tidak dikutip: pembukanya tidak menyebut kasus mubtada’ dan khabar, jadi butir itu hanya bersumber Al-Ājurrūmiyyah |

Daftar manṣūbāt: teks menyebut “lima belas” tetapi hanya empat belas nama tertulis. Peta memakai nama-nama yang tertulis dan menggabungkan ẓarf zamān dan ẓarf makān menjadi satu butir, sehingga ada tiga belas butir. Selisih ini dicatat untuk tinjauan ustadz.

## Bank soal dan jaminan satu jawaban benar

Soal dibangkitkan oleh `scripts/build-irab-questions.py` dari bank 31 kalimat pendek (`lessons/irab-bank.ts`, hanya dipakai uji). Setiap soal menandai satu kata dengan « » dan memberi tiga pilihan:

- **I‘rab (CB-41):** tiga pilihan selalu berstatus berbeda (marfū‘, manṣūb, majrūr, atau marfū‘, manṣūb, majzūm untuk muḍāri‘), jadi tepat satu benar. Pembahasan menyebut status dan tanda yang benar dan menamai kedua pengecoh sebagai salah karena status kata itu lain.
- **Kelompok (CB-40):** marfū‘āt, manṣūbāt atau majrūrāt, diturunkan dari status kata.
- **Kaidah (CB-40):** pengecoh dipilih dari kaidah yang tidak menjelaskan kata itu. Kata yang tandanya dijelaskan satu kaidah dan kedudukannya kaidah lain (misalnya عِشْرِينَ: tanda yā’ jamak sālim, kedudukan maf‘ūl bih) hanya menawarkan satu dari keduanya.
- **Tābi‘ (CB-40):** na‘t, ‘aṭf atau muḍāf ilaih.

Uji `irab-lessons.spec.ts` memeriksa bahwa setiap stimulus adalah kalimat dari bank, bahwa status jawaban benar sama dengan status di bank, bahwa tiga pilihan berstatus berbeda, dan bahwa pembahasan menyebut kedua pengecoh dan status yang benar. Pelajaran dari KB-05a mengenai orang, jumlah dan jenis diterapkan: pembahasan pengecoh menyebut status dan fungsi yang benar, bukan pernyataan orang atau jumlah yang keliru.

## Jenjang

Kompetensi dan kedua langkah dipetakan ke L7 (riset bagian 3.2: i‘rab dan marfū‘āt, manṣūbāt, majrūrāt, tawābi‘ ada di baris L7). Kaidah yang ditaut tetap di jenjangnya masing-masing (L1 sampai L7); peta tidak memindahkan kaidah.

## Batas dan hal untuk tinjauan ustadz akhir

- Tiga puluh tiga dari 38 butir peta hanya menaut kaidah yang ada; lima butir tanpa kaidah dicatat di atas.
- Madinah Arabic hanya dibaca bagian pembukanya (bagian 1); bagian lain tiap pelajaran tidak dibuka.
- Penjelasan “mengapa” tiap tanda adalah ringkasan penulis berdasarkan daftar Al-Ājurrūmiyyah dan kaidah situs ini; beberapa rumusan (misalnya munādā mufrad nakirah maqṣūdah mabnī pada ḍamma) diambil dari bab munādā Al-Ājurrūmiyyah dan kaidah `g04.munada`.
- Kalimat bank diberi harakat penuh oleh penulis; dua kalimat (S19 tamyīz tiga sampai sepuluh, S20 munādā) mengikuti pola contoh kaidah G-05 dan KB-05b, bukan kalimat baru dari sumber.
- Tahap 8 (sharaf, KB-07a) sudah ada di peta; Tahap 9 mengikutinya. Nomor kompetensi melompat dari CB-31 ke CB-40 dengan sengaja.
- Semua butir berstatus draf dan belum ditinjau ustadz.

## Untuk daftar tinjauan ustadz akhir

- **Ism lā:** soal dan peta menyebutnya “manṣūb” dengan tanda fatḥa tanpa tanwin, mengikuti Al-Ājurrūmiyyah (nakirah dinaṣabkan tanpa tanwin). Banyak ulama menyebutnya mabnī ‘alā al-fatḥ; label “manṣūb” adalah pilihan penyajian.
- **ثَلَاثَةَ أَقْلَامٍ:** أَقْلَامٍ diberi label “muḍāf ilaih (yang dihitung)”. Al-Ājurrūmiyyah tidak membahas bilangan tiga sampai sepuluh, dan sebagian buku menyebutnya tamyīz. Kaidah situs `g05.tamyiz-numbers` memakai “tamyīz”; label soal memilih muḍāf ilaih karena iḍāfah bilangan tampak pada ثَلَاثَةَ yang tidak bertanwin. Status majrūr tidak diperdebatkan.
- **عِشْرِينَ:** diperlakukan seperti jamak mudzakkar sālim (mulḥaq), bukan jamak mudzakkar sālim sebenarnya.
- **Al-asmā’ al-khamsa:** nama kaidah di situs memakai “lima”, sedangkan Al-Ājurrūmiyyah dan Madinah Arabic 57 menyebut enam isim (dengan هَنٌ). Teks baru menyebut keduanya.
- **Munādā:** hanya mufrad ‘alam dan nakirah maqṣūdah yang mabnī pada ḍamma; nakirah ghayr maqṣūdah, muḍāf dan syibh muḍāf manṣūb (Al-Ājurrūmiyyah, bab munādā). Contoh bank hanya memakai nakirah maqṣūdah (يَا طَالِبُ).
- **Kāna:** disebut fi‘il nāqiṣ (nāsikh) yang ditasrif penuh; di antara saudaranya hanya لَيْسَ yang jāmid.
- **Pengecoh tawkīd:** soal jenis tābi‘ memakai “Tawkīd (penegasan)” sebagai pengecoh, padahal situs belum punya kaidah tawkīd. Pelajaran peta i‘rab memberi definisi satu kalimat dari Al-Ājurrūmiyyah (bāb at-tawkīd: tābi‘ yang mengikuti yang ditegaskan dalam kasus dan ketentuannya), tanpa contoh kalimat.

## Uji

- Unit: `irab-lessons.spec.ts`, `irab-map.spec.ts`, `checkpoints-stage9.spec.ts`, dan angka di `competencies.spec.ts`, `roadmap.spec.ts`, `presentation.spec.ts`.
- E2E (tanpa JavaScript dan ponsel 375 px): `kb07b-irab.e2e.ts`; angka di `learning-roadmap`, `roadmap-progress`, `static-html` dan `vp04-coverage` diperbarui.
- Gerbang lokal: `bun run verify:local`.
