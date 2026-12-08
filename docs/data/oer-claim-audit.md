# OER-05: audit empat jenis klaim untuk materi OER

**8 Desember 2026 · semua materi berstatus `draft` (ADR-004 D-9) · issue [#55](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/55)**

Dokumen ini mencatat, per butir, apa yang sudah dan belum diperiksa pada setiap materi OER: nisbah, maṣdar, isim fā‘il dan maf‘ūl, ‘amal, dan delapan bacaan dokumen formal baru (OER-03). Daftar butir di bagian bawah dihasilkan dari kode konten (`src/lib/content/oer-claim-audit.ts` dan `oer-review-ledger.ts`), sehingga daftar tidak dapat menyimpang dari halaman; uji unit `oer-claim-audit.spec.ts` gagal bila dokumen ini tertinggal.

Pemeriksaan ini tidak menggantikan tinjauan ustadz yang dilakukan sekali di akhir jalur, dan bukan uji pembelajar (OER-06).

## Empat jenis klaim

| Jenis         | Yang diperiksa                                                                                                                                                     | Butir                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| **Kaidah**    | Pernyataan nahwu atau sharaf: pola, kesesuaian, syarat, tanda i‘rāb. Dicek ke bab kitab terbuka (Ājurrūmiyyah, Qaṭr an-Nadā, Ibn ‘Aqīl) atau halaman buku terbuka. | kaidah, catatan i‘rāb                        |
| **Leksikal**  | Bentuk dan arti kata. Dicek ke entri kamus (Wiktionary), kosakata MSA proyek (LM-02) atau keluarga akar (KA).                                                      | lema, pasangan verba–maṣdar, glos kata kunci |
| **Contoh**    | Kalimat atau frasa Arab buatan proyek: harakat, i‘rāb, kewajaran MSA. Tidak ada sumber yang dapat memeriksa kalimat orisinal, jadi diperiksa pemeriksa bahasa.     | stimulus latihan, baris bacaan               |
| **Pedagogis** | Soal, jawaban kunci, alasan dan terjemahan Indonesia: apakah tepat satu jawaban dapat dipertahankan dari teks, dan apakah alasan tidak melebihi isi teks.          | soal latihan, soal pemahaman                 |

## Arti status

| Status          | Arti                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bersumber`     | Sumber tingkat bab atau entri mendukung klaim, dan tidak ada batas yang tercatat.                                                                                         |
| `sebagian`      | Ada sumber, tetapi satu sumber saja, atau sebagian klaim adalah penerapan penulis, atau teks sumber rusak atau hanya sebagian dibaca. Batasnya tercatat di kolom catatan. |
| `model`         | Kalimat atau soal orisinal; pemeriksa bahasa independen (Fable) memeriksanya dan tidak ada temuan yang tersisa.                                                           |
| `model-catatan` | Seperti `model`, tetapi pemeriksa menandai butir tidak pasti atau berkeyakinan rendah dan butir dibiarkan.                                                                |
| `belum`         | Belum ada pemeriksaan tingkat butir. Pada saat penulisan tidak ada butir berstatus ini.                                                                                   |

Status `model` tidak berarti terverifikasi oleh penutur Arab atau ustadz. Status `bersumber` tidak berarti seluruh kalimat contoh benar: sumber mendukung kaidah dan arti kata, bukan kalimat buatan proyek.

## Metode

- **Pemeriksa.** Fable (model independen dari penulis) lewat Agent tool, dalam sesi read-only: tidak boleh mengubah berkas. Pemeriksa membaca file konten dan diminta memeriksa harakat, i‘rāb, kewajaran MSA, terjemahan dan soal Indonesia, serta titik kritis seperti istilah keagamaan dan ambiguitas. Pemeriksa tidak diberi kesimpulan penulis.
- **Sumber yang dibuka penulis.** Teks Ājurrūmiyyah dan Qaṭr an-Nadā di Wikisource Arab diunduh dan setiap klaim i‘rāb pada bacaan baru dicocokkan dengan bab yang dikutip; Syarḥ Ibn ‘Aqīl (bab al-mawṣūl) untuk مَنْ. Setiap lema baru dicek di halaman Wiktionary-nya pada 8 Desember 2026 dan dicatat di `data/sources/registry.json`.
- **Bukan sumber kaidah.** Madinah Arabic hanya dipakai untuk urutan topik, sesuai aturan lisensi proyek. LibreTexts memberi kerangka nisbah dan maṣdar; tidak ada halaman LibreTexts yang dikutip untuk bacaan baru.
- **Cakupan pemeriksa Fable di PR ini.** Delapan bacaan baru (dua putaran) dan, satu putaran lalu satu putaran ulang pada butir yang berubah, seluruh nisbah (3 kaidah, 20 latihan) dan maṣdar (13 lema, 4 kaidah, 52 latihan). Audit 17 November 2026 menyatakan latihan maṣdar m01–m20 dan lima lema pertama belum diaudit per kalimat; m21–m52 dan lema lainnya sudah diaudit pada 25 November 2026 (Form III–IX dan lanjutan) dan diperiksa lagi di sini, sehingga kolom bukti menyebut keduanya. Nisbah belum pernah diaudit sebelumnya. Isim fā‘il dan maf‘ūl serta ‘amal sudah diaudit per butir pada 20 dan 25 November 2026 ([audit partisip](../research/2026-11-20-participle-source-audit.md), [audit Form III–IX](../research/2026-11-25-g02-forms-iii-ix-audit.md), [audit lanjutan](../research/2026-11-25-g02-continuation-audit.md)); butir itu tidak diperiksa ulang dan statusnya mengacu pada audit tersebut.

## Hasil

### Putaran 1

| Materi                              | Butir diperiksa                            | Hasil                                                                                                    |
| ----------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Bacaan dokumen (empat bacaan awal)  | harakat, 17 catatan i‘rāb, 16 soal, 4 teks | 2 kesalahan, 9 perlu perbaikan, 17 catatan kecil                                                         |
| Bacaan dokumen (empat bacaan akhir) | harakat, 20 catatan i‘rāb, 18 soal, 4 teks | 3 kesalahan, 8 perlu perbaikan, 18 catatan kecil                                                         |
| Nisbah                              | 3 kaidah, 20 latihan                       | 10 butir perlu perbaikan, 1 tidak pasti, 12 benar; tidak ada kesalahan harakat                           |
| Maṣdar                              | 13 lema, 4 kaidah, 52 latihan              | 5 butir perlu perbaikan (4 kaidah, m10), 1 tidak pasti (m48), sisanya benar; tidak ada kesalahan harakat |

Kesalahan pada bacaan: `مِلْءُ` (seharusnya `مَلْءُ` untuk maṣdar “mengisi”), klaim keliru bahwa يَكُونَ adalah saudara كَانَ, penjelasan kasrah dan tanwin pada أُخْرَى yang salah sebab, penghitungan “tiga iḍāfah” untuk dua iḍāfah, dan criticalNote jadwal yang salah menyebut semua baris bernama hari dan berkalimat nominal. Pada nisbah: alasan latihan yang menyebut “sifat kedua” padahal hanya satu sifat, dan dua kaidah yang dikutip pada sumber yang tidak memuatnya. Pada maṣdar: m10 menyebut “isim maṣdar” (istilah teknis lain) untuk maṣdar sejati, dan tiga bukti kaidah mengutip halaman yang tidak memuat klaimnya.

Diterapkan: semua kesalahan dan perbaikan kaidah serta bukti; sebagian besar catatan kecil. Contoh perubahan isi bacaan: formulir kini menutup dengan `لَا تُقْبَلُ الِاسْتِمَارَاتُ النَّاقِصَةُ`; pengumuman memakai `الْمَكْتَبَةُ مَفْتُوحَةٌ لِلْجَمِيعِ`; petunjuk memakai `قَبْلَ انْتِهَاءِ الْأُسْبُوعِ الثَّانِي` agar tidak terbaca “akhir pekan” (weekend); surat memakai `وَأُرْفِقُ بِهَذِهِ الرِّسَالَةِ`; `نُسْخَةٌ رَقْمِيَّةٌ` menggantikan `صَفْحَةٌ رَقْمِيَّةٌ` pada nis-08.

### Putaran 2

Hanya butir yang berubah dikirim ulang, ditambah keputusan yang sengaja tidak diterapkan.

| Materi                                 | Hasil                                                                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Bacaan dokumen (empat bacaan awal)     | Tidak ada kesalahan Arab, harakat atau i‘rāb. 1 perbaikan alasan soal, 3 catatan kecil.                               |
| Bacaan dokumen (empat bacaan akhir)    | Tidak ada kesalahan Arab, harakat atau i‘rāb. 2 perbaikan keterangan i‘rāb, 8 catatan kecil.                          |
| Nisbah dan maṣdar (butir yang berubah) | Tidak ada kesalahan Arab. 1 kesalahan kode (`as const as const`), 3 perbaikan bukti dan makna (m40), 3 catatan kecil. |

Semua temuan putaran 2 diterapkan. Karena temuan putaran 2 berupa redaksi keterangan, bukan kesalahan Arab, harakat atau i‘rāb, putaran ketiga tidak dijalankan (selaras dengan audit 25 November 2026).

### Temuan yang tidak diterapkan

Keputusan penulis, dan Fable menyatakan semuanya tetap dapat dipertahankan:

- أَحْضِرِ tetap, tidak diganti أَبْرِزِ.
- الْقَادِمِ, الرَّئِيسِيِّ, أَعْلَنَ عَنْ dan يُمْكِنُ لِـ tetap; dua yang terakhir ditandai di catatan bacaan pengumuman.
- `شَهَادَةٍ مِنْ جَامِعَةٍ` tetap: Wiktionary tidak memuat entri sifat nisbah جَامِعِيّ, sehingga bentuk yang lebih lazim di iklan lowongan, `شَهَادَةٍ جَامِعِيَّةٍ`, tidak dipakai. Ini batas sumber, bukan alasan kebahasaan; tinjau ulang pada tinjauan pengajar.
- Ejaan الْإِلِكْتْرُونِيّ mengikuti daftar kosakata proyek.
- id `qatala` dan `nazama`, pengulangan predikat pada latihan maṣdar, kasrah pada hamzat al-waṣl di tengah frasa (m15, m19, m39, m43), istilah “Form X” dalam teks Indonesia, serta label `preposition` pada latihan yang memakai ẓarf.
- Catatan kecil pada m03, m17, m29, m31, m33, m49 dan m52 (penjelasan tambahan atau pilihan kata) tidak diterapkan.

## Celah yang tetap terbuka

- **Tinjauan ustadz atau pengajar** atas semua materi, termasuk delapan bacaan baru. Semua butir berstatus `draft`. Daftar khusus untuk ustadz: nuansa keagamaan kata التَّوْفِيق (bacaan pemberitahuan) dan pilihan شَهَادَةٍ مِنْ جَامِعَةٍ.
- **Uji pembelajar (OER-06)** pada bacaan baru, bersama [#52](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/52).
- **Cek harakat bertumpuk di ponsel nyata.** E2E hanya menguji tanpa JavaScript, RTL dan lebar 375 px di peramban desktop.
- **Leksikal bacaan baru.** Lema baru memakai satu entri Wiktionary (status `sebagian`); aturan ADR-005 untuk status terverifikasi meminta dua sumber hulu independen. Kosakata MSA proyek yang sudah dua sumber ditandai `bersumber`.
- **Kaidah dengan batas.** Catatan i‘rāb yang menerapkan kaidah umum (khabar yang didahulukan, klausa `أَنْ` sebagai pengganti pelaku, tā’ ta’nīth dan kasrah penghubung, gender sebagai penentu rujukan na‘at) berstatus `sebagian` dengan batas yang tertulis di kolom catatan. Jamak benda tak berakal diikuti na‘at feminin tunggal belum dicek ke sumber tingkat bab, baik di nisbah maupun di formulir.
- **Isim fā‘il, maf‘ūl dan ‘amal.** Statusnya mengacu pada audit November 2026; aturan nā’ib al-fā‘il pada isim maf‘ūl bersumber pada artikel yang sebagian dibaca lewat ringkasan, dan perlu dicek ulang di kitab nahwu atau oleh pengajar.
- **OER-02 lanjutan.** Maṣdar Form II dan IV, akar lemah dan ‘amal sudah selesai lewat [#95](https://github.com/faiz-muttaqin/belajar-bahasa-arab/pull/95); tidak dikerjakan di sini.

## Memperbarui dokumen ini

Setelah mengubah konten OER atau `oer-review-ledger.ts`:

```bash
bun scripts/gen-oer-claim-audit.ts && bunx prettier --write docs/data/oer-claim-audit.md
```

## Daftar butir

<!-- oer-claim-audit:begin -->
<!-- oer-claim-audit rows=713 fingerprint=94534824 -->

### Ringkasan

| Materi                          | Klaim     | bersumber | sebagian | model | model-catatan | belum |
| ------------------------------- | --------- | --------: | -------: | ----: | ------------: | ----: |
| Nisbah (L-02)                   | Kaidah    |         0 |        3 |     0 |             0 |     0 |
| Nisbah (L-02)                   | Leksikal  |         0 |        4 |     0 |             0 |     0 |
| Nisbah (L-02)                   | Contoh    |         0 |        0 |    20 |             0 |     0 |
| Nisbah (L-02)                   | Pedagogis |         0 |        0 |    20 |             0 |     0 |
| Maṣdar (OER-02a)                | Kaidah    |         0 |        4 |     0 |             0 |     0 |
| Maṣdar (OER-02a)                | Leksikal  |         0 |       13 |     0 |             0 |     0 |
| Maṣdar (OER-02a)                | Contoh    |         0 |        0 |    52 |             0 |     0 |
| Maṣdar (OER-02a)                | Pedagogis |         0 |        0 |    52 |             0 |     0 |
| Isim fā‘il dan maf‘ūl (OER-02b) | Kaidah    |         0 |       11 |     0 |             0 |     0 |
| Isim fā‘il dan maf‘ūl (OER-02b) | Leksikal  |         0 |       26 |     0 |             0 |     0 |
| Isim fā‘il dan maf‘ūl (OER-02b) | Contoh    |         0 |        0 |   103 |             1 |     0 |
| Isim fā‘il dan maf‘ūl (OER-02b) | Pedagogis |         0 |        0 |   103 |             1 |     0 |
| ‘Amal isim fā‘il dan maf‘ūl     | Kaidah    |         1 |        3 |     0 |             0 |     0 |
| ‘Amal isim fā‘il dan maf‘ūl     | Contoh    |         0 |        0 |     6 |             1 |     0 |
| ‘Amal isim fā‘il dan maf‘ūl     | Pedagogis |         0 |        0 |     7 |             0 |     0 |
| Bacaan dokumen formal (OER-03)  | Kaidah    |        16 |       21 |     0 |             0 |     0 |
| Bacaan dokumen formal (OER-03)  | Leksikal  |        42 |      126 |     0 |             0 |     0 |
| Bacaan dokumen formal (OER-03)  | Contoh    |         0 |        0 |    43 |             0 |     0 |
| Bacaan dokumen formal (OER-03)  | Pedagogis |         0 |        0 |    34 |             0 |     0 |

### Nisbah (L-02)

Halaman: `/kaidah/nisbah/` · 47 butir klaim.

- `nisbah-gender` · Kaidah · **sebagian** · LibreTexts Intro to Arabic II 1.6 (CC BY 4.0); Madinah hanya urutan topik; disunting putaran 1 — Kerangka “bahasa, bidang, sistem” adalah rumusan proyek; LibreTexts 1.6 menjelaskan nisbah dari tempat, afiliasi dan profesi.
- `nisbah-agreement` · Kaidah · **sebagian** · LibreTexts Intro to Arabic II 1.6 (CC BY 4.0); Madinah hanya urutan topik; disunting putaran 1, disunting putaran 2 — Jamak benda tak berakal diikuti sifat feminin tunggal belum dicek ke sumber tingkat bab.
- `nisbah-predicate` · Kaidah · **sebagian** · LibreTexts Intro to Arabic II 1.6 (CC BY 4.0); Madinah hanya urutan topik; disunting putaran 1, disunting putaran 2 — Mubtada’ dan khabar marfū‘ bersumber pada Ājurrūmiyyah; pembeda frasa dan kalimat adalah rumusan proyek.
- `lema-arabic` · Leksikal · **sebagian** · Wiktionary Wiktionary · عربي; satu sumber
- `lema-official` · Leksikal · **sebagian** · Wiktionary Wiktionary · رسمي; satu sumber
- `lema-digital` · Leksikal · **sebagian** · Wiktionary Wiktionary · رقمي; satu sumber
- `lema-medical` · Leksikal · **sebagian** · Wiktionary Wiktionary · طبي; satu sumber
- `nis-01` · Contoh · **model** · tinjauan Fable OER-05
- `nis-01` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-02` · Contoh · **model** · tinjauan Fable OER-05
- `nis-02` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-03` · Contoh · **model** · tinjauan Fable OER-05
- `nis-03` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-04` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-04` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-05` · Contoh · **model** · tinjauan Fable OER-05
- `nis-05` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-06` · Contoh · **model** · tinjauan Fable OER-05
- `nis-06` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-07` · Contoh · **model** · tinjauan Fable OER-05
- `nis-07` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-08` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-08` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-09` · Contoh · **model** · tinjauan Fable OER-05
- `nis-09` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-10` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1, disunting putaran 2
- `nis-10` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1, disunting putaran 2
- `nis-11` · Contoh · **model** · tinjauan Fable OER-05
- `nis-11` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-12` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-12` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-13` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-13` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-14` · Contoh · **model** · tinjauan Fable OER-05
- `nis-14` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-15` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-15` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-16` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-16` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-17` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-17` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-18` · Contoh · **model** · tinjauan Fable OER-05
- `nis-18` · Pedagogis · **model** · tinjauan Fable OER-05
- `nis-19` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-19` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-20` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `nis-20` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1

### Maṣdar (OER-02a)

Halaman: `/kaidah/masdar/` · 121 butir klaim.

- `masdar-vs-verb` · Kaidah · **sebagian** · LibreTexts Elementary Arabic 5.2 (konsep) dan baris tabel verba Wiktionary; disunting putaran 1 — Definisi maṣdar bersumber; pernyataan tentang kala dan Form I adalah rumusan proyek.
- `masdar-as-noun` · Kaidah · **sebagian** · LibreTexts Elementary Arabic 5.2 (konsep) dan baris tabel verba Wiktionary; disunting putaran 1, disunting putaran 2 — Peran mubtada dan fā‘il adalah rumusan proyek; sumber hanya menunjukkan objek dan iḍāfah.
- `masdar-document` · Kaidah · **sebagian** · LibreTexts Elementary Arabic 5.2 (konsep) dan baris tabel verba Wiktionary; disunting putaran 1 — Pengamatan proyek; halaman sumber tidak membahas judul atau dokumen formal.
- `masdar-form-ii-iv` · Kaidah · **sebagian** · LibreTexts Elementary Arabic 5.2 (konsep) dan baris tabel verba Wiktionary; disunting putaran 1, disunting putaran 2 — Pola tidak tanpa pengecualian (تَفْعِلَة pada beberapa akar ṣaḥīḥ); bukti hanya dua pasangan di tabel verba.
- `kataba` · Leksikal · **sebagian** · Wiktionary كتب-1; tinjauan Fable OER-05
- `qaraa` · Leksikal · **sebagian** · Wiktionary قرأ-1; tinjauan Fable OER-05
- `darasa` · Leksikal · **sebagian** · Wiktionary درس-1; tinjauan Fable OER-05
- `istaamala` · Leksikal · **sebagian** · Wiktionary استعمل-X-1; tinjauan Fable OER-05
- `ijtamaa` · Leksikal · **sebagian** · Wiktionary اجتمع-VIII-1; tinjauan Fable OER-05
- `saada` · Leksikal · **sebagian** · Wiktionary ساعد-III-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `qatala` · Leksikal · **sebagian** · Wiktionary قاتل-III-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `taallama` · Leksikal · **sebagian** · Wiktionary تعلم-V-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `taawana` · Leksikal · **sebagian** · Wiktionary تعاون-VI-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `inqataa` · Leksikal · **sebagian** · Wiktionary انقطع-VII-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `ihmarra` · Leksikal · **sebagian** · Wiktionary احمر-IX-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `nazama` · Leksikal · **sebagian** · Wiktionary نظم-II-1; audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `arsala` · Leksikal · **sebagian** · Wiktionary أرسل-IV-1; audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m01` · Contoh · **model** · tinjauan Fable OER-05
- `m01` · Pedagogis · **model** · tinjauan Fable OER-05
- `m02` · Contoh · **model** · tinjauan Fable OER-05
- `m02` · Pedagogis · **model** · tinjauan Fable OER-05
- `m03` · Contoh · **model** · tinjauan Fable OER-05
- `m03` · Pedagogis · **model** · tinjauan Fable OER-05
- `m04` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m04` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m05` · Contoh · **model** · tinjauan Fable OER-05
- `m05` · Pedagogis · **model** · tinjauan Fable OER-05
- `m06` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m06` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m07` · Contoh · **model** · tinjauan Fable OER-05
- `m07` · Pedagogis · **model** · tinjauan Fable OER-05
- `m08` · Contoh · **model** · tinjauan Fable OER-05
- `m08` · Pedagogis · **model** · tinjauan Fable OER-05
- `m09` · Contoh · **model** · tinjauan Fable OER-05
- `m09` · Pedagogis · **model** · tinjauan Fable OER-05
- `m10` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m10` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m11` · Contoh · **model** · tinjauan Fable OER-05
- `m11` · Pedagogis · **model** · tinjauan Fable OER-05
- `m12` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m12` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m13` · Contoh · **model** · tinjauan Fable OER-05
- `m13` · Pedagogis · **model** · tinjauan Fable OER-05
- `m14` · Contoh · **model** · tinjauan Fable OER-05
- `m14` · Pedagogis · **model** · tinjauan Fable OER-05
- `m15` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m15` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `m16` · Contoh · **model** · tinjauan Fable OER-05
- `m16` · Pedagogis · **model** · tinjauan Fable OER-05
- `m17` · Contoh · **model** · tinjauan Fable OER-05
- `m17` · Pedagogis · **model** · tinjauan Fable OER-05
- `m18` · Contoh · **model** · tinjauan Fable OER-05
- `m18` · Pedagogis · **model** · tinjauan Fable OER-05
- `m19` · Contoh · **model** · tinjauan Fable OER-05
- `m19` · Pedagogis · **model** · tinjauan Fable OER-05
- `m20` · Contoh · **model** · tinjauan Fable OER-05
- `m20` · Pedagogis · **model** · tinjauan Fable OER-05
- `m21` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m21` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m22` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m22` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m23` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m23` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m24` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m24` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m25` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m25` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m26` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m26` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m27` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m27` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m28` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m28` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m29` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m29` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m30` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m30` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m31` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m31` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m32` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m32` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m33` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m33` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m34` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m34` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m35` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m35` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m36` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m36` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m37` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m37` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m38` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m38` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1
- `m39` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m39` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m40` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1, disunting putaran 2
- `m40` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05; disunting putaran 1, disunting putaran 2
- `m41` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m41` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m42` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m42` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m43` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m43` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m44` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m44` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX); tinjauan Fable OER-05
- `m45` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05; disunting putaran 1
- `m45` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05; disunting putaran 1
- `m46` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m46` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m47` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m47` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m48` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05; disunting putaran 1
- `m48` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05; disunting putaran 1
- `m49` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m49` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m50` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m50` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m51` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m51` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m52` · Contoh · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05
- `m52` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan); tinjauan Fable OER-05

### Isim fā‘il dan maf‘ūl (OER-02b)

Halaman: `/kaidah/participle/` · 245 butir klaim.

- `g02.participle-dua-bentuk` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.participle-pola` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.participle-batas-pola` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.participle-tidak-lazim` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.participle-irab` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.akar-naqis` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.akar-lafif` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.akar-mahmuz` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.akar-mudaaf` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.ruba-i-mujarrad` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `g02.ruba-i-mazid` · Kaidah · **sebagian** · LibreTexts Arabic Level Four 2.6 dan 3.5 (CC BY 4.0), tabel verba Wiktionary; audit 25 Nov 2026
- `kataba` · Leksikal · **sebagian** · Wiktionary كتب-1; audit 20 Nov 2026
- `fataha` · Leksikal · **sebagian** · Wiktionary فتح-1; audit 20 Nov 2026
- `nazama` · Leksikal · **sebagian** · Wiktionary نظم-II-1; audit 20 Nov 2026
- `arsala` · Leksikal · **sebagian** · Wiktionary أرسل-IV-1; audit 20 Nov 2026
- `istakhdama` · Leksikal · **sebagian** · Wiktionary استخدم-X-1; audit 20 Nov 2026
- `baa` · Leksikal · **sebagian** · Wiktionary باع-1; audit 20 Nov 2026
- `saada` · Leksikal · **sebagian** · Wiktionary ساعد-III-1; audit 25 Nov 2026 (Form III–IX)
- `taallama` · Leksikal · **sebagian** · Wiktionary تعلم-V-1; audit 25 Nov 2026 (Form III–IX)
- `tabadala` · Leksikal · **sebagian** · Wiktionary تبادل-VI-1; audit 25 Nov 2026 (Form III–IX)
- `inqataa` · Leksikal · **sebagian** · Wiktionary انقطع-VII-1; audit 25 Nov 2026 (Form III–IX)
- `intazara` · Leksikal · **sebagian** · Wiktionary انتظر-VIII-1; audit 25 Nov 2026 (Form III–IX)
- `ikhtara` · Leksikal · **sebagian** · Wiktionary اختار-VIII-1; audit 25 Nov 2026 (Form III–IX)
- `ittasala` · Leksikal · **sebagian** · Wiktionary اتصل-VIII-1; audit 25 Nov 2026 (Form III–IX)
- `istaqbala` · Leksikal · **sebagian** · Wiktionary استقبل-X-1; audit 25 Nov 2026 (Form III–IX)
- `ihmarra` · Leksikal · **sebagian** · Wiktionary احمر-IX-1; audit 25 Nov 2026 (Form III–IX)
- `daa` · Leksikal · **sebagian** · Wiktionary دعا-1; audit 25 Nov 2026 (lanjutan)
- `banaa` · Leksikal · **sebagian** · Wiktionary بنى-1; audit 25 Nov 2026 (lanjutan)
- `waqaa` · Leksikal · **sebagian** · Wiktionary وقى-1; audit 25 Nov 2026 (lanjutan)
- `rawaa` · Leksikal · **sebagian** · Wiktionary روى-1; audit 25 Nov 2026 (lanjutan)
- `akhadha` · Leksikal · **sebagian** · Wiktionary أخذ-1; audit 25 Nov 2026 (lanjutan)
- `saala` · Leksikal · **sebagian** · Wiktionary سأل-1; audit 25 Nov 2026 (lanjutan)
- `qaraa` · Leksikal · **sebagian** · Wiktionary قرأ-1; audit 25 Nov 2026 (lanjutan)
- `madda` · Leksikal · **sebagian** · Wiktionary مد-1; audit 25 Nov 2026 (lanjutan)
- `istamarra` · Leksikal · **sebagian** · Wiktionary استمر-X-1; audit 25 Nov 2026 (lanjutan)
- `tarjama` · Leksikal · **sebagian** · Wiktionary ترجم-Iq-1; audit 25 Nov 2026 (lanjutan)
- `tadahraja` · Leksikal · **sebagian** · Wiktionary تدحرج-IIq-1; audit 25 Nov 2026 (lanjutan)
- `part-01` · Contoh · **model** · audit 20 Nov 2026
- `part-01` · Pedagogis · **model** · audit 20 Nov 2026
- `part-02` · Contoh · **model** · audit 20 Nov 2026
- `part-02` · Pedagogis · **model** · audit 20 Nov 2026
- `part-03` · Contoh · **model** · audit 20 Nov 2026
- `part-03` · Pedagogis · **model** · audit 20 Nov 2026
- `part-04` · Contoh · **model** · audit 20 Nov 2026
- `part-04` · Pedagogis · **model** · audit 20 Nov 2026
- `part-05` · Contoh · **model** · audit 20 Nov 2026
- `part-05` · Pedagogis · **model** · audit 20 Nov 2026
- `part-06` · Contoh · **model** · audit 20 Nov 2026
- `part-06` · Pedagogis · **model** · audit 20 Nov 2026
- `part-07` · Contoh · **model** · audit 20 Nov 2026
- `part-07` · Pedagogis · **model** · audit 20 Nov 2026
- `part-08` · Contoh · **model** · audit 20 Nov 2026
- `part-08` · Pedagogis · **model** · audit 20 Nov 2026
- `part-09` · Contoh · **model** · audit 20 Nov 2026
- `part-09` · Pedagogis · **model** · audit 20 Nov 2026
- `part-10` · Contoh · **model** · audit 20 Nov 2026
- `part-10` · Pedagogis · **model** · audit 20 Nov 2026
- `part-11` · Contoh · **model** · audit 20 Nov 2026
- `part-11` · Pedagogis · **model** · audit 20 Nov 2026
- `part-12` · Contoh · **model** · audit 20 Nov 2026
- `part-12` · Pedagogis · **model** · audit 20 Nov 2026
- `part-13` · Contoh · **model** · audit 20 Nov 2026
- `part-13` · Pedagogis · **model** · audit 20 Nov 2026
- `part-14` · Contoh · **model** · audit 20 Nov 2026
- `part-14` · Pedagogis · **model** · audit 20 Nov 2026
- `part-15` · Contoh · **model** · audit 20 Nov 2026
- `part-15` · Pedagogis · **model** · audit 20 Nov 2026
- `part-16` · Contoh · **model** · audit 20 Nov 2026
- `part-16` · Pedagogis · **model** · audit 20 Nov 2026
- `part-17` · Contoh · **model** · audit 20 Nov 2026
- `part-17` · Pedagogis · **model** · audit 20 Nov 2026
- `part-18` · Contoh · **model** · audit 20 Nov 2026
- `part-18` · Pedagogis · **model** · audit 20 Nov 2026
- `part-19` · Contoh · **model** · audit 20 Nov 2026
- `part-19` · Pedagogis · **model** · audit 20 Nov 2026
- `part-20` · Contoh · **model** · audit 20 Nov 2026
- `part-20` · Pedagogis · **model** · audit 20 Nov 2026
- `part-21` · Contoh · **model** · audit 20 Nov 2026
- `part-21` · Pedagogis · **model** · audit 20 Nov 2026
- `part-22` · Contoh · **model** · audit 20 Nov 2026
- `part-22` · Pedagogis · **model** · audit 20 Nov 2026
- `part-23` · Contoh · **model** · audit 20 Nov 2026
- `part-23` · Pedagogis · **model** · audit 20 Nov 2026
- `part-24` · Contoh · **model** · audit 20 Nov 2026
- `part-24` · Pedagogis · **model** · audit 20 Nov 2026
- `part-25` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-25` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-26` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-26` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-27` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-27` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-28` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-28` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-29` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-29` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-30` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-30` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-31` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-31` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-32` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-32` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-33` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-33` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-34` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-34` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-35` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-35` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-36` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-36` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-37` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-37` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-38` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-38` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-39` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-39` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-40` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-40` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-41` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-41` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-42` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-42` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-43` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-43` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-44` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-44` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-45` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-45` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-46` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-46` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-47` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-47` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-48` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-48` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-49` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-49` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-50` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-50` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-51` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-51` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-52` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-52` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-53` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-53` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-54` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-54` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-55` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-55` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-56` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-56` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-57` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-57` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-58` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-58` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-59` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-59` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-60` · Contoh · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-60` · Pedagogis · **model** · audit 25 Nov 2026 (Form III–IX)
- `part-61` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-61` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-62` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-62` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-63` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-63` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-64` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-64` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-65` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-65` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-66` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-66` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-67` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-67` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-68` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-68` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-69` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-69` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-70` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-70` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-71` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-71` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-72` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-72` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-73` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-73` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-74` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-74` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-75` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-75` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-76` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-76` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-77` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-77` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-78` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-78` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-79` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-79` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-80` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-80` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-81` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-81` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-82` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-82` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-83` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-83` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-84` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-84` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-85` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-85` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-86` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-86` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-87` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-87` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-88` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-88` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-89` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-89` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-90` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-90` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-91` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-91` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-92` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-92` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-93` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-93` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-94` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-94` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-95` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-95` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-96` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-96` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-97` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-97` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-98` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-98` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-99` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-99` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-100` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-100` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-101` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-101` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-102` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-102` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `part-103` · Contoh · **model-catatan** · audit 25 Nov 2026 (lanjutan) — Audit 25 Nov 2026: khabar partisip untuk aksi berlangsung, keyakinan rendah; dibiarkan.
- `part-103` · Pedagogis · **model-catatan** · audit 25 Nov 2026 (lanjutan)
- `part-104` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `part-104` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)

### ‘Amal isim fā‘il dan maf‘ūl

Halaman: `/kaidah/participle/amal/` · 18 butir klaim.

- `g02.amal-isim-fail` · Kaidah · **sebagian** · Wikipedia Arab (CC BY-SA 4.0): اسم الفاعل dan نائب الفاعل; audit 25 Nov 2026 lanjutan — Artikel rusak atau hanya sebagian dibaca; sebagian aturan tidak dinyatakan sumber (lihat peringatan di halaman).
- `g02.amal-idafah` · Kaidah · **bersumber** · Wikipedia Arab (CC BY-SA 4.0): اسم الفاعل dan نائب الفاعل; audit 25 Nov 2026 lanjutan
- `g02.amal-isim-maful` · Kaidah · **sebagian** · Wikipedia Arab (CC BY-SA 4.0): اسم الفاعل dan نائب الفاعل; audit 25 Nov 2026 lanjutan — Artikel rusak atau hanya sebagian dibaca; sebagian aturan tidak dinyatakan sumber (lihat peringatan di halaman).
- `g02.amal-batas` · Kaidah · **sebagian** · Wikipedia Arab (CC BY-SA 4.0): اسم الفاعل dan نائب الفاعل; audit 25 Nov 2026 lanjutan — Artikel rusak atau hanya sebagian dibaca; sebagian aturan tidak dinyatakan sumber (lihat peringatan di halaman).
- `amal-ex-01` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-ex-02` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-ex-03` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-ex-04` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-ex-05` · Contoh · **model-catatan** · audit 25 Nov 2026 (lanjutan) — Kedudukan الْغُرْفَةَ sebagai maf‘ūl bih adalah penyederhanaan lazim; dibiarkan oleh pemeriksa.
- `amal-ex-06` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-ex-07` · Contoh · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-01` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-02` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-03` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-04` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-05` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-06` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)
- `amal-07` · Pedagogis · **model** · audit 25 Nov 2026 (lanjutan)

### Bacaan dokumen formal (OER-03)

Halaman: `/belajar/bacaan-dokumen/` · 282 butir klaim.

- `pengumuman-perpustakaan:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:baris-4` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `pengumuman-perpustakaan:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:irab-n1` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah
- `pengumuman-perpustakaan:irab-n2` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah
- `pengumuman-perpustakaan:irab-n3` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 1 — Menganalisis اسْتِعَارَةُ sebagai fā‘il adalah penerapan penulis atas bab fā‘il. Bab itu tidak membahas jar–majrūr yang menyela antara fi‘il dan fā‘il.
- `pengumuman-perpustakaan:irab-n4` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; disunting putaran 1
- `pengumuman-perpustakaan:gloss-تُعْلِنُ` · Leksikal · **bersumber** · keluarga akar aln (keyakinan high)
- `pengumuman-perpustakaan:gloss-إِدَارَةُ` · Leksikal · **sebagian** · keluarga akar dwr (keyakinan medium)
- `pengumuman-perpustakaan:gloss-الْجَامِعَةِ` · Leksikal · **sebagian** · kosakata MSA msa-jamiah (partial)
- `pengumuman-perpustakaan:gloss-افْتِتَاحِ` · Leksikal · **sebagian** · keluarga akar fth (keyakinan medium)
- `pengumuman-perpustakaan:gloss-الْمَكْتَبَةِ` · Leksikal · **sebagian** · kosakata MSA msa-maktabah (partial)
- `pengumuman-perpustakaan:gloss-أَبْوَابَهَا` · Leksikal · **sebagian** · keluarga akar bwb (keyakinan medium) — Jamak dari بَاب; akhiran هَا menunjuk perpustakaan.
- `pengumuman-perpustakaan:gloss-الثَّامِنَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Bentuk feminin karena السَّاعَة feminin: pukul delapan.
- `pengumuman-perpustakaan:gloss-يُمْكِنُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pengumuman-perpustakaan:gloss-اسْتِعَارَةُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Dalam ilmu balaghah kata yang sama berarti metafora; di perpustakaan artinya meminjam.
- `pengumuman-perpustakaan:gloss-بِإِبْرَازِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pengumuman-perpustakaan:gloss-الْهُوِيَّةِ` · Leksikal · **sebagian** · kosakata MSA msa-huwiyyah (partial)
- `pengumuman-perpustakaan:gloss-مَفْتُوحَةٌ` · Leksikal · **bersumber** · keluarga akar fth (keyakinan high); disunting putaran 1
- `pengumuman-perpustakaan:gloss-لِلْجَمِيعِ` · Leksikal · **sebagian** · keluarga akar jma (keyakinan medium)
- `pengumuman-perpustakaan:gloss-الْخَامِسَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pengumuman-perpustakaan:gloss-نَدْعُو` · Leksikal · **bersumber** · keluarga akar daw (keyakinan high)
- `pengumuman-perpustakaan:gloss-حَفْلِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pengumuman-perpustakaan:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 2
- `pengumuman-perpustakaan:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `pengumuman-perpustakaan:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05
- `petunjuk-perpustakaan:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `petunjuk-perpustakaan:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `petunjuk-perpustakaan:baris-3` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `petunjuk-perpustakaan:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `petunjuk-perpustakaan:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1, disunting tinjauan PR — Sebab munculnya kasrah (menghindari dua sukun berurutan) adalah keterangan penulis, bukan isi bab sumber. Istilah majzūm mengikuti Ājurrūmiyyah; label mabnī ‘alā as-sukūn adalah rumusan yang umum dalam buku nahwu (mazhab Baṣrah) dan dicantumkan tanpa sumber tingkat bab.
- `petunjuk-perpustakaan:irab-n2` · Kaidah · **bersumber** · Al-Ājurrūmiyyah
- `petunjuk-perpustakaan:irab-n3` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā
- `petunjuk-perpustakaan:irab-n4` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 1 — قَبْلَ tidak tercantum di antara contoh ẓarf pada bab sumber (yang ditutup dengan “dan sejenisnya”).
- `petunjuk-perpustakaan:irab-n5` · Kaidah · **sebagian** · Qaṭr an-Nadā; Al-Ājurrūmiyyah — Bab sumber menyebut aturan ini untuk adat syarat seperti إِنْ; menerapkannya pada إِذَا adalah penyamaan oleh penulis.
- `petunjuk-perpustakaan:gloss-تَعْلِيمَاتُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-اسْتِخْدَامِ` · Leksikal · **bersumber** · keluarga akar khdm (keyakinan high)
- `petunjuk-perpustakaan:gloss-أَحْضِرِ` · Leksikal · **bersumber** · keluarga akar hdr (keyakinan high)
- `petunjuk-perpustakaan:gloss-الْهُوِيَّةَ` · Leksikal · **sebagian** · kosakata MSA msa-huwiyyah (partial)
- `petunjuk-perpustakaan:gloss-الدُّخُولِ` · Leksikal · **bersumber** · keluarga akar dkhl (keyakinan high)
- `petunjuk-perpustakaan:gloss-تَتَحَدَّثْ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-بِصَوْتٍ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-عَالٍ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-قَاعَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-الْقِرَاءَةِ` · Leksikal · **bersumber** · keluarga akar qra (keyakinan high)
- `petunjuk-perpustakaan:gloss-أَعِدِ` · Leksikal · **bersumber** · keluarga akar awd (keyakinan high)
- `petunjuk-perpustakaan:gloss-الْكُتُبَ` · Leksikal · **sebagian** · kosakata MSA msa-kitab (partial)
- `petunjuk-perpustakaan:gloss-انْتِهَاءِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary); disunting putaran 1 — Maṣdar dari اِنْتَهَى.
- `petunjuk-perpustakaan:gloss-الْأُسْبُوعِ` · Leksikal · **bersumber** · kosakata MSA msa-usbu (research_verified)
- `petunjuk-perpustakaan:gloss-ضَاعَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:gloss-فَأَخْبِرِ` · Leksikal · **bersumber** · keluarga akar khbr (keyakinan high)
- `petunjuk-perpustakaan:gloss-الْمُوَظَّفَ` · Leksikal · **sebagian** · kosakata MSA msa-muwazzaf (partial)
- `petunjuk-perpustakaan:gloss-فَوْرًا` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `petunjuk-perpustakaan:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `petunjuk-perpustakaan:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `petunjuk-perpustakaan:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `petunjuk-perpustakaan:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-1` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `formulir-pendaftaran-kursus:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-6` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-7` · Contoh · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:baris-8` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `formulir-pendaftaran-kursus:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1 — Urutan khabar mendahului mubtada’ tidak diuraikan pada bab sumber; penulis menerapkan kaidah umum nahwu.
- `formulir-pendaftaran-kursus:irab-n2` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah
- `formulir-pendaftaran-kursus:irab-n3` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1 — Label bidang formulir bukan kalimat lengkap. Analisis sebagai mubtada’ adalah pilihan penulis; label juga dapat dibaca sebagai khabar bagi mubtada’ yang dihilangkan.
- `formulir-pendaftaran-kursus:irab-n4` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 1, disunting putaran 2 — Na‘at berbentuk feminin tunggal untuk jamak benda tak berakal belum dicek ke sumber tingkat bab; perlu tinjauan pengajar.
- `formulir-pendaftaran-kursus:gloss-اِسْتِمَارَةُ` · Leksikal · **sebagian** · kosakata MSA msa-istimarah (partial)
- `formulir-pendaftaran-kursus:gloss-التَّسْجِيلِ` · Leksikal · **bersumber** · keluarga akar sjl (keyakinan high)
- `formulir-pendaftaran-kursus:gloss-دَوْرَةِ` · Leksikal · **sebagian** · keluarga akar dwr (keyakinan medium)
- `formulir-pendaftaran-kursus:gloss-اللُّغَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الْعَرَبِيَّةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الطَّالِبِ` · Leksikal · **sebagian** · kosakata MSA msa-talib (partial); disunting tinjauan PR — Arti dasar: yang meminta atau mencari (lihat طَالِبُ الْوَظِيفَةِ pada bacaan lowongan); di sini: pelajar, peserta.
- `formulir-pendaftaran-kursus:gloss-مَلْءُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الْحُقُولِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Jamak dari حَقْل; arti dasarnya ladang.
- `formulir-pendaftaran-kursus:gloss-بِخَطٍّ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-وَاضِحٍ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الِاسْمُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الْكَامِلُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-تَارِيخُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Arti lain: sejarah.
- `formulir-pendaftaran-kursus:gloss-الْمِيلَادِ` · Leksikal · **sebagian** · keluarga akar wld (keyakinan medium)
- `formulir-pendaftaran-kursus:gloss-الْعُنْوَانُ` · Leksikal · **bersumber** · kosakata MSA msa-unwan (research_verified) — Kata ini juga berarti judul; di formulir artinya alamat.
- `formulir-pendaftaran-kursus:gloss-رَقْمُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-الْهَاتِفِ` · Leksikal · **bersumber** · kosakata MSA msa-hatif (research_verified)
- `formulir-pendaftaran-kursus:gloss-الْبَرِيدُ الْإِلِكْتْرُونِيُّ` · Leksikal · **sebagian** · kosakata MSA msa-barid-iliktruni (tanpa audit riset)
- `formulir-pendaftaran-kursus:gloss-التَّوْقِيعُ` · Leksikal · **bersumber** · kosakata MSA msa-tawqi (research_verified)
- `formulir-pendaftaran-kursus:gloss-تُقْبَلُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:gloss-النَّاقِصَةُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `formulir-pendaftaran-kursus:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `formulir-pendaftaran-kursus:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `jadwal-kuliah:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:baris-4` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `jadwal-kuliah:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 1 — Kata يَوْمُ الْأَحَدِ sebelum titik dua adalah penanda baris jadwal dan tidak dianalisis sebagai bagian kalimat; sebagai judul baris ia dibaca rafa‘, sedangkan di dalam kalimat (يَوْمَ الْأَحَدِ pada bacaan pengumuman) ia manṣūb sebagai ẓarf.
- `jadwal-kuliah:irab-n2` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1, disunting putaran 2
- `jadwal-kuliah:irab-n3` · Kaidah · **bersumber** · Qaṭr an-Nadā
- `jadwal-kuliah:irab-n4` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Qaṭr an-Nadā; Al-Ājurrūmiyyah
- `jadwal-kuliah:gloss-جَدْوَلُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-الْمُحَاضَرَاتِ` · Leksikal · **sebagian** · kosakata MSA msa-muhadarah (partial)
- `jadwal-kuliah:gloss-الْأُسْبُوعِ` · Leksikal · **bersumber** · kosakata MSA msa-usbu (research_verified)
- `jadwal-kuliah:gloss-الْأَحَدِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-الِاثْنَيْنِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-الثُّلَاثَاءِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-الْأَرْبِعَاءِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-الِاقْتِصَادِ` · Leksikal · **sebagian** · kosakata MSA msa-iqtisad (partial)
- `jadwal-kuliah:gloss-الْقَاعَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `jadwal-kuliah:gloss-دَرْسُ` · Leksikal · **bersumber** · keluarga akar drs (keyakinan high)
- `jadwal-kuliah:gloss-الْحَاسُوبِ` · Leksikal · **bersumber** · kosakata MSA msa-hasub (research_verified)
- `jadwal-kuliah:gloss-الْمُخْتَبَرِ` · Leksikal · **bersumber** · kosakata MSA msa-mukhtabar (research_verified)
- `jadwal-kuliah:gloss-تُوجَدُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Bentuk pasif yang dipakai dengan arti “ada”.
- `jadwal-kuliah:gloss-مَفْتُوحَةٌ` · Leksikal · **bersumber** · keluarga akar fth (keyakinan high)
- `jadwal-kuliah:gloss-الْمَسَاءِ` · Leksikal · **sebagian** · kosakata MSA msa-masa (partial)
- `jadwal-kuliah:gloss-يَجِبُ` · Leksikal · **bersumber** · keluarga akar wjb (keyakinan high)
- `jadwal-kuliah:gloss-الْحُضُورُ` · Leksikal · **bersumber** · keluarga akar hdr (keyakinan high)
- `jadwal-kuliah:gloss-الْمَوْعِدِ` · Leksikal · **sebagian** · kosakata MSA msa-mawid (partial)
- `jadwal-kuliah:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05; disunting tinjauan PR
- `jadwal-kuliah:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `jadwal-kuliah:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `surat-permohonan-janji:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:baris-3` · Contoh · **model** · tinjauan Fable OER-05; disunting putaran 1
- `surat-permohonan-janji:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:baris-6` · Contoh · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah — Kedudukan sapaan pembuka surat dan kedudukan الْمُدِيرُ tidak dianalisis di sini; bab sumber tidak membahas sapaan surat.
- `surat-permohonan-janji:irab-n2` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah — Anggapan bahwa ada fi‘il yang dihilangkan (seperti أُحَيِّيكُمْ) adalah tafsir lazim yang diterapkan penulis; bab sumber tidak membahas rumus surat.
- `surat-permohonan-janji:irab-n3` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah
- `surat-permohonan-janji:irab-n4` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; disunting putaran 2
- `surat-permohonan-janji:irab-n5` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; disunting putaran 1
- `surat-permohonan-janji:gloss-السَّيِّدُ` · Leksikal · **bersumber** · kosakata MSA msa-sayyid (research_verified)
- `surat-permohonan-janji:gloss-الْمُدِيرُ` · Leksikal · **sebagian** · keluarga akar dwr (keyakinan medium)
- `surat-permohonan-janji:gloss-الْمُحْتَرَمُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-تَحِيَّةً` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-طَيِّبَةً` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-أَكْتُبُ` · Leksikal · **bersumber** · keluarga akar ktb (keyakinan high)
- `surat-permohonan-janji:gloss-لِأَطْلُبَ` · Leksikal · **bersumber** · keluarga akar tlb (keyakinan high)
- `surat-permohonan-janji:gloss-مَوْعِدًا` · Leksikal · **sebagian** · kosakata MSA msa-mawid (partial)
- `surat-permohonan-janji:gloss-لِلِقَائِكُمْ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-الْقَادِمِ` · Leksikal · **sebagian** · keluarga akar qdm (keyakinan medium)
- `surat-permohonan-janji:gloss-أُرْفِقُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-نُسْخَةً` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-الْوَثِيقَةِ` · Leksikal · **sebagian** · kosakata MSA msa-wathiqah (partial)
- `surat-permohonan-janji:gloss-الْمَطْلُوبَةِ` · Leksikal · **bersumber** · keluarga akar tlb (keyakinan high)
- `surat-permohonan-janji:gloss-أَشْكُرُكُمْ` · Leksikal · **bersumber** · keluarga akar shkr (keyakinan high)
- `surat-permohonan-janji:gloss-حُسْنِ` · Leksikal · **bersumber** · keluarga akar hsn (keyakinan high)
- `surat-permohonan-janji:gloss-تَعَاوُنِكُمْ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-تَفَضَّلُوا` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-قَبُولِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-فَائِقِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:gloss-الِاحْتِرَامِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `surat-permohonan-janji:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05
- `surat-permohonan-janji:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `surat-permohonan-janji:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1, disunting putaran 2 — Uraian tā’ ta’nīth dan kasrah penghubung adalah keterangan penulis; bab sumber hanya menyatakan fi‘il māḍī berakhir fatḥah.
- `berita-penutupan-jalan:irab-n2` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 1, disunting tinjauan PR — Hanya aturan lawan jenis yang dikutip dari bab al-‘adad. Bahwa yang dihitung berupa jamak yang majrūr, dan bahwa bilangan yang di-iḍāfah-kan kepada isim waktu menggantikan ẓarf zamān, adalah penerapan penulis; bab ẓarf pada sumber hanya mencantumkan kata waktu.
- `berita-penutupan-jalan:irab-n3` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā; Qaṭr an-Nadā; disunting putaran 1, disunting putaran 2 — Sebab mamnū‘ min aṣ-ṣarf (alif ta’nīth maqṣūrah) adalah keterangan penulis; bagian sumber yang dirujuk hanya menyatakan hukum isim yang tidak bertanwin.
- `berita-penutupan-jalan:irab-n4` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah
- `berita-penutupan-jalan:irab-n5` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Qaṭr an-Nadā; Al-Ājurrūmiyyah — Kedudukan مِنَ الْمُتَوَقَّعِ sebagai khabar yang didahulukan dan أَنْ ... sebagai mubtada’ muakhkhar adalah analisis umum nahwu yang diterapkan penulis; tidak ada bab sumber khusus untuk itu.
- `berita-penutupan-jalan:gloss-أَعْلَنَتِ` · Leksikal · **bersumber** · keluarga akar aln (keyakinan high)
- `berita-penutupan-jalan:gloss-الْبَلَدِيَّةُ` · Leksikal · **sebagian** · kosakata MSA msa-baladiyyah (partial)
- `berita-penutupan-jalan:gloss-أَمْسِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-إِغْلَاقَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-الشَّارِعِ` · Leksikal · **sebagian** · kosakata MSA msa-shari (partial)
- `berita-penutupan-jalan:gloss-الرَّئِيسِيِّ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-وَسَطِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-الْمَدِينَةِ` · Leksikal · **sebagian** · kosakata MSA msa-madinah (partial)
- `berita-penutupan-jalan:gloss-سَيَسْتَمِرُّ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-ثَلَاثَةَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-أَيَّامٍ` · Leksikal · **bersumber** · kosakata MSA msa-yawm (research_verified)
- `berita-penutupan-jalan:gloss-بِسَبَبِ` · Leksikal · **sebagian** · keluarga akar sbb (keyakinan medium)
- `berita-penutupan-jalan:gloss-أَعْمَالِ` · Leksikal · **bersumber** · keluarga akar aml (keyakinan high)
- `berita-penutupan-jalan:gloss-الصِّيَانَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-الْحَافِلَاتُ` · Leksikal · **bersumber** · kosakata MSA msa-hafilah (research_verified)
- `berita-penutupan-jalan:gloss-سَتَسْلُكُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-طُرُقًا` · Leksikal · **sebagian** · kosakata MSA msa-tariq (partial)
- `berita-penutupan-jalan:gloss-أُخْرَى` · Leksikal · **sebagian** · keluarga akar akhr (keyakinan medium)
- `berita-penutupan-jalan:gloss-نَصَحَتِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-السَّائِقِينَ` · Leksikal · **bersumber** · kosakata MSA msa-saiq (research_verified)
- `berita-penutupan-jalan:gloss-بِاسْتِخْدَامِ` · Leksikal · **bersumber** · keluarga akar khdm (keyakinan high)
- `berita-penutupan-jalan:gloss-الْغَرْبِيِّ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-الْمُتَوَقَّعِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Isim maf‘ūl dari تَوَقَّعَ “memperkirakan”; مِنَ الْمُتَوَقَّعِ berarti “diperkirakan”.
- `berita-penutupan-jalan:gloss-تَنْتَهِيَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:gloss-الْجُمُعَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `berita-penutupan-jalan:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `berita-penutupan-jalan:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05
- `berita-penutupan-jalan:soal-q5` · Pedagogis · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah — Khabar berupa kalimat dan huruf بِ sebelum أَنَّ tidak dibahas pada bab sumber; penulis menerapkan kaidah umum.
- `pemberitahuan-jadwal-ujian:irab-n2` · Kaidah · **bersumber** · Al-Ājurrūmiyyah
- `pemberitahuan-jadwal-ujian:irab-n3` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah — Rujukan ḍamīr tersembunyi kepada الِامْتِحَانُ adalah keterangan penulis.
- `pemberitahuan-jadwal-ujian:irab-n4` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; disunting putaran 2 — Khabar berupa keterangan yang didahulukan atas ism kāna, dan kaitannya dengan kata yang dihilangkan (seperti مَوْجُودًا), adalah penerapan penulis; bab sumber tidak membahas keduanya.
- `pemberitahuan-jadwal-ujian:irab-n5` · Kaidah · **sebagian** · Qaṭr an-Nadā; Al-Ājurrūmiyyah — Bab sumber menyebut aturan ini untuk adat syarat seperti إِنْ; menerapkannya pada إِذَا adalah penyamaan oleh penulis.
- `pemberitahuan-jadwal-ujian:gloss-إِشْعَارٌ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-بِتَغْيِيرِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-مَوْعِدِ` · Leksikal · **sebagian** · kosakata MSA msa-mawid (partial)
- `pemberitahuan-jadwal-ujian:gloss-الِامْتِحَانِ` · Leksikal · **bersumber** · kosakata MSA msa-imtihan (research_verified)
- `pemberitahuan-jadwal-ujian:gloss-نُعْلِمُ` · Leksikal · **sebagian** · keluarga akar alm (keyakinan medium)
- `pemberitahuan-jadwal-ujian:gloss-جَمِيعَ` · Leksikal · **sebagian** · keluarga akar jma (keyakinan medium)
- `pemberitahuan-jadwal-ujian:gloss-الطُّلَّابِ` · Leksikal · **sebagian** · kosakata MSA msa-talib (partial)
- `pemberitahuan-jadwal-ujian:gloss-الِاقْتِصَادِ` · Leksikal · **sebagian** · kosakata MSA msa-iqtisad (partial)
- `pemberitahuan-jadwal-ujian:gloss-تَغَيَّرَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-مُقَرَّرًا` · Leksikal · **sebagian** · keluarga akar qrr (keyakinan medium)
- `pemberitahuan-jadwal-ujian:gloss-الْأَحَدِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-نُقِلَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-الثُّلَاثَاءِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-سَيُجْرَى` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-الْقَاعَةِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-الْكُبْرَى` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary); disunting putaran 1
- `pemberitahuan-jadwal-ujian:gloss-تَعَارُضٌ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-فَقَدِّمُوا` · Leksikal · **bersumber** · keluarga akar qdm (keyakinan high)
- `pemberitahuan-jadwal-ujian:gloss-طَلَبًا` · Leksikal · **sebagian** · kosakata MSA msa-talab (partial)
- `pemberitahuan-jadwal-ujian:gloss-الْإِدَارَةِ` · Leksikal · **sebagian** · keluarga akar dwr (keyakinan medium); disunting putaran 1
- `pemberitahuan-jadwal-ujian:gloss-الِاثْنَيْنِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-نَتَمَنَّى` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `pemberitahuan-jadwal-ujian:gloss-التَّوْفِيقَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary); disunting putaran 2
- `pemberitahuan-jadwal-ujian:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05
- `pemberitahuan-jadwal-ujian:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `pemberitahuan-jadwal-ujian:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1
- `pemberitahuan-jadwal-ujian:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:baris-1` · Contoh · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:baris-2` · Contoh · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:baris-3` · Contoh · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:baris-4` · Contoh · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:baris-5` · Contoh · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:irab-n1` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; disunting putaran 1 — Penyebutan klausa أَنْ ... sebagai pengganti pelaku (nā’ib al-fā‘il) adalah penerapan penulis; bab sumber tidak membahas klausa maṣdar.
- `lowongan-layanan-pelanggan:irab-n2` · Kaidah · **sebagian** · Syarḥ Ibn ‘Aqīl; Al-Ājurrūmiyyah — Sumber hanya menyatakan مَنْ sebagai isim mawṣūl; kedudukannya sebagai nā’ib al-fā‘il adalah penerapan penulis.
- `lowongan-layanan-pelanggan:irab-n3` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; Qaṭr an-Nadā; disunting putaran 2
- `lowongan-layanan-pelanggan:irab-n4` · Kaidah · **sebagian** · Al-Ājurrūmiyyah; Al-Ājurrūmiyyah; Qaṭr an-Nadā — Penggunaan gender sebagai penentu rujukan adalah penjelasan penulis. Sumber hanya menyatakan na‘at mengikuti man‘ūt dalam gender bila me-rafa‘-kan ḍamīr mustatir.
- `lowongan-layanan-pelanggan:irab-n5` · Kaidah · **bersumber** · Al-Ājurrūmiyyah; disunting putaran 2
- `lowongan-layanan-pelanggan:gloss-إِعْلَانُ` · Leksikal · **bersumber** · keluarga akar aln (keyakinan high)
- `lowongan-layanan-pelanggan:gloss-وَظِيفَةٍ` · Leksikal · **sebagian** · kosakata MSA msa-wazifah (partial)
- `lowongan-layanan-pelanggan:gloss-شَرِكَةٌ` · Leksikal · **bersumber** · kosakata MSA msa-sharikah (research_verified)
- `lowongan-layanan-pelanggan:gloss-كَبِيرَةٌ` · Leksikal · **sebagian** · kosakata MSA msa-kabir (partial)
- `lowongan-layanan-pelanggan:gloss-حَاجَتِهَا` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-مُوَظَّفٍ` · Leksikal · **sebagian** · kosakata MSA msa-muwazzaf (partial)
- `lowongan-layanan-pelanggan:gloss-قِسْمِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-خِدْمَةِ` · Leksikal · **sebagian** · kosakata MSA msa-khidmah (partial)
- `lowongan-layanan-pelanggan:gloss-الْعُمَلَاءِ` · Leksikal · **sebagian** · kosakata MSA msa-amil-client (partial)
- `lowongan-layanan-pelanggan:gloss-يُشْتَرَطُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-طَالِبُ` · Leksikal · **bersumber** · keluarga akar tlb (keyakinan high) — Akar ط ل ب berarti meminta atau mencari: طَالِبُ الْوَظِيفَةِ adalah pencari kerja. Di tempat lain طَالِب berarti pelajar.
- `lowongan-layanan-pelanggan:gloss-حَاصِلًا` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary) — Dengan عَلَى: حَاصِلٌ عَلَى “telah memperoleh”.
- `lowongan-layanan-pelanggan:gloss-شَهَادَةٍ` · Leksikal · **bersumber** · kosakata MSA msa-shahadah (research_verified)
- `lowongan-layanan-pelanggan:gloss-جَامِعَةٍ` · Leksikal · **sebagian** · kosakata MSA msa-jamiah (partial)
- `lowongan-layanan-pelanggan:gloss-يُفَضَّلُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-يُتْقِنُ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-لُغَتَيْنِ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary)
- `lowongan-layanan-pelanggan:gloss-يَبْدَأُ` · Leksikal · **bersumber** · keluarga akar bda (keyakinan high)
- `lowongan-layanan-pelanggan:gloss-بِدَايَةِ` · Leksikal · **sebagian** · keluarga akar bda (keyakinan medium)
- `lowongan-layanan-pelanggan:gloss-الرَّاتِبُ` · Leksikal · **sebagian** · kosakata MSA msa-ratib (partial)
- `lowongan-layanan-pelanggan:gloss-حَسَبَ` · Leksikal · **sebagian** · entri kamus tunggal (Wiktionary); disunting tinjauan PR — Di sini حَسَبَ berakhir fatḥah dan berfungsi sebagai muḍāf bagi الْخِبْرَةِ (majrūr).
- `lowongan-layanan-pelanggan:gloss-الْخِبْرَةِ` · Leksikal · **bersumber** · keluarga akar khbr (keyakinan high)
- `lowongan-layanan-pelanggan:gloss-تُقَدَّمُ` · Leksikal · **bersumber** · keluarga akar qdm (keyakinan high)
- `lowongan-layanan-pelanggan:gloss-الطَّلَبَاتُ` · Leksikal · **sebagian** · kosakata MSA msa-talab (partial)
- `lowongan-layanan-pelanggan:gloss-مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ` · Leksikal · **sebagian** · kosakata MSA msa-mawqi-iliktruni (tanpa audit riset); disunting putaran 2
- `lowongan-layanan-pelanggan:gloss-طَرِيقِ` · Leksikal · **sebagian** · kosakata MSA msa-tariq (partial) — عَنْ طَرِيقِ adalah ungkapan “melalui”.
- `lowongan-layanan-pelanggan:soal-q1` · Pedagogis · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:soal-q2` · Pedagogis · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:soal-q3` · Pedagogis · **model** · tinjauan Fable OER-05
- `lowongan-layanan-pelanggan:soal-q4` · Pedagogis · **model** · tinjauan Fable OER-05; disunting putaran 1, disunting putaran 2
- `lowongan-layanan-pelanggan:soal-q5` · Pedagogis · **model** · tinjauan Fable OER-05

<!-- oer-claim-audit:end -->
