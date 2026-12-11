# QuranEnc `indonesian_affairs` dibandingkan dengan quran.kemenag.go.id

**11 Desember 2026 · Pemeriksaan gerbang ADR-004 D-3 · Dilakukan dari sesi utama, dicatat di sini oleh sesi KB-08**

ADR-004 D-3 meminta terjemahan QuranEnc dicocokkan dengan quran.kemenag.go.id sebelum dipakai pertama kali, dan edisi yang cocok dicatat. Dokumen ini mencatat hasilnya.

## Yang dibandingkan

- QuranEnc, kunci `indonesian_affairs`, versi **1.0.1** (daftar API: `last_update` 1750665512).
- quran.kemenag.go.id, teks yang tampil pada 11 Desember 2026.
- Ayat: 1:1 sampai 1:6, 101:4, 101:5 dan 55:58.

## Hasil per ayat

| Ayat  | QuranEnc 1.0.1                                          | quran.kemenag.go.id                  | Hasil                    |
| ----- | ------------------------------------------------------- | ------------------------------------ | ------------------------ |
| 1:1   | Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.   | … Maha Pengasih lagi Maha Penyayang. | Berbeda                  |
| 1:2   | … Tuhan seluruh alam                                    | … Tuhan semesta alam                 | Berbeda                  |
| 1:3   | Maha Pengasih, Maha Penyayang                           | Maha Pengasih lagi Maha Penyayang    | Berbeda                  |
| 1:4   | … Pembalasan                                            | … pembalasan                         | Sama, hanya beda kapital |
| 1:5   | … kami mohon pertolongan                                | … kami memohon pertolongan           | Berbeda                  |
| 1:6   | Tunjukilah kami jalan yang lurus                        | Bimbinglah kami ke jalan yang lurus  | Berbeda                  |
| 101:4 | Pada hari itu manusia seperti laron yang beterbangan    | sama                                 | Sama                     |
| 101:5 | dan gunung-gunung seperti bulu yang dihambur-hamburkan. | … seperti bulu yang berhamburan      | **Berbeda**              |
| 55:58 | Seakan-akan mereka itu permata yakut dan marjan.        | sama                                 | Sama                     |

## Kesimpulan

QuranEnc v1.0.1 memuat terjemahan Kemenag dari edisi yang lebih lama daripada edisi yang kini tampil di quran.kemenag.go.id. **Nama edisi QuranEnc belum bisa dipastikan** dari sumbernya, jadi dokumen ini tidak menyebut tahun edisi.

Akibat untuk situs:

- Terjemahan ditampilkan sebagai "Terjemahan Kemenag melalui QuranEnc.com, versi 1.0.1", tanpa perubahan, dengan catatan bahwa redaksinya bisa berbeda dari edisi terbaru di quran.kemenag.go.id.
- Versi QuranEnc disimpan per ayat, bukan per pelajaran, supaya pembaruan satu ayat tidak memaksa pemeriksaan ulang ayat lain.
- QS 101:5 (dipakai di pelajaran balāghah BL-01) termasuk yang berbeda. Soal latihan memakai kutipan terjemahan yang tertera di halaman dan menyebut versinya.

## Yang masih terbuka

- Nama edisi QuranEnc 1.0.1 (pertanyaan ke QuranEnc atau pemilik).
- Apakah situs sebaiknya memakai edisi terbaru Kemenag (tidak ada saluran dengan izin pemakaian yang jelas saat ini, lihat D-3) atau tetap QuranEnc dengan catatan beda edisi.
- Ayat lain tidak diperiksa; setiap ayat baru yang dikutip perlu dicocokkan lagi.
