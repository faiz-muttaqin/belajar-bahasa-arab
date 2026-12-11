# Audit KA-05 gelombang 4: keluarga akar untuk verba pelajaran dan kosakata tematik

**11 Desember 2026 · Rencana: [keluarga-akar.md](../plans/keluarga-akar.md) · Gelombang 3: [audit](./2026-12-09-keluarga-akar-ka05-gelombang-3-audit.md) · DZ-03: [audit](./2026-12-10-keluarga-akar-dz03-audit.md) · Semua isi berstatus `draft`**

Dokumen ini mencatat cara 30 akar gelombang 4 dipilih, sumber yang dipakai, akar yang ditunda atau gugur, cara pemeriksaan, dan celah yang tersisa. Seluruh data ditulis dan diperiksa dalam satu sesi, tanpa agen penulis atau pemeriksa (aturan pemilik 10 Desember 2026), dan tanpa Fable. Ini bukan tinjauan ustadz.

## Pemilihan akar

`scripts/rank-lesson-roots.ts` dijalankan ulang dari `main` terbaru (`data/roots/ka05-candidates.json`, kini mengecualikan 150 akar). Pemeringkat menautkan token ke akar secara mekanis dan sebagian akarnya keliru (sama seperti gelombang 2 dan 3: `طالب`, `أكتب`, `فاعل`، `بيب`، `كنه` bukan akar yang belum terkurasi, dan رَأْس tampil di bawah `روس`), jadi akar dipilih manual dengan akar yang benar. Tiga sumber pilihan, sesuai arahan tugas:

- **Verba dan kata pelajaran yang belum punya keluarga** (jumlah berkas pelajaran yang memakai bentuknya menurut pemeringkat pada 11 Desember): ركب 5، بيع 5، عبد 5، ثوب 5، صور 6، جمل 6، كرم 4، رسم 4، طعم 4، قلب 4، نصف 4، نسي 4، خرج 4، درب 4، ءكل 3، ذهب 3، سمع 3، قعد 3، صنع 3، فهم 2، شرب 2، ضرب 2، دفع 2، ربح 2، عقد 2، حكم 2، رءس 2، جسم 2، شعر 2، ءمر 2. Dari daftar tunda gelombang 3 masuk ثوب، صور، نسي، درب.
- **Kosakata tematik KB-03 dan kosakata bisnis** ([audit KB-03](./2026-12-10-msa-thematic-vocabulary-audit.md)): رَأْس، جِسْم، شَعْر (anggota tubuh), قَلْب, جَمَل, رَسْم، تَصْوِير، سِبَاق dan seterusnya; بَيْع، دَفْع، رِبْح، عَقْد، صَنْع، حُكُومَة dari kosakata bisnis dan berita.
- **Doa dan dzikir**: kata-kata dari [doa-dzikir.md](../plans/doa-dzikir.md) sudah tercakup oleh DZ-03; tidak ada akar doa baru yang belum punya keluarga.

Syarat sumber: halaman Appendix Wiktionary dan artikel Lane. Ketiga puluh akar memenuhinya, sehingga gelombang ini tidak memakai entri lema Wiktionary per kata.

**Ditunda (sumber ada, di luar batas 30):** ءمن (halaman Appendix ada; banyak istilah keagamaan, lebih baik bersama tinjauan ustadz), خسر، كلف، سفر، بلد، صلح، سبق، فرق، نقد، قوم، كلم، بصر، نظر، رجع، حبب، رحل، وثق، وزن، ثمر، مشي، ءخذ.

**Ditunda karena belum ada halaman Appendix** (jalur artikel Lane ditambah entri lema Wiktionary, seperti gelombang 2): منع (5 berkas), لون، شمس، نهر، سعر، صعب (4 berkas masing-masing), وقد، نهج، ءذن، ءنف. Ini ditunda, bukan gugur: sumbernya (artikel Lane) ada, tetapi akar tanpa halaman Appendix perlu entri lema per kata dan itu di luar lingkup satu gelombang ini.

**Gugur:** هندس (kata kerja empat huruf dari kata serapan Persia) dan ءرز (kata serapan, "beras"), keduanya tanpa akar Arab yang dapat dibaca; حيي (belum punya sumber terbuka, sejak gelombang 3).

## Sumber per akar

| Keadaan sumber                                                                 | Akar                                                      |
| ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Halaman Appendix, artikel Lane, Maqāyīs, dan data kata kerja Wiktionary        | 29 akar (semua kecuali نسي)                               |
| Halaman Appendix, Maqāyīs, dan data kata kerja; artikel Lane hanya empat entri | نسي (entri kata kerja dasar نَسِيَ tidak ada di korpus Lane) |

- **Halaman Appendix Wiktionary:** 30 halaman baru lewat `scripts/build-root-families.ts` (jeda 2,5 detik, User-Agent generik tanpa data pemilik, 11 Desember 2026); total 129 halaman. Hamza ditulis ء seperti Wiktionary (ءكل، رءس، ءمر).
- **Lane:** `root-articles.json` 115 menjadi 145 akar. Ejaan: Lane menulis أكل dan أمر sebagai `اكل` dan `امر` (alif tanpa hamza), رءس sebagai `رأس`, dan نسي sebagai heading `نسو and نسى` (4 entri). Artikel كرم ada tiga kali di korpus (`uk0.xml` hanya judul satu entri, `uk1.xml` dan `uq2.xml` isinya sama kecuali penanda `(tropical:)` dan `‡`): disimpan `uk1.xml` (`--pick كرم=uk1.xml`); ذهب ada di kedua berkas ذ dengan isi sama, disimpan `u_0.xml` (`--pick ذهب=u_0.xml`). Artikel جسم memuat entri-entri terakhirnya akar lain (ج س و, entri 1016 sampai 1019); cabang jsm hanya memakai entri ج س م. Artikel Lane قلب memuat قَالَب (cetakan), yang menurut Lane kata serapan Persia; tidak dijadikan cabang.
- **Maqāyīs:** judul entri memakai hamza (أكل، أمر، رأس). Halaman menurut penanda OpenITI; salinan diunduh ulang ke luar repositori hanya untuk verifikasi kutipan. Dua cacat salinan dicatat di data: entri نصف terpotong penanda judul di tengah kata (والإ / نصاف) dan uraian asal kedua (جنس من الخدمة والاستعمال) tidak ada; entri فهم hanya satu kalimat.
- `lex.zip` tidak dipakai.

## Hasil

416 cabang untuk 30 akar (rata-rata 13,9; 8 sampai 19 per akar), sehingga total **2.249 cabang untuk 150 akar**. Per akar: rkb 19، bya 15، abd 15، thwb 15، swr 12، jml 14، krm 14، rsm 12، tam 15، qlb 15، nsf 8، nsy 10، khrj 15، drb 11، akl 16، dhhb 12، smaa 16، qad 14، sna 15، fhm 12، shrb 15، dhrb 16، dfa 15، rbh 13، aqd 17، hkm 15، ras 11، jsm 10، shar 14، amr 15. Jenis: fi‘il 151, maṣdar 67, isim fā‘il 25, isim maf‘ūl 33, isim makān/zamān 17, ṣīghat mubālaghah 10, ṣifah musyabbahah 7, isim tafḍīl 3, isim alat 5, isim jamid 5, isim manṣūb 1, taṣghīr 1, jenis belum ditentukan 91 (22%). `confidence`: tinggi 342, sedang 67, rendah 7; tidak ada cabang berkepercayaan tinggi yang hanya bersandar pada satu keluarga sumber (empat yang hanya bersumber Lane diturunkan ke sedang). Tidak ada cabang yang hanya punya glos Inggris. 15 cabang berregister `msa`. 30 cabang berpenanda `awaitsUstadz`. 11 akar memakai `core.senses` (abd، swr، jml، krm، rsm، qlb، nsy، khrj، dhhb، shar، amr). 122 pernyataan arah makna wazan di `link`, semuanya berlabel "(kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris)".

## Pemeriksaan

**Cara kerja.** Setiap akar dibaca dari dossier lokal (wikitext Appendix, data kata kerja, semua entri Lane dengan teks penuh bila dipakai, entri Maqāyīs dengan penanda halaman), lalu berkasnya ditulis langsung, tanpa agen. Glos Indonesia dan kalimat percabangan ditulis dari teks entri yang dikutip dan dicocokkan sendiri ke Lane dan Wiktionary; arti yang hanya ada di Wiktionary diberi `register: 'msa'` bila modern, `confidence` sedang atau rendah, dan catatan.

**Otomatis.**

- `scripts/roots/check-families.ts` (dijalankan dengan `MAQAYIS_TXT=<salinan OpenITI di luar repositori> bun scripts/roots/check-families.ts <slug> ...`; pembantunya `scripts/roots/maqayis_lookup.py`; sebelumnya alat lokal): validator proyek; setiap locator Lane, entri kata kerja, dan halaman Appendix ada; kutipan inti persis (Lane, Wiktionary, Maqāyīs di halaman yang tercantum); setiap lema muncul di salah satu sumber yang dikutipnya; tidak ada ID ganda. Semua 30 akar: 0 error, 0 peringatan.
- Pemindaian lokal kedua: setiap kata Arab di `link` dan `note` yang bukan lema ditemukan di salah satu teks sumber (Lane, Maqāyīs, data kata kerja, Appendix). Satu-satunya temuan di luar pola wazan adalah nama penyair, yang ditulis ulang dalam huruf Latin.
- `root-families.spec.ts`, `card-data.spec.ts`, `root-cards.spec.ts` (di CI): locator, revisi, kutipan Inggris persis, anggaran ukuran. Tiga tes memakai ضرب sebagai contoh akar yang belum terkurasi; kini memakai نظر.

**Perbaikan setelah tinjauan PR #140.** Glos yang memuat arti modern yang tidak dicatat sumber dibuang (قلب: اِنْقِلَاب tanpa "kudeta"، خرج: إِخْرَاج tanpa "penyutradaraan"، ركب: مُرَكَّب tanpa "senyawa"); arti modern yang tercatat di Wiktionary kini tanpa label "(arti modern)" di glos dan memakai `register: 'msa'`; مُذْهَب (ذهب) tidak lagi dikaitkan dengan "aliran" (arti مَذْهَب, kata lain); رَبَّحَ (ربح) mendahulukan arti memelihara monyet; مَرْبَح bertipe maṣdar (Appendix mencatatnya di maṣdar bentuk I); رَأَّسَ (رءس) naik ke tinggi karena Lane mencatat رَأَّسْتُهُ langsung; طُعْمَة memuat "hidangan; umpan" dari Wiktionary. Dua usulan tidak diterapkan karena sumber tidak mendukung: نَسِيّ (halaman Appendix mencatatnya sebagai kata sifat tanpa glos) dan arti "kaidah" untuk قَاعِدَة (Wiktionary hanya "base"). Ada tes baru yang menolak glos berisi "arti modern", dan tes tidak lagi memakai akar nyata sebagai contoh akar tak terkurasi (diganti akar sintetis `ظظظ`; tiga tes e2e memakai verba جَذَبَ, yang bisa diganti bila gelombang berikutnya mengurasinya).

**Temuan selama penulisan (sudah diterapkan).** Arti yang bukan milik akar dibuang atau dicatat: صار يصير ("menjadi") di swr berasal dari akar ص ي ر; قَالَب (cetakan) di qlb adalah kata serapan menurut Lane; entri كيل dan وكل yang ikut masuk ke dossier akl dari data kata kerja bukan akar ini dan tidak dipakai; satu cabang rkb (`rkb-markub`) yang semula menyebut Lane untuk kata yang tidak ada di teks Lane diperbaiki. Lema ganda dengan dua arti (ثَوْب "kembali" dan "pakaian"، قَلْب "hati" dan "pembalikan"، ذَهَب "emas" dan kata kerja "pergi" pada dhhb) diberi ID terpisah.

## Yang belum bisa dipastikan (tetap terbuka)

- **Tidak ada pemeriksa kedua.** Penulis dan pemeriksa adalah satu sesi (aturan pemilik); pemeriksaan otomatis menangkap lema, kutipan, dan locator, tetapi bukan ketepatan arti Indonesia atau penilaian apakah sebuah arah wazan sejalan. Tinjauan independen oleh sesi utama dan, pada akhir jalur, ustadz tetap diperlukan (ADR-004 D-9).
- **Halaman Maqāyīs** mengikuti penanda halaman OpenITI dan belum dicocokkan dengan cetakan Hārūn; harakat pada teks Ibnu Fāris yang ditulis di penjelasan adalah bacaan penulis.
- **Atribusi di dalam Lane** (Ṣiḥāḥ, Qāmūs, Tāj al-‘Arūs, dan lain-lain) mengikuti Lane dan tidak dicek ke kitab asalnya. Keterangan dalam kurung siku di Lane adalah tambahan Lane sendiri; beberapa catatan di data menyebutnya.
- **Akar dengan sumber tipis:** نسي (Lane hanya empat entri; cabang bertumpu pada Ibnu Fāris, Wiktionary, dan data kata kerja; sebagian besar sedang), نصف (artikel Lane sembilan entri; asal kedua Ibnu Fāris tanpa uraian di salinan), فهم (Ibnu Fāris satu kalimat), درب (Wiktionary menduga ini bukan akar sungguhan dan Lane menyebut دَرْب kata serapan; cabang دَرْب berkepercayaan rendah).
- **Akar tanpa satu makna inti:** swr (Ibnu Fāris menyebut kata-katanya terpisah), amr (lima asal menurut Ibnu Fāris; asal kelima, keheranan, tidak dipakai, dan cabang "urusan" bergabung dengan "perintah" pada `أَمْر`). Nomor asal yang tampil mengikuti urutan Ibnu Fāris atau pengelompokan penulis seperti dicatat di `core.id`.
- **Arti modern hanya dari Wiktionary** (15 cabang `msa`): مَطْعَم "restoran", مَصْنَع "pabrik"، صِنَاعَة "industri"، مِدْفَع "meriam" (Lane mencatatnya dalam kurung siku)، تَخَرَّجَ "lulus"، تَقَاعَدَ "pensiun"، مُدَرِّب "pelatih"، سَمَّاعَة "alat dengar"، مَرَاسِم "upacara"، حُكُومَة "pemerintah"، تَصْنِيع "industrialisasi"، تَآمَرَ "bersekongkol"، عَقِيد "kolonel"، صَنَّعَ، مُصْطَنَع. Arti seperti "kudeta" untuk اِنْقِلَاب, "persekongkolan" untuk مُؤَامَرَة, dan "kaidah" untuk قَاعِدَة tidak ada di sumber dan sengaja tidak dipakai.
- **Pernyataan arah makna wazan** adalah pengetahuan sharaf umum tanpa rujukan kitab (diberi label); kalimat arah tertulis hanya bila arti sumber mengikutinya, dan dinyatakan bila tidak (mis. `rsm-tarassama`, `qlb-aqlaba`, `drb-adraba`, `dhrb-adraba`).
- **Aturan `awaitsUstadz`:** sama dengan gelombang sebelumnya: cabang yang artinya memuat istilah ibadah, nama Allah, atau keyakinan diberi tanda dan hanya dijelaskan secara bahasa. Setelah tinjauan PR ditambahkan `abd-abd` (hamba Penciptanya), `thwb-thawwab` (kembali kepada Allah), dan `bya-mubayaah` (janji setia).
- **Kata keagamaan dan nama Allah** hanya dijelaskan secara bahasa dan menunggu ustadz (30 cabang bertanda): keluarga عبد (عَبَدَ، عِبَادَة، عَابِد، مَعْبُود، تَعَبَّدَ، مَعْبَد), ثوب (ثَوَاب، أَثَابَ، إِثَابَة), حكم (حَكَم، حَكِيم), سمع (سَمِيع), عقد (عَقِيدَة، اِعْتَقَدَ، اِعْتِقَاد), كرم (كَرِيم), صور (مُصَوِّر), شعر (مَشْعَر، شَعِيرَة), ذهب (مَذْهَب), بيع (بَيْعَة), ضرب dan ربح (مُضَارَبَة dan مُرَابَحَة sebagai akad), أمر (النفس الأمارة). Ayat Qur’an yang dikutip Ibnu Fāris dan Lane di entri-entri ini tidak diulang.
- **Jenis yang dipilih lewat `kindEvidence`** sering bersandar pada arti di Lane atau data kata kerja, bukan pernyataan jenis eksplisit (praktik gelombang sebelumnya). 91 cabang sengaja dibiarkan belum ditentukan.
- **Ukuran data di klien:** tidak berubah bentuknya setelah pemisahan bundle (#124); kartu dan indeks pencarian diturunkan dari `rootFamilies`, dan anggaran ukuran diuji di `card-data.spec.ts` dan `root-family-bundle.e2e.ts`.
- **Akar yang belum masuk:** daftar ditunda di atas; pemeringkat masih salah membaca sebagian bentuk kata, sehingga pilihan akhir tetap manual.
