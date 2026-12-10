# Audit klaim kosakata tematik MSA (KB-03) — 10 Desember 2026

**Cakupan:** 114 kata kandidat untuk tujuh tema yang dipakai buku MI dan MTs tetapi belum ada di `/kosakata/`. **Hasil:** 90 entri dimasukkan (50 `research_verified`, 40 `partial`), 24 tidak dimasukkan. Semua entri `draft`; verifikasi riset menurut ADR-005 bukan tinjauan pengajar.

## Dasar pemilihan kata

Tema dan contoh kata diambil dari urutan buku MI dan MTs di [riset kurikulum](./2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md), bagian 2.4, 2.5 dan 4.4 (kekurangan No 4 pada 4.5; [rencana kurikulum berjenjang](https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/docs/plan-kurikulum-dzikir/docs/plans/kurikulum-berjenjang.md), KB-03): angka (MI 1 dan 4, MTs VII), warna (MI 1 dan 2, MTs VII), anggota tubuh (MI 5), binatang (MI 3 dan 5), hobi dan olahraga (MI 1, 3 dan 6, MTs VIII), hari (MI 3) dan bulan, serta belanja. Daftar kata dipilih penulis dari tema itu, bukan disalin dari buku; glos Indonesia ditulis sendiri. Tidak ada daftar frekuensi yang dipakai.

## Metode

Pola LM-02 ([audit 4 Desember](./2026-12-04-msa-claim-audit.md)) dengan empat sumber hulu per kolom yang ditampilkan:

- **Wiktionary** (bagian `==Arabic==`, CC BY-SA 4.0 / GFDL; Kaikki dihitung sama), **Wikidata Lexemes** (CC0).
- **Lane** (Alpheios, commit `7dd04e1182c13a4b0883978867d2a3b04616542a`, CC BY-SA 3.0 US; URL menunjuk baris entri) untuk lema, arti, jamak dan feminin. Lane tidak dipakai untuk register: kamus klasik tidak bisa menunjukkan bahwa kata itu MSA biasa.
- **al-Mu‘jam al-Wasīṭ** (Majma‘ Kairo; status hak cipta belum jelas, `wasit` di registry; hanya bukti). Klaimnya berupa pernyataan singkat milik proyek ("mencatat arti X untuk lema ini") tanpa menerjemahkan definisi, dan catatan tingkat klaim untuk Wasīṭ tidak disimpan di arsip (catatan bebas pengumpul dan pemeriksa tolak-ulang masih bisa menyebut Wasīṭ secara singkat). URL klaim adalah halaman pencarian per lema, bukan tautan permanen per entri.

Sumber diambil pada 10 Desember 2026 lewat API MediaWiki dan Wikidata, korpus Lane yang dikunci dan dicocokkan dengan hash blob manifest, serta halaman pencarian tepat Majma‘. Tahapan: tiga belas kelompok pengumpul (Sonnet) menilai tiap sumber per kolom; verifikator Sonnet menilai ulang tiap klaim secara independen dari teks sumber; pemeriksa tolak-ulang Sonnet mencari alasan menolak. **Fable tidak dipakai.** Hasil: 1.384 klaim dinilai, 1.237 didukung oleh pengumpul dan 147 tidak ditemukan; verifikator mengonfirmasi 1.355, menolak 6 dan menyatakan 23 belum jelas; 1.027 klaim dari 90 entri dikirim ke situs (Wiktionary 398, Wasīṭ 251, Wikidata 207, Lane 171; klaim untuk 24 kandidat yang tidak dimasukkan hanya ada di arsip).

## Aturan

1. **Bentuk yang ditampilkan** adalah bentuk kepala Wiktionary untuk makna itu, tanpa akhiran i‘rab atau tanwin editorial (kartu lama memakai tanwin). Bentuk yang kepalanya tidak bertanda harakat penuh tidak dimasukkan. Jamak hanya tampil bila dua sumber mengonfirmasinya; jamak bawaan Wiktionary (`pl=+`), jamak adjektiva dan jamak nama hari tidak ditampilkan. Feminin tampil hanya untuk adjektiva dengan `f=` eksplisit dan dua sumber.
2. **Dimasukkan** bila lema didukung dua sumber dan glos didukung minimal satu sumber. Selain itu entri tidak dimasukkan agar harakat atau arti yang belum terbukti tidak tampil.
3. **`research_verified`** bila setiap kolom yang ditampilkan didukung dua sumber hulu yang dikonfirmasi, setiap bagian glos (dipisah koma) didukung dua sumber yang benar-benar dikirim sebagai klaim, dan pemeriksa tolak-ulang tidak menolak. Aturan bagian glos ditegakkan oleh `msa-thematic-vocabulary.spec.ts` dari arsip.
4. **Saksi register.** Register ("MSA biasa, bukan kolokial, dialek, klasik saja atau arkais") disaksikan oleh Wiktionary (makna tanpa label itu) dan oleh entri al-Wasīṭ yang tidak berlabel untuk makna yang sama. Lane tidak bisa menjadi saksi register. Pada audit LM-02 saksinya Wiktionary dan Wikidata; di KB-03 klaim register Wikidata tidak dikumpulkan, jadi **kelima puluh `research_verified` bergantung pada aturan ini**: tanpa al-Wasīṭ sebagai saksi register tidak satu pun lolos. Alasannya: al-Wasīṭ adalah kamus umum bahasa Arab baku kontemporer yang menandai entri kolokial, serapan, istilah khusus dan arkais, sehingga entri tanpa label menunjukkan pemakaian baku. Kedua saksi adalah pengamatan ketiadaan label, dan al-Wasīṭ juga memuat kosakata klasik; karena itu aturan ini asumsi yang dicatat di ADR-005 dan menunggu tinjauan ustadz akhir. Entri qalb diturunkan ke `partial` setelah tinjauan: blok al-Wasīṭ untuk قَلْب tidak memuat arti jantung, jadi baris register, arti dan jamaknya dari al-Wasīṭ dihapus.
5. Kelas baru **bilangan** (`numeral`, "Isim · bilangan") mengikuti judul Wiktionary. Wikidata umumnya menggolongkan angka sebagai nomina, jadi kolom kelas kata untuk angka sering hanya punya satu sumber; itu alasan terbanyak sepuluh angka tetap `partial`.

## Hasil per tema

### Angka dan bilangan

15 dari 16 kandidat dimasukkan: 5 `research_verified` dan 10 `partial`.

- **research_verified:** اِثْنَان (dua)، ثَلَاثَة (tiga)، ثَمَانِيَة (delapan)، عِشْرُونَ (dua puluh)، أَوَّل (pertama)
- **partial:** صِفْر (nol)، وَاحِد (satu)، أَرْبَعَة (empat)، خَمْسَة (lima)، سِتَّة (enam)، سَبْعَة (tujuh)، تِسْعَة (sembilan)، عَشَرَة (sepuluh)، أَلْف (seribu)، مِلْيُون (sejuta)
- **Tidak dimasukkan:** مائة (seratus)

### Warna

10 dari 12 kandidat dimasukkan: 8 `research_verified` dan 2 `partial`.

- **research_verified:** لَوْن (warna)، أَحْمَر (merah)، أَزْرَق (biru)، أَخْضَر (hijau)، أَصْفَر (kuning)، أَسْوَد (hitam)، أَبْيَض (putih)، رَمَادِيّ (abu-abu)
- **partial:** بُنِّيّ (cokelat)، بَنَفْسَجِيّ (ungu)
- **Tidak dimasukkan:** وردي (merah muda)، برتقالي (oranye)

### Anggota tubuh

19 dari 19 kandidat dimasukkan: 13 `research_verified` dan 6 `partial`.

- **research_verified:** جِسْم (tubuh)، رَأْس (kepala)، وَجْه (wajah)، عَيْن (mata)، أُذُن (telinga)، أَنْف (hidung)، فَم (mulut)، سِنّ (gigi)، لِسَان (lidah)، يَد (tangan)، إِصْبَع (jari)، ظَهْر (punggung)، رُكْبَة (lutut)
- **partial:** رِجْل (kaki)، بَطْن (perut)، قَلْب (jantung)، شَعْر (rambut)، عُنُق (leher)، كَتِف (bahu)

### Binatang

16 dari 18 kandidat dimasukkan: 11 `research_verified` dan 5 `partial`.

- **research_verified:** كَلْب (anjing)، فِيل (gajah)، أَسَد (singa)، طَائِر (burung)، دَجَاجَة (ayam)، حِمَار (keledai)، فَأْر (tikus)، حَيَّة (ular)، قِرْد (monyet)، أَرْنَب (kelinci)، تِمْسَاح (buaya)
- **partial:** حَيَوَان (hewan)، حِصَان (kuda)، بَقَرَة (sapi)، جَمَل (unta)، نَحْلَة (lebah)
- **Tidak dimasukkan:** قطة (kucing)، خروف (domba)

### Hobi dan olahraga

14 dari 15 kandidat dimasukkan: 7 `research_verified` dan 7 `partial`.

- **research_verified:** هِوَايَة (hobi)، كُرَة (bola)، سِبَاحَة (renang)، رَسْم (gambar)، مُوسِيقَى (musik)، مَلْعَب (lapangan)، لَاعِب (pemain)
- **partial:** رِيَاضَة (olahraga)، قِرَاءَة (bacaan)، تَصْوِير (fotografi)، طَبْخ (masakan)، فَرِيق (tim)، مُبَارَاة (pertandingan)، سِبَاق (lomba)
- **Tidak dimasukkan:** جري (lari)

### Hari dan bulan

6 dari 19 kandidat dimasukkan: 3 `research_verified` dan 3 `partial`.

- **research_verified:** ثُلَاثَاء (hari Selasa)، خَمِيس (hari Kamis)، جُمُعَة (hari Jumat)
- **partial:** سَبْت (hari Sabtu)، أَبْرِيل (April)، دِيسِمْبِر (Desember)
- **Tidak dimasukkan:** أحد (hari Minggu)، اثنين (hari Senin)، أربعاء (hari Rabu)، يناير (Januari)، فبراير (Februari)، مارس (Maret)، مايو (Mei)، يونيو (Juni)، يوليو (Juli)، أغسطس (Agustus)، سبتمبر (September)، أكتوبر (Oktober)، نوفمبر (November)

### Belanja

10 dari 15 kandidat dimasukkan: 3 `research_verified` dan 7 `partial`.

- **research_verified:** بِضَاعَة (barang dagangan)، كِيس (kantong)، قَائِمَة (daftar)
- **partial:** بَيْع (penjualan)، بَائِع (penjual)، نُقُود (uang)، خَصْم (potongan harga)، مَبْلَغ (jumlah uang)، مَحَلّ (toko)، دَفْع (pembayaran)
- **Tidak dimasukkan:** شراء (pembelian)، مشتري (pembeli)، سلة (keranjang)، دكان (kios)، أجرة (ongkos)

## Alasan entri tetap partial atau tidak dimasukkan

- **Angka:** kelas kata bilangan hanya didukung Wiktionary (Wikidata mencatat nomina, Lane dan Wasīṭ jarang menyebut kelas). Itu alasan terbanyak sepuluh angka tetap `partial`. مائة hanya tercatat sebagai ejaan alternatif مِئَة dan tidak dimasukkan.
- **Bulan:** Wiktionary dan Wikidata menggolongkan nama bulan sebagai nama diri dan Wiktionary tidak memberi harakat. Hanya أَبْرِيل dan دِيسِمْبِر masuk, keduanya `partial`; sepuluh bulan lain tidak dimasukkan. Bulan Hijri belum dikerjakan.
- **Hari:** Senin dan Rabu tidak punya entri bernomina di Wiktionary (hanya bentuk lain kata "dua" dan jamak rabī‘). Minggu tidak dimasukkan karena bentuk tanpa al- (أَحَد) berarti "satu" atau "seseorang" dan arti hari hanya ada dengan al-. Sabtu masuk sebagai `partial`: Wiktionary hanya memuat verba, sehingga kelas kata dan register masing-masing hanya satu sumber.
- **Hanya satu sumber untuk lema atau arti:** مائة، بُرْتُقَالِيّ، جَرْي، شِرَاء dan سَلَّة tidak dimasukkan; kata benda pengganti glos kata kerja ("gambar", "lari", "masakan", "bacaan", "lomba") dikumpulkan ulang dan hanya رَسْم yang lolos.
- **Glos yang menunggu keputusan pemilik** (tidak diubah di data; kata tidak dimasukkan kecuali dinyatakan): خَرُوف "domba" lebih luas daripada sumber ("anak domba"); دُكَّان "kios" lebih sempit daripada sumber ("toko", yang sudah dipakai مَتْجَر); أُجْرَة "ongkos" tidak dinyatakan sumber (sumber: sewa, upah); قِطَّة "kucing" hanya tercatat sebagai bentuk feminin قِطّ; وَرْدِيّ "merah muda" lebih kuat daripada sumber ("mawar").
- **Homograf dan bentuk:** رِجْل "kaki" hanya berbeda harakat dari رَجُل "laki-laki" (kelas katanya satu sumber, jadi `partial`). مُشْتَرِي tidak dimasukkan karena bentuk Wiktionary untuk "pembeli" tidak bisa dipastikan dari klaim yang diaudit (مُشْتَرٍ, مُشْتَرِي, dan homograf planet مُشْتَرِيّ). Pemeriksa tolak-ulang menilai جَمَل dengan bentuk جَمْل yang salah dalam paket; tampilan kini memakai جَمَل, dan entri tetap `partial` karena jamaknya satu sumber.
- **Catatan glos untuk pemilik:** قَلْب “jantung” benar untuk organ, tetapi pelajar akan lebih sering menemui “hati” pada pemakaian kiasan dan Qur’ani. رَسْم “gambar” dan مَحَلّ “toko” memakai glos yang sama dengan صُورَة “gambar, foto” dan مَتْجَر “toko”.
- **Glos lebih sempit atau lebih luas daripada sumber** pada entri `partial`: حِصَان, جَمَل (sumber membatasi pada unta jantan), حَيَوَان, بَقَرَة (Wasīṭ hanya mencatat nama surah), قِرَاءَة, طَبْخ ("masakan" hanya sense ketiga Wiktionary), تَصْوِير dan مَبْلَغ.

## Perubahan kode

- `src/lib/content/msa-thematic-vocabulary.ts` (entri), `msa-thematic-claim-audits.ts` (klaim; pola `msa-claim-audits.ts`), pemasangan di `msa-vocabulary.ts`.
- `src/lib/domain/vocabulary/types.ts`: tujuh tema baru di `MSA_TOPICS` dan kelas `numeral`; jamak diperbolehkan untuk bilangan. `src/lib/domain/grammar/lexeme-forms.ts`: bilangan dipetakan ke nomina pada adaptor leksem.
- Arsip: `data/research/msa-thematic-claim-audit-2026-12-10.json` (semua klaim, termasuk `not_found`, penilaian verifikator dan pemeriksa tolak-ulang).
- Tes: `msa-thematic-vocabulary.spec.ts` (baru), serta hitungan di `msa.spec.ts`, `evidence.spec.ts`, `msa-claim-audits.spec.ts` dan e2e `msa-vocabulary`.

## Celah

- Semua tahap dikerjakan model (Sonnet), bukan tinjauan pengajar atau ustadz. Beberapa pemeriksa tidak mengambil ulang sumber.
- Wasīṭ berstatus hak cipta belum jelas dan tidak ada tautan permanen per entri.
- Bulan, dua hari, sebelas kata lain dan sebagian angka belum terverifikasi atau belum masuk; perlu sumber ketiga yang bisa diakses (Wasīṭ untuk nama bulan Hijri, misalnya) atau keputusan pemilik tentang kelas nama diri.
- Ukuran: data audit ikut masuk ke bundel klien lewat `msa-thematic-claim-audits.ts` (sekitar +133 KB mentah dan +14 KB gzip pada potongan kosakata bersama, dan `/kosakata/` bertambah sekitar 0,6 MB HTML mentah). Bila tema bertambah (KB-02, KB-04), muat data audit hanya di `/kosakata/` atau per tema.
- Tes offline tidak bisa memeriksa bahwa jangkar Lane jatuh pada kata kepala (korpus Lane tidak ada di repo); itu diperiksa tangan saat tinjauan.
- Kosakata baru belum terhubung ke pelajaran atau bacaan; itu bagian KB-02 dan KB-04.
