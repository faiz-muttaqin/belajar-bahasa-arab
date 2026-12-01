# G-06: audit kaidah terkait, hafalan dan latihan menyusun

Tanggal: 1 Desember 2026. Issue: [#19](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/19). Status semua materi: `draft`. Pemeriksaan ini dilakukan oleh model Fable, bukan tinjauan ustadz (ADR-004 D-9).

## Cakupan

- `src/lib/content/kaidah-composition.ts`: 8 soal susun (frasa, kalimat, klausa) dan 3 langkah paragraf. Tidak ada teks Arab baru; tiap soal menunjuk contoh yang sudah ada di G-03, G-04 atau G-05 lewat ID aturan dan ID contoh.
- `src/lib/content/kaidah-competencies.ts`: pemetaan 63 kaidah ke kompetensi RM-02 (asumsi penyusunan).
- `src/lib/content/kaidah-registry.ts`: pencocokan kosakata lewat ejaan.
- Teks Indonesia pada halaman `/kaidah/daftar/` dan `/kaidah/komposisi/`.

## Putaran 1

27 butir. Yang diterapkan:

- Soal klausa bersyarat dan klausa urutan tidak menyebut "sesuai arti", sehingga urutan lain yang sah terbaca salah. Instruksi diperbaiki dan istilah disamakan dengan kaidah sumber (fi‘l asy-syarṭ, jawāb asy-syarṭ).
- Alasan na‘at menyatakan kesamaan gender dan jumlah secara mutlak; diganti dengan rumusan yang memuat pengecualian dan hanya menyebut yang berlaku pada contoh.
- Alasan iḍāfah menyebut "tidak memakai الْ", yang tidak ada di kaidah sumber; dihapus. Alasan khabar muqaddam disusun ulang. "mubtada’" ditulis dengan hamzah.
- Umpan balik soal susun menyatakan "Belum tepat", padahal beberapa urutan lain sah dalam teks sungguhan; diganti "Belum sesuai dengan peran yang diminta".
- Pemetaan kompetensi terlalu longgar untuk empat kaidah G-05 (adjuncts, istitsnā’, tamyīz bilangan, ḥāl), `g03.zharf-makan-zaman`, `g04.la-jins`, dan CR-03 tidak konsisten. Diperbaiki; CB-15 dikeluarkan dari kompetensi yang memunculkan tautan tabel 22 wazan.
- Pencocokan kosakata: `مَا` dan `لَا` menampilkan makna kamus yang salah pada kaidah negasi dan larangan; kata berhuruf syamsiyah (الطَّالِبُ) tidak pernah cocok. Diperbaiki dengan daftar partikel kontekstual, penimpaan per kaidah, dan pembuangan shadda setelah artikel.

Tidak diubah: kapitalisasi makna pada data kosakata (di luar lingkup).

## Putaran 2

11 temuan baru; semua butir putaran 1 dinyatakan selesai. Diterapkan: judul pembahasan "Susunan yang diminta"; redaksi kalimat tingkat bukti; shadda akhir pada kata seperti كُرْسِيٌّ; kompetensi `g03.kata-mabni`, `g04.negation`, `g04.la-nahiyah`, `g05.conditions` dan beberapa baris G-01, G-02, G-03, G-05; kunci eksplisit makna `لَا` pada `g04.negation`; pembuangan alif khanjariyah pada kunci ejaan; istilah "mode hafalan" disamakan.

Dua butir putaran 2 tidak dikerjakan di PR ini:

- **Butir 11**, contoh sumber G-04 `لَمْ يَكْتُبْ الطَّالِبُ` dan `هَلْ الْكِتَابُ` mempertemukan dua sukun; bacaan baku `يَكْتُبِ الطَّالِبُ` dan `هَلِ الْكِتَابُ`. Ini ada di contoh yang sudah dipublikasikan G-04, bukan materi baru G-06. Perlu keputusan terpisah.
- Penyamaan penulisan "mubtada" di kaidah sumber G-01 dan G-04 (tanpa hamzah) dengan "mubtada’".

Setelah perbaikan putaran 2 tidak dilakukan putaran ketiga; perubahannya diperiksa lewat uji unit (63 kaidah, pemetaan, pencocokan kosakata, soal susun) dan e2e.

## Batas klaim

- Pemetaan kaidah ke kompetensi dan pemilihan pelajaran untuk bukti adalah asumsi penyusunan, belum ditinjau pengajar.
- Kosakata pada contoh dicocokkan lewat ejaan, bukan makna. Satu partikel kontekstual diperlakukan khusus; kata lain bisa saja memiliki makna berbeda dari entri kosakata pada konteks tertentu.
- Soal susun memeriksa urutan yang diminta peran kata, bukan semua urutan yang sah dalam bahasa Arab.
- Tidak ada klaim efektivitas; uji dengan pembelajar belum dilakukan.
