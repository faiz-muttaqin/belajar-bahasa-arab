# Audit klaim kosakata MSA (LM-02) — 4 Desember 2026

**Cakupan:** semua 223 entri `msaVocabulary` (issue #13). **Hasil:** 220 entri punya bukti per kolom; 54 entri lolos ke `research_verified`; 166 tetap `partial`; 3 entri tanpa klaim yang didukung. Semua entri tetap `draft` dan belum ditinjau pengajar (ADR-005: `research_verified` bukan `human_approved`).

## Metode

1. **Dua sumber hulu independen per kolom yang ditampilkan** (ADR-005, amandemen 1 Desember 2026):
   - English Wiktionary, bagian `==Arabic==` saja (CC BY-SA 4.0 / GFDL). Kaikki dihitung sebagai sumber yang sama.
   - Wikidata Lexemes (CC0), hanya leksem berbahasa Arab (Q13955) dengan lema berharakat yang cocok.
     Almaany menolak akses otomatis (403) dan Arabic Ontology Birzeit terhalang Cloudflare, jadi tidak dipakai. Living Arabic tidak dipakai karena glosnya tampak berasal dari Hans Wehr, yang juga menjadi dasar banyak entri Wiktionary; keduanya tidak bisa dianggap independen.
2. **Pengumpulan:** satu agen per enam entri mengambil wikitext Wiktionary lewat MediaWiki API dan JSON leksem Wikidata, lalu mencatat satu klaim per kolom per sumber dengan hasil `supports`, `conflicts` atau `not_found`, beserta catatan apa yang terlihat di sumber.
3. **Verifikasi independen (Claude Fable):** agen kedua mengambil ulang sumber yang sama dan menilai setiap klaim (`confirmed`, `refuted`, `unclear`), memeriksa apakah arti Indonesia cocok dengan arti yang tercatat, dan mencatat masalah data. Klaim `unclear` dibuang; klaim `refuted` memakai hasil dari verifikator.
4. **Aturan promosi:** setiap kolom wajib punya dukungan dari kedua sumber, tanpa pertentangan yang terkonfirmasi, tanpa masalah glos, dan entri tidak diubah setelah diaudit. 62 entri memenuhi aturan ini.
5. **Pemeriksaan tolak-ulang (Fable):** 62 calon diperiksa lagi oleh agen yang diminta mencari alasan menolak. Syarat tambahannya: setiap bagian glos Indonesia yang dipisah koma harus didukung kedua sumber, arti yang cocok tidak berlabel kolokial, dialek, klasik atau arkais, dan rumusan keagamaan masuk gerbang ustadz. **54 lolos, 8 ditolak.**

Semua tahap dikerjakan model. Ini verifikasi riset menurut ADR-005, bukan tinjauan pengajar.

## Angka

| Ukuran                          | Jumlah                                                       |
| ------------------------------- | ------------------------------------------------------------ |
| Klaim tercatat                  | 1.978 (1.687 mendukung, 7 bertentangan, 284 tidak ditemukan) |
| Klaim yang dikirim ke situs     | 1.694 (`not_found` hanya di arsip)                           |
| Entri tanpa leksem Wikidata     | 32 (sebagian besar serapan dan ungkapan)                     |
| Entri `research_verified`       | 54                                                           |
| Entri `partial`                 | 166                                                          |
| Entri tanpa klaim yang didukung | 3 (مَوْقِع إِلِكْتْرُونِيّ, بَرِيد إِلِكْتْرُونِيّ, لَوْ سَمَحْتَ)                    |

Alasan terbanyak sebuah entri tetap `partial`: kolom arti hanya punya satu saksi (138 entri), karena banyak leksem Wikidata hanya memuat bentuk tanpa arti. Berikutnya register (31), lema (29) dan kelas kata (28) dengan satu saksi, umumnya karena leksemnya tidak ada.

## Ditolak pada pemeriksaan tolak-ulang

Glos tidak diubah; entri tetap `partial` dan saran disimpan untuk keputusan pemilik.

| Entri        | Alasan                                                                     | Saran glos             |
| ------------ | -------------------------------------------------------------------------- | ---------------------- |
| شَخْص          | "individu" hanya di Wiktionary                                             | orang                  |
| بِنْت          | "anak perempuan" juga berarti "girl", yang berlabel kolokial di Wiktionary | anak perempuan (putri) |
| أُسْتَاذ        | "sapaan hormat" hanya di Wiktionary                                        | guru, pengajar         |
| طَالِب         | "mahasiswa" penyempitan dari "student"                                     | pelajar                |
| طَرِيق         | "rute" tidak tercatat                                                      | jalan                  |
| صُورَة         | "foto" tidak ada di Wikidata                                               | gambar                 |
| اِقْتِصَاد       | Wikidata hanya "ilmu ekonomi"                                              | ilmu ekonomi           |
| السَّلَامُ عَلَيْكُمْ | rumusan salam keagamaan, masuk gerbang ustadz                              | —                      |

## Perubahan data yang diterapkan

Atas temuan verifikator dan sesuai sumber. Kesembilan entri ini tetap `partial` karena berubah setelah diaudit.

| Entri         | Sebelum                            | Sesudah                                     |
| ------------- | ---------------------------------- | ------------------------------------------- |
| مَحَطَّة          | stasiun, terminal                  | stasiun                                     |
| ثَوْب           | pakaian, jubah                     | pakaian, baju                               |
| قِطَار          | kereta                             | kereta api                                  |
| مَسَاء          | sore, malam hari                   | sore, petang                                |
| نِهَايَة         | akhir, penutup                     | akhir, ujung                                |
| ضَرُورِيّ         | perlu, mendesak                    | perlu, sangat penting                       |
| مِنْ فَضْلِكَ       | tolong, silakan (kepada laki-laki) | tolong (kepada laki-laki)                   |
| مَوْقِع إِلِكْتْرُونِيّ | harakat إِلِكْتُرُونِيّ                   | إِلِكْتْرُونِيّ (sukun pada ت, seperti Wiktionary) |
| بَرِيد إِلِكْتْرُونِيّ | harakat إِلِكْتُرُونِيّ                   | إِلِكْتْرُونِيّ                                    |

## Temuan yang dicatat, belum diubah

- **وَلَد "anak laki-laki":** di Wiktionary arti "boy/son" berlabel kolokial; arti bakunya "anak" tanpa jenis kelamin, dan Wikidata hanya "child". Entri ini dipakai di bingkai kalimat D-05, jadi glosnya menunggu keputusan pemilik.
- **خَاطِئ "keliru, salah":** kedua sumber hanya mencatat "berdosa, bersalah". Arti "tidak benar" perlu sumber lain.
- **لَوْ سَمَحْتَ:** Wiktionary hanya mencatatnya sebagai frasa dialek; register MSA belum terbukti.
- **تَقْنِيَّة "teknologi, teknik":** "teknologi" tercatat untuk ejaan تِقْنِيَّة (kasrah); untuk تَقْنِيَّة hanya "teknik".
- **Pertentangan kelas kata di Wikidata:** يَا (interjeksi), رَقْمِيّ (nomina), مَرِيض (adjektiva), مِنْ فَضْلِكَ (Wiktionary: adverbia).
- **Jamak:** خِدْمَة (Wikidata خَدَمَات, Wiktionary خِدْمَات), تَذْكِرَة (Wikidata hanya تَذْكِرَات).
- **إِنْتَرْنِت:** bentuk utama Wiktionary إِنْتَرْنَت dan lazim dengan al-.

## Arsip dan kode

- Arsip lengkap (semua klaim termasuk `not_found`, catatan peneliti, penilaian verifikator dan pemeriksaan tolak-ulang): [`data/research/msa-claim-audit-2026-12-04.json`](../../data/research/msa-claim-audit-2026-12-04.json).
- Data yang dikirim ke situs: `src/lib/content/msa-claim-audits.ts`, dipasang di `msaVocabulary` oleh `withClaimAudit` di `src/lib/content/msa-vocabulary.ts`. Halaman entri spesifik menjadi sumber pertama.
- Tidak ada teks kamus yang disalin; setiap klaim adalah kalimat Indonesia buatan proyek.

## Celah

- Untuk 138 entri, arti hanya punya satu saksi. Saksi kedua bisa datang dari sumber modern yang bisa diakses dan independen dari Wehr, atau dari Lane untuk kata yang maknanya tidak berubah. Ini dikerjakan di putaran berikutnya.
- Contoh frasa buatan proyek (مَدِينَةٌ كَبِيرَةٌ, كِتَابٌ جَدِيدٌ) tidak bisa divalidasi oleh kamus; perlu bab tata bahasa untuk kesesuaian na‘at–man‘ut.
- Pemeriksaan dilakukan model. Tinjauan klaim oleh manusia tetap diperlukan sebelum `human_approved`.
