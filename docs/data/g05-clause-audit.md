# G-05: audit paragraf, kasus tepi, anotasi dan bingkai statis

**Tanggal:** 1 Desember 2026. **Status:** semua materi baru berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit D-05b/c](dynamic-clauses-d05bc-audit.md). Tracking [issue #18](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/18).

## Apa yang ditambahkan

| Butir issue #18                               | Hasil                                                                                                                                                                                                                                            | Kode                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Progresi dua klausa ke paragraf               | Paragraf empat kalimat dalam empat tahap (‘aṭf, ṣilah, sebab, kontras), disusun dari empat kartu yang sudah ada. Tiap tahap menambah satu kalimat dan satu hubungan klausa; empat tautan antarkalimat.                                           | `clause-paragraphs.ts`, `ClauseParagraph.svelte`                       |
| Kasus tepi                                    | Empat kelompok baru dengan 12 contoh: istitsnā’ negatif dan tak lengkap, lākin dan lākinna, tamyīz bilangan 3–10, 11–99 dan 100 ke atas, tiga jenis ḥāl.                                                                                         | `clause-rules-edge.ts`                                                 |
| Lebih dari satu latihan per kelompok          | Semua sepuluh kelompok punya soal bawaan dan dua soal tambahan (20 soal tambahan), jawaban dibuka satu per satu dengan `<details>`; tanpa JavaScript tetap berfungsi.                                                                            | `clause-exercises.ts`                                                  |
| Anotasi VP-01 dan VP-03                       | 28 anotasi untuk semua contoh (16 lama, 12 baru) dan tiga urutan perubahan: lākinna ke lākin, istitsnā’ positif ke negatif, ḥāl satu kata ke klausa nominal. Dua puluh satu peran klausa baru dan sembilan jenis relasi baru pada kontrak VP-01. | `clause-annotations.ts`, `clause-change-sequences.ts`, `annotation.ts` |
| Rujukan Qaṭr an-Nadā dan Alfiyyah             | Rujukan tingkat bab untuk setiap kelompok; lihat tabel di bawah.                                                                                                                                                                                 | `clause-sources.ts`                                                    |
| Bingkai alternatif untuk delapan kartu statis | **Tidak dibangun.** Alasan per kartu di bagian "Kartu yang tetap statis".                                                                                                                                                                        | tidak ada perubahan pada `clause-frames.ts`                            |

Anotasi memakai pembangun yang sama dengan G-03 dan membaca Arab, glos dan terjemahan langsung dari contoh, sehingga tidak bisa menyimpang. Anotasi disimpan terpisah dari `grammarAnnotations` agar hitungan G-01/G-03 tidak bergeser. Empat paragraf pada halaman tidak menambah Arab baru: semua kalimatnya adalah kartu yang sudah ada.

## Sumber yang dibaca

Semua teks dibuka dan dibaca pada 1 Desember 2026; kalimat contoh ditulis proyek dan tidak disalin.

| Sumber                                                   | Dipakai untuk                                                                                                                                                                        | Temuan penting                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Al-Ājurrūmiyyah (Wikisource Arab, naskah 1592)           | bab al-‘aṭf, al-ḥāl, at-tamyīz, al-istitsnā’, al-‘awāmil ad-dākhilah ‘alā al-mubtada’ (inna dan saudaranya), al-af‘āl                                                                | Istitsnā’: setelah nafy “jāza fīhi al-badal wa-n-naṣb”, dan pada kalām nāqiṣ i‘rab mengikuti ‘āmil. Tamyīz memuat contoh “ishtaraytu ‘ishrīna ghulāman”. Tidak ada bab isim mawṣūl, syarṭ-jawāb, maupun jumlah ḥāliyyah.                                                                                    |
| Qaṭr an-Nadā (Wikisource Arab)                           | bāb al-ḥāl, tamyīz bilangan, paragraf al-mustathnā bi-illā, nawāsikh (lākinna, lākin yang diringankan), at-tawābi‘ (‘aṭf nasaq), al-ism ḍarbān (mawṣūl), jazm fi‘l (syarṭ dan jawāb) | “fa-ammā lākin mukhaffafatan fa-tuhmal”. Badal lebih kuat pada istitsnā’ muttaṣil sesudah nafy. Tamyīz 11–99 manṣūb; untuk 3–10 satu-satunya keterangan tentang bentuk yang dihitung ada pada kalimat tamyīz kam khabariyyah (jamak majrūr). Bab ḥāl hanya menyebut ḥāl berupa waṣf, tidak jumlah ḥāliyyah. |
| Sharḥ Ibn ‘Aqīl ‘alā Alfiyyah, jilid I (Wikisource Arab) | bab al-mawṣūl, dibuka dengan bait Alfiyyah “mawṣūl al-asmā’ alladhī al-unthā allatī”                                                                                                 | Hanya enam bab jilid I yang tersedia di Wikisource Arab; bab ‘aṭf, istitsnā’, ḥāl dan tamyīz berada di luar jilid itu.                                                                                                                                                                                      |
| Wikipedia Arab, “ḥāl (naḥw)” (CC BY-SA 4.0)              | jenis ḥāl: mufrad dan jumlah (ismiyyah dan fi‘liyyah), rābiṭ (wāw ḥāl dan ḍamīr), syarat ṣāḥib al-ḥāl ma‘rifah                                                                       | Artikel ensiklopedia, bukan kitab klasik. Perlu sumber klasik tambahan pada tinjauan ustadz.                                                                                                                                                                                                                |

## Rujukan Qaṭr an-Nadā dan Alfiyyah per kelompok

| Kelompok               | Qaṭr an-Nadā                           | Alfiyyah                                                   |
| ---------------------- | -------------------------------------- | ---------------------------------------------------------- |
| ‘aṭf                   | bāb at-tawābi‘ (‘aṭf an-nasaq)         | ditunda                                                    |
| isim mawṣūl, ṣilah     | bagian al-ism ḍarbān (al-mawṣūl)       | Sharḥ Ibn ‘Aqīl, bab al-mawṣūl (menyertakan bait Alfiyyah) |
| syarat                 | bagian jazm fi‘l (syarṭ dan jawāb)     | ditunda                                                    |
| sebab, kontras         | bāb an-nawāsikh                        | ditunda                                                    |
| ḥāl, istitsnā’, tamyīz | bāb al-ḥāl dan dua paragraf sesudahnya | ditunda                                                    |
| empat kasus tepi       | bab yang sama dengan kelompok induknya | ditunda                                                    |

**Alfiyyah ditunda** untuk semua bab selain al-mawṣūl. Alasan: halaman “Alfiyyah Ibn Mālik” di Wikisource Arab hanya berisi pengantar dan tautan ke berkas PDF pindaian (tanpa teks bab yang dapat dikutip), dan satu-satunya syarah dengan halaman bab di sana (Sharḥ Ibn ‘Aqīl) berhenti pada enam bab jilid I. Rujukan bab ‘aṭf, syarṭ, ḥāl, tamyīz dan istitsnā’ ke Alfiyyah membutuhkan salinan teks lain atau tinjauan ustadz.

## Kartu yang tetap statis

> **Diperbarui 1 Desember 2026:** bagian ini mencatat keadaan pada PR #102. Hambatan teknis yang diuraikan di bawah diselesaikan pada PR lanjutan dengan delapan templat dan validator baru; semua delapan kartu kini interaktif. Lihat [audit bingkai kartu statis](g05-static-card-frames-audit.md).

Delapan kartu D-05c tidak mendapat bingkai alternatif pada PR ini. Alasannya sama untuk semuanya dan bersifat teknis, bukan linguistik: `ClauseTemplate` di `frame-types.ts` hanya mengenal lima templat (`athaf-actions`, `athaf-sequence`, `athaf-subjects`, `relative`, `condition`), dan `checkTemplate` di `sentence-clause-frames.ts` hanya punya validator untuk kelima templat itu. Bingkai dengan templat lain tidak bisa dinilai oleh validator, sehingga registri menolaknya (gagal tertutup). Menambah templat berarti mengubah `frame-types.ts`, `sentence-clause-constraints.ts` dan `sentence-clause-frames.ts`, bukan hanya `clause-frames.ts`. Itu di luar batas tugas ini dan dapat bertabrakan dengan sesi D-06 dan G-04 yang memakai berkas yang sama.

| Kartu                                 | Mengapa belum bisa                                                                                                                                                                       | Yang diperlukan                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `if-nominal-result`                   | Templat `condition` menuntut tepat tiga token (إِنْ + dua muḍāri‘ majzūm). Kartu ini punya empat token dan jawab nominal berawalan فَـ.                                                     | Templat syarat dengan jawab nominal; validator fā’ rābiṭah, khabar marfū‘, dan token klitik فَـ + dhamir. |
| `because-sentence`, `because-of-noun` | Tidak ada templat sebab. Kartu pertama memerlukan klausa utama dan klausa nāsikh (ism manṣūb, khabar marfū‘) dalam satu bingkai; kartu kedua memerlukan frasa بِسَبَبِ + muḍāf ilaih majrūr. | Templat klausa-nāsikh dan templat frasa jarr; validator kasus ism dan khabar لِأَنَّ dan muḍāf ilaih.        |
| `but-font`, `but-lesson`              | Tidak ada templat kontras. `but-lesson` juga memakai ism berupa dhamir yang melekat (لَكِنَّهُ), yang belum ditangani validator nāsikh.                                                       | Templat kontras; validator ism pronomina pada harf nāsikh.                                               |
| `circumstance`                        | Tidak ada validator ḥāl: ṣāḥib al-ḥāl ma‘rifah, ḥāl nakirah manṣūb, kecocokan jenis, valensi fi‘il lazim.                                                                                | Templat ḥāl mufrad dan validator ṣāḥib al-ḥāl.                                                           |
| `exception`                           | Tidak ada validator istitsnā’: kasus mustatsnā bergantung pada jenis kalimat (positif lengkap manṣūb; negatif lengkap badal atau manṣūb; tak lengkap menurut peran).                     | Templat istitsnā’ dengan penanda jenis kalimat.                                                          |
| `number-tamyiz`                       | Tidak ada validator tamyīz: kasus dan bentuk isim yang dihitung bergantung pada rentang bilangan, dan metadata rentang bilangan belum ada pada `SlotMeta`.                               | Templat tamyīz bilangan, metadata rentang bilangan dan jenis, validator tiga rentang.                    |

Kandidat kalimat alternatif dari pemeriksaan Fable dicatat di bawah sebagai bahan tugas lanjutan, **bukan** untuk dirilis apa adanya: tiap kandidat masih perlu metadata slot, sumber bentuk (`msa-*`, D-03 atau Wiktionary) dan uji validator.

## Batas bukti

- Hijau pada unit dan E2E berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker G-05 tidak diubah menjadi `linguist-reviewed`.
- Kasus 3–10 pada tamyīz bilangan bersandar pada satu kalimat Qaṭr an-Nadā tentang tamyīz kam khabariyyah dan pada aturan umum; perlu sumber tambahan.
- Jumlah ḥāliyyah bersandar pada artikel Wikipedia Arab; Al-Ājurrūmiyyah dan Qaṭr an-Nadā (bab ḥāl) tidak memuatnya.
- Penamaan “tāmm manfī” dan “nāqiṣ” di halaman adalah penamaan proyek; sumber memakai badal, naṣb dan i‘rab menurut ‘āmil.
- Bilangan 12 (اثْنَا عَشَرَ) berperilaku lain dan tidak dicakup; contoh 11 tidak dapat digeneralisasi ke 12.
- Konvensi tulis sukūn akhir versus kasra penghubung belum diputuskan guru; contoh لَكِنْ sengaja tidak menaruh الْـ tepat sesudahnya.
- Pemeriksaan Fable tidak sama dengan penutur asli. Uji harakat dan arah teks di iOS Safari dan Android masih menunggu perangkat nyata.

## Pemeriksaan bahasa oleh Fable

Dua putaran, dengan paket berisi setiap kalimat, rentang klausa, label, i‘rab, terjemahan, penjelasan, soal, anotasi, langkah perubahan dan sumber yang baru atau berubah. Fable bekerja dari ingatan terhadap matan dan tidak membuka halaman Wikisource; hasilnya bukan tinjauan ustadz. Laporan mentah ada di folder catatan sesi.

### Putaran 1: 22 temuan (2 error, 17 peringatan, 3 kelompok catatan kecil)

Seluruhnya diterapkan, kecuali yang disebut di bawah.

| ID       | Jenis         | Temuan                                                                                                                                                           | Tindakan                                                                                                                                                                                                                              |
| -------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1       | error         | Alasan jenis kata untuk وَالطَّالِبُ menyebut tanwin, padahal kata itu bersandang الْـ                                                                                 | Diperbaiki.                                                                                                                                                                                                                           |
| F2       | error         | Isim yang dihitung setelah 3–10 dan مِائَة diberi label mumayyaz; yang benar tamyīz (ma‘dūd), bilangannya mumayyaz                                                 | Label contoh, peran anotasi dan relasi `tamyiz-mumayyaz` diperbaiki.                                                                                                                                                                  |
| F3       | peringatan    | Aturan “100 ke atas” terlalu luas: hanya مِائَة, أَلْف dan kelipatannya                                                                                              | Judul, aturan, batas, penjelasan dan jawaban soal diperbaiki.                                                                                                                                                                         |
| F4       | peringatan    | ‘ā’id kembali ke الَّذِي, bukan langsung ke antecedent; Qaṭr an-Nadā memang menyebut syarat ‘ā’id                                                                   | Teks anotasi dan relasi `dhamir-marji` (kini ke الَّذِي) diperbaiki; catatan “perlu sumber tambahan” dihapus. Dikonfirmasi pada teks Qaṭr yang dibuka.                                                                                   |
| F5       | peringatan    | Kalimat 2 memakai muḍāri‘ يَقْرَأُ, bukan klausa kalimat 1 yang diulang (قَرَأَ māḍī)                                                                                   | Teks paragraf diperbaiki.                                                                                                                                                                                                             |
| F6–F10   | peringatan    | إِنْ pada jawāb nominal; pelaku “kedua tindakan”; claim جَاءَ tidak meminta objek; istilah tāmm/nāqiṣ memang dari Al-Ājurrūmiyyah; adāt ḥaṣr dan istitsnā’ mufarragh | Diperbaiki. `also=mustatsna` pada kalimat nāqiṣ dipertahankan dan ditandai untuk ustadz.                                                                                                                                              |
| F11      | peringatan    | Jumlah ḥāliyyah tidak ada pada bab ḥāl yang dikutip; saran: kutip bab ḥāl Sharḥ Ibn ‘Aqīl                                                                        | Aturan muḍāri‘ positif tanpa وَ diterapkan. **Saran sumber ditolak:** salinan Wikisource Arab hanya memuat enam bab jilid I, tanpa bab ḥāl. Sumber tetap Wikipedia Arab, dengan batas tampil di contoh, urutan perubahan dan kelompok. |
| F12      | peringatan    | Tiga sumber tidak cocok dengan klaimnya (bab ‘aṭf untuk لَكِنْ klausa; locator lākinna untuk أَنَّ; bab inna untuk بِسَبَبِ)                                               | Diperbaiki; referensi sebab dipisah menjadi inna/anna, harf jarr dan iḍāfah.                                                                                                                                                          |
| F13      | peringatan    | Pembalikan jenis 3–10 dan mabnī أَحَدَ عَشَرَ tidak ada pada bagian tamyīz; الَّذِي tidak disebut daftar mabnī Qaṭr                                                       | Bab al-‘adad dan paragraf pembuka mu‘rab/mabnī dikutip. Kedua kutipan dicocokkan dengan teks Qaṭr yang dibuka. Teks isim mawṣūl diubah menjadi “ma‘rifah”.                                                                            |
| F14, F15 | peringatan    | لِأَنَّ = لِـ (harf jarr) + أَنَّ; فَـ rābiṭah dan wāw ḥāl bukan ‘aṭf                                                                                                     | Segmen `preposition` dan `particle` ditambahkan pada kontrak VP-01.                                                                                                                                                                   |
| F16–F19  | peringatan    | Istilah judul, naturalnya لَكِنَّهُ, anotasi badal, urutan istitsnā’                                                                                                  | Diperbaiki; peran `badal` ditambahkan.                                                                                                                                                                                                |
| F20–F22  | catatan kecil | Terjemahan, istilah, ejaan, batas yang salah tempat                                                                                                              | Diterapkan untuk konten baru. **Ditunda:** gloss “lalu duduk” (kartu `then-sequence`) dan terjemahan “Jika kamu belajar, maka kamu akan berhasil.” (`if-nominal-result`): kartu lama D-05 dengan fitur ganti kata, di luar tugas ini. |

### Putaran 2: 22 temuan putaran 1 terverifikasi, 11 temuan baru

Fable menyatakan semua F1–F22 **terverifikasi** dan tidak ada error tersisa. Temuan baru:

| ID     | Jenis         | Temuan                                                                                                           | Tindakan                                                                                               |
| ------ | ------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| G1     | peringatan    | “ḍamīr tersirat saja” terlalu sempit: penghubungnya ḍamīr, tampak atau tersirat                                  | Diperbaiki sebelum PR dibuka.                                                                          |
| G2–G10 | catatan kecil | “Ism لِأَنَّ” harus “Ism أَنَّ”; judul tahap 2; batas ḥāl, mawṣūl, bilangan, sebab di tempat yang salah; 13–19; locator | Seluruhnya diterapkan. Tidak ada putaran ketiga, karena perubahannya hanya redaksi dan diuji otomatis. |
| G11    | catatan kecil | Gloss “tetapi itu” pada kartu lama `but-lesson`                                                                  | Ditunda bersama dua catatan kartu lama di atas.                                                        |

Putusan Fable: layak dirilis sebagai draf menunggu tinjauan ustadz.

### Yang harus dicek ustadz

1. `also=mustatsna` pada fā‘il atau maf‘ūl bih kalimat nāqiṣ, dan label “adāt ḥaṣr”.
2. Label tamyīz (ma‘dūd) untuk isim majrūr sesudah 3–10 dan مِائَة, dengan bilangannya sebagai mumayyaz.
3. Semua klaim jumlah ḥāliyyah (wāw ḥāl, ḍamīr sebagai penghubung, tanpa wāw sebelum muḍāri‘ positif); bersandar pada Wikipedia Arab saja.
4. الَّذِي dan الَّتِي sebagai na‘t bagi isim sebelumnya, dan redaksi ‘ā’id.
5. “Menempati posisi jazm” untuk jawāb ber-فَـ, dan analisis لِـ + أَنَّ.
6. Klaim keumuman “لَكِنَّهُ jauh lebih lazim” dan kewajaran لَكِنْ هُوَ مُفِيدٌ.
7. Kutipan Qaṭr dalam locator (bāb al-‘adad, paragraf mabnī, ‘ā’id, lākin yang diringankan, فَـ pada jawāb): dicocokkan dengan teks yang dibuka, tetapi bukan oleh ahli.
8. Tiga catatan kartu lama yang ditunda.

### Kandidat bingkai alternatif untuk delapan kartu statis

Usulan Fable (bahan tugas lanjutan, **bukan** untuk dirilis apa adanya; tiap kandidat butuh metadata slot, sumber bentuk dan uji validator): `if-nominal-result` إِنْ تَفْهَمْ فَأَنْتَ نَاجِحٌ; `because-sentence` الطَّالِبُ فَرِحٌ لِأَنَّ الْكِتَابَ مُفِيدٌ; `because-of-noun` غَابَ الْمُعَلِّمُ بِسَبَبِ الْمَرَضِ; `but-font` الْبَيْتُ صَغِيرٌ لَكِنَّ الْبَابَ كَبِيرٌ; `but-lesson` الْكِتَابُ صَغِيرٌ لَكِنَّهُ مُفِيدٌ; `circumstance` دَخَلَ الْمُعَلِّمُ مُبْتَسِمًا; `number-tamyiz` قَرَأْتُ عِشْرِينَ كِتَابًا. Untuk `exception` tidak ada pengganti aman: الطُّلَّابُ satu-satunya jamak di daftar kata, jadi hanya fi‘il yang bisa diganti (جَاءَ الطُّلَّابُ إِلَّا طَالِبًا), dan jamak lain tidak boleh dimasukkan tanpa tinjauan.
