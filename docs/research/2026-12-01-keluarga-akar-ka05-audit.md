# Audit KA-05 gelombang 1: keluarga akar untuk verba dan kosakata pelajaran

**1 Desember 2026 · Rencana: [keluarga-akar.md](../plans/keluarga-akar.md) · Semua isi berstatus `draft`**

Dokumen ini mencatat cara 30 akar gelombang 1 dipilih dan hasil dua putaran pemeriksaan bahasa oleh Fable. Penulisan data dilakukan model Sonnet 5.5 (lima penulis paralel, satu per kelompok enam akar). Pemeriksaan arti, penjelasan makna inti, kalimat percabangan, wazan, dan jenis kata oleh Fable. Ini bukan tinjauan ustadz.

## Pemilihan akar

`scripts/rank-lesson-roots.ts` membaca setiap token Arab di `src/lib/content/` (tanpa keluarga akar, spec, dan pratinjau staging sharaf) dan menautkannya ke akar hanya bila token sama dengan bentuk tercatat sebuah verba: bentuk lampau dari leksikon sharaf (yang memuat akar) serta bentuk lampau, mudhari‘, maṣdar, dan partisip dari data kata kerja Wiktionary. Token yang cocok dengan beberapa akar dihitung untuk semuanya dan ditandai ambigu. Hasilnya, `data/roots/ka05-candidates.json`, diurutkan menurut jumlah berkas konten yang memakai bentuk akar itu, lalu jumlah kemunculan. Ini alat bantu pemeringkatan, bukan analisis teks: sebagian akar di leksikon upstream salah ketik (misalnya طالب dan أكتب tercatat sebagai akar), sehingga pilihan akhir dilakukan manual.

Syarat akar terpilih: ada halaman `Appendix:Arabic roots/<akar>` di Wiktionary dan artikel akar di Lane. Akar peringkat atas yang gugur: سوق، رجل، نظف، رود (أراد)، بيت، سجل، لعب، طفل (tidak ada halaman Appendix di Wiktionary), serta عدد، سبب، قرر، نسي (tidak ada artikel akar di Lane dengan ejaan itu). قدم dan ذكر dilewati karena Lane memuat dua artikel dengan nama sama, dan perlu keputusan penggabungan.

Terpilih (30), menurut urutan pemeringkatan: طلب، درس، قرء، جيء، صغر، دخل، سهل، حضر، حرس، كبر، وصل، فصل، غيب، ولد، وعد، سءل، عمل، ظهر، وضع، قرب، جمع، خبر، رسل، عرض، فرح، كسر، دعو، وجب، خدم، برد.

Catatan ejaan hamza: Wiktionary menulis hamza akar sebagai ء (ق ر ء), Lane menulis ا di awal dan أ di tengah atau akhir (قرأ). Berkas ekstrak Lane memakai ejaan Wiktionary dan `extract_lane_roots.py` menerima pasangan `قرء=قرأ`. Validator `matchesRoot` kini membaca radikal ء secara longgar (ء أ ؤ ئ, alef pada tempat hamza, atau hilang) dan tidak membaca wazan akar berhamzah otomatis, sama seperti akar lemah: wazan harus ditulis dan benar.

## Hasil

474 cabang untuk 30 akar (rata-rata 15,8), sehingga total 637 cabang untuk 42 akar. Jenis: fi‘il 153, maṣdar 116, isim fā‘il 45, isim maf‘ūl 31, isim makān/zamān 17, mubālaghah 13, isim jamid 13, ṣifah musyabbahah 11, isim manṣūb 7, isim tafḍīl 5, isim alat 2, taṣghīr 1, jenis belum ditentukan 60. Cabang yang jenisnya belum ditentukan adalah pola ambigu atau tidak dikenal yang tidak ditetapkan sumber. 41 cabang berpenanda `awaitsUstadz`. Tidak ada cabang yang hanya punya glos Inggris; tampilan label “belum diterjemahkan” sudah ada sejak pilot dan dipakai bila ada.

## Pemeriksaan otomatis

- `check-family.ts` (alat lokal, di luar repositori): validator proyek; setiap locator Lane, Wiktionary, dan data kata kerja ada; kutipan Inggris persis dari sumber; setiap kutipan Maqāyīs persis di salinan OpenITI dan di halaman yang tercantum; setiap lema muncul di salah satu sumber yang dikutip. Semua akar 0 error, 0 peringatan.
- `root-families.spec.ts` (di CI): locator dan revisi Wiktionary, kutipan Inggris persis. Wazan akar berhamzah dicakup `classify.spec.ts`.
- Kutipan Maqāyīs diperiksa terhadap salinan OpenITI `Shamela0021710-ara1` (commit `5bb6966d`) yang diunduh ke luar repositori; tidak disimpan di sini.

## Putaran 1 (Fable): 176 temuan

| Akar     | Temuan | Salah | Tidak didukung sumber | Terlalu kuat | Saran |
| -------- | ------ | ----- | --------------------- | ------------ | ----- |
| Kel. A\* | 72     | 6     | 9                     | 16           | 41    |
| Kel. B\* | 52     | 6     | 1                     | 7            | 38    |
| Kel. C\* | 52     | 4     | 8                     | 11           | 29    |
| Jumlah   | 176    | 16    | 18                    | 34           | 108   |

\* A: طلب، درس، قرء، جيء، صغر، دخل، سهل، حضر، حرس، كبر. B: وصل، فصل، غيب، ولد، وعد، سءل، عمل، ظهر، وضع، قرب. C: جمع، خبر، رسل، عرض، فرح، كسر، دعو، وجب، خدم، برد.

Semua temuan salah, tidak didukung sumber, dan terlalu kuat diterapkan setelah dicocokkan dengan teks sumber; saran diterapkan bila meningkatkan ketepatan atau kelengkapan. Contoh yang terberat:

- **Arti keliru:** `fsl-mafsil` memakai arti “lidah” yang milik مِفْصَل; `aml-amali` menerjemahkan عِلْمِيّ sebagai “ilmiah” padahal di Lane lawan “praktis” (bersifat teori); `ard-maridh` memuat kalimat Ibnu Fāris tentang مِعْرَض; `frh-mafruh` bergloss “yang digembirakan” padahal Lane memakai مَفْرُوحٌ بِهِ; `jya-ajaa` bergloss “berpaling”; `zhr-muzaharah` diberi arti bentuk VI; terjemahan الضَّيْم (perlakuan zalim) dan الحَسَب (kehormatan) di sghr dan dkhl.
- **Atribusi ke kitab yang salah:** `tlb-matlab` (arti ada di Lane, bukan Ibnu Fāris), `hrs` (rumusan “ternak yang dicuri dari gunung” milik Lane), `qra` (arti “membaca” sebagai arti dasar), `wda` (تَوَاضَعَ bukan dari Ibnu Fāris), `wsl-waasala`.
- **Klaim tanpa sumber:** “tanggung jawab” untuk مَسْؤُولِيَّة (cabang dihapus), “sekolah” untuk مَدْرَسَة, “pelajar perempuan” untuk طَالِبَة, “arti lama” untuk وَاجِب, `khbr-khubrah` (diganti خِبْرَة, ID `khbr-khibrah`).
- **Sumber yang tidak memuat lemanya:** halaman Wiktionary dikutip untuk kata yang tidak tertulis di sana (shl، hdr، rsl، khbr).
- **Halaman Maqāyīs:** tiga cabang shl menunjuk halaman 110, seharusnya 111.
- **Jenis:** `jya-jiah` tidak boleh bersandar pada teks Maqāyīs tanpa harakat; `fsl-faasilah` menjadi belum ditentukan.
- **Ejaan dan harakat di kalimat:** أَوْجَبَ (wjb), أُدْعِيَّة (daw), صُغْر (sghr).
- **Kata keagamaan** tanpa penanda: sebagian cabang gibah (ghyb), كِبْرِيَاء dan مُتَكَبِّر (kbr), `frh-mufrah`, `brd-bard-nawm`.
- **Pola berulang:** “satu asal sahih” untuk أصل صحيح tanpa واحد; “arti dasar” untuk arti pertama di Lane; kaidah makna bentuk yang dikarang agar cocok dengan arti (wsl، wld); arti maṣdar berbentuk kata kerja; halaman Maqāyīs menunjuk awal entri padahal kalimat ada di halaman berikutnya.

Pemeriksa juga menemukan bahwa bentuk VIII اِتَّصَلَ dan اِتَّعَدَ ada di data kata kerja tetapi belum terpakai (penyaringan dossier lewat huruf akar menyingkirkannya). Cabang yang ditambahkan pada putaran ini (jumlah per akar berubah dari 9 sampai 18 menjadi 9 sampai 19): drs-daris-thawb, drs-tadarasa, hdr-hadar, hrs-mahrus, kbr-kabira, jma-majmuah, jma-jamiyyah, jma-ijtimaiy, khbr-ikhtibar, khbr-akhbar, rsl-tarasala, ard-muaaradah, ard-itiradh, ksr-mukassar, daw-muddaa, khdm-mustakhdim, brd-burdah, brd-tabrid, wsl-ittisal, wsl-muttasil, fsl-mifsal, fsl-munfasil, fsl-mufassal, ghyb-aghabat, ghyb-ghaybubah, wld-walidah-girl, wad-iaad, sal-sualah, aml-taamul, aml-mustamal, zhr-izhar, qrb-aqraba, qrb-qirab.

## Putaran 2 (Fable, atas perubahan): 34 temuan

Fable memeriksa status setiap temuan putaran 1 yang bertingkat salah, tidak didukung sumber, dan terlalu kuat (68 butir): semuanya selesai, dan perbaikannya sendiri benar terhadap Lane, Maqāyīs, dan Wiktionary. Ia memeriksa 33 cabang baru dan mencari kalimat yang tidak konsisten setelah perubahan.

| Kelompok | Temuan | Salah | Tidak didukung sumber | Terlalu kuat | Saran |
| -------- | ------ | ----- | --------------------- | ------------ | ----- |
| A        | 11     | 0     | 0                     | 2            | 9     |
| B        | 13     | 2     | 3                     | 0            | 8     |
| C        | 10     | 0     | 0                     | 1            | 9     |
| Jumlah   | 34     | 2     | 3                     | 3            | 26    |

Dua temuan salah: `wsl-muttasil` (terjemahan istilah Lane terbalik: yang sejenis adalah hal yang dikecualikan dengan asal pengecualiannya) dan `qrb-aqraba` (arti “hampir terisi penuh” milik قَارَبَ; أَقْرَبَ transitif: mengisi wadah hampir penuh, dan أَقْرَبَتْ untuk hewan yang dekat melahirkan). Tiga temuan tidak didukung sumber adalah `w` yang dikutip untuk lema yang tidak ada di halaman Wiktionary (`fsl-mifsal`, `qrb-qirab`, `qrb-qirbah`, dua di antaranya cabang baru). Tiga temuan terlalu kuat: kalimat inti qra yang masih mengklaim percabangan membaca, kalimat `hdr-hadar` yang menjadikannya dasar حَضَارَة, dan glos `ard-muaaradah` yang menghilangkan arti menandingi. Seluruh temuan putaran 2 diterapkan, dengan dua pengecualian yang dicatat penerapnya: kutipan inti shl hlm. 110 tetap terpotong karena kutipan harus persis (kutipan hlm. 111 ditambahkan) dan `khbr-mukhtabar` tetap memakai `kindEvidence` karena validator mewajibkannya untuk pola ambigu. Satu usulan diubah: kalimat inti qra diganti agar sesuai kutipan Maqāyīs hlm. 78 sampai 79 (القرآن dinamai karena menghimpun isinya).

Tidak ada putaran ketiga: perbaikan putaran 2 diperiksa otomatis (`check-family.ts`, spec, prettier, ESLint) tetapi tidak oleh Fable.

## Yang belum bisa dipastikan (tetap terbuka)

- **Halaman Maqāyīs** mengikuti penanda halaman OpenITI (penanda menutup halaman) dan belum dicocokkan dengan cetakan edisi Hārūn. Harakat pada teks Arab Ibnu Fāris yang ditulis di kalimat penjelas adalah bacaan penulis, karena salinan OpenITI tidak berharakat.
- **Atribusi di dalam Lane** (misalnya pada Baiḍāwī atau Ṣiḥāḥ) mengikuti Lane dan tidak dicek ke kitab asalnya. Keterangan dalam kurung siku di Lane adalah tambahan Lane sendiri dan ditulis demikian.
- **Cabang dengan bukti tipis:** sebagian cabang hanya bersandar pada data kata kerja Wiktionary atau satu kalimat Lane, dan ditandai `confidence` medium atau low. Arti modern (misalnya مُسْتَخْدِم, جَمْعِيَّة, اِجْتِمَاعِيّ) bersumber Wiktionary saja dan berregister MSA.
- **Jenis yang dipilih lewat `kindEvidence`** sering hanya bersandar pada arti di Lane atau data kata kerja, bukan pada pernyataan jenis eksplisit; ini mengikuti praktik pilot dan ditulis pada tiap cabang sebagai “pola ambigu”. 60 cabang sengaja dibiarkan belum ditentukan.
- **Akar dengan beberapa asal** (khbr، qrb، brd، hrs، frh) memakai `core.senses`; pembagian asal mengikuti Ibnu Fāris dan tidak berarti klaim sejarah bahasa.
- **Kata Asmaul Husna, bacaan shalat, dan istilah ibadah** hanya dijelaskan secara bahasa dan menunggu ustadz (41 cabang bertanda).
- **Kedua putaran dilakukan oleh model.** Tinjauan ustadz menyeluruh di akhir jalur tetap diperlukan (ADR-004 D-9).
- **Akar yang belum masuk:** akar peringkat atas tanpa halaman Appendix Wiktionary atau tanpa artikel Lane (daftar di atas) menunggu sumber lain atau keputusan; قدم dan ذكر perlu keputusan penggabungan artikel Lane ganda.
