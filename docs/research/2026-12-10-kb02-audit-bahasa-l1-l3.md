# KB-02: audit bahasa pelajaran L1 dan L3

**10 Desember 2026 · Draf · Untuk KB-02 pada rencana kurikulum berjenjang (PR #123)**

Catatan pemeriksaan bahasa untuk dua pelajaran baru: [kata tanya dan kata tunjuk jauh](/belajar/kata-tanya-dan-tunjuk-jauh/) (`lesson-l1-01`, CB-25) dan [angka, jam, hari dan bulan](/belajar/angka-jam-hari-dan-bulan/) (`lesson-l3-01`, CB-26). Kalimat contoh, soal, pembahasan dan latihan ditulis proyek. Sumber dicatat untuk urutan, istilah, arti dan bentuk kata, tidak disalin ([ADR-004 D-9 dan D-10](../decisions/0004-content-decisions.md)).

## Cara pemeriksaan

- Pemeriksa: sub-agen Sonnet, terpisah dari penulis, membandingkan tiap butir dengan sumber yang bisa dibuka: entri Wiktionary (lema, arti, harakat), halaman Madinah Arabic yang dikutip (pelajaran 2, 7, 19, 20, 26, 41, 42), dan Lane bila perlu. Fable tidak dipakai.
- Cakupan: sekitar 84 butir (contoh, pola, latihan mandiri) dan 35 soal pilihan ganda (16 di L1, 19 di L3). Ejaan, harakat, tata bahasa, arti Indonesia, klaim di catatan, dan pilihan jawaban salah ikut diperiksa.
- Hasil: tidak ada kesalahan tata bahasa Arab pada kalimat contoh dan soal. Setiap soal pilihan ganda punya tepat satu jawaban benar. Empat butir salah dan sudah diperbaiki.

## Koreksi yang diterapkan

| Butir                                | Masalah                                                                                                                                                                 | Perbaikan                                                                                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Latihan 2 dan 4 (L1)                 | Tanda pisah panjang memisahkan teks Arab dari terjemahan.                                                                                                               | Terjemahan ditulis dalam tanda kurung.                                                                                                                     |
| Catatan كَمْ (L1)                      | "Kata benda sesudah كَمْ bertanwin fathah" terlalu umum; benar untuk benda yang dapat dihitung, tidak untuk umur, harga dan jam, dan bertabrakan dengan كَمِ السَّاعَةُ؟ di L3. | Dua kasus dibedakan dan aturannya ditunda ke pelajaran lanjut.                                                                                             |
| نُوفَمْبِر (L3)                          | Harakat tidak tercatat di Wiktionary.                                                                                                                                   | Diganti نُوفِمْبِر. Harakat nama bulan masehi bervariasi antarkamus dan dinyatakan di catatan.                                                                 |
| Penjelasan لِلْ (L1)                   | "لِ berubah menjadi لِلْ" kurang tepat.                                                                                                                                    | Dijelaskan: alif الْ hilang dan akhiran kata benda menjadi kasrah.                                                                                          |
| مَكْتَبَة (L1)                           | Berarti perpustakaan, toko buku dan toko alat tulis, sehingga bisa membingungkan.                                                                                       | Diganti أَيْنَ الْمَدْرَسَةُ؟ (satu arti).                                                                                                                          |
| مِائَةٌ (L3)                            | Tanwin tidak sejalan dengan angka lepas lain; Wiktionary memakai مِئَة sebagai lema.                                                                                      | Ditulis مِائَة tanpa tanwin, dengan catatan ejaan lain مِئَة.                                                                                                  |
| يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ…                | Bentuk dengan فِي tidak ada pada sumber yang diperiksa.                                                                                                                  | Memakai bentuk yang tercatat di Madinah 42: يَبْدَأُ الدَّرْسُ السَّاعَةَ الثَّامِنَةَ.                                                                                     |
| Terjemahan jam, asal nama hari, dll. | "Sekarang pukul tiga" menambah kata; "kurang lebih 10.30" tidak perlu; "terdengar dekat dengan" kurang tegas.                                                           | Disederhanakan, asal nama hari ditulis "berasal dari kata angka". Ditambah peringatan "setengah sepuluh" Indonesia (9.30) berbeda dari عَاشِرَة وَنِصْف (10.30). |
| Catatan puluhan, 11 sampai 13, bulan | Akhiran ـِينَ tidak hanya sesudah kata depan; bentuk 11 sampai 13 maskulin; ada nama lain untuk dua bulan hijriah; asal nama bulan masehi dan wilayah كَانُونُ.              | Catatan dilengkapi.                                                                                                                                        |
| Sitasi                               | لِمَنْ tidak dibahas di Madinah 41; كَمِ السَّاعَةُ tidak di Madinah 42; sumber yang dipakai soal tidak semua tercantum di daftar rujukan.                                       | Sitasi dirapikan: لِمَنْ dan كَمِ السَّاعَةُ memakai Wiktionary saja; rujukan pelajaran dilengkapi.                                                                 |
| corpus.quran.com                     | Semua alamat dokumentasinya dialihkan ke halaman depan; tidak bisa diperiksa.                                                                                           | Dihapus dari L1. **Rujukan kata tanya** (`src/lib/content/reference-tanya.ts`) masih mengutipnya dan perlu ditinjau terpisah.                              |

## Putaran 2: tinjauan PR #128 dan pemeriksaan ulang

Tinjauan dari sesi utama menemukan satu butir pemblokir dan beberapa perbaikan. Semuanya diterapkan, lalu butir baru diperiksa Sonnet terhadap sumber (tanpa Fable).

- **Sumber idiom jam.** Halaman LibreTexts bab 5.6 (CC BY 4.0) memuat نصف، رُبع، وربع، إلّا ربع, dan pengecualian jam satu. Bentuk berالْ (`الساعة العاشرة والنصف`, `الساعة السادسة والربع`) ada pada latihan tertanam di halaman itu, tidak pada teks utamanya. Halaman ini dikutip untuk bilangan urutan dan jam. Harakat akhir pada وَالنِّصْفُ dan وَالرُّبْعُ adalah inferensi proyek dan tetap menunggu tinjauan ustadz.
- **Jam satu** (`السَّاعَةُ الْوَاحِدَةُ`) dan jam 11 dan 12 ditambahkan sebagai contoh dan catatan.
- **Bilangan urutan** 1 sampai 10, maskulin dan feminin, diajarkan di badan pelajaran (sebelumnya hanya muncul di soal).
- **كَمْ.** Catatan memakai kriteria jumlah benda versus besaran (umur, jam), dengan pengecualian idafah, sesuai Madinah 42 bagian 5. Baris `reference-tanya.ts` diperbaiki dengan rumusan yang sama, dan kutipan `corpus.quran.com` di sana diganti Madinah 41 dan 42.
- **كَيْفَ** diajarkan di badan pelajaran (`كَيْفَ حَالُكَ؟`, dengan catatan Madinah bahwa sebagian pandangan nahwu lebih menyukai `كَيْفَ أَنْتَ؟`).
- **هَذِهِ dan تِلْكَ** diajarkan berpasangan di L1, sehingga L1 tidak lagi bergantung pada pelajaran kata tunjuk feminin di Tahap 3. Pelajaran itu tetap membahasnya lebih rinci.
- **Tamyiz bilangan.** Dua contoh pengenalan (`ثَلَاثَةُ أَقْلَامٍ`, `عِشْرُونَ طَالِبًا`) dan tautan ke kaidah `tamyiz-numbers` di `/kaidah/klausa/`.
- **Label sumber berbahasa Arab** kini dirender dengan `MixedText` (`lang="ar" dir="rtl"`), di `LessonReader` dan `MeaningPractice`.
- **Kalimat dekat dengan Madinah** diganti: `ذَلِكَ سَرِيرٌ` menjadi `ذَلِكَ مِصْبَاحٌ`, `كَيْفَ الْجَوُّ؟` menjadi `كَيْفَ الْقَهْوَةُ؟`.
- **Pilihan jawaban** enam soal transfer L1 disusun ulang agar jawaban benar tidak selalu yang terpanjang atau terpendek; uji menjaga hal itu.
- **Sumber tambahan** untuk kata baru: Wiktionary قَهْوَة، مِصْبَاح، شَجَرَة، حَال، كم الساعة.
- **Harakat.** Uji memeriksa semua teks Arab di pelajaran (catatan, pola, jawaban dan alasan), bukan hanya contoh dan soal.

Tersisa sebagai butir terbuka: tabel nama bulan Levant dan Irak (شُبَاط، آذَار, dan seterusnya) belum dibuat; ejaan bilangan urutan 11 dan 12 untuk jam hanya dikenali.

## Butir tanpa rujukan yang bisa diperiksa (untuk tinjauan ustadz akhir)

Tidak dikirim ke Fable. Dicatat di sini untuk tinjauan menyeluruh di akhir jalur (D-9).

1. **Harakat akhir pada وَالنِّصْفُ dan وَالرُّبْعُ untuk jam** (contoh `السَّاعَةُ الْعَاشِرَةُ وَالنِّصْفُ.`, pola ketiga, latihan 3, soal `l3-time-half`, pemeriksaan diri `l3-half-hour`). Bentuknya tercatat pada latihan tertanam LibreTexts 5.6 (tanpa harakat); damma pada akhir kata adalah inferensi proyek.
2. **Daftar nama bulan masehi.** Wiktionary mencatat lebih dari satu harakat untuk beberapa nama (سِبْتَمْبِر, أُكْتُوبَر, نُوفِمْبِر, دِيسَمْبِر). Satu bentuk dipilih; lema berbeda tidak dianggap salah.
3. **Klaim wilayah** untuk كَانُونُ الثَّانِي (Levant dan Irak) berasal dari catatan Wiktionary yang dibaca pemeriksa dan belum diperiksa pada sumber kedua.
4. **Aturan ‘adad dan ma‘dūd** hanya dikenali lewat dua contoh dan tidak dilatih; aturan lengkap ada di kaidah `tamyiz-numbers` ([riset 4.5](./2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md), no 2).

## Sumber

- Madinah Arabic, pelajaran 2, 7, 19, 20, 26, 41 dan 42: <https://madinaharabic.com/free-content/grammar>. Lisensi pakai ulang belum jelas, sehingga hanya dicatat untuk urutan dan istilah ([registry](../../data/sources/registry.json), `madinah-arabic-grammar`).
- Wiktionary (CC BY-SA 4.0): lema أَيْنَ, لِمَنْ, كَمِ السَّاعَةُ, nama hari, bulan hijriah dan masehi, serta lampiran angka dan kategori bilangan urutan.
- Urutan dan tema: [riset kurikulum madrasah dan perguruan tinggi](./2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md), bagian 2.4, 2.5, 3 dan 4.5.
