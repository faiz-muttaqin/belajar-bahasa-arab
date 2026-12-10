# Doa harian dan dzikir berdalil

DZ-01, DZ-02, DZ-04 dan DZ-05 dari [rencana doa dan dzikir](../plans/doa-dzikir.md). Semua bacaan berstatus **draf bersumber** dan menunggu tinjauan ustadz ([ADR-004 D-9](../decisions/0004-content-decisions.md)). Tanpa audio.

## Apa yang ada

| Bagian             | Lokasi                                                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kontrak dan aturan | `src/lib/domain/dalil/types.ts`, `validate.ts` (uji: `validate.spec.ts`)                                                                  |
| Isi (33 bacaan)    | `src/lib/content/doa-dzikir.ts`; pemeriksa: `doa-dzikir-check.ts` (hanya sisi server dan uji)                                             |
| Teks sumber        | `data/third-party/hadith-api/hadith.json`, `data/third-party/tanzil/quran.json`; dibuat ulang dengan `bun scripts/build-dalil-sources.ts` |
| Halaman            | `/doa/` (daftar, dalil, derajat menurut sumber, rincian kata) dan `/doa/latihan/` (DZ-05, delapan soal makna)                             |
| Uji                | unit: `validate.spec.ts`, `doa-dzikir.spec.ts`, `doa-practice.spec.ts`; e2e: `tests/e2e/doa.e2e.ts` (tanpa JS, 375 px)                    |

## Aturan yang diterapkan oleh pemeriksa (gagal tertutup)

1. Setiap bacaan punya dalil: ayat Tanzil (surah dan rentang) atau hadits hadith-api (kitab dan nomor seperti di sunnah.com; untuk Muslim memakai `arabicnumber`).
2. Teks Arab hadits adalah potongan persis dari matan sumber (setelah normalisasi spasi); teks Al-Qur’an sama persis dengan rentang ayat Tanzil (basmala di ayat 1 hanya dibuang saat membandingkan). Hadits berperan `konteks` hanya menyebut kapan bacaan dibaca dan tidak dihitung sebagai sumber teks.
3. Derajat hadits **tidak** ditulis di isi. Halaman membacanya dari data sumber: Abu Dawud mencatat penilai dan derajat; Bukhari dan Muslim tidak mencatat derajat di data ini, sehingga ditulis “derajat belum dicatat” dan masuk daftar untuk ustadz.
4. Arti, rincian kata dan catatan ditulis proyek. Kata yang menyebut keutamaan (keutamaan, pahala, fadilah, dijamin, surga, diampuni dosa) ditolak.
5. Tautan ke keluarga akar hanya untuk slug yang ada, dengan akar dan lema cabang yang cocok. Akar yang direncanakan DZ-03 tetapi belum ada ditandai `rootPending` dan tampil sebagai “menunggu DZ-03”; ini tidak membuat pemeriksa gagal, sehingga DZ-03 dapat masuk tanpa mematahkan halaman. Setelah keluarganya ada, ganti `pending(...)` menjadi `fam(...)` di `doa-dzikir.ts`.
6. Build `/doa/` berhenti bila ada bacaan yang tidak cocok dengan sumbernya.

## Sumber dan lisensi

- `hadith-api-arabic` (Unlicense, snapshot `df57907be35291c91ad6a6691180e22ca9920784`) dan `tanzil-uthmani` (CC BY 3.0) kini `verbatim` dengan `path`, terbatas pada hadits dan ayat yang dikutip. README di tiap folder; pemberitahuan hak cipta Tanzil disimpan di `quran.json` dan halaman menautkan tanzil.net.
- `hisn-al-muslim-index`: `reference-only`. Hanya membantu menemukan hadits; tidak ada teks, penomoran, terjemahan atau komentarnya yang disalin.

## Catatan untuk ustadz

- Hadits yang matannya dipakai tetapi sumber datanya tidak mencatat derajat: daftar otomatis di bagian “Untuk ustadz” pada `/doa/`.
- Pengelompokan ke pagi dan petang mengikuti rencana proyek; redaksi sayyidul istighfar di Bukhari 6306 menyebut siang dan malam.
- Istighfar sesudah shalat: hadits (Muslim 591) hanya menyebut Nabi beristighfar tiga kali; rumusan أَسْتَغْفِرُ اللَّهَ adalah penjelasan perawi. Catatan ini ada di entri.
- Doa makan bila lupa di awal (Abu Dawud 3767) dan doa hujan (Bukhari 1032) memuat lafaz yang lebih sedikit daripada yang lazim dikenal; entri hanya memuat lafaz hadits.
- Arti الْخُبُثِ dan الْخَبَائِثِ (Bukhari 142), الْجَدّ (Bukhari 844) dan tiga sifat pada doa sesudah makan (Bukhari 5458) tidak diputuskan di sini.
- Surah al-Ikhlas masuk dzikir pagi-petang (disebut di Abu Dawud 5082). Abu Dawud 1523 hanya menyebut بِالْمُعَوِّذَاتِ sesudah shalat tanpa menyebut nama surah, jadi al-Ikhlas tidak ditempatkan sesudah shalat; al-Falaq dan an-Nas ditempatkan di keduanya.
- Pemeriksaan bahasa oleh Sonnet (tanpa Fable) mengoreksi akar قُوَّة (`قوي`), terjemahan tahlil, doa menjenguk orang sakit dan beberapa catatan. Hal yang tetap menunggu ustadz: cara membaca مِنْكَ pada tahlil, tafsir غَاسِق dan ٱلصَّمَدُ, apakah السَّلاَم di sini nama Allah, status tambahan pada Muslim 2723, dan kata keterangan arti.
- Pemeriksaan itu belum membuka Lane (hanya akar keluarga yang sudah bersumber Lane) dan Wiktionary hanya sebagian karena pembatasan laju.
- Kata `أَعُوذُ`, `سُبْحَانَ`, `بَرَكَ` belum punya keluarga akar (DZ-03).

## Belum dikerjakan

- Progres soal DZ-05 tidak disimpan (soal tidak diberi `lessonId`, revisi isi dan bukti kompetensi); sama seperti latihan tasyahud. Perlu keputusan tentang kompetensi sebelum dihubungkan.
- Dzikir pagi dan petang baru memuat pilihan yang dalilnya dapat diperiksa; belum ada versi lengkap.
- Tinjauan ustadz satu kali di akhir jalur ([D-9](../decisions/0004-content-decisions.md)).
