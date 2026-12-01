# Audit pilot keluarga akar (KA-01 sampai KA-04)

**1 Desember 2026 · Rencana: [keluarga-akar.md](../plans/keluarga-akar.md) · Semua isi berstatus `draft`**

Dokumen ini mencatat pemeriksaan bahasa pilot dua belas akar: غ ف ر، ك ت ب، ع ل م، ر ح م، ق و ل، س ل م، ف ت ح، ن ص ر، ج ل س، ص ب ر، ش ك ر، ح م د. Penulisan dilakukan oleh Sonnet 5.5, pemeriksaan arti, morfologi, dan terjemahan oleh Fable (dua putaran). Ini bukan tinjauan ustadz.

## Yang diperiksa

160 cabang awal (163 setelah putaran 1) dengan: lema berharakat, wazan, nomor bentuk verba, jenis kata, arti Indonesia, kalimat percabangan dari makna inti, dan sumbernya. Juga penjelasan makna inti dan kutipan Ibnu Fāris, Lane, dan Wiktionary.

Bahan pemeriksa: teks lengkap pilot, ekstrak Lane (`data/third-party/lane/root-articles.json`), halaman akar Wiktionary yang tersimpan, data kata kerja Wiktionary di repositori, dan salinan Maqāyīs al-Lugha dari OpenITI (`Shamela0021710-ara1`, repositori OpenITI/0400AH commit `5bb6966d`), yang tidak disimpan di repositori ini.

## Pemeriksaan otomatis (sebelum Fable)

- Pustaka `src/lib/domain/roots/`: validator menolak cabang tanpa sumber, huruf yang tidak cocok dengan akar, pola yang bukan wazan lema, dan jenis yang ditebak dari pola ambigu atau tidak dikenal tanpa `kindEvidence`.
- `root-families.spec.ts`: setiap locator Lane ada di ekstrak, setiap locator Wiktionary memakai judul dan revisi yang tersimpan di manifest, setiap ID data kata kerja ada, dan kutipan Inggris adalah potongan persis dari sumber.
- Semua 15 kutipan Maqāyīs (maksimal 120 karakter) dicocokkan secara mekanis terhadap salinan OpenITI: semuanya ditemukan persis. Pencocokan ini dilakukan sekali oleh skrip lokal dan tidak berjalan di CI karena teks Maqāyīs tidak disimpan di repositori.

## Putaran 1 (Fable)

Hasil: semua kutipan inti Ibnu Fāris cocok kata demi kata; harakat lema, wazan, dan nomor bentuk benar untuk semua cabang. Ada 48 temuan, semuanya diterapkan:

| Jenis temuan                   | Jumlah     | Contoh dan tindakan                                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jenis kata salah               | 4          | `alm-aalam-world` dari isim alat menjadi isim jamid (Lane hanya memberi penjelasan makna). `fth-fatihah` dari maṣdar menjadi belum ditentukan. `jls-julasah` menjadi ṣīghat mubālaghah (pola فُعَلَة ditambahkan ke pengklasifikasi sebagai ambigu). `hmd-hamid-attr` menjadi ṣifah musyabbahah, dengan catatan bahwa Lane membacanya bermakna مَفْعُول. |
| Klaim tidak didukung sumber    | sekitar 14 | Misalnya “toko buku” untuk مَكْتَبَة dan “berlangganan” untuk اِكْتِتَاب dihapus atau diganti arti yang ada di sumber; مَحْمَدَة dan مُعَلَّم dikoreksi sesuai teks Lane; penjelasan teologis pada رَحْمَان dibuang.                                                                                                                                                  |
| Etimologi terlalu kuat         | sekitar 10 | “Menulis dibaca sebagai merangkai huruf” (ك ت ب), “mengetahui adalah mengenali tandanya” (ع ل م), “bukan turunan dari berterima kasih” (ش ك ر, ص ب ر) diubah menjadi atribusi ke sumber: itu pembagian Ibnu Fāris, dan Lane menandai sebagian sebagai pemakaian kiasan.                                                                            |
| Label “ditetapkan dari sumber” | sistemik   | Tidak semua sumber menyebut jenis kata. Label diganti menjadi “Pola ambigu: jenis dipilih berdasarkan sumber”.                                                                                                                                                                                                                                     |
| Nomor halaman Maqāyīs          | sistemik   | Penanda halaman OpenITI menutup halaman, jadi semua nomor naik satu. Locator kini menyatakan bahwa ini belum dicek dengan cetakan.                                                                                                                                                                                                                 |
| Cabang yang hilang             | 3          | `قَائِل`, `مَقَال`, `مَقَالَة` ditambahkan untuk ق و ل dari data kata kerja Wiktionary (`قال-1`).                                                                                                                                                                                                                                                         |
| Bahasa Indonesia               | sekitar 15 | Glos yang masih Inggris diterjemahkan; “(kata benda dari perbuatan)” dibuang dari arti; “pasif semu” diganti “bentuk akibat (muṭāwa‘ah)”; frasa kaku diperbaiki. ID `sbr-mubasarah` diperbaiki menjadi `sbr-musabarah`.                                                                                                                            |

## Putaran 2 (Fable, atas perubahan)

Fable memeriksa setiap perubahan dan keempat jenis yang diubah; semua temuan putaran 1 dinyatakan selesai kecuali enam butir kecil, yang juga diterapkan:

- Empat kutipan inti Maqāyīs (غ ف ر، ع ل م، ص ب ر، ش ك ر) belum ikut bergeser satu halaman: diperbaiki.
- Dua kalimat Indonesia di inti ك ت ب dan ن ص ر, dan arti maṣdar `ktb-iktitab` yang masih berbentuk kata kerja: diperbaiki.
- `qwl-qail`: kalimat dihaluskan dan sumber halaman Wiktionary dilepas karena halaman itu tidak menyebut kata ini.

## Yang belum bisa dipastikan (tetap terbuka)

- **Nomor halaman Maqāyīs** belum dicocokkan dengan cetakan edisi Hārūn. Dasarnya konvensi penanda OpenITI dan ingatan pemeriksa tentang rujukan lazim.
- **Atribusi dalam Lane** (misalnya Baiḍāwī pada رَحِيم dan رَحْمَان) mengikuti Lane dan tidak diperiksa langsung ke kitab asalnya.
- **Cabang yang hanya bersandar pada data kata kerja Wiktionary** (شَاكِر، مَشْكُور، حَامِد، مَكْتُوب، مَغْفُور، قَائِل، مَقَال، مَقَالَة) tanpa entri Lane. Bentuknya beraturan dan tidak ada kesalahan ditemukan, tetapi artinya hanya sejauh sumber itu.
- **Jenis yang sengaja dibiarkan belum ditentukan:** `ghfr-ghufrah`, `shkr-shukrah`, `nsr-nashir`, `jls-jalis-companion`, `ktb-kuttab`, `fth-fatihah`. Sumber yang dikutip tidak menetapkan jenisnya.
- **Arti modern** (إِعْلَام “media”, مَقَالَة “artikel”, مَكْتَب “kantor”) bersumber Wiktionary saja dan ditandai register MSA.
- **Semua kata Asmaul Husna dan kata bacaan shalat** hanya dijelaskan secara bahasa; penjelasan keagamaannya menunggu ustadz dan ditandai di halaman.
- Kedua putaran dilakukan oleh model. Tinjauan ustadz menyeluruh di akhir jalur tetap diperlukan (ADR-004 D-9).

## Catatan teknis

- Pengurai Wiktionary menurunkan bentuk beraturan II sampai X hanya untuk akar sehat dan hanya sejauh Wiktionary menandai bentuknya ada. Bentuk VIII dengan huruf pertama ص ض ط ظ ز د ذ ث dilewati (asimilasi ت). Akar lemah (قول) tidak diturunkan.
- Draf mentah ada di `data/roots/wiktionary-drafts.json`. Hanya cabang yang dikurasi di `src/lib/content/root-families/` yang tampil di situs.
