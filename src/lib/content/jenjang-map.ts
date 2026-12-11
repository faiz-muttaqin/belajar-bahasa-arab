/**
 * KB-01: pemetaan tahap, langkah, kompetensi, kaidah dan tema kosakata ke satu jenjang (L0 sampai L9).
 *
 * Ini lapisan di atas peta belajar, bukan graf kedua: kunci memakai ID yang sudah ada di
 * `roadmap.ts`, `competencies.ts`, modul aturan G-01 sampai G-05 dan `MSA_TOPICS`. Menambah
 * langkah, kompetensi atau kaidah baru berarti menambah satu baris di sini; uji unit gagal
 * bila ada yang terlewat.
 *
 * ASUMSI PENYUSUN (ADR-004 D-9, status `draft`): jenjang tiap butir dipilih dengan mencocokkan
 * isinya ke tabel 3.2 riset kurikulum. Satu butir hanya mendapat satu jenjang, yaitu jenjang
 * yang paling sesuai dengan isi utamanya. Beberapa butir memuat bahan dari dua jenjang;
 * yang mencolok dicatat di `mappingNotes`. Belum ditinjau pengajar.
 *
 * File ringan: hanya tipe dan ID, tanpa mengimpor konten pelajaran.
 */
import type { LevelId } from './jenjang.js';

export const mappingAssumption =
	'Pemetaan ke jenjang adalah asumsi penyusun berdasarkan tabel isi jenjang di riset kurikulum, belum ditinjau pengajar.';

/** Langkah peta belajar (`roadmap.ts`) ke jenjang. */
export const stepLevels: Readonly<Record<string, LevelId>> = {
	'step-a1': 'L0',
	'step-a2': 'L0',
	'step-a3': 'L0',
	'step-a4': 'L0',
	'step-u1': 'L1',
	'step-u2': 'L1',
	'step-u3-01': 'L1',
	'step-u3-02': 'L1',
	'step-l1-tanya': 'L1',
	'step-u4': 'L2',
	'step-u5': 'L2',
	'step-u6': 'L1',
	'step-u7': 'L2',
	'step-u8': 'L2',
	'step-l3-angka': 'L3',
	'step-k1-berkenalan': 'L1',
	'step-u9-01': 'L4',
	'step-u9-02': 'L4',
	'step-u9-03': 'L5',
	'step-u9-04': 'L5',
	'step-u9-05': 'L6',
	'step-u9-06': 'L2',
	'step-u10': 'L5',
	'step-u11-01': 'L5',
	'step-u11-02': 'L5',
	'step-u11-03': 'L5',
	'step-u11-04': 'L5',
	'step-u11-05': 'L5',
	'step-u11-06': 'L5',
	'step-w5-menulis': 'L5',
	'step-u12': 'L5',
	'step-m7-amr': 'L5',
	'step-m7-modus': 'L5',
	'step-k2-kegiatan': 'L5',
	'step-s8-mizan': 'L6',
	'step-s8-mazid': 'L6',
	'step-s8-jenis': 'L6',
	'step-i9-peta': 'L7',
	'step-i9-irab': 'L7'
};

/** Cabang peta belajar (`roadmap.branches`) ke jenjang. */
export const branchLevels: Readonly<Record<string, LevelId>> = {
	'branch-sounds': 'L0',
	'branch-shalat-variants': 'L1',
	'branch-conversation': 'L1',
	'branch-reference': 'L6',
	'branch-sharaf-reference': 'L6',
	'branch-irab-reference': 'L7',
	'branch-balaghah': 'L8'
};

/** Kompetensi RM-02 (`competencies.ts`) ke jenjang. */
export const competencyLevels: Readonly<Record<string, LevelId>> = {
	'CA-01': 'L0',
	'CA-02': 'L0',
	'CA-03': 'L0',
	'CA-04': 'L0',
	'CA-05': 'L0',
	'CA-06': 'L0',
	'CB-01': 'L1',
	'CB-02': 'L1',
	'CB-03': 'L1',
	'CB-04': 'L1',
	'CB-05': 'L1',
	'CB-06': 'L1',
	'CB-07': 'L2',
	'CB-08': 'L1',
	'CB-09': 'L2',
	'CB-10': 'L1',
	'CB-11': 'L2',
	'CB-12': 'L2',
	'CB-13': 'L4',
	'CB-14': 'L4',
	'CB-15': 'L4',
	'CB-16': 'L1',
	'CB-17': 'L2',
	'CB-18': 'L6',
	'CB-19': 'L5',
	'CB-20': 'L1',
	'CB-21': 'L5',
	'CB-22': 'L5',
	'CB-23': 'L5',
	'CB-24': 'L5',
	'CB-25': 'L1',
	'CB-26': 'L3',
	'CB-27': 'L4',
	'CB-28': 'L4',
	'CB-29': 'L6',
	'CB-30': 'L6',
	'CB-31': 'L6',
	'CB-32': 'L4',
	'CB-33': 'L5',
	'CB-40': 'L7',
	'CB-41': 'L7',
	'CR-01': 'L6',
	'CR-02': 'L2',
	'CR-03': 'L5'
};

/**
 * Kaidah ke jenjang. ID memakai awalan tahap kaidah (g01 sampai g05) diikuti ID aturan di modul
 * aslinya; untuk G-02 ID aturan sudah berawalan `g02.`.
 */
export const kaidahLevels: Readonly<Record<string, LevelId>> = {
	// G-01
	'g01.nat-manut': 'L2',
	'g01.mubtada-khabar': 'L1',
	'g01.idafah': 'L2',
	// G-02: bentuk kata. Tashrif lughawi sudah dipakai di jenjang kalimat verbal.
	'g02.akar-dan-wazan': 'L6',
	'g02.tashrif-istilahi': 'L6',
	'g02.tashrif-lughawi': 'L4',
	'g02.participle-dua-bentuk': 'L6',
	'g02.participle-pola': 'L6',
	'g02.participle-batas-pola': 'L6',
	'g02.participle-tidak-lazim': 'L6',
	'g02.participle-irab': 'L6',
	'g02.akar-naqis': 'L6',
	'g02.akar-lafif': 'L6',
	'g02.akar-mahmuz': 'L6',
	'g02.akar-mudaaf': 'L6',
	'g02.ruba-i-mujarrad': 'L6',
	'g02.ruba-i-mazid': 'L6',
	'g02.masdar-vs-fiil': 'L6',
	'g02.masdar-sebagai-isim': 'L6',
	'g02.masdar-dalam-dokumen': 'L6',
	'g02.masdar-form-ii-iv': 'L6',
	'g02.amal-isim-fail': 'L7',
	'g02.amal-idafah': 'L7',
	'g02.amal-isim-maful': 'L7',
	'g02.amal-batas': 'L7',
	// G-03
	'g03.marifah-nakirah': 'L1',
	'g03.naat-agreement': 'L2',
	'g03.idafah-jar': 'L2',
	'g03.perubahan-irab': 'L5',
	'g03.jumlah-dan-gender': 'L5',
	'g03.zharf-makan-zaman': 'L2',
	'g03.muannath-salim': 'L5',
	'g03.asma-khamsa': 'L5',
	'g03.jamak-taksir-mamnu': 'L7',
	'g03.maqshur-manqush': 'L7',
	'g03.kata-mabni': 'L7',
	'g03.idafah-nasb-marifah': 'L5',
	'g03.ordinal-numbers': 'L3',
	// G-04
	'g04.nominal': 'L1',
	'g04.verbal': 'L4',
	'g04.passive': 'L5',
	'g04.negation': 'L4',
	'g04.nawasikh': 'L5',
	'g04.questions': 'L1',
	'g04.kana-sisters': 'L5',
	'g04.inna-sisters': 'L5',
	'g04.negation-nominal': 'L5',
	'g04.la-jins': 'L7',
	'g04.la-nahiyah': 'L4',
	'g04.hamzah': 'L1',
	'g04.ism-istifham': 'L1',
	'g04.khabar-types': 'L2',
	'g04.two-objects': 'L7',
	'g04.agreement-plural': 'L4',
	// KB-05a. Riset kurikulum (bagian 3.2, L4): amr, lā nāhiyah, أَنْ dan لِـ + muḍāri‘, لَمْ, لَنْ, maṣdar ṣarīḥ.
	'g04.amr': 'L4',
	'g04.an-li-nasb': 'L4',
	'g04.lam-majzum': 'L4',
	'g04.lan-mansub': 'L4',
	'g04.af-al-khamsah': 'L5',
	'g04.masdar-sarih': 'L4',
	'g04.munada': 'L5',
	'g04.taajjub': 'L7',
	'g04.ism-tafdil': 'L5',
	// G-05
	'g05.coordination': 'L5',
	'g05.relative-clauses': 'L5',
	'g05.conditions': 'L7',
	'g05.reasons': 'L5',
	'g05.contrast': 'L5',
	'g05.adjuncts': 'L7',
	'g05.istitsna-edge': 'L7',
	'g05.lakin-lakinna': 'L5',
	'g05.tamyiz-numbers': 'L7',
	'g05.hal-types': 'L7'
};

/**
 * Koleksi dan tema kosakata ke jenjang tempat tema itu mulai berguna. Kosakata adalah bank, bukan
 * urutan: tema tetap bisa dibuka kapan saja di `/kosakata/`.
 */
export const vocabularyCollectionLevels: Readonly<Record<string, LevelId>> = {
	harian: 'L1',
	shalat: 'L1',
	quran: 'L2',
	msa: 'L2'
};

/** Kunci sama dengan `MSA_TOPICS` di `#lib/domain/vocabulary/types.ts`. */
export const msaTopicLevels: Readonly<Record<string, LevelId>> = {
	people: 'L1',
	places: 'L2',
	objects: 'L1',
	food: 'L1',
	nature: 'L2',
	time: 'L3',
	qualities: 'L2',
	technology: 'L5',
	documents: 'L5',
	education: 'L2',
	business: 'L5',
	work: 'L4',
	news: 'L5',
	environment: 'L5',
	science: 'L5',
	health: 'L4',
	transport: 'L3',
	'public-services': 'L5',
	social: 'L1',
	// KB-03. Riset kurikulum bagian 3.2 (tema per jenjang) dan 4.4. Angka 1-100, bilangan urutan, nama hari dan bulan
	// adalah isi L3. Warna adalah tema L1 (MI kelas 1 dan 2). Anggota tubuh (MI kelas 5) dan binatang (MI kelas 3 dan 5)
	// tidak disebut pada tema jenjang; dikelompokkan ke L2 sebagai asumsi penyusun, di samping tema alam dan benda.
	// Hobi dan olahraga adalah tema L4 pada riset. Belanja tidak disebut pada riset; dikelompokkan ke L3 (kegiatan
	// harian) sebagai asumsi penyusun.
	numbers: 'L3',
	colors: 'L1',
	body: 'L2',
	animals: 'L2',
	hobbies: 'L4',
	calendar: 'L3',
	shopping: 'L3'
};

/** Catatan untuk butir yang isinya melewati batas jenjang. Tampil ke pelajar, jadi tanpa ID internal. */
export const mappingNotes: Readonly<Record<string, string>> = {
	'g04.munada':
		'Riset kurikulum (bagian 3.2) menyebut munādā di L5 (bentuk dasar) dan lagi di L7 (sebagai salah satu manṣūbāt). Dipetakan ke L5 karena yang diajarkan di sini adalah bentuk dasarnya: يَا, nama atau nakirah berḍamma, muḍāf manṣūb, dan أَيُّهَا.',
	'step-u1':
		'Bacaan shalat adalah pintu masuk proyek (ADR-004 D-4); madrasah tidak memulai dari shalat, jadi langkah ini dikelompokkan ke L1.',
	'step-u4':
		'Riset kurikulum (bagian 4.3) menaruh langkah ini di L1 (ḍamīr munfaṣil) dan L2 (lokasi). Dikelompokkan ke L2 sebagai asumsi penyusun karena langkahnya juga memuat bahan L2; akibatnya L1 belum punya langkah khusus untuk ḍamīr munfaṣil.',
	'step-l3-angka':
		'Angka, jam, hari dan bulan adalah bahan L3 pada riset kurikulum (bagian 3.2 dan 4.5). Langkah ini ditaruh di Tahap 3 bersama pelajaran L2, sehingga tahap itu mencakup L2 dan L3.',
	'step-k1-berkenalan':
		'Salam, perkenalan dan asal adalah bahan L1 pada riset kurikulum (bagian 2.4, 2.5 dan 4.5). Langkah ini ditaruh di akhir Tahap 3 karena memakai kata ganti dan kata depan dari tahap itu, sehingga tahap itu mencakup L1 sampai L3.',
	'step-k2-kegiatan':
		'Profesi, hobi dan meminta pengulangan adalah bahan L4 pada riset kurikulum (bagian 3.2 dan 4.5 no. 5). Langkah ini ada di Tahap 7 karena ungkapan permintaannya memakai bentuk perintah, dan jenjang tidak boleh turun dari tahap ke tahap, sehingga dikelompokkan ke L5 sebagai asumsi penyusun.',
	'step-u6': 'Langkah ini ada di Tahap 3, tetapi kata tunjuk feminin adalah bahan L1 pada riset.',
	'step-u3-02':
		'Riset kurikulum (bagian 4.3) menaruh langkah ini di L1. Pembagian kalimah yang rinci (aqsām al-kalimah) adalah bahan L7; mengenal tiga jenis kata saja dikelompokkan ke L1.',
	'step-u9-03':
		'Klausa yang menjelaskan memakai alladzī dan allatī (isim mawṣūl), bahan L5 pada riset kurikulum (bagian 3.2 dan 4.3). Langkah ini ada di Tahap 4 yang dimulai di L4.',
	'step-u9-04':
		'Riset kurikulum (bagian 3.2) menaruh ma‘lūm dan majhūl di L5, sedangkan bagian 4.3 menaruh langkah ini di L4. Dikelompokkan ke L5 mengikuti bagian 3.2, sebagai asumsi penyusun.',
	'step-u9-05':
		'Langkah ini ada di Tahap 4, tetapi isinya (keluarga akar) adalah bahan sharaf sistematis. Riset kurikulum menyebut keluarga akar sebagai perluasan kosakata L6 (bagian 3.4) dan menaruh langkah ini di L4 sebagai tashrif untuk membaca (bagian 4.3). Dikelompokkan ke L6 sebagai asumsi penyusun.',
	'step-u9-06':
		'Langkah ini ada di Tahap 4, tetapi mengenali mufrad, mutsanna dan jamak adalah bahan L2.',
	'CB-16':
		'Mengenal tiga jenis kata dikelompokkan ke L1 (riset kurikulum, bagian 4.3); pembagian kalimah yang rinci adalah bahan L7. Prasyarat lunaknya, lokasi dengan ḥarf jarr (L2) dan pelaku dan tindakan (L4), berjenjang lebih tinggi.',
	'CR-03':
		'Empat keadaan akhir kata adalah dasar i‘rab dan dikelompokkan ke L5 (awal i‘rab); i‘rab lengkap dan ‘alāmat far‘iyyah adalah bahan L7. Kaidah L2 dan L4 yang menaut kompetensi ini memakainya sebagai rujukan, bukan prasyarat.',
	'branch-balaghah':
		'Balāghah adalah jenjang L8. Riset kurikulum (bagian 4.5, kekurangan 13) mengusulkan cabang Pendalaman dulu, bukan jalur utama, sehingga jenjang ini belum punya langkah di peta; pelajaran tasybīh ada di cabang. Cabang ini ditaruh di Tahap 7 hanya sebagai tempat tampil.',
	'branch-reference':
		'Cabang rujukan yang kompetensinya berada di L2, L5 dan L6; satu jenjang di sini hanya penanda rujukan tashrif, bukan batas isinya.',
	'g04.ism-istifham':
		'Memuat kata tanya L1 (apa, siapa, di mana) dan kata tanya lanjutan L3 (mengapa, kapan, berapa); dikelompokkan ke L1.',
	'g02.tashrif-lughawi':
		'Tashrif lughawi dipakai sejak kalimat verbal, jadi L4 dan bukan L6 (riset kurikulum, bagian 3.6). Akibatnya kaidah ini berjenjang lebih rendah daripada prasyaratnya, kaidah akar dan wazan (L6).',
	'g03.jumlah-dan-gender':
		'Isinya tanda i‘rab mutsanna dan jamak mudzakkar salim, yang pada riset termasuk awal i‘rab (L5) dan ‘alāmat far‘iyyah (L7); mengenali bentuk tunggal, ganda dan jamak saja adalah bahan L2. Pengelompokan ke L5 adalah asumsi penyusun.',
	'g03.muannath-salim':
		'Dikelompokkan ke L5 karena kaidahnya terutama tanda i‘rab (asumsi penyusun); pasangan mudzakkar dan mu’annats adalah L1 sampai L2, dan kasrah pada naṣb jamak mu’annats salim termasuk ‘alāmat far‘iyyah (L7).',
	'g03.zharf-makan-zaman':
		'Kaidah ini mencakup ẓarf makān (L2) dan ẓarf zamān (L5 menurut riset kurikulum, bagian 4.3). Karena satu kaidah hanya mendapat satu jenjang, dikelompokkan ke L2 sebagai asumsi penyusun.',
	'g05.coordination':
		'Dikelompokkan ke L5 karena riset kurikulum (bagian 4.3) menaruh ‘aṭf pada kaidah klausa di L5. Sandaran lain menunjuk jenjang lebih rendah (‘aṭf di fase E madrasah dan ABY 1A unit 6), dan tawābi‘ dalam pembahasan i‘rab, termasuk i‘rab ma‘ṭūf, adalah bahan L7.',
	'g05.tamyiz-numbers':
		'Kaidah ini memuat tamyīz bilangan 3 sampai 10, 11 sampai 99, mi’ah dan alf; riset kurikulum (bagian 4.3) menaruh isi yang sama di L3 (kini dikenalkan di langkah angka, jam, hari dan bulan), sedangkan ‘adad dan ma‘dūd lengkap ada di L7 (bagian 3.6). Dikelompokkan ke L7 sebagai asumsi penyusun.',
	'step-m7-amr':
		'Isi langkah ini (amr, lā nāhiyah, lam, lan, أَنْ dan lām kay) adalah bahan L4 pada riset kurikulum (bagian 3.2), dan kaidah serta kompetensinya tetap berjenjang L4. Tahap 7 diajarkan sesudah Tahap 6 yang berjenjang L5, dan jenjang tidak boleh turun dari tahap ke tahap, sehingga langkahnya dikelompokkan ke L5 sebagai asumsi penyusun.',
	'step-m7-modus':
		'Sama dengan langkah perintah: isinya L4, tetapi langkah dikelompokkan ke L5 mengikuti urutan tahap. Al-af‘āl al-khamsah, bagian terakhir pelajarannya, adalah bahan L5 pada riset (bagian 3.2).',
	'g04.af-al-khamsah':
		'Riset kurikulum (bagian 3.2) menaruh al-af‘āl al-khamsah di L5, bersama muḍāri‘ marfū‘, manṣūb dan majzūm. Contohnya memakai لَنْ dan لَمْ (L4), sehingga kaidah ini bergantung pada kaidah L4.',
	'g04.masdar-sarih':
		'Riset kurikulum (bagian 3.2, 4.3 dan 4.5) menaruh maṣdar ṣarīḥ di L4. Kaidah maṣdar sebagai bahan sharaf (G-02) tetap di L6.',
	'g02.masdar-vs-fiil':
		'Riset kurikulum menaruh maṣdar ṣarīḥ di L4 (bagian 3.2, 4.3 dan 4.5) dan maṣdar sebagai bahan sharaf di L6. Kaidah maṣdar di sini dikelompokkan ke L6 sebagai asumsi penyusun.',
	'g02.amal-isim-fail':
		'Pengamalan isim fā‘il dan isim maf‘ūl (empat kaidah ‘amal) tidak ada di tabel riset; keempatnya dikelompokkan ke L7 sebagai tambahan penyusun tanpa dasar langsung.'
};

/**
 * Pasangan yang sengaja berjenjang lebih rendah dari prasyaratnya. Uji unit membandingkan daftar ini
 * dengan prasyarat di `competencies.ts` dan `g02-rules.ts`; inversi baru gagal sampai dicatat di sini.
 */
export const allowedInversions: readonly { item: string; needs: string; reason: string }[] = [
	{
		item: 'CB-16',
		needs: 'CB-07',
		reason:
			'Mengenal tiga jenis kata cukup di L1; lokasi dengan ḥarf jarr di L2 hanya prasyarat lunak.'
	},
	{
		item: 'CB-16',
		needs: 'CB-14',
		reason: 'Mengenal tiga jenis kata cukup di L1; pelaku dan tindakan di L4 hanya prasyarat lunak.'
	},
	{
		item: 'g02.tashrif-lughawi',
		needs: 'g02.akar-dan-wazan',
		reason:
			'Tashrif lughawi dipakai sejak kalimat verbal (L4); akar dan wazan sistematis baru di L6.'
	}
];

export function levelOfStep(stepId: string): LevelId | undefined {
	return stepLevels[stepId];
}
