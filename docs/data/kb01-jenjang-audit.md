# KB-01: lapisan jenjang L0 sampai L9, pemeriksaan sumber

Tanggal: 10 Desember 2026. Rencana: `docs/plans/kurikulum-berjenjang.md` (PR #123). Status semua butir: `draft`. Pemeriksaan dilakukan oleh model Sonnet terhadap dokumen sumber (riset kurikulum, bagian 3.2 sampai 3.4 dan 3.6), bukan oleh Fable dan bukan tinjauan ustadz (ADR-004 D-9).

## Cakupan

- `src/lib/content/jenjang.ts`: definisi L0 sampai L9 (isi, titik cek usulan, jam dan kosakata sebagai asumsi). Teks ditulis ulang oleh proyek dari tabel riset; tidak ada isi buku penerbit.
- `src/lib/content/jenjang-map.ts`: pemetaan 27 langkah, 4 cabang, 33 kompetensi, 63 kaidah, 4 koleksi dan 19 tema kosakata MSA ke satu jenjang. `roadmap.ts` tidak diubah.
- Tampilan statis di `/belajar/` (ringkasan jenjang dan label pada tiap tahap dan langkah) dan `/kaidah/` (kaidah per jenjang dan label pada bagian G-01).

## Putaran 1

Angka jam, kosakata dan titik cek L0 sampai L9 cocok dengan riset. Temuan yang diterapkan:

- L1 kehilangan tiga butir riset (مِنْ أَيْنَ, salam dan perkenalan, يَا + nama); L6 tidak menjelaskan mengapa tanpa angka kosakata. Ditambahkan.
- Ejaan tidak konsisten (tashrif istilahi, tasybih, mutsanna, fawā’id); disamakan.
- Total jam L0 sampai L8 tampil 445 sampai 720; dibulatkan ke 450 sampai 720 seperti di riset.
- `CR-03` (empat keadaan akhir kata) di L7 bertentangan dengan tabel (awal i‘rab di L5); dipindah ke L5.
- Judul kaidah memuat en dash (“jar–majrūr”, “3–10”); di daftar jenjang ditulis dengan kata lewat `plainTitle`, modul aturan tidak diubah. Satu en dash pada kartu `/kaidah/` diganti.
- Komentar kepala `jenjang-map.ts` menyatakan jenjang “pertama kali dipelajari”, padahal pemetaan memakai isi utama; diperbaiki.

## Putaran 2

Semua butir putaran 1 selesai. Temuan baru yang diterapkan:

- Catatan `branch-reference` menyebut L2 sampai L7; diganti dengan jenjang kompetensi cabangnya (L2, L5, L6).
- `g03.jumlah-dan-gender` memuat tanda i‘rab mutsanna dan jamak salim, bukan sekadar mengenali bentuk; dipindah ke L5 dengan catatan.
- Catatan `g03.muannath-salim`, `g05.coordination`, `step-u3-02`, `CB-16`, `step-u9-05` dan `g02.amal-*` diberi label asumsi penyusun dan dasar di riset.
- Inversi prasyarat `CB-16` (L1, prasyarat lunak di L2 dan L4) dan arti `CR-03` sebagai rujukan pada kaidah L2 dan L4 dicatat.

Tidak diterapkan:

- Tautan ke `docs/plans/kurikulum-berjenjang.md` di `jenjang.ts` baru berfungsi setelah PR #123 masuk main.
- Setelah putaran 2 tidak ada putaran ketiga; perubahannya diperiksa lewat uji unit pemetaan dan e2e.

## Batas klaim

- Nama dan batas jenjang, titik cek, jam dan kosakata kumulatif adalah asumsi penyusun, bukan hasil studi pelajar dewasa mandiri. Jam diganti dengan jam nyata sesudah RM-07.
- Pemetaan ke jenjang belum ditinjau pengajar. Beberapa butir memuat bahan dari dua jenjang; satu butir hanya mendapat satu jenjang, dengan catatan untuk yang mencolok.
- Pemetaan kosakata hanya menunjuk jenjang tempat tema mulai berguna; `/kosakata/` tetap bisa dibuka kapan saja.
- Menyimak adalah celah yang tercatat (KB-10) dan belum dicakup jenjang mana pun.
