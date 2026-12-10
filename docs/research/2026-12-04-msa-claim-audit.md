# Audit klaim kosakata MSA (LM-02) — 4 Desember 2026

**Cakupan:** semua 223 entri `msaVocabulary` (issue #13). **Hasil putaran 4 Desember:** 220 entri punya bukti per kolom; 54 entri lolos ke `research_verified`; 166 tetap `partial`; 3 entri tanpa klaim yang didukung. **Putaran 8 Desember** menambah saksi kedua untuk kolom arti ([bagian di bawah](#putaran-kedua-saksi-kedua-untuk-arti-8-desember-2026)): 117 entri `research_verified`, 103 `partial`, 3 tanpa klaim. Semua entri tetap `draft` dan belum ditinjau pengajar (ADR-005: `research_verified` bukan `human_approved`).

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

| Ukuran                          | Jumlah                                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| Klaim tercatat                  | 1.978 (1.687 mendukung, 7 bertentangan, 284 tidak ditemukan)                                      |
| Klaim yang dikirim ke situs     | 1.788 (1.694 pada 4 Desember dan 94 saksi kedua arti pada 8 Desember; `not_found` hanya di arsip) |
| Entri tanpa leksem Wikidata     | 32 (sebagian besar serapan dan ungkapan)                                                          |
| Entri `research_verified`       | 117 (54 + 63 pada putaran kedua)                                                                  |
| Entri `partial`                 | 103                                                                                               |
| Entri tanpa klaim yang didukung | 3 (مَوْقِع إِلِكْتْرُونِيّ, بَرِيد إِلِكْتْرُونِيّ, لَوْ سَمَحْتَ)                                                         |

Alasan terbanyak sebuah entri tetap `partial` pada 4 Desember: kolom arti hanya punya satu saksi (138 entri), karena banyak leksem Wikidata hanya memuat bentuk tanpa arti. Berikutnya register (31), lema (29) dan kelas kata (28) dengan satu saksi, umumnya karena leksemnya tidak ada. Setelah putaran kedua, 67 dari 103 entri `partial` masih punya satu saksi arti; sisanya (register 32, lema 29, kelas kata 32, jamak 17, pembentukan 10) tidak berubah.

## Putaran kedua: saksi kedua untuk arti (8 Desember 2026)

Untuk 92 entri yang hanya kekurangan saksi pada kolom arti (kecuali sembilan entri yang berubah setelah audit dan delapan entri yang menunggu keputusan pemilik), dicari saksi kedua dari dua sumber yang independen dari Wiktionary, Wikidata dan Hans Wehr:

- **Lane, _An Arabic-English Lexicon_** (klasik; CC BY-SA 3.0 US; sudah terdaftar). Korpus Alpheios dikunci pada commit `7dd04e1182c13a4b0883978867d2a3b04616542a` dan 38 berkasnya dicocokkan dengan hash blob di `scripts/lane/lane-source-manifest.json`. Entri dicari menurut kerangka konsonan lema, lalu dinilai agen. URL klaim menunjuk baris entri pada commit itu. Lane tidak punya arti teknologi modern, sehingga untuk 26 entri tidak ada kandidat sama sekali.
- **al-Mu‘jam al-Wasīṭ, Majma‘ al-Lugha al-‘Arabiyyah, Kairo** (arab–arab, modern; hanya Wasīṭ yang dipakai, meski halaman pencarian juga memuat kamus Majma‘ lain). Dipakai lewat URL pencarian tepat per lema. Status hak ciptanya belum jelas di `data/sources/registry.json` (`wasit`), jadi hanya dipakai sebagai bukti. Klaim yang dikirim ke situs berupa pernyataan singkat milik proyek (“al-Mu‘jam al-Wasīṭ mencatat arti X untuk lema ini”) yang menyebut bagian glos yang didukung, tanpa mengulang atau menerjemahkan definisinya; gambaran definisi hanya ada di catatan pemeriksa pada arsip JSON. **Batasan:** situs tidak punya tautan permanen per entri, jadi URL klaim adalah halaman pencarian per lema yang bisa memuat homograf dan kamus lain; kolom `section` menyebut kamus dan entrinya.
- **Tidak dipakai:** Almaany dan Arabic Ontology (terblokir), Living Arabic (tidak independen), tautan lintas bahasa Wikipedia (data tersimpan di Wikidata, jadi bukan saksi yang berdiri sendiri).

Tahapan sama dengan putaran pertama: delapan pengumpul (Sonnet) menilai tiap sumber menurut bagian glos yang didukung; empat verifikator Fable menilai ulang secara independen dari teks sumber; empat pemeriksa tolak-ulang Fable mencari alasan menolak promosi. Aturan promosi: setiap bagian glos (dipisah koma) didukung dua sumber hulu, tanpa label kolokial, dialek, arkais atau bidang khusus pada makna yang dipakai, dan bukan rumusan keagamaan. Penulis menahan dua promosi yang lolos pemeriksa tolak-ulang (lihat bawah).

| Tahap                                               | Hasil                                                                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Kandidat                                            | 92 entri                                                                                                            |
| Dinilai pengumpul                                   | Lane: 36 mendukung, 30 tidak ditemukan, 26 tanpa kandidat. Academy: 67 mendukung, 17 tidak ditemukan, 8 tanpa hasil |
| Dinilai verifikator Fable (klaim yang diverifikasi) | Lane: 34 dikonfirmasi, 2 belum jelas. Academy: 62 dikonfirmasi, 3 belum jelas, 1 ditolak                            |
| Entri dengan saksi kedua yang dikonfirmasi          | 72 (71 dengan 94 klaim baru dikirim ke situs; dua baris Lane untuk arti kiasan tidak dikirim)                       |
| Lolos pemeriksa tolak-ulang                         | 65 dari 72; 7 ditolak                                                                                               |
| Dipromosikan ke `research_verified`                 | 63 (dua yang lolos ditahan penulis)                                                                                 |

**Ditolak pemeriksa tolak-ulang** (tetap `partial`, glos tidak diubah; saran disimpan untuk keputusan pemilik):

| Entri | Alasan                                                                                              | Saran glos                 |
| ----- | --------------------------------------------------------------------------------------------------- | -------------------------- |
| تِلْمِيذ | "sekolah" hanya didukung satu sumber                                                                | murid, siswa               |
| وَظِيفَة | "pekerjaan" hanya di Wiktionary                                                                     | jabatan                    |
| صَحِيح  | Lane memberi "benar" hanya sebagai makna kiasan; Wasit tidak menyebutnya; glos tidak memuat "sehat" | benar, sahih; sehat        |
| تَطْبِيق | "aplikasi" hanya di Wiktionary                                                                      | penerapan                  |
| هُوِيَّة  | satu-satunya arti Academy berlabel filsafat                                                         | identitas, kartu identitas |
| مَوْعِد  | "jadwal janji" tidak didukung sumber kedua                                                          | waktu yang ditetapkan      |
| رَاتِب  | "upah" hanya di Wiktionary                                                                          | gaji                       |

**Ditahan penulis** meski lolos pemeriksa tolak-ulang:

- **غَالٍ "mahal":** saksi Academy tidak tercatat dan diverifikasi dalam rantai klaim; pemeriksa menemukannya sendiri. Perlu dikumpulkan dan diverifikasi ulang.
- **مُنَاخ "iklim":** Wasit memberi arti itu hanya di bawah frasa مُنَاخُ البِلَادِ, bukan sebagai makna lema tersendiri.

**Klaim yang hanya mendukung sebagian glos:** lima klaim baru dikonfirmasi untuk sebagian bagian glos saja (Lane untuk عُنْوَان dan رَاتِب, Academy untuk تَطْبِيق، مَوْعِد dan وَظِيفَة). Kalimat klaimnya menyebut bagian yang didukung; misalnya Lane untuk عُنْوَان hanya mendukung “judul”, sedangkan “alamat” didukung Wiktionary dan Academy. Entri عُنْوَان tetap lolos karena setiap bagian glosnya punya dua sumber; keempat lainnya (تَطْبِيق، مَوْعِد، رَاتِب، وَظِيفَة) termasuk tujuh entri yang ditolak.

**Catatan glos untuk pemilik** (tidak diubah): حِذَاء "sepatu" didefinisikan kedua sumber sebagai sandal (na‘l); شَارِع "jalan raya" didefinisikan sebagai jalan tanpa pembatas "raya"; دَرَّاجَة di Wasit juga mencakup sepeda motor; وَلَد dan خَاطِئ tetap menunggu keputusan pemilik seperti pada 4 Desember.

**20 entri tanpa saksi kedua yang dikonfirmasi:** سَيِّدَة، مُوَظَّف، شَارِع، مَتْجَر، وَرَقَة، حِذَاء، مُفِيد، رَابِط، مُتَصَفِّح، تَأْشِيرَة، وَثِيقَة، طَلَب، مَنْهَج، مُحَاضَرَة، وَاجِب، مِيزَانِيَّة، عَمِيل، لِقَاح، اِنْتِخَاب، فَيْرُوس. Dua di antaranya (وَثِيقَة dan اِنْتِخَاب) dinilai mendukung oleh pengumpul tetapi tidak lolos verifikator: definisi Wasit lebih sempit atau lebih luas dari glos.

Semua tahap tetap dikerjakan model, bukan tinjauan pengajar. Arsip putaran ini ada di blok `secondMeaningWitness` pada tiap entri dan di kunci `secondMeaningWitness` tingkat atas arsip JSON.

**Koreksi setelah tinjauan PR #118 (9 Desember 2026):**

- Klaim Wasīṭ ditulis ulang sebagai pernyataan singkat dan semua baris menyebut kamusnya. Wording “daftar istilah khusus” dihapus karena hanya Wasīṭ yang terdaftar.
- قَذِر: Lane mencatat “kotor, tidak bersih”, bukan “najis”. Arti kotor tetap didukung Wiktionary dan Lane, jadi statusnya tidak turun.
- قَدِيم: klaim Lane tidak lagi memuat anak kalimat teologis “tanpa awal”.
- Baris Lane untuk ضَرِيبَة dan صَحِيح tidak dikirim, karena arti yang cocok ditandai kiasan oleh Lane dan pemeriksa tolak-ulang tidak menghitungnya. Promosi ضَرِيبَة bertumpu pada Wiktionary dan Wasīṭ. Baris Lane untuk رَاتِب kini menyebut bahwa artinya berasal dari keterangan penyunting tentang bahasa modern.
- شَهَادَة dan رُخْصَة: klaim Wasīṭ kini menandai bahwa glos hanya mencakup arti dokumen atau izin resmi dan arti keagamaan perlu tinjauan ustadz.
- Tes baru menegakkan aturan setiap bagian glos untuk 63 entri yang dipromosikan (dua sumber yang benar-benar dikirim sebagai klaim), mencocokkan kepala kata Academy dengan lema, dan memeriksa bahwa nama kamus ada di setiap baris.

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
- Klaim Wiktionary dan Wikidata adalah kalimat Indonesia buatan proyek. Klaim Lane dan Wasīṭ juga ditulis sendiri; klaim Wasīṭ sengaja tidak menerjemahkan definisinya (sumbernya berstatus hak cipta belum jelas).

## Lanjutan

Kosakata tematik KB-03 (90 entri, 10 Desember 2026) memakai metode yang sama dengan empat sumber dan Sonnet: [audit KB-03](./2026-12-10-msa-thematic-vocabulary-audit.md). Angka di dokumen ini hanya untuk 223 entri awal.

## Celah

- Untuk 67 entri `partial`, arti masih hanya punya satu saksi (setelah putaran kedua), 24 di antaranya hanya kekurangan saksi arti. Kolom lain yang masih satu saksi: register, lema, kelas kata, jamak dan pembentukan (umumnya karena leksem Wikidata tidak ada).
- Contoh frasa buatan proyek (مَدِينَةٌ كَبِيرَةٌ, كِتَابٌ جَدِيدٌ) tidak bisa divalidasi oleh kamus; perlu bab tata bahasa untuk kesesuaian na‘at–man‘ut.
- Pemeriksaan dilakukan model. Tinjauan klaim oleh manusia tetap diperlukan sebelum `human_approved`.
