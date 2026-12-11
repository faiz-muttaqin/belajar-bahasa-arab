# Kurikulum berjenjang L0 sampai L9

**Diperbarui 11 Desember 2026 · KB-01 sampai KB-07 dan KB-09 sudah di `main`. Pilot KB-08 juga sudah masuk `main`. KB-10 masih direncanakan. Pilot KB-11 L3 dan L6 tersedia, perluasan padanan masih terbuka.**

Pemilik meminta agar urutan dari buku pelajaran madrasah, perguruan tinggi dan pesantren dipakai sebagai kurikulum berjenjang yang bisa diikuti, contoh-contohnya diperluas, dan kursus di YouTube dipakai sebagai contoh cara mengajar. Rencana ini mengubah riset menjadi tugas.

Dasar:

- [Riset kurikulum madrasah, perguruan tinggi dan pesantren](../research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md), terutama bagian 3 (progresi L0 sampai L9, titik cek, perkiraan jam) dan 4.5 (14 kekurangan berprioritas).
- [Riset kursus YouTube](../research/2026-12-10-kursus-youtube-bahasa-arab.md), untuk teknik mengajar dan tautan pendamping per jenjang.
- [Peta belajar](./peta-belajar.md) yang sudah ada (tahap, langkah, kompetensi, titik cek).
- ADR-004 D-11 (keputusan pemilik 10 Desember 2026): jalur utama mengikuti jenjang L0 sampai L9.

## 1. Prinsip

- **Buku sebagai urutan, bukan sebagai teks.** Urutan topik, tema dan pola kalimat mengikuti buku dan kurikulum resmi yang tercatat di riset. Kalimat contoh, bacaan dan latihan ditulis proyek, dengan sumber per butir (ADR-004 D-9, D-10). Isi buku penerbit dan Kemenag tidak disalin ke situs publik.
- **Pemeriksaan bahasa memakai Sonnet terhadap dokumen sumber.** Buku dan kitab rujukan sudah melalui penyuntingan, jadi kalimat proyek dicocokkan dengan sumber itu, Wiktionary, Lane dan kitab yang dikutip. Fable tidak dipakai; butir yang tidak punya rujukan dicatat untuk tinjauan ustadz akhir.
- **Jenjang di atas tahap.** Tahap dan langkah yang ada tetap dipakai. Jenjang L0 sampai L9 menjadi lapisan yang mengelompokkan tahap, langkah, kaidah dan kosakata, sehingga posisi pelajar bisa dibaca sebagai "L3 · Angka, waktu dan rutinitas".
- **Pola dulu, istilah kemudian, dan spiral.** Mengikuti bagian 3.1 riset.
- **Draf sampai tinjauan ustadz menyeluruh** (D-9). Semua butir baru berstatus `draft`.

## 2. Jenjang

| Jenjang | Isi singkat                                                | Tahap peta yang ada (perkiraan) |
| ------- | ---------------------------------------------------------- | ------------------------------- |
| L0      | Huruf, harakat, tasydid, tanwin, al-, hamzah washl         | Iqra (opsional)                 |
| L1      | Kenal dan tunjuk: kata tunjuk, kata tanya, ḍamīr munfaṣil  | Tahap 1–2                       |
| L2      | Frasa dan milik: na‘at, iḍāfah, ḍamīr muttaṣil, ḥarf jarr  | Tahap 2–3                       |
| L3      | Angka, waktu dan rutinitas                                 | Tahap 3                         |
| L4      | Kalimat verbal, negasi, perintah                           | Tahap 3–4                       |
| L5      | Kalimat lanjut dan awal i‘rab: kāna, inna, maushūl, majhūl | Tahap 4–5                       |
| L6      | Sharaf sistematis                                          | Tahap 8, keluarga akar          |
| L7      | Nahwu i‘rab                                                | Tahap 9, peta i‘rab             |
| L8      | Balāghah                                                   | Cabang Pendalaman (tasybīh)     |
| L9      | Lanjutan opsional (‘arūḍ, fiqh al-lughah, tarjamah)        | belum ada                       |

Titik cek dan perkiraan jam per jenjang memakai tabel 3.3 dan 3.4 riset, ditandai sebagai usulan dan asumsi.

## 3. Tahapan

| ID    | Isi                                                                                                                                                                                                          | Selesai ketika                                                                                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| KB-01 | Lapisan data jenjang: definisi L0 sampai L9 (isi, titik cek usulan, perkiraan jam), pemetaan tahap, langkah, kompetensi, kaidah dan kosakata ke jenjang; tampilan jenjang di `/belajar/` dan `/kaidah/`      | Setiap langkah dan kaidah punya jenjang; peta menampilkan "Jenjang Lx" dengan HTML statis; uji unit pemetaan dan e2e tanpa JS                                                |
| KB-02 | Pelajaran untuk kekurangan 1 dan 2: kata tanya dan kata tunjuk jauh sebagai langkah; angka, waktu, hari dan bulan                                                                                            | Pelajaran L1 dan L3 baru dengan latihan makna, sumber per butir, terdaftar di peta                                                                                           |
| KB-03 | Kosakata tematik yang hilang (kekurangan 4): angka, warna, anggota tubuh, binatang, hobi dan olahraga, hari dan bulan, belanja                                                                               | Entri MSA baru dengan audit klaim dua sumber (pola LM-02); tema baru muncul di `/kosakata/`                                                                                  |
| KB-04 | Perluasan contoh: setiap kaidah G-01 sampai G-06 mendapat contoh tambahan per jenjang, disusun dari urutan buku dan kosakata yang sudah ada; bingkai dinamis bila bentuknya tercatat                         | Rata-rata contoh per kaidah naik, setiap contoh bersumber dan lolos validator yang ada                                                                                       |
| KB-05 | Kalimat verbal lanjut dan bentuk yang belum ada (kekurangan 6 sampai 8): amr dan lā nāhiyah, an/li + muḍāri‘, lam dan lan, maṣdar ṣarīḥ, munādā, ta‘ajjub, isim tafḍīl, bilangan urutan, al-af‘āl al-khamsah | Kaidah dan contoh baru masuk `/kaidah/` dan titik cek jenjang                                                                                                                |
| KB-06 | Percakapan dasar (CB-20) dan menulis pendek dalam bahasa Arab dengan rubrik dan penilaian diri (kekurangan 5 dan 9)                                                                                          | Langkah cabang Percakapan dan latihan menulis dengan contoh jawaban                                                                                                          |
| KB-07 | Jenjang sharaf (L6) dan nahwu i‘rab (L7) dengan titik cek (kekurangan 10 dan 11)                                                                                                                             | Langkah L6 dan L7 di peta, memakai `/kaidah/sharaf/`, keluarga akar dan latihan i‘rab                                                                                        |
| KB-08 | Balāghah (L8) dan pilihan lanjutan (L9) (kekurangan 13 dan 14)                                                                                                                                               | Rencana rinci dan pelajaran pertama balāghah                                                                                                                                 |
| KB-09 | Pendamping eksternal: satu atau dua kursus YouTube atau sumber terbuka per jenjang, sebagai tautan saja                                                                                                      | Tautan per jenjang di halaman jenjang; tidak ada video, transkrip atau materi yang disalin                                                                                   |
| KB-10 | Menyimak (kekurangan 3)                                                                                                                                                                                      | Rencana terpisah karena butuh audio yang ditinjau (AGENTS.md: audio statis yang sudah ditinjau). Sampai itu ada, jenjang mencatat menyimak sebagai celah dan menaut ke KB-09 |
| KB-11 | [Sumber Belajar](#6-kb-11-sumber-belajar-per-jenjang) dari YouTube, buku madrasah dan perguruan tinggi                                                                                                       | Pengguna bisa menemukan sumber berdasarkan jenjang atau topik, membuka pelajaran terkait, dan menemukan kembali sumber dari pelajaran tersebut                               |

KB-01 sampai KB-04 bisa dikerjakan paralel dengan batas file yang jelas. KB-05 sampai KB-09 menyusul.

## 4. Batas file per tugas

- KB-01: berkas baru untuk definisi jenjang dan pemetaannya, tampilan peta dan kaidah. Perubahan `roadmap.ts` seminimal mungkin.
- KB-02: berkas pelajaran baru dan pendaftarannya di peta.
- KB-03: berkas kosakata MSA baru dan audit klaimnya.
- KB-04: data contoh dan bingkai di bawah `src/lib/content/` dan `src/lib/domain/grammar/`.

Bila dua tugas menyentuh berkas yang sama, sesi yang belakangan menggabungkan `main` lebih dulu (merge, bukan rebase).

## 5. Hubungan dengan rencana lain

- [Peta belajar](./peta-belajar.md): jenjang menjadi lapisan di atas tahap.
- [Keluarga akar](./keluarga-akar.md): perluasan kosakata L6 lewat akar.
- [Doa dan dzikir](./doa-dzikir.md): bacaan harian menjadi cabang opsional yang menaut ke keluarga akar.
- [Kosakata MSA](./kosakata-msa-modern-dan-serapan.md): KB-03 memakai pola audit LM-02.

## 6. KB-11 Sumber Belajar per jenjang

Pendamping KB-09 sudah tersedia di panel pada kartu jenjang, sementara padanan buku dan mata kuliah masih tersebar di dokumen riset. KB-11 membuat padanan itu bisa ditelusuri dari situs. Pengguna yang memulai dari sebuah pelajaran bisa melihat rujukannya. Pengguna yang memulai dari sebuah bab buku, video atau topik kuliah bisa menemukan pelajaran dan latihan yang berkaitan.

Pilot tersedia di halaman `belajar/sumber/`. L3 memetakan jam dari buku MTs dan angka dari judul episode Santri Nabawi. L6 memetakan bentuk bertambah dan jenis kata turunan dari panduan kuliah Sharaf. Daftar awal memakai tautan KB-09. Padanan ditampilkan sebagai usulan.

### Alur pengguna

- **Peta Belajar** (`/belajar/`) tetap menjadi pintu masuk untuk belajar berurutan. Tambahkan tautan **Sumber Belajar** dekat pengantar peta. Dari kartu jenjang, tautkan ke sumber untuk jenjang tersebut. Di pelajaran yang sudah dipetakan, tampilkan bagian **Sumber terkait** dekat daftar rujukan pelajaran, dengan keterangan singkat topik yang dicakup.
- **Sumber Belajar** (`/belajar/sumber/`) menyediakan pilihan **YouTube**, **Buku Madrasah** dan **Perguruan Tinggi**, lalu filter jenjang dan topik. Kartu menampilkan judul, asal, topik yang dipetakan, serta tautan **Buka pelajaran** dan **Buka sumber** bila URL publik tersedia. Jika belum ada pelajaran yang cocok, tampilkan keterangan itu di kartu. Daftar dasar dan tautan tetap bisa dibaca saat JavaScript mati.

### Data dan bukti pemetaan

- Gunakan satu data pemetaan untuk katalog, tautan dari jenjang, dan bagian sumber pada pelajaran. Gunakan ID sumber dari registry, ID jenjang, ID kompetensi atau pelajaran yang sudah ada, serta penunjuk sumber seperti bab, halaman, topik silabus atau video. Satu sumber boleh menaut ke beberapa pelajaran. Catat alasan setiap padanan dan tandai cakupan parsial jika hanya sebagian topik yang cocok.
- Kartu **YouTube** mencantumkan kanal, playlist atau video, bahasa pengantar, dan tanggal pemeriksaan. Gunakan data KB-09 sebagai daftar awal. Tautan dibuka di situs penerbit. Bedakan pemeriksaan judul/deskripsi dari peninjauan isi video sebelum memberi label kecocokan untuk pelajaran tertentu.
- Kartu **Buku Madrasah** mencantumkan penerbit, kelas, edisi, judul bab dan halaman bila sudah diperiksa. Kartu **Perguruan Tinggi** mencantumkan kampus, prodi, mata kuliah, semester, topik dan tautan RPS (Rencana Pembelajaran Semester) atau dokumen resmi bila tersedia. Pemetaan berlaku untuk topik yang ditunjuk, tanpa menyatakan kesetaraan satu jenjang dengan satu kelas atau semester.
- Ikuti [kebijakan hak cipta](../data/copyright-policy.md) dan ADR-004 D-9/D-10. Buku, silabus dan video dipakai sebagai rujukan. Katalog menampilkan metadata dan tautan, sedangkan pelajaran dan latihan tetap berupa materi yang ditulis proyek. Catat bukti pemeriksaan dan batas penggunaan per sumber di registry.

### Urutan pengerjaan

1. **Pilot L3 dan L6.** Di L3, petakan topik jam pada bab **الساعة** dari buku Bahasa Arab MTs VIII edisi 2020 dan topik angka pada playlist **ABY Jilid 1** Santri Nabawi ke bagian yang sesuai di [Baca angka, jam, hari dan bulan](https://belajar-bahasa-arab.faizmuttaqin.com/belajar/angka-jam-hari-dan-bulan/). Di L6, uji padanan topik dari mata kuliah Sharaf prodi Tarjamah UIN Jakarta dengan pelajaran tashrif yang sudah ada. Periksa sumber primer dan padanan topik sebelum menerbitkan kartu.
2. **Terbitkan halaman dan tautan dua arah.** Bangun halaman statis dari data pilot, tautkan dari peta dan pelajaran, serta gunakan entri KB-09 yang sudah ada untuk daftar YouTube. Pengguna bisa membagikan tautan ke kategori atau jenjang yang dituju.
3. **Perluas bertahap.** Tambahkan buku jenjang lain dan silabus kampus setelah tiap padanan diperiksa. Dahulukan sumber yang mengarah ke pelajaran yang sudah bisa dikerjakan. Catat topik yang masih kosong sebagai bahan pekerjaan kurikulum berikutnya.

### Kriteria selesai

- Ketiga jenis sumber tampil di halaman pilot. Pengguna bisa menemukan contoh L3 lewat buku dan video, menemukan contoh L6 lewat mata kuliah, lalu membuka pelajaran dan kembali ke sumber dari pelajaran tersebut.
- Filter jenjang dan topik menampilkan kartu yang sesuai dan memberi pesan bila hasil kosong. Tautan dari peta mengarah ke jenjang yang tepat. Periksa akses langsung ke halaman, daftar tanpa JavaScript, navigasi dengan keyboard, dan tampilan di ponsel serta desktop.
- Uji data memeriksa ulang ID sumber, kompetensi dan pelajaran serta keterkaitan dua arah. Setiap entri pilot memiliki penunjuk bab, topik atau bagian yang bisa diperiksa, alasan pemetaan dan status pemeriksaan. Pemetaan yang belum ditinjau tetap ditandai sebagai usulan.
