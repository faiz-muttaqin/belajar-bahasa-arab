# Audit KA-05 gelombang 2: keluarga akar untuk kosakata pelajaran

**4 Desember 2026 · Rencana: [keluarga-akar.md](../plans/keluarga-akar.md) · Gelombang 1: [audit](./2026-12-01-keluarga-akar-ka05-audit.md) · Semua isi berstatus `draft`**

Dokumen ini mencatat cara 32 akar gelombang 2 dipilih, sumber yang dipakai, akar yang gugur, dan hasil tiga putaran pemeriksaan bahasa oleh Fable. Penulisan data dilakukan model Sonnet 5.5 (enam penulis paralel, satu per kelompok empat sampai enam akar). Pemeriksaan arti, penjelasan makna inti, kalimat percabangan, wazan, jenis kata, dan sumber oleh Fable. Ini bukan tinjauan ustadz.

## Pemilihan akar

`scripts/rank-lesson-roots.ts` dijalankan ulang (daftar sebelumnya masih mencatat 12 akar pilot sebagai yang terkurasi). Hasilnya, `data/roots/ka05-candidates.json`, kini mengecualikan 74 akar. Pemeringkat menautkan token ke akar secara mekanis dan sebagian akarnya salah (`طالب`, `أكتب`, `فاعل` bukan akar; باب dicatat di bawah `بوب` dan `بيب`; ماء di bawah `مءي` dan `موء`; أراد, أدار, أحد, سامى adalah bentuk kata, bukan akar). Karena itu 32 akar gelombang 2 dipilih manual dari urutan itu, dengan akar yang benar: بوب (باب), موه (ماء), رود (أراد), دور (أدار). Daftar dan slug: `KA05_WAVE2_ROOTS` di `src/lib/domain/roots/pilot-roots.ts`.

Urutan pemakaian di pelajaran: بوب، بيت، موه، فعل، سوق، قلم، وظف، رجل، نظف، سبب، مرض، رود، قدم، عدد، سجل، قصر، لعب، بدء، حمر، علن، عظم، ءخر، مطر، عود، نظم، ءرض، دور، حسن، ركز، شرك، ذكر، قرر. Dua belas dari 14 akar yang gugur di gelombang 1 (سوق، رجل، نظف، رود، بيت، سجل، لعب، عدد، سبب، قرر، قدم، ذكر) hanya karena tidak ada halaman Appendix atau artikel Lane kini masuk dengan sumber lain, dan `confidence` diturunkan untuk cabang satu sumber. طفل dan نسي juga gugur di gelombang 1 dan sekarang memenuhi syarat sumber (طفل: ada artikel Lane; نسي: ada halaman Appendix) tetapi pemakaiannya di pelajaran di bawah batas 32 akar ini (empat berkas), sehingga menunggu gelombang berikutnya.

## Sumber per akar

| Keadaan sumber                                                        | Akar                                                                                |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Lane, Maqāyīs, dan data kata kerja Wiktionary; tanpa halaman Appendix | بوب، بيت، سوق، رجل، رود، سجل، لعب، بدء (8)                                          |
| Seperti di atas, ditambah entri lema Wiktionary per kata (14 entri)   | موه، قلم، وظف، نظف (4): artikel Lane-nya hanya satu sampai tiga entri pendek        |
| Halaman Appendix, Maqāyīs, dan data kata kerja; tanpa artikel Lane    | سبب، عدد، دور، قرر (4)                                                              |
| Semua sumber                                                          | فعل، مرض، قدم، قصر، حمر، علن، عظم، ءخر، مطر، عود، نظم، ءرض، حسن، ركز، شرك، ذكر (16) |

Sumber yang berubah atau bertambah:

- **Halaman Appendix Wiktionary:** 20 halaman baru diambil dengan `scripts/build-root-families.ts` (jeda 2,5 detik, User-Agent generik tanpa data pemilik); total 62 halaman. Dua belas akar tidak punya halaman (delapan baris pertama tabel di atas ditambah موه، قلم، وظف، نظف) dan ditandai `appendix: false`.
- **Entri lema Wiktionary:** 14 entri kata (`ماء`, `مياه`, `موه`; `قلم`, `مقلمة`, `تقليم`; `وظيفة`, `موظف`, `توظيف`, `وظف`; `نظيف`, `نظافة`, `تنظيف`, `نظف`) disimpan di `data/third-party/wiktionary-roots/lemmas/` dan dikutip lewat sumber `wiktionary-roots` dengan locator `Wiktionary, entri <judul>, rev. <revisi>`. Registri sumber tidak berubah selain angka di `caveat` `wiktionary-roots` (42 menjadi 62 halaman, ditambah 14 entri).
- **Lane:** `data/third-party/lane/root-articles.json` kini memuat 70 akar (28 baru). Empat akar tidak punya artikel dengan ejaan itu (سبب، عدد، دور، قرر). Entri 42 akar lama tidak berubah (dicek entri demi entri). Ejaan hamza: `بدء=بدأ`, `ءخر=اخر`, `ءرض=ارض`.
- **Artikel Lane ganda (قدم، قلم، ذكر).** Korpus yang dipatok memuat dua berkas yang saling tumpang tindih: `uq1.xml` dan `uq2.xml` (huruf ق; `uq2.xml` lebih tua dan terus berlanjut ke huruf ك), serta `u_0.xml` dan `ua0.xml` (huruf ذ). Setelah pemisah antarsense dan spasi disamakan, kedua salinan tiap artikel berisi entri dan kata yang sama (قدم 21 entri, قلم 3 entri, ذكر 35 entri; salinan ذكر hanya berbeda spasi di akhir baris). Yang dipilih: `uq1.xml` untuk قدم dan قلم, karena memuat penanda sense yang disimpan pengekstrak (414 elemen `milestone`, melawan 43 di `uq2.xml` yang lebih besar) dan batasnya sesuai huruf; `u_0.xml` untuk ذكر, karena lebih dulu di manifest. Pilihan ini tidak mengubah satu kata pun di artikel. Opsi `--pick` ditambahkan ke `scripts/lane/extract_lane_roots.py`.
- **Maqāyīs:** akar ganda ditulis Ibnu Fāris dengan dua huruf: سبب di bawah (سب), عدد di (عد), قرر di (قر). Penulis memakai parameter judul di `maqayisRef`.

## Perubahan alat dan validator

- `build-root-families.ts` melewati akar tanpa halaman Appendix dan mengambil entri lema untuk akar yang mendaftarkan `lemmas`.
- `root-families.spec.ts` menerima akar tanpa halaman Appendix (tidak boleh ada revisi atau locator Appendix), memeriksa revisi dan checksum entri lema, dan locator `Wiktionary, entri …`.
- `matchesRoot` menerima dua pembacaan baru (diuji di `classify.spec.ts`): ه terakhir yang tampil sebagai hamza (مَاء dari موه) dan huruf bertasydid yang menutup dua radikal kembar (عَدَّ dari عدد). Wazan bentuk bertasydid tidak dibaca otomatis; cabangnya memakai `kindEvidence` atau `belum-ditentukan`.
- Diagram dan halaman `/akar/` tidak berubah. Tes e2e daftar akar kini memeriksa 74 akar.

## Hasil

479 cabang untuk 32 akar (rata-rata 15,0; 8 sampai 21 per akar), sehingga total 1.116 cabang untuk 74 akar. Jenis: fi‘il 151, maṣdar 106, isim fā‘il 51, isim maf‘ūl 32, isim jamid 30, ṣifah musyabbahah 10, mubālaghah 8, isim tafḍīl 8, isim makān/zamān 6, isim manṣūb 4, isim alat 4, taṣghīr 3, jenis belum ditentukan 66. `confidence`: tinggi 262, sedang 201, rendah 16. Tidak ada cabang yang hanya punya glos Inggris. 17 cabang berregister `msa`. 24 cabang berpenanda `awaitsUstadz` (Asmaul Husna seperti المُقَدِّم، المُؤَخِّر، العَظِيم، الآخِر; ذِكْر, شِرْك, إِحْسَان, الآخِرَة). 13 akar memakai `core.senses` karena Ibnu Fāris atau Lane memisahkan asalnya: rjl, sbb, qdm, qsr, lab, hmr, mtr, awd, urd, rkz, shrk, dhkr, qrr.

## Akar yang gugur atau ditunda, dan cabang yang dibuang

| Akar                              | Keputusan                                                                                                                                                                                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| حيي (الحياة، المحيا)              | Gugur: tidak ada halaman Appendix, dan artikel Lane tidak ditemukan dengan ejaan حيي atau حي; heading حيو di Lane tidak berisi entri. Entri lema per kata belum diambil untuk akar ini. Tidak ditampilkan. |
| طفل، نسي، صور، هتف، تجر، درب، مرر | Ditunda ke gelombang berikutnya (sumber ada atau mungkin ada, pemakaian di bawah batas). طفل punya artikel Lane; نسي، هتف، مرر punya halaman Appendix; صور dan درب punya keduanya; تجر punya artikel Lane. |
| طالب، أكتب، فاعل، كاتب، أعلم      | Bukan akar tersendiri: salah baca pemeringkat atas bentuk kata dari akar yang sudah terkurasi (طلب، كتب، فعل، علم).                                                                                        |
| بيب (ranking), مءي dan موء        | Salah baca pemeringkat atas باب dan ماء. Daftar kandidat masih mencantumkan `بيب` sebagai sisa dan tidak perlu diperlakukan sebagai akar baru.                                                             |
| سبب (sebagai "sebab")             | Masuk, tetapi arti "sebab" hanya bersumber dari baris akar Wiktionary; Ibnu Fāris membahas سَبّ dan سَبَب (tali). Entri lema سبب belum disimpan, sehingga arti itu hanya di `note`.                            |

Cabang yang gugur selama penulisan atau pemeriksaan (tidak bersumber, tidak ada di sumber yang dikutip, atau salah): مَائِيّ/مَاوِيّ ditahan sampai validator menerima ه akhir (kini مَائِيّ masuk); `urd-aridi` (أَرِضِيّ), `sbb-tasabub` (تَسَابُب), dua maṣdar sbb yang ditulis tak-lebur (مُسَابَبَة), `qrr-qurrah`, `qrr-qararah` (dipecah; قُرَارَة masuk), `add-midad`, `add-muaddat`, `add-itidad`, `qrr-taqarrur` (batas 18 cabang, bernilai rendah), kaidah makna bentuk V di mtr, urd, hsn dan bentuk X di add yang dikarang agar cocok dengan arti, serta arti modern tanpa sumber: "klinik" (عِيَادَة), "perusahaan" (شَرِكَة), "peran" (دَوْر), "direktur" (مُدِير), "pengantar" (مُقَدِّمَة), "keputusan" (قَرَار).

## Pemeriksaan otomatis

- `check2.ts` (alat lokal, di luar repositori; turunan `check-family.ts` gelombang 1): validator proyek, setiap locator Lane, Wiktionary (Appendix atau entri lema), dan data kata kerja ada; kutipan inti persis dari sumber; kutipan Maqāyīs persis di halaman yang tercantum pada salinan OpenITI `Shamela0021710-ara1` (tidak disimpan di repositori); setiap lema muncul di salah satu sumber yang dikutipnya. Semua 32 akar 0 error, 0 peringatan pada akhir putaran 3.
- `root-families.spec.ts` dan `classify.spec.ts` (di CI): locator, revisi, checksum entri lema, kutipan Inggris persis, wazan akar berhamzah, ه akhir, dan huruf bertasydid.
- Pengecekan sumber root-level: setiap sumber yang dipakai cabang tercantum di `sources` keluarga (tanpa sisa) untuk 32 akar baru.

## Putaran 1 (Fable): 217 temuan

| Kelompok | Akar                                     | Temuan | Salah | Tidak didukung sumber | Terlalu kuat | Saran |
| -------- | ---------------------------------------- | ------ | ----- | --------------------- | ------------ | ----- |
| F1       | bwb، byt، mwh، nzf، wzf، qlm، swq، rjl   | 28     | 10    | 2                     | 8            | 8     |
| F2       | rwd، sjl، lab، bda، mtr، awd، urd، hsn   | 58     | 5     | 8                     | 9            | 36    |
| F3       | qdm، qsr، hmr، aln، azm، akhr، fal، mrd  | 73     | 10    | 5                     | 15           | 43    |
| F4       | shrk، dhkr، rkz، nzm، sbb، add، dwr، qrr | 58     | 6     | 12                    | 14           | 26    |
| Jumlah   |                                          | 217    | 31    | 27                    | 46           | 113   |

Semua temuan salah, tidak didukung sumber, dan terlalu kuat diterapkan setelah dicocokkan dengan teks sumber; usulan pemeriksa yang tidak didukung sumber ditolak dengan alasan (catatan di bawah). Saran diterapkan bila meningkatkan ketepatan atau kelengkapan; cabang baru ditambahkan bila bersumber. Contoh yang terberat:

- **Atribusi dan terjemahan terbalik:** `swq-sawq` (والمصدر السوق di Ibnu Fāris adalah السَّوَق, besar betis, bukan maṣdar menggiring); `bda` inti (alasan البدأة diterjemahkan terbalik); `byt` inti (والذين يبيت عندهم terbalik); `mwh-mawwaha` (بمنزلة ما يسقاه dan label "kiasan" yang tidak ada di Lane); `rjl-tarajjala` (من غير أن تدلى); `hsn-istihsan` (صَرْفُ هٰذَا اسْتِحْسَانٌ: menjadikan kata munṣarif, bukan "menganggap baik" saja).
- **Arti milik kata lain:** `lab-labah` (macam permainan milik لِعْبَة, bukan لَعْبَة); `hmr` ("kesungguhan" untuk الشدة, kehebatan); `fal-iftaala` ("dusta atas dirinya" seharusnya terhadap orang lain); `qrr-qararah` mencampur قَرَارَة (tanah rendah) dan قُرَارَة (sisa di periuk); `qrr-qurrah` memakai Maqāyīs untuk "dingin demam" dengan terjemahan yang meleset.
- **Harakat dan ejaan:** `qsr` قَصَّرْتُ (bukan قَصَرْتُ); `akhr` الأُخُر dan بِأَخِرَةٍ; الرِّجَالَة yang oleh Lane ditulis رَجَّالَة; `sbb` مُسَابَّة dan سِبَاب dari data kata kerja (bukan مُسَابَبَة).
- **Wazan:** `byt-baytutah` (فَيْعُولَة tidak cocok dengan ب ي ت), `mwh-amha` (urutan hurufnya bukan م و ه; diberi `belum-ditentukan`), `hmr-ihmirar` (ر ganda membuat bacaan validator salah; wazan hanya di `link`).
- **Halaman Maqāyīs:** `awd-eid` hlm. 181 menjadi 183; `qsr` 96 menjadi 97; `hmr-himarah` 102 menjadi 103; `qlm` 15 menjadi 16.
- **Sumber yang tidak memuat lemanya:** `w` (halaman Appendix) dikutip untuk kata kerja dan maṣdar yang hanya tersirat di baris `ar-verb forms` atau yang barisnya kosong (qdm، qsr، akhr، mtr، awd، urd، aln); Maqāyīs dikutip untuk kata yang tidak ada di dalamnya (`mtr-mattar`, `swq-siyaq`, `qdm-miqdam`, `mwh-miyah`).
- **Klaim terlalu kuat:** "satu asal yang sahih" untuk أصل صحيح tanpa واحد (qdm، aln، fal، mrd، nzm), `wzf` (tafsiran penyusun ditulis sebagai percabangan), `rwd` ("menghendaki" sebagai turunan pasti, dugaan Lane dalam kurung siku ditulis sebagai fakta), kaidah bentuk V dan X yang dikarang, `confidence` tinggi untuk cabang Wiktionary saja (21 cabang di sbb، add، dwr، qrr dan lainnya).
- **Kata keagamaan:** `bda-badi` dan `qsr` (قَصْر الصَّلَاة) diberi `awaitsUstadz`; penjelasan yang melewati batas bahasa dibuang.
- **Data kata kerja terlewat:** dossier sbb, add, qrr tidak memuat entri akar ganda (`سب-1`, `ساب-III-1`, `عد-1`, `قر-1`, `قر-2`, `أقر-IV-1`); penulis membacanya langsung dan menambahkan fi‘il dasar سَبَّ، عَدَّ، قَرَّ.

Usulan pemeriksa yang ditolak penulis karena tidak didukung sumber: `rwd-raid` "perintis"; `mwh-amha` wazan `أَفْلَعَ` (bentuk rekaan); `hsn-hasan` sebagai ṣifah musyabbahah (pola فَعَل tidak punya kandidat itu di pengklasifikasi; Lane menyebutnya sifat dengan atribusi "konon", dicatat di `note`); `hmr-ihmirar` dengan `pattern` (ditolak validator); entri lema Wiktionary سبب untuk `sbb-sabab` (belum disimpan).

## Putaran 2 (Fable, atas perubahan): 52 temuan

Fable memeriksa status setiap temuan putaran 1 yang bertingkat salah, tidak didukung sumber, dan terlalu kuat (104 butir): hampir semuanya selesai (F3 melaporkan satu `selesai-sebagian`, dan menyerahkan `hmr-muhmarr` sebagai keputusan: cabang itu dipertahankan dengan pernyataan terang bahwa tidak ada sumber yang menuliskan kata ini, jenis `belum-ditentukan`, `confidence` rendah). Ia memeriksa cabang baru dan mencari kalimat yang tidak konsisten setelah perubahan.

| Kelompok | Temuan | Salah | Tidak didukung sumber | Terlalu kuat | Saran |
| -------- | ------ | ----- | --------------------- | ------------ | ----- |
| F1       | 8      | 1     | 0                     | 0            | 7     |
| F2       | 12     | 0     | 3                     | 2            | 7     |
| F3       | 19     | 2     | 0                     | 4            | 13    |
| F4       | 13     | 0     | 1                     | 2            | 10    |
| Jumlah   | 52     | 3     | 4                     | 8            | 37    |

Sebagian temuan putaran 2 adalah regresi yang ditimbulkan perbaikan putaran 1 (F3 menyebut tiga dari enam temuan beratnya), termasuk yang bermula dari usulan pemeriksa putaran 1 sendiri dan keliru terhadap sumber: `bda-bad-ah` ("giliran memulai"), `qdm-miqdam` ("bentuk perempuan" untuk مِقْدَامَة; Lane hanya menulis "as also"), dan `sbb-musabbah` (mengutip Maqāyīs yang tidak memuat مُسَابَّة). Pelajaran: usulan pemeriksa pun harus dicocokkan dengan sumber sebelum diterapkan. Temuan lain: `swq-tasawaqa` (keterangan "saling menggiring" milik kambing, bukan unta), `qdm-qaduma` (`senseIndex` salah), `hmr` inti (غَيْث حِمِرّ), `mtr-imtar`، `mtr-istimtar`، `awd-iaadah`، `awd-itiyad` (`w` untuk maṣdar yang tidak tertulis di halaman akar), `lab-tilabah`, `hsn-husna` (confidence tinggi untuk satu sumber), `qsr-qisar`, `hmr-ihmarra-xi`, `aln-alin-act`, `add-adda-iv` (kaidah bentuk IV yang luput di putaran 1), `dwr-dawrah`. Semua temuan putaran 2 diterapkan; dua penolakan beralasan dari putaran 1 dinilai benar oleh pemeriksa (`hmr-ihmirar`, `fal-tafil` "scanning").

## Putaran 3 (Fable, khusus butir bertingkat salah, tidak didukung, terlalu kuat): 17 butir

Karena putaran 2 masih menghasilkan butir bertingkat salah, tidak didukung sumber, dan terlalu kuat (15 temuan, 17 cabang bila maṣdar `mtr` dan `awd` dihitung satu per satu), putaran ketiga dijalankan khusus untuk butir itu: `swq-tasawaqa`; `lab-tilabah`, `bda-bad-ah`, `mtr-imtar`, `mtr-istimtar`, `awd-iaadah`, `awd-itiyad`, `hsn-husna`; `qdm-qaduma`, `qdm-miqdam`, `qsr-qisar`, inti hmr, `hmr-ihmarra-xi`, `aln-alin-act`; `sbb-musabbah`, `add-adda-iv`, `dwr-dawrah`. Hasil: 17 selesai, 0 sebagian, 0 belum, tanpa regresi pada kalimat sekitar. Satu saran tidak wajib (catatan bentuk مَقْدَامَةٌ dan مِقْدَامَة di `qdm-miqdam`) diterapkan.

Perbaikan putaran 3 diperiksa Fable terhadap sumber, tetapi saran dan perbaikan yang muncul setelahnya (satu catatan pada `qdm-miqdam`) hanya diperiksa otomatis (`check2.ts`, spec, prettier, ESLint).

## Yang belum bisa dipastikan (tetap terbuka)

- **Halaman Maqāyīs** mengikuti penanda halaman OpenITI (penanda menutup halaman) dan belum dicocokkan dengan cetakan edisi Hārūn. Harakat pada teks Arab Ibnu Fāris yang ditulis di kalimat penjelas adalah bacaan penulis, karena salinan OpenITI tidak berharakat; pemeriksa menilai sebagian harakat (سِبّ، قُرَارَة، عُدَّة، عِدَّة) dari pengetahuan tentang kamus klasik, bukan dari sumber berharakat di repositori.
- **Atribusi di dalam Lane** (misalnya pada Ṣiḥāḥ, Ibnu Sīdah, Tāj al-‘Arūs) mengikuti Lane dan tidak dicek ke kitab asalnya. Keterangan dalam kurung siku di Lane adalah tambahan Lane sendiri.
- **Penilaian `w` (halaman Appendix)** didasarkan pada wikitext tersimpan (parameter templat `ar-verb forms`), bukan halaman yang dirender. Bila templat menampilkan maṣdar otomatis untuk baris `IV=+`, beberapa `w` yang dicabut sebenarnya sah. Cabang itu tetap bersumber lain.
- **Akar dengan sumber tipis:** 12 akar tanpa halaman Appendix dan 4 akar tanpa artikel Lane bersandar pada lebih sedikit sumber; cabang satu sumber ditandai `confidence` sedang atau rendah (201 sedang, 16 rendah). Arti modern (misalnya مُوَظَّف، تَوْظِيف، تَسْوِيق، تَسَوُّق، ذَاكِرَة) bersumber Wiktionary saja dan berregister MSA bila ditandai.
- **قَلَم:** Wiktionary memuat pandangan bahwa kata itu pinjaman dari Yunani (κάλαμος), berbeda dari keterangan Ibnu Fāris; keduanya dicatat di `core.id` dan `note`, jenis `isim-jamid`.
- **Jenis yang dipilih lewat `kindEvidence`** sering bersandar pada arti di Lane atau data kata kerja, bukan pernyataan jenis eksplisit (praktik pilot dan gelombang 1). 66 cabang sengaja dibiarkan belum ditentukan. Bentuk bertasydid dan akar lemah tidak punya pembacaan wazan otomatis.
- **Akar dengan beberapa asal** memakai `core.senses`; pembagian asal mengikuti Ibnu Fāris dan tidak berarti klaim sejarah bahasa.
- **Kata Asmaul Husna dan istilah ibadah** hanya dijelaskan secara bahasa dan menunggu ustadz (24 cabang bertanda).
- **Ketiga putaran dilakukan oleh model.** Tinjauan ustadz menyeluruh di akhir jalur tetap diperlukan (ADR-004 D-9).
- **Pemeringkat** masih salah membaca sebagian bentuk kata; daftar kandidat adalah alat bantu, bukan analisis teks.
- **`hmr-muhmarr`** (مُحْمَرّ) adalah satu-satunya cabang tanpa lema yang tertulis di sumber mana pun (bentuk IX beraturan dari baris `ar-verb forms`): arti disimpulkan dari اِحْمَرَّ, jenis belum ditentukan, `confidence` rendah.
- **Akar yang belum masuk:** daftar ditunda di atas, serta حيي (belum ada sumber).
