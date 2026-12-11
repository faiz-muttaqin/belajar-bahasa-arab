# Keluarga akar: makna inti dan cabang kata

**1 Desember 2026 · Rencana atas arahan pemilik · sebagian diimplementasikan: KA-01 sampai KA-04 dan KA-05 gelombang 1 sampai 4 sudah di main, DZ-03 juga; sisa KA-05, KA-06 dan tinjauan ustadz belum selesai**

Pelajar memahami kata lebih dalam bila melihat makna inti akarnya dan bagaimana makna itu bercabang ke kata-kata turunan. Contoh dari pemilik, akar غ ف ر:

- Makna inti: menutup dan menyelubungi (السَّتْر, التَّغْطِيَة).
- مِغْفَر: penutup kepala di bawah atau sebagai helm perang.
- غِفَارَة: kain penutup kepala. غُفَّارَة: jubah atau mantel.
- مَغْفِرَة, غُفْرَان: ampunan, yaitu dosa yang ditutup.
- اِسْتِغْفَار: memohon ampunan (pola اِسْتِفْعَال, meminta).
- غَفَّار, غَفُور: sangat pengampun (pola mubālaghah). غَافِر: pengampun (isim fā‘il). مَغْفُور: yang diampuni (isim maf‘ūl).

Jadi satu kata bisa menjelaskan satu bahasan, dan hubungan antarkata serta jenis isimnya bisa ditampilkan di kartu detail kata.

## 1. Prinsip

- **Asosiasi makna, bukan etimologi pasti.** Makna inti dan cabangnya disajikan sebagai penjelasan menurut kitab tertentu ("menurut Maqāyīs al-Lugha …"), bukan klaim sejarah bahasa. Tanpa sumber, tidak ada cabang yang ditampilkan.
- **Bentuk dan jenis kata dipisah dari makna.** Jenis isim (maṣdar, isim fā‘il, isim āla, dan seterusnya) ditentukan dari pola dan sumber. Pola yang ambigu (misalnya فَعِيل atau فَعُول) diberi label "pola X, jenis perlu ditinjau", tidak ditebak.
- **Register dicatat.** Arti Qur'ani atau klasik dibedakan dari arti MSA. Kata yang muncul sebagai Asmaul Husna atau dalam bacaan shalat tetap ditampilkan sebagai kosakata, dengan catatan bahwa penjelasan keagamaannya menunggu tinjauan ustadz (AGENTS.md: Qur'an dan shalat tetap di gerbang spesialis).
- **Bahasa Indonesia diutamakan.** Penjelasan makna inti dan cabang ditulis dalam bahasa Indonesia oleh proyek. Glos Inggris dari sumber boleh ditampilkan dengan label "belum diterjemahkan" bila menerjemahkannya butuh usaha besar; terjemahannya masuk tahap KA-06.
- **Sumber per butir** (ADR-004 D-9) dan **aturan hak cipta** (ADR-004 D-10, [kebijakan](../data/copyright-policy.md)). Semua tetap `draft` sampai tinjauan ustadz menyeluruh.
- **Pemeriksaan bahasa oleh Fable** untuk setiap arti, terjemahan, dan penjelasan sebelum PR dibuka, dua putaran bila ada perubahan.

## 2. Sumber

| Sumber                                                                                        | Status                                                                      | Dipakai untuk                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Wiktionary, halaman `Appendix:Arabic roots/<akar>` dan kategori "terms belonging to the root" | CC BY-SA 4.0, terbuka                                                       | Makna inti versi Wiktionary, turunan per bentuk verba (maṣdar, isim fā‘il, isim maf‘ūl), daftar nomina dengan glos Inggris, nomor halaman Lane dan Wehr. Wikitext mentah disimpan dengan atribusi di `data/third-party/wiktionary-roots/`. |
| Lane's Lexicon (Perseus/Alpheios)                                                             | CC BY-SA 3.0 US, sudah di `data/third-party/lane/`                          | Artikel akar lengkap, termasuk semua turunannya dan kutipan dari Ṣiḥāḥ, Qāmūs, Tāj al-‘Arūs. Perlu perluasan dari entri Form I ke seluruh artikel akar.                                                                                    |
| Maqāyīs al-Lugha (Ibnu Fāris, w. 395 H)                                                       | Teks asli domain publik; salinan digital OpenITI berlisensi CC BY-NC-SA 4.0 | Kalimat makna inti akar, dikutip pendek dengan rujukan. Teks lengkap tidak diimpor sampai syarat NonCommercial dicocokkan dengan lisensi proyek.                                                                                           |
| Lisān al-‘Arab, Al-Mufradāt (al-Rāghib)                                                       | Teks asli domain publik                                                     | Kutipan pendek untuk cabang makna yang dibahas di kitab.                                                                                                                                                                                   |
| Kamus modern (Al-Wasīṭ, Al-Mu‘āṣira, Hans Wehr)                                               | Dilindungi atau belum jelas                                                 | Rujukan dan kutipan pendek saja.                                                                                                                                                                                                           |

Basis data lokal `lex.zip` tidak dipakai sebagai sumber yang dikutip.

## 3. Kontrak data (usulan)

```ts
type RootFamily = {
	root: string; // 'غفر', huruf tanpa spasi
	core: {
		id: string; // penjelasan makna inti dalam bahasa Indonesia
		quotes: { text: string; lang: 'ar' | 'en'; sourceId: string; locator: string }[];
	};
	branches: RootBranch[];
	sources: string[]; // ID di data/sources/registry.json
	reviewStatus: 'draft';
};

type RootBranch = {
	id: string; // stabil, misalnya 'ghfr-mighfar'
	lemma: string; // berharakat
	kind: WordKind; // lihat taksonomi di bawah
	pattern?: string; // wazan, misalnya 'مِفْعَل'
	verbForm?: number; // I–X untuk fi‘il dan turunannya
	glossId?: string; // arti Indonesia
	glossEn?: string; // glos sumber bila belum diterjemahkan
	link: string; // penjelasan Indonesia: bagaimana makna ini bercabang dari makna inti
	register?: 'msa' | 'klasik' | 'qurani';
	sources: { sourceId: string; locator: string }[];
	confidence: 'high' | 'medium' | 'low';
};
```

**Taksonomi `WordKind`** dengan label Indonesia: fi‘il (dengan nomor bentuk), maṣdar, isim fā‘il, isim maf‘ūl, ṣifah musyabbahah, ṣīghat mubālaghah, isim āla, isim makān/zamān, isim tafḍīl, isim manṣūb (nisbah), taṣghīr, isim jamid/benda, dan `belum-ditentukan`. Pengklasifikasi pola bekerja gagal-tertutup: pola yang cocok dengan lebih dari satu jenis diberi semua kandidat dan status perlu ditinjau.

## 4. Tampilan

- **Kartu detail kata** (modal glosarium kata kerja di `/rujukan/fiil/`, detail kamus sharaf, kartu kosakata): bagian ringkas "Keluarga kata" berisi makna inti, sampai enam cabang terdekat dengan jenis dan arti, serta tautan "Lihat keluarga akar".
- **Halaman `/akar/<akar>/`** (diprerender untuk akar yang sudah dikurasi): kotak makna inti dengan kutipan sumber, lalu cabang dikelompokkan per jenis (fi‘il, maṣdar, pelaku, objek, alat, tempat, sifat dan seterusnya). Setiap cabang memuat kata, pola, arti, dan kalimat "dari makna inti …". Di ponsel tampil sebagai pohon daftar vertikal. Di desktop boleh ditambah diagram SVG sederhana yang dibangun saat build, tanpa library graf.
- Warna jenis kata selalu disertai label teks dan legenda; mode tanpa warna mengikuti VP-02. Semua isi tersedia tanpa JavaScript. Teks Arab `lang="ar" dir="rtl"`.
- `/akar/` berisi indeks akar yang sudah dikurasi, dan pencarian `/cari/` mendapat jenis hasil `akar`.

## 5. Tahapan

| ID    | Isi                                                                                                           | Selesai ketika                                                                                                                                                                                                                                                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| KA-01 | Kontrak data, validator, dan pengklasifikasi pola jenis kata                                                  | Validator menolak cabang tanpa sumber, akar yang tidak cocok dengan huruf kata, dan jenis yang ditebak dari pola ambigu. Uji unit untuk setiap pola di taksonomi.                                                                                                                                                                                             |
| KA-02 | Pembangun data dari Wiktionary dan Lane                                                                       | Skrip mengambil halaman akar Wiktionary untuk daftar akar yang diminta (dengan jeda sopan, User-Agent umum), menyimpan wikitext mentah beserta atribusi, dan mengurai `ar-verb forms` serta daftar nomina menjadi draf cabang. Lane diperluas ke artikel akar lengkap untuk akar yang sama. Terdaftar di `data/sources/registry.json`; `check-sources` lulus. |
| KA-03 | Pilot 12 akar yang dipakai di pelajaran                                                                       | Misalnya غ ف ر، ك ت ب، ع ل م، ر ح م، ق و ل، س ل م، ف ت ح، ن ص ر، ج ل س، ص ب ر، ش ك ر، ح م د. Makna inti, cabang, arti Indonesia, dan kalimat percabangan ditulis proyek dari sumber; dua putaran pemeriksaan Fable dicatat di dokumen audit.                                                                                                                  |
| KA-04 | Tampilan: halaman `/akar/`, `/akar/<akar>/`, bagian "Keluarga kata" di kartu detail, hasil `akar` di `/cari/` | Tes e2e untuk navigasi, tanpa JS, RTL, mode tanpa warna, dan lebar 320/390/768/1440 px.                                                                                                                                                                                                                                                                       |
| KA-05 | Perluasan ke akar semua verba di pelajaran dan kosakata                                                       | Cabang yang hanya punya glos Inggris tampil dengan label "belum diterjemahkan". Akar tanpa sumber tidak ditampilkan.                                                                                                                                                                                                                                          |
| KA-06 | Terjemahan glos dan kutipan Inggris ke bahasa Indonesia                                                       | Terjemahan diperiksa Fable dan ditandai draf. Tinjauan ustadz menyeluruh di akhir jalur.                                                                                                                                                                                                                                                                      |

KA-01 sampai KA-04 bisa dikerjakan sebagai satu PR pilot. KA-05 dan KA-06 menyusul setelah pilot dicoba pemilik.

## 6. Hubungan dengan rencana lain

- [Sharaf G-02](./nahwu-sharaf-knowledge-map.md): halaman isim fā‘il, maf‘ūl, dan maṣdar menautkan contohnya ke halaman akar.
- [Visual pembelajaran](./visual-pembelajaran.md): label jenis kata dan mode tanpa warna memakai pola VP-02.
- [Kamus P7](./p7-dictionary-expansion.md): data keluarga akar tidak menggantikan tinjauan makna P7; keduanya merujuk akar yang sama.
- [Audit arti](../data/audit-arti-arab-indonesia.md): arti verba di keluarga akar memakai arti yang sudah diaudit bila ada.

## 7. Catatan implementasi (1 Desember 2026)

KA-01 sampai KA-04 dikerjakan sebagai satu PR pilot. Penyimpangan dari usulan di atas:

- Kontrak data bertambah dua bidang wajib/opsional: `core.short` (satu kalimat untuk kartu dan hasil pencarian), `slug` (URL Latin, mis. `/akar/ghfr/`), serta bidang opsional `core.senses` dan `senseIndex` untuk akar yang menurut sumber punya beberapa asal terpisah (ص ب ر، ش ك ر), `kindEvidence` (sumber yang memilih satu jenis dari pola ambigu), `awaitsUstadz`, dan `note`.
- Pengklasifikasi pola gagal-tertutup: pola yang cocok dengan beberapa jenis tampil sebagai ambigu, dan validator hanya menerima jenis yang dipilih dengan `kindEvidence`. Pola yang tidak dikenal harus bernilai `belum-ditentukan` atau punya `kindEvidence`.
- Pembangun ditulis sebagai `scripts/build-root-families.ts` (Bun) dengan pengurai di `src/lib/domain/roots/wiktionary.ts`, sehingga bisa diuji dengan Vitest. Ekstraksi Lane untuk artikel akar lengkap ada di `scripts/lane/extract_lane_roots.py`.
- Jenis tampil dengan warna dan label teks, legenda, dan sakelar “Tanpa warna jenis kata”. Diagram SVG opsional belum dibuat.
- Kutipan Maqāyīs diperiksa terhadap salinan OpenITI yang tidak disimpan di repositori; sumber `maqayis` terdaftar sebagai domain publik, hanya kutipan.
- Audit dan hasil dua putaran Fable: [audit pilot](../research/2026-12-01-keluarga-akar-pilot-audit.md).

## 8. Catatan KA-05 gelombang 1 (1 Desember 2026)

- 30 akar baru dari verba dan kosakata pelajaran (474 cabang), sehingga ada 42 akar dan 637 cabang. Pemilihan memakai `scripts/rank-lesson-roots.ts` (hasil di `data/roots/ka05-candidates.json`) dengan syarat ada halaman `Appendix:Arabic roots/<akar>` di Wiktionary dan artikel akar di Lane. Daftar akar dan slug: `KA05_WAVE1_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`.
- Akar berhamzah (قرء، جيء، سءل) ditulis dengan ء seperti Wiktionary; Lane memakai ا atau أ, dan `extract_lane_roots.py` menerima pasangan `قرء=قرأ`. Validator membaca radikal hamza secara longgar dan tidak menurunkan wazannya otomatis (seperti akar lemah).
- Diagram SVG desktop dibangun saat build dari `layoutRootDiagram` (`src/lib/domain/roots/diagram.ts`) dan `RootFamilyDiagram.svelte`; tampil mulai breakpoint `lg`, tersembunyi dari pembaca layar karena memuat ulang isi daftar.
- Audit dan hasil dua putaran Fable: [audit KA-05](../research/2026-12-01-keluarga-akar-ka05-audit.md).
- Gelombang berikutnya menunggu akar nomina, akar yang belum punya halaman Appendix atau artikel Lane, dan keputusan untuk artikel Lane ganda (قدم، ذكر).

## 9. Catatan KA-05 gelombang 2 (4 Desember 2026)

- 32 akar baru (479 cabang), sehingga ada 74 akar dan 1.116 cabang. Daftar dan slug: `KA05_WAVE2_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`. Akar dipilih manual dari `data/roots/ka05-candidates.json` (dijalankan ulang) karena pemeringkat salah membaca sebagian akar (باب di bawah بوب dan بيب, ماء di bawah مءي dan موء).
- Akar yang gugur di gelombang 1 hanya karena tidak ada halaman Appendix atau artikel Lane boleh masuk bila ada sumber terbuka lain yang cukup: artikel Lane saja (12 akar tanpa halaman Appendix; `appendix: false`), halaman Appendix tanpa artikel Lane (4 akar), atau, bila artikel Lane terlalu pendek, entri lema Wiktionary per kata (14 entri untuk موه، قلم، وظف، نظف; `lemmas`, disimpan di `data/third-party/wiktionary-roots/lemmas/`). `confidence` diturunkan untuk cabang satu sumber. Akar tanpa sumber terbuka sama sekali (حيي) tidak ditampilkan.
- Artikel Lane ganda (قدم، قلم، ذكر) ternyata satu artikel dalam dua berkas korpus yang tumpang tindih; satu salinan disimpan (`--pick` di `extract_lane_roots.py`). Alasan dan perbandingannya ada di [audit gelombang 2](../research/2026-12-04-keluarga-akar-ka05-gelombang-2-audit.md).
- Validator menerima ه terakhir yang tampil sebagai hamza (مَاء dari موه) dan huruf bertasydid yang menutup dua radikal kembar (عَدَّ dari عدد); wazannya tidak dibaca otomatis.
- Tiga putaran pemeriksaan Fable (217, 52, lalu 17 butir khusus) dicatat di [audit gelombang 2](../research/2026-12-04-keluarga-akar-ka05-gelombang-2-audit.md), termasuk akar yang ditunda atau gugur.

## 10. Catatan KA-05 gelombang 3 (9 Desember 2026)

- 30 akar baru (463 cabang), sehingga ada 104 akar dan 1.579 cabang. Daftar dan slug: `KA05_WAVE3_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`. Akar dipilih manual dari `data/roots/ka05-candidates.json` (dijalankan ulang) karena pemeringkat salah membaca sebagian akar (فيد sebagai `أفاد`, ندو sebagai `نادى`, لقي sebagai `لاقى`).
- Aturan sumber sama dengan gelombang 2: halaman Appendix atau entri lema Wiktionary per kata, ditambah artikel Lane; `confidence` diturunkan untuk cabang satu sumber; akar tanpa sumber terbuka (حيي) tidak ditampilkan. Empat akar tanpa halaman Appendix (فيد، وقع، تجر، طفل) memakai 13 entri lema, dan satu entri lema (`ثلاجة`) melengkapi ثلج yang punya halaman Appendix; هتف tidak punya artikel Lane.
- Pembagian kerja pemeriksaan bahasa berubah karena biaya: pemeriksaan yang bisa dicek ke referensi dikerjakan Sonnet dengan mencocokkan ke referensi; Fable hanya untuk butir yang tidak bisa diselesaikan referensi, satu agen sekali jalan. Rinciannya dan akar yang ditunda ada di [audit gelombang 3](../research/2026-12-09-keluarga-akar-ka05-gelombang-3-audit.md).

## 11. Pemisahan data akar dari bundle klien (10 Desember 2026)

**Masalah.** Seluruh array `rootFamilies` (104 akar, sekitar 1,25 MB mentah, 223 kB gzip) diimpor oleh kode klien (`RootFamilyCard`, `search.ts`, `/akar/`), sehingga satu chunk bersama berukuran 819 kB mentah (211 kB gzip) ikut dimuat di banyak halaman.

**Keputusan.** Data lengkap hanya dibaca saat build. Klien hanya mengenal tiga berkas statis kecil di bawah `data/akar/` (endpoint prerender `src/routes/data/akar/`, bentuknya di `src/lib/domain/roots/card-data.ts`):

| Berkas        | Isi                                                                                       | Pembaca                                    | Ukuran sekarang              |
| ------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------- |
| `roots.json`  | huruf akar ke slug                                                                        | kartu "Keluarga kata" (sekali per halaman) | 1,6 kB                       |
| `<slug>.json` | `RootCard`: makna inti satu kalimat dan cabang yang dipakai kartu (ID, lema, jenis, arti) | kartu, hanya untuk akar yang tampil        | sampai sekitar 3 kB per akar |
| `search.json` | baris per akar: slug, akar, kalimat inti, kunci Arab, jumlah, jenis, lema dan arti cabang | `/cari/` saja                              | 125 kB (36 kB gzip)          |

- `/akar/` (daftar) dan `/akar/<slug>/` mengambil datanya dari `+page.server.ts`, yaitu saat build, sehingga HTML statis tetap lengkap tanpa JavaScript dan JavaScript halaman tidak membawa data akar.
- Kartu memeriksa `roots.json` lebih dulu, jadi akar yang belum dikurasi tidak menimbulkan permintaan 404. Kegagalan baca tidak di-cache; bila gagal, kartu tidak muncul dan tidak ada galat bagi pengguna.
- Hasil: tidak ada chunk klien yang memuat data akar; total JavaScript klien turun dari sekitar 2,99 MB menjadi 2,17 MB mentah. Isi data akar tidak berubah (diuji: pratinjau kartu dan hasil pencarian sama dengan sebelum pemisahan).
- Anggaran (tes): kartu sampai 6 kB, `roots.json` 8 kB, `search.json` 220 kB (unit, `card-data.spec.ts`); tidak ada ID cabang di chunk JavaScript mana pun, dan chunk yang membaca `data/akar/` paling besar 40 kB (e2e `root-family-bundle.e2e.ts`, memindai `build/`).
- **Perubahan perilaku.** Bagian "Keluarga kata" pada kartu kosakata tidak lagi ada di HTML statis; ia muncul setelah halaman dimuat (perlu JavaScript). Halaman `/akar/<slug>/` tidak berubah.
- Menambah akar tidak memerlukan langkah lain: endpoint dan indeks diturunkan dari `rootFamilies`.

## 12. Catatan DZ-03: akar kata doa dan dzikir (10 Desember 2026)

- 16 akar baru (254 cabang) untuk kata bacaan doa dan dzikir ([doa-dzikir.md](./doa-dzikir.md) §3), sehingga ada 120 akar dan 1.833 cabang. Daftar dan slug: `DZ03_ROOTS` di `src/lib/domain/roots/pilot-roots.ts` (sbh، awdh، hll، slw، brk، twb، hwl، qwy، kfy، wqy، afw، wkl، hsb، zlm، mlk، qdr). Akar dari contoh rencana yang sudah ada (ذكر، غفر، حمد، كبر) tidak diulang.
- Aturan sumber sama dengan gelombang sebelumnya; lima akar tanpa halaman Appendix (hll، slw، twb، kfy، wqy) memakai artikel Lane dan entri lema Wiktionary, dan tiga akar dengan artikel Lane pendek (qwy، wkl، mlk) juga memakai entri lema.
- Arah makna wazan di `link` ditulis hanya bila arti sumber mengikuti arah umum wazannya, dan dinyatakan terang-terangan bila tidak. Pemeriksaan bahasa oleh Sonnet dengan referensi, tanpa Fable. Rincian dan celah: [audit DZ-03](../research/2026-12-10-keluarga-akar-dz03-audit.md).

## 13. Catatan KA-05 gelombang 4 (11 Desember 2026)

- 30 akar baru (426 cabang) dari verba pelajaran, kosakata tematik KB-03 dan kosakata bisnis, sehingga ada 150 akar dan 2.259 cabang. Daftar dan slug: `KA05_WAVE4_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`. Akar dipilih manual dari `data/roots/ka05-candidates.json` (dijalankan ulang) karena pemeringkat masih salah membaca sebagian akar (رَأْس di bawah `روس`، dan seterusnya).
- Aturan sumber sama dengan gelombang 3: halaman Appendix ditambah artikel Lane; `confidence` diturunkan untuk cabang satu sumber. Semua 30 akar punya halaman Appendix, sehingga tidak ada entri lema baru; akar yang belum punya halaman (منع، لون، شمس، نهر، سعر، صعب، وقد) ditunda untuk gelombang berikutnya.
- Sesi ini menulis dan memeriksa semua data sendiri, tanpa agen penulis atau pemeriksa dan tanpa Fable (aturan pemilik 10 Desember 2026); butir yang tidak bisa diselesaikan dengan rujukan dicatat untuk tinjauan ustadz. Rincian, akar yang ditunda atau gugur, dan celah: [audit gelombang 4](../research/2026-12-11-keluarga-akar-ka05-gelombang-4-audit.md).
- Pemeriksa data keluarga akar kini ada di repositori: `MAQAYIS_TXT=<salinan OpenITI di luar repositori> bun scripts/roots/check-families.ts <slug> ...` memeriksa validator, locator, kutipan persis (termasuk halaman Maqāyīs) dan lema di sumber yang dikutip; pembantunya `scripts/roots/maqayis_lookup.py`. Salinan Maqāyīs tidak pernah di-commit.
