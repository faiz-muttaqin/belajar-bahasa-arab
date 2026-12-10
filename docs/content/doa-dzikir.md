# Doa harian dan dzikir berdalil

DZ-01, DZ-02, DZ-04 dan DZ-05 dari [rencana doa dan dzikir](../plans/doa-dzikir.md). Semua bacaan berstatus **draf bersumber** dan menunggu tinjauan ustadz ([ADR-004 D-9](../decisions/0004-content-decisions.md)). Tanpa audio. Setiap kartu bacaan memuat label “Draf · menunggu tinjauan ustadz”.

## Apa yang ada

| Bagian             | Lokasi                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Kontrak dan aturan | `src/lib/domain/dalil/types.ts`, `validate.ts` (uji: `validate.spec.ts`)                                                                |
| Isi (33 bacaan)    | `src/lib/content/doa-dzikir.ts`: 30 bacaan bersumber hadits dan 3 rujukan surah; pemeriksa: `doa-dzikir-check.ts` (sisi server dan uji) |
| Teks sumber        | `data/third-party/hadith-api/hadith.json`; dibuat ulang dengan `bun scripts/build-dalil-sources.ts` (deterministik untuk satu snapshot) |
| Halaman            | `/doa/` (daftar, dalil, penilaian menurut sumber, rincian kata) dan `/doa/latihan/` (DZ-05, delapan soal makna)                         |
| Uji                | unit: `validate.spec.ts`, `doa-dzikir.spec.ts`, `doa-practice.spec.ts`; e2e: `tests/e2e/doa.e2e.ts` (tanpa JS, 375 px)                  |

Kelompok: 19 doa harian, 5 dzikir sesudah shalat, 9 dzikir pagi dan petang (termasuk tiga rujukan surah).

## Al-Qur’an: tidak ada surah utuh dan terjemahan ayat

[ADR-004 D-3](../decisions/0004-content-decisions.md#d-3-quran-translation-quranenc-indonesian_affairs) melarang surah utuh di situs sebelum soal tashih (PMA 44/2016) terjawab, dan mewajibkan terjemahan QuranEnc `indonesian_affairs` tanpa diubah. Karena itu:

- Surah al-Ikhlas, al-Falaq dan an-Nas ditampilkan **hanya sebagai rujukan**: nama, hadits yang memerintahkan membacanya (Abu Dawud 5082, dengan penilaian dari data sumber) dan tautan ke mushaf Kemenag. Tidak ada teks Arab, terjemahan atau rincian kata. Validator menolak rujukan surah yang membawa teks, terjemahan atau kata.
- Doa kendaraan (Muslim 1342) adalah kutipan QS 43:13–14 di dalam hadits. Lafaznya tampil sebagai bagian hadits, dalam ejaan hadith-api (bukan Tanzil), dan butir ini ada di daftar “Untuk ustadz” pada halaman. Teks Arabnya dari hadits; terjemahan ayatnya **tidak** ditulis proyek, hanya glos kata yang diberi label sendiri. Validator menolak terjemahan proyek pada bacaan yang mengutip ayat. Terjemahan resmi menunggu integrasi QuranEnc sesuai D-3.
- Teks Tanzil tidak lagi disimpan (folder `data/third-party/tanzil/` dihapus; entri registry `tanzil-uthmani` kembali ke `quotation`). Kontrak masih mengenal rujukan Al-Qur’an, tetapi tidak membawa teksnya.
- Hadits 1523 (“بِالْمُعَوِّذَاتِ دُبُرَ كُلِّ صَلاَةٍ”) tidak menyebut nama surah, jadi al-Falaq dan an-Nas tidak ditempatkan sesudah shalat; keduanya mengikuti Abu Dawud 5082 (sore dan pagi, tanpa menyebut nama surah; identifikasi menunggu ustadz).

## Aturan yang diterapkan pemeriksa (gagal tertutup)

1. Setiap bacaan punya dalil: hadits hadith-api (kitab dan nomor seperti di sunnah.com; untuk Muslim memakai `arabicnumber`) atau rujukan Al-Qur’an.
2. Teks Arab bacaan adalah **rangkaian kata utuh** dari matan sumber dan **sama persis byte per byte** (hanya spasi yang diseragamkan; urutan tanda baca Arab tidak dinormalkan). Potongan yang dimulai atau berakhir di tengah kata ditolak. Setiap bacaan mencatat `excerpt` (kata pertama dan kata terakhir kutipan); bila satu kata di ujung ditambah atau dibuang, pemeriksa menolak sampai catatan itu diubah dengan sengaja, sehingga perubahan terlihat saat tinjauan. Hadits berperan `konteks` hanya menyebut kapan bacaan dibaca. Rincian kata dibandingkan setelah normalisasi NFC karena itu pemenggalan tulisan proyek, dan tetap harus kata utuh.
3. Derajat hadits **tidak** ditulis di isi. Halaman membacanya dari data sumber untuk **setiap** hadits yang dikutip, termasuk `konteks`, dan menampilkannya apa adanya (kadang berupa rujukan silang seperti “Sahih Muslim (2715)”). Bukhari dan Muslim tidak mencatat derajat di data ini, sehingga ditulis “derajat belum dicatat” dan masuk daftar untuk ustadz.
4. Arti, rincian kata dan catatan ditulis proyek. Kata keutamaan dan padanannya (keutamaan, pahala, ganjaran, balasan, dihapus, diampuni, dijaga, dilindungi, dan seterusnya) ditolak pada judul, keadaan, arti, glos dan catatan. Daftar ini hanya pengaman untuk kata yang jelas; tinjauan ustadz tetap pemeriksaan utama.
5. Tautan ke keluarga akar hanya untuk slug yang ada, dengan akar dan lema cabang yang cocok. Akar yang direncanakan DZ-03 tetapi belum ada ditandai `rootPending` dan tampil sebagai “menunggu DZ-03”; ini tidak membuat pemeriksa gagal. Setelah keluarganya ada, ganti `pending(...)` menjadi `fam(...)`. Akar yang diperselisihkan (mis. إِلَٰه) tidak diberi akar.
6. Build `/doa/` berhenti bila ada bacaan yang tidak cocok dengan sumbernya.
7. Teks Indonesia yang memuat huruf Arab dirender dengan `MixedText` (`lang="ar" dir="rtl"`), dan e2e memeriksa tidak ada teks Arab di luar `[lang="ar"]`.

Butir yang menunggu ustadz tersimpan di bidang `ustadz` pada entri dan ditampilkan di `/doa/` bagian “Untuk ustadz”.

Batas pemeriksa: ia tidak membedakan sabda Nabi dari keterangan perawi dalam matan yang sama (mis. rumusan أَسْتَغْفِرُ اللَّهَ pada Muslim 591 adalah penjelasan perawi; hal itu dicatat di entrinya).

## Sumber dan lisensi

- `hadith-api-arabic` (Unlicense, snapshot `df57907be35291c91ad6a6691180e22ca9920784`) kini `verbatim` dengan `path`, terbatas pada hadits yang dikutip. README ada di folder itu.
- `hisn-al-muslim-index`: `reference-only`. Hanya membantu menemukan hadits; tidak ada teks, penomoran, terjemahan atau komentarnya yang disalin.

## Catatan untuk ustadz

- Hadits yang matannya dipakai tetapi sumber datanya tidak mencatat derajat: daftar otomatis di bagian “Untuk ustadz” pada `/doa/`.
- Pengelompokan ke pagi dan petang mengikuti rencana proyek; redaksi sayyidul istighfar di Bukhari 6306 menyebut siang dan malam.
- Istighfar sesudah shalat: hadits (Muslim 591) hanya menyebut Nabi beristighfar tiga kali; rumusan أَسْتَغْفِرُ اللَّهَ adalah penjelasan perawi.
- Abu Dawud 5082 menyebut al-Ikhlas dan al-Mu‘awwidzatain tiga kali pada sore dan pagi; apakah al-Mu‘awwidzatain berarti al-Falaq dan an-Nas, serta tashih bila surah ditampilkan, menunggu ustadz. Abu Dawud 1523 tidak menyebut nama surah.
- Doa kendaraan: kutipan QS 43:13–14 dan penampilannya tanpa terjemahan ayat.
- Doa makan bila lupa di awal (Abu Dawud 3767) dan doa hujan (Bukhari 1032) memuat lafaz yang lebih sedikit daripada yang lazim dikenal; entri hanya memuat lafaz hadits.
- Arti الْخُبُثِ dan الْخَبَائِثِ (Bukhari 142), الْجَدّ dan cara membaca مِنْكَ (Bukhari 844), tiga sifat pada doa sesudah makan (Bukhari 5458), dan apakah السَّلاَم di sini nama Allah (Muslim 591) tidak diputuskan.
- Muslim 2723: bagian tambahan memiliki jalur periwayatan berbeda; statusnya menunggu ustadz.
- Judul “Lā ilāha illallāh sesudah shalat” menggantikan istilah tahlil yang belum bersumber.
- Tautan sunnah.com untuk nomor Muslim bersub-nomor (mis. 713.01 menjadi 713a) berasal dari penomoran hadith-api dan belum dicek otomatis karena sunnah.com menolak permintaan otomatis; periksa saat tinjauan.
- Pemeriksaan bahasa oleh Sonnet (tanpa Fable) mengoreksi akar قُوَّة (`قوي`), terjemahan tahlil, doa menjenguk orang sakit dan beberapa catatan; Lane belum dibuka dan Wiktionary hanya sebagian karena pembatasan laju.
- Kata `أَعُوذُ`, `سُبْحَانَ`, `بَرَكَ` belum punya keluarga akar (DZ-03).

## Belum dikerjakan

- Progres soal DZ-05 tidak disimpan (soal tidak diberi `lessonId`, revisi isi dan bukti kompetensi); sama seperti latihan tasyahud. Perlu keputusan tentang kompetensi.
- `docs/plans/IMPLEMENTATION_STATUS.md` dan `implementation-status.json` masih menandai doa-dzikir sebagai planned; pembaruan diserahkan ke sesi utama.
- Dzikir pagi dan petang baru memuat pilihan yang dalilnya dapat diperiksa.
- Tinjauan ustadz satu kali di akhir jalur ([D-9](../decisions/0004-content-decisions.md)).
