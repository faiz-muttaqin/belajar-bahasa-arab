# RM-07: bahan uji pakai peta belajar

**1 Desember 2026 · Bahan siap pakai. Ujinya sendiri belum dijalankan.**

Folder ini berisi bahan yang disiapkan agen untuk [issue #52](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/52) (RM-07, [rencana peta belajar](../../plans/peta-belajar.md) §8). Tujuannya: menguji apakah pelajar pasca-Iqra bisa memakai peta, materi, dan titik cek tanpa diarahkan.

> **Belum ada hasil uji.** Tidak ada angka keberhasilan, kutipan peserta, atau temuan di folder ini. Semua kotak isian kosong. Menjalankan uji, merekrut peserta, dan mencoba dengan pembaca layar serta ponsel nyata adalah pekerjaan manusia. Jangan menulis hasil di sini sebelum datanya terkumpul.

## Isi

| Berkas                                                                                     | Untuk siapa           | Isi                                                                                                    |
| ------------------------------------------------------------------------------------------ | --------------------- | ------------------------------------------------------------------------------------------------------ |
| [`naskah-uji-termoderasi.md`](./naskah-uji-termoderasi.md)                                 | Moderator             | Persiapan, kata pembuka, tujuh tugas dengan tujuan, instruksi, hal yang diamati, dan kriteria berhasil |
| [`jurnal-pemilik.md`](./jurnal-pemilik.md)                                                 | Pemilik (dua minggu)  | Templat catatan harian anonim                                                                          |
| [`laporan-agregat.md`](./laporan-agregat.md)                                               | Peneliti              | Templat laporan gabungan untuk 5 sampai 8 peserta, tanpa data pribadi dan tanpa klaim CEFR             |
| [`daftar-cek-pembaca-layar-dan-perangkat.md`](./daftar-cek-pembaca-layar-dan-perangkat.md) | Penguji aksesibilitas | VoiceOver, TalkBack, iOS Safari, Android Chrome, 375 px, tanpa JavaScript, kegagalan penyimpanan       |
| [`lembar-persetujuan.md`](./lembar-persetujuan.md)                                         | Peserta               | Lembar persetujuan satu halaman                                                                        |

## Urutan kerja yang disarankan

1. **Pemilik memakai situs dua minggu** dan mengisi `jurnal-pemilik.md`. Isi jurnal membantu memperbaiki naskah sebelum peserta lain datang.
2. **Uji coba naskah** dengan satu orang yang bukan peserta (misalnya pemilik atau kenalan). Perbaiki kalimat tugas yang membingungkan.
3. **Rekrut 5 sampai 8 peserta** (orang Indonesia dewasa yang sudah bisa membaca Arab berharakat, baru atau belum lama menamatkan Iqra). Beri `lembar-persetujuan.md` sebelum sesi.
4. **Jalankan sesi** satu per satu, sekitar 45 sampai 60 menit, dengan `naskah-uji-termoderasi.md`. Catat tiap sesi pada lembar catatan di naskah (bagian "Lembar catatan sesi").
5. **Jalankan daftar cek** pembaca layar dan perangkat. Bisa oleh orang yang sama atau penguji aksesibilitas lain.
6. **Gabungkan** ke `laporan-agregat.md` setelah semua sesi selesai. Bila kurang dari 4 dari 5 peserta (atau proporsi yang disetujui pemilik untuk 6 sampai 8 peserta) berhasil pada tugas inti, buka satu issue untuk setiap masalah yang terukur (jalur, label, aksesibilitas, RTL, ponsel), sesuai kriteria di issue #52.

## Apa yang sudah ada dan yang belum di situs

Naskah hanya merujuk fitur yang sudah ada di `main` per 1 Desember 2026 (diperiksa di `src/`, bukan dari rencana). Perbedaan penting antara rencana dan kenyataan:

| Hal                                       | Keadaan di situs sekarang                                                                                                                                                                                       | Akibat untuk uji                                                                                                                                                                 |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Peta, posisi, tanda manual                | Ada di `/belajar/` (kartu langkah, "Anda di sini", "Ke posisi saya", "Sedang saya pelajari", "Saya sudah bisa, lewati", "Hapus tanda") dan ringkasan di `/progres/`.                                            | Diuji langsung (tugas 1 dan 2).                                                                                                                                                  |
| Tingkat pemahaman                         | Tiga tingkat tampil: **Mengenal**, **Paham pada contoh**, **Bisa pada contoh baru**. Ringkasan per langkah, per kemampuan (dialog "Tujuan dan rujukan"), dan per tahap di `/progres/`.                          | Diuji langsung (tugas 3 dan 7a).                                                                                                                                                 |
| Tingkat 4 "Tetap ingat"                   | **Belum ada sebagai lencana.** Nama itu hanya muncul dalam satu kalimat penjelas ("Tingkat “Tetap ingat” baru tersedia sesudah ulangan terjadwal dikembangkan."). "Melekat" tidak ada di situs sama sekali.     | Perbandingan nama dilakukan dengan **kartu cetak**, bukan layar situs (tugas 7b). Hasilnya masukan nama, bukan uji tampilan.                                                     |
| Ulangan terjadwal ("Ulangan menunggu: N") | **Belum ada** (RM-08 menunggu F-09). `/latihan/` hanya daftar latihan per pelajaran.                                                                                                                            | Tugas 4 menguji apakah peserta bisa menyimpulkan "yang perlu diulang" dari bukti yang ada, tanpa antrean. Hambatan di sini dicatat sebagai celah fitur, bukan kegagalan peserta. |
| Label "lancar / perlu diulang"            | **Belum ada sebagai label kartu.** Frasa "Perlu diulang" hanya muncul sebagai awal pesan setelah peserta menekan "Belum cocok" pada penilaian diri. "Lancar" tidak dipakai untuk status.                        | Tugas 7c menguji pesan yang ada. Perbandingan label dengan nama tingkat memakai kartu cetak (tugas 7b).                                                                          |
| Kategori kosakata                         | Hanya kata serapan yang berlabel di kartu ("Serapan · draf"). Gabungan kata dan turunan hanya punya satu kalimat di rincian kartu (gabungan) atau tidak berpenanda (turunan). Tidak ada label "bersama CA/MSA". | Tugas 6 menguji pemahaman satu label yang ada dan kemampuan peserta membedakan tiga kelompok dengan keterangan yang tersedia di kartu dan di atas daftar.                        |
| Cek mandiri Iqra                          | Ada di `/belajar/checkpoint-iqra/` (20 bacaan, petunjuk dapat dibuka). **Tidak ada skor dan tidak ada penilaian lisan otomatis**, dan tidak disimpan sebagai bukti.                                             | Tugas 5. Penilaian baca lisan hanya oleh pendengar yang kompeten (lihat aturan di naskah).                                                                                       |

Bila kode berubah sebelum sesi, periksa ulang tabel ini dan bagian "Rute dan fitur yang dirujuk" di naskah.

## Aturan data

- **Tidak ada rekaman, nama, kontak, foto layar yang memuat identitas, atau berkas cadangan peserta di repo.** Rekaman hanya dibuat bila peserta menyetujuinya secara tertulis di lembar persetujuan, disimpan di luar repo, dan dihapus setelah laporan agregat selesai.
- Peserta dipanggil dengan kode (P1, P2, dan seterusnya). Tabel yang menghubungkan kode dengan orang, bila ada, disimpan di luar repo dan dimusnahkan setelah laporan selesai.
- Laporan agregat memuat hitungan dan ringkasan, bukan kutipan yang dapat dikenali. Kutipan pendek hanya bila sudah tidak mengandung nama, tempat, atau ciri pribadi.
- Hasil uji tidak boleh diubah menjadi klaim tingkat CEFR atau persentase penguasaan bahasa Arab. Situs ini memakai hitungan dan bukti, bukan tingkat CEFR ([peta belajar](../../plans/peta-belajar.md) §3.3, aturan O-8).
- Semua isi situs yang diuji masih **draf, belum ditinjau ustadz**. Uji ini menilai kemudahan pakai, bukan kebenaran isi Arab.

## Istilah

- **Tugas inti**: tugas 1, 2, 3, dan 4a (posisi, langkah berikutnya, kemampuan kuat, yang perlu diulang). Tugas 4b dicatat terpisah. Kriteria selesai di issue #52: minimal 4 dari 5 peserta menjawab tugas-tugas itu tanpa diarahkan (untuk 6 sampai 8 peserta, proporsi usulan ada di naskah, bagian "Penilaian tugas inti"). Angka itu kebijakan produk awal, bukan ambang yang terbukti ([studi komparasi](../../research/2026-11-15-studi-komparasi-peta-belajar.md), bagian Batasan).
- **Tanpa diarahkan**: moderator tidak menunjuk bagian layar, tidak menyebut nama fitur, dan tidak menjelaskan arti label sebelum peserta menjawab. Petunjuk umum (petunjuk 1) tidak mengubah hasil. Petunjuk yang menyebut wilayah atau bagian layar (petunjuk 2 dan 3) dicatat dan membuat tugas dihitung "dengan bantuan". Dalam folder ini "tanpa diarahkan" dan "tanpa bantuan" bermakna sama.
- **Pendengar kompeten**: orang yang bisa menilai bacaan Arab berharakat secara lisan (misalnya guru mengaji atau pengajar bahasa Arab). Moderator yang tidak memenuhi syarat itu tidak menilai bacaan peserta.

## Kaitan dokumen lain

- Rencana: [`docs/plans/peta-belajar.md`](../../plans/peta-belajar.md), bagian §3.2 (tingkat), §5 (tampilan), §8 (RM-07), §9 (keputusan).
- Dasar perbandingan nama dan label: [studi komparasi peta belajar](../../research/2026-11-15-studi-komparasi-peta-belajar.md).
- Batas cek mandiri Iqra: [spesifikasi cek mandiri Iqra](../../plans/iqra-reading-selfcheck.md).
- Gaya antarmuka: [`docs/design/taste.md`](../../design/taste.md).
