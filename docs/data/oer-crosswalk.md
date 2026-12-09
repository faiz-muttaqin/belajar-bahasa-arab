# OER-01: crosswalk unit dan kaidah ke halaman sumber terbuka

**8 Desember 2026 · issue [#55](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/55) · semua materi proyek tetap `draft` (ADR-004 D-9)**

Dokumen ini memetakan setiap unit U1–U12 pada peta belajar dan setiap kaidah G-01–G-06 ke halaman sumber terbuka yang dapat menjadi rujukan: URL, lisensi per halaman, keterampilan sasaran, celah, dan aturan pengecualian. Tidak ada kurikulum paralel: unit dan kaidah di sini sama dengan [peta belajar](../plans/peta-belajar.md#4-susunan-peta) dan [peta kaidah](../plans/nahwu-sharaf-knowledge-map.md). Pemetaan ke halaman adalah rujukan, bukan salinan; situs tidak menyalin teks, latihan, audio, gambar atau H5P dari halaman mana pun di sini.

## Cara membaca

- **Kode halaman.** Awalan menunjuk buku LibreTexts: `L1` Arabic Level One, `L3` Arabic Level Three, `L4` Arabic Level Four, `I1` Introduction to Arabic, `I2` Introduction to Arabic II, `EL` Elementary Arabic (Mohamed dan Issa; lihat E3). Angka sesudahnya adalah nomor bagian pada buku itu. Lampiran memuat URL, judul, penulis dan lisensi tiap kode.
- **Sumber terbuka** menautkan halaman yang lisensinya diperiksa pada 8 Desember 2026 (lihat Metode). ⚠ menandai halaman dengan tautan lisensi tambahan (aturan E2).
- **Catatan registry** berarti halaman itu sudah punya catatan lisensi di `data/sources/registry.json` (OER-04) karena situs mengutipnya. Halaman lain belum dikutip situs, jadi belum dicatat di registry; catatan baru ditambahkan bila sebuah pelajaran mulai mengutipnya.
- **Rujukan urutan saja dan sumber kitab.** Madinah dan Al Jazeera adalah rujukan urutan tanpa izin pakai ulang. Sumber hadis di sunnah.com hanya dipakai pada U1 (lesson-u1-01). Sumber kitab adalah bab kitab nahwu di Wikisource Arab (Ājurrūmiyyah, Qaṭr an-Nadā, Ibn ‘Aqīl) dan artikel Wikipedia Arab, yang tunduk pada aturan E5.
- **Keterampilan sasaran** adalah ringkasan can-do unit di `docs/curriculum/COMPETENCY_GRAPH.md` (U1–U4) dan `canDo` kompetensi di `competencies.ts`; kalimat dapat dipadatkan dan bukan kutipan harfiah.
- **Celah** adalah keterampilan yang tidak ditutup halaman mana pun yang diperiksa. Isi halaman dinilai dari tujuan yang tertulis di halaman itu, bukan dari pembacaan seluruh latihan.
- **Pengecualian** menunjuk aturan E1–E7 di bawah.

## Aturan pengecualian

| Kode | Aturan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E1   | Halaman LibreTexts yang hanya bertanda CC BY 4.0 boleh menjadi rujukan konsep dan bab. Adaptasi belum diizinkan: tiga buku LibreTexts yang terdaftar (I2, EL, L4) berstatus `reference-only` di registry, sedangkan L1, L3 dan I1 belum terdaftar sebagai sumber dan didaftarkan saat pertama dikutip. Adaptasi memerlukan gerbang lisensi dan tinjauan (AGENTS.md; ARABIC_CURRICULUM_SOURCES_AND_LICENSES.md), salinan di `data/third-party/` dengan README (kebijakan hak cipta, aturan 2) dan atribusi. Sampai kini situs tidak menyalin apa pun. Lisensi buku tidak dipercaya secara global: yang dipakai adalah lisensi halaman.                                                                                                                                                                                      |
| E2   | Halaman yang memuat tautan lisensi tambahan (CC BY-SA 1.0 sampai 4.0, CC BY 2.0 atau 3.0, CC BY-NC 4.0) membawa gambar atau aset lain dengan lisensi sendiri, sementara tag halamannya tetap CC BY 4.0. Teks halaman tidak dipakai sebelum aset itu diaudit satu per satu (⚠). Halaman yang memuat gambar CC BY-NC (L3 7.02 dan L3 7.06) hanya menjadi rujukan konsep. Halaman yang memuat keterangan gambar bertulisan hak cipta atau gambar buatan AI tanpa tautan lisensi (L3 1.06) juga ditandai ⚠. Video YouTube, H5P, audio dan gambar tanpa pernyataan lisensi sendiri tidak tercakup tag halaman dan tidak dipakai.                                                                                                                                                                                                |
| E3   | Buku atau materi berlisensi NonCommercial atau hak terbatas (MSU Elementary Arabic II, OpenLanguageKit, OERabic Edinburgh menurut audit awal #55) hanya untuk penelitian konsep, tanpa menyalin teks. Status ini belum diperiksa ulang halaman demi halaman. Buku `EL` di sini adalah salinan LibreTexts dari MSU Elementary Arabic II (tag buku `source@https://openbooks.lib.msu.edu/elemarabicll`). Tag halaman LibreTexts CC BY 4.0, tetapi audit awal #55 mencatat sumber MSU sebagai NC. ADR-005 meminta bab LibreTexts yang mencerminkan terbitan MSU berlisensi CC BY-NC dihindari sampai hibah lisensi penulis jelas; sampai itu, sesuai #55, semua halaman EL hanya rujukan konsep tanpa teks yang disalin. Lisensi sumber MSU belum dapat diperiksa langsung (permintaan ke openbooks.lib.msu.edu ditolak 403). |
| E4   | Sumber tanpa izin pakai ulang (Madinah Arabic, Al Jazeera Learning Arabic) hanya untuk urutan topik, istilah dan kemampuan, seperti catatan registry. Beberapa kaidah proyek mencatat pelajaran Madinah sebagai rujukan konsep; itu tetap rujukan, tanpa teks atau latihan yang disalin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| E5   | Wikipedia Arab dan Wikisource (salinan digital CC BY-SA 4.0 atas teks klasik domain publik) hanya rujukan konsep dan bab; tidak ada teks yang disalin (registry `reference-only`). Wiktionary (CC BY-SA 4.0 dan GFDL) berstatus `verbatim` di registry untuk data verba dan akar (`data/wiktionary/`, `data/third-party/wiktionary-roots/`, dengan atribusi); untuk pelajaran di sini ia hanya bukti bentuk kata. Status `research_verified` hanya berlaku untuk kosakata MSA biasa (ADR-005) dan memerlukan dua sumber hulu independen per field; kaikki.org dan semua host Wiktionary dihitung satu hulu. Pernyataan kaidah tidak naik lewat jalur ini dan tetap `draft` (D-9).                                                                                                                                          |
| E6   | Qur’an, shalat, audio, pelafalan dan izin pakai ulang tetap di bawah persetujuan spesialis (AGENTS.md). Tidak ada halaman OER yang menggantikannya.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| E7   | Halaman bacaan (Reading, Dialogue, Reading and Writing) hanya memberi model jenis tugas. Teks bacaan proyek ditulis sendiri; teks halaman tidak disalin, termasuk audio dan H5P.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## Ringkasan

| Unit atau kaidah                                | Halaman LibreTexts | Celah utama                                                                                 |
| ----------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------- |
| U1 Kata inti shalat                             | 0                  | Tidak ada halaman LibreTexts yang diperiksa                                                 |
| U2 Menunjuk dan bertanya                        | 7                  | Tanya-jawab hanya sebagai model dialog (E7)                                                 |
| U3-01 Benda tertentu dan kalimat                | 5                  | Kontras frasa–kalimat hanya sebagai contoh di EL 4.02 (E3)                                  |
| U3-02 Isim, fi‘il dan harf                      | 4                  | Kontras bentuk dan peran kata                                                               |
| U4 Kata ganti dan lokasi                        | 5                  | Melacak rujukan kata ganti dalam teks (CB-08)                                               |
| U5 Hubungan milik                               | 4                  | Menemukan muḍāf pada frasa lebih dari dua isim                                              |
| U6 Kata tunjuk feminin                          | 3                  | Tidak ada celah bentuk; L1 6.07 dan I1 4.04 hanya هَذَا–هَذِهِ                                   |
| U7 Sifat atau kabar                             | 6 (1 ⚠)            | Kontras na‘at–khabar hanya sebagai pasangan contoh (EL 4.02)                                |
| U8 Kata ganti melekat                           | 6                  | Akhiran pada عَلَى dan tabel lengkap per huruf jarr; فِي، مِنْ، إِلَى hanya contoh di EL 3.02 (E3) |
| U9-01 Pelaku, tindakan dan waktu                | 5                  | Kontras pelaku disebut atau tidak hanya di L4 6.05                                          |
| U9-02 Negasi dan waktu                          | 7 (1 ⚠)            | لَمْ + majzūm hanya di halaman ⚠                                                              |
| U9-03 Klausa yang menjelaskan                   | 2                  | Kata tugas selain isim mawṣūl (CB-19)                                                       |
| U9-04 Kalimat aktif dan pasif                   | 1                  | Penjelasan pasif tingkat pemula                                                             |
| U9-05 Akar dan bentuk kata                      | 7 (1 ⚠)            | Akar tak-sālim selain ajwaf dan mithāl (diisi materi proyek)                                |
| U9-06 Tunggal, ganda dan jamak                  | 6                  | Isim mamnū‘ min aṣ-ṣarf                                                                     |
| U10 Hubungan antarkalimat                       | 5                  | Penanda kontras (لَكِنْ)                                                                       |
| U11-01 Gagasan utama paragraf                   | 5                  | Tidak ada celah jenis tugas; teks ditulis sendiri                                           |
| U11-02 Struktur dokumen pendek                  | 3                  | Struktur dokumen formal                                                                     |
| U11-03 Bandingkan dua pilihan                   | 6                  | Memilih antara dua pilihan dalam satu dokumen pendek                                        |
| U11-04 Bedah kalimat dalam cerita               | 2                  | Anotasi kalimat (diisi anotasi proyek)                                                      |
| U11-05 Lacak kata ganti antarparagraf           | 2                  | Pelacakan rujukan antarparagraf                                                             |
| U11-06 Rangkum gagasan utama                    | 3                  | Tidak ada celah jenis tugas; teks ditulis sendiri                                           |
| U12 Uji membaca dokumen                         | 2                  | Dokumen formal (diisi bacaan OER-03)                                                        |
| G-01 Peta pertama: frasa sifat, nominal, iḍāfah | 5                  | Jamak benda tak berakal belum dicek ke bab sumber                                           |
| G-02 Sharaf: akar dan perubahan bentuk          | 12 (1 ⚠)           | ‘Amal tidak ada                                                                             |
| G-03 Jenis kata dan i‘rāb dalam frasa           | 8                  | Mu‘tal, mamnū‘ min aṣ-ṣarf, al-asmā’ al-khamsah, jamak taksīr hanya di kitab nahwu          |
| G-04 Kalimat lengkap                            | 15 (2 ⚠)           | Nawāsikh sebagai kaidah                                                                     |
| G-05 Kalimat tersambung                         | 8                  | Syarat, istitsnā’, ḥāl dan tamyīz                                                           |
| G-06 Wacana dan latihan adaptif                 | 0                  | Seluruhnya materi proyek                                                                    |

## Unit peta belajar (U1–U12)

### U1 · Kata inti shalat

- **Pelajaran proyek:** lesson-u1-01 · `/belajar/kata-inti-shalat/`
- **Kompetensi:** CB-01 (CB-02 di cabang opsional varian tasyahud)
- **Keterampilan sasaran:** “Saya tahu arti kata inti yang saya ucapkan dalam shalat.”
- **Sumber terbuka:** tidak ada pada halaman yang diperiksa.
- **Rujukan urutan saja dan sumber kitab:** Bacaan dan arti bersumber pada hadis di sunnah.com (Bukhari 789, Muslim 772, Abu Dawud 996) menurut lesson-u1-01.
- **Celah:** Tidak ada halaman yang diperiksa yang menutup keterampilan ini. Konten tunduk pada gerbang Qur’an dan shalat (E6).
- **Pengecualian:** E6

### U2 · Menunjuk dan bertanya

- **Pelajaran proyek:** lesson-u2-01 · `/belajar/menunjuk-dan-bertanya/`
- **Kompetensi:** CB-03, CB-04
- **Keterampilan sasaran:** “Saya bisa memahami “ini apa?” dan “ini siapa?” tentang benda di sekitar.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 6.07](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/06%3A_Chapter_Six-_Introducting_My_Family/6.07%3A_Demonstrative_Pronouns__-) kata tunjuk هَذَا–هَذِهِ
  - [L1 7.09](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/07%3A_Chapter_Seven-_Numbers_Al-Arqam/7.09%3A_Interrogative_Words_in_Arabic_(Part_1)>) kata tanya (bagian 1: مَنْ، مَا، كَمْ dan sejenisnya)
  - [L1 8.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/08%3A_Chapter_Eight-_Where_do_you_live/8.06%3A_Interrogative_words_(Part_Two)>) kata tanya (bagian 2), termasuk مَنْ هَذَا؟
  - [I2 1.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.06%3A_Grammar_(1)>) artikel tentu, nisbah dan kata tanya (مَنْ، مَا) · catatan registry `lt-intro2-1-06`
  - [I1 6.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/06%3A_At_Home____fii_Albayet/6.04%3A_Interrogative_words___New_Verbs_(to_live_to_drink_to_watch)>) kata tanya كيف، أين، أيّ، ماذا، هل (tanpa مَا/مَنْ), konjugasi mudhāri‘, warna maskulin–feminin
  - [L1 6.08](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/06%3A_Chapter_Six-_Introducting_My_Family/6.08%3A_Dialog_-_My_Family) dialog keluarga: مَنْ هَذَا؟ (model jenis tugas)
  - [I1 4.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/04%3A_The_Family___Al_Usrah/4.03%3A_Dialogue_and_Reading) dialog dan bacaan keluarga: مَا هَذِهِ؟ (model jenis tugas)
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 1 dan 2: urutan “menunjuk lalu kata tanya” (rujukan urutan, tanpa teks).
- **Celah:** L1 8.06 memuat مَنْ هَذَا؟ dan L1 7.09 مَنْ dan مَا; I1 6.04 memuat كيف، أين، أيّ، ماذا، هل، مِنْ أَيْنَ tetapi tidak مَا dan مَنْ. Tanya-jawab tentang orang dan benda ada sebagai dialog (L1 6.08, I1 4.03), hanya sebagai model jenis tugas (E7); teks proyek ditulis sendiri.
- **Pengecualian:** E1, E4, E7

### U3-01 · Benda tertentu dan kalimat

- **Pelajaran proyek:** lesson-u3-01 · `/belajar/benda-tertentu-dan-kalimat/`
- **Kompetensi:** CB-05, CB-06
- **Keterampilan sasaran:** “Saya bisa membedakan “sebuah buku” dan “buku tertentu”, dan memahami kalimat pendek tanpa “adalah”.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 11.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.02%3A_The_Arabic_Definite_Article___()>) artikel tentu الـ dan huruf syamsiyah–qamariyah
  - [I1 8.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.04%3A_The_Arabic_Definite_Article___()>) artikel tentu الـ (tujuan halaman sama dengan L1 11.02)
  - [I2 1.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.06%3A_Grammar_(1)>) artikel tentu, nisbah dan kata tanya (مَنْ، مَا) · catatan registry `lt-intro2-1-06`
  - [L1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.05%3A_Type_of_Sentences_in_Arabic) jenis kalimat: nominal dan verbal
  - [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>) kontras frasa dan kalimat lewat pasangan contoh takrif–nakirah, adverbia, komparatif dan superlatif, kala depan dengan سَـ/سَوْفَ, لَنْ, لِأَنَّ dan بِسَبَبِ (tujuan dan contoh; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 3 (artikel tentu) dan lesson 58 (kalimat nominal): urutan topik. Ājurrūmiyyah bab mubtada’ wa-khabar dan bab an-na‘at mendukung kedua sisi secara terpisah.
- **Celah:** Kontras frasa–kalimat adalah tujuan EL 4.02, tetapi hanya lewat pasangan contoh takrif–nakirah tanpa istilah na‘at atau khabar, dan EL hanya rujukan konsep (E3); penjelasannya tetap materi proyek (`/kaidah/nisbah/`).
- **Pengecualian:** E1, E3, E4, E5

### U3-02 · Isim, fi‘il dan harf

- **Pelajaran proyek:** lesson-u3-02 · `/belajar/isim-fiil-harf/`
- **Kompetensi:** CB-06, CB-16
- **Keterampilan sasaran:** “Saya bisa membedakan isim, fi‘il dan harf dengan contoh serta memisahkan bentuk dan perannya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 1.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.04%3A_Parts_of_Speech_in_Arabic) kelas kata: isim, fi‘il, partikel
  - [I1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/01%3A_An_Overview_of_Arabic/1.05%3A_Grammar) kelas kata: isim, fi‘il, partikel (tujuan halaman sama dengan L1 1.04)
  - [L1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.05%3A_Type_of_Sentences_in_Arabic) jenis kalimat: nominal dan verbal
  - [I2 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.06%3A_Grammar_(1)>) kalimat dasar, kalimat verbal dan kesesuaian verba; khabar dapat berupa sifat
- **Rujukan urutan saja dan sumber kitab:** Ājurrūmiyyah (pembuka: pembagian kalām), registry `ws-ajurrumiyyah`. Madinah lesson 58 part 1, 64 part 2 dan 34 part 1 sebagai urutan.
- **Celah:** Peran (mubtada’, khabar, fā‘il) disebut di L1 1.05 dan I2 2.06; memisahkan bentuk dari peran sebagai kontras tidak ada pada halaman yang diperiksa.
- **Pengecualian:** E1, E4, E5

### U4 · Kata ganti dan lokasi

- **Pelajaran proyek:** lesson-u4-01 · `/belajar/kata-ganti-dan-lokasi/`
- **Kompetensi:** CB-07, CB-08
- **Keterampilan sasaran:** “Saya bisa memahami di mana sesuatu berada dan siapa yang dibicarakan.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 4.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/04%3A_Chapter_Four-_Introduce_Self/4.05%3A_Subject_Pronouns) kata ganti subjek terpisah (delapan bentuk)
  - [L1 12.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.06%3A_Dual_and_Plural_Subject_Pronouns) kata ganti subjek ganda dan jamak
  - [L1 10.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/10%3A_Food__At-Tauam/10.05%3A_Prepositions) huruf jarr
  - [I1 7.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/07%3A_Food__At-Tauam/7.04%3A_Grammar) huruf jarr dan ungkapan ليس عندي (tujuan halaman sama dengan L1 10.05)
  - [L3 2.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.01%3A_Prepositions_of_Place) keterangan tempat
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 4 (huruf jarr) dan lesson 23 part 4 (kata ganti) sebagai urutan.
- **Celah:** Kata ganti dan huruf jarr ada; melacak siapa yang dibicarakan dalam teks (CB-08) tidak ada tugasnya pada halaman yang diperiksa.
- **Pengecualian:** E1, E4

### U5 · Hubungan milik

- **Pelajaran proyek:** lesson-u5-01 · `/belajar/hubungan-milik/`
- **Kompetensi:** CB-09
- **Keterampilan sasaran:** “Saya bisa memahami milik siapa sesuatu dan menemukan benda utama dalam frasa.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 2.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.07%3A_Grammar_(2)>) iḍāfah (termasuk iḍāfah berantai) dan kata ganti posesif pada عِنْدَ
  - [EL 3.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.02%3A_Grammar>) konstruksi iḍāfah, verba كان dan kata ganti objek (tujuan dan kutipan; isi H5P tidak tersedia)
  - [L3 4.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/04%3A_Personal_Apearance/4.03%3A_Grammar_Rules_for_Using_Body_Parts_in_Arabic) jenis gramatikal anggota tubuh, kesesuaian sifat dan iḍāfah
  - [L3 3.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/03%3A_At_the_Clothes_Store/3.04%3A_Understanding__and) maṣdar dalam iḍāfah: muḍāf, muḍāf ilaih dan ketakrifannya
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 5 part 2 dan lesson 47 part 2 (iḍāfah, kata ganti melekat sebagai muḍāf ilaih) sebagai urutan; Ājurrūmiyyah bab makhfūḍāt al-asmā’ dan Qaṭr an-Nadā (khafḍ dengan iḍāfah), registry `ws-ajurrumiyyah`, `ws-qatr-an-nada`.
- **Celah:** L3 3.04 menjelaskan muḍāf, muḍāf ilaih dan ketakrifannya; kaidah dan contoh iḍāfah tiga isim ada di I2 2.07. Menemukan muḍāf pada frasa lebih dari dua isim tidak dilatih pada tujuan halaman mana pun; tugas mengekstrak iḍāfah dari teks ada di L3 3.05 dan L4 2.02 (E7; kunci jawaban L3 3.05 melabeli dua frasa nomina–sifat sebagai iḍāfah, jadi ia hanya model jenis tugas, bukan contoh). EL 3.02 hanya tujuan dan kutipannya yang terbaca.
- **Pengecualian:** E1, E3, E4, E5, E7

### U6 · Kata tunjuk feminin

- **Pelajaran proyek:** lesson-u6-01 · `/belajar/kata-tunjuk-feminin/`
- **Kompetensi:** CB-10
- **Keterampilan sasaran:** “Saya mengenali kata tunjuk untuk kata berjenis feminin.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 6.07](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/06%3A_Chapter_Six-_Introducting_My_Family/6.07%3A_Demonstrative_Pronouns__-) kata tunjuk هَذَا–هَذِهِ
  - [I1 4.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/04%3A_The_Family___Al_Usrah/4.04%3A_Possessive_Pronoun__Demonstrative_Pronouns__-__Taa_Marbuta) akhiran ـي, kata tunjuk هَذَا–هَذِهِ dan tā’ marbūṭah dalam memperkenalkan keluarga
  - [L3 7.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.04%3A_Demonstrative_Pronouns_in_Arabic) kata tunjuk dekat–jauh, tunggal, ganda dan jamak dalam kalimat konteks makanan
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 6 (هَذِهِ) sebagai urutan; lesson 25 part 4 (isim mabnī) perlu dicek ulang menurut catatan registry.
- **Celah:** L1 6.07 dan I1 4.04 hanya هَذَا–هَذِهِ; bentuk jauh, ganda dan jamak ada di L3 7.04, yang tujuannya juga mengenali kata tunjuk dalam kalimat konteks.
- **Pengecualian:** E1, E4

### U7 · Sifat atau kabar

- **Pelajaran proyek:** lesson-u7-01 · `/belajar/sifat-atau-kabar/`
- **Kompetensi:** CB-11
- **Keterampilan sasaran:** “Saya bisa membedakan sifat dalam frasa dan sifat yang memberi kabar.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I1 8.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.01%3A_Grammar) sifat maskulin–feminin dan kesesuaian, termasuk ketakrifan
  - [L1 11.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.03%3A_The_Nisba_Adjective) sifat nisbah
  - [I1 9.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/09%3A_At_the_University___fii_Aljamiah/9.01%3A_The_Nisba_Adjective) sifat nisbah (tujuan halaman sama dengan L1 11.03)
  - [I2 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.06%3A_Grammar_(1)>) kalimat dasar, kalimat verbal dan kesesuaian verba; khabar dapat berupa sifat
  - [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>) kontras frasa dan kalimat lewat pasangan contoh takrif–nakirah, adverbia, komparatif dan superlatif, kala depan dengan سَـ/سَوْفَ, لَنْ, لِأَنَّ dan بِسَبَبِ (tujuan dan contoh; isi H5P tidak tersedia)
  - [L3 2.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.03%3A_Understanding_Fronted_Predicate_in_Arabic_Nominal_Sentences) khabar yang didahulukan pada kalimat nominal ⚠ tautan lisensi lain pada halaman: by/2.0
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 9 part 2 (frasa sifat); Ājurrūmiyyah bab an-na‘at dan bab mubtada’ wa-khabar (registry `ws-ajurrumiyyah`).
- **Celah:** I2 2.06 menyebut khabar dapat berupa sifat dan I1 8.01 membahas kesesuaian sifat termasuk ketakrifan. Kontras na‘at–khabar hanya ada di EL 4.02 sebagai pasangan contoh tanpa istilah itu; penjelasannya tetap materi proyek (`/kaidah/nisbah/`). L3 2.03 memuat gambar berlisensi lain dan tidak dipakai sebelum audit aset (E2).
- **Pengecualian:** E1, E2, E3, E4, E5

### U8 · Kata ganti melekat

- **Pelajaran proyek:** lesson-u8-01 · `/belajar/kata-ganti-melekat/`
- **Kompetensi:** CB-12
- **Keterampilan sasaran:** “Saya bisa menemukan pemilik dari akhiran kata dan konteksnya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 5.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/05%3A_Chapter_Five-_Where_Are_You_From/5.05%3A_Possessive_Pronouns) kata ganti posesif (akhiran)
  - [I1 3.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/03%3A_Knowing_Each_Others___Al-taaruf/3.04%3A_Possessive_Pronouns_and_the_verb_To_Study) kata ganti posesif dan konjugasi mudhāri‘ verba “menyukai” (حَبَّ) (tujuan halaman sama dengan L1 5.05 untuk bagian posesif)
  - [I1 4.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/04%3A_The_Family___Al_Usrah/4.04%3A_Possessive_Pronoun__Demonstrative_Pronouns__-__Taa_Marbuta) akhiran ـي, kata tunjuk هَذَا–هَذِهِ dan tā’ marbūṭah dalam memperkenalkan keluarga
  - [EL 3.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.02%3A_Grammar>) konstruksi iḍāfah, verba كان dan kata ganti objek (tujuan dan kutipan; isi H5P tidak tersedia)
  - [I2 2.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.07%3A_Grammar_(2)>) iḍāfah (termasuk iḍāfah berantai) dan kata ganti posesif pada عِنْدَ
  - [I2 3.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.06%3A_Grammar_(1)_Adverbs_Expressing_Openion>) adverbia, بِالنِّسْبَةِ لِـ dan tabel لِـ + kata ganti posesif
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 23 part 4 dan lesson 47 part 2 (kata ganti melekat sebagai muḍāf ilaih) sebagai urutan.
- **Celah:** Akhiran pada verba ada di EL 3.02 (kata ganti objek), pada عِنْدَ di I2 2.07 dan pada لِـ di I2 3.06; EL 3.02 juga memberi contoh akhiran pada فِي، مِنْ dan إِلَى (فيه، منه، إليه) tanpa tabel lengkap, dan hanya sebagai rujukan konsep (E3). Akhiran pada عَلَى dan tabel lengkap per huruf jarr tidak ada pada halaman yang diperiksa.
- **Pengecualian:** E1, E3, E4

### U9-01 · Pelaku, tindakan dan waktu

- **Pelajaran proyek:** lesson-u9-01 · `/belajar/pelaku-tindakan-dan-waktu/`
- **Kompetensi:** CB-13, CB-14, CB-15
- **Keterampilan sasaran:** “Saya memahami kata kerja yang sering dipakai dan siapa melakukan apa.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 8.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/08%3A_Chapter_Eight-_Where_do_you_live/8.07%3A_New_Verbs_(To_live)>) verba mudhāri‘ “tinggal” (سكن)
  - [L1 12.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.05%3A_New_Verbs_(work_write_and_read)>) verba mudhāri‘ “bekerja, membaca, menulis”
  - [I2 1.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.07%3A_Grammar_(2)>) kata ganti subjek, konjugasi mudhāri‘, negasi mudhāri‘, jamak taksīr dan kesesuaian jamak manusia–bukan manusia
  - [L3 6.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.02%3A_Past_Tense) kala lampau
  - [EL 6.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/06%3A_Stories_and_Memories/6.02%3A_Grammar>) kala lampau, akar dan pola verba (hanya tujuan; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 64 part 2 (fā‘il).
- **Celah:** Verba mudhāri‘ dan māḍī ada. Kontras pelaku disebut atau tidak (CB-14) hanya di L4 6.05 (tingkat lanjut, lihat U9-04).
- **Pengecualian:** E1, E3, E4

### U9-02 · Negasi dan waktu

- **Pelajaran proyek:** lesson-u9-02 · `/belajar/negasi-dan-waktu/`
- **Kompetensi:** CB-15, CB-16
- **Keterampilan sasaran:** “Saya bisa membedakan aksi lampau dan bukan lampau serta cakupan negasinya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L3 7.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.01%3A_Negating_the_Past_Tense_in_Arabic_with) negasi lampau dengan مَا + māḍī
  - [I2 3.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.07%3A_Grammar_(2)_Answering_Why>) menjawab لِمَاذَا: alasan dengan لِأَنَّ dan بِسَبَبِ, kala depan dan negasi dengan لَنْ · catatan registry `lt-intro2-3-07`
  - [I2 4.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.07%3A_Grammar_(2)>) i‘rāb mudhāri‘: marfū‘ dan manṣūb setelah أَنْ، لَنْ، لِـ; padanan أَنْ + mudhāri‘ dengan maṣdar
  - [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>) kontras frasa dan kalimat lewat pasangan contoh takrif–nakirah, adverbia, komparatif dan superlatif, kala depan dengan سَـ/سَوْفَ, لَنْ, لِأَنَّ dan بِسَبَبِ (tujuan dan contoh; isi H5P tidak tersedia)
  - [EL 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.02%3A_Grammar>) maṣdar (verbal noun), tujuan dan akibat (لِـ، لِذَلِكَ، أَنْ) dan mudhāri‘ manṣūb setelah أَنْ، لَنْ، لِـ (tujuan dan contoh; isi H5P tidak tersedia) · catatan registry `lt-elementary-5-02`
  - [I2 1.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.07%3A_Grammar_(2)>) kata ganti subjek, konjugasi mudhāri‘, negasi mudhāri‘, jamak taksīr dan kesesuaian jamak manusia–bukan manusia
  - [L3 7.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.02%3A_Negating_the_Past_Tense_in_Arabic_with) negasi lampau dengan لَمْ + mudhāri‘ majzūm ⚠ tautan lisensi lain pada halaman: by-nc/4.0
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 31 dan 36 (negasi, i‘rāb muḍāri‘; 36 hanya per judul) sebagai urutan.
- **Celah:** لَنْ ada di I2 3.07, I2 4.07, EL 4.02 dan EL 5.02; لَا + mudhāri‘ di I2 1.07; مَا + māḍī di L3 7.01; لَمْ + majzūm hanya dijelaskan di L3 7.02 (⚠ gambar NC, tidak dipakai); EL 6.02 menyebut tinjauan negasi tetapi isinya H5P yang tidak terbaca.
- **Pengecualian:** E1, E2, E3, E4

### U9-03 · Klausa yang menjelaskan

- **Pelajaran proyek:** lesson-u9-03 · `/belajar/klausa-yang-menjelaskan/`
- **Kompetensi:** CB-19, CB-20
- **Keterampilan sasaran:** “Saya bisa membaca fungsi kata tugas yang telah diperkenalkan dalam konteks.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L3 5.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.03%3A_Relative_Pronouns) isim mawṣūl (الَّذِي، الَّتِي dan seterusnya) dan kesesuaiannya
  - [EL 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.02%3A_Grammar>) tanda kasus pada objek, klausa relatif dan kalimat sifat (hanya tujuan; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Ibn ‘Aqīl bab al-mawṣūl (registry `ws-ibn-aqil-mawsul`). Madinah lesson 9 part 1 dan 24 part 5 sebagai urutan.
- **Celah:** Halaman hanya mencakup isim mawṣūl, bukan kata tugas pada umumnya (CB-19). CB-20 dipindah ke cabang Percakapan dan tidak dipetakan di sini; halaman Dialog L1 dan I1 yang diperiksa memuat tanya-jawab pendek.
- **Pengecualian:** E1, E3, E4, E5

### U9-04 · Kalimat aktif dan pasif

- **Pelajaran proyek:** lesson-u9-04 · `/belajar/kalimat-aktif-dan-pasif/`
- **Kompetensi:** CB-14, CB-15
- **Keterampilan sasaran:** “Saya bisa memahami siapa melakukan apa dan apakah pelaku disebutkan.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L4 6.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/06%3A/6.05%3A_-) fi‘il pasif māḍī dan mudhāri‘, perubahan aktif–pasif dan nā’ib al-fā‘il
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 34 part 1 dan 65 (aktif–pasif); Ājurrūmiyyah bab al-maf‘ūl alladhī lam yusamma fā‘iluh (registry `ws-ajurrumiyyah`). Artikel Wikipedia Arab نائب الفاعل (registry `wp-ar-naib-fail`) belum dipakai untuk pelajaran ini.
- **Celah:** L4 6.05 menutup pasif māḍī dan mudhāri‘ serta nā’ib al-fā‘il, tetapi sebagian besar berbahasa Arab dengan pengantar bahasa Inggris dan bertingkat lanjut; belum ada penjelasan pasif tingkat pemula di halaman yang diperiksa.
- **Pengecualian:** E1, E4, E5

### U9-05 · Akar dan bentuk kata

- **Pelajaran proyek:** lesson-u9-05 · `/belajar/akar-dan-bentuk-kata/`
- **Kompetensi:** CB-18
- **Keterampilan sasaran:** “Saya bisa memakai tashrif untuk membaca keluarga kata yang sudah dikenal.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 12.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.01%3A_Roots) akar kata
  - [I1 9.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/09%3A_At_the_University___fii_Aljamiah/9.04%3A_Grammar) akar kata (tujuan halaman sama dengan L1 12.01)
  - [L3 1.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/01%3A_My_City/1.06%3A_Introduction_to_Verbs_Patterens_in_the_Arabic_Language) pola verba Form I–X ⚠ keterangan gambar: “Copyright; AI-generated image” (tanpa tautan lisensi)
  - [I2 5.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.07%3A_Grammar_(2)_Verbs_Patterns>) batang verba (akar) dan pola
  - [L3 3.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/03%3A_At_the_Clothes_Store/3.03%3A_Grammar_Predicting__from_Verb_Patterns) maṣdar menurut pola verba Form I–X
  - [L4 2.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.05%3A) verba ajwaf dan kolom wazan maṣdar Form II, IV, V, VIII
  - [L3 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.02%3A_New_Verb_(to_arrive)>) verba mithāl وصل: wāw gugur pada mudhāri‘ dan amr
- **Rujukan urutan saja dan sumber kitab:** Sumber kamus: Wiktionary (registry `wiktionary`) dan data akar proyek (KA).
- **Celah:** Form I–X diperkenalkan di L3 1.06, L3 3.03 dan I2 5.07. Akar ajwaf ada di L4 2.05 (tingkat lanjut) dan mithāl وصل di L3 5.02; nāqiṣ, mahmūz dan muḍā‘af tidak ditutup halaman di atas dan diisi materi proyek (OER-02) serta tabel verba Wiktionary. Isim fā‘il dan maf‘ūl: lihat G-02 (L4 2.06, L4 3.05, L4 3.06). L4 2.05 menulis akar زار sebagai ز ي ر (seharusnya ز و ر); hanya model konsep.
- **Pengecualian:** E1, E2, E5

### U9-06 · Tunggal, ganda dan jamak

- **Pelajaran proyek:** lesson-u9-06 · `/belajar/tunggal-dua-dan-jamak/`
- **Kompetensi:** CB-17
- **Keterampilan sasaran:** “Saya bisa menemukan tunggal, ganda dan jamak dari bentuk serta peran kata.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 12.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.02%3A_Duals_in__Arabic) dual (muthannā) nomina dan sifat serta kasusnya
  - [L1 12.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.03%3A_Plurals_In_Arabic) jamak nomina dan sifat serta kasusnya
  - [I1 10.01](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/10%3A_The_profession__Al-amel/10.01%3A_Grammar_1_(Duals)>) dual (tujuan halaman sama dengan L1 12.02)
  - [I1 10.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/10%3A_The_profession__Al-amel/10.04%3A_Grammar_2_(Plurals)>) jamak (tujuan halaman sama dengan L1 12.03)
  - [I2 1.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.07%3A_Grammar_(2)>) kata ganti subjek, konjugasi mudhāri‘, negasi mudhāri‘, jamak taksīr dan kesesuaian jamak manusia–bukan manusia
  - [EL 2.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/02%3A_My_Family/2.02%3A_Grammar>) ليس dan لا pada kalimat nominal, jamak taksīr, kesesuaian jamak bukan manusia, عِنْدَ/لِـ + kata ganti posesif (tujuan dan contoh; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 55 part 1 (bentuk ganda, dicatat pelajaran proyek) dan lesson 54 part 6 (jamak muannath sālim; bagian dibaca lewat ringkasan halaman) sebagai urutan.
- **Celah:** Jamak taksīr diperkenalkan di L1 12.03, I1 10.04, I2 1.07 dan EL 2.02; isim mamnū‘ min aṣ-ṣarf tidak ditutup halaman di atas.
- **Pengecualian:** E1, E3, E4

### U10 · Hubungan antarkalimat

- **Pelajaran proyek:** lesson-u10-01 · `/belajar/hubungkan-antar-kalimat/`
- **Kompetensi:** CB-22
- **Keterampilan sasaran:** “Saya bisa menjelaskan alasan, akibat, urutan atau kontras dan menunjuk penandanya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 3.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.07%3A_Grammar_(2)_Answering_Why>) menjawab لِمَاذَا: alasan dengan لِأَنَّ dan بِسَبَبِ, kala depan dan negasi dengan لَنْ · catatan registry `lt-intro2-3-07`
  - [I2 4.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.06%3A_Grammar_(1)>) maṣdar, tujuan dan akibat
  - [EL 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.02%3A_Grammar>) maṣdar (verbal noun), tujuan dan akibat (لِـ، لِذَلِكَ، أَنْ) dan mudhāri‘ manṣūb setelah أَنْ، لَنْ، لِـ (tujuan dan contoh; isi H5P tidak tersedia) · catatan registry `lt-elementary-5-02`
  - [L3 6.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.03%3A_Common_Time_Expressions_Used_with_the_Past_Tense) ungkapan waktu dan kata penghubung kala lampau (ثُمَّ، بَعْدَ أَنْ، قَبْلَ أَنْ، عِنْدَمَا)
  - [L3 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/08%3A_Food_and_Meals_(part_two)/8.02%3A>) resep: kata penghubung urutan (أولاً، بعد ذلك، ثم، أخيراً)
- **Rujukan urutan saja dan sumber kitab:** Al Jazeera Learning Arabic: urutan keterampilan membaca (tanpa teks).
- **Celah:** Alasan, tujuan dan akibat ada (I2 3.07, I2 4.06, EL 5.02); urutan waktu ada di L3 6.03 dan penghubung urutan di L3 8.02 (resep); kontras (لَكِنْ/لَكِنَّ) tidak ditemukan sebagai topik pada halaman yang diperiksa.
- **Pengecualian:** E1, E3, E4

### U11-01 · Gagasan utama paragraf

- **Pelajaran proyek:** lesson-u11-01 · `/belajar/gagasan-utama-paragraf/`
- **Kompetensi:** CB-23
- **Keterampilan sasaran:** “Saya bisa menulis gagasan utama paragraf dan memilih detail pendukungnya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [EL 3.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.03%3A_Reading>) bacaan dan laporan ulang dengan kalimat lengkap
  - [EL 5.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.03%3A_Reading>) bacaan kegiatan harian; menurunkan informasi dan meringkas gagasan utama
  - [EL 7.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/07%3A_Daily_routine/7.03%3A_Reading>) bacaan, soal pemahaman dan ringkasan
  - [I2 2.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.04%3A_Reading_and_Writing_(1)>) bacaan dan tulisan tentang universitas (1)
  - [L4 2.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.02%3A__-) bacaan akademik: gagasan utama, pendukung, membandingkan sistem asrama, mengekstrak iḍāfah dan ism isyārah
- **Rujukan urutan saja dan sumber kitab:** Al Jazeera Learning Arabic: urutan saja.
- **Celah:** Halaman bacaan memberi model jenis tugas (laporan ulang, gagasan utama, ringkasan), bukan teks yang dipakai; paragraf proyek ditulis sendiri.
- **Pengecualian:** E1, E3, E4, E7

### U11-02 · Struktur dokumen pendek

- **Pelajaran proyek:** lesson-u11-02 · `/belajar/struktur-dokumen-pendek/`
- **Kompetensi:** CB-24
- **Keterampilan sasaran:** “Saya bisa menjelaskan fungsi paragraf, melacak rujukan dan merangkum dokumen pendek.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [EL 1.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/01%3A_About_Myself/1.03%3A_Reading>) bacaan dua paragraf tentang dua orang disertai pemahaman
  - [EL 4.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.03%3A_Reading>) laporan cuaca
  - [L1 11.07](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.07%3A_Reading_Text) bacaan pendek tentang sekolah
- **Rujukan urutan saja dan sumber kitab:** Al Jazeera Learning Arabic: urutan saja.
- **Celah:** Tidak ada pada halaman yang diperiksa dokumen formal; yang ada surel pribadi (I1 6.03, L1 9.08, I2 3.04), menu dan iklan (L3 8.03, EL 3.04) dan laporan cuaca (EL 4.03). L4 4.01 memuat tugas menulis surel formal tanpa teks formal untuk dibaca. Bacaan dokumen proyek (OER-03) mengisi bagian ini.
- **Pengecualian:** E1, E3, E4, E7

### U11-03 · Bandingkan dua pilihan

- **Pelajaran proyek:** lesson-u11-03 · `/belajar/bandingkan-dua-pilihan/`
- **Kompetensi:** CB-22, CB-23, CB-24
- **Keterampilan sasaran:** “Saya bisa menjelaskan alasan, akibat, urutan atau kontras dan merangkum.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [EL 8.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.03%3A_Reading>) bacaan tentang dua kota Arab
  - [I2 5.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.05%3A_Reading_and_Writing_(2)>) bacaan rutinitas harian (2), termasuk membandingkan rutinitas sendiri dengan orang lain
  - [L3 6.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.05%3A_Reading_and_Writing) menulis narasi pengalaman pribadi (membandingkan pengalaman)
  - [L3 4.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/04%3A_Personal_Apearance/4.01%3A_Comparative_in_Arabic) bentuk perbandingan (komparatif)
  - [L4 2.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.02%3A__-) bacaan akademik: gagasan utama, pendukung, membandingkan sistem asrama, mengekstrak iḍāfah dan ism isyārah
  - [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>) kontras frasa dan kalimat lewat pasangan contoh takrif–nakirah, adverbia, komparatif dan superlatif, kala depan dengan سَـ/سَوْفَ, لَنْ, لِأَنَّ dan بِسَبَبِ (tujuan dan contoh; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Al Jazeera Learning Arabic: urutan saja.
- **Celah:** Tugas membandingkan ada di I2 5.05, L3 6.05 dan L4 2.02 (bacaan), bentuk perbandingan di L3 4.01 dan EL 4.02, serta membaca dua kota di EL 8.03; memilih antara dua pilihan dalam satu dokumen pendek tingkat pemula tidak ada pada halaman yang diperiksa.
- **Pengecualian:** E1, E3, E4, E7

### U11-04 · Bedah kalimat dalam cerita

- **Pelajaran proyek:** lesson-u11-04 · `/belajar/bedah-kalimat-bacaan/`
- **Kompetensi:** CB-14, CB-19, CB-23
- **Keterampilan sasaran:** “Saya bisa memahami siapa melakukan apa dan fungsi kata tugas pada cerita.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [EL 6.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/06%3A_Stories_and_Memories/6.03%3A_Reading>) biografi dan laporan perjalanan lampau
  - [I2 5.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.04%3A_Reading_and_Writing_(1)>) bacaan rutinitas harian (1)
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 9 part 1 dan 34 part 1; Al Jazeera Learning Arabic (urutan saja). Anotasi memakai bab Ājurrūmiyyah.
- **Celah:** Bedah kalimat memakai anotasi proyek (VP-01) dengan bab Ājurrūmiyyah; halaman bacaan hanya model jenis teks.
- **Pengecualian:** E1, E3, E4, E5, E7

### U11-05 · Lacak kata ganti antarparagraf

- **Pelajaran proyek:** lesson-u11-05 · `/belajar/lacak-kata-ganti/`
- **Kompetensi:** CB-12, CB-14, CB-23, CB-24
- **Keterampilan sasaran:** “Saya bisa menemukan pemilik dari akhiran dan melacak rujukan antarparagraf.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 4.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.05%3A_Reading_and_Writing_(2)>) bacaan pendek tentang hobi
  - [EL 5.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.03%3A_Reading>) bacaan kegiatan harian; menurunkan informasi dan meringkas gagasan utama
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 47 part 2 dan 9 part 1; Al Jazeera Learning Arabic (urutan saja).
- **Celah:** Pelacakan rujukan antarparagraf tidak ada tugasnya pada halaman yang diperiksa.
- **Pengecualian:** E1, E3, E4, E7

### U11-06 · Rangkum gagasan utama

- **Pelajaran proyek:** lesson-u11-06 · `/belajar/rangkum-gagasan-dokumen/`
- **Kompetensi:** CB-12, CB-22, CB-23, CB-24
- **Keterampilan sasaran:** “Saya bisa menulis gagasan utama dan merangkum dokumen pendek.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [EL 7.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/07%3A_Daily_routine/7.03%3A_Reading>) bacaan, soal pemahaman dan ringkasan
  - [EL 5.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.03%3A_Reading>) bacaan kegiatan harian; menurunkan informasi dan meringkas gagasan utama
  - [I2 5.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.05%3A_Reading_and_Writing_(2)>) bacaan rutinitas harian (2), termasuk membandingkan rutinitas sendiri dengan orang lain
- **Rujukan urutan saja dan sumber kitab:** Madinah lesson 47 part 2 dan 34 part 1; Al Jazeera Learning Arabic (urutan saja).
- **Celah:** Ringkasan ada sebagai jenis tugas pada EL 7.03 dan EL 5.03; teks proyek ditulis sendiri.
- **Pengecualian:** E1, E3, E4, E7

### U12 · Uji membaca dokumen

- **Pelajaran proyek:** lesson-u12-01 · `/belajar/uji-membaca-dokumen/` dan `/belajar/bacaan-dokumen/`
- **Kompetensi:** CB-21, CB-24
- **Keterampilan sasaran:** “Saya bisa menerapkan pemahaman bacaan pada dokumen baru dan menunjukkan buktinya.”
- **Sumber terbuka (CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L1 12.08](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.08%3A_Reading_Text) bacaan tinjauan ulang bab pekerjaan
  - [I2 5.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.05%3A_Reading_and_Writing_(2)>) bacaan rutinitas harian (2), termasuk membandingkan rutinitas sendiri dengan orang lain
- **Rujukan urutan saja dan sumber kitab:** Al Jazeera Learning Arabic: jenis tugas dokumen (tanpa teks). Ājurrūmiyyah, Qaṭr an-Nadā dan Ibn ‘Aqīl (registry `ws-ajurrumiyyah`, `ws-qatr-an-nada`, `ws-ibn-aqil-mawsul`) serta entri Wiktionary untuk i‘rāb dan kosakata bacaan OER-03.
- **Celah:** Tidak ada pada halaman yang diperiksa dokumen formal (pengumuman, formulir, surat); yang ada surel pribadi (I1 6.03, L1 9.08, I2 3.04), menu dan iklan (L3 8.03, EL 3.04). Delapan bacaan OER-03 ditulis proyek dengan i‘rāb diperiksa ke bab Ājurrūmiyyah dan Qaṭr an-Nadā. Dua putaran Fable, belum ditinjau pengajar.
- **Pengecualian:** E1, E4, E5, E7

## Kaidah (G-01–G-06)

### G-01 · Peta pertama: frasa sifat, nominal, iḍāfah

- **Halaman proyek:** `/kaidah/`, `/kaidah/frasa/`
- **Keterampilan sasaran:** Frasa sifat: kesesuaian; nominal; iḍāfah.
- **Sumber terbuka (LibreTexts, CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 1.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.06%3A_Grammar_(1)>) artikel tentu, nisbah dan kata tanya (مَنْ، مَا) · catatan registry `lt-intro2-1-06`
  - [EL 3.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.02%3A_Grammar>) konstruksi iḍāfah, verba كان dan kata ganti objek (tujuan dan kutipan; isi H5P tidak tersedia)
  - [I2 2.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.07%3A_Grammar_(2)>) iḍāfah (termasuk iḍāfah berantai) dan kata ganti posesif pada عِنْدَ
  - [I1 8.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.01%3A_Grammar) sifat maskulin–feminin dan kesesuaian, termasuk ketakrifan
  - [EL 2.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/02%3A_My_Family/2.02%3A_Grammar>) ليس dan لا pada kalimat nominal, jamak taksīr, kesesuaian jamak bukan manusia, عِنْدَ/لِـ + kata ganti posesif (tujuan dan contoh; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Ājurrūmiyyah bab an-na‘at, mubtada’ wa-khabar dan makhfūḍāt al-asmā’; Qaṭr an-Nadā (ma‘rifah/nakirah dan khafḍ dengan iḍāfah): registry `ws-ajurrumiyyah`, `ws-qatr-an-nada`. Rujukan urutan: Madinah lesson 3, 5, 9, 58.
- **Celah:** Kesesuaian jamak benda tak berakal belum dicek ke sumber tingkat bab (audit OER-05); I2 1.07 dan EL 2.02 memuat kaidah ini dan dapat menjadi rujukan konsep.
- **Pengecualian:** E1, E3, E4, E5

### G-02 · Sharaf: akar dan perubahan bentuk

- **Halaman proyek:** `/kaidah/sharaf/`, `/kaidah/masdar/`, `/kaidah/participle/`, `/kaidah/participle/amal/`
- **Keterampilan sasaran:** Wazan, māḍī/muḍāri‘/amr, isim fā‘il/maf‘ūl, maṣdar, ‘amal.
- **Sumber terbuka (LibreTexts, CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [L4 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.06%3A___(Active_Participle)>) isim fā‘il dan tabel sepuluh wazan dengan kolom maṣdar · catatan registry `lt-level4-2-06`
  - [L4 3.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/03%3A/3.05%3A___Past_Participle-) isim maf‘ūl · catatan registry `lt-level4-3-05`
  - [L4 3.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/03%3A/3.06%3A) membedakan isim fā‘il dan isim maf‘ūl
  - [L4 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/01%3A_-/1.05%3A___-_Derived_and_Primitive_Nouns) isim turunan dan isim jāmid
  - [L4 2.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.05%3A) verba ajwaf dan kolom wazan maṣdar Form II, IV, V, VIII
  - [EL 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.02%3A_Grammar>) maṣdar (verbal noun), tujuan dan akibat (لِـ، لِذَلِكَ، أَنْ) dan mudhāri‘ manṣūb setelah أَنْ، لَنْ، لِـ (tujuan dan contoh; isi H5P tidak tersedia) · catatan registry `lt-elementary-5-02`
  - [I2 4.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.06%3A_Grammar_(1)>) maṣdar, tujuan dan akibat
  - [L3 1.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/01%3A_My_City/1.06%3A_Introduction_to_Verbs_Patterens_in_the_Arabic_Language) pola verba Form I–X ⚠ keterangan gambar: “Copyright; AI-generated image” (tanpa tautan lisensi)
  - [L3 3.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/03%3A_At_the_Clothes_Store/3.03%3A_Grammar_Predicting__from_Verb_Patterns) maṣdar menurut pola verba Form I–X
  - [I2 5.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.07%3A_Grammar_(2)_Verbs_Patterns>) batang verba (akar) dan pola
  - [L1 12.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.01%3A_Roots) akar kata
  - [L3 5.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.01%3A_Forming_the_Imperative_for_Regular_Verbs) bentuk perintah (amr) verba beraturan
- **Rujukan urutan saja dan sumber kitab:** Tabel verba Wiktionary (registry `wiktionary`); Wikipedia Arab اسم الفاعل dan نائب الفاعل (registry `wp-ar-ism-fail`, `wp-ar-naib-fail`).
- **Celah:** EL 5.02 tidak memuat pola maṣdar bentuk turunan; pola itu ada di L3 3.03, tabel sepuluh wazan L4 2.06 dan L4 2.05. Audit 25 Nov 2026 menyimpulkan EL 5.02 dan L4 2.06 tidak memuat pola itu; untuk L4 2.06 kesimpulan itu keliru (halaman terakhir diubah 2 Agustus 2026) dan dikoreksi di sini. ‘Amal tidak ada pada halaman yang diperiksa. Salinan Wikisource Arab untuk Alfiyyah (revisi yang dibaca) dan Syarḥ Ibn ‘Aqīl (hanya jilid I yang tersedia) tidak memuat bab i‘māl. Kaidah nā’ib al-fā‘il pada isim maf‘ūl perlu dicek ulang di kitab nahwu atau oleh pengajar. L4 4.04 dan L4 5.05 (isim zamān/makān, ṣifah musyabbahah) belum dipetakan.
- **Pengecualian:** E1, E2, E3, E5

### G-03 · Jenis kata dan i‘rāb dalam frasa

- **Halaman proyek:** `/kaidah/frasa/`
- **Keterampilan sasaran:** Ma‘rifah/nakirah, mudhakkar/muannath, mufrad/mutsanna/jamak, jar–majrūr, ẓarf, tanda i‘rāb.
- **Sumber terbuka (LibreTexts, CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I1 8.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.01%3A_Grammar) sifat maskulin–feminin dan kesesuaian, termasuk ketakrifan
  - [I1 8.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.04%3A_The_Arabic_Definite_Article___()>) artikel tentu الـ (tujuan halaman sama dengan L1 11.02)
  - [L1 12.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.02%3A_Duals_in__Arabic) dual (muthannā) nomina dan sifat serta kasusnya
  - [L1 12.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.03%3A_Plurals_In_Arabic) jamak nomina dan sifat serta kasusnya
  - [L1 10.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/10%3A_Food__At-Tauam/10.05%3A_Prepositions) huruf jarr
  - [I1 7.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/07%3A_Food__At-Tauam/7.04%3A_Grammar) huruf jarr dan ungkapan ليس عندي (tujuan halaman sama dengan L1 10.05)
  - [L3 2.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.01%3A_Prepositions_of_Place) keterangan tempat
  - [EL 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.02%3A_Grammar>) tanda kasus pada objek, klausa relatif dan kalimat sifat (hanya tujuan; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Ājurrūmiyyah bab al-i‘rāb, ma‘rifat ‘alāmāt al-i‘rāb, an-na‘t, ẓarf az-zamān wa-l-makān dan makhfūḍāt al-asmā’; Qaṭr an-Nadā (anwā‘ al-i‘rāb, al-ism ḍarbān, khafḍ dengan iḍāfah, maqṣūr dan manqūṣ, mamnū‘ min aṣ-ṣarf). Rujukan urutan: Madinah lesson 5, 22, 23, 25, 27, 54, 57, 69 (22 dan 27 hanya per judul; bagian pada 25, 54, 57 dan 69 dibaca lewat ringkasan halaman).
- **Celah:** Tanda i‘rāb pada kata mu‘tal (maqṣūr, manqūṣ), isim mamnū‘ min aṣ-ṣarf, al-asmā’ al-khamsah (enam menurut Qaṭr an-Nadā) dan jamak taksīr hanya ada di kitab nahwu; halaman LibreTexts membahas kasus pada ganda, jamak dan (hanya tujuan) objek; EL 8.02 isinya H5P yang tidak terbaca.
- **Pengecualian:** E1, E3, E4, E5

### G-04 · Kalimat lengkap

- **Halaman proyek:** `/kaidah/kalimat/`
- **Keterampilan sasaran:** Mubtada’–khabar, fi‘il–fā‘il–maf‘ūl, nā’ib fā‘il, negasi, pertanyaan, nawāsikh.
- **Sumber terbuka (LibreTexts, CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.06%3A_Grammar_(1)>) kalimat dasar, kalimat verbal dan kesesuaian verba; khabar dapat berupa sifat
  - [L1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.05%3A_Type_of_Sentences_in_Arabic) jenis kalimat: nominal dan verbal
  - [L3 7.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.01%3A_Negating_the_Past_Tense_in_Arabic_with) negasi lampau dengan مَا + māḍī
  - [I2 4.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.07%3A_Grammar_(2)>) i‘rāb mudhāri‘: marfū‘ dan manṣūb setelah أَنْ، لَنْ، لِـ; padanan أَنْ + mudhāri‘ dengan maṣdar
  - [L3 7.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.02%3A_Negating_the_Past_Tense_in_Arabic_with) negasi lampau dengan لَمْ + mudhāri‘ majzūm ⚠ tautan lisensi lain pada halaman: by-nc/4.0
  - [L4 6.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/06%3A/6.05%3A_-) fi‘il pasif māḍī dan mudhāri‘, perubahan aktif–pasif dan nā’ib al-fā‘il
  - [L3 6.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.01%3A_Explanation_of__in_Present_and_Past_Tense) verba كان pada kala kini dan lampau
  - [EL 3.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.02%3A_Grammar>) konstruksi iḍāfah, verba كان dan kata ganti objek (tujuan dan kutipan; isi H5P tidak tersedia)
  - [EL 2.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/02%3A_My_Family/2.02%3A_Grammar>) ليس dan لا pada kalimat nominal, jamak taksīr, kesesuaian jamak bukan manusia, عِنْدَ/لِـ + kata ganti posesif (tujuan dan contoh; isi H5P tidak tersedia)
  - [L3 2.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.03%3A_Understanding_Fronted_Predicate_in_Arabic_Nominal_Sentences) khabar yang didahulukan pada kalimat nominal ⚠ tautan lisensi lain pada halaman: by/2.0
  - [I2 3.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.07%3A_Grammar_(2)_Answering_Why>) menjawab لِمَاذَا: alasan dengan لِأَنَّ dan بِسَبَبِ, kala depan dan negasi dengan لَنْ · catatan registry `lt-intro2-3-07`
  - [I2 1.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.06%3A_Grammar_(1)>) artikel tentu, nisbah dan kata tanya (مَنْ، مَا) · catatan registry `lt-intro2-1-06`
  - [L1 7.09](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/07%3A_Chapter_Seven-_Numbers_Al-Arqam/7.09%3A_Interrogative_Words_in_Arabic_(Part_1)>) kata tanya (bagian 1: مَنْ، مَا، كَمْ dan sejenisnya)
  - [L1 8.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/08%3A_Chapter_Eight-_Where_do_you_live/8.06%3A_Interrogative_words_(Part_Two)>) kata tanya (bagian 2), termasuk مَنْ هَذَا؟
  - [I1 6.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/06%3A_At_Home____fii_Albayet/6.04%3A_Interrogative_words___New_Verbs_(to_live_to_drink_to_watch)>) kata tanya كيف، أين، أيّ، ماذا، هل (tanpa مَا/مَنْ), konjugasi mudhāri‘, warna maskulin–feminin
- **Rujukan urutan saja dan sumber kitab:** Ājurrūmiyyah bab al-fā‘il, al-maf‘ūl alladhī lam yusamma fā‘iluh, mubtada’ wa-khabar, al-‘awāmil ad-dākhilah ‘alā l-mubtada’ wa-l-khabar (kāna, inna), al-af‘āl (لَنْ، لَمْ), lā dan maf‘ūl bih; Qaṭr an-Nadā untuk nawāsikh dan fā‘il. Madinah lesson 4 (bagian 9), 31, 33, 34, 36, 41–43, 58, 59, 60, 61, 63, 64, 65, 66 sebagai urutan (menurut audit G-04, 34, 36, 64, 65 dan 66 hanya per judul; 31, 33, 41–43, 58, 61 dan 63 dibaca bagian 1; untuk 59 dan 60 tabel audit menyebut bagian 1 dibaca sedangkan entri kaidah menyebut per judul). Ājurrūmiyyah juga bab ẓanantu wa-akhawātuhā; Qaṭr an-Nadā bagian al-mubtada’ wa-l-khabar.
- **Celah:** Negasi: lihat U9-02 (لَمْ + majzūm hanya di L3 7.02 ⚠). Pasif dan nā’ib al-fā‘il ada di L4 6.05; verba كان di L3 6.01. ليس sebagai penegasi kalimat nominal dijelaskan di EL 2.02 dan L3 2.03 (⚠); لِأَنَّ + jumlah ismiyyah di I2 3.07. Tidak ada halaman yang menyajikan kāna/inna dan saudaranya sebagai kelompok dengan perubahan i‘rāb ism dan khabar. L3 2.03 memuat gambar berlisensi lain dan tidak dipakai sebelum audit aset; L3 7.02 memuat gambar NC dan hanya rujukan konsep.
- **Pengecualian:** E1, E2, E3, E4, E5

### G-05 · Kalimat tersambung

- **Halaman proyek:** `/kaidah/klausa/`
- **Keterampilan sasaran:** ‘Aṭf, isim mawṣūl, jumlah ṣilah, syarat, sabab–natījah, istitsnā’, ḥāl/tamyīz, urutan dan kontras.
- **Sumber terbuka (LibreTexts, CC BY 4.0 per halaman, kecuali tertanda ⚠):**
  - [I2 3.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.07%3A_Grammar_(2)_Answering_Why>) menjawab لِمَاذَا: alasan dengan لِأَنَّ dan بِسَبَبِ, kala depan dan negasi dengan لَنْ · catatan registry `lt-intro2-3-07`
  - [I2 4.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.06%3A_Grammar_(1)>) maṣdar, tujuan dan akibat
  - [L3 5.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.03%3A_Relative_Pronouns) isim mawṣūl (الَّذِي، الَّتِي dan seterusnya) dan kesesuaiannya
  - [L3 6.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.03%3A_Common_Time_Expressions_Used_with_the_Past_Tense) ungkapan waktu dan kata penghubung kala lampau (ثُمَّ، بَعْدَ أَنْ، قَبْلَ أَنْ، عِنْدَمَا)
  - [L3 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/08%3A_Food_and_Meals_(part_two)/8.02%3A>) resep: kata penghubung urutan (أولاً، بعد ذلك، ثم، أخيراً)
  - [EL 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.02%3A_Grammar>) tanda kasus pada objek, klausa relatif dan kalimat sifat (hanya tujuan; isi H5P tidak tersedia)
  - [EL 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.02%3A_Grammar>) maṣdar (verbal noun), tujuan dan akibat (لِـ، لِذَلِكَ، أَنْ) dan mudhāri‘ manṣūb setelah أَنْ، لَنْ، لِـ (tujuan dan contoh; isi H5P tidak tersedia) · catatan registry `lt-elementary-5-02`
  - [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>) kontras frasa dan kalimat lewat pasangan contoh takrif–nakirah, adverbia, komparatif dan superlatif, kala depan dengan سَـ/سَوْفَ, لَنْ, لِأَنَّ dan بِسَبَبِ (tujuan dan contoh; isi H5P tidak tersedia)
- **Rujukan urutan saja dan sumber kitab:** Wikipedia Arab حال (registry `wp-ar-hal`, satu-satunya sumber untuk jumlah ḥāliyyah); Ibn ‘Aqīl bab al-mawṣūl; Ājurrūmiyyah bab al-‘aṭf, al-ḥāl, at-tamyīz, al-istitsnā’, al-‘awāmil dan al-af‘āl (tidak punya bab isim mawṣūl, syarṭ–jawāb atau jumlah ḥāliyyah); Qaṭr an-Nadā untuk ‘aṭf nasaq, al-mawṣūl, syarṭ dan jawāb dengan fā’, lākinna, ḥāl, tamyīz dan istitsnā’.
- **Celah:** Syarat, istitsnā’, ḥāl dan tamyīz bersumber kitab nahwu dan Wikipedia Arab; tidak ada halaman LibreTexts yang diperiksa memuatnya. Kontras (لَكِنْ/لَكِنَّ) dan ‘aṭf sebagai kaidah juga tidak punya halaman (L1 1.04 hanya menyebut و، أو، لكن dan إِذَا sebagai contoh); EL 2.02 menyebut isim manṣūb setelah كَمْ tanpa istilah tamyīz. EL 8.02 isinya H5P yang tidak terbaca.
- **Pengecualian:** E1, E3, E5

### G-06 · Wacana dan latihan adaptif

- **Halaman proyek:** `/kaidah/praktik/`, `/kaidah/daftar/`, `/kaidah/komposisi/`
- **Keterampilan sasaran:** Peta prasyarat, tautan antarkaidah, latihan komposisi, pencarian.
- **Sumber terbuka:** tidak ada pada halaman yang diperiksa.
- **Rujukan urutan saja dan sumber kitab:** Tidak ada. Susunan topik mengikuti rencana proyek dan riset kurikulum.
- **Celah:** Tidak ada OER untuk rekayasa latihan; materi proyek sendiri. Uji pembelajar (OER-06) belum dilakukan.
- **Pengecualian:** —

## Metode

- **Halaman LibreTexts.** Daftar halaman buku Arab di `human.libretexts.org/Bookshelves/Languages/Arabic` diambil pada 8 Desember 2026: tujuh buku, 459 halaman. `Arabic_Level_Two` (56 halaman) dan halaman Front Matter, Assessment, Vocabulary dan Culture tidak dibuka. Sisanya, 281 halaman, dibuka satu per satu (104 yang judulnya menyangkut tata bahasa, bacaan atau dialog, lalu 177 sisanya setelah tinjauan menemukan bahwa penyaring judul melewatkan halaman berjudul Arab dan halaman tanya, kelas kata dan pasif). Untuk 104 halaman pertama dicatat tag lisensi, tautan lisensi di dalam halaman, penulis dan tujuan belajar yang tertulis; untuk 177 halaman kedua dicatat tautan lisensi dan teks awal, lalu pemeriksa Fable membuka ulang seluruh 281 halaman pada 9 Desember 2026 dengan teks penuh dan tag lisensi untuk memeriksa klaim cakupan dan celah. Judul dan penulis dalam lampiran diambil dari halaman yang dirujuk.
- **Hasil.** 279 dari 281 halaman bertag CC BY 4.0; L1 “The Marker of Shadda” bertag CC BY tanpa versi dan L4 5.07 tanpa pernyataan lisensi. Keduanya tidak dirujuk dan semua halaman yang dirujuk bertag CC BY 4.0. Sejumlah halaman juga memuat tautan lisensi lain (CC BY-SA, CC BY 2.0 atau 3.0, CC BY-NC 4.0); yang dirujuk di sini ditandai ⚠ dan diperlakukan menurut E2. Pada L3 7.02 dan L3 7.06 tautan NC berada pada keterangan sebuah gambar; issue #55 mencatat halaman L3 7.06 sebagai CC BY-NC, sedangkan pemeriksaan ini menemukan lisensi NC itu pada gambar, bukan pada tag halaman.
- **Bab yang tumpang tindih.** Introduction to Arabic (I1) dan Arabic Level One (L1) memuat bab dengan tujuan halaman yang sama (kelas kata, artikel tentu, nisbah, ganda, jamak, akar, posesif, huruf jarr); pasangan itu diberi tanda “tujuan halaman sama dengan …”. `Arabic_Level_Two` memuat judul bab yang sama dengan Introduction to Arabic II (I2) dan tidak dipetakan; hubungan keduanya (salinan atau versi) tidak diperiksa.
- **Isi halaman dinilai dari tujuan yang tertulis.** Tidak seluruh latihan dibaca; sebuah keterampilan baru dianggap tertutup bila ada halaman yang tujuannya menyebut topik itu. Halaman Elementary Arabic bagian Grammar sebagian besar berisi H5P yang tidak terbaca pada salinan LibreTexts; hanya tujuan dan kutipan tambahannya yang dihitung, dan ini ditandai pada deskripsinya.
- **Bukan penilaian mutu.** Mutu bahasa Arab, kewajaran contoh dan kecocokan tingkat tidak dinilai; itu bagian tinjauan pengajar.
- **Sumber di luar LibreTexts.** Rujukan Madinah dan Al Jazeera adalah rujukan urutan dari riset kurikulum sebelumnya ([CURRICULUM_COMPARISON](../research/CURRICULUM_COMPARISON.md)) dan dari audit G-03 sampai G-05. Wikibooks Arabic dan repositori Cahaya Tauhid tidak dipetakan di sini; lisensi halaman Wikibooks belum diperiksa satu per satu. Pelajaran proyek kadang mencatat nomor pelajaran Madinah yang berbeda dari rujukan urutan di sini (misalnya lesson 78 part 2 untuk U3-01 dan U7); keduanya sama-sama rujukan urutan tanpa teks.

## Lampiran: lisensi per halaman LibreTexts yang dirujuk

Diperiksa 8 Desember 2026 dan diperiksa ulang 9 Desember 2026. Judul menurut halaman. Penulis: untuk baris I2 ejaan baris atribusi di footer halaman (sama dengan catatan registry); untuk buku lain, tag penulis halaman, yang bisa berbeda dari footer; atribusi saat memakai ulang harus mengikuti footer halaman. Lisensi: tag halaman CC BY 4.0; ⚠ menandai tautan lisensi tambahan atau keterangan gambar bermasalah pada halaman.

| Kode                                                                                                                                                                                                                              | Judul halaman                                                              | Penulis                                                                          | Lisensi   | Tautan lisensi tambahan                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------- |
| [EL 1.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/01%3A_About_Myself/1.03%3A_Reading>)                                                                                    | 1.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 2.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/02%3A_My_Family/2.02%3A_Grammar>)                                                                                       | 2.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 3.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.02%3A_Grammar>)                                                                                | 3.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 3.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/03%3A_Study_and_school/3.03%3A_Reading>)                                                                                | 3.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 4.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.02%3A_Grammar>)                                                                                         | 4.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 4.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/04%3A_Weather/4.03%3A_Reading>)                                                                                         | 4.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.02%3A_Grammar>)                                                                              | 5.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 5.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05%3A_Hobbies_and_Sports/5.03%3A_Reading>)                                                                              | 5.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 6.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/06%3A_Stories_and_Memories/6.02%3A_Grammar>)                                                                            | 6.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 6.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/06%3A_Stories_and_Memories/6.03%3A_Reading>)                                                                            | 6.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 7.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/07%3A_Daily_routine/7.03%3A_Reading>)                                                                                   | 7.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.02%3A_Grammar>)                                                                                | 8.2: Grammar                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [EL 8.03](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/08%3A_City_attractions/8.03%3A_Reading>)                                                                                | 8.3: Reading                                                               | Ayman Mohamed & Sadam Issa                                                       | CC BY 4.0 | —                                                                           |
| [I1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/01%3A_An_Overview_of_Arabic/1.05%3A_Grammar)                                                                                           | 1.5: Grammar                                                               | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 3.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/03%3A_Knowing_Each_Others___Al-taaruf/3.04%3A_Possessive_Pronouns_and_the_verb_To_Study)                                               | 3.4: Possessive Pronouns, and the verb "To Like"                           | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 4.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/04%3A_The_Family___Al_Usrah/4.03%3A_Dialogue_and_Reading)                                                                              | 4.3: Dialogue and Reading                                                  | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 4.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/04%3A_The_Family___Al_Usrah/4.04%3A_Possessive_Pronoun__Demonstrative_Pronouns__-__Taa_Marbuta)                                        | 4.4: Possessive Pronoun ي, Demonstrative Pronouns هذا - هذه, Taa Marbuta ة | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 6.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/06%3A_At_Home____fii_Albayet/6.04%3A_Interrogative_words___New_Verbs_(to_live_to_drink_to_watch)>)                                    | 6.4: Interrogative words أدوات الاستفهام, New Verbs and Colors             | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 7.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/07%3A_Food__At-Tauam/7.04%3A_Grammar)                                                                                                  | 7.4: Prepositions حروف الجر                                                | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 8.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.01%3A_Grammar)                                                                                         | 8.1: Adjectives in Arabic (Masculine and Feminine)                         | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 8.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/08%3A_The_Weather___At-tauqes/8.04%3A_The_Arabic_Definite_Article___()>)                                                              | 8.4: The Arabic Definite Article لام التعريف (الـ)                         | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 9.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/09%3A_At_the_University___fii_Aljamiah/9.01%3A_The_Nisba_Adjective)                                                                    | 9.1: The Nisba Adjective                                                   | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 9.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/09%3A_At_the_University___fii_Aljamiah/9.04%3A_Grammar)                                                                                | 9.4: Roots الجذورو, New Verbs (to read, to write)                          | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 10.01](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/10%3A_The_profession__Al-amel/10.01%3A_Grammar_1_(Duals)>)                                                                           | 10.1: Duals in Arabic                                                      | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I1 10.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic/10%3A_The_profession__Al-amel/10.04%3A_Grammar_2_(Plurals)>)                                                                         | 10.4: Plurals In Arabic                                                    | Hana Kassas, Layla Bahar Al-Aloom, Sameera Murtada, Maysaa Toma, and Roula Aoneh | CC BY 4.0 | —                                                                           |
| [I2 1.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.06%3A_Grammar_(1)>)                          | 1.6: Grammar (1) النسبة، ال التعريف، أدوات الاستفهام                       | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 1.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01%3A_Myself_and_My_Family/1.07%3A_Grammar_(2)>)                          | 1.7: Grammar (2)الفعل المضارع الجمع                                        | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 2.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.04%3A_Reading_and_Writing_(1)>)          | 2.4: Reading and Writing (1) القراءة والكتابة                              | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.06%3A_Grammar_(1)>)                      | 2.6: Grammar (1) الجملة الاسمية والفعلية                                   | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 2.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/02%3A_My_School_and_My_Studies/2.07%3A_Grammar_(2)>)                      | 2.7: Grammar (2) الإضافة، ضمائر الملكية                                    | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 3.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.06%3A_Grammar_(1)_Adverbs_Expressing_Openion>) | 3.6: Grammar (1) Adverbs, Expressing Openion                               | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 3.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/03%3A_My_Favorite_Season/3.07%3A_Grammar_(2)_Answering_Why>)              | 3.7: Grammar (2) Answering Why?                                            | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 4.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.05%3A_Reading_and_Writing_(2)>)                        | 4.5: Reading and Writing (2) القراءة والكتابة                              | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 4.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.06%3A_Grammar_(1)>)                                    | 4.6: Grammar (1) المصدر                                                    | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 4.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/04%3A_My_Hobbies/4.07%3A_Grammar_(2)>)                                    | 4.7: Grammar (2) الفعل المضارع المنصوب والمصدر                             | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 5.04](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.04%3A_Reading_and_Writing_(1)>)                  | 5.4: Reading and Writing (1) القراءة والكتابة                              | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 5.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.05%3A_Reading_and_Writing_(2)>)                  | 5.5: Reading and Writing (2) القراءة والكتابة                              | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [I2 5.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05%3A_My_Daily_Routine/5.07%3A_Grammar_(2)_Verbs_Patterns>)               | 5.7: Grammar (2) Verbs Patterns                                            | Hanaa Alkassas, Layla Bahar Al-Aloom, and Samira Murtada (ASCCC OERI)            | CC BY 4.0 | —                                                                           |
| [L1 1.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.04%3A_Parts_of_Speech_in_Arabic)                                                                 | 1.4: Parts of Speech in Arabic                                             | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/01%3A_Chapter_Oner-_An_Overview_of_Arabic/1.05%3A_Type_of_Sentences_in_Arabic)                                                               | 1.5: Type of Sentences in Arabic                                           | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 4.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/04%3A_Chapter_Four-_Introduce_Self/4.05%3A_Subject_Pronouns)                                                                                 | 4.5: Subject Pronouns                                                      | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 5.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/05%3A_Chapter_Five-_Where_Are_You_From/5.05%3A_Possessive_Pronouns)                                                                          | 5.5: Possessive Pronouns                                                   | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 6.07](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/06%3A_Chapter_Six-_Introducting_My_Family/6.07%3A_Demonstrative_Pronouns__-)                                                                 | 6.7: Demonstrative Pronouns هذا - هذه                                      | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 6.08](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/06%3A_Chapter_Six-_Introducting_My_Family/6.08%3A_Dialog_-_My_Family)                                                                        | 6.8: Dialog - My Family                                                    | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 7.09](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/07%3A_Chapter_Seven-_Numbers_Al-Arqam/7.09%3A_Interrogative_Words_in_Arabic_(Part_1)>)                                                      | 7.9: Interrogative Words in Arabic (Part 1)                                | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 8.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/08%3A_Chapter_Eight-_Where_do_you_live/8.06%3A_Interrogative_words_(Part_Two)>)                                                             | 8.6: Interrogative words (Part Two)                                        | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 8.07](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/08%3A_Chapter_Eight-_Where_do_you_live/8.07%3A_New_Verbs_(To_live)>)                                                                        | 8.7: New Verbs (To live)                                                   | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 10.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/10%3A_Food__At-Tauam/10.05%3A_Prepositions)                                                                                                 | 10.5: Prepositions حروف الجر                                               | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 11.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.02%3A_The_Arabic_Definite_Article___()>)                                                                        | 11.2: The Arabic Definite Article لام التعريف (الـ)                        | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 11.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.03%3A_The_Nisba_Adjective)                                                                                       | 11.3: The Nisba Adjective النِّسبَة                                           | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 11.07](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/11%3A_At_The_University/11.07%3A_Reading_Text)                                                                                              | 11.7: Reading Text                                                         | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.01%3A_Roots)                                                                                                    | 12.1: Roots الجذورو                                                        | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.02%3A_Duals_in__Arabic)                                                                                         | 12.2: Duals in Arabic                                                      | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.03%3A_Plurals_In_Arabic)                                                                                        | 12.3: Plurals In Arabic الجمع                                              | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.05](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.05%3A_New_Verbs_(work_write_and_read)>)                                                                        | 12.5: New Verbs (work, write, and read)                                    | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.06%3A_Dual_and_Plural_Subject_Pronouns)                                                                         | 12.6: Dual and Plural Subject Pronouns                                     | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L1 12.08](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/12%3A_Living_and_Working/12.08%3A_Reading_Text)                                                                                             | 12.8: Reading Text                                                         | Hana Kassas                                                                      | CC BY 4.0 | —                                                                           |
| [L3 1.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/01%3A_My_City/1.06%3A_Introduction_to_Verbs_Patterens_in_the_Arabic_Language)                                                              | 1.6: Introduction to Verbs Patterens in the Arabic Language                | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | ⚠ keterangan gambar: “Copyright; AI-generated image” (tanpa tautan lisensi) |
| [L3 2.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.01%3A_Prepositions_of_Place)                                                                                   | 2.1: Prepositions of Place                                                 | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 2.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/02%3A_Getting_Around_Town/2.03%3A_Understanding_Fronted_Predicate_in_Arabic_Nominal_Sentences)                                             | 2.3: Understanding Fronted Predicate in Arabic Nominal Sentences           | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | ⚠ by/2.0                                                                    |
| [L3 3.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/03%3A_At_the_Clothes_Store/3.03%3A_Grammar_Predicting__from_Verb_Patterns)                                                                 | 3.3: Grammar, Predicting المصدر from Verb Patterns                         | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 3.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/03%3A_At_the_Clothes_Store/3.04%3A_Understanding__and)                                                                                     | 3.4: Understanding المصدر and الإضافة                                      | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 4.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/04%3A_Personal_Apearance/4.01%3A_Comparative_in_Arabic)                                                                                    | 4.1: Comparative in Arabic                                                 | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 4.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/04%3A_Personal_Apearance/4.03%3A_Grammar_Rules_for_Using_Body_Parts_in_Arabic)                                                             | 4.3: Grammar Rules for Using Body Parts in Arabic                          | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 5.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.01%3A_Forming_the_Imperative_for_Regular_Verbs)                                                                     | 5.1: Forming the Imperative for Regular Verbs                              | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 5.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.02%3A_New_Verb_(to_arrive)>)                                                                                       | 5.2: New Verb (to arrive) وصل                                              | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 5.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/05%3A_Transportation/5.03%3A_Relative_Pronouns)                                                                                            | 5.3: Relative Pronouns                                                     | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 6.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.01%3A_Explanation_of__in_Present_and_Past_Tense)                                                               | 6.1: Explanation of "كان" in Present and Past Tense                        | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 6.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.02%3A_Past_Tense)                                                                                              | 6.2: Past Tense                                                            | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 6.03](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.03%3A_Common_Time_Expressions_Used_with_the_Past_Tense)                                                        | 6.3: Common Time Expressions Used with the Past Tense                      | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 6.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/06%3A_Story_From_the_Past/6.05%3A_Reading_and_Writing)                                                                                     | 6.5: Reading and Writing                                                   | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 7.01](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.01%3A_Negating_the_Past_Tense_in_Arabic_with)                                                                       | 7.1: Negating the Past Tense in Arabic with "ما"                           | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 7.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.02%3A_Negating_the_Past_Tense_in_Arabic_with)                                                                       | 7.2: Negating the Past Tense in Arabic with "لمْ"                           | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | ⚠ by-nc/4.0                                                                 |
| [L3 7.04](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/07%3A_Food_and_Meals/7.04%3A_Demonstrative_Pronouns_in_Arabic)                                                                             | 7.4: Demonstrative Pronouns in Arabic                                      | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L3 8.02](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Three/08%3A_Food_and_Meals_(part_two)/8.02%3A>)                                                                                                 | 8.2: كَيْفَ نَعْمَلُ تَبُّولَة فِي الْبَيْتِ؟                                              | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 1.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/01%3A_-/1.05%3A___-_Derived_and_Primitive_Nouns)                                                                                            | 1.5: الأسماء المشتقة والجامدة- Derived and Primitive Nouns                 | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 2.02](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.02%3A__-)                                                                                                                           | 2.2: القراءة والكتابة- السّكنُ الجامعيّ                                       | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 2.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.05%3A)                                                                                                                              | 2.5: الأفعال الجديدة                                                       | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 2.06](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/02%3A/2.06%3A___(Active_Participle)>)                                                                                                      | 2.6: اسم الفاعل (Active Participle)                                        | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 3.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/03%3A/3.05%3A___Past_Participle-)                                                                                                           | 3.5: اسم المفعول Past Participleالقواعد-                                   | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 3.06](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/03%3A/3.06%3A)                                                                                                                              | 3.6: اسم الفاعل واسم المفعول                                               | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
| [L4 6.05](https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_Four/06%3A/6.05%3A_-)                                                                                                                            | 6.5: القواعد- الفعل المبني للمجهول                                         | Hana Kassas; ASCCC OERI Program                                                  | CC BY 4.0 | —                                                                           |
