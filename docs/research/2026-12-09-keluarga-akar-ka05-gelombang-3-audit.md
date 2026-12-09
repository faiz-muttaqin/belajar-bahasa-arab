# Audit KA-05 gelombang 3: keluarga akar untuk kosakata pelajaran

**9 Desember 2026 · Rencana: [keluarga-akar.md](../plans/keluarga-akar.md) · Gelombang 1: [audit](./2026-12-01-keluarga-akar-ka05-audit.md) · Gelombang 2: [audit](./2026-12-04-keluarga-akar-ka05-gelombang-2-audit.md) · Semua isi berstatus `draft`**

Dokumen ini mencatat cara 30 akar gelombang 3 dipilih, sumber yang dipakai, akar yang tertunda atau gugur, dan hasil pemeriksaan bahasa. Penulisan data dilakukan model Sonnet 5.5 (enam penulis paralel, tiga sampai enam akar per kelompok). Pemeriksaan dilakukan dalam tiga putaran, dengan pembagian kerja yang berubah di tengah jalan karena biaya (lihat "Putaran pemeriksaan"). Ini bukan tinjauan ustadz.

## Pemilihan akar

`scripts/rank-lesson-roots.ts` dijalankan ulang dari `main` terbaru (daftar kandidat kini mengecualikan 104 akar setelah gelombang ini). Pemeringkat menautkan token ke akar secara mekanis dan sebagian akarnya keliru, jadi 30 akar dipilih manual dengan akar yang benar: غلق (أغلق، مغلق), فيد (أفاد، مفيد), وحد (أحد، واحد), سمو (سامي، أسماء), لقي (لاقى، لقاء), ندو (نادي، نداء), dan seterusnya; baris kandidat seperti `طالب`, `أكتب`, `فاعل`, `قلل`، `لين`، `كنه`, dan `بيب` bukan akar yang belum terkurasi (bentuk kata dari akar yang sudah ada atau salah baca). Daftar dan slug: `KA05_WAVE3_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`.

Urutan menurut jumlah berkas pelajaran yang memakai bentuk akar itu: غلق، فيد، وحد، سمو، لقي، وقع، ندو، هتف، قبل، بني، سعد، شرع، مكن، جرب، وجد، تجر، شهد، عطو، طفل، مرر، نقص، نزل، ملء، لفف، فضل، وفق، خير، غير، ثلج، قضي. Akar yang gugur di gelombang 1 hanya karena sumber dan kini masuk dengan sumber lain: طفل (artikel Lane saja, ditambah entri lema).

Ditunda (sumber ada, pemakaian di bawah batas 30 akar): نهر، ثوب، سعر، صعب، نسي، صور، درب، شخص، هندس، ءرز, dan akar berikutnya di daftar kandidat. Gugur: حيي (الحياة، المحيا): tidak ada halaman Appendix dan tidak ada artikel Lane dengan ejaan حيي atau حي (heading حيو di Lane tidak berisi entri); entri lema per kata belum diambil, sehingga akar ini tidak ditampilkan. Akar yang dikenal pemeringkat lewat bentuk ambigu (مءي، موء، ربو، ربى، ءحد dan lain-lain) tidak dipilih.

## Sumber per akar

| Keadaan sumber                                                            | Akar                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Halaman Appendix, artikel Lane, Maqāyīs, dan data kata kerja Wiktionary   | 25 akar (mrr tidak mengutip data kata kerja walau tersedia, dan ملء tidak mengutip Maqāyīs karena tidak ada entrinya): غلق، وحد، سمو، لقي، ندو، قبل، بني، سعد، شرع، مكن، جرب، وجد، شهد، عطو، مرر، نقص، نزل، ملء، لفف، فضل، وفق، خير، غير، ثلج، قضي |
| Lane, Maqāyīs, data kata kerja, dan entri lema Wiktionary; tanpa Appendix | 4 akar: فيد، وقع، تجر، طفل (13 entri lema)                                                                                                                                                                                                         |
| Halaman Appendix, Maqāyīs, dan data kata kerja; tanpa artikel Lane        | هتف                                                                                                                                                                                                                                                |

- **Halaman Appendix Wiktionary:** 26 halaman baru lewat `scripts/build-root-families.ts` (jeda 2,5 detik, User-Agent generik tanpa data pemilik); total 88 halaman. Empat akar tidak punya halaman (`appendix: false`).
- **Entri lema Wiktionary:** 13 entri untuk فيد (`مفيد`, `فائدة`, `أفاد`, `إفادة`), وقع (`موقع`, `توقيع`, `وقع`), تجر (`تجارة`, `تاجر`, `متجر`, `تجر`), dan طفل (`طفل`, `طفولة`), ditambah `ثلاجة` untuk ثلج (akar ini punya halaman Appendix, tetapi halaman itu hanya mencatat "mesin salju" untuk ثَلَّاجَة, kata yang dipakai pelajaran untuk lemari es); total 28 entri di `data/third-party/wiktionary-roots/lemmas/`. Registri sumber: hanya angka di `caveat` `wiktionary-roots` yang berubah (88 halaman, 28 entri).
- **Lane:** `root-articles.json` 70 menjadi 99 akar (29 baru; هتف tidak punya artikel); 70 akar lama tidak berubah (dicek entri demi entri). Ejaan: Lane menulis huruf akhir lemah sebagai ى dan beberapa akar dengan huruf lain, sehingga `لقي=لقى`, `ندو=ندى`, `بني=بنى`, `قضي=قضى`, `مرر=مر`, `لفف=لف`, `ملء=ملأ`.
- **Artikel Lane ganda:** قبل dan قضي muncul di `uq1.xml` dan `uq2.xml` (lihat gelombang 2); isinya sama setelah pemisah, penanda sense, dan spasi disamakan, kecuali penanda `[2] -bN-` yang ada di satu salinan dan tidak di yang lain. Disimpan `uq1.xml`; `uq0.xml` memuat artikel قبل tanpa entri (hanya judul) dan tidak disimpan. مرر punya dua artikel Lane yang berbeda (`um0.xml` 31 entri dan `um1.xml` 2 entri); keduanya disimpan, dan hanya artikel pertama dipakai.
- **Maqāyīs:** judul entri dua huruf untuk akar ganda dan lemah: مرر di (مر), لفف di (لف), ندو di (ندي); ملء tidak punya entri di Maqāyīs (tidak ada kutipan). Salinan OpenITI untuk verifikasi diunduh ulang ke luar repositori (revisi yang dipatok di registri) karena salinan lama hilang saat pembersihan folder sementara; tidak disimpan di repositori. `lex.zip` tidak dipakai.

## Hasil

462 cabang untuk 30 akar (rata-rata 15,4; 11 sampai 20 per akar), sehingga total **1.578 cabang untuk 104 akar**. Jenis: fi‘il 157, maṣdar 112, isim fā‘il 37, isim maf‘ūl 22, isim manṣūb 10, isim makān/zamān 8, isim jamid 7, isim tafḍīl 5, mubālaghah 4, isim alat 3, ṣifah musyabbahah 3, taṣghīr 2, jenis belum ditentukan 92. `confidence`: tinggi 291, sedang 162, rendah 9; tidak ada cabang berkepercayaan tinggi yang hanya bersandar pada satu keluarga sumber. Tidak ada cabang yang hanya punya glos Inggris. 15 cabang berregister `msa`. 35 cabang berpenanda `awaitsUstadz` (antara lain وَاحِد، أَحَد، شَهَادَة، شَهِيد، قِبْلَة، شَرِيعَة، تَنْزِيل، تَوْفِيق، قَضَاء، اِسْتِخَارَة). 7 akar memakai `core.senses` (fyd، lqy، ndw، mkn، jrb، mrr، ghyr). Persentase cabang `belum-ditentukan` (20%) lebih tinggi daripada gelombang 2 (14%) karena pola ambigu dan akar lemah.

## Pemeriksaan otomatis

- `check2.ts` (alat lokal di luar repositori; turunan `check-family.ts`): validator proyek, setiap locator Lane, Wiktionary (Appendix atau entri lema), dan data kata kerja ada; kutipan inti persis; kutipan Maqāyīs persis di halaman yang tercantum; setiap lema muncul di sumber yang dikutipnya. Semua 30 akar 0 error. Satu peringatan: ملء tanpa kutipan Maqāyīs di `core`, karena tidak ada entrinya.
- `root-families.spec.ts` dan `classify.spec.ts` (di CI): locator, revisi, checksum entri lema, kutipan Inggris persis. Pemeriksaan otomatis `sources` keluarga terhadap sumber yang dipakai: lulus untuk 30 akar baru.

## Putaran pemeriksaan

Pembagian kerja berubah selama gelombang ini karena pemeriksaan Fable memakan token jauh lebih banyak daripada perkiraan. Aturan baru dari pemilik: pemeriksaan yang bisa dicek ke referensi (Wiktionary, Lane, Maqāyīs, wikitext tersimpan) dikerjakan Sonnet dengan mencocokkan ke referensi itu; Fable hanya untuk butir yang tidak bisa diselesaikan referensi, dan dijalankan satu agen sekali jalan.

| Putaran | Pemeriksa                                                     | Temuan  | Salah   | Tidak didukung sumber | Terlalu kuat | Saran          |
| ------- | ------------------------------------------------------------- | ------- | ------- | --------------------- | ------------ | -------------- |
| 1       | Fable, lima kelompok paralel (sebelum aturan baru)            | 228     | 21      | 25                    | 32           | 150            |
| 2       | Fable, empat kelompok paralel (F1 sampai F4)                  | 35      | 2       | 0                     | 2            | 31             |
| 2       | Sonnet dengan referensi (F5: fdl، wfq، qdy، khyr، ghyr، thlj) | 24      | 1       | 2                     | 1            | 20             |
| 3       | Sonnet dengan referensi, khusus butir berat putaran 2         | 7 butir | 0 belum |                       |              | 13 saran kecil |
| 3       | Fable, satu agen berurutan, 7 butir penilaian linguistik      | 7 butir |         |                       |              |                |

Putaran 1 dihentikan satu kali di tengah jalan atas permintaan jeda (empat dari lima kelompok diulang). Semua temuan salah, tidak didukung sumber, dan terlalu kuat diterapkan setelah dicocokkan dengan teks sumber; usulan pemeriksa yang tidak didukung sumber ditolak dengan alasan. Saran diterapkan bila meningkatkan ketepatan; cabang baru ditambahkan bila bersumber.

Contoh temuan putaran 1 yang terberat:

- **Atribusi dan terjemahan terbalik:** `tfl-tuffila` (فهذا هو الأصل dibaca "asal pemakaian ini", pelaku فرفقنا بها terbalik); `smw` (وكل عال مطل: "menaungi" padahal مطل, menjulang di atas); `whd-wahd` (mudhāf, bukan mudhāf ilaih; لا ينسج غيره); `shd-shuhud` (kalimat Ibnu Fāris tentang cairan pada kepala bayi dibaca sebagai jamak "saksi"); `nzl-nizal` (نَزَالِ, kata berharakat lain); `mla-mala-assembly` (ejaan مُلَآء dan keterangan TA yang milik jamak مَلِيء).
- **Arti milik kata berharakat lain:** `jrb-jarraba` (arti bentuk pasif جُرِّبَ); `wqa-waq` (الحفى milik وَقَع); `fdl-tafaddala` ("merendahkan diri" padahal "berkenan"); `qdy-iqtada` (singkatan "MA" dibaca Muḥīṭ padahal Muqaddimat al-Adab).
- **Sumber yang tidak memuat lemanya:** `w` (halaman Appendix) dikutip untuk kata yang tidak tertulis atau hanya `IV=+` (glq، whd، sad، fdl، thlj، htf), atau untuk lema dengan harakat lain (`htf-hatf`: Appendix menulis هَتَف, bukan هَتْف); Maqāyīs dikutip untuk kata yang tidak ada di dalamnya (`tjr-tajara`).
- **Klaim terlalu kuat:** `core.short` berbentuk "X; dari situ Y" di glq، whd، smw، wjd، mkn (percabangan tanpa sumber); nomor asal memakai indeks larik (0, 1) padahal tampilan menulis "Asal ke-1, ke-2"; "satu asal sahih" untuk أصل واحد (whd); `qbl` (jembatan makna "menerima = menyambut" tanpa sumber); `tjr` (kaidah makna bentuk VI karangan); confidence tinggi untuk cabang satu sumber.
- **Wazan dan jenis:** `ghyr-gara-jealous` (فَعَلَ diganti فَعِلَ; data kata kerja menulis `i~a`); `khyr-khiyar` (maṣdar padahal Lane: kata benda dari الاختيار; jenis dikembalikan ke belum ditentukan).
- **Kata keagamaan:** peribahasa dan penjelasan nama Allah di `jrb-mujrib`, `shd-shahid-martyr`, `shra-shariah`, dan contoh doa di `khyr` dibuang; `shra-ishtaraa` diberi `awaitsUstadz`.
- **ID cabang:** beberapa ID tidak cocok dengan lemanya dan diganti sebelum rilis (lima di shra, `lqy-lugyah` menjadi `lqy-luqyah`, `jrb-jarib-adj` menjadi `jrb-jarib-sifah`, `tjr-mutjarah` menjadi `tjr-matjarah`).

Putaran 2 terutama menemukan sisa kecil: kata ganda dan salah ketik (`smw-sama`, `jrb-ajraba`), atribusi yang terlalu kuat (`qbl-istiqbal`, `bny-bint`, `fdl-fadlah`), glos yang tidak ada di entri yang dikutip (`khyr-khiyar`), dan catatan tentang akar lain (`ghyr-aghara`). Beberapa di antaranya adalah regresi dari perbaikan putaran 1.

Putaran 3 oleh Sonnet memeriksa butir berat putaran 2 (delapan butir ditambah perubahan dari putusan Fable, dikelompokkan menjadi tujuh): enam selesai dan satu selesai-sebagian, yaitu `wfq-tawfiq`, yang link-nya menyatakan secara keliru bahwa artikel مَحْضَر tidak ada di data tersimpan (entri itu ada di artikel Lane untuk akar حضر, `u_H0.xml#entry-1597`); link dikoreksi. Tiga belas saran kecil ikut diterapkan (antara lain "tamu" menjadi "orang" di `qbl-istiqbal`, ejaan Lane di link `tjr-matjarah`, atribusi kurung siku di `smw-sama`, sumber di `ghyr-aghara` dan `bny-bint`).

Satu agen Fable berurutan menilai tujuh butir yang tidak bisa diputuskan referensi tersimpan (hasil di `SCR` penulis, ringkas di sini): bacaan `مَتْجَرَة` (bukan مُتْجَرَة) untuk tjr (confidence sedang, dicatat belum dicek ke cetakan Lane); catatan صادفته (bukan صادقته) di `wfq-wafaqa`; rumusan "a pleading" untuk `wfq-tawfiq`; jenis `ghyr-ghayran` menjadi ṣifah musyabbahah (فَعْلَان); rumusan inti dan placement ابن/بنت/بُنَيّ di `bny` dinilai jujur dan cukup (cabang dipertahankan dengan catatan bahwa Ibnu Fāris menaruhnya di entri (بنو)); اِسْتَقْضَيْتُهُ di `qdy-istaqda`, jenis `ghyr-ghayr`، `ghyr-ghayur`، `khyr-mukhtar`، `khyr-ikhtiyariyy`، `fdl-afdal`، `thlj-thalij`، `whd-wahid`, dan wazan فَعِلَ untuk غَارَ dinilai wajar. Pemeriksa mengambil rujukan kamus klasik dari ingatan, sehingga butir itu belum dicocokkan ke cetakan.

## Yang belum bisa dipastikan (tetap terbuka)

- **Halaman Maqāyīs** mengikuti penanda halaman OpenITI (penanda menutup halaman) dan belum dicocokkan dengan cetakan Hārūn. Harakat pada teks Arab Ibnu Fāris yang ditulis di kalimat penjelas adalah bacaan penulis, karena salinan OpenITI tidak berharakat; beberapa ditandai di `note`.
- **Atribusi di dalam Lane** (singkatan Ṣiḥāḥ, Qāmūs, Tāj al-‘Arūs, Miṣbāḥ, Asās, Muqaddimat al-Adab dan lain-lain) mengikuti Lane dan tidak dicek ke kitab asalnya. Keterangan dalam kurung siku di Lane adalah tambahan Lane sendiri; beberapa singkatan (mis. "MA" dibaca Muqaddimat al-Adab) adalah tafsiran penulis dan pemeriksa.
- **Harakat مَتْجَرَة** (tjr): keputusan proyek, berdasarkan penilaian bahwa ḍammah di salinan digital Lane salah ketik (jamak مَتَاجِر cocok dengan مَفْعَلَة); belum dicek ke cetakan Lane atau Tāj al-‘Arūs.
- **Penilaian `w` (halaman Appendix)** didasarkan pada wikitext tersimpan (parameter `ar-verb forms`), bukan halaman yang dirender.
- **Akar dengan sumber tipis:** empat akar tanpa halaman Appendix dan satu tanpa artikel Lane bersandar pada lebih sedikit sumber; cabang satu sumber `confidence` sedang atau rendah (162 sedang, 9 rendah). Arti modern (مَوْقِع "situs web", مَتْجَر "toko", نَادٍ "klub", هَاتِف "telepon", مُعْطَيَات "data", ثَلَّاجَة "lemari es", مُشَاهِد "penonton") bersumber Wiktionary saja dan berregister MSA bila ditandai.
- **`bny` (ابن، بنت، بُنَيّ):** dimasukkan karena Lane memuatnya di artikel akar بنى, padahal Ibnu Fāris menaruhnya di entri (بنو); rumusan di `core.id` dan `note` menyatakannya. Keanggotaan kata-kata ini pada akar tetap penilaian linguistik.
- **Jenis yang dipilih lewat `kindEvidence`** sering bersandar pada arti di Lane atau data kata kerja, bukan pernyataan jenis eksplisit (praktik gelombang sebelumnya). 92 cabang sengaja dibiarkan belum ditentukan.
- **Kata Asmaul Husna dan istilah ibadah** hanya dijelaskan secara bahasa dan menunggu ustadz (35 cabang bertanda).
- **Seluruh pemeriksaan dilakukan model** (Fable dan Sonnet). Tinjauan ustadz menyeluruh di akhir jalur tetap diperlukan (ADR-004 D-9).
- **Ukuran data di klien:** data akar kini sekitar 1,25 MB mentah (sekitar 223 KB gzip) di bundle klien, 33% lebih besar daripada sebelum gelombang ini (gelombang 3 menambah sekitar 400 KB mentah, sekitar 77 KB gzip, di tiap chunk yang memuat `rootFamilies`; ukuran serialisasi, bukan chunk hasil build). Pemisahan bundle dicatat sebagai tindak lanjut, bukan bagian PR ini.
- **Pemeringkat** masih salah membaca sebagian bentuk kata; pilihan akar akhir manual.
- **Akar yang belum masuk:** daftar ditunda di atas, serta حيي (belum ada sumber).
