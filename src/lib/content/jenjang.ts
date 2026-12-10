/**
 * KB-01: kurikulum berjenjang L0 sampai L9.
 *
 * Jenjang adalah lapisan di atas tahap peta belajar. Tahap, langkah, kompetensi dan kaidah yang
 * ada tidak diganti; `jenjang-map.ts` hanya menautkannya ke satu jenjang. Definisi di sini
 * dirangkum dari riset kurikulum madrasah, perguruan tinggi dan pesantren, bagian 3.2 sampai 3.4.
 *
 * ASUMSI PENYUSUN, bukan hasil studi: nama dan batas jenjang, titik cek, perkiraan jam dan
 * kosakata kumulatif. Tidak ada bukti tentang pelajar dewasa mandiri; angka jam adalah jam belajar
 * terbimbing di luar ulangan, dipakai untuk merencanakan, bukan menilai. Sesudah RM-07 (uji pakai)
 * angka ini diganti dengan jam nyata pemilik. Semua butir berstatus `draft` (ADR-004 D-9) dan
 * menunggu tinjauan ustadz satu kali di akhir jalur.
 *
 * Tidak ada isi buku penerbit yang disalin: teks di bawah ditulis ulang oleh proyek.
 */
import type { RoadmapSource } from '#lib/domain/roadmap/types.js';

export const levelIds = ['L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9'] as const;
export type LevelId = (typeof levelIds)[number];

const researchUrl =
	'https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md';
const planUrl =
	'https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/plans/kurikulum-berjenjang.md';

export const jenjangSources = {
	levels: {
		label: 'Riset kurikulum madrasah, perguruan tinggi dan pesantren · 3.2 tingkat dan isi',
		href: `${researchUrl}#32-tingkat-isi-dan-padanannya`,
		usageType: 'independent-original'
	},
	checkpoints: {
		label: 'Riset kurikulum · 3.3 titik cek per tingkat (usulan penyusun)',
		href: `${researchUrl}#33-titik-cek-per-tingkat`,
		usageType: 'independent-original'
	},
	hours: {
		label: 'Riset kurikulum · 3.4 perkiraan jam dan kosakata (asumsi penyusun)',
		href: `${researchUrl}#34-perkiraan-jam-dan-kosakata-per-tingkat`,
		usageType: 'independent-original'
	},
	plan: {
		label: 'Rencana kurikulum berjenjang L0 sampai L9',
		href: planUrl,
		usageType: 'independent-original'
	}
} satisfies Record<string, RoadmapSource>;

export type HoursEstimate = { min: number; max: number };

export type Level = {
	id: LevelId;
	number: number;
	title: string;
	/** Isi singkat jenjang, dalam kalimat proyek. */
	summary: string;
	/** Topik utama, ditulis ulang oleh proyek dari tabel riset. */
	topics: readonly string[];
	/** Titik cek usulan: bukti yang bisa diamati. Kosong bila riset tidak mengusulkan. */
	checkpoint?: string;
	/** Jam belajar terbimbing; asumsi penyusun. Kosong bila riset tidak memberi angka. */
	hours?: HoursEstimate;
	/** Kosakata kumulatif; asumsi penyusun, ditulis apa adanya dari riset. */
	vocabulary?: string;
	/** Tugas rencana yang akan mengisi jenjang bila isinya belum ada di peta; kosong bila tidak diusulkan. */
	plannedBy?: string;
	sources: readonly RoadmapSource[];
	reviewStatus: 'draft';
};

function level(
	number: number,
	title: string,
	summary: string,
	topics: readonly string[],
	extra: Pick<Level, 'checkpoint' | 'hours' | 'vocabulary' | 'plannedBy'> = {}
): Level {
	return {
		id: `L${number}` as LevelId,
		number,
		title,
		summary,
		topics,
		...extra,
		sources: [jenjangSources.levels, jenjangSources.checkpoints, jenjangSources.hours],
		reviewStatus: 'draft'
	};
}

export const levels: readonly Level[] = [
	level(
		0,
		'Fondasi',
		'Membaca huruf, harakat dan kalimat pendek berharakat. Jalur Iqra opsional memakai jenjang ini.',
		[
			'huruf dan bentuknya',
			'harakat, vokal panjang, sukun',
			'tasydid dan tanwin',
			'al- syamsiyyah dan qamariyyah',
			'hamzah waṣl'
		],
		{
			checkpoint: 'Membaca kalimat pendek berharakat yang baru.',
			hours: { min: 15, max: 30 }
		}
	),
	level(
		1,
		'Kenal dan tunjuk',
		'Memahami sapaan, perkenalan, tanya-jawab pendek dan kalimat nominal tentang orang dan benda.',
		[
			'kata tunjuk dekat dan jauh (هٰذَا, هٰذِهِ, ذٰلِكَ, تِلْكَ)',
			'kata tanya (مَا, مَنْ, هَلْ, أَيْنَ, مِنْ أَيْنَ, كَيْفَ)',
			'ḍamīr munfaṣil',
			'salam dan perkenalan',
			'يَا + nama sebagai ungkapan',
			'al- sebagai penanda ma‘rifah',
			'kalimat nominal',
			'mudzakkar dan mu’annats',
			'tema: diri, keluarga, rumah, sekolah, benda, buah, warna'
		],
		{
			checkpoint:
				'Memahami dua giliran tanya-jawab tentang orang atau benda yang baru; menjawab pertanyaan “apa”, “siapa” dan “di mana” dengan satu kalimat; membedakan kata tunjuk dekat dan jauh beserta gendernya.',
			hours: { min: 30, max: 50 },
			vocabulary: '150 sampai 250 kata'
		}
	),
	level(
		2,
		'Frasa dan milik',
		'Membedakan frasa sifat, iḍāfah dan kalimat nominal, serta menemukan pemilik dan lokasi.',
		[
			'na‘at dan man‘ūt',
			'iḍāfah',
			'ḍamīr muttaṣil',
			'ḥarf jarr dan ẓarf makān',
			'khabar muqaddam',
			'mufrad, mutsanna, jamak (mengenali)',
			'tema: fasilitas, alat sekolah, kantor, ruang di rumah'
		],
		{
			checkpoint:
				'Membedakan frasa sifat, kalimat nominal dan iḍāfah pada contoh baru; menemukan pemilik dan lokasi dalam pesan 2 sampai 3 kalimat.',
			hours: { min: 30, max: 50 },
			vocabulary: '300 sampai 450 kata'
		}
	),
	level(
		3,
		'Angka, waktu dan rutinitas',
		'Membaca jadwal dan pengumuman yang memuat waktu dan jumlah, serta menyebut siapa melakukan apa, kapan dan berapa.',
		[
			'angka 1 sampai 100 dan angka besar (dikenali)',
			'bilangan urutan',
			'jam, nama hari dan bulan',
			'fi‘il māḍī dan muḍāri‘ dengan ḍamīr',
			'kata tanya lanjutan: apa yang, mengapa, kapan, berapa',
			'tema: kegiatan harian, alamat, jam, liburan'
		],
		{
			checkpoint:
				'Membaca jadwal atau pengumuman berisi waktu dan jumlah; menyebut siapa melakukan apa, kapan dan berapa.',
			hours: { min: 30, max: 50 },
			vocabulary: '450 sampai 600 kata',
			plannedBy: 'KB-03 untuk kosakata tematik'
		}
	),
	level(
		4,
		'Kalimat verbal',
		'Menganalisis kalimat dengan fi‘il, fā‘il dan maf‘ūl bih, lengkap dengan negasi, larangan dan perintah.',
		[
			'jumlah fi‘liyyah dan kesesuaian fā‘il',
			'maf‘ūl bih',
			'tashrif lughawi māḍī, muḍāri‘, amr',
			'negasi lā, mā, lam, lan',
			'larangan lā nāhiyah',
			'an, lan, li + muḍāri‘; maṣdar ṣarīḥ',
			'tema: hobi, olahraga, profesi, kesehatan'
		],
		{
			checkpoint:
				'Mengubah satu kalimat ke ḍamīr lain, ke bentuk lampau atau ke perintah; membedakan “tidak” (kini), “tidak” (lampau), “tidak akan” dan “jangan” pada pesan baru.',
			hours: { min: 50, max: 80 },
			vocabulary: '600 sampai 850 kata'
		}
	),
	level(
		5,
		'Kalimat lanjut dan awal i‘rab',
		'Membaca teks pendek beberapa paragraf, mengenali kalimat pasif dan hubungan antarkalimat, lalu meringkasnya.',
		[
			'kāna dan saudaranya, inna dan saudaranya',
			'isim mawṣūl',
			'fi‘il mazīd (mengenali pola dan makna dasar)',
			'isim tafḍīl dan munādā',
			'i‘rab na‘at dan muḍāf ilaih',
			'ma‘lūm dan majhūl',
			'muḍāri‘ marfū‘, manṣūb, majzūm',
			'al-asmā’ al-khamsah dan al-af‘āl al-khamsah',
			'teks deskriptif, naratif, prosedur dan argumentatif yang pendek'
		],
		{
			checkpoint:
				'Membaca teks baru 3 paragraf dan menjawab soal rujukan, sebab-akibat dan inti; mengenali nā’ib al-fā‘il pada kalimat pasif dan menyadari bahwa pelakunya tidak disebut; menulis ringkasan 3 sampai 5 kalimat.',
			hours: { min: 80, max: 120 },
			vocabulary: '850 sampai 1.200 kata'
		}
	),
	level(
		6,
		'Sharaf sistematis',
		'Menebak akar, wazan, bab dan arti dasar kata baru, lalu membentuk isim fā‘il, isim maf‘ūl dan maṣdar.',
		[
			'mīzān ṣarfī',
			'ṣaḥīḥ (sālim, mahmūz, muḍa‘‘af) dan mu‘tal (mitsāl, ajwaf, nāqiṣ, lafīf)',
			'lāzim dan muta‘addī',
			'bab tsulatsi mujarrad dan tashrif istilahi',
			'mazīd dan fawā’idnya',
			'isim fā‘il, isim maf‘ūl, maṣdar, maṣdar mīmī',
			'isim zamān, makān, alat; ṣifah musyabbahah; ṣīghah mubālaghah',
			'dasar i‘lāl dan ibdāl'
		],
		{
			checkpoint:
				'Dari kata baru di kamus: menebak akar, wazan, bab dan arti dasarnya; membentuk isim fā‘il, isim maf‘ūl dan maṣdar dari fi‘il yang belum dikenal.',
			hours: { min: 60, max: 100 },
			vocabulary: 'perluasan lewat keluarga akar (tanpa angka)',
			plannedBy: 'KB-07 untuk langkah dan titik cek'
		}
	),
	level(
		7,
		'Nahwu i‘rab',
		'Meng-i‘rab kalimat baru dengan alasan tanda akhirnya dan membaca paragraf teks formal tanpa harakat penuh.',
		[
			'aqsām al-kalimah, mu‘rab dan mabnī',
			'i‘rab dan ‘alāmat, termasuk ‘alāmat far‘iyyah',
			'marfū‘āt, manṣūbāt, majrūrāt',
			'tawābi‘',
			'i‘rab muḍāri‘',
			'lā nāfiyah li al-jins, syarat, ta‘ajjub',
			'mamnū‘ min aṣ-ṣarf',
			'‘adad dan ma‘dūd'
		],
		{
			checkpoint:
				'Meng-i‘rab kalimat baru 8 sampai 15 kata disertai alasan tanda akhirnya; membaca satu paragraf kitab atau teks formal tanpa harakat penuh dan menjelaskan fungsi tiap isim.',
			hours: { min: 100, max: 160 },
			vocabulary: '1.500 sampai 2.000 kata',
			plannedBy: 'KB-07 untuk langkah dan titik cek'
		}
	),
	level(
		8,
		'Balāghah',
		'Menunjuk unsur tasybih, membedakan khabar dan insyā’, dan menjelaskan makna kiasan dengan kata sendiri.',
		[
			'fashāhah dan balāghah',
			'bayān: tasybih, majāz, isti‘ārah, kināyah',
			'ma‘ānī: khabar, insyā’, qaṣr, faṣl dan waṣl, ījāz, iṭnāb, musāwāh',
			'badī‘: ma‘nawiyyah dan lafẓiyyah'
		],
		{
			checkpoint:
				'Pada kalimat baru: menunjuk unsur tasybih, membedakan khabar dan insyā’, menjelaskan makna kiasan dengan kata sendiri.',
			hours: { min: 50, max: 80 },
			plannedBy: 'KB-08'
		}
	),
	level(
		9,
		'Opsional lanjutan',
		'Di luar cakupan jalur utama dan tidak ada di madrasah; riset tidak mengusulkannya.',
		[
			'‘arūḍ dan qawāfī',
			'fiqh al-lughah',
			'dilālah dan ma‘ājim',
			'aṣwāt',
			'tarjamah dua arah',
			'Alfiyyah dan Mughnī al-Labīb'
		],
		{}
	)
];

export const levelById: ReadonlyMap<LevelId, Level> = new Map(
	levels.map((item) => [item.id, item])
);

export function isLevelId(value: string): value is LevelId {
	return (levelIds as readonly string[]).includes(value);
}

/** Jumlah jam terendah dan tertinggi untuk sederet jenjang; jenjang tanpa angka dilewati. */
export function sumHours(ids: readonly LevelId[]): HoursEstimate {
	let min = 0;
	let max = 0;
	for (const id of ids) {
		const hours = levelById.get(id)?.hours;
		if (hours) {
			min += hours.min;
			max += hours.max;
		}
	}
	return { min, max };
}

export function formatHours(hours: HoursEstimate): string {
	return `${hours.min} sampai ${hours.max} jam`;
}

/** Teks label, misalnya “Jenjang L3 · Angka, waktu dan rutinitas”. */
export function levelLabel(id: LevelId): string {
	const item = levelById.get(id);
	return item ? `Jenjang ${id} · ${item.title}` : `Jenjang ${id}`;
}

/** Jenjang terendah dan tertinggi dari sekumpulan jenjang. */
export function levelRange(ids: readonly LevelId[]): { from: LevelId; to: LevelId } | undefined {
	if (!ids.length) return undefined;
	const numbers = ids.map((id) => levelById.get(id)?.number ?? 0);
	const from = levels[Math.min(...numbers)]!.id;
	const to = levels[Math.max(...numbers)]!.id;
	return { from, to };
}
