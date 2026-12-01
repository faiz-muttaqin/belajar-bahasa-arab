# G-05: bingkai alternatif untuk delapan kartu statis (D-05c lanjutan)

**Tanggal:** 1 Desember 2026. **Status:** semua bingkai berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit D-05b/c](dynamic-clauses-d05bc-audit.md) dan [audit G-05](g05-clause-audit.md), yang mencatat mengapa delapan kartu ini tetap statis. Tracking [issue #18](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/18).

## Apa yang berubah

Delapan kartu G-05 yang statis pada D-05c kini interaktif: `if-nominal-result`, `because-sentence`, `because-of-noun`, `but-font`, `but-lesson`, `circumstance`, `exception` dan `number-tamyiz`. Seluruh 16 kartu asli G-05 kini punya pilihan **Ganti kata**. Mekanismenya sama dengan D-05c: memilih satu opsi mengganti **satu bingkai utuh** (token, glos, penanda i‘rab, terjemahan, penjelasan); tidak ada bentuk yang dirangkai dari lema, dan tanpa JavaScript yang tampil tetap contoh asli.

Penghalangnya teknis: `ClauseTemplate` hanya mengenal lima templat. Perubahan:

- `ClauseTemplate` (`frame-types.ts`) mendapat delapan templat; `checkTemplate` (`sentence-clause-frames.ts`) memanggil validator masing-masing.
- Validator baru ada di `clause-card-constraints.ts` dan mengikuti kontrak lama: gagal tertutup, metadata hilang berarti ditolak, pasangan yang tidak terdaftar berarti "belum dikurasi" dan bukan "salah". Pembantu `reason`, `noun`, `agreeGender`, `verbBasics` dan `checkValency` di `sentence-clause-constraints.ts` hanya diberi `export`.
- `frame-verbs.ts`: valensi untuk اشْتَرَيْتُ (`curr-ishtara`, objek `msa-kitab`), satu-satunya fi‘il orang pertama yang dikurasi.
- Bingkai baru ada di `clause-frames.ts`. Kalimat diperiksa bentuknya oleh uji unit `clause-card-constraints.spec.ts` (34 uji, dengan kasus negatif untuk tiap validator).

## Templat dan aturannya

| Templat                           | Kartu                          | Aturan yang diperiksa (kode alasan)                                                                                                                                                                                                                                                                                                       |
| --------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `condition-nominal`               | `if-nominal-result`            | إِنْ sebagai token terpisah; fi‘l asy-syarṭ muḍāri‘ majzūm orang kedua maskulin tunggal (`particle-mood`, `verb-person`); jawāb فَأَنْتَ satu token klitik dengan فَـ, ḍamīr hanya أَنْتَ dan tanpa tanda i‘rab (`clitic-token`, `unrecorded-form`, `case-marker`); khabar nakirah, marfū‘, maskulin tunggal (`feature-mismatch`, `verb-agreement`) |
| `reason-anna`, `contrast-lakinna` | `because-sentence`, `but-font` | kalimat nominal dengan khabar sifat yang sesuai (D-05b); operator hanya لِأَنَّ (atau لَكِنَّ) sebagai token terpisah (`unsupported-particle`); ism manṣūb dan khabar marfū‘ (`nasikh-case`); klausa kedua tentang isim lain (`template-shape`)                                                                                                   |
| `contrast-pronoun`                | `but-lesson`                   | seperti di atas, operator hanya لَكِنَّهُ; mubtada’ dan khabar maskulin tunggal karena hanya ـهُ yang tercatat (`unrecorded-form`, `verb-agreement`)                                                                                                                                                                                            |
| `reason-prepositional`            | `because-of-noun`              | fi‘il lazim dengan fā‘il (D-05b, `valency`); بِسَبَبِ tercatat dan majrūr; muḍāf ilaih ma‘rifah majrūr                                                                                                                                                                                                                                        |
| `hal-mufrad`                      | `circumstance`                 | fi‘il lazim, fā‘il ma‘rifah (ṣāḥib al-ḥāl); ḥāl nakirah manṣūb bertanda tanwin fatḥ, sama jenis dan jumlah dengan fā‘il (`feature-mismatch`, `case-marker`)                                                                                                                                                                               |
| `istitsna-positive`               | `exception`                    | fi‘il lazim; fā‘il jamak; إِلَّا tercatat; mustatsnā nakirah manṣūb tunggal dan anggota kelompok yang sama (`unlisted-collocation`); hanya pernyataan positif lengkap                                                                                                                                                                        |
| `number-tamyiz`                   | `number-tamyiz`                | dua bentuk: fi‘il orang pertama + bilangan + tamyīz, atau fi‘il + fā‘il + bilangan + tamyīz; fi‘il muta‘addi dan benda yang dihitung terdaftar (`valency`, `unlisted-collocation`); bilangan hanya عِشْرِينَ, manṣūb dengan yā’ (`unrecorded-form`); tamyīz nakirah tunggal manṣūb bertanda tanwin fatḥ                                       |

Bentuk yang belum tercatat tetap tidak dibuat. Opsi nonaktif dengan alasan muncul untuk: ḍamīr ـهَا dan ـهُمْ pada لَكِنَّ, bilangan 3–10, مِائَة dan أَلْف, puluhan lain, istitsnā’ dalam kalimat negatif (misalnya sesudah مَا) atau pada kalimat tak lengkap, serta ḥāl berupa klausa. Aturan untuk kasus itu ada di kelompok kasus tepi halaman, bukan di kartu yang bisa diganti.

## Batas validator

Aturan yang dicek validator dan yang bukan aturan bahasa Arab, melainkan batas templat:

- **Kesesuaian fi‘il dan fā‘il** (sesuai jenis; fi‘il tetap tunggal bila mendahului fā‘il) diperiksa pada `reason-prepositional`, `hal-mufrad`, `istitsna-positive` dan `number-tamyiz` bentuk ber-fā‘il. Mubtada’ dan ism لِأَنَّ / لَكِنَّ harus ma‘rifah; khabar berupa sifat nakirah yang sesuai jenis dan jumlahnya pada `reason-anna` dan `contrast-*`. Uji unit menolak كَتَبَ الطَّالِبَةُ ..., ism أَنَّ dan ism لَكِنَّ yang nakirah.
- **Batas templat, bukan kaidah:** fi‘il pada `hal-mufrad`, `istitsna-positive` dan `reason-prepositional` harus lazim menurut valensi yang dikurasi per bingkai; ḥāl dan istitsnā’ juga muncul dengan fi‘il muta‘addi, dan جَاءَ serta دَخَلَ dapat memakai objek (misalnya دَخَلَ الْبَيْتَ). Mustatsnā pada `istitsna-positive` dibatasi nakirah dan tunggal, padahal إِلَّا زَيْدًا atau إِلَّا طَالِبَيْنِ juga benar. Manṣūb-nya bukan batas templat: itu kaidah pada pernyataan positif lengkap.
- **Batas templat lain:** pada `istitsna-positive` fā‘il harus jamak, mustatsnā dari kelompok yang sama dan fi‘il maskulin di depan jamak taksīr (bentuk feminin juga dibolehkan); pada `reason-prepositional` muḍāf ilaih harus ma‘rifah (بِسَبَبِ مَرَضٍ juga benar).
- **Kasra penghubung** pada fi‘il feminin hanya diterima sebelum kata berawalan ال-. Penyebab sebenarnya adalah pertemuan dua huruf mati sebelum hamzah waṣl mana pun (misalnya قَالَتِ امْرَأَةٌ), sehingga validator akan menolak kalimat yang benar bila kelak ada kata seperti ابْن sesudah fi‘il feminin.
- **Orang fi‘il pada `condition-nominal`:** تَدْرُسْ, تَفْهَمْ dan تَقْرَأْ ditulis sama dengan orang ketiga feminin tunggal, jadi pemeriksaan orang kedua bersandar pada metadata, bukan pada ejaan.
- **Tidak ada validator makna.** Kewajaran pasangan syarat–jawāb atau dua sifat yang dikontraskan (misalnya rumah kecil dengan pintu besar) tidak dicek mesin; glos, terjemahan dan penjelasan juga tidak divalidasi. Semuanya dinilai Fable, belum oleh penutur asli.

## Daftar bingkai

`ID` adalah ID bingkai. "Asal bentuk" menyebut bingkai asli kurikulum atau tulisan penulis, jenis dasar tiap slot (`project-surface`, `verb-frame` = D-03, `authored-variant`) dan bentuk asal setiap variasi penulis. Sumber tiap bingkai: sumber kaidah kelompoknya (ditambah tabel D-03 atau Wiktionary bila ada) dan sumber leksem dari `frame-authoring.ts`.

| ID                  | Keluarga · templat                      | Arab                       | Terjemahan                                   | Asal bentuk                                                                           | Validator |
| ------------------- | --------------------------------------- | -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------- | --------- |
| `if-nominal-result` | c-condition-nominal · condition-nominal | إِنْ تَدْرُسْ فَأَنْتَ نَاجِحٌ          | Jika kamu belajar, kamu berhasil.            | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `cn-understand`     | c-condition-nominal · condition-nominal | إِنْ تَفْهَمْ فَأَنْتَ نَاجِحٌ          | Jika kamu paham, kamu berhasil.              | Ditulis penulis (project-surface)                                                     | lolos     |
| `cn-study-diligent` | c-condition-nominal · condition-nominal | إِنْ تَدْرُسْ فَأَنْتَ مُجْتَهِدٌ         | Jika kamu belajar, kamu rajin.               | Ditulis penulis (project-surface)                                                     | lolos     |
| `because-sentence`  | c-reason-anna · reason-anna             | الطَّالِبُ فَرِحٌ لِأَنَّ الدَّرْسَ سَهْلٌ   | Murid itu senang karena pelajaran itu mudah. | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `ra-book-useful`    | c-reason-anna · reason-anna             | الطَّالِبُ فَرِحٌ لِأَنَّ الْكِتَابَ مُفِيدٌ | Murid itu senang karena buku itu bermanfaat. | Ditulis penulis (project-surface)                                                     | lolos     |
| `ra-book-easy`      | c-reason-anna · reason-anna             | الطَّالِبُ فَرِحٌ لِأَنَّ الْكِتَابَ سَهْلٌ  | Murid itu senang karena buku itu mudah.      | Ditulis penulis (project-surface)                                                     | lolos     |
| `ra-girl`           | c-reason-anna · reason-anna             | الطَّالِبَةُ فَرِحَةٌ لِأَنَّ الدَّرْسَ سَهْلٌ | Siswi itu senang karena pelajaran itu mudah. | Ditulis penulis (project-surface, authored-variant); variasi dari فَرِحٌ                 | lolos     |
| `because-of-noun`   | c-reason-noun · reason-prepositional    | غَابَ الطَّالِبُ بِسَبَبِ الْمَرَضِ      | Murid itu tidak hadir karena sakit.          | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `rn-teacher`        | c-reason-noun · reason-prepositional    | غَابَ الْمُعَلِّمُ بِسَبَبِ الْمَرَضِ      | Guru itu tidak hadir karena sakit.           | Ditulis penulis (project-surface)                                                     | lolos     |
| `rn-girl`           | c-reason-noun · reason-prepositional    | غَابَتِ الطَّالِبَةُ بِسَبَبِ الْمَرَضِ    | Siswi itu tidak hadir karena sakit.          | Ditulis penulis (authored-variant, project-surface); variasi dari غَابَ                 | lolos     |
| `but-font`          | c-contrast-noun · contrast-lakinna      | الْكِتَابُ صَغِيرٌ لَكِنَّ الْخَطَّ كَبِيرٌ  | Buku itu kecil, tetapi tulisannya besar.     | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `cf-house-small`    | c-contrast-noun · contrast-lakinna      | الْبَيْتُ صَغِيرٌ لَكِنَّ الْبَابَ كَبِيرٌ  | Rumah itu kecil, tetapi pintunya besar.      | Ditulis penulis (authored-variant, project-surface); variasi dari الْبَيْتِ               | lolos     |
| `cf-house-large`    | c-contrast-noun · contrast-lakinna      | الْبَيْتُ كَبِيرٌ لَكِنَّ الْبَابَ صَغِيرٌ  | Rumah itu besar, tetapi pintunya kecil.      | Ditulis penulis (authored-variant, project-surface); variasi dari الْبَيْتِ               | lolos     |
| `but-lesson`        | c-contrast-pronoun · contrast-pronoun   | الدَّرْسُ طَوِيلٌ لَكِنَّهُ مُفِيدٌ       | Pelajaran itu panjang, tetapi bermanfaat.    | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `cp-book-small`     | c-contrast-pronoun · contrast-pronoun   | الْكِتَابُ صَغِيرٌ لَكِنَّهُ مُفِيدٌ      | Buku itu kecil, tetapi bermanfaat.           | Ditulis penulis (project-surface)                                                     | lolos     |
| `cp-book-long`      | c-contrast-pronoun · contrast-pronoun   | الْكِتَابُ طَوِيلٌ لَكِنَّهُ مُفِيدٌ      | Buku itu panjang, tetapi bermanfaat.         | Ditulis penulis (project-surface)                                                     | lolos     |
| `circumstance`      | c-hal · hal-mufrad                      | جَاءَ الطَّالِبُ مُبْتَسِمًا          | Murid itu datang sambil tersenyum.           | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `hl-teacher`        | c-hal · hal-mufrad                      | دَخَلَ الْمُعَلِّمُ مُبْتَسِمًا          | Guru itu masuk sambil tersenyum.             | Ditulis penulis (project-surface)                                                     | lolos     |
| `hl-guard`          | c-hal · hal-mufrad                      | جَاءَ الْحَارِسُ مُبْتَسِمًا          | Penjaga itu datang sambil tersenyum.         | Ditulis penulis (project-surface)                                                     | lolos     |
| `hl-girl`           | c-hal · hal-mufrad                      | جَاءَتِ الطَّالِبَةُ مُبْتَسِمَةً        | Siswi itu datang sambil tersenyum.           | Ditulis penulis (authored-variant, project-surface); variasi dari جَاءَ، مُبْتَسِمًا         | lolos     |
| `exception`         | c-istitsna · istitsna-positive          | حَضَرَ الطُّلَّابُ إِلَّا طَالِبًا       | Para murid hadir, kecuali seorang murid.     | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `ex-came`           | c-istitsna · istitsna-positive          | جَاءَ الطُّلَّابُ إِلَّا طَالِبًا       | Para murid datang, kecuali seorang murid.    | Ditulis penulis (project-surface)                                                     | lolos     |
| `ex-entered`        | c-istitsna · istitsna-positive          | دَخَلَ الطُّلَّابُ إِلَّا طَالِبًا       | Para murid masuk, kecuali seorang murid.     | Ditulis penulis (project-surface)                                                     | lolos     |
| `ex-sat`            | c-istitsna · istitsna-positive          | جَلَسَ الطُّلَّابُ إِلَّا طَالِبًا       | Para murid duduk, kecuali seorang murid.     | Ditulis penulis (project-surface)                                                     | lolos     |
| `number-tamyiz`     | c-number-tamyiz · number-tamyiz         | اشْتَرَيْتُ عِشْرِينَ كِتَابًا         | Saya membeli dua puluh buku.                 | Contoh asli kurikulum (project-surface)                                               | lolos     |
| `nt-read`           | c-number-tamyiz · number-tamyiz         | قَرَأَ الطَّالِبُ عِشْرِينَ كِتَابًا     | Murid itu membaca dua puluh buku.            | Ditulis penulis (verb-frame, project-surface)                                         | lolos     |
| `nt-write-letters`  | c-number-tamyiz · number-tamyiz         | كَتَبَ الطَّالِبُ عِشْرِينَ رِسَالَةً     | Murid itu menulis dua puluh surat.           | Ditulis penulis (verb-frame, project-surface, authored-variant); variasi dari الرِّسَالَةَ | lolos     |

## Sumber dan batas bukti

- **Kalimat contoh** ditulis untuk proyek ini dari kata yang sudah tercatat pada kartu G-04/G-05 atau tabel D-03; tidak disalin dari buku, dan kamus lokal `lex.zip`/`db.sqlite` tidak dipakai. Kata baru yang hadir: tidak ada, kecuali variasi penulis di atas (فَرِحَةٌ، غَابَتِ، جَاءَتِ، مُبْتَسِمَةً، رِسَالَةً، الْبَيْتُ) yang tiap-tiapnya menyebut bentuk asal tercatat; uji registri memeriksa bentuk asal itu ada pada data.
- **Aturan kaidah** mengikuti sumber kelompoknya di `clause-rules.ts` dan referensi bab di [audit G-05](g05-clause-audit.md).
- **Valensi** dicatat per bingkai (`frame-verbs.ts`) dan bukan klaim umum: misalnya جَاءَ dikurasi lazim pada kartu ini walaupun ia dapat bermakna lain dalam bahasa Arab.
- **Kewajaran makna** (misalnya الْبَيْتُ كَبِيرٌ لَكِنَّ الْبَابَ صَغِيرٌ) dinilai oleh Fable dan belum oleh penutur asli.
- **Konvensi tulis:** bingkai feminin memakai kasra penghubung (غَابَتِ، جَاءَتِ) sebelum kata berawalan hamzah waṣl; pada bingkai ini hanya ال- yang muncul, dan validator `sandhi` hanya mengenal ال-. Kasra itu bukan tanda i‘rab. Bentuk bersukun dan keputusan satu konvensi situs masih menunggu guru.
- Hijau pada unit atau E2E berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker G-05 tidak diubah menjadi `linguist-reviewed`.
- **Terjemahan kartu asli `if-nominal-result`** diubah dari "Jika kamu belajar, maka kamu akan berhasil." menjadi "Jika kamu belajar, kamu berhasil." agar sejajar dengan bingkai baru dan karena نَاجِحٌ bukan bentuk mendatang (catatan Fable pada audit G-05).

## Pemeriksaan bahasa oleh Fable

Dua putaran. Paket berisi setiap bingkai (token, glos, label, i‘rab, terjemahan, penjelasan, asal bentuk), teks opsi nonaktif dan aturan serta batas validator. Fable bekerja dari ingatan terhadap matan, bukan dari halaman sumber, dan hasilnya bukan tinjauan ustadz. Laporan mentah ada di folder catatan sesi.

### Putaran 1: 13 temuan; tidak ada bingkai dengan Arab yang salah

| ID         | Jenis         | Temuan                                                                                                                               | Tindakan                                                                                                                                                                                          |
| ---------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H1         | error         | Teks opsi bilangan menyebut “100 ke atas”: yang benar hanya مِائَة, أَلْف dan kelipatannya; 11–99 tidak disebut mengikuti pola yang sama | Label dan alasan opsi diperbaiki                                                                                                                                                                  |
| H2         | peringatan    | `cn-read-diligent` (إِنْ تَقْرَأْ فَأَنْتَ مُجْتَهِدٌ): syarat tidak mengantar ke jawāb                                                             | Diganti `cn-study-diligent` (إِنْ تَدْرُسْ فَأَنْتَ مُجْتَهِدٌ)                                                                                                                                                  |
| H3, H4     | peringatan    | Penyebab kasra pada غَابَتِ dan جَاءَتِ salah ditulis; label “Fi‘il māḍī” menyembunyikan tā’ ta’nīts                                       | Penjelasan, batas dan label diperbaiki; kasra bukan tanda i‘rab                                                                                                                                   |
| H5–H7, H11 | peringatan    | Penjelasan bilangan ambigu; teks opsi ḥāl dan istitsnā’ terlalu sempit; dua kata Arab dipisah koma dalam satu kalimat Indonesia      | Diperbaiki                                                                                                                                                                                        |
| H8         | peringatan    | Apakah تَدْرُسْ, تَفْهَمْ, تَقْرَأْ tercatat dengan ejaan itu?                                                                                   | **Dibuktikan:** ketiganya adalah token kartu `if-study` dan `if-read` (orang kedua maskulin tunggal majzūm); uji registri membuktikan bentuk `project-surface` ada pada data. Tidak ada perubahan |
| H9         | peringatan    | Aturan kesesuaian dan batas templat belum tertulis                                                                                   | Bagian “Batas validator” ditambahkan; tiga uji kesesuaian ditambahkan                                                                                                                             |
| H10        | peringatan    | الْبَابَ vs بَابَهُ, “rumah kecil, pintu besar”                                                                                            | Tidak diubah; ustadz diminta menilai                                                                                                                                                              |
| H12, H13   | catatan kecil | Glos dan terjemahan, label dan ejaan istilah                                                                                         | Diterapkan: “kamu paham”, “pelajaran itu”, “tetapi ia”, tanpa “telah” pada terjemahan bilangan. **Ditunda:** penyeragaman ejaan transliterasi seluruh situs dan label lain pada kartu lama        |

### Putaran 2: semua H1–H13 terverifikasi, 8 temuan kecil

Tidak ada error. Putusan Fable: seluruh 27 bingkai (8 asli, 19 baru) layak dirilis sebagai draf menunggu ustadz.

| ID        | Jenis         | Temuan                                                                                              | Tindakan                                                                     |
| --------- | ------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| J1        | peringatan    | “Batas templat” salah menggolongkan manṣūb pada mustatsnā sebagai batas templat; itu kaidah         | Diperbaiki                                                                   |
| J2        | catatan kecil | “ta’nīth” tidak sejalan dengan “ts” pada istilah lain                                               | Diganti “ta’nīts”                                                            |
| J3–J5, J8 | catatan kecil | Paragraf opsi belum selaras; redaksi bullet; batas templat lain tidak tercantum; letak tanda kurung | Diterapkan                                                                   |
| J6        | catatan kecil | Label kartu asli berbeda dari bingkai baru                                                          | Diseragamkan pada dua kartu yang disentuh (`if-nominal-result`, `exception`) |
| J7        | catatan kecil | Glos memakai “telah”, terjemahan tidak                                                              | Tidak diubah: konvensi yang tercatat                                         |

### Yang harus dicek ustadz

1. Kewajaran إِنْ تَدْرُسْ فَأَنْتَ مُجْتَهِدٌ dan إِنْ تَفْهَمْ فَأَنْتَ نَاجِحٌ sebagai syarat dan jawāb.
2. الْبَابَ lawan بَابَهُ pada `cf-house-small` dan `cf-house-large`, dan kewajaran “rumah kecil, pintu besar”.
3. Satu konvensi untuk fi‘il feminin sebelum ال- (غَابَتِ dan جَاءَتِ dengan kasra atau bentuk bersukun) dan istilah iltiqā’ as-sākinain pada penjelasan.
4. Kesesuaian kelompok “Tamyīz bilangan” dengan teks opsi 3–10, 11–99, مِائَة dan أَلْف.
5. كِتَابٌ طَوِيلٌ pada `cp-book-long` sebagai deskripsi buku.
6. Label dan ejaan transliterasi yang ditunda.
