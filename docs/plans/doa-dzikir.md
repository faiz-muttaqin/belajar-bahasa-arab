# Doa harian dan dzikir berdalil, dengan arah makna kata turunannya

**10 Desember 2026 · Rencana atas arahan pemilik · Sebagian diimplementasikan: DZ-01 sampai DZ-05 sudah di main sebagai draf, menunggu tinjauan ustadz**

Pemilik meminta bacaan doa sehari-hari dan dzikir sesuai dalil disertakan, terutama dengan penjelasan kata turunannya. Contohnya اِسْتِغْفَار dan مِغْفَر yang sama-sama berasal dari akar غ ف ر (menutup), tetapi wazan membawa masing-masing ke arah makna tertentu: اِسْتِفْعَال meminta (memohon ditutupi, yaitu ampunan), مِفْعَل alat (penutup kepala).

## 1. Prinsip

- **Setiap bacaan wajib punya dalil.** Dalil adalah ayat Al-Qur'an (teks Tanzil, sudah terdaftar `tanzil-uthmani`) atau hadits dengan nama kitab dan nomor (teks dari `hadith-api-arabic`, sudah terdaftar). Bacaan tanpa dalil yang tercatat tidak ditampilkan (gagal-tertutup).
- **Derajat hadits dari sumber, bukan dari proyek.** Bila sumber mencatat derajat (misalnya riwayat al-Bukhari atau Muslim), derajat itu ditampilkan dengan rujukannya. Bila tidak ada, tampilkan "derajat belum dicatat" dan masukkan ke daftar tinjauan ustadz.
- **Teks Arab diambil apa adanya dari sumber.** Terjemahan Indonesia dan penjelasan kata ditulis proyek. Kitab himpunan doa seperti Ḥiṣn al-Muslim hanya dipakai sebagai indeks untuk menemukan hadits (rujukan saja), bukan disalin.
- **Gerbang ustadz.** AGENTS.md menempatkan Al-Qur'an, shalat dan adzkar di gerbang spesialis. Mengikuti preseden bacaan shalat (CB-02), bacaan terbit sebagai `draft` dengan label "menunggu tinjauan ustadz", tanpa audio, dan dengan penjelasan bahasa saja. Tidak ada fatwa, keutamaan atau anjuran yang tidak tertulis di dalilnya.
- **Pemeriksaan bahasa memakai Sonnet terhadap sumber** (teks hadits, Tanzil, Lane, Wiktionary, keluarga akar). Fable tidak dipakai.

## 2. Cakupan awal

1. **Doa harian** (sekitar 20): bangun tidur, sebelum tidur, masuk dan keluar rumah, masuk dan keluar kamar kecil, sebelum dan sesudah makan, memakai pakaian, bepergian dan naik kendaraan, masuk dan keluar masjid, ketika turun hujan, ketika bersin dan menjawabnya, menjenguk orang sakit.
2. **Dzikir sesudah shalat**: istighfar, اَللّٰهُمَّ أَنْتَ السَّلَامُ, tasbih, tahmid dan takbir, tahlil, ayat kursi.
3. **Dzikir pagi dan petang** (pilihan yang dalilnya jelas): sayyidul istighfar, al-mu‘awwidzāt, dan beberapa bacaan pendek.

Daftar akhir ditentukan oleh dalil yang bisa diverifikasi di sumber terdaftar.

## 3. Arah makna kata turunan

Setiap kata kunci dzikir ditautkan ke [keluarga akar](./keluarga-akar.md), dengan penjelasan wazan:

| Kata        | Akar  | Wazan dan arah makna (contoh)                           |
| ----------- | ----- | ------------------------------------------------------- |
| اِسْتِغْفَار     | غ ف ر | اِسْتِفْعَال: meminta; memohon ditutupi (ampunan)            |
| تَسْبِيح       | س ب ح | تَفْعِيل: menyatakan Allah jauh dari segala kekurangan     |
| تَحْمِيد       | ح م د | تَفْعِيل: mengucapkan pujian                               |
| تَكْبِير       | ك ب ر | تَفْعِيل: menyatakan kebesaran                             |
| تَهْلِيل       | ه ل ل | ucapan لَا إِلٰهَ إِلَّا اللّٰهُ (perlu sumber untuk penamaannya) |
| ذِكْر، أَذْكَار  | ذ ك ر | فِعْل: mengingat dan menyebut                             |
| أَعُوذُ، تَعَوُّذ  | ع و ذ | berlindung                                              |
| صَلَاة، صَلَوَات | ص ل و | (makna bahasa menurut sumber)                           |
| بَرَكَة        | ب ر ك | (makna bahasa menurut sumber)                           |
| تَوْبَة        | ت و ب | kembali                                                 |

Tabel ini contoh arah; setiap baris final memakai sumber keluarga akar (Lane, Maqāyīs, Wiktionary) dan mengikuti aturan "asosiasi makna menurut kitab, bukan etimologi pasti". Kata Asmaul Husna dan istilah ibadah diberi `awaitsUstadz`.

## 4. Kontrak data (usulan)

```ts
type Supplication = {
	id: string; // stabil, misalnya 'doa-bangun-tidur'
	occasion: string; // kelompok, misalnya 'tidur', 'sesudah-shalat'
	arabic: string; // apa adanya dari sumber
	translationId: string; // terjemahan proyek
	dalil: {
		kind: 'quran' | 'hadith';
		sourceId: 'tanzil-uthmani' | 'hadith-api-arabic';
		locator: string; // surah:ayat, atau kitab dan nomor hadits
		grade?: { label: string; sourceId: string; locator: string };
	}[];
	words: {
		surface: string;
		gloss: string;
		root?: string;
		rootFamilySlug?: string;
		note?: string;
	}[];
	reviewStatus: 'draft';
	awaitsUstadz: true;
};
```

Validator menolak bacaan tanpa dalil, locator yang tidak ditemukan di sumber, teks Arab yang tidak cocok dengan teks sumber, dan kata yang menaut ke akar yang tidak ada.

## 5. Tahapan

| ID    | Isi                                                                                                                            | Selesai ketika                                                                                      |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| DZ-01 | Kontrak data, validator, dan pengambilan teks dalil dari sumber terdaftar                                                      | Uji unit untuk setiap aturan penolakan                                                              |
| DZ-02 | Isi awal: doa harian, dzikir sesudah shalat, pilihan dzikir pagi dan petang                                                    | Setiap bacaan punya dalil terverifikasi dan terjemahan Indonesia; daftar derajat yang belum dicatat |
| DZ-03 | Akar dzikir yang belum ada di keluarga akar (misalnya س ب ح، ذ ك ر، ع و ذ، ه ل ل، ص ل و، ب ر ك، ت و ب) dan arah makna wazannya | Keluarga akar baru lolos validator; setiap kata kunci bacaan menaut ke akar                         |
| DZ-04 | Tampilan `/doa/` (daftar per waktu dan halaman per bacaan) dengan teks Arab, terjemahan, dalil, bedah kata dan tautan akar     | HTML statis, tanpa audio, label draf dan menunggu ustadz, e2e tanpa JS, RTL, 375 px                 |
| DZ-05 | Latihan makna kata dzikir dan hafalan ringan                                                                                   | Latihan tersimpan di progres yang ada                                                               |

DZ-01, DZ-02, DZ-04 dan DZ-05 dikerjakan satu sesi; DZ-03 di sesi keluarga akar, paralel.

## Pembaruan sesudah PR #127 (ADR-004 D-3)

- Dalil Al-Qur’an hanya berupa rujukan (nama surah, rentang ayat, tautan ke mushaf Kemenag); teks Tanzil tidak disimpan dan terjemahan ayat tidak ditulis proyek. Terjemahan menunggu QuranEnc `indonesian_affairs`.
- Surah utuh (al-Ikhlas, al-Falaq, an-Nas) hanya rujukan sampai soal tashih terjawab; al-Mu‘awwidzat tidak lagi di ruang lingkup dzikir sesudah shalat karena Abu Dawud 1523 tidak menyebut nama surah. Rincian: [catatan konten](../content/doa-dzikir.md).
