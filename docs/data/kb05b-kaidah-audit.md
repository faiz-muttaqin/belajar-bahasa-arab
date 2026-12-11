# KB-05b: audit kaidah munādā, ta‘ajjub, isim tafḍīl dan bilangan urutan

**11 Desember 2026 · Draf · Kekurangan 7 pada [riset kurikulum](../research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md) (bagian 4.5)**

Empat kaidah baru: tiga di `/kaidah/kalimat/` (G-04) dan satu di `/kaidah/frasa/` (G-03). Setiap kalimat dan frasa ditulis proyek; sumber mendukung kaidah, istilah dan bentuk, bukan kalimatnya (ADR-004 D-9 dan D-10). Pemeriksaan dilakukan oleh penulis sesi ini terhadap dokumen sumber, tanpa Fable dan tanpa agen peninjau. Tinjauan independen dilakukan dari sesi utama.

## Kaidah dan tempatnya

| ID kaidah (stabil)    | Halaman dan anchor               | Contoh | Jenjang | Kompetensi   | Tugas komposisi                        |
| --------------------- | -------------------------------- | ------ | ------- | ------------ | -------------------------------------- |
| `g03.ordinal-numbers` | `/kaidah/frasa/#ordinal-numbers` | 4      | L3      | CB-26        | `kaidah-compose-frasa-bilangan-urutan` |
| `g04.munada`          | `/kaidah/kalimat/#munada`        | 4      | L5      | CB-20, CR-03 | `kaidah-compose-kalimat-munada`        |
| `g04.ism-tafdil`      | `/kaidah/kalimat/#ism-tafdil`    | 5      | L5      | CB-11, CR-03 | `kaidah-compose-kalimat-tafdil`        |
| `g04.taajjub`         | `/kaidah/kalimat/#taajjub`       | 4      | L7      | CB-14, CR-03 | `kaidah-compose-kalimat-taajjub`       |

Jenjang mengikuti tabel 3.2 riset: bilangan urutan di L3, munādā dan isim tafḍīl di L5, ta‘ajjub di L7. Bilangan urutan tersambung ke pelajaran angka, jam, hari dan bulan (`lesson-l3-01`, KB-02) lewat CB-26. Tidak ada langkah Tahap 7 yang dibuat di sini; ID kaidah stabil agar bisa ditaut kemudian.

## Pemeriksaan terhadap sumber

| Kaidah          | Klaim yang diperiksa                                                                                                                                                                                  | Sumber dan bagian yang dibaca                                                                                                        |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Munādā          | Lima jenis; mufrad ‘alam dan nakirah maqṣūdah mabnī ‘alā ḍamm tanpa tanwin; tiga lainnya manṣūb; muḍāf manṣūb dan muḍāf ilaih majrūr; isim berالْ lewat أَيُّهَا dan kata sesudahnya marfū‘.               | Al-Ājurrūmiyyah (Wikisource), “Bāb al-munādā”; Qaṭr an-Nadā, “Bāb al-maf‘ūl manṣūb … wa minhu al-munādā”; Madinah 82 bagian 2 dan 4. |
| Ta‘ajjub        | Dua bentuk (مَا أَفْعَلَ زَيْدًا dan أَفْعِلْ بِهِ); مَا mubtada’ “sesuatu yang besar”, fi‘il māḍī, fā‘il ḍamīr ke مَا, objek manṣūb, jumlah fi‘liyyah sebagai khabar; بِ pada bentuk kedua; syarat fi‘il.             | Qaṭr an-Nadā, “Bāb at-ta‘ajjub: lahu ṣīghatān”; Madinah 83 bagian 2 dan 4.                                                           |
| Isim tafḍīl     | Pola أَفْعَلُ dan فُعْلَى; empat bentuk (dengan مِنْ dan tetap mudzakkar; dengan الْ dan menyesuaikan; muḍāf ke nakirah; muḍāf ke ma‘rifah); syarat fi‘il asal; berbeda dari sifat musyabbahah warna dan cacat. | Madinah 86 bagian 2 dan 4; Qaṭr an-Nadā (syarat fi‘il ta‘ajjub dan isim tafḍīl). Bentuk كُبْرَى, صُغْرَى, أَكْبَر, أَصْغَر dicek di Wiktionary.  |
| Bilangan urutan | Bilangan urutan sebagai sifat yang sesuai jenis; feminin memakai ـَة; “pertama” tidak beraturan (الْأُولَى); pasangan mudzakkar dan mu’annath 1 sampai 10; kesesuaian na‘t dengan man‘ūt.                 | LibreTexts Introduction to Arabic II bab 5.6 (CC BY 4.0, tabel bilangan urutan); Madinah 9 bagian 2 (kesesuaian na‘t).               |

Bentuk kosakata yang dipakai (حَدِيقَة, مَرْحَلَة, غُرْفَة, قِطَار, أَسْرَع, أَجْمَل, أَطْوَل) dicek harakatnya pada entri Wiktionary. Tidak ada kalimat yang sama dengan contoh pada halaman Madinah, Qaṭr an-Nadā atau Al-Ājurrūmiyyah; pola kalimatnya sama, kata dan susunannya ditulis sendiri.

## Kalimat per kalimat

| Kalimat                                                     | Pola yang dibuktikan sumber                         | Catatan                                                                          |
| ----------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------- |
| يَا مُحَمَّدُ، الْبَابُ مَفْتُوحٌ                                        | يَا مُحَمَّدُ (mufrad ‘alam, ḍamma tanpa tanwin)          | Kalimat sesudah seruan nominal biasa.                                            |
| يَا رَجُلُ، الطَّرِيقُ طَوِيلٌ                                         | يَا رَجُلُ (nakirah maqṣūdah)                           | Terjemahan “Hai, Pak” bersifat kontekstual.                                      |
| يَا طَالِبَ الْعِلْمِ، الْمَكْتَبَةُ قَرِيبَةٌ                                | muḍāf manṣūb, muḍāf ilaih majrūr                    | Frasa طَالِبُ الْعِلْمِ lazim; polanya sama dengan يَا عَبْدَ اللَّهِ.                         |
| يَا أَيُّهَا الطَّالِبُ، الدَّرْسُ جَدِيدٌ                                  | يَا أَيُّهَا + isim berالْ marfū‘                         | Na‘t atau badal, boleh keduanya menurut Madinah 82.                              |
| مَا أَجْمَلَ الْحَدِيقَةَ                                             | مَا أَفْعَلَ + isim manṣūb ma‘rifah                      | Dua contoh lain: مَا أَسْرَعَ الْقِطَارَ, مَا أَطْوَلَ اللَّيْلَ.                                  |
| أَجْمِلْ بِالْحَدِيقَةِ                                               | أَفْعِلْ بِ + isim majrūr                                | Bermakna sama dengan bentuk pertama.                                             |
| الْمَسْجِدُ أَكْبَرُ مِنَ الْبَيْتِ                                        | أَفْعَلُ + مِنْ                                           |                                                                                  |
| الْبِنْتُ أَصْغَرُ مِنَ الْوَلَدِ                                         | أَفْعَلُ tetap mudzakkar tanpa الْ dan tanpa muḍāf ilaih | Menunjukkan bentuk tidak berubah pada subjek feminin.                            |
| الْفَصْلُ الْأَكْبَرُ قَرِيبٌ                                           | الْأَفْعَلُ sebagai na‘t, mudzakkar                      |                                                                                  |
| الْغُرْفَةُ الْكُبْرَى قَرِيبَةٌ                                         | الْفُعْلَى sebagai na‘t, mu’annath                      | Tanda rafa‘ diperkirakan karena alif maqṣūrah.                                   |
| عَلِيٌّ أَكْبَرُ الطُّلَّابِ                                             | muḍāf ke isim ma‘rifah                              | Bentuk tetap dipakai; bentuk yang menyesuaikan (أَكَابِرُ الطُّلَّابِ) tidak dicontohkan. |
| الدَّرْسُ الثَّالِثُ, السَّنَةُ الثَّانِيَةُ, الْمَرْحَلَةُ الْأُولَى, فِي الصَّفِّ الْخَامِسِ | na‘t bilangan urutan sesuai jenis dan kasus         | LibreTexts tabel 1 sampai 12.                                                    |

## Perbaikan setelah tinjauan PR #138

- **Isim tafḍīl:** keyRule memakai empat bentuk (sesuai Madinah 86 bagian 2: tanpa الْ, dengan الْ, muḍāf ke nakirah, muḍāf ke ma‘rifah). Bentuk (4) boleh menyesuaikan jenis dan jumlah, sehingga فُعْلَى dapat menjadi muḍāf (كُبْرَى الْبَنَاتِ); jawaban latihan dan penjelasan contoh disamakan. Alasan tanpa tanwin pada أَكْبَرُ dan أَصْغَرُ dicatat: sifat berpola أَفْعَلُ termasuk mamnū‘ min aṣ-ṣarf (Qaṭr an-Nadā, contoh أَحْمَرُ).
- **Munādā:** rujukan Madinah 82 bagian 4 ditambahkan untuk أَيُّهَا. Kompetensi diganti dari CB-20 (tanya jawab) ke CB-09 (iḍāfah, karena munādā muḍāf) dan CR-03; catatan jenjang menjelaskan L5 dan L7.
- **أَجْمِلْ:** “mabnī ‘alā sukūn” dibuang. Halaman menyebut Madinah (berbentuk amr) dan Qaṭr an-Nadā (fi‘il māḍī yang berubah bentuk) dan tidak memilih.
- **Bilangan urutan:** tabel bersumber 1 sampai 10, mudzakkar dan mu’annath, termasuk الثَّانِي sebagai isim manqūṣ. Sumber tambahan: Qaṭr an-Nadā, bab ‘adad (bilangan urutan berpola fā‘il).
- **Tampilan:** teks Arab di prosa halaman kaidah dirender lewat `MixedText` (`lang="ar" dir="rtl"`); nomor bagian dihitung dari data; peran “Munādā / yang dipanggil” berwarna sendiri.
- **Istilah:** `tsulātsī` dan `ḍamma muqaddara (tidak tampak)` seperti di bagian lain proyek.

## Butir terbuka untuk tinjauan ustadz akhir

1. **Contoh tanpa kalimat sumber.** Semua kalimat baru; pola dicocokkan ke sumber, bukan kalimatnya.
2. **Hanya pola dasar.** Munādā mutsannā dan jamak, nakirah ghair maqṣūdah, musyabbah bil-muḍāf, `ya’ mutakallim`, isim tafḍīl dual dan jamak, أَخْيَرُ dan أَشَرُّ, dan bentuk pengganti ta‘ajjub tidak dibahas. Tiap bagian menyebut batasnya di halaman.
3. **Bentuk (4) isim tafḍīl.** Madinah 86 menyebut muḍāf ke isim ma‘rifah boleh tetap atau menyesuaikan; contoh memakai bentuk tetap, dan bentuk yang menyesuaikan hanya disebut di aturan.
4. **Status أَجْمِلْ بِ.** Madinah: berbentuk amr; Qaṭr an-Nadā: fi‘il māḍī yang berubah bentuk. Perbedaan itu ditampilkan, tidak diputuskan.
5. **Istilah.** Qaṭr an-Nadā memakai “isim tafḍīl”; Madinah memakai “preference noun”. Halaman memakai istilah Qaṭr.
6. **Anotasi VP-01 (penjelajah peran kata)** untuk 13 kartu baru (munādā, ta‘ajjub, isim tafḍīl) belum dibuat. Halaman menyembunyikan penjelajah bila tidak ada anotasi; kartu tetap berglos dan berlabel peran. Peran baru “Munādā / yang dipanggil” hanya ada di kartu G-04, belum di model anotasi.
7. **Pemetaan jenjang dan kompetensi** adalah asumsi penyusun (draft) seperti pemetaan KB-01; belum ditinjau pengajar.
