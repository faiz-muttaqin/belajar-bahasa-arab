/**
 * KB-09: pendamping eksternal per jenjang, berupa tautan saja.
 *
 * Sumber: riset kursus YouTube bahasa Arab (10 Desember 2026), bagian 5.1 sampai 5.2 dan 6.
 * Penyusun tidak menonton video. Bukti hanya judul, deskripsi dan halaman kanal yang dibuka pada
 * 10 Desember 2026, jadi tiap alasan menyatakan apa yang tampak di judul atau deskripsi, bukan mutu
 * mengajar. Pendamping ini usulan penyusun dan belum ditinjau ustadz (ADR-004 D-9).
 *
 * Tidak ada video, transkrip, slide, gambar atau teks kursus yang disalin. Setiap tautan dicatat di
 * `data/sources/registry.json` dengan `copyrighted` dan `reference-only`, karena kursus milik
 * pengunggahnya (docs/data/copyright-policy.md).
 */
import type { LevelId } from './jenjang.js';

/** Tanggal pemeriksaan URL dan judul pada riset. */
export const COMPANION_CHECKED_ON = '2026-12-10';

/** Jenjang L0 sampai L9, atau celah menyimak (KB-10) yang dicatat di luar jenjang. */
export type CompanionSlot = LevelId | 'menyimak';

export type Companion = {
	id: string;
	slot: CompanionSlot;
	/** Judul playlist atau kursus, seperti tertulis di riset. */
	title: string;
	/** Kanal atau penerbit menurut halaman kanal. */
	publisher: string;
	channelUrl: string;
	playlistUrl: string;
	/** Bahasa pengantar menurut judul atau deskripsi. Tidak didengarkan. */
	language: string;
	/** Jumlah video atau artikel pada 10 Desember 2026. */
	size: string;
	/** Alasan singkat mengapa cocok dengan jenjang ini. */
	reason: string;
	caveat?: string;
	checkedOn: string;
	/** ID di `data/sources/registry.json`. */
	sourceId: string;
};

const yt = 'https://www.youtube.com';

export const companions: readonly Companion[] = [
	{
		id: 'l0-imla-alittihad',
		slot: 'L0',
		title: 'Belajar Imla',
		publisher: 'Alittihad Global Movement',
		channelUrl: `${yt}/@Alittihadglobalmovement`,
		playlistUrl: `${yt}/playlist?list=PL_hA9XP6XajX248MhA0iprRuPBye8lMpU`,
		language: 'Indonesia menurut judul; bahasa pengantar belum diverifikasi',
		size: '17 video',
		reason:
			'Menulis dan menyambung huruf, harakat, tanwin, sukun, tasydid, mad dan alif lam, menurut judul.',
		caveat: 'Imla edisi Gontor, berbeda dari Durusul Lughah edisi Madinah.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l0-imla-alittihad'
	},
	{
		id: 'l0-arabic-101-vokal',
		slot: 'L0',
		title: 'Arabic 101, Understanding Arabic Vowels',
		publisher: 'Arabic 101',
		channelUrl: `${yt}/@Arabic101`,
		playlistUrl: `${yt}/playlist?list=PL6TlMIZ5ylgqxKgGdSFB2yKfjk6Sep6tn`,
		language: 'Inggris',
		size: '6 video',
		reason: 'Harakat pendek, syaddah, tanwin dan vokal panjang, menurut judul dan deskripsi.',
		caveat: 'Ada paket berbayar di toko kanal (tidak diperiksa); tautan ini hanya playlist gratis.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l0-arabic-101-vokal'
	},
	{
		id: 'l1-pasca-iqro',
		slot: 'L1',
		title: 'Pasca Iqro: Durusul Lughah++ Jilid 1',
		publisher: 'Pasca Iqro',
		channelUrl: `${yt}/@pascaiqro-belajarbahasaara6345`,
		playlistUrl: `${yt}/playlist?list=PL8gC7LBaclGS6AGcjcEjNch8n3TKslWWY`,
		language: 'Indonesia dengan percakapan Arab',
		size: '83 video',
		reason:
			'Judul pelajarannya memuat hadzihi dan tilka (kata tunjuk dekat dan jauh), dan tiap pelajaran memuat percakapan.',
		caveat: 'Durusul Lughah Jilid 1 ditambah materi kanal.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l1-pasca-iqro'
	},
	{
		id: 'l1-hafis-muzakir',
		slot: 'L1',
		title: 'Hafis Muzakir, Ringkasan Durusul Lughah Jilid 1',
		publisher: 'Hafis Muzakir',
		channelUrl: `${yt}/@hafismuzakir`,
		playlistUrl: `${yt}/playlist?list=PLTq48gzL5PXhVXLzNrMhz9u4_EYFYwPSX`,
		language: 'Indonesia; sebagian judul memakai terjemah Inggris',
		size: '6 video',
		reason: 'Judulnya memuat kata tanya, kata tunjuk, makrifat dan nakirah, huruf jar dan iḍāfah.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l1-hafis-muzakir'
	},
	{
		id: 'l2-rifqan-durusul',
		slot: 'L2',
		title: 'Rifqan TV, Durusul Lughah Jilid 1',
		publisher: 'Rifqan TV',
		channelUrl: `${yt}/@RifqanTV`,
		playlistUrl: `${yt}/playlist?list=PL1_S-0JRa7AWJ9kQYkUn34EitrSNPpGJm`,
		language: 'Indonesia',
		size: '25 video',
		reason:
			'Judulnya memuat huruf jar, mudhaf dan mudhaf ilaih, na‘at dan man‘ut, serta dhamir. Disajikan oleh Ust. Muhammad Hafidz Anshari, menurut judul.',
		caveat: 'Episode 24 dan 26 tidak ada di playlist.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l2-rifqan-durusul'
	},
	{
		id: 'l2-madina-explained',
		slot: 'L2',
		title: 'Madina Book 1 Explained and Expounded',
		publisher: 'LearnQuranicArabic',
		channelUrl: `${yt}/@LearnQuranicArabic`,
		playlistUrl: `${yt}/playlist?list=PLIY5DwaQvSihdVAm2np06z0HcVCsCvW1D`,
		language: 'Inggris',
		size: '43 video',
		reason: 'Deskripsi tiap pelajaran menyebut preposisi, iḍāfah, na‘at dan pronomina terikat.',
		caveat:
			'Seri Madinah di kanal ini juga ada dalam versi berbayar; tautan ini hanya playlist gratis.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l2-madina-explained'
	},
	{
		id: 'l3-santri-nabawi-aby',
		slot: 'L3',
		title: 'Santri Nabawi, ABY Jilid 1 Buku 1 dan 2',
		publisher: 'Santri Nabawi',
		channelUrl: `${yt}/@SantriNabawi`,
		playlistUrl: `${yt}/playlist?list=PLDdg5h3IPwvGDRBSI2-TpoL4mrxLTuMeZ`,
		language: 'Indonesia',
		size: '27 video (bab 1 sampai 16)',
		reason: 'Bab 1 memuat angka dan bab 4 kehidupan sehari-hari, menurut judul.',
		caveat: 'Materi berasal dari buku ABY yang komersial; tautan ini hanya ke playlist kanal.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l3-santri-nabawi-aby'
	},
	{
		id: 'l3-takallam-1',
		slot: 'L3',
		title: 'Takallam al-‘Arabiyyah Jilid 1',
		publisher: 'Arab Podcasts',
		channelUrl: `${yt}/@ArabPodcasts`,
		playlistUrl: `${yt}/playlist?list=PLmW55tj4-ikBMr9piSPnZOvbUEFA2Kb3g`,
		language: 'Campuran Arab fushah dan Indonesia',
		size: '48 video',
		reason: 'Deskripsi memuat angka 1 sampai 10, waktu dan jam, serta hari libur.',
		caveat:
			'Materi berasal dari buku Takallam al-‘Arabiyyah, produk kanal yang komersial; tautan ini hanya ke playlist.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l3-takallam-1'
	},
	{
		id: 'l4-kuba-nahwu-1',
		slot: 'L4',
		title: 'KUBA, Nahwu Wadhih Jilid 1',
		publisher: 'KUBA',
		channelUrl: `${yt}/@kursuskuba`,
		playlistUrl: `${yt}/playlist?list=PLifcgYJ1m_yG1ufULppF9Il8ROiHGTqAr`,
		language: 'Indonesia',
		size: '15 video',
		reason:
			'Bab 3 sampai 5 (fi‘il, fā‘il, maf‘ūl bih), bab 7 (jumlah fi‘liyyah) dan bab 9 sampai 11 (muḍāri‘ manṣūb, majzūm, marfū‘).',
		caveat:
			'Memakai istilah nahwu sejak awal; sebaiknya dibuka setelah pelajaran proyek yang sejenis.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l4-kuba-nahwu-1'
	},
	{
		id: 'l4-bisa-sharaf-pemula',
		slot: 'L4',
		title: 'Yayasan BISA, Ilmu Sharaf untuk Pemula',
		publisher: 'Yayasan BISA',
		channelUrl: `${yt}/@yayasanbisa`,
		playlistUrl: `${yt}/playlist?list=PLOeMiyFZeGMcxFXC0rOhDLr_XdFX6f3i3`,
		language: 'Indonesia (Abu Razin)',
		size: '17 video',
		reason:
			'Video 5 sampai 9 membahas tashrif lughawi māḍī dan muḍāri‘, isim fā‘il dan maf‘ūl, amr dan nahy.',
		caveat: 'Memakai istilah sejak awal; playlist terakhir diperbarui 2015.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l4-bisa-sharaf-pemula'
	},
	{
		id: 'l5-kuba-nahwu-2',
		slot: 'L5',
		title: 'KUBA, Nahwu Wadhih Jilid 2',
		publisher: 'KUBA',
		channelUrl: `${yt}/@kursuskuba`,
		playlistUrl: `${yt}/playlist?list=PLifcgYJ1m_yECsqNJ_l2-wQBlEPJO_QnC`,
		language: 'Indonesia',
		size: '34 video',
		reason:
			'I‘rab mahalli, ‘an mudhmarah, mutsanna dan jamak, mudhaf, nakirah dan ma‘rifah, dhamir mustatir, dan na‘ib al-fā‘il.',
		caveat: 'Tingkat menengah; sebaiknya dibuka setelah jilid 1.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l5-kuba-nahwu-2'
	},
	{
		id: 'l5-santri-mengaji-jurumiyyah',
		slot: 'L5',
		title: 'Santri Mengaji, Ngaji Kitab Jurumiyyah Lengkap',
		publisher: 'Santri Mengaji',
		channelUrl: `${yt}/@id.santrimengaji`,
		playlistUrl: `${yt}/playlist?list=PLm-l_rlO-iC2Km_Gh3LJvsFJAdmqhILsa`,
		language: 'Indonesia, dengan makna Jawa',
		size: '35 video',
		reason:
			'Video 12 sampai 23 membahas fā‘il, na‘ib al-fā‘il, mubtada’ dan khabar, kāna, inna, na‘at, ma‘rifat dan nakirah, serta ‘aṭf.',
		caveat: 'Penjelasan memakai makna Jawa.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l5-santri-mengaji-jurumiyyah'
	},
	{
		id: 'l6-rumaysho-amtsilah',
		slot: 'L6',
		title: 'Al-Amtsilah At-Tashrifiyyah',
		publisher: 'Rumaysho TV',
		channelUrl: `${yt}/@rumayshotv`,
		playlistUrl: `${yt}/playlist?list=PLUYZIGi0rAXAM9U4_7WtkgDndcBWTm2A3`,
		language: 'Indonesia',
		size: '42 video',
		reason:
			'Wazan tsulatsi mujarrad, ruba‘i, mazid, maṣdar, isim fā‘il dan isim maf‘ūl, dengan arti tiap wazan. Penyaji tertulis pada judul video playlist: Ustadz Muhammad Abduh Tuasikal, M.Sc. Deskripsi playlist tidak memuatnya.',
		caveat: 'Urutan video di playlist terbalik.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l6-rumaysho-amtsilah'
	},
	{
		id: 'l6-yufid-shorof',
		slot: 'L6',
		title: 'Belajar Shorof Bahasa Arab',
		publisher: 'Yufid EDU',
		channelUrl: `${yt}/@yufidedu`,
		playlistUrl: `${yt}/playlist?list=PLQ9FlBQFe_MnxJBf4AxaS464MWqTXGc9t`,
		language: 'Indonesia',
		size: '44 video',
		reason:
			'Wazan, asal kata, huruf ‘illah, cara memakai kamus, isim fā‘il dan isim maf‘ūl, serta latihan.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l6-yufid-shorof'
	},
	{
		id: 'l7-rumaysho-irab',
		slot: 'L7',
		title: 'Kitab Al-I‘rab fii Qawa‘id Al-Lughah Al-‘Arabiyyah',
		publisher: 'Rumaysho TV',
		channelUrl: `${yt}/@rumayshotv`,
		playlistUrl: `${yt}/playlist?list=PLUYZIGi0rAXA7p8PA_4UYpW2UmbA_CBTm`,
		language: 'Indonesia',
		size: '68 video',
		reason:
			'I‘rab menurut kategori kata dan amil; video terakhir berisi latihan i‘rab. Kitab karya Ust. Muhammad Anshar bin Musa, menurut deskripsi.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l7-rumaysho-irab'
	},
	{
		id: 'l7-fiqhgram-imrithi',
		slot: 'L7',
		title: 'Ngaji Nahwu, Nadzom Imrithi',
		publisher: 'Fiqhgram',
		channelUrl: `${yt}/@fiqhgram`,
		playlistUrl: `${yt}/playlist?list=PLrNHrAHlqUT3XaDJykd4MkRl8FKACcYKy`,
		language: 'Indonesia',
		size: '28 video',
		reason: 'Nadzom Imrithi, tingkat menengah setelah Jurumiyyah.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l7-fiqhgram-imrithi'
	},
	{
		id: 'l9-rba-silsilah-alfiyah',
		slot: 'L9',
		title: 'Silsilah Nahwu #6, Syarah Alfiyah Ibnu Malik',
		publisher: 'Rumah Bahasa Arab',
		channelUrl: `${yt}/@RumahBahasaArab`,
		playlistUrl: `${yt}/playlist?list=PLQfj_77jQ-b0qM5m7FweL8AJ8k8iqcdA4`,
		language: 'Indonesia',
		size: '120 video; penyusun memeriksa 100 judul pertamanya',
		reason: 'Syarah Alfiyah untuk pelajar yang ingin lanjut sendiri.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l9-rba-silsilah-alfiyah'
	},
	{
		id: 'l9-ali-baalawy-ibnu-aqil',
		slot: 'L9',
		title: 'Syarh Alfiyyah Ibnu Aqil',
		publisher: 'Ali Ba‘alawy',
		channelUrl: `${yt}/@alibaalawy_media`,
		playlistUrl: `${yt}/playlist?list=PLYVpnbJ6M38Ufw9yhqnnw-HCO0n8y25NT`,
		language: 'Indonesia',
		size: '136 video; penyusun memeriksa 100 judul pertamanya',
		reason: 'Syarah Ibnu ‘Aqil atas Alfiyah, untuk pelajar lanjutan.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-l9-ali-baalawy-ibnu-aqil'
	},
	{
		id: 'menyimak-arabic-for-the-world',
		slot: 'menyimak',
		title: 'Arabic for the World (dewasa)',
		publisher: 'King Salman Global Academy',
		channelUrl: `${yt}/channel/UC4S95anttDcxI5v8gedHb8A`,
		playlistUrl: `${yt}/channel/UC4S95anttDcxI5v8gedHb8A/playlists`,
		language: 'Arab; caption Arab pada dua video sampel',
		size: '153 video, 6 playlist',
		reason: 'Bahan menyimak dewasa dalam bahasa Arab dari lembaga resmi.',
		caveat: 'Menurut pemberitaan, mengikuti CEFR; pemetaan per playlist belum dikonfirmasi.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-menyimak-arabic-for-the-world'
	},
	{
		id: 'menyimak-easy-arabic-news-a2',
		slot: 'menyimak',
		title: 'Easy Arabic News, audio article A2',
		publisher: 'Easy Arabic News',
		channelUrl: `${yt}/channel/UC9EiASxMBHumEsfhY5HsbpQ`,
		playlistUrl: `${yt}/playlist?list=PLSkDdopeuDuL7Yw41JZdPHmc0FKdGAcb7`,
		language: 'Arab (artikel dibacakan); deskripsi Inggris',
		size: '20 artikel',
		reason: 'Artikel berita yang dibacakan pada tingkat A2.',
		caveat: 'Ada keanggotaan berbayar; pembuatnya tidak disebut di halaman dan belum ditinjau.',
		checkedOn: COMPANION_CHECKED_ON,
		sourceId: 'kursus-yt-menyimak-easy-arabic-news-a2'
	}
];

/** Catatan per jenjang: tampil di kartu, termasuk jenjang tanpa pendamping. */
export const companionLevelNotes: Partial<Record<CompanionSlot, string>> = {
	L0: 'Iqra tetap jalur utama L0; tautan ini pendamping.',
	L3: 'Nama hari dan bulan belum ditemukan pada kursus dewasa yang terverifikasi.',
	L6: 'Sharaf perlu diperiksa ustadz sebelum dipakai.',
	L8: 'Belum ada pendamping terverifikasi. Tidak ada kursus balaghah yang lolos verifikasi riset.',
	L9: 'Riset tidak mengusulkan L9 untuk jalur utama; tautan ini untuk pelajar yang ingin lanjut sendiri.',
	menyimak:
		'Menyimak adalah celah yang dicatat. Bahan terverifikasi di bawah berbahasa Arab; belum ada yang berbahasa Indonesia atau ditinjau.'
};

export function companionsFor(slot: CompanionSlot): readonly Companion[] {
	return companions.filter((item) => item.slot === slot);
}

const months = [
	'Januari',
	'Februari',
	'Maret',
	'April',
	'Mei',
	'Juni',
	'Juli',
	'Agustus',
	'September',
	'Oktober',
	'November',
	'Desember'
];

/** “2026-12-10” menjadi “10 Desember 2026”. */
export function formatCheckedOn(iso: string): string {
	const [year, month, day] = iso.split('-').map(Number);
	if (!year || !month || !day || month < 1 || month > 12)
		throw new Error(`Tanggal tidak valid: ${iso}`);
	return `${day} ${months[month - 1]} ${year}`;
}
