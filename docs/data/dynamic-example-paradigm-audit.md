# Audit D-02/D-03/D-04: tashrif dinamis (semua ḍamīr, fi‘il mu‘tal, pasif)

**Tanggal:** 8 Desember 2026 · **Status:** semua bentuk, contoh dan alasan berstatus `draft`. Pemeriksaan bahasa oleh Fable (dua putaran, di bawah) bukan tinjauan guru bahasa Arab; satu tinjauan ustadz menyeluruh tetap dijadwalkan sesuai ADR-004 D-9. Lanjutan [audit D-03](dynamic-example-verb-inflection-audit.md), [D-02](dynamic-example-lexeme-audit.md) dan [D-04a](dynamic-example-constraints-audit.md); tracking [issue #24](https://github.com/faiz-muttaqin/belajar-bahasa-arab/issues/24).

## Apa yang berubah

| Bagian | Isi                                                                                                                                                                                                                                                                                                                           |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-03   | `verb-paradigms.ts`: bentuk fi‘il untuk 13 ḍamīr, māḍī, muḍāri‘ marfū‘, majzūm, manṣūb, amr (lima orang kedua), aktif dan pasif, untuk delapan fi‘il Form I termasuk tiga jenis mu‘tal (ajwaf, nāqiṣ, mithāl) dan satu mahmūz. Pembaca tabel, bukan konjugator.                                                               |
| D-02   | `wazan-lexemes.ts`: 22 baris tabel wazan menjadi `PatternRecord` (pola simbolik, tidak pernah menjadi kata kalimat) dan adapter `lexemeFromWiktionaryVerb` untuk Form I sampai XV. `checkWazanShape` memeriksa bentuk māḍī dan non-past terhadap baris wazan. `lexemeFromParadigm` mengadaptasi tabel D-03 ke `LexemeRecord`. |
| D-04   | `semantic-constraints.ts`: validasi makna (objek, pelaku, pasif untuk orang selain ketiga tunggal, perintah) dengan alasan yang ditampilkan. `paradigm-example.ts` menambah validasi gender fi‘il dan isim serta ketergantungan antar slot.                                                                                   |
| D-05   | Kartu baru `DynamicParadigmExample.svelte` di `/kaidah/praktik/`: pilih ḍamīr, bentuk waktu dan voice, ganti fi‘il, pelaku isim dan objek. Contoh awal sama dengan kartu verbal G-06 (`كَتَبَ الطَّالِبُ الرِّسَالَةَ`), tampil tanpa JavaScript, ada Reset, Escape menutup dialog, dan diuji di lebar 375 px.                            |

Kartu G-06 yang lama tidak diubah. Alasannya: uji dan kontrak lama (lima frame, satu fā‘il maskulin tunggal) tetap berlaku, dan kartu baru dapat diaudit sendiri.

## Sumber bentuk

Semua bentuk fi‘il berasal dari sel tabel konjugasi halaman Wiktionary berbahasa Inggris (CC BY-SA 4.0 dan GFDL, terdaftar sebagai `wiktionary` di `data/sources/registry.json`), dibaca lewat MediaWiki API oleh `scripts/build-verb-paradigms.py` dan disimpan di `data/wiktionary/verb-paradigms.json` dengan nomor revisi tiap halaman. Skrip gagal bila tata letak tabel berbeda atau bila bentuk aktif beberapa tabel berbeda. Kode tidak mengubah harakat, tidak menambah akhiran dan tidak mengisi sel kosong.

| ID fi‘il      | Lema | Jenis akar | Bab | Revisi Wiktionary | Sel aktif | Sel pasif |
| ------------- | ---- | ---------- | --- | ----------------- | --------- | --------- |
| `fiil-kataba` | كَتَبَ  | ṣaḥīḥ      | 1   | 95942354          | 57        | 52        |
| `fiil-qaraa`  | قَرَأَ  | mahmūz     | 3   | 95942035          | 57        | 52        |
| `fiil-fataha` | فَتَحَ  | ṣaḥīḥ      | 3   | 95942538          | 57        | 52        |
| `wikt-baa`    | بَاعَ  | ajwaf      | 2   | 93354787          | 57        | 52        |
| `wikt-bana`   | بَنَى  | nāqiṣ      | 2   | 93595991          | 57        | 52        |
| `wikt-wajada` | وَجَدَ  | mithāl     | 2   | 91289487          | 57        | 52        |
| `wikt-jalasa` | جَلَسَ  | ṣaḥīḥ      | 2   | 93324485          | 57        | 0         |
| `wikt-ghaba`  | غَابَ  | ajwaf      | 2   | 93328553          | 57        | 0         |

Jenis akar, bab, transitivitas dan arti Indonesia ditulis penulis (bukan dari Wiktionary) dan diuji: lema harus sama dengan bentuk aktif 3 laki-laki tunggal, bab harus sama dengan data Form I proyek dan entri sharaf, dan tiga fi‘il lama harus menghasilkan bentuk yang persis sama dengan registri D-03 (`verb-frames.ts`). Pasif tidak dicatat untuk fi‘il lazim: tabel hanya memuat pasif impersonal 3 tunggal, dan itu tidak dipakai.

## Putaran tinjauan kode dan bahasa sesudah PR dibuka (8 Desember 2026)

Tinjauan oleh sesi utama (peninjau kode dan Fable) tidak menemukan yang memblokir. Temuan yang diperbaiki di PR ini:

- Catatan harakat penghubung salah untuk bentuk berakhiran wāw panjang (`كَتَبُوا`): kini hanya berlaku untuk sukūn dan `وْا`, dan kalimat ditulis dengan harakat penghubung (bentuk tabel ditampilkan terpisah).
- Catatan jazm nāqiṣ kini hanya untuk bentuk tanpa ḍamīr bersambung dan menyebut gugurnya nūn untuk bentuk lain; catatan mithāl dan ajwaf dibatasi pada fi‘il yang tercatat ("Pada fi‘il ini ...").
- Kalimat pengantar penolakan tidak lagi menyatakan bahwa semua pilihan nonaktif sekadar belum dikurasi; sebagian karena kaidah.
- Kartu menampilkan sumber dan atribusi Wiktionary; kata benda tanpa sumber tercatat gagal (tidak ada lagi URL cadangan), `curr-talibah` memakai entri Wiktionary طالبة.
- `lexemeFromWiktionaryVerb` tidak lagi mengarang akar dari ID entri.
- Pemulihan nilai tersimpan di luar rentang gagal tertutup; Arab di dalam teks Indonesia memakai `lang="ar" dir="rtl"`; "voice" menjadi "aktif atau pasif"; tracker konten diperbarui.
- Deskripsi sumber `wiktionary` di `data/sources/registry.json` masih menyebut ekstrak kaikki.org; berkas itu di luar batas PR ini dan perlu diperbarui terpisah untuk menyebut pembacaan tabel lewat MediaWiki API.

## Aturan dan alasan yang ditampilkan

Semua gagal tertutup. Pilihan nonaktif tetap terlihat di pemilih dengan satu alasan; daftar lengkapnya ada di bagian "Mengapa sebagian pilihan belum tersedia". Alasan menyebut bahwa pilihan _belum dikurasi atau belum tercatat_, bukan bahwa bahasa Arabnya pasti salah.

| Aturan           | Perilaku                                                                                                                                 | Kode                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Bentuk tercatat  | Bentuk yang tidak ada di tabel tidak dibuat; sel dengan lebih dari satu bentuk juga ditolak                                              | `unrecorded-form`, `unknown-verb`                                |
| Amr              | Hanya lima orang kedua dan hanya aktif; fi‘il `غَابَ` tidak ditawarkan untuk perintah                                                      | `imperative-person`, `imperative-passive`, `semantic-imperative` |
| Pasif            | Hanya fi‘il muta‘addi; tanpa fā‘il; nā’ib al-fā‘il sama gender dengan fi‘il (3 laki-laki dan 3 perempuan tunggal)                        | `passive-intransitive`, `agreement-gender`                       |
| Pasif orang lain | Ḍamīr sebagai nā’ib berarti orang yang mengalami fi‘il; hanya `وَجَدَ` (ditemukan) yang wajar. Untuk fi‘il lain pasif non-3-tunggal ditolak | `semantic-passive-person`                                        |
| Objek            | Objek harus punya sifat yang dibutuhkan fi‘il (dapat ditulis, dibaca, dibuka, dijual, dibangun, ditemukan); alasan menyebut sifat itu    | `semantic-object`, `semantic-no-object`                          |
| Pelaku isim      | Hanya orang ketiga tunggal bentuk biasa; harus orang; gender mengikuti fi‘il; tidak sama dengan objek                                    | `semantic-agent`, `agreement-gender`                             |

Kartu tidak mengisi objek untuk fi‘il lazim (`جَلَسَ`, `غَابَ`) dan memilih objek baru secara otomatis (dengan pemberitahuan) bila fi‘il diganti.

## Batas dan hal yang tidak dilakukan

- Hanya delapan fi‘il Form I. Fi‘il muḍā‘af (doubled), lafīf, mahmūz awal atau tengah, dan bentuk mazid belum memiliki tabel tercatat di proyek ini.
- Pelaku isim hanya mufrad (tunggal) orang ketiga. Isim mutsanna dan jamak sebagai fā‘il atau nā’ib belum tercatat, jadi ḍamīr dual dan jamak selalu tersirat.
- Terjemahan Indonesia memakai pola tetap (`telah`, `konteks nonlampau`, `pada waktu lampau`, `tidak akan`); itu bantuan membaca, bukan terjemahan semua konteks.
- Harakat penghubung: sebelum الْ, kalimat dicetak seperti dalam teks berharakat bersambung (sukūn menjadi kasra, mīm jamak `تُمْ` menjadi ḍamma, `وْا` menjadi `وُا`: `كَتَبَتِ`, `بَنَوُا`), dan bentuk tabel ditampilkan terpisah ("Bentuk tabel"). Aturan itu aturan tulis yang diterapkan pada sel tercatat (`connectBeforeArticle`); wāw panjang seperti `كَتَبُوا` tidak diubah. Bentuk tabel tetap menjadi bukti dan sama dengan data.
- Sifat makna (`writable`, `buildable`, dan seterusnya) adalah penilaian penulis untuk kalimat contoh situs ini, bukan klaim tentang semua pemakaian fi‘il.
- 22 baris tabel wazan: `checkWazanShape` hanya menilai bentuk, tanpa memperbaiki. Pada data Wiktionary proyek, sekitar 62% verba Form I dan 77% verba mazid yang bab-nya diketahui punya bentuk māḍī dan non-past yang cocok dengan polanya; sisanya adalah akar mu‘tal, mahmūz atau muḍā‘af yang bentuknya berubah, dan bentuk itu tetap disimpan apa adanya.
- Pilihan kartu disimpan di IndexedDB (store `dynamicChoices`, kartu `g06-paradigm`), sama seperti kartu lain; tidak ikut ekspor progres.

## Pemeriksaan bahasa oleh Fable

Bahan pemeriksaan: seluruh bentuk, kalimat, terjemahan, alasan dan teks penjelas yang dihasilkan kartu (1.100 baris), ditambah sel mentah di `verb-paradigms.json`. Fokus: kesesuaian gender dan jumlah, i‘rāb, bentuk mu‘tal dan pasif, terjemahan Indonesia, titik kritis kaidah.

**Putaran 1.** Tidak ada bentuk Arab yang salah, baik di dump maupun di seluruh sel JSON (termasuk pasif dan amr). Temuan ada pada teks tulisan penulis: 2 salah, 6 menyesatkan dan beberapa catatan kecil. Semuanya diperbaiki:

| Temuan                                                                                                                                               | Perbaikan                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Penanda fi‘il pasif menyebut ḍamīr sebagai "pelaku", padahal itu nā’ib al-fā‘il                                                                      | Penanda memakai "nā’ib al-fā‘il berupa ḍamīr" pada pasif                                                                                                     |
| Alasan penolakan pasif untuk dual dan jamak orang ketiga menyebut maknanya "tidak wajar"                                                             | Diganti (lihat putaran 2); alasan orang pertama dan kedua memakai "tidak lazim"                                                                              |
| "ḍamīr tersirat" dipakai juga untuk ḍamīr yang bersambung pada fi‘il (كَتَبُوا, كَتَبْتُ)                                                                   | Tabel `pronounKind(tense, person)` membedakan "tersirat di dalam fi‘il" dan "bersambung pada fi‘il"                                                          |
| Penolakan gender untuk isim muannats bukan manusia (surat, sekolah) tampak seperti kesalahan                                                         | Alasan: fi‘il dibuat muannats mengikuti isim (bentuk lazim); fi‘il mudzakkar untuk isim itu belum dikurasi                                                   |
| Alasan objek (misalnya "فَتَحَ memerlukan objek yang dapat dibuka; surat tidak termasuk") terbaca sebagai kaidah fi‘il                                  | Redaksi menjadi "Pada contoh ini ... belum dikurasi untuk itu"; sifat `openable` ditambah untuk surat, rumah dan sekolah, `sellable` untuk pintu dan sekolah |
| Catatan mithāl bertentangan dengan pasif (wāw tetap ada pada يُوجَدُ)                                                                                   | Catatan menyebut kedua keadaan                                                                                                                               |
| Penjelasan menyebut ḍamīr padahal subjeknya isim eksplisit                                                                                           | Penjelasan menyebut orang ketiga tunggal mudzakkar atau muannats mengikuti isim                                                                              |
| Bentuk jamak feminin diberi label mood (marfū‘, majzūm, manṣūb) padahal mabnī                                                                        | Penanda dan penjelasan: "muḍāri‘ mabnī (nūn an-niswah), fī maḥall raf‘ / jazm / naṣb"                                                                        |
| Catatan kecil: يُوجَدُ juga berarti "ada", gloss `بَنَى` "bangunlah" ambigu, label kelas, catatan ajwaf, kalimat harakat penghubung, "(kepada kamu (lk))" | Semuanya diubah (يُوجَدُ ditambah arti "ada", imperatif `بَنَى` menjadi "dirikanlah", label "ṣaḥīḥ sālim" dan "mahmūz al-lām", dan seterusnya)                    |

Dua pilihan penulis dipertahankan: "murid itu" di samping "siswi itu" (gloss yang sudah dipakai kartu G-06 dan G-04) dan gloss `غَابَ` "absen" (gloss yang sama dengan kartu G-04).

**Putaran 2** (dump baru setelah perbaikan; fi‘il dan sel diperiksa ulang dari awal). Tidak ada bentuk Arab yang salah. 13 dari 14 perbaikan putaran 1 benar dan lengkap; `pronounKind` benar untuk semua kombinasi waktu dan orang. Temuan baru, semuanya sudah diperbaiki:

| Temuan                                                                                                                                                                                                   | Perbaikan                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Salah:** alasan penolakan pasif dual dan jamak orang ketiga memberi contoh "dua buku" yang tidak cocok dengan orangnya, tidak cocok dengan بَنَى, dan menyiratkan isim dual atau jamak memicu bentuk itu | Alasan baru: bentuk itu sah bila nā’ib al-fā‘il-nya ḍamīr yang merujuk kepada yang sudah disebut; pada contoh ini nā’ib selalu isim tunggal sehingga fi‘il tetap tunggal; bentuk belum dikurasi |
| Penjelasan kalimat masih memberi label mood pada bentuk jamak feminin                                                                                                                                    | Penjelasan memakai "muḍāri‘ mabnī ‘alā as-sukūn (fī maḥall ...)"; penanda memuat pengaruh لَمْ atau لَنْ; istilah menjadi "nūn an-niswah" dan "i‘rāb"                                               |
| Kalimat harakat penghubung tidak muncul untuk بَنَوْا (sebelum الْ dibaca بَنَوُا)                                                                                                                              | Kalimat muncul juga untuk bentuk berakhir وا atau وْا dan menyebut ḍamma setelah wāw jamā‘ah                                                                                                     |
| Catatan ajwaf tidak mencakup yā’ pada يَبِيعُ, يَغِيبُ                                                                                                                                                         | Catatan memberi contoh dari sel: alif, yā’ dan gugur, termasuk jazm `لَمْ يَبِعْ`                                                                                                                    |
| Tidak ada penjelasan mengapa jazm fi‘il nāqiṣ tampak berbeda                                                                                                                                             | Satu klausa: tanda jazm adalah gugurnya huruf ‘illat akhir; `لَنْ يُبْنَى` tampak sama dengan marfū‘                                                                                                 |
| "pelaku berupa ḍamīr أَنْتَ" pada ḍamīr bersambung (akhiran bukan أَنْتَ)                                                                                                                                      | "bersambung pada fi‘il (setara أَنْتَ, kamu (lk))"                                                                                                                                                 |
| Catatan "ada / terdapat" muncul juga pada وُجِدَ dan orang pertama atau kedua                                                                                                                               | Catatan hanya muncul pada pasif muḍāri‘ يُوجَدُ                                                                                                                                                    |

**Putaran 3** (satu putaran Fable atas butir bahasa yang diubah setelah tinjauan sesi utama; dump 543 baris). Tidak ada bentuk Arab yang salah dan semua 60 bentuk berharakat penghubung benar. Temuan dan penanganannya:

| Temuan                                                                                                                    | Penanganan                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Catatan jazm nāqiṣ muncul pada jamak feminin (yang mabnī) dengan klausa "nūn gugur"                                       | Jamak feminin mendapat catatan sendiri: nūn an-niswah tidak gugur                                                                           |
| Catatan ajwaf pada kartu pasif tidak menggambarkan bentuk yang tampil                                                     | Catatan pasif memakai sel pasif (māḍī, muḍāri‘, bentuk dengan huruf ‘illat gugur)                                                           |
| Catatan harakat penghubung tidak menyebut mengapa ḍamma; amr nāqiṣ (`اِبْنِ`) tampak seperti harakat penghubung              | Alasan ditambah (ḍamma pada mīm jamak dan wāw jamā‘ah, selain itu kasra); catatan amr nāqiṣ: kasra asli                                     |
| Catatan pasif nāqiṣ memakai sel orang ketiga maskulin pada kartu feminin                                                  | Memakai sel milik ḍamīr yang tampil; klausa "fatḥah muqaddarah" hanya untuk bentuk tanpa ḍamīr bersambung                                   |
| "Fi‘il lazim" ambigu dengan "lazim" (umum); kalimat penolakan pasif dual/jamak dan pasif orang pertama/kedua kurang tepat | "Fi‘il lāzim (intransitif)"; "merujuk kepada isim yang sudah disebut"; "yang bersangkutan sendiri yang mengalami ... makna itu tidak lazim" |
| Kurung bersarang pada penanda ḍamīr bersambung                                                                            | "bersambung pada fi‘il, setara هُمَا = mereka berdua (lk)"                                                                                    |
| Contoh `وَجِلَ` bukan verba tabel                                                                                            | Ditandai: fi‘il itu tidak ada di tabel ini                                                                                                  |

Tidak diubah: alasan penolakan amr untuk orang lain (`لِـ` + majzūm) dan penolakan amr `غَابَ` sudah ada di kode tetapi tidak tampil di dump karena hanya muncul pada keadaan tertentu (uji unit memeriksanya); kombinasi dia perempuan dengan isim maskulin tidak dapat dicapai karena pilihan isim menyesuaikan ḍamīr; imperatif `بَنَى` tetap "dirikanlah" agar glos token tidak terbaca "bangunlah" (bangun tidur).

**Keterbatasan:** perbaikan sesudah putaran 3 diperiksa oleh uji unit dan E2E, bukan putaran Fable berikutnya. Fable adalah model bahasa, bukan penutur atau guru bahasa Arab; hasilnya dihitung sebagai pemeriksaan bahasa tahap awal, bukan tashih.

## Uji

- Unit: `verb-paradigms.spec.ts`, `wazan-lexemes.spec.ts`, `semantic-constraints.spec.ts`, `paradigm-example.spec.ts` (termasuk penelusuran irisan representatif ruang keadaan: setiap keadaan valid dapat dirangkai, keadaan tidak valid ditolak dengan alasan, dan setiap perubahan yang diizinkan berakhir pada keadaan valid; peninjau kode menelusuri seluruh keadaan yang dapat dicapai tanpa kegagalan).
- E2E: `tests/e2e/dynamic-paradigm.e2e.ts` (lintas gender dan jumlah, negasi, mu‘tal, pasif, transitif dan lazim, Escape dan fokus, Reset, pemulihan setelah muat ulang, tanpa JavaScript, lebar 375 px).

Hijau pada uji berarti implementasi sesuai kontrak, bukan bahwa konten telah ditashih. Tracker G-06 tidak diubah menjadi `linguist-reviewed`.
