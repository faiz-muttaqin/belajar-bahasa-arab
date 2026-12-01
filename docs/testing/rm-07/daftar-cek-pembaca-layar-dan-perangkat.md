# Daftar cek pembaca layar dan perangkat

Daftar cek untuk rute utama peta belajar, dijalankan dengan **VoiceOver (iOS)**, **TalkBack (Android)**, dan perangkat iOS serta Android nyata. Pelengkap [naskah uji termoderasi](./naskah-uji-termoderasi.md). Hasil dirangkum di bagian 6 [laporan agregat](./laporan-agregat.md).

> Daftar ini belum dijalankan. Semua kotak kosong. Emulator dan alat otomatis (CI sudah memeriksa 375 px, tanpa JavaScript, kegagalan IndexedDB, impor cadangan, dan perilaku antartab) **tidak menggantikan** pembaca layar dan perangkat nyata. Tulis "tidak diuji" bila perangkat tidak tersedia; jangan mengisi dari perkiraan.

## 1. Catatan perangkat

Isi satu baris per perangkat yang dipakai.

| Kode | Perangkat dan versi OS | Browser dan versi | Pembaca layar | Ukuran layar (lebar CSS) | Tanggal | Penguji (kode) |
| ---- | ---------------------- | ----------------- | ------------- | ------------------------ | ------- | -------------- |
| PR1  |                        |                   |               |                          |         |                |
| PR2  |                        |                   |               |                          |         |                |
| PR3  |                        |                   |               |                          |         |                |

Minimal: satu iPhone (Safari, VoiceOver), satu ponsel Android (Chrome, TalkBack). Disarankan satu perangkat dengan lebar layar 375 px atau kurang.

## 2. Cara mencatat

Untuk tiap baris cek: **Lulus** (L), **Lulus dengan catatan** (C), **Gagal** (G), **Tidak diuji** (T). Setiap C atau G wajib punya catatan: apa yang terjadi, di rute mana, dan apa yang dibaca pembaca layar. Jangan menyalin data pribadi peserta.

Pembaca layar: aktifkan lewat pengaturan perangkat, pakai gestur standar (geser ke kanan/kiri untuk elemen berikutnya, ketuk dua kali untuk memilih). Pakai juga navigasi per judul dan per tautan (rotor VoiceOver, kontrol granularitas TalkBack).

## 3. Rute utama dan pemeriksaan per rute

Tiap rute diuji di semua perangkat pada bagian 1. Tulis hasil di kolom PR1, PR2, PR3.

### 3.1 Beranda `/`

| No  | Pemeriksaan                                                                                                | PR1 | PR2 | PR3 | Catatan |
| --- | ---------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| A1  | Tautan "Langsung ke konten" muncul saat fokus keyboard/pembaca layar dan membawa ke konten                 |     |     |     |         |
| A2  | Satu judul tingkat 1; judul bagian berurutan; bilah tab bawah berlabel "Navigasi cepat" dengan lima tujuan |     |     |     |         |
| A3  | Tombol "Mulai belajar" atau "Lanjut belajar" dibaca dengan nama dan tujuan jelas                           |     |     |     |         |
| A4  | Ikon tidak dibaca sebagai teks tambahan yang membingungkan                                                 |     |     |     |         |

### 3.2 Peta belajar `/belajar/`

| No  | Pemeriksaan                                                                                                                                                                  | PR1 | PR2 | PR3 | Catatan |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| B1  | Kotak "Posisi belajar" dibaca penuh ("Anda di Tahap N · langkah M dari K") dan tautan "Ke posisi saya" berpindah fokus atau gulir ke kartu langkah                           |     |     |     |         |
| B2  | Daftar langkah dibaca sebagai daftar bernomor dengan nama (`aria-label` "Langkah …"), jumlah item benar                                                                      |     |     |     |         |
| B3  | Status langkah dibaca sebagai teks ("Selesai", "Dilewati, belum ada bukti", "Sedang dipelajari", "Belum dimulai"); ikon ✓ ◐ ↗ ○ tidak dibaca membingungkan                   |     |     |     |         |
| B4  | Penanda "Anda di sini" terbaca di kartu yang benar                                                                                                                           |     |     |     |         |
| B5  | Teks "Bukti pemahaman: …" / "Belum ada latihan dengan jawaban di langkah ini" dibaca                                                                                         |     |     |     |         |
| B6  | Tombol "Sedang saya pelajari", "Saya sudah bisa, lewati", "Hapus tanda" punya nama jelas; hasil tindakan diumumkan atau terlihat, status berubah dan terbaca                 |     |     |     |         |
| B7  | Tombol "Tujuan dan rujukan" membuka dialog; fokus pindah ke dalam dialog; judul dialog dibaca; "Tutup" mengembalikan fokus ke tombol pemicu                                  |     |     |     |         |
| B8  | Tanpa dukungan dialog: bagian "Tujuan dan rujukan" bekerja sebagai bagian buka-tutup                                                                                         |     |     |     |         |
| B9  | Di dialog: label tingkat (**Mengenal**, **Paham pada contoh**, **Bisa pada contoh baru**) dan "menurut penilaian Anda" dibaca; tautan prasyarat berfungsi dan menutup dialog |     |     |     |         |
| B10 | Kalimat Arab di dalam teks Indonesia (di kemampuan dan prasyarat) dibaca dengan suara Arab atau, bila tidak ada, dibaca tanpa merusak urutan kalimat                         |     |     |     |         |
| B11 | "Pilih tahap" dan "Cara membaca peta" (legenda: "Jalur utama", "Opsional", "Direncanakan", "Urutan tidak ketat") dapat dibuka dan dibaca                                     |     |     |     |         |
| B12 | Titik cek ("Titik cek · Tersedia / Direncanakan") dibaca; tautan "Mulai titik cek · N varian soal" jelas                                                                     |     |     |     |         |
| B13 | Cabang opsional dibaca sebagai bagian terpisah ("Cabang opsional", "Direncanakan")                                                                                           |     |     |     |         |

### 3.3 Progres `/progres/`

| No  | Pemeriksaan                                                                                                                                             | PR1 | PR2 | PR3 | Catatan |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| C1  | "Posisi di peta belajar" dibaca dan tautan "Ke posisi saya" membawa ke kartu langkah yang benar                                                         |     |     |     |         |
| C2  | "Cakupan langkah per tahap" dan "Bukti latihan per tahap" dibaca; grafik ada padanan teks/tabel sehingga informasi tidak hanya dari warna               |     |     |     |         |
| C3  | "Bukti pemahaman": setiap kemampuan dibaca beserta label tingkat                                                                                        |     |     |     |         |
| C4  | "Cadangan progres": "Ekspor progres" dan "Impor cadangan" dapat dipakai; pesan status ("Cadangan digabungkan dengan progres di browser ini.") diumumkan |     |     |     |         |
| C5  | Pesan persistensi penyimpanan dibaca                                                                                                                    |     |     |     |         |

### 3.4 Titik cek dan latihan makna `/belajar/checkpoint-N/` (N = 1 sampai 6) dan pelajaran

| No  | Pemeriksaan                                                                                                                    | PR1 | PR2 | PR3 | Catatan |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | --- | --- | --- | ------- |
| TC1 | Soal dibaca dengan nomor ("Soal N dari M"); pilihan jawaban dibaca sebagai grup radio dengan pertanyaan sebagai label          |     |     |     |         |
| TC2 | Soal Arab: arah kanan ke kiri tampil benar (`lang="ar"`, `dir="rtl"`); harakat tidak menumpuk di ukuran huruf besar dan kecil  |     |     |     |         |
| TC3 | Setelah menjawab, fokus pindah ke umpan balik ("Tepat." / "Belum tepat." / "Mari lihat polanya.") dan alasan dibaca            |     |     |     |         |
| TC4 | Pesan "Naik ke …", "Tetap …", "Turun ke …" diumumkan (`role="status"`)                                                         |     |     |     |         |
| TC5 | Tombol "Belum tahu" dapat dicapai dan dipakai                                                                                  |     |     |     |         |
| TC6 | Tombol penilaian diri "Jawaban saya cocok" / "Belum cocok" (di bagian "Lihat pembahasan") dapat dicapai; pesan hasil diumumkan |     |     |     |         |
| TC7 | Tombol "Tandai selesai" / "Pelajaran selesai" dibaca dengan statusnya                                                          |     |     |     |         |
| TC8 | Tombol putar audio ("Dengarkan soal Arab") dibaca; **audio tidak mulai sendiri** dan suara dapat dihentikan                    |     |     |     |         |

### 3.5 Iqra `/iqra/` dan `/belajar/checkpoint-iqra/`

| No  | Pemeriksaan                                                                                                                                             | PR1 | PR2 | PR3 | Catatan |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| E1  | Bacaan Arab berharakat tampil dan dibaca dengan arah yang benar; sukun, tasydid, tanwin terlihat di 375 px dan tidak terpotong                          |     |     |     |         |
| E2  | Setiap bacaan bernomor ("Bacaan N dari M") dan punya bagian buka-tutup "Buka petunjuk pemeriksaan tanda" yang dapat dibuka dengan sentuhan dan keyboard |     |     |     |         |
| E3  | Pernyataan "bukan tes otomatis kemampuan membaca lisan" terbaca oleh pembaca layar dan terlihat jelas di ponsel                                         |     |     |     |         |
| E4  | Bagan harakat (`/iqra/#bagan-harakat`) dapat dibaca per sel/tabel; mode sembunyikan bunyi dapat dioperasikan                                            |     |     |     |         |

> Catatan khusus E: dengan VoiceOver/TalkBack, suara Arab untuk teks berharakat dapat berbeda antarperangkat dan bahasa pembaca layar. Catat apakah teks dibaca sebagai huruf, sebagai Arab, atau dilewati. Jangan menilai ketepatan bacaan mesin sebagai ukuran kemampuan.

### 3.6 Kosakata `/kosakata/` (Umum MSA)

| No  | Pemeriksaan                                                                                                                                                   | PR1 | PR2 | PR3 | Catatan |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| F1  | Filter koleksi dan filter "Jenis kata" serta "Tema" dibaca sebagai tombol dengan status tekan (`aria-pressed`); ketuk mengubah daftar; jumlah hasil diumumkan |     |     |     |         |
| F2  | Kartu: kata Arab, arti, dan penanda **"Serapan · draf"** dibaca; penanda tidak hanya mengandalkan warna                                                       |     |     |     |         |
| F3  | Penanda terlihat dan terbaca **tanpa menahan kursor** (hanya sentuh); tidak terpotong di 375 px                                                               |     |     |     |         |
| F4  | Tombol "Lihat arti" pada Mode hafalan dapat dioperasikan; arti diumumkan setelah dibuka (`aria-live`)                                                         |     |     |     |         |
| F5  | Rincian kartu (jenis kata, akar, jamak, "Kata serapan; jangan memaksakan akar tsulatsi.", "Bukti pustaka") dapat dibaca; tautan sumber jelas                  |     |     |     |         |
| F6  | Kolom pencarian "Cari kata atau arti" berlabel; mengetik tanpa harakat dan dengan arti Indonesia memberi hasil                                                |     |     |     |         |

## 4. Pemeriksaan lintas rute

### 4.1 Pembaca layar umum

| No  | Pemeriksaan                                                                                                | PR1 | PR2 | PR3 | Catatan |
| --- | ---------------------------------------------------------------------------------------------------------- | --- | --- | --- | ------- |
| G1  | Urutan fokus mengikuti urutan baca; tidak ada jebakan fokus; tombol "Menu" membuka dan menutup lembar menu |     |     |     |         |
| G2  | Semua tombol dan tautan punya nama yang bermakna (tidak "tombol" atau "tautan" saja)                       |     |     |     |         |
| G3  | Status yang berubah tanpa pindah halaman (simpan, pesan, hasil) diumumkan                                  |     |     |     |         |
| G4  | Warna tidak menjadi satu-satunya penanda status (status langkah, tingkat, penanda draf)                    |     |     |     |         |
| G5  | Kontras terbaca di tema terang, gelap, dan sistem; fokus terlihat                                          |     |     |     |         |
| G6  | Target ketuk minimal 44 px untuk tombol utama (ukur dengan alat atau perkiraan jari)                       |     |     |     |         |
| G7  | Pengurangan gerak (`prefers-reduced-motion`) dihormati; tidak ada gerakan yang mengganggu                  |     |     |     |         |
| G8  | Perbesaran teks 200% tidak memotong isi atau menimbulkan gulir horizontal                                  |     |     |     |         |

### 4.2 Lebar 375 px dan ponsel

Untuk tabel 4.2 sampai 4.4, tulis kode perangkat (PR1 sampai PR3) di kolom Catatan pada tiap hasil.

| No  | Pemeriksaan                                                                                          | Hasil | Catatan |
| --- | ---------------------------------------------------------------------------------------------------- | ----- | ------- |
| H1  | `/belajar/` tanpa gulir horizontal; kartu langkah terbaca                                            |       |         |
| H2  | `/progres/` tanpa gulir horizontal; tabel cakupan atau bukti tetap dapat dibaca                      |       |         |
| H3  | Dialog "Tujuan dan rujukan" muat di layar dan dapat digulir                                          |       |         |
| H4  | `/kosakata/` kartu dan filter tidak terpotong                                                        |       |         |
| H5  | `/belajar/checkpoint-iqra/` bacaan Arab tidak terpotong, tidak bertumpuk                             |       |         |
| H6  | Bilah tab bawah tidak menutupi isi atau tombol; area aman (notch, bilah gestur) dihormati            |       |         |
| H7  | Memutar layar (potret ke lanskap) tidak menghilangkan isi atau kehilangan jawaban yang sudah dipilih |       |         |

### 4.3 Tanpa JavaScript

Matikan JavaScript di browser (pengaturan situs, atau profil khusus) atau gunakan browser/mode yang menonaktifkannya.

| No  | Pemeriksaan                                                                                                                   | Hasil | Catatan |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | ----- | ------- |
| J1  | `/belajar/` tampil lengkap: tahap, langkah, tautan pelajaran, legenda; "Tujuan dan rujukan" terbuka sebagai bagian buka-tutup |       |         |
| J2  | `/belajar/checkpoint-iqra/`: bacaan terbaca, petunjuk dapat dibuka                                                            |       |         |
| J3  | Tautan pelajaran dan titik cek tetap bisa dibuka lewat tautan biasa                                                           |       |         |
| J4  | `/progres/` menjelaskan bahwa JavaScript diperlukan untuk menyimpan/membuka progres, tanpa halaman kosong                     |       |         |
| J5  | `/kosakata/` (MSA): bila daftar tidak tampil tanpa JavaScript, catat apa yang terlihat (catatan temuan, bukan pasti gagal)    |       |         |

### 4.4 Penyimpanan, impor cadangan, dan antartab

| No  | Pemeriksaan                                                                                                                                                                                                                | Hasil | Catatan |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------- |
| K1  | **Penyimpanan tidak tersedia** (misalnya jendela privat tertentu, blokir data situs): peta dan pelajaran tetap terbuka; pesan "Penyimpanan di perangkat ini tidak tersedia …" tampil; tidak ada kesalahan yang menghalangi |       |         |
| K2  | Setelah menekan tanda posisi, tutup tab dan buka lagi: tanda tetap ada                                                                                                                                                     |       |         |
| K3  | Dua tab terbuka: ubah tanda di tab 1, tab 2 menampilkan perubahan setelah beberapa saat atau saat difokuskan                                                                                                               |       |         |
| K4  | Ekspor progres lalu hapus data situs, impor cadangan: tanda, penyelesaian pelajaran, dan jawaban kembali; impor kedua kali tidak menggandakan                                                                              |       |         |
| K5  | Impor berkas yang bukan cadangan: pesan "Cadangan tidak dapat diimpor. Gunakan file JSON dari Ekspor progres." tampil                                                                                                      |       |         |
| K6  | Ekspor dan impor dapat dilakukan di iOS Safari dan Android Chrome (unduh dan pilih berkas): catat bila perangkat membatasi                                                                                                 |       |         |
| K7  | Setelah tidak memakai situs beberapa hari di Safari iOS, progres masih ada (catat tanggal awal dan tanggal cek; perilaku penghapusan WebKit belum diverifikasi)                                                            |       |         |

Hasil K7 baru bisa dinilai setelah jeda waktu yang cukup; tulis "belum dapat dinilai" bila jeda belum ada.

## 5. Masalah yang ditemukan

Salin ke bagian 7 [laporan agregat](./laporan-agregat.md) bila terukur.

| No  | Kode baris | Perangkat | Yang terjadi | Dibaca pembaca layar | Dampak | Usulan perbaikan |
| --- | ---------- | --------- | ------------ | -------------------- | ------ | ---------------- |
|     |            |           |              |                      |        |                  |

## 6. Batas

- Hasil daftar cek ini tidak menyatakan situs "memenuhi WCAG" secara keseluruhan. Ini pemeriksaan rute utama pada perangkat yang tersedia.
- Pengalaman pembaca layar bergantung pada versi OS, versi browser, bahasa antarmuka, dan suara yang terpasang; catat semuanya.
- Pengguna pembaca layar sehari-hari tidak tergantikan oleh penguji awas yang menyalakan pembaca layar untuk sementara. Bila ada, ajak pengguna asli dengan persetujuan yang sama ([lembar persetujuan](./lembar-persetujuan.md)).
