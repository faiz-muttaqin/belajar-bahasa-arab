# KB-04: perluasan contoh G-01 sampai G-05

**Tanggal:** 10 Desember 2026 · **Status:** semua contoh baru berstatus `draft`. Pemeriksaan bahasa memakai Sonnet terhadap sumber yang ada di repositori (lihat bagian "Pemeriksaan bahasa"); itu bukan tinjauan guru bahasa Arab dan belum tashih. Tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Rencana: [kurikulum berjenjang](../plans/kurikulum-berjenjang.md) (PR #123, KB-04); riset: [kurikulum madrasah, perguruan tinggi dan pesantren](../research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md) bagian 2 dan 3.

## Apa yang berubah

Pola kalimat dan tema diambil dari urutan kelas dan titik cek riset (bagian 3.2 dan 3.3), lalu setiap kalimat ditulis sendiri dengan kosakata yang sudah ada di data proyek. Tidak ada kalimat, bacaan atau latihan yang disalin dari buku penerbit atau Kemenag (lihat bagian 5 riset).

Kaidah yang contohnya paling sedikit mendapat tambahan. Jumlah contoh per kaidah (kaidah lain tidak diubah):

| Kaidah                        | Sebelum | Sesudah | Lokasi kode                         |
| ----------------------------- | ------- | ------- | ----------------------------------- |
| G-01 na‘at dan man‘ūt         | 2       | 4       | `src/lib/content/grammar-rules.ts`  |
| G-01 mubtada dan khabar       | 2       | 4       | `src/lib/content/grammar-rules.ts`  |
| G-01 iḍāfah                   | 2       | 4       | `src/lib/content/grammar-rules.ts`  |
| G-03 ma‘rifah dan nakirah     | 2       | 4       | `src/lib/content/phrase-rules.ts`   |
| G-04 jumlah fi‘liyyah         | 2       | 4       | `src/lib/content/sentence-rules.ts` |
| G-04 kalimat tanya dengan hal | 2       | 4       | `src/lib/content/sentence-rules.ts` |
| G-05 sebab dan akibat         | 2       | 4       | `src/lib/content/clause-rules.ts`   |
| G-05 kontras dengan lākinna   | 2       | 4       | `src/lib/content/clause-rules.ts`   |

Angka per kaidah di atas dibaca dari array `examples` di kode; kaidah lain (G-03 lainnya, G-04 lainnya dan G-05 lainnya) tidak diubah.

Untuk G-04 dan G-05, setiap contoh baru juga mendapat:

- **Bingkai (frame) asli** di `sentence-frames.ts` atau `clause-frames.ts` dengan keluarga yang sudah ada (`s-verbal`, `s-question`, `c-reason-anna`, `c-contrast-noun`), sehingga kartu tetap bisa diganti kata dan lolos `assessFrame`. Tidak ada bingkai pengganti baru.
- **Anotasi VP-01** (peran tiap kata) di `sentence-annotations.ts` atau `clause-annotations.ts`, dengan sumber dan tautan kaidah yang sama dengan contohnya.

## Contoh baru

| ID contoh               | Kaidah · pola              | Arab (token dipisah spasi)     | Terjemahan                                   | Jenjang usulan |
| ----------------------- | -------------------------- | ------------------------------ | -------------------------------------------- | -------------- |
| `sifat-rumah`           | G-01 na‘at · frasa nakirah | بَيْتٌ جَمِيلٌ                       | Sebuah rumah indah.                          | L2             |
| `sifat-meja`            | G-01 na‘at · feminin       | طَاوِلَةٌ جَدِيدَةٌ                    | Sebuah meja baru.                            | L2             |
| `khabar-rumah`          | G-01 khabar · ma‘rifah     | الْبَيْتُ كَبِيرٌ                     | Rumah itu besar.                             | L1             |
| `khabar-meja`           | G-01 khabar · feminin      | الطَّاوِلَةُ جَدِيدَةٌ                  | Meja itu baru.                               | L1             |
| `idafah-pintu-sekolah`  | G-01 iḍāfah                | بَابُ الْمَدْرَسَةِ                    | Pintu sekolah itu.                           | L2             |
| `idafah-buku-guru`      | G-01 iḍāfah                | كِتَابُ الْأُسْتَاذِ                   | Buku guru itu.                               | L2             |
| `indefinite-pen`        | G-03 nakirah               | قَلَمٌ                            | Sebuah pena.                                 | L1             |
| `definite-pen`          | G-03 ma‘rifah              | الْقَلَمُ                          | Pena itu.                                    | L1             |
| `verbal-open`           | G-04 fi‘il māḍī · VSO      | فَتَحَ الطَّالِبُ الْبَابَ               | Murid itu telah membuka pintu itu.           | L4             |
| `verbal-teacher-writes` | G-04 fi‘il muḍāri‘ · VSO   | يَكْتُبُ الْأُسْتَاذُ الدَّرْسَ             | Guru itu sedang menulis pelajaran itu.       | L4             |
| `question-nominal-door` | G-04 هَلْ · nominal          | هَلْ الْبَابُ مَفْتُوحٌ؟                | Apakah pintu itu terbuka?                    | L1             |
| `question-nominal-room` | G-04 هَلْ · nominal          | هَلْ الْغُرْفَةُ كَبِيرَةٌ؟               | Apakah ruangan itu besar?                    | L1             |
| `because-school-big`    | G-05 لِأَنَّ · nominal         | الطَّالِبُ فَرِحٌ لِأَنَّ الْمَدْرَسَةَ كَبِيرَةٌ   | Murid itu senang karena sekolah itu besar.   | L5             |
| `because-teacher-book`  | G-05 لِأَنَّ · nominal         | الْمُدَرِّسُ فَرِحٌ لِأَنَّ الْكِتَابَ جَدِيدٌ     | Guru itu senang karena buku itu baru.        | L5             |
| `but-room`              | G-05 لَكِنَّ · nominal         | الْغُرْفَةُ صَغِيرَةٌ لَكِنَّ الْمَدْرَسَةَ كَبِيرَةٌ | Ruangan itu kecil, tetapi sekolah itu besar. | L5             |
| `but-school-house`      | G-05 لَكِنَّ · nominal         | الْمَدْرَسَةُ صَغِيرَةٌ لَكِنَّ الْبَيْتَ كَبِيرٌ   | Sekolah itu kecil, tetapi rumah itu besar.   | L5             |

Catatan jenjang: lapisan L0 sampai L9 **belum ada di `main`** (KB-01 belum digabung). Karena itu jenjang di atas hanya usulan yang dicatat di sini, sesuai tabel 3.2 riset: na‘at dan iḍāfah di L2; kalimat nominal dan هَلْ di L1; ma‘rifah–nakirah di L1; fi‘il dan negasi di L4; kāna, inna dan لِأَنَّ/لَكِنَّ di L5. Bila KB-01 sudah masuk, tanda ini dipindah ke data jenjang.

## Sumber dan validator

- **Sumber per contoh:** setiap kaidah punya `sources` sendiri (Madinah Arabic, kitab yang dikutip di kaidah, atau Wiktionary sesuai kaidahnya). Contoh baru mewarisi sumber kaidah itu. Kata benda dan sifat yang punya entri kosakata memakai `lexemeSource` atau sumber entri (KAIKKI/Wiktionary); bentuk fi‘il memakai sel tabel tercatat (`paradigmCell`, dari `data/wiktionary/verb-paradigms.json`).
- **Validator yang ada dan dijalankan:** `validateGrammarRules`, `validatePhraseRules`, `validateSentenceRules`, `validateClauseRules`, `validateFrameRegistry` (G-04 dan G-05), `validateAnnotatedSentences` (VP-01) dan uji `dynamic-*`. Semuanya hijau.
- **Kosakata:** hanya kata yang sudah ada di data (`msa-*`, `curr-*`, dan kosakata harian). Tidak ada entri kosakata baru dan tidak ada bentuk baru di luar tabel tercatat.
- **Tidak ada perubahan** pada `src/lib/content/msa-*.ts`, data keluarga akar, berkas pelajaran baru, `data/sources/registry.json`, `IMPLEMENTATION_STATUS.md` atau `implementation-status.json`.

## Batas dan hal yang tidak dilakukan

- **G-02 (sharaf)** tidak memakai array `examples`: isinya tabel wazan dan pelajaran sharaf. Perluasannya mengikuti KB-05 dan KB-07, bukan KB-04.
- **G-06** adalah latihan dinamis dan kartu tashrif; bingkainya sudah diperluas (#113, #115, #117). Tidak ada tambahan pada KB-04.
- **Jamak dan dual** tidak ditambah: bentuknya belum tercatat untuk sebagian kata dan termasuk KB-05.
- **Terjemahan** memakai pola yang sama dengan kartu lain; ini bukan terjemahan semua konteks.
- Contoh tidak mengganti atau menghapus contoh lama. Contoh lama tetap dengan urutan dan id yang sama.

## Pemeriksaan bahasa

Pemeriksaan: satu putaran Sonnet terhadap sumber yang ada di repositori (`data/wiktionary/verb-paradigms.json`, `verbs-form-i.json`, `msa-claim-audits.ts`, `msa-vocabulary.ts`, data Lane di `data/third-party/lane/`). Sonnet tidak punya akses ke buku Madinah, Ājurrūmiyyah, atau Ryding, sehingga pemeriksaan itu tidak mencakup halaman buku tersebut. Hasilnya tidak diperiksa ulang oleh putaran kedua.

Temuan dan penanganannya:

- **Salah, diperbaiki:** `but-room` memakai glos "ruangannya" untuk الْغُرْفَةَ yang tidak memuat kata ganti; kini "ruangan itu" dan terjemahan "ruangan itu besar".
- **Menyesatkan, diperbaiki:** `verbal-teacher-writes` menulis "fi‘il tetap tunggal karena fā‘il-nya tunggal". Kini: fi‘il yang mendahului fā‘il tetap tunggal dan hanya menyesuaikan jenis.
- **Menyesatkan, diperbaiki:** `question-nominal-door` dan penjelasan هَلْ: kini menyebut alasan kasrah (hamzah waṣl pada الْـ gugur dan dua sukūn bertemu), tidak lagi "berkasrah karena bertemu الْـ".
- **Diperbaiki (tautan internal):** catatan yang menyebut id internal (`sifat-feminin`, `question-nominal`) kini merujuk contoh Arab yang dapat dilihat pelajar, termasuk `question-nominal-door`.
- **Diperbaiki (sumber):** `verbal-open` memakai الطَّالِبُ, bukan الْوَلَدُ. Entri `msa-walad` berlabel konflik (Wiktionary mencatat makna "boy" sebagai kolokial), sehingga tidak dipakai untuk kalimat MSA baru.
- **Diperbaiki (kontras):** `but-school-house` memakai صَغِيرَةٌ dan كَبِيرٌ, supaya dua informasi benar-benar berlawanan. Sebelumnya "baru" dan "besar" tidak berlawanan.
- **Diperbaiki:** "bermaskulin" menjadi "maskulin".
- **Diperbaiki (putaran kedua, peninjauan PR #126):** anotasi `because-teacher-book` kini menulis "keadaan guru", bukan "keadaan murid"; `question-nominal-school` yang menduplikasi bingkai `q-school` diganti `question-nominal-room` (هَلْ الْغُرْفَةُ كَبِيرَةٌ؟); `but-room` kini memakai ruangan kecil dan sekolah besar (pasangan rumah dan ruangan dihapus, karena ruangan yang lebih besar daripada rumahnya sendiri terbaca janggal); penjelasan `verbal-teacher-writes` menyebut "menulis" sebagai pembacaan lain dari muḍāri‘; penjelasan `khabar-rumah` dan dua contoh pena tidak lagi disalin dari kartu lain.
- **Belum diubah:** kartu G-01 dan G-03 yang masih statis (tanpa bingkai dinamis atau anotasi VP-01), serta dua contoh iḍāfah G-01 (`idafah-pintu-sekolah`, `idafah-buku-guru`) yang sama dengan frasa iḍāfah G-03. Dicatat untuk PR lanjutan.
- **Tidak diubah:** "sedang menulis" untuk يَكْتُبُ. Pola ini sudah dipakai di kartu lain, dan bentuk يَكْتُبُ sudah dipastikan dari sel tabel; kalimat "sedang" adalah salah satu pembacaan muḍāri‘.
- **Tidak diubah:** glos كَتَبَ "menulis" didukung Lane (root كتب), bukan ekstrak Form I; catatan itu hanya soal kutipan sumber.
- **Tidak diubah (di luar KB-04):** judul aturan G-05 "li’anna, bukan bisabab" (aturan yang sudah ada; `clause-rules.ts`). Usulan perbaikan dicatat untuk tinjauan ustadz, karena judulnya terbaca seolah بِسَبَبِ salah.
- **Dicatat untuk tinjauan ustadz:** beberapa kata (بَابٌ, غُرْفَةٌ, مُدَرِّسٌ, مَفْتُوحٌ, دَرْسٌ) tidak punya baris di `msa-claim-audits.ts`; sumbernya berasal dari daftar kosakata harian dan sumber umum. Kata فَرِحٌ tercatat di `root-families/frh.ts`.
- **Terjemahan:** "tidak perlu kata 'adalah'" dipakai ulang dari `khabar-buku` yang sudah ada.

## Uji

- Unit, jumlah contoh diperbarui: `phrase-rules.spec.ts`, `sentence-rules.spec.ts`, `clause-rules.spec.ts`, `clause-rules-edge.spec.ts`, `sentence-rules-extended.spec.ts`, `sentence-clause-frames.spec.ts` (jumlah bingkai dan daftar dokumen audit), `clause-annotations.spec.ts`. `grammar-annotations.spec.ts` hanya mengubah komentar.
- `grammar-rules.spec.ts` tidak diubah. Uji itu hanya memeriksa dua token per contoh, sehingga contoh G-01 baru tidak diuji jumlahnya di unit.
- E2E, jumlah diperbarui: `grammar-rules.e2e.ts` (empat figur dan delapan token peran untuk nat-manut), `phrase-rules.e2e.ts` (53 figur), `sentence-rules.e2e.ts` dan `sentence-rules-extended.e2e.ts` (60 figur), `clause-rules.e2e.ts` (20 figur), `dynamic-sentence-clause.e2e.ts` (60 contoh inline).
- Belum diuji secara otomatis: contoh khabar dan iḍāfah G-01 yang baru, serta kartu G-01 dan G-03 yang statis.
- Uji `kata-kerja.e2e.ts` gagal sekitar satu dari tiga kali pada `origin/main` juga (flaky yang sudah ada, tidak terkait PR ini).
