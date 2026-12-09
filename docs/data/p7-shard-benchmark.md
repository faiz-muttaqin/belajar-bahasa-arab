# P7.7 — Benchmark indeks dan shard kamus statis

Status: benchmark sintetis, bukan evaluasi kosakata terbit. Rujuk [rencana P7](../plans/p7-dictionary-expansion.md) dan implementasi `src/lib/domain/dictionary/shards.ts`. Sejak 8 Desember 2026 benchmark mengukur indeks berhalaman skema 2; hasil skema 1 di bawah dipertahankan sebagai pembanding "sebelum".

## Scope

Jalankan `bun scripts/p7-dictionary-benchmark.ts /tmp/p7-benchmark.json` di luar folder terbit, atau workflow `P7 static dictionary scale benchmark`. Alat ini membangun data **sintetis, bukan kata Arab terverifikasi** dengan jumlah 10.000 / 25.000 / 50.000 lema dan satu sense tiap lema. Aset sintetis tidak ditulis ke `static/` maupun diunggah; hanya ringkasan JSON.

Ukur waktu membangun indeks, RSS teramati, ukuran manifest, total bucket indeks, total JSON shard, ukuran bucket dan shard terbesar, serta biaya halaman pertama dan pemindaian penuh untuk delapan kueri (prefiks Arab satu sampai lima karakter dan glos Indonesia yang umum atau sempit). Benchmark menjalankan pemuat sungguhan terhadap aset dalam memori dan gagal bila pemindaian penuh berbeda dari hasil pencarian dalam memori. Hitungan shard wajib sesuai `Math.ceil(n/128)`, berisi 1–128 entri. Gunakan rentang ini untuk mengidentifikasi kebutuhan indeks berbeda, pembatasan query pendek, caching dan target transfer seluler.

## Keterbatasan dan gate

- Benchmark sintetis **bukan** ukuran, sebaran token, performa perangkat nyata, validitas kosakata atau benchmark glos Indonesia sesungguhnya. Prefix sintetis memang sengaja dapat menciptakan fan-out buruk untuk menampilkan batas terburuk.
- Waktu dan RSS bergantung runner; jangan menetapkan status lulus/gagal memakai threshold waktu arbitrer. CI memverifikasi integritas shard dan kelengkapan laporan.
- Hasil yang memerlukan penilaian manusia: frekuensi query riil, p95/p99 perangkat Android, transfer terkompresi, penggunaan offline/no-JS, dedup pasangan lema-sense, uji paket statis dan pengalaman pencarian.
- Sebelum memuat 10k+ entri sesungguhnya, selesaikan keputusan per sense, hak penggunaan, data shard hasil tinjauan, serta uji performa pada dataset nyata dan perangkat mobile.

Catat hasil run dan keputusan di plan induk P7 saat CI selesai.

## Hasil CI awal — 21 November 2026

[Workflow 44905689817](https://github.com/faiz-muttaqin/belajar-bahasa-arab/actions/runs/44905689817) telah lulus pada PR #73 (merged). Angka berupa JSON tanpa kompresi dan benchmark sintetis, sehingga tidak mewakili distribusi lema nyata atau performa browser.

| Simulasi lema | Shard | Manifest (byte) | Shard JSON total (byte) | Build runner (ms) | RSS teramati (byte) |
| ------------: | ----: | --------------: | ----------------------: | ----------------: | ------------------: |
|        10.000 |    79 |         160.059 |               5.857.637 |               125 |          77.500.416 |
|        25.000 |   196 |         410.599 |              14.662.754 |               316 |         143.953.920 |
|        50.000 |   391 |         839.700 |              29.341.293 |               513 |         226.914.304 |

Pada 50k sintetis, pencarian `ك` dan prefiks glos `con` memilih 391/391 shard. Ini skenario adversarial yang memang dirancang untuk mengekspos risiko indeks, bukan estimasi persentase query pengguna. Lanjutkan melalui [issue #74](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/74): tentukan strategi query pendek/paginasi, evaluasi ukuran transfer gzip/brotli, search completeness, dan pengujian perangkat nyata. Tidak ada perubahan algoritma produksi atau dataset yang dipublikasikan dalam PR benchmark.

## Mitigasi awal fan-out (branch `feat/p7-search-fanout-guard`) — digantikan

> Digantikan oleh indeks berhalaman skema 2 (bagian terakhir dokumen ini). Pembatas 32 shard, `DictionaryQueryTooBroadError` dan `requiresQueryRefinement` sudah dihapus. Isi di bawah dipertahankan sebagai catatan sejarah.

- Loader mengizinkan maksimal **32 shard** yang terpilih atau yang diperlukan setelah ekspansi keluarga akar, saat manifest lebih besar dari 32 shard. Jika melampaui batas, ia memberikan error eksplisit `DictionaryQueryTooBroadError` **sebelum** mengunduh shard pada tahap seleksi awal; tidak pernah memilih 32 shard pertama dan diam-diam kehilangan hasil.
- Halaman kamus memberi instruksi mempersempit query, tanpa menyamarkan penolakan sebagai tidak ditemukannya lema; query lain dapat dicoba lagi tanpa me-reset manifest.
- Benchmark sintetis tetap menghitung fan-out penuh dan menandai `requiresQueryRefinement`, bukan melaporkan fan-out yang telah dipotong.
- Ini **mitigasi sementara**, bukan penyelesaian issue #74. Kata Arab pendek yang tepat tetapi umum masih mungkin ditolak pada korpus besar. Desain indeks exact-match/ranked pagination yang lengkap, audit data nyata, gzip/brotli, Android, offline dan a11y masih harus dikerjakan. Tetap jangan publikasikan 10k–50k lema sebelum gerbang tersebut lulus.

## P7.7 lanjutan — pengukuran kompresi per aset

Benchmark menghasilkan ukuran **gzip dan Brotli** secara terpisah untuk manifest dan setiap shard, termasuk akumulasi transfer shard pada tiap query. Perhitungan memampatkan setiap berkas JSON secara independen dengan default Node `zlib`, bukan satu arsip gabungan; ini lebih dekat dengan struktur aset static hosting daripada kompresi semua data sekaligus. Nilainya merupakan **estimasi payload**, belum termasuk overhead HTTP/TLS, header `Content-Encoding` sesungguhnya, cache, latency, dan waktu dekompresi Android.

Kolom baru dalam JSON: `manifestGzipBytes`, `manifestBrotliBytes`, `totalShardGzipBytes`, `totalShardBrotliBytes`, `maxShardGzipBytes`, `maxShardBrotliBytes`, serta `approxTransferGzipBytes` dan `approxTransferBrotliBytes` per query. Fan-out tetap dihitung tanpa pemotongan hasil; query yang ditolak guard 32 shard tetap terdeteksi.

Tes regresi menolak ID shard manifest di luar rentang **sebelum pengunduhan awal** serta sebelum pengambilan shard tambahan keluarga akar. Ini menutup sebagian kewajiban integritas pada issue #74, tetapi tidak menyelesaikan indeks untuk query luas.

**Status:** PR lanjutan dibuka untuk verifikasi CI. Masukkan hasil kompresi aktual dari workflow dan run ID setelah CI berhasil; jangan menyalin angka sintetis awal sebagai angka kompresi baru. Gate distribusi data nyata, p50/p95 fan-out, uji Android, offline, no-JS dan aksesibilitas tetap terbuka.

## Hasil indeks berhalaman (skema 2) — 8 Desember 2026

**Data sintetis, bukan bukti untuk korpus nyata.** Token Arab palsu, satu sense per lema, sangat repetitif. Ukuran, rasio kompresi, fan-out dan kecepatan **tidak** boleh diekstrapolasi ke kamus Arab–Indonesia sungguhan; pengukuran korpus nyata menunggu [#79](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/79). Angka di bawah berasal dari satu run lokal (Bun 1.4.4, `bun scripts/p7-dictionary-benchmark.ts`); ID run CI dicatat di PR setelah workflow selesai.

Ukuran aset (byte, tiap berkas dikompres sendiri dengan zlib/Brotli default Node):

| Lema sintetis | Manifest mentah / gzip / br | Bucket indeks mentah / gzip / br (jumlah bucket) | Bucket terbesar mentah / gzip / br | Shard total mentah / gzip / br |
| ------------: | --------------------------: | -----------------------------------------------: | ---------------------------------: | -----------------------------: |
|        10.000 |              127 / 114 / 88 |               1.130.612 / 225.632 / 131.440 (64) |             61.233 / 3.980 / 2.223 |   5.857.637 / 152.175 / 69.976 |
|        25.000 |              129 / 114 / 91 |              2.856.615 / 577.512 / 327.791 (128) |            120.348 / 5.454 / 2.827 | 14.662.754 / 380.306 / 174.101 |
|        50.000 |              129 / 116 / 90 |            5.754.487 / 1.191.262 / 682.988 (256) |            128.954 / 5.657 / 3.031 | 29.341.293 / 760.009 / 348.030 |

Sebelum (skema 1, run [44905689817](https://github.com/faiz-muttaqin/belajar-bahasa-arab/actions/runs/44905689817) dan #77): manifest 160.059 / 410.599 / 839.700 byte mentah pada 10k / 25k / 50k (50k: 125.606 gzip, 41.005 Brotli), diunduh utuh pada setiap pencarian. Total shard tidak berubah. Manifest skema 2 berukuran tetap, dan indeks hanya diunduh per bucket yang dipakai kueri.

Biaya kueri pada 50.000 lema sintetis, cache dingin. "Skema 1" adalah jumlah shard yang dipilih prefiks tiga karakter pertama pada desain lama; kueri di atas 32 shard ditolak pembatas #76. Pada skema 2 kolom terakhir adalah seluruh shard yang dibaca sampai hasil habis:

| Kueri      |  Hasil | Shard skema 1 | Halaman pertama: manifest + bucket + shard | Halaman pertama mentah / gzip (byte) | Pemindaian penuh: halaman, shard |
| ---------- | -----: | ------------: | -----------------------------------------: | -----------------------------------: | -------------------------------: |
| `ك`        | 50.000 | 391 (ditolak) |                                  1 + 5 + 1 |                     253.292 / 25.849 |                       2.500, 391 |
| `كا`       | 10.000 |  79 (ditolak) |                                  1 + 5 + 1 |                     168.861 / 25.225 |                          500, 79 |
| `كتب`      |  1.000 |             8 |                                  1 + 5 + 1 |                     170.474 / 25.648 |                            50, 8 |
| `كاااب`    |     10 |             8 |                                  1 + 7 + 8 |                     819.992 / 49.080 |                             1, 8 |
| `con`      | 50.000 | 391 (ditolak) |                                  1 + 5 + 1 |                     264.998 / 25.804 |                       2.500, 391 |
| `contoh`   | 50.000 | 391 (ditolak) |                                  1 + 7 + 1 |                     700.368 / 38.176 |                       2.500, 391 |
| `contohzz` |     37 | 391 (ditolak) |                                  1 + 8 + 3 |                     664.698 / 45.207 |                             2, 3 |
| `s1`       |     74 |  40 (ditolak) |                                 1 + 5 + 20 |                   1.575.121 / 61.589 |                            4, 40 |

Setiap pemindaian penuh menghasilkan daftar ID yang sama, dalam urutan yang sama, dengan pencarian dalam memori (benchmark gagal bila berbeda). Pada `s1` halaman pertama membaca 20 shard (satu shard per hasil) karena 74 hasilnya tersebar di 40 shard; ini masih di bawah batas 32 per langkah, tetapi menunjukkan bahwa biaya halaman pertama bergantung pada sebaran hasil, bukan hanya pada ukuran halaman.

Keterbatasan: tidak ada pengukuran jaringan nyata, header `Content-Encoding`, cache CDN, waktu dekompresi atau perangkat Android; tidak ada distribusi kueri nyata (p50/p95); fan-out `كاااب` dan `contohzz` bergantung pada pola token sintetis. Waktu build dan RSS bergantung runner dan tidak dijadikan ambang lulus/gagal.

## Anggaran regresi dan header lokal — 8 Desember 2026

**Anggaran regresi (CI, sintetis).** `scripts/p7-dictionary-benchmark.ts` kini gagal bila salah satu batas berikut terlampaui pada 10k/25k/50k lema sintetis: manifest 256 byte, bucket terbesar 256 kB mentah, halaman pertama paling banyak 32 shard, 8 bucket dan 200 kB gzip. Batas ini hanya **penjaga regresi** agar format tidak membengkak tanpa sengaja; bukan klaim tentang korpus nyata, dan nilainya ditinjau ulang setelah #79. Nilai saat ini jauh di bawah batas (manifest 129 byte; bucket terbesar 129 kB; halaman pertama terberat 61,6 kB gzip). Batas manifest juga diuji di `shards.spec.ts` (jalur `bun run verify`).

**Header pada `vite preview` (lokal, build statis pilot).** Dengan `Accept-Encoding: br, gzip`: berkas lebih dari sekitar 1 kB (shard dan bucket) dijawab `Content-Encoding: gzip`; manifest 122 byte dijawab tanpa kompresi; tidak ada Brotli, `Cache-Control` maupun `ETag`. Ini perilaku server pratinjau Vite, **bukan** host produksi, jadi tidak boleh dipakai sebagai ukuran transfer nyata. Yang masih harus diukur di host sungguhan (Vercel atau GitHub Pages, lihat panduan stack): `Content-Encoding` (Brotli atau gzip), `Cache-Control` untuk berkas ber-revisi (`<revisi>-*.json` tidak berubah dan dapat di-cache lama) dan untuk `manifest-v2.json` (harus segar; halaman memintanya dengan `no-cache`), serta ukuran transfer pada jaringan dan perangkat nyata.

**Menunggu korpus nyata (#79), hanya dicatat:** sebaran fan-out p50/p95 per panjang kueri dan bahasa, ukuran dan sebaran bucket pada korpus nyata, rasio kompresi nyata, dan keputusan memecah posting kunci berat bila bucket terbesar terlalu besar.
