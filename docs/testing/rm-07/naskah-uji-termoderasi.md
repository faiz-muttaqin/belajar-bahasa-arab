# Naskah uji termoderasi RM-07

Naskah untuk satu sesi dengan satu peserta, sekitar 45 sampai 60 menit. Moderator membaca teks yang diberi tanda **"Ucapkan"** apa adanya, dan tidak menambah petunjuk. Bahan lain (templat, daftar cek) ada di [README](./README.md).

> Naskah ini belum dicoba pada peserta. Waktu per tugas adalah perkiraan.

## 1. Aturan moderator

1. **Uji situs, bukan peserta.** Katakan itu di awal. Tidak ada jawaban salah.
2. **Jangan mengarahkan.** Jangan menunjuk layar, menyebut nama tombol atau label, atau menjelaskan arti istilah sebelum peserta menjawab. Bila peserta bertanya "Ini maksudnya apa?", jawab: "Menurut Anda, apa maksudnya?" Bila terus buntu, catat waktu buntu, lalu beri petunjuk bertahap (petunjuk 1 sampai 3 di bagian 6). Petunjuk 1 tidak mengubah hasil. Petunjuk 2 atau 3 membuat tugas dicatat "Ya dengan bantuan".
3. **Minta peserta menyuarakan pikirannya.** "Sambil memakai situs, katakan apa yang Anda lihat dan pikirkan."
4. **Diam dan catat.** Jangan mengoreksi isi Arab, jangan menilai bacaan peserta (kecuali pendengar kompeten pada tugas 5).
5. **Peserta boleh berhenti kapan saja**, atau melewati tugas, tanpa alasan.
6. **Satu perangkat, satu profil browser bersih** per peserta (jendela privat tidak dianjurkan karena penyimpanan hilang saat ditutup). Hapus data situs setelah sesi.
7. **Jangan merekam** kecuali peserta menyetujuinya di [lembar persetujuan](./lembar-persetujuan.md). Catatan tulisan memakai kode peserta (P1, P2, dan seterusnya).
8. **Soal baru, bukan hafalan.** Peserta tidak boleh melihat soal titik cek sebelum sesi. Jangan memakai soal yang peserta sudah jawab dalam sesi lain.

## 2. Persiapan

### 2.1 Perangkat dan alamat

- Siapkan ponsel (lebar kira-kira 375 px) untuk sebagian besar peserta. Peserta boleh memakai ponselnya sendiri bila setuju. Catat sistem operasi dan browser.
- Alamat situs: gunakan yang sama untuk semua peserta dan catat versi situs yang diuji (misalnya kode commit `main` atau tanggal rilis).
- Siapkan kartu cetak untuk tugas 7b (lihat bagian 4, tugas 7) dan satu pensil.

### 2.2 Keadaan awal uji

Tugas 1 sampai 4 membutuhkan peserta yang sudah "punya riwayat". Ada dua cara. Pakai **satu cara yang sama untuk semua peserta**:

- **Cara A (disarankan): impor cadangan.** Moderator menyiapkan satu cadangan di perangkatnya sendiri, mengekspornya lewat `/progres/` → "Cadangan progres" → "Ekspor progres", lalu mengimpornya di perangkat peserta lewat "Impor cadangan". Cadangan hanya berisi ID pelajaran, tanda posisi, dan jawaban, tetapi tetap **disimpan di luar repo**.
- **Cara B: kerjakan langsung.** Bila impor gagal, moderator mengerjakan langkah di bawah di perangkat peserta sebelum sesi (sekitar 10 menit) tanpa peserta melihat layar.

**Langkah membuat keadaan awal uji** (di profil browser bersih, jalur utama):

1. Buka `/belajar/kata-inti-shalat/`, kerjakan "Latihan makna", lalu tekan "Tandai selesai".
2. Buka `/belajar/`. Pada langkah "Menunjuk dan bertanya" tekan "Sedang saya pelajari".
3. Pada langkah "Benda tertentu dan kalimat" tekan "Saya sudah bisa, lewati".
4. Buka `/belajar/checkpoint-2/`. Pada kelompok pertama, jawab empat soal dengan benar. Pada kelompok kedua, jawab dua soal dengan "Belum tahu" atau jawaban yang belum tepat.
5. Jangan menyentuh Tahap 3 dan seterusnya.

**Verifikasi keadaan awal** sebelum peserta datang. Buka `/belajar/` dan `/progres/`, lalu catat apa yang **benar-benar tampil** di lembar kunci jawaban (bagian 8). Kunci jawaban tugas 1 sampai 4 adalah teks di layar itu, bukan perkiraan di naskah ini. Pastikan keadaan ini tampil:

- Posisi "Anda di Tahap … · langkah … dari …" menunjuk ke langkah "Menunjuk dan bertanya".
- Satu langkah berstatus "↗ Dilewati, belum ada bukti" dan satu berstatus "✓ Selesai".
- Di `/progres/` bagian "Bukti pemahaman", minimal satu kemampuan berlabel "Bisa pada contoh baru" atau "Paham pada contoh" dan minimal satu berlabel "Mengenal".
- Minimal satu kemampuan di tahap itu berlabel "Belum dicoba" atau "Belum ada latihan dengan jawaban".

Bila keadaan tidak tampil seperti itu (misalnya aturan tingkat tidak menghasilkan label yang diharapkan dari jawaban yang diberikan), ubah jawaban di langkah 4 sampai tampil. Catat jawaban akhir yang dipakai, agar sama untuk semua peserta.

Setelah sesi: pada perangkat peserta, hapus data situs browser (atau hapus profil browser).

### 2.3 Rute dan fitur yang dirujuk

Semua rute berikut ada di `main` (diperiksa di `src/routes/` dan komponen terkait). Nama tombol dan label ditulis seperti di layar.

| Tugas | Rute                                                                                                                                                                                                    | Fitur dan teks di layar yang dirujuk                                                                                                                                                                                                                                                                                                              |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | `/` (beranda), bilah tab bawah di ponsel: Beranda, Belajar, Latihan, Kosakata, Progres                                                                                                                  | Tombol "Mulai belajar" atau "Lanjut belajar", tautan "Belum bisa baca tulisan Arab?", bagian "Pilih titik mulai"                                                                                                                                                                                                                                  |
| 1, 2  | `/belajar/` dan `/progres/`                                                                                                                                                                             | "Posisi belajar" (kotak "Anda di Tahap N · langkah M dari K", tautan "Ke posisi saya"), penanda "Anda di sini", status "○ Belum dimulai", "◐ Sedang dipelajari", "✓ Selesai", "↗ Dilewati, belum ada bukti", tombol "Tujuan dan rujukan", "Pilih tahap" dan "Cara membaca peta" ("Jalur utama", "Opsional", "Direncanakan", "Urutan tidak ketat") |
| 3, 4  | `/belajar/` (baris "Bukti pemahaman" per langkah), dialog/rincian "Tujuan dan rujukan", `/progres/` ("Bukti pemahaman", "Cakupan langkah per tahap", "Bukti latihan per tahap")                         | Label tingkat **Mengenal**, **Paham pada contoh**, **Bisa pada contoh baru**; teks "Belum ada latihan dengan jawaban di langkah ini", "Bukti pemahaman: belum dicoba", "N dari M kemampuan bisa pada contoh baru", "menurut penilaian Anda"                                                                                                       |
| 4b    | `/belajar/checkpoint-3/` (60 soal baru, tiga kelompok)                                                                                                                                                  | Pilihan jawaban, tombol "Belum tahu", pembahasan, pesan "Naik ke …", "Tetap …", "Turun ke …"; teks "Tidak mengubah status selesai maupun tanda posisi"                                                                                                                                                                                            |
| 5     | `/iqra/` dan `/belajar/checkpoint-iqra/`                                                                                                                                                                | 20 bacaan ("Latihan membaca teks baru"), "Buka petunjuk pemeriksaan tanda", pernyataan "bukan tes otomatis kemampuan membaca lisan"; tautan "Perlu berlatih membaca huruf dan harakat?" di `/belajar/`                                                                                                                                            |
| 6     | `/kosakata/` → filter "Umum MSA" (tombol dengan jumlah) → filter **Tema** (misalnya "Teknologi modern", "Dokumen dan administrasi") dan **Jenis kata**; tombol "Lihat arti" bila "Mode hafalan" menyala | Penanda **"Serapan · draf"** pada kartu, kalimat penjelas di atas daftar, rincian kartu ("Kata serapan; jangan memaksakan akar tsulatsi.", "Gabungan beberapa kata; periksa strukturnya sebagai frasa.", "Bukti pustaka")                                                                                                                         |
| 7a    | `/belajar/`, `/progres/`                                                                                                                                                                                | Tiga nama tingkat yang tampil                                                                                                                                                                                                                                                                                                                     |
| 7b    | **Kartu cetak** (bukan layar situs)                                                                                                                                                                     | Nama kandidat tingkat 4 dan label status                                                                                                                                                                                                                                                                                                          |
| 7c    | Pelajaran bertombol penilaian diri (bagian "Lihat pembahasan" pada latihan U2/U3) atau `/kaidah/praktik/`                                                                                               | Tombol "Jawaban saya cocok" dan "Belum cocok", pesan "Perlu diulang · …"                                                                                                                                                                                                                                                                          |

Sebelum sesi, moderator memeriksa pelajaran mana yang benar-benar menampilkan tombol penilaian diri (muncul hanya pada beberapa soal, di bawah "Lihat pembahasan") dan mencatat alamatnya di lembar kunci jawaban untuk tugas 7c.

## 3. Pembukaan sesi

**Ucapkan:**

> Terima kasih sudah datang. Kami menguji sebuah situs belajar bahasa Arab, bukan menguji Anda. Tidak ada jawaban salah, dan kami tidak menilai bahasa Arab Anda. Kalau ada yang membingungkan, itu masukan berharga untuk kami.
>
> Mohon katakan apa yang Anda lihat dan pikirkan sambil memakai situs. Saya akan lebih banyak diam dan mencatat. Itu bukan tanda Anda salah. Anda boleh berhenti atau melewati tugas kapan saja tanpa alasan.
>
> Kami tidak merekam kecuali Anda sudah setuju tertulis. Catatan memakai kode, bukan nama. Situs ini menyimpan data hanya di perangkat ini, dan data itu akan dihapus setelah sesi.

Pastikan peserta sudah membaca dan menandatangani/menyetujui [lembar persetujuan](./lembar-persetujuan.md). Tanyakan dua hal lalu catat sebagai kode, bukan nama:

- Pengalaman membaca Arab berharakat: baru bisa / cukup lancar / lancar.
- Perangkat dan pembaca layar yang dipakai, bila ada.

## 4. Tugas

Tiap tugas punya: **tujuan**, **instruksi untuk peserta** (ucapkan), **yang diamati**, **kriteria berhasil**. "Berhasil" dicatat sebagai: **Ya tanpa bantuan**, **Ya dengan bantuan** (catat petunjuk tertinggi yang diberikan, 2 atau 3), atau **Tidak**.

### Tugas 0: orientasi (pemanasan, tidak dihitung)

- **Tujuan:** peserta nyaman berbicara sambil memakai situs, dan moderator melihat jalur masuk alami.
- **Instruksi:** "Situs sudah terbuka di halaman depannya. Silakan lihat-lihat sebentar dan katakan apa yang Anda kira bisa dilakukan di sini."
- **Diamati:** apa yang disentuh pertama kali, apakah membaca teks pengantar di beranda, apakah memilih "Mulai belajar"/"Lanjut belajar" atau titik mulai lain.
- **Kriteria:** tidak ada.

### Tugas 1: menemukan posisi saat ini

- **Tujuan:** peserta dapat menyebut sendiri sudah sampai mana di jalur belajar.
- **Rute:** beranda lalu `/belajar/` atau `/progres/`.
- **Instruksi:** "Bayangkan Anda sudah memakai situs ini beberapa hari. Sekarang Anda lupa sampai mana. Silakan cari tahu, lalu katakan Anda sudah sampai mana."
- **Diamati:**
  - Jalur yang dipilih (Belajar / Progres / lainnya) dan waktu sampai jawaban pertama.
  - Apakah peserta menemukan kotak "Posisi belajar" ("Anda di Tahap N · langkah M dari K") atau penanda "Anda di sini" di kartu langkah.
  - Apakah peserta membedakan "Anda di sini" dari "Lanjut belajar" (pelajaran terakhir dibuka).
  - Apakah tahap dan langkah disebut dengan istilah sendiri atau dengan istilah situs.
  - Salah baca: menganggap bilangan "langkah M dari K" sebagai persen, nilai, atau jumlah pelajaran selesai.
  - Apakah membuka tautan "Ke posisi saya" dan menggulir sesuai.
- **Kriteria berhasil:** peserta menyebut posisi yang cocok dengan lembar kunci jawaban (tahap dan langkah, atau judul langkah) **tanpa diarahkan**.

### Tugas 2: langkah berikutnya

- **Tujuan:** peserta dapat memutuskan apa yang sebaiknya dipelajari berikutnya dan menjelaskan alasannya.
- **Rute:** `/belajar/`, kartu langkah, "Tujuan dan rujukan".
- **Instruksi:** "Menurut situs ini, apa yang sebaiknya Anda pelajari berikutnya? Tunjukkan dan jelaskan alasannya. Silakan buka halamannya bila perlu."
- **Diamati:**
  - Langkah yang dipilih: (a) langkah bertanda "Anda di sini", (b) langkah berstatus "Dilewati", atau (c) langkah lain di tahap yang berbeda.
  - Apakah membuka "Tujuan dan rujukan" dan membaca "Bekal yang membantu" ("Disarankan dulu", "Bekal membaca", "Rujukan tambahan").
  - Apakah memahami bahwa urutan **tidak ketat** (legenda "Urutan tidak ketat").
  - Apakah bingung dengan status "Dilewati, belum ada bukti" atau tombol "Hapus tanda".
  - Apakah menemukan tautan "Cek cepat tanpa mengubah tanda posisi" di langkah yang dilewati (hanya tampil pada langkah berstatus dilewati yang punya titik cek tahap).
- **Kriteria berhasil:** peserta menyebut satu langkah berikutnya yang wajar menurut lembar kunci jawaban (langkah "Anda di sini" atau langkah lain), dan memberi alasan dari informasi di layar (status, tujuan, bekal). Pilihan langkah lain dengan alasan yang masuk akal dari layar tetap dihitung berhasil. Jenisnya (tanpa atau dengan bantuan) mengikuti petunjuk yang diberikan. Tuliskan alasannya.

### Tugas 3: kemampuan yang sudah kuat

- **Tujuan:** peserta dapat menyebut kemampuan mana yang menurut situs sudah kuat, dan dasar klaim itu.
- **Rute:** `/progres/` ("Bukti pemahaman"), `/belajar/` ("Bukti pemahaman: …"), dialog "Tujuan dan rujukan".
- **Instruksi:** "Menurut situs ini, kemampuan mana yang paling kuat? Tunjukkan di mana Anda melihatnya, dan jelaskan apa artinya."
- **Diamati:**
  - Apakah menemukan label tingkat di `/progres/` atau di kartu langkah.
  - Apakah menyebut kemampuan yang berlabel **Bisa pada contoh baru** sebagai yang kuat.
  - Apakah menyamakan "Selesai" (status posisi) dengan "kuat/paham" (situs mencoba mencegah salah baca ini lewat teks "Status langkah adalah penanda posisi, bukan bukti memahami bahasa Arab").
  - Apakah memahami arti "menurut penilaian Anda" (penilaian diri, bukan jawaban yang diperiksa).
  - Apakah salah menafsirkan "N dari M kemampuan bisa pada contoh baru" sebagai nilai atau persen.
- **Kriteria berhasil:** peserta menyebut minimal satu kemampuan yang cocok dengan kunci (berlabel tingkat tertinggi di layar), **dan** menjelaskan bahwa dasarnya adalah jawaban latihan, bukan sekadar sudah dibuka atau ditandai selesai. Bila peserta tidak menyebut dasar, moderator boleh bertanya "Apa yang membuat Anda berkata begitu?" (petunjuk 1, tidak mengubah hasil). Jawabannya tetap harus memuat dasar dari layar.

### Tugas 4: yang perlu diulang

- **Tujuan:** peserta dapat menyebut apa yang sebaiknya diulang, dan tahu tindakan berikutnya.
- **Rute:** bagian yang sama dengan tugas 3, ditambah `/belajar/checkpoint-3/` untuk tugas 4b.
- **Instruksi 4a:** "Menurut situs ini, bagian mana yang perlu Anda ulang? Tunjukkan dan jelaskan alasannya."
- **Instruksi 4b (soal baru):** moderator membuka `/belajar/checkpoint-3/`, lalu mengucapkan: "Silakan jawab tiga soal di halaman ini, lalu ceritakan apa yang Anda lihat sesudahnya." Peserta memilih soalnya sendiri; soal itu belum pernah dilihat.
- **Catatan fitur:** situs **belum punya antrean ulangan** dan tidak ada kalimat "Ulangan menunggu". Peserta harus menyimpulkan dari tingkat di layar (misalnya **Mengenal**, "Belum dicoba", "Belum ada latihan dengan jawaban") dan dari pembahasan jawaban. Moderator **tidak** menjelaskan hal ini sebelum peserta menjawab.
- **Diamati:**
  - Kemampuan atau langkah apa yang dipilih sebagai "perlu diulang" dan dasarnya: tingkat rendah, jawaban belum tepat, belum dicoba.
  - Apakah mencari fitur seperti daftar ulangan, tombol "Ulangi", atau tempat "salah" tersimpan, dan di mana mencarinya (misalnya `/latihan/`).
  - Pada 4b: apakah membaca pesan "Naik ke …", "Tetap …", "Turun ke …" dan memahaminya; apakah menganggap "Turun" sebagai hukuman atau sebagai informasi.
  - Apakah membedakan "perlu diulang" (bukti) dari "belum dipelajari".
- **Kriteria berhasil:** peserta menyebut satu kemampuan/langkah yang cocok dengan kunci (tingkat lebih rendah, belum dicoba, atau jawaban belum tepat) dengan dasar dari layar, **dan** menyebut tindakan wajar (membuka pelajaran atau titik cek terkait). Mencari antrean ulangan yang tidak ada **tidak dihitung gagal**; catat sebagai celah fitur. Bila peserta tidak dapat menyebut apa pun yang perlu diulang dari layar, catat **Tidak** dan alasan yang diucapkan.

**Penilaian tugas inti.** Satu peserta dihitung "berhasil tanpa diarahkan" bila tugas 1, 2, 3, dan 4a semuanya berstatus **Ya tanpa bantuan** (petunjuk 1 tidak mengubah hasil). Tugas 4b tidak masuk hitungan; dicatat terpisah sebagai bahan temuan, dengan kriteria: peserta menyebut perubahan yang tampil ("Naik ke", "Tetap", "Turun ke") dan menafsirkannya sebagai informasi tentang soal yang dijawab, bukan sebagai nilai. Catat juga hitungan per tugas. Kriteria di issue #52 adalah minimal 4 dari 5 peserta. Bila peserta lebih dari 5, usulan: pakai proporsi yang sama dibulatkan ke atas (5 dari 6, 6 dari 7, 7 dari 8). Minta pemilik mengonfirmasinya sebelum sesi pertama. Hasil dihitung di [laporan agregat](./laporan-agregat.md).

### Tugas 5: membaca teks Iqra

- **Tujuan:** peserta memahami apa yang dapat dan tidak dapat dinilai situs terhadap bacaan lisan, dan tidak menganggap hasil pilihan ganda sebagai ukuran lafal.
- **Rute:** `/belajar/` → "Perlu berlatih membaca huruf dan harakat?" → `/iqra/`; `/belajar/checkpoint-iqra/`.
- **Syarat khusus:** bagian 5a (baca nyaring) **hanya dijalankan bila ada pendengar yang kompeten**. Bila tidak ada, lewati 5a dan jalankan hanya 5b, lalu catat "5a tidak dijalankan: tidak ada pendengar kompeten". Moderator **tidak** menilai bacaan.
- **Instruksi 5a (dengan pendengar kompeten):** "Silakan buka halaman latihan membaca teks baru, pilih tiga bacaan yang belum pernah Anda lihat, dan bacakan dengan suara keras kepada Bapak/Ibu pendengar." Pendengar kompeten memberi umpan balik langsung kepada peserta, sesuai maksud halaman ("Mintalah guru atau pendamping menyimak"). **Umpan balik pendengar tidak dicatat sebagai skor atau akurasi dalam laporan.**
- **Instruksi 5b (semua peserta):** "Silakan buka halaman latihan membaca teks baru dan lihat-lihat isinya sebentar. Menurut Anda, apakah situs ini menilai bacaan Anda? Apa yang membuat Anda berkata begitu?" Lalu, bila tugas 4b sudah dikerjakan: "Apa arti hasil soal pilihan ganda tadi untuk bacaan lisan Anda?" Bila 4b dilewati: "Kalau Anda menjawab soal pilihan ganda di situs ini dengan benar, apa artinya untuk bacaan lisan Anda?"
- **Diamati:**
  - Apakah membuka "Buka petunjuk pemeriksaan tanda" dan apakah petunjuk itu dipakai atau diabaikan.
  - Apakah membaca kalimat "Ini latihan mandiri, bukan tes otomatis kemampuan membaca lisan" dan bagaimana menafsirkannya.
  - Apakah mencari skor, tombol "benar/salah", atau perekam suara di halaman.
  - Apakah menyebut makhraj, panjang pendek (mad), dan kelancaran sebagai hal yang tidak diperiksa situs.
  - Apakah menyamakan hasil pilihan ganda (makna/struktur) dengan akurasi lafal.
- **Kriteria berhasil (5b):** peserta menyatakan, dengan kata sendiri, bahwa situs **tidak** menilai bacaan lisan, dengan menyebut minimal satu aspek yang tidak diperiksa (lafal atau makhraj, panjang pendek, atau kelancaran), dan bahwa hasil pilihan ganda mengukur hal lain (mengenali atau memahami), bukan lafal. Pernyataan "situs menilai bacaan saya" dihitung **Tidak**.

### Tugas 6: kategori kosakata

- **Tujuan:** memeriksa apakah label "Serapan · draf" dipahami di ponsel hanya dari teks yang tampil, tanpa keterangan tambahan yang baru muncul saat kursor diarahkan ke label, dan apakah peserta dapat membedakan tiga kelompok kata: serapan, bentukan Arab, dan kata Arab lama.
- **Rute:** `/kosakata/` → "Umum MSA" → filter "Teknologi modern" dan "Dokumen dan administrasi".
- **Catatan:** pakai ponsel dengan layar sentuh. Jangan menjelaskan singkatan CA (Arab klasik) dan MSA (Arab baku modern) kecuali peserta bertanya; bila bertanya, jawab sesuai arti itu dan catat.
- **Kartu yang dipakai** (kata dari katalog saat ini; pilih dengan filter tema dan cari memakai arti Indonesia):

  | Kelompok yang dimaksud       | Contoh kartu (arti, tulisan Arab)                                                                                                 | Yang tampil di situs                                                                                                                     |
  | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
  | Kata serapan                 | televisi (تِلِفِزْيُونٌ), kamera (كَامِيرَا), robot (رُوبُوتٌ), internet (إِنْتَرْنِت), tagihan/faktur (فَاتُورَةٌ)                                    | Penanda "Serapan · draf" di kartu; rincian "Kata serapan; jangan memaksakan akar tsulatsi."                                              |
  | Istilah modern bentukan Arab | telepon pintar (هَاتِفٌ ذَكِيٌّ), situs web (مَوْقِعٌ إِلِكْتُرُونِيٌّ), paspor (جَوَازُ سَفَرٍ); turunan: komputer (حَاسُوبٌ), digital (رَقْمِيٌّ), visa (تَأْشِيرَةٌ) | Tanpa penanda di kartu. Gabungan: rincian "Gabungan beberapa kata; periksa strukturnya sebagai frasa." Turunan: tanpa penjelasan khusus. |
  | Kata bersama CA/MSA          | buku (كِتَابٌ), rumah (بَيْتٌ), kota (مَدِينَةٌ)                                                                                            | Tanpa penanda dan tanpa label "bersama CA/MSA" di kartu.                                                                                 |

  Catatan istilah untuk moderator: "turunan" di sini berarti kata yang dibentuk dari akar Arab dengan pola kata (wazan) atau akhiran nisbah, bukan kata berimbuhan seperti dalam tata bahasa Indonesia. "Gabungan" mencakup dua susunan: kata benda dengan sifatnya (telepon pintar) dan susunan sandar atau idhafah (paspor).

  Catatan untuk peninjau Arab (tidak mengubah kunci, hanya ditandai; rujukan untuk catatan ini belum dicatat proyek dan perlu diperiksa): kelompok 1 dan 2 memilah asal atau cara pembentukan, sedangkan kelompok 3 memilah zaman, jadi ketiganya tidak saling lepas. Kata yang jawabannya bisa dibenarkan lebih dari satu: telepon pintar (هَاتِفٌ tercatat di kamus klasik dengan makna lain, lalu dipakai untuk "telepon"), situs web (unsur إِلِكْتُرُونِيٌّ dibentuk dari kata serapan dengan akhiran nisbah, jadi frasa ini campuran dan tidak murni bentukan dari kata Arab), komputer dan visa (ada padanan serapan yang juga lazim, كمبيوتر dan فيزا; peserta yang mengenalnya bisa menjawab "serapan" walaupun kartu menampilkan حَاسُوبٌ dan تَأْشِيرَةٌ), tagihan atau faktur (katalog menandainya serapan; kata ini berjamak taksir فَوَاتِيرُ sehingga terasa Arab bagi pelajar; bahasa asal dan masa masuknya belum diperiksa proyek ini), dan kota (مَدِينَةٌ masuk kelompok 3 karena sudah dipakai dalam Arab klasik, bukan karena asal-usulnya; etimologinya diperdebatkan dan belum diperiksa proyek ini, jadi "tanpa penanda" tidak sama dengan "asli Arab"). Harakat akhir kata serapan belum seragam di katalog (misalnya إِنْتَرْنِت tanpa tanwin, تِلِفِزْيُونٌ bertanwin). Kunci hanya mengikuti anotasi katalog yang masih draf.

  Sebelum sesi, moderator memeriksa bahwa kartu-kartu itu masih ada dan filter tema menampilkannya, lalu mencatat kunci di lembar kunci jawaban berdasarkan layar.

- **Instruksi 6a:** "Silakan buka daftar kosakata MSA dan lihat kartu-kartu bertema teknologi. Ceritakan apa saja yang Anda lihat pada kartu-kartu itu." Bila peserta tidak menyebut penanda pada kartu, tanyakan: "Adakah tulisan kecil pada sebagian kartu? Menurut Anda apa artinya?" (petunjuk 3: catat). Jangan meminta peserta menahan jari atau kursor pada penanda.
- **Instruksi 6b (pemilahan):** "Saya akan menyebut delapan arti dalam bahasa Indonesia. Untuk tiap arti, cari kartunya dan lihat kata Arabnya. Menurut Anda, kata Arab itu termasuk yang mana: (1) kata serapan, diambil dari bahasa lain, (2) istilah modern yang dibentuk dari kata-kata Arab, atau (3) kata Arab lama yang juga dipakai sekarang? Anda boleh membuka rincian kartu dan boleh menjawab 'tidak tahu'." Moderator menyebut arti: televisi, kamera, telepon pintar, paspor, komputer, buku, rumah, visa. Yang dinilai adalah kata Arab di kartu, bukan kata Indonesianya.
- **Instruksi 6c:** "Di atas daftar ada satu paragraf penjelas tentang penanda tadi. Silakan baca, lalu ceritakan dengan kata Anda apa maksudnya, termasuk untuk kata yang tidak punya penanda."
- **Diamati:**
  - Apakah label dipahami hanya dari teks yang tampil, dan di layar 375 px (terbaca, terlihat, tidak terpotong).
  - Cara membaca "draf": "belum ditinjau/belum final" atau "salah/kasar/tidak resmi".
  - Cara membaca "Serapan": "diambil dari bahasa lain" atau "dari bahasa Arab" atau tidak jelas.
  - Apakah peserta menyimpulkan bahwa kata tanpa penanda berarti "asli Arab" (kalimat penjelas hanya berkata bahwa kata tanpa penanda "belum tentu berasal dari bahasa Arab", yang dapat dibaca membingungkan).
  - Apakah membuka rincian kartu untuk mencari bukti, istilah di rincian yang tidak dipahami (misalnya "akar tsulatsi"), dan apakah memakai "Lihat arti" bila Mode hafalan menyala.
  - Kata yang salah dipilah, dan alasan yang diucapkan.
  - Apakah peserta menginginkan penanda untuk kelompok kedua dan ketiga (catat kata-katanya sendiri).
- **Kriteria berhasil (dicatat terpisah):**
  - **6a:** menyebut "Serapan" sebagai kata dari bahasa lain **dan** "draf" sebagai belum ditinjau/belum final.
  - **6b:** catat tiga hitungan: benar, "tidak tahu", dan yakin tetapi keliru (salah paham). Berhasil bila benar minimal 6 dari 8. Untuk kata yang ditandai di catatan untuk peninjau Arab, jawaban alternatif yang tertulis di lembar kunci jawaban (bagian 8) dihitung benar; tulis jawaban yang diterima untuk tiap kata sebelum sesi pertama. "Tidak tahu" tidak dihitung benar dan tidak dihitung salah paham. Kunci mengikuti tabel di atas; kata yang pemilahannya bisa diperdebatkan secara linguistik dicatat tanpa dinilai salah, dan diteruskan ke peninjau Arab.
  - **6c:** menafsirkan bahwa tidak adanya penanda **bukan** bukti sebuah kata berasal dari bahasa Arab.

  Catatan: kunci tabel mengikuti anotasi katalog yang masih draf dan belum ditinjau ustadz. Uji ini menilai keterbacaan label, bukan kebenaran klasifikasi.

### Tugas 7: memahami nama tingkat

- **Tujuan:** menilai apakah nama tingkat yang tampil dapat dipahami, dan membandingkan nama kandidat dengan peserta.
- **Rute:** `/belajar/` dan `/progres/` (7a); kartu cetak (7b); pelajaran dengan tombol penilaian diri (7c).

#### 7a. Nama tingkat yang tampil

- **Instruksi:** "Di situs ada tiga nama tingkat: **Mengenal**, **Paham pada contoh**, dan **Bisa pada contoh baru**. Tanpa melihat layar dulu: urutkan dari yang paling dasar ke yang paling kuat. Lalu jelaskan beda 'Paham pada contoh' dan 'Bisa pada contoh baru'."
- **Diamati:** urutan yang diberikan, penjelasan "contoh baru" (soal yang belum pernah dijawab) versus "contoh" (soal dari pelajaran), apakah mengira tingkat bisa turun karena waktu (di situs tingkat turun hanya karena jawaban salah), apakah menganggap "Mengenal" sebagai kegagalan.
- **Kriteria:** urutan benar **dan** penjelasan bahwa "contoh baru" berarti soal yang belum pernah dilihat atau dijawab.

#### 7b. Perbandingan nama dengan kartu cetak

Situs belum menampilkan tingkat 4. Bagian ini menguji **nama**, bukan tampilan. Siapkan kartu bertulisan besar:

- Kartu A: **Tetap ingat**
- Kartu B: **Melekat**
- Kartu C: **Lancar**
- Kartu D: **Perlu diulang**
- Kartu E: **Mengenal** · Kartu F: **Paham pada contoh** · Kartu G: **Bisa pada contoh baru** (nama yang sudah ada, sebagai pembanding)

Seimbangkan urutan: separuh peserta melihat kartu A lebih dulu, separuh kartu B lebih dulu (catat urutannya).

- **Instruksi 7b-1:** "Ini kandidat nama untuk tingkat tertinggi, yang lebih tinggi dari 'Bisa pada contoh baru'. (Letakkan kartu A atau B sesuai urutan seimbang.) Menurut Anda ini artinya apa? Apa yang harus Anda lakukan untuk mendapatkannya? Bisa turun lagi atau tidak?" Ulangi dengan kartu satunya.
- **Instruksi 7b-2:** "Kalau harus memilih satu untuk tingkat tertinggi, mana yang Anda pilih, dan mengapa?" (Catat sebagai pilihan sebelum definisi dibacakan.)
- **Instruksi 7b-3:** "Kartu C dan D adalah kandidat tanda singkat yang mungkin ditampilkan pada sebuah kemampuan. Situs belum menampilkannya. Menurut Anda, kartu C 'Lancar' dan kartu D 'Perlu diulang' artinya apa? Apa bedanya dengan kartu E sampai G? Kalau situs menampilkan C atau D pada sebuah kemampuan, apa yang Anda pikirkan?"
- **Tentang definisi:** jangan menjelaskan arti sebenarnya sebelum jawaban. Setelah semua jawaban, ucapkan definisi rencana: "Tingkat tertinggi artinya jawaban Anda tetap benar pada ulangan yang dijadwalkan setelah beberapa waktu." Lalu tanyakan: "Nama mana yang paling cocok dengan arti itu?" (Catat sebagai pilihan sesudah definisi dibacakan.)
- **Diamati (catat dengan kata peserta):**
  - Arti tebakan "Tetap ingat" dan "Melekat" (misalnya: "diingat lama", "menempel", "kata yang melekat pada kata lain" pada "Melekat", yang bisa bertabrakan dengan istilah "kata ganti melekat" dari pelajaran U8).
  - Apakah menyiratkan waktu/jeda, usaha ulang, atau cuma "sudah paham".
  - Apakah satu nama terdengar seperti penghargaan, hukuman, atau status netral.
  - Apakah "Lancar" disamakan dengan lancar membaca lisan (yang tidak dinilai situs), dan "Perlu diulang" dianggap kegagalan atau saran.
  - Pilihan sebelum dan sesudah definisi dibacakan, beserta alasan; urutan penyajian yang dipakai.
- **Kriteria (bukan lulus atau gagal):** catat hitungan peserta yang menebak arti nama dengan benar sesuai definisi rencana (ingatan berjarak waktu), tanpa bantuan. Nama dengan lebih banyak tebakan yang tidak sesuai arti, atau yang bertabrakan dengan istilah lain, dilaporkan sebagai masalah penamaan. Hasil ini masukan untuk keputusan nama, bukan keputusan itu sendiri.

#### 7c. Pesan "Perlu diulang" yang sudah ada

- **Rute:** pelajaran yang menampilkan tombol penilaian diri (alamat dicatat sebelum sesi) atau `/kaidah/praktik/`.
- **Instruksi:** tugas ini terpandu. Tujuannya menilai pemahaman pesan, bukan menemukan tombol. Setelah peserta membuka pembahasan sebuah latihan, ucapkan: "Silakan tekan tombol 'Belum cocok', lalu ceritakan arti pesan yang muncul." Pemilihan tombol sengaja diarahkan; yang dinilai hanya penafsiran pesan.
- **Diamati:** apakah pesan "Perlu diulang · …" dipahami sebagai saran atau sebagai nilai; apakah teks penjelas penilaian diri dibaca ("Anggap belum cocok bila ragu atau perlu melihat pembahasan"); apakah memahami bahwa hasil ini tidak bisa mencapai "Bisa pada contoh baru".
- **Kriteria:** peserta menyebut bahwa "Perlu diulang" berasal dari penilaian dirinya sendiri (tombol yang ia tekan), bukan dari jawaban yang diperiksa situs.

## 5. Penutup sesi

**Ucapkan:**

> Terima kasih. Satu pertanyaan terakhir: bagian mana yang paling membingungkan, dan bagian mana yang paling membantu? Ada yang ingin Anda tanyakan?

Tanyakan juga: "Setelah ini, bila hendak melanjutkan belajar, apa yang akan Anda buka lebih dulu?" Lalu hapus data situs di perangkat dan pastikan peserta tahu cara menghubungi untuk menarik data sesinya, dalam batas waktu yang tertulis di lembar persetujuan.

## 6. Petunjuk bertahap

Catat petunjuk tertinggi yang diberikan pada tiap tugas:

1. **Dorongan umum**: "Apa yang Anda cari di layar?", "Coba katakan apa yang Anda pikirkan," atau "Apa yang membuat Anda berkata begitu?" Tidak mengubah hasil.
2. **Petunjuk wilayah**: "Informasinya ada di halaman ini," tanpa menyebut bagian. Tugas dicatat "Ya dengan bantuan".
3. **Petunjuk bagian**: menyebut nama bagian atau tombol. Tugas dicatat **Ya dengan bantuan**.

Bila peserta menyerah, catat waktu, petunjuk terakhir yang diberikan, dan hentikan tugas itu. Lanjutkan ke tugas berikutnya bila peserta bersedia.

## 7. Lembar catatan sesi

Salin tabel ini untuk setiap peserta. Isi dengan kode, bukan nama.

| Kolom                    | Isi (kosong sampai sesi dijalankan)         |
| ------------------------ | ------------------------------------------- |
| Kode peserta             |                                             |
| Tanggal                  |                                             |
| Moderator (kode)         |                                             |
| Perangkat, OS, browser   |                                             |
| Pembaca layar (bila ada) |                                             |
| Versi situs yang diuji   |                                             |
| Pengalaman baca Arab     | baru bisa / cukup lancar / lancar           |
| Persetujuan rekaman      | tidak / ya (disimpan di luar repo)          |
| Keadaan awal             | Cara A / Cara B; catat jawaban yang dipakai |

| Tugas | Hasil (Ya tanpa bantuan / Ya dengan bantuan / Tidak)                                | Petunjuk tertinggi (1 sampai 3) | Waktu | Kutipan singkat tanpa identitas | Hambatan yang terlihat |
| ----- | ----------------------------------------------------------------------------------- | ------------------------------- | ----- | ------------------------------- | ---------------------- |
| 1     |                                                                                     |                                 |       |                                 |                        |
| 2     |                                                                                     |                                 |       |                                 |                        |
| 3     |                                                                                     |                                 |       |                                 |                        |
| 4a    |                                                                                     |                                 |       |                                 |                        |
| 4b    |                                                                                     |                                 |       |                                 |                        |
| 5a    | (tidak dinilai; hanya: dijalankan dengan pendengar kompeten ya/tidak)               |                                 |       |                                 |                        |
| 5b    |                                                                                     |                                 |       |                                 |                        |
| 6a    |                                                                                     |                                 |       |                                 |                        |
| 6b    | benar dari 8: ___                                                                   |                                 |       |                                 |                        |
| 6c    |                                                                                     |                                 |       |                                 |                        |
| 7a    |                                                                                     |                                 |       |                                 |                        |
| 7b    | urutan kartu: A dulu / B dulu; pilihan sebelum definisi: ___; sesudah definisi: ___ |                                 |       |                                 |                        |
| 7c    |                                                                                     |                                 |       |                                 |                        |

Penutup sesi: bagian paling membingungkan: ___ · paling membantu: ___ · pembatalan atau berhenti lebih awal (tugas dan alasan jika disebut): ___

## 8. Lembar kunci jawaban

Isi **sebelum sesi pertama**, dari layar keadaan awal uji (bagian 2.2) dan dari katalog saat itu. Satu lembar untuk semua peserta bila keadaan awalnya sama. Isian kosong sampai diisi.

| Item                                                                                                                  | Isi (dari layar) |
| --------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Tanggal dan versi situs saat kunci dibuat                                                                             |                  |
| Bunyi kotak "Posisi belajar" di `/belajar/` dan `/progres/`                                                           |                  |
| Langkah yang bertanda "Anda di sini"                                                                                  |                  |
| Langkah berstatus "✓ Selesai" dan "↗ Dilewati, belum ada bukti"                                                       |                  |
| Kemampuan berlabel tingkat tertinggi di `/progres/` (tugas 3)                                                         |                  |
| Kemampuan berlabel "Mengenal", "Belum dicoba", atau "Belum ada latihan dengan jawaban" (tugas 4a)                     |                  |
| Jawaban yang dipakai saat membuat keadaan awal (bagian 2.2, langkah 4)                                                |                  |
| Alamat pelajaran yang menampilkan tombol "Jawaban saya cocok" dan "Belum cocok" (tugas 7c)                            |                  |
| Delapan kartu tugas 6: kata Arab, kelompok menurut kunci, jawaban lain yang diterima, dan cara menemukannya di filter |                  |
| Alamat titik cek yang dipakai tugas 4b dan jumlah soalnya                                                             |                  |
