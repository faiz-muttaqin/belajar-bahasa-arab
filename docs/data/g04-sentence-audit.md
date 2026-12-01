# G-04 lanjutan: audit per kalimat (issue #17)

**Tanggal:** 1 Desember 2026 · **Status konten:** `draft`. Bukan sertifikasi keakuratan linguistik dan bukan pengganti tinjauan ustadz (ADR-004 D-9).

Dokumen ini melengkapi [audit G-04 awal](./nahwu-complete-sentences-audit.md). Isinya: (1) rujukan dan status bukti per kelompok, (2) satu baris untuk setiap contoh di `/kaidah/kalimat/`, yaitu 18 kartu asli dan 38 kartu baru, dan (3) hasil dua putaran pemeriksaan kebahasaan oleh subagen Fable.

Semua kalimat Arab, glos dan terjemahan ditulis untuk situs ini (ADR-004 D-9, D-10). Rujukan hanya memeriksa istilah dan kaidah; tidak ada kalimat atau teks yang disalin dari sumber. Tidak ada buku cetak berhak cipta dan tidak ada `lex.zip` yang dipakai.

## Cara bukti diperiksa

| Sumber                                                          | Cara dikutip                                               | Yang dicek pada 1 Desember 2026                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Al-Ājurrūmiyyah (Wikisource Arab, domain publik)                | Tingkat bab (judul bab)                                    | Judul bab dibaca di halaman Wikisource: Bāb al-af‘āl, Bāb al-fā‘il, Bāb al-maf‘ūl alladhī lam yusamma fā‘iluh, Bāb al-mubtada’ wa-l-khabar, Bāb al-‘awāmil ad-dākhilah ‘alā l-mubtada’ wa-l-khabar (kāna dan inna), Bāb ظَنَنْتُ wa akhawātuhā (bab tersendiri pada salinan ini), Bāb lā, Bāb al-maf‘ūl bih, Bāb manṣūbāt. Tidak ada bab tentang istifhām. Istilah “nāfiyah li-l-jins” tidak muncul. |
| Qaṭr an-Nadā (Wikisource Arab, domain publik; salinan CC BY-SA) | Bagian ditunjuk lewat kata pembuka (halaman satu bagian)   | Bagian “al-mubtada’ wa-l-khabar marfū‘ān” (khabar jumlah dan rābiṭ, taqdīm al-khabar), “an-nawāsikh …” (kāna, مَا النَّافِيَةُ عِنْدَ الْحِجَازِيِّينَ, إِنَّ, lā li-l-jins yang mabnī atas fatḥah, ظَنَّ), “al-fā‘il marfū‘” (tanda dual dan jamak tidak melekat pada fi‘il). Tidak ada fi‘il tipe أَعْطَى, tidak ada bahasan khusus istifhām, dan matan hanya menyebut logat Ḥijāz untuk مَا.                            |
| Madinah Arabic (lisensi pemakaian ulang tidak ditetapkan)       | Nomor dan judul pelajaran; bagian 1 (dan 2) dibaca ringkas | Judul semua pelajaran dari indeks. Dibaca bagian 1: pelajaran 30, 31, 33, 41, 42, 43, 58, 59, 60, 61 (juga bagian 2), 63 (juga bagian 2). Sekitar 40.000 karakter pertama tiap halaman tiba utuh dan sisanya berupa ringkasan model; bagian lanjutan tidak dicek. Tidak ada teks pelajaran yang disalin.                                                                                         |

Bukti yang tidak ada pada sumber dicatat terang-terangan di batas tiap kaidah dan di batas tiap anotasi: pelajaran 63 bagian 1–2 hanya membahas ظَنَّ dan sejenisnya (fi‘il tipe أَعْطَى tidak ditemukan; bagian 3–10 tidak dicek); pelajaran 30 membahas fi‘il muannath dan mudzakkar, bukan jamak, sehingga tidak dikutip untuk kaidah kesesuaian; hamzah istifhām hanya didukung satu sumber (pelajaran 43).

## Ringkasan cakupan issue #17

| Celah                                                             | Status                                                                                                                                                         |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saudara kāna dan inna (لَيْسَ، صَارَ، أَصْبَحَ، ظَلَّ؛ لَكِنَّ، لَعَلَّ، كَأَنَّ، لَيْتَ)    | Tercakup: 8 contoh. أَنَّ, أَمْسَى, أَضْحَى, بَاتَ, مَا زَالَ dan sejenisnya di luar cakupan                                                                                 |
| Negasi: مَا dan لَيْسَ pada kalimat nominal, lā li-l-jins, lā nāhiyah | Tercakup: 9 contoh. مَا dalam dua logat; لَا yang bekerja seperti لَيْسَ, ism lā ganda atau jamak dan لَا yang diulang di luar cakupan                               |
| Alat tanya selain هَلْ                                              | Tercakup: hamzah (2) dan delapan isim tanya (8). Fungsi lain tiap kata tanya (misalnya مَنْ sebagai objek) tidak dicontohkan; أَمْ dan jawaban نَعَمْ di luar cakupan |
| Khabar jumlah, khabar muqaddam, dua objek, kesesuaian VSO/SVO     | Tercakup: 5 + 2 + 4 contoh. Fi‘il tipe ظَنَّ tiga objek, jamak feminin, jamak benda tak berakal dan dual di luar cakupan                                          |
| Anotasi VP-01 dan penjelajah peran kata                           | Tercakup: seluruh 56 kartu (54 kalimat; dua pasang kartu asli adalah kalimat yang sama). 14 peran baru                                                         |
| Tampilan perubahan VP-03                                          | Tercakup: 4 urutan (nominal → kāna, nominal → inna, muḍāri‘ → lam, VSO → SVO)                                                                                  |
| Latihan bedah ketuk-kata                                          | Tercakup: 13 latihan (subjek–predikat dan fi‘il–objek), jawaban di `<details>`, kembali ke teks statis tanpa JavaScript                                        |
| Audit per kalimat                                                 | Dokumen ini                                                                                                                                                    |
| Tes unit dan e2e                                                  | Tercakup (lihat PR). Cek ponsel nyata dan tinjauan ustadz tetap terbuka                                                                                        |

Kartu baru statis: tidak ada penggantian kata D-05b untuk kartu baru, supaya 18 kartu asli dan bingkainya tidak berubah.

## Ketentuan yang tidak berubah

- Warna kartu mengkode peran sintaksis; kasus isim (`irab`) dan mood muḍāri‘ (`mood`) saling eksklusif, dan label teks selalu tampil.
- Kata mabnī (kata tanya, ḍamīr, isim isyārah) tidak diberi label kasus; catatan menjelaskan bahwa tanda i‘rab tidak tampak karena kata itu mabnī, dan menyebut tempatnya (maḥall) bila ada.
- Pada kalimat yang disambung (bukan berhenti), sukūn pada هَلْ dan fi‘il majzūm dibaca berkasrah di depan الْـ. Tabel per kata memakai bentuk berhenti; penjelasan kartu dan langkah perubahan menyatakan kasrah itu hanya penolong bacaan.

## Satu baris per contoh

### nominal: Jumlah ismiyyah dan bentuk khabar

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-mubtada’ wa-l-khabar; Qaṭr an-Nadā, bāb “al-mubtada’ wa-l-khabar marfū‘ān” (khabar jumlah); Madinah Arabic pelajaran 4 (bagian 9) dan 58.  
**Status bukti:** Bab dibaca di Wikisource 1 Des 2026; Madinah 58 dibaca pada halaman utama pelajaran.

| ID                         | Kalimat           | Terjemahan                                   | Klaim per kata (peran · kasus atau mood · tanda)                                                                               |
| -------------------------- | ----------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `nominal-simple`           | الْكِتَابُ جَدِيدٌ       | Buku itu baru.                               | الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                                                 |
| `nominal-prepositional`    | الْكِتَابُ فِي الْحَقِيبَةِ | Buku itu ada di dalam tas.                   | الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); فِي: Khabar / berita, tanpa label kasus; الْحَقِيبَةِ: Khabar / berita, jarr (kasra)             |
| `nominal-verbal-predicate` | الطَّالِبُ يَكْتُبُ الدَّرْسَ | Murid itu sedang menulis pelajaran tersebut. | الطَّالِبُ: Topik / ism, rafa‘ (ḍamma); يَكْتُبُ: Khabar / berita, Marfū‘ · indikatif (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |

### verbal: Jumlah fi‘liyyah: tindakan, pelaku dan objek

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-fā‘il dan Bāb al-maf‘ūl bih; Madinah Arabic pelajaran 64 dan 66.  
**Status bukti:** Bab dibaca di Wikisource 1 Des 2026; Madinah 64 dan 66 hanya dikutip per judul.

| ID               | Kalimat            | Terjemahan                                  | Klaim per kata (peran · kasus atau mood · tanda)                                                                         |
| ---------------- | ------------------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `verbal-past`    | كَتَبَ الطَّالِبُ الدَّرْسَ   | Murid itu telah menulis pelajaran tersebut. | كَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)            |
| `verbal-present` | يَقْرَأُ الطَّالِبُ الْكِتَابَ | Murid itu sedang membaca buku itu.          | يَقْرَأُ: Fi‘il, Marfū‘ · indikatif (ḍamma); الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الْكِتَابَ: Maf‘ūl bih / objek, naṣb (fatḥa) |

### passive: Aktif dan pasif: perubahan pelaku

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-maf‘ūl alladhī lam yusamma fā‘iluh; Madinah Arabic pelajaran 34 dan 65.  
**Status bukti:** Bab dibaca di Wikisource 1 Des 2026; Madinah 34 dan 65 hanya dikutip per judul.

| ID                | Kalimat          | Terjemahan                                  | Klaim per kata (peran · kasus atau mood · tanda)                                                              |
| ----------------- | ---------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `active-writing`  | كَتَبَ الطَّالِبُ الدَّرْسَ | Murid itu telah menulis pelajaran tersebut. | كَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |
| `passive-writing` | كُتِبَ الدَّرْسُ        | Pelajaran itu telah ditulis.                | كُتِبَ: Fi‘il, tanpa label kasus; الدَّرْسُ: Nā’ib al-fā‘il, rafa‘ (ḍamma)                                           |
| `active-opening`  | فَتَحَ الْحَارِسُ الْبَابَ | Penjaga itu telah membuka pintu.            | فَتَحَ: Fi‘il, tanpa label kasus; الْحَارِسُ: Fā‘il / pelaku, rafa‘ (ḍamma); الْبَابَ: Maf‘ūl bih / objek, naṣb (fatḥa) |
| `passive-opening` | فُتِحَ الْبَابُ        | Pintu itu telah dibuka.                     | فُتِحَ: Fi‘il, tanpa label kasus; الْبَابُ: Nā’ib al-fā‘il, rafa‘ (ḍamma)                                           |

### negation: Negasi dan perubahan akhir muḍāri‘

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-af‘āl (nawāṣib: لَنْ; jawāzim: لَمْ); Madinah Arabic pelajaran 31 dan 36.  
**Status bukti:** Bab dibaca di Wikisource 1 Des 2026; pelajaran 31 bagian 1 dibaca (mā, lā, lan, lam, laysa).

| ID                    | Kalimat              | Terjemahan                                                      | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                            |
| --------------------- | -------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `affirmative-present` | يَكْتُبُ الطَّالِبُ الدَّرْسَ    | Murid itu menulis pelajaran.                                    | يَكْتُبُ: Fi‘il, Marfū‘ · indikatif (ḍamma); الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)                                     |
| `negation-la`         | لَا يَكْتُبُ الطَّالِبُ الدَّرْسَ | Murid itu tidak menulis pelajaran.                              | لَا: Kata tugas, tanpa label kasus; يَكْتُبُ: Fi‘il, Marfū‘ · indikatif (ḍamma); الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)  |
| `negation-lam`        | لَمْ يَكْتُبْ الطَّالِبُ الدَّرْسَ | Murid itu tidak menulis pelajaran tersebut (pada waktu lampau). | لَمْ: Kata tugas, tanpa label kasus; يَكْتُبْ: Fi‘il, Majzūm · jazm (sukūn); الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)       |
| `negation-lan`        | لَنْ يَكْتُبَ الطَّالِبُ الدَّرْسَ | Murid itu tidak akan menulis pelajaran tersebut.                | لَنْ: Kata tugas, tanpa label kasus; يَكْتُبَ: Fi‘il, Manṣūb · subjungtif (fatḥa); الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |

### nawasikh: Kāna dan inna mengubah i‘rab kalimat nominal

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-‘awāmil ad-dākhilah ‘alā l-mubtada’ wa-l-khabar; Qaṭr an-Nadā, bāb “an-nawāsikh …”; Madinah Arabic pelajaran 59 dan 60.  
**Status bukti:** Bab dan bagian dibaca 1 Des 2026; pelajaran 59 dan 60 hanya dikutip per judul.

| ID              | Kalimat          | Terjemahan                  | Klaim per kata (peran · kasus atau mood · tanda)                                                                 |
| --------------- | ---------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `nawasikh-base` | الْكِتَابُ جَدِيدٌ      | Buku itu baru.              | الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                                   |
| `nawasikh-inna` | إِنَّ الْكِتَابَ جَدِيدٌ   | Sesungguhnya buku itu baru. | إِنَّ: Kata tugas, tanpa label kasus; الْكِتَابَ: Topik / ism, naṣb (fatḥa); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm) |
| `nawasikh-kana` | كَانَ الْكِتَابُ جَدِيدًا | Buku itu dahulu baru.       | كَانَ: Fi‘il, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدًا: Khabar / berita, naṣb (tanwin fatḥ)    |

### questions: Kalimat tanya dengan hal

**Rujukan:** Madinah Arabic pelajaran 43 (hal dan hamzah).  
**Status bukti:** Pelajaran 43 bagian 1 dibaca 1 Des 2026.

| ID                 | Kalimat             | Terjemahan                                         | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                 |
| ------------------ | ------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `question-nominal` | هَلْ الْكِتَابُ جَدِيدٌ      | Apakah buku itu baru?                              | هَلْ: Kata tugas, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                                |
| `question-verbal`  | هَلْ كَتَبَ الطَّالِبُ الدَّرْسَ | Apakah murid itu telah menulis pelajaran tersebut? | هَلْ: Kata tugas, tanpa label kasus; كَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |

### kana-sisters: Saudara kāna: laysa, ṣāra, aṣbaḥa dan ẓalla

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-‘awāmil …; Qaṭr an-Nadā, bāb “an-nawāsikh …” (أَحَدُهَا: كَانَ وَأَمْسَى وَأَصْبَحَ وَأَضْحَى …); Madinah Arabic pelajaran 59.  
**Status bukti:** Bab dan bagian dibaca 1 Des 2026. Daftar rinci saudara kāna (termasuk لَيْسَ، صَارَ، ظَلَّ) tidak dicek kata demi kata pada kedua teks; Madinah 59 hanya per judul.

| ID          | Kalimat          | Terjemahan               | Klaim per kata (peran · kasus atau mood · tanda)                                                              |
| ----------- | ---------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `ks-laysa`  | لَيْسَ الْكِتَابُ جَدِيدًا | Buku itu tidak baru.     | لَيْسَ: Fi‘il, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدًا: Khabar / berita, naṣb (tanwin fatḥ) |
| `ks-sara`   | صَارَ الطَّالِبُ مُعَلِّمًا | Murid itu menjadi guru.  | صَارَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Topik / ism, rafa‘ (ḍamma); مُعَلِّمًا: Khabar / berita, naṣb (tanwin fatḥ) |
| `ks-asbaha` | أَصْبَحَ الْجَوُّ بَارِدًا  | Cuaca menjadi dingin.    | أَصْبَحَ: Fi‘il, tanpa label kasus; الْجَوُّ: Topik / ism, rafa‘ (ḍamma); بَارِدًا: Khabar / berita, naṣb (tanwin fatḥ)  |
| `ks-zalla`  | ظَلَّ الْبَابُ مَفْتُوحًا  | Pintu itu tetap terbuka. | ظَلَّ: Fi‘il, tanpa label kasus; الْبَابُ: Topik / ism, rafa‘ (ḍamma); مَفْتُوحًا: Khabar / berita, naṣb (tanwin fatḥ)  |

### inna-sisters: Saudara inna: lākinna, la‘alla, ka’anna dan layta

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-‘awāmil …; Qaṭr an-Nadā, bāb “an-nawāsikh …”; Madinah Arabic pelajaran 60.  
**Status bukti:** Kalimat Al-Ājurrūmiyyah “wa-ammā inna wa-akhawātuhā fa-innahā tanṣibu al-ism wa tarfa‘u al-khabar” dan sumber di Qaṭr dibaca; daftar لَكِنَّ، لَعَلَّ، كَأَنَّ، لَيْتَ tidak dicek kata demi kata.

| ID           | Kalimat         | Terjemahan                     | Klaim per kata (peran · kasus atau mood · tanda)                                                                  |
| ------------ | --------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `is-lakinna` | لَكِنَّ الْكِتَابَ قَدِيمٌ | Tetapi buku itu lama.          | لَكِنَّ: Kata tugas, tanpa label kasus; الْكِتَابَ: Topik / ism, naṣb (fatḥa); قَدِيمٌ: Khabar / berita, rafa‘ (tanwin ḍamm) |
| `is-laalla`  | لَعَلَّ الطَّالِبَ حَاضِرٌ | Mudah-mudahan murid itu hadir. | لَعَلَّ: Kata tugas, tanpa label kasus; الطَّالِبَ: Topik / ism, naṣb (fatḥa); حَاضِرٌ: Khabar / berita, rafa‘ (tanwin ḍamm) |
| `is-kaanna`  | كَأَنَّ الْجَوَّ بَارِدٌ   | Seolah-olah cuaca itu dingin.  | كَأَنَّ: Kata tugas, tanpa label kasus; الْجَوَّ: Topik / ism, naṣb (fatḥa); بَارِدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)   |
| `is-layta`   | لَيْتَ الْكِتَابَ جَدِيدٌ | Andai saja buku itu baru.      | لَيْتَ: Kata tugas, tanpa label kasus; الْكِتَابَ: Topik / ism, naṣb (fatḥa); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm) |

### negation-nominal: Negasi kalimat nominal: laysa dan mā

**Rujukan:** Qaṭr an-Nadā, bāb “an-nawāsikh …” (مَا النَّافِيَةُ عِنْدَ الْحِجَازِيِّينَ كَلَيْسَ); Al-Ājurrūmiyyah, Bāb al-‘awāmil …; Madinah Arabic pelajaran 31 dan 59.  
**Status bukti:** Kalimat Qaṭr dibaca 1 Des 2026. Pelajaran 31 membahas مَا pada fi‘il lampau dan لَيْسَ pada kalimat nominal, bukan مَا pada kalimat nominal.

| ID             | Kalimat             | Terjemahan                    | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                |
| -------------- | ------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `nn-laysa`     | لَيْسَ الطَّالِبُ فِي الْبَيْتِ | Murid itu tidak ada di rumah. | لَيْسَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Topik / ism, rafa‘ (ḍamma); فِي: Khabar / berita, tanpa label kasus; الْبَيْتِ: Khabar / berita, jarr (kasra) |
| `nn-ma-hijazi` | مَا الْكِتَابُ جَدِيدًا     | Buku itu tidak baru.          | مَا: Kata tugas, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدًا: Khabar / berita, naṣb (tanwin fatḥ)                               |
| `nn-ma-tamimi` | مَا الْكِتَابُ جَدِيدٌ      | Buku itu tidak baru.          | مَا: Kata tugas, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                               |

### la-jins: Lā nāfiyah li-l-jins: “tidak ada sama sekali”

**Rujukan:** Al-Ājurrūmiyyah, Bāb lā; Qaṭr an-Nadā, bāb “an-nawāsikh …”, bagian إِنَّ (“wa mithlu inna lā n-nāfiyah li-l-jins”); Madinah Arabic pelajaran 61.  
**Status bukti:** Bab dan bagian dibaca 1 Des 2026; Qaṭr an-Nadā menyebut ism lā yang bukan muḍāf “buniya ‘alā l-fatḥ”; istilah “nāfiyah li-l-jins” tidak ada pada Al-Ājurrūmiyyah. Pelajaran 61 bagian 1 dan 2 dibaca; kalimat persis لَا رَجُلَ فِي الدَّارِ belum dipastikan ada di halaman.

| ID         | Kalimat            | Terjemahan                                      | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                                |
| ---------- | ------------------ | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lj-rajul` | لَا رَجُلَ فِي الدَّارِ    | Tidak ada seorang laki-laki pun di dalam rumah. | لَا: Kata tugas, tanpa label kasus; رَجُلَ: Topik / ism, naṣb (fatḥa tanpa tanwin); فِي: Khabar / berita, tanpa label kasus; الدَّارِ: Khabar / berita, jarr (kasra)    |
| `lj-talib` | لَا طَالِبَ فِي الصَّفِّ    | Tidak ada seorang murid pun di dalam kelas.     | لَا: Kata tugas, tanpa label kasus; طَالِبَ: Topik / ism, naṣb (fatḥa tanpa tanwin); فِي: Khabar / berita, tanpa label kasus; الصَّفِّ: Khabar / berita, jarr (kasra)    |
| `lj-kitab` | لَا كِتَابَ عَلَى الْمَكْتَبِ | Tidak ada buku sama sekali di atas meja.        | لَا: Kata tugas, tanpa label kasus; كِتَابَ: Topik / ism, naṣb (fatḥa tanpa tanwin); عَلَى: Khabar / berita, tanpa label kasus; الْمَكْتَبِ: Khabar / berita, jarr (kasra) |

### la-nahiyah: Lā nāhiyah: larangan yang menjazmkan

**Rujukan:** Al-Ājurrūmiyyah, Bāb al-af‘āl (“wa lā fī n-nahy wa d-du‘ā’” di antara jawāzim); Madinah Arabic pelajaran 31 dan 36.  
**Status bukti:** Bab dibaca 1 Des 2026; pelajaran 36 hanya dikutip per judul.

| ID             | Kalimat     | Terjemahan                  | Klaim per kata (peran · kasus atau mood · tanda)                                                               |
| -------------- | ----------- | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `ln-nahy`      | لَا تَكْتُبْ هُنَا | Jangan menulis di sini.     | لَا: Kata tugas, tanpa label kasus; تَكْتُبْ: Fi‘il, Majzūm · jazm (sukūn); هُنَا: Keterangan, tanpa label kasus      |
| `ln-nafy`      | لَا تَكْتُبُ هُنَا | Kamu tidak menulis di sini. | لَا: Kata tugas, tanpa label kasus; تَكْتُبُ: Fi‘il, Marfū‘ · indikatif (ḍamma); هُنَا: Keterangan, tanpa label kasus |
| `ln-taakhkhar` | لَا تَتَأَخَّرْ    | Jangan terlambat.           | لَا: Kata tugas, tanpa label kasus; تَتَأَخَّرْ: Fi‘il, Majzūm · jazm (sukūn)                                         |

### hamzah: Pertanyaan ya atau tidak dengan hamzah

**Rujukan:** Madinah Arabic pelajaran 43 (hal dan hamzah).  
**Status bukti:** Pelajaran 43 bagian 1 dibaca 1 Des 2026. Satu sumber; Al-Ājurrūmiyyah dan Qaṭr an-Nadā tidak membahas hamzah istifhām.

| ID           | Kalimat           | Terjemahan                                         | Klaim per kata (peran · kasus atau mood · tanda)                                                               |
| ------------ | ----------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `hz-verbal`  | أَكَتَبَ الطَّالِبُ الدَّرْسَ | Apakah murid itu telah menulis pelajaran tersebut? | أَكَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |
| `hz-nominal` | أَهُوَ مُعَلِّمٌ          | Apakah dia seorang guru?                           | أَهُوَ: Topik / ism, tanpa label kasus; مُعَلِّمٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                                |

### ism-istifham: Kata tanya berupa isim

**Rujukan:** Madinah Arabic pelajaran 41, 42 dan 43; Qaṭr an-Nadā (kata tanya hanya sebagai contoh, mis. أَيْنَ زَيْدٌ).  
**Status bukti:** Pelajaran 41–43 bagian 1 dibaca 1 Des 2026 (ketiganya menyebut sepuluh kata tanya). Qaṭr an-Nadā: bab tamyīz memberi contoh كَمْ عَبْدًا مَلَكْتَ dan bagian pembuka menyebut مَنْ dan كَمْ mabnī atas sukūn. Peran tiap kata tanya dalam kalimat (mubtada, khabar, ẓarf, maf‘ūl bih) adalah analisis nahwu umum yang tidak dikutip dari sumber.

| ID           | Kalimat                | Terjemahan                                    | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                         |
| ------------ | ---------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `iq-man`     | مَنْ كَتَبَ الدَّرْسَ           | Siapa yang menulis pelajaran itu?             | مَنْ: Isim tanya, tanpa label kasus; كَتَبَ: Fi‘il, tanpa label kasus; الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)                                                |
| `iq-ma`      | مَا هَذَا                 | Apa ini?                                      | مَا: Isim tanya, tanpa label kasus; هَذَا: Khabar / berita, tanpa label kasus                                                                               |
| `iq-madha`   | مَاذَا كَتَبَ الطَّالِبُ        | Apa yang ditulis murid itu?                   | مَاذَا: Isim tanya, tanpa label kasus; كَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma)                                                |
| `iq-ayna`    | أَيْنَ الْكِتَابُ             | Di mana buku itu?                             | أَيْنَ: Isim tanya, tanpa label kasus; الْكِتَابُ: Topik / ism, rafa‘ (ḍamma)                                                                                   |
| `iq-mata`    | مَتَى يَصِلُ الْمُعَلِّمُ         | Kapan guru itu tiba?                          | مَتَى: Isim tanya, tanpa label kasus; يَصِلُ: Fi‘il, Marfū‘ · indikatif (ḍamma); الْمُعَلِّمُ: Fā‘il / pelaku, rafa‘ (ḍamma)                                        |
| `iq-kayfa`   | كَيْفَ الْحَالُ              | Bagaimana keadaannya?                         | كَيْفَ: Isim tanya, tanpa label kasus; الْحَالُ: Topik / ism, rafa‘ (ḍamma)                                                                                    |
| `iq-kam`     | كَمْ كِتَابًا فِي الْحَقِيبَةِ    | Berapa buku yang ada di dalam tas itu?        | كَمْ: Isim tanya, tanpa label kasus; كِتَابًا: Keterangan, naṣb (tanwin fatḥ); فِي: Khabar / berita, tanpa label kasus; الْحَقِيبَةِ: Khabar / berita, jarr (kasra) |
| `iq-limadha` | لِمَاذَا كَتَبَ الطَّالِبُ الدَّرْسَ | Mengapa murid itu menulis pelajaran tersebut? | لِمَاذَا: Isim tanya, tanpa label kasus; كَتَبَ: Fi‘il, tanpa label kasus; الطَّالِبُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)      |

### khabar-types: Bentuk khabar dan khabar yang mendahului

**Rujukan:** Qaṭr an-Nadā, bāb “al-mubtada’ wa-l-khabar marfū‘ān” (khabar jumlah dengan rābiṭ; khabar ẓarf dan jār–majrūr yang bergantung pada مُسْتَقِرٌّ/اسْتَقَرَّ yang dihapus) dan bāb nawāsikh (tawassuṭ khabar kāna dan inna); Al-Ājurrūmiyyah, Bāb al-mubtada’ wa-l-khabar (khabar ghayr mufrad: al-majrūr dan aẓ-ẓarf), Bāb makhfūḍāt al-asmā’; Madinah Arabic pelajaran 58.  
**Status bukti:** Kalimat Qaṭr dan Al-Ājurrūmiyyah dibaca 1 Des 2026. Aturan “khabar syibh-jumlah wajib mendahului mubtada nakirah yang tidak dikhususkan” adalah ketentuan umum nahwu yang tidak dikutip dari sumber. Qaṭr: khabar kāna boleh di tengah dan khabar inna di tengah hanya bila ẓarf atau jār–majrūr.

| ID                  | Kalimat             | Terjemahan                                         | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                       |
| ------------------- | ------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `kt-jumlah`         | الطَّالِبُ كِتَابُهُ جَدِيدٌ   | Murid itu, bukunya baru.                           | الطَّالِبُ: Topik / ism, rafa‘ (ḍamma); كِتَابُهُ: Khabar / berita, rafa‘ (ḍamma); جَدِيدٌ: Khabar / berita, rafa‘ (tanwin ḍamm)                                  |
| `kt-muqaddam-jar`   | فِي الْحَقِيبَةِ كِتَابٌ     | Di dalam tas ada sebuah buku.                      | فِي: Khabar / berita, tanpa label kasus; الْحَقِيبَةِ: Khabar / berita, jarr (kasra); كِتَابٌ: Topik / ism, rafa‘ (tanwin ḍamm)                                 |
| `kt-muqaddam-inda`  | عِنْدَ الطَّالِبِ كِتَابٌ     | Murid itu mempunyai sebuah buku.                   | عِنْدَ: Khabar / berita, naṣb (fatḥa); الطَّالِبِ: Khabar / berita, jarr (kasra); كِتَابٌ: Topik / ism, rafa‘ (tanwin ḍamm)                                      |
| `kt-laysa-muqaddam` | لَيْسَ فِي الْحَقِيبَةِ كِتَابٌ | Tidak ada buku di dalam tas.                       | لَيْسَ: Fi‘il, tanpa label kasus; فِي: Khabar / berita, tanpa label kasus; الْحَقِيبَةِ: Khabar / berita, jarr (kasra); كِتَابٌ: Topik / ism, rafa‘ (tanwin ḍamm)  |
| `kt-inna-muqaddam`  | إِنَّ فِي الدَّارِ رَجُلًا    | Sesungguhnya di dalam rumah ada seorang laki-laki. | إِنَّ: Kata tugas, tanpa label kasus; فِي: Khabar / berita, tanpa label kasus; الدَّارِ: Khabar / berita, jarr (kasra); رَجُلًا: Topik / ism, naṣb (tanwin fatḥ) |

### two-objects: Fi‘il dengan dua objek

**Rujukan:** Al-Ājurrūmiyyah, Bāb ظَنَنْتُ wa akhawātuhā, Bāb al-fā‘il (ḍamīr fā‘il seperti ضَرَبْتُ) dan Bāb al-maf‘ūl bih; Madinah Arabic pelajaran 33 dan 63.  
**Status bukti:** Bab dibaca 1 Des 2026; pelajaran 33 bagian 1 (objek satu, dua, tiga) dan 63 bagian 1–2 (kelompok ظَنَّ) dibaca. Fi‘il tipe أَعْطَى tidak ditemukan di pelajaran 63 bagian 1–2 (bagian 3–10 tidak dicek).

| ID         | Kalimat                  | Terjemahan                              | Klaim per kata (peran · kasus atau mood · tanda)                                                                                                             |
| ---------- | ------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `to-aata`  | أَعْطَى الْمُعَلِّمُ الطَّالِبَ كِتَابًا | Guru itu memberi murid itu sebuah buku. | أَعْطَى: Fi‘il, tanpa label kasus; الْمُعَلِّمُ: Fā‘il / pelaku, rafa‘ (ḍamma); الطَّالِبَ: Maf‘ūl bih / objek, naṣb (fatḥa); كِتَابًا: Maf‘ūl bih kedua, naṣb (tanwin fatḥ) |
| `to-zanna` | ظَنَنْتُ الطَّالِبَ مُجْتَهِدًا       | Aku mengira murid itu rajin.            | ظَنَنْتُ: Fi‘il, tanpa label kasus; الطَّالِبَ: Maf‘ūl bih / objek, naṣb (fatḥa); مُجْتَهِدًا: Maf‘ūl bih kedua, naṣb (tanwin fatḥ)                                       |

### agreement-plural: Fi‘il dan pelaku jamak: VSO dan SVO

**Rujukan:** Qaṭr an-Nadā, bāb “al-fā‘il marfū‘” (tanda dual dan jamak tidak melekat pada fi‘il); Al-Ājurrūmiyyah, Bāb al-fā‘il (contoh قَامَ الزَّيْدُونَ dan ضَرَبُوا) dan Bāb ma‘rifat ‘alāmāt al-i‘rāb (wāw pada jamak mudzakkar sālim).  
**Status bukti:** Kalimat Qaṭr dan contoh Al-Ājurrūmiyyah dibaca 1 Des 2026. Urutan SVO dengan fi‘il jamak tidak dinyatakan sebagai kaidah pada sumber yang dikutip; pelajaran Madinah 30 (fi‘il muannath dan mudzakkar) tidak dikutip karena tidak membahas jamak.

| ID                 | Kalimat              | Terjemahan                              | Klaim per kata (peran · kasus atau mood · tanda)                                                                       |
| ------------------ | -------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ag-vso-tullab`    | كَتَبَ الطُّلَّابُ الدَّرْسَ     | Para murid telah menulis pelajaran itu. | كَتَبَ: Fi‘il, tanpa label kasus; الطُّلَّابُ: Fā‘il / pelaku, rafa‘ (ḍamma); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)          |
| `ag-svo-tullab`    | الطُّلَّابُ كَتَبُوا الدَّرْسَ   | Para murid telah menulis pelajaran itu. | الطُّلَّابُ: Topik / ism, rafa‘ (ḍamma); كَتَبُوا: Khabar / berita, tanpa label kasus; الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |
| `ag-vso-muallimun` | كَتَبَ الْمُعَلِّمُونَ الدَّرْسَ   | Para guru telah menulis pelajaran itu.  | كَتَبَ: Fi‘il, tanpa label kasus; الْمُعَلِّمُونَ: Fā‘il / pelaku, rafa‘ (wāw); الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa)          |
| `ag-svo-muallimun` | الْمُعَلِّمُونَ كَتَبُوا الدَّرْسَ | Para guru telah menulis pelajaran itu.  | الْمُعَلِّمُونَ: Topik / ism, rafa‘ (wāw); كَتَبُوا: Khabar / berita, tanpa label kasus; الدَّرْسَ: Maf‘ūl bih / objek, naṣb (fatḥa) |

## Pemeriksaan kebahasaan oleh Fable

Dua putaran. Pada tiap putaran, tiga subagen Fable menerima semua kalimat (Arab berharakat penuh, label kasus dan mood, tanda akhir, glos, terjemahan, peran, anotasi per kata, relasi, urutan perubahan, latihan ketuk-kata, teks kaidah dan daftar sumber): kelompok 1–5 baru, kelompok 6–10 baru, dan enam kelompok asli beserta urutan perubahan dan latihan. Putaran pertama tidak diberi kesimpulan penulis. Putaran kedua diberi daftar temuan putaran pertama dan diminta memeriksa apakah perbaikan lengkap dan benar, mencari kesalahan baru dari penyuntingan, dan mencari yang terlewat. Hasilnya pemeriksaan bahasa, bukan pengganti tinjauan ustadz.

Fable tidak dapat membuka Wikisource atau Madinah Arabic; ia menilai atribusi sumber dari ingatan matan dan menyatakannya. Karena itu butir atribusi sumber diperiksa terpisah oleh subagen pembaca halaman (lihat bagian berikutnya), bukan diterima dari Fable.

### Putaran 1

- **Harakat, kasus, mood dan terjemahan:** 56 kalimat tata bahasanya benar dan wajar. Tidak ada harakat atau label kasus pada kalimat yang diubah.
- **Perlu diperbaiki, dan sudah diperbaiki:**
  - Tiga judul Arab: الْاِسْمِيَّةِ dan الْاِسْتِفْهَامِ memakai kasrah dan sukun yang keliru pada hamzat waṣl; kini الِاسْمِيَّةِ dan الِاسْتِفْهَامِ (juga pada judul lama).
  - Sukūn sebelum hamzat waṣl (هَلْ الْكِتَابُ، لَمْ يَكْتُبْ الطَّالِبُ): tabel per kata tetap memakai bentuk berhenti; penjelasan kartu dan langkah perubahan kini menyatakan bahwa pada bacaan tersambung sukūn dibaca kasrah sebagai penolong bacaan, bukan tanda i‘rab.
  - Kaidah kesesuaian: “pelaku tersirat” untuk كَتَبُوا keliru; wāw jamā‘ah adalah ḍamīr yang tampak (bāriz muttaṣil). Teks kaidah, ringkasan, latihan dan relasi diperbaiki.
  - Kaidah fi‘il–fā‘il: “maf‘ūl bih biasa manṣūb” menjadi “manṣūb”; “sering memakai bentuk tunggal” menjadi “tetap tunggal”; penjelasan verbal-present tidak lagi memakai “isim fā‘il” (istilah participle).
  - Penjelasan awalan تَـ sebagai “pelaku” pada لَا النَّاهِيَةُ diganti: pelakunya ḍamīr mustatir; awalan adalah huruf muḍāra‘ah.
  - Kata “menolak/penolak” untuk negasi diganti “menafikan/nāfiyah”; “bukan satu orang tertentu” pada lā li-l-jins diganti pembedaan dengan لَا رَجُلٌ; contoh لِرَجُلٍ untuk kata lain diganti contoh masing-masing.
  - Penjelasan مَا: dua bacaan (khabar manṣūb dan marfū‘) bukan sekadar cara membaca, melainkan dua logat (Ḥijāz dan Tamīm).
  - Penjelasan مَا هَذَا, كَيْفَ dan relasi مَتَى, كَمْ, لِمَاذَا, ظَنَنْتُ, hamzah; latihan dua objek (objek ditentukan oleh makna, bukan urutan); judul kaidah “mengubah susunan” menjadi “mengubah i‘rab”; langkah wāw jamā‘ah (fatḥah menjadi ḍammah, alif tidak dibaca); id `cs-muhdari-ke-lam` menjadi `cs-mudhari-ke-lam`.
  - Label peran “Ism kāna” dan kawan-kawannya kini “… dan saudara-saudaranya” supaya cocok dengan kalimat dengan لَيْسَ, صَارَ, مَا dan seterusnya.
- **Dilunakkan atau ditambah catatan:** مَا dalam bahasa Arab modern jarang dipakai tanpa بِـ; larangan untuk fi‘il mu‘tal dan af‘āl khamsah; kata tanya punya fungsi lain pada kalimat lain; kedudukan syibh-jumlah sebagai khabar (para ahli nahwu berbeda pendapat).
- **Tidak diubah (opsional):** variasi ejaan istilah di seluruh situs (ḍamma/ḍammah, raf/rafa‘, dan sebagainya), terjemahan dan glos 18 kartu asli yang kurang seragam (“pelajaran”, “pelajaran itu”, “pelajaran tersebut”; “sedang menulis” lawan “menulis”), label “Majzūm · jazm”, tanda tanya Arab (؟) pada kalimat tanya, dan terjemahan lampau لَمْ.

### Pemeriksaan sumber oleh subagen pembaca halaman (bukan Fable)

Judul bab Al-Ājurrūmiyyah dan bagian Qaṭr an-Nadā dibaca di Wikisource, dan pelajaran Madinah dibaca di halamannya (bagian 1, dan 2 bila perlu). Hasil yang mengubah isi:

- Qaṭr an-Nadā hanya menyebut logat Ḥijāz untuk مَا النَّافِيَةُ; bacaan Tamīm tidak ada di matan, jadi ditandai sebagai penjelasan umum yang tidak dikutip.
- Qaṭr an-Nadā menyebut ism lā yang bukan muḍāf dan bukan syabīh bi-l-muḍāf “buniya ‘alā l-fatḥ”; teks kaidah dan catatan diperbarui (sebelumnya menyebutnya tidak dikutip).
- Al-Ājurrūmiyyah memuat Bāb lā dan Bāb ظَنَنْتُ wa akhawātuhā sebagai bab tersendiri, memuat contoh قَامَ الزَّيْدُونَ dan ضَرَبُوا pada Bāb al-fā‘il, menyebut jār–majrūr dan ẓarf sebagai khabar ghayr mufrad, dan mencantumkan wāw sebagai tanda rafa‘ jamak mudzakkar sālim. Bāb at-tamyīz tidak menyebut كَمْ; Qaṭr an-Nadā menyebutnya (كَمْ عَبْدًا مَلَكْتَ). Al-Ājurrūmiyyah tidak membahas istifhām.
- Qaṭr an-Nadā menyebut bahwa khabar kāna boleh di tengah, dan khabar inna di tengah hanya bila ẓarf atau jār–majrūr (kalimat لَيْسَ فِي الْحَقِيبَةِ كِتَابٌ dan إِنَّ فِي الدَّارِ رَجُلًا adalah posisi tengah); khabar جُمْلَةٌ memerlukan rābiṭ.
- Madinah Arabic: pelajaran 31 (مَا، لَا، لَنْ، لَمْ، لَيْسَ), 33 (fi‘il berobjek satu, dua atau tiga), 41–43 (sepuluh kata tanya), 61 (lā penafi jenis) cocok dengan pemakaiannya; pelajaran 63 bagian 1–2 hanya memuat kelompok ظَنَّ; pelajaran 30 tidak membahas jamak sehingga dilepas dari kaidah kesesuaian.

### Putaran 2

- **Perbaikan putaran 1 yang belum lengkap, dan sudah dilengkapi:** sisa “menolak/penolak” pada kaidah dan anotasi; “Batas analisis” مَا dan ism lā yang masih berlawanan dengan teks kaidah; “satu orang” pada contoh كِتَابَ; label “pengandaian” pada لَيْتَ; “wāw jamak” menjadi “wāw jamā‘ah” di semua tempat; catatan mabnī (“tanda i‘rab tidak tampak” menjadi “tidak membawa tanda i‘rab; kedudukan dinyatakan menurut tempat”) termasuk أَيْنَ; judul langkah dan teks pengantar urutan VSO ke SVO; kalimat lā nafiyah “tidak menjazmkan” pada negation-la.
- **Dari temuan baru, sudah diterapkan:** relasi baru `fiil-zharf` (مَتَى) dan `mumayyaz-tamyiz` (كَمْ), segmen لِ dan مَاذَا, rentang khabar pada عِنْدَ الطَّالِبِ; sumber per kalimat (pelajaran 41 hanya untuk مَنْ، مَا، مَاذَا، لِمَاذَا; pelajaran 42 hanya untuk أَيْنَ، مَتَى، كَيْفَ، كَمْ; Qaṭr mubtada–khabar hanya bila ada mubtada atau khabar); sumber untuk jar–majrūr, muḍāf ilaih, wāw jamak sālim, ḍamīr fā‘il dan tamyīz; sumber Madinah 65 untuk istilah nā’ib al-fā‘il; catatan syibh-jumlah (Al-Ājurrūmiyyah: khabar ghayr mufrad; Qaṭr: bergantung pada kata yang dihapus); alasan objek pertama pada أَعْطَى dan ظَنَّ; “kata yang dihitung–tamyīz”; “dan lainnya” pada daftar saudara kāna; “objek yang mendahului fi‘il dan fā‘il-nya”; “Menyebut benda” untuk isim yang menyebut orang diganti “Diawali الْـ, salah satu tanda isim”.
- **Satu temuan putaran 2 yang tidak diterima:** Fable (dari ingatan) menyarankan menyebut Bāb ظَنَنْتُ sebagai bagian dari Bāb al-‘awāmil; pembacaan halaman menunjukkan ia bab tersendiri pada salinan Wikisource, jadi rujukan tetap “Bāb ظَنَنْتُ wa akhawātuhā”.
- **Tidak diterapkan (opsional):** keseragaman ejaan istilah di seluruh situs; “Majzūm · jusif”; label “Keterangan” untuk tamyīz pada kartu lama; relasi lām jarr ke kata kerja pada لِمَاذَا (tidak ada tipe relasi yang cocok); entri final-vowel untuk fi‘il muḍāri‘; terjemahan “Murid itu, bukunya baru.”; judul Arab الْفِعْلُ ذُو الْمَفْعُولَيْنِ dan مُطَابَقَةُ الْفِعْلِ لِلْفَاعِلِ الْجَمْعِ (Fable: kaku tetapi tidak salah); pencantuman tanda tanya Arab.
- **Catatan:** perbaikan sesudah putaran 2 (sumber per kalimat, alasan objek pertama, pelurusan “wāw jamā‘ah”, label “saudara-saudaranya”) tidak diperiksa Fable untuk ketiga kali; perbaikan berupa teks tambahan itu perlu dibaca ustadz pada tinjauan akhir.
- **Tidak dapat diverifikasi:** nomor dan isi pelajaran Madinah Arabic di luar bagian yang dibaca; apakah Qaṭr an-Nadā menyebut “fī maḥalli naṣb” untuk ism lā (matan menyebut mabnī atas fatḥah; label naṣb adalah penjelasan umum).

## Masih terbuka

- Tinjauan pengajar atau ustadz (ADR-004 D-9: satu tinjauan di akhir jalur), cek harakat dan arah teks di ponsel nyata, dan uji pemahaman pembelajar.
- Di luar cakupan: أَنَّ, أَمْسَى, أَضْحَى, بَاتَ, مَا زَالَ dan saudaranya; لَا yang bekerja seperti لَيْسَ, ism lā ganda atau jamak, لَا yang diulang; hamzah dengan أَمْ dan jawaban نَعَمْ; fungsi lain kata tanya; fi‘il berobjek tiga; jamak feminin, jamak benda tak berakal dan dual pada kesesuaian fi‘il; jamak mu‘tal.
- Kartu baru belum diberi bingkai penggantian kata D-05b.
- Perbaikan ejaan istilah yang konsisten di seluruh situs (ḍamma/ḍammah, raf/rafa‘, dan seterusnya) adalah pekerjaan terpisah.
