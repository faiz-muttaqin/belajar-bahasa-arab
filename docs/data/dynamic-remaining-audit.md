# Audit D-05 (sisa): jamak benda, ‘aṭf dari tabel, aksesibilitas otomatis

**Tanggal:** 8 Desember 2026 · **Status:** semua bingkai berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran, di bawah) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit bingkai tashrif](dynamic-paradigm-frames-audit.md) dan [audit tashrif dinamis](dynamic-example-paradigm-audit.md); tracking [issue #24](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/24).

## Apa yang berubah

- **Jamak benda (G-04, kartu `nominal-simple` dan keluarganya):** lima bingkai mubtada jamak dengan khabar feminin tunggal (`pl-houses`, `pl-schools`, `pl-letters`, `pl-universities`, `pl-cars`). Jamak berasal dari field `msa.plural` entri kosakata (bentuk tercatat); bentuk ber-ال dan marfū‘ adalah variasi penulis (`authored-variant`) yang menyebut bentuk asalnya, dan validator memeriksa bahwa bentuk asal itu tercatat (`frameVariantProblems`). Khabar adalah bentuk feminin tercatat (`msa.feminine`). Jamak orang tidak ditawarkan karena belum ada jamak sifat tercatat; mutsanna tidak tercatat sama sekali, jadi `gap-dual-subject` tetap nonaktif dengan alasannya.
- **‘Aṭf dari tabel (G-05):** `pd-athaf-sell-find` dan `pd-athaf-build-read` (dua tindakan dengan pelaku sama; `وَ` menyatu dengan fi‘il kedua sebagai satu token, termasuk `وَوَجَدَ`) dan `pd-then-sit-absent` (`ثُمَّ` dengan fi‘il ajwaf). `paradigmCell` menerima huruf sambung; atestasi memeriksa ejaan `وَ` + sel dan kata dasar token sambung.
- **Validasi makna pada klausa ‘aṭf:** objek dan pelaku tiap fi‘il diperiksa dengan sifat makna yang sama seperti kartu tashrif (`semantic-meaning`); isim `curr-muallim` ditambahkan ke daftar sifat makna.
- **Sumber:** token isim yang tidak ada di tabel sumber lama memakai sumber entri kosakata sendiri (`sourcesFor`); jamak kosakata tercatat termasuk bentuk teratestasi.
- **Aksesibilitas (otomatis):** `tests/e2e/dynamic-a11y.e2e.ts` memeriksa nama aksesibel semua kontrol, bahasa (`lang="ar"`) untuk setiap teks Arab, wilayah `aria-live`, alasan untuk setiap opsi nonaktif, urutan Tab, fokus di dalam dialog dan kembalinya fokus. Temuan yang diperbaiki: pemilih kartu G-01/G-03/G-04/G-05 kini memakai `MixedText` untuk penjelasan, alasan, glos dan asal bentuk (Arab di dalam teks Indonesia tadinya tanpa `lang`), dan tautan sumber di kartu tashrif memberi `lang="ar"` pada judul halaman Arab.
- **Kasus lintas:** uji unit baru memeriksa semua kombinasi fi‘il × aktif/pasif × waktu × ḍamīr (lebih dari 400): token cetak sama dengan sel (atau ejaan penghubungnya), dan jenis, jumlah dan orang sel sama dengan data ḍamīr dan dengan subjek terjemahan.

## Daftar bingkai

| ID                    | Kartu · pola                                  | Arab                           | Terjemahan                                          |
| --------------------- | --------------------------------------------- | ------------------------------ | --------------------------------------------------- |
| `pl-houses`           | G-04 · mubtada jamak + khabar feminin tunggal | الْبُيُوتُ كَبِيرَةٌ                   | Rumah-rumah itu besar.                              |
| `pl-schools`          | G-04 · mubtada jamak + khabar feminin tunggal | الْمَدَارِسُ جَدِيدَةٌ                  | Sekolah-sekolah itu baru.                           |
| `pl-letters`          | G-04 · mubtada jamak + khabar feminin tunggal | الرَّسَائِلُ صَغِيرَةٌ                  | Surat-surat itu kecil.                              |
| `pl-universities`     | G-04 · mubtada jamak + khabar feminin tunggal | الْجَامِعَاتُ كَبِيرَةٌ                 | Universitas-universitas itu besar.                  |
| `pl-cars`             | G-04 · mubtada jamak + khabar feminin tunggal | السَّيَّارَاتُ جَمِيلَةٌ                 | Mobil-mobil itu indah.                              |
| `pd-athaf-sell-find`  | G-05 · ‘aṭf dua tindakan                      | بَاعَ الطَّالِبُ الْكِتَابَ وَوَجَدَ الرِّسَالَةَ | Murid itu menjual buku itu dan menemukan surat itu. |
| `pd-athaf-build-read` | G-05 · ‘aṭf dua tindakan                      | بَنَى الْأُسْتَاذُ الْبَيْتَ وَقَرَأَ الرِّسَالَةَ | Guru itu membangun rumah itu dan membaca surat itu. |
| `pd-then-sit-absent`  | G-05 · ‘aṭf dengan ثُمَّ                         | جَلَسَ الطَّالِبُ ثُمَّ غَابَ              | Murid itu duduk, kemudian menghilang.               |

## Batas dan hal yang tidak dilakukan

- Dual (mutsanna) dan jamak orang tidak ditambah karena bentuknya (dan jamak sifat) tidak tercatat di data proyek. Membuka itu memerlukan sumber tercatat baru (misalnya tabel deklinasi Wiktionary yang diekstrak seperti tabel konjugasi) dan tinjauan bahasa.
- Kartu G-05 lain (mawṣūl, sebab, kontras, ḥāl, istitsnā’, tamyīz, syarat nominal) tidak mendapat bingkai paradigma baru.
- Pemeriksaan aksesibilitas bersifat otomatis (struktur, nama, bahasa, fokus). Pembaca layar, ponsel nyata, kontras warna di perangkat dan gerak berkurang tetap pekerjaan manusia.
- Terjemahan memakai pola tetap; pasangan ‘aṭf adalah contoh susunan, bukan ungkapan baku.

## Pemeriksaan bahasa oleh Fable

Bahan pemeriksaan: delapan bingkai di atas dengan token, glos, peran, asal bentuk, terjemahan dan penjelasan.

**Putaran 1.** Tidak ada kesalahan Arab (jamak baku dan bentuk marfū‘ ber-ال yang benar, kesesuaian khabar, kasus, `وَوَجَدَ` dan `وَقَرَأَ` benar). Temuan:

- **Terlalu umum:** kalimat "jamak benda tak berakal memakai khabar feminin tunggal, bukan bentuk jamak sifat" memperlakukan bentuk yang belum dikurasi sebagai salah (jamak sifat juga sah dalam bahasa Arab). Ditulis ulang: lazimnya memakai khabar feminin tunggal dalam bahasa Arab baku modern; itulah pola yang dilatih di sini.
- Label "fā‘il tersirat هُوَ" berada pada slot objek, padahal ḍamīr itu ada di dalam fi‘il: dipindahkan ke label fi‘il kedua; slot objek menjadi "Objek tindakan kedua".
- "satu token" adalah istilah alat: `وَوَجَدَ` dijelaskan sebagai dua kata yang ditulis rapat (`وَ` huruf ‘aṭf dan `وَجَدَ`).
- `pd-then-sit-absent`: "duduk, kemudian absen" janggal dalam bahasa Indonesia; penjelasan `ثُمَّ` (urutan dengan jeda) dibedakan dari `وَ`.
- Catatan kecil: "tetap nakirah" menjadi "di sini nakirah"; `pl-cars` mendapat catatan jamak muannats sālim; `pl-schools` dan `pl-letters` mendapat catatan isim mamnū‘ min aṣ-ṣarf.

**Putaran 2.** Semua perbaikan putaran 1 benar; tidak ada kesalahan Arab, kesesuaian atau kasus. Temuan baru (1 menyesatkan, beberapa catatan kecil), semuanya diperbaiki:

- "ditulis bersambung" untuk `وَوَجَدَ` (wāw tidak menyambung ke huruf sesudahnya): menjadi "ditulis tanpa spasi"; label "وَ melekat (tanpa spasi) pada fi‘il kedua".
- "ḍamma biasa" pada isim mamnū‘ min aṣ-ṣarf menyiratkan ḍamma berbeda: diganti "ḍammanya tetap tunggal, dengan atau tanpa ال" dan contoh tanpa tanwin.
- Kalimat "Ini jamak muannats sālim" terbaca menyebut khabar: diganti nama isimnya ("الْجَامِعَاتُ adalah jamak muannats sālim ... bentuk nakirahnya جَامِعَاتٌ (bertanwin)"); "Jamak benda tak berakal"; glos `غَابَ` menjadi "telah menghilang" dengan terjemahan "kemudian menghilang".

Dipertahankan: glos māḍī memakai "telah" sedangkan terjemahan lepas tanpa "telah" (konvensi kartu G-04/G-05 yang ada); `قَرَأَ` tanpa label kelas karena mahmūz al-lām termasuk ṣaḥīḥ.

**Keterbatasan:** perbaikan putaran 2 diperiksa oleh uji unit dan E2E, bukan putaran Fable ketiga. Fable adalah model bahasa, bukan penutur atau guru bahasa Arab; hasilnya pemeriksaan bahasa tahap awal, bukan tashih.

## Uji

- Unit: `plural-frames.spec.ts`, penambahan `paradigm-frames.spec.ts` (klitik dan sel, makna klausa), `paradigm-example.spec.ts` (semua kombinasi), dan pembaruan `sentence-clause-frames.spec.ts`.
- E2E: `dynamic-remaining.e2e.ts` (jamak benda, ‘aṭf dan ثُمَّ, pilihan tersimpan dan Reset, lebar 375 px, tanpa JavaScript), `dynamic-a11y.e2e.ts`.

Hijau pada uji berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker tidak diubah menjadi `linguist-reviewed`.
