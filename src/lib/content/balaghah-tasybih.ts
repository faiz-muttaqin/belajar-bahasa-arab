/**
 * KB-08 / BL-01: pelajaran balāghah pertama, tasybīh (unsur dan jenis dasar).
 *
 * Halaman ini ada di cabang Pendalaman (`branch-balaghah`), bukan di jalur utama, dan dipetakan
 * ke jenjang L8. Isinya tetap `draft` (ADR-004 D-9): bersumber, belum ditinjau ustadz.
 *
 * Pembagian bahan menurut asalnya:
 * - Kalimat MSA contoh ditulis proyek (`independent-original`) kecuali dua adaptasi; istilahnya mengikuti artikel
 *   Wikipedia Arab "تشبيه" (CC BY-SA 4.0); dua kalimat (`tamm-asad`, `mufassal-asad`) adalah
 *   adaptasi contoh artikel itu dan diberi atribusi.
 * - Contoh klasik adalah baris syair domain publik dari salinan Wikisource Arab (CC BY-SA 4.0).
 *   Rangka huruf mengikuti sumber; harakat yang tidak ada di sumber ditambahkan proyek dan
 *   diberi label.
 * - Potongan ayat memakai teks Tanzil Uthmani 1.1 apa adanya dan terjemahan QuranEnc
 *   `indonesian_affairs` versi 1.0.1 tanpa diubah (ADR-004 D-2 dan D-3). Proyek tidak menulis
 *   terjemahan ayat dan tidak menafsirkan sifat yang dibandingkan.
 */
import type { MeaningPractice } from './lessons/types.js';

export const tasybihSources = {
	plan: {
		label: 'Rencana balāghah (KB-08), bagian BL-01',
		href: 'https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/plans/balaghah.md',
		usageType: 'independent-original'
	},
	wikipedia: {
		label: 'Wikipedia Arab, «تشبيه» (CC BY-SA 4.0), revisi 76459664',
		href: 'https://ar.wikipedia.org/wiki/%D8%AA%D8%B4%D8%A8%D9%8A%D9%87',
		usageType: 'adaptation'
	},
	mafatih: {
		label: 'al-Khwārizmī, Mafātīḥ al-‘Ulūm, bab 5 (Wikisource Arab, CC BY-SA 4.0)',
		href: 'https://ar.wikisource.org/wiki/%D9%85%D9%81%D8%A7%D8%AA%D9%8A%D8%AD_%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%85/%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%84%D8%A9_%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89/%D8%A7%D9%84%D8%A8%D8%A7%D8%A8_%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3',
		usageType: 'verbatim'
	},
	dalail: {
		label: 'al-Jurjānī, Dalā’il al-I‘jāz, juz 5 (Wikisource Arab, CC BY-SA 4.0)',
		href: 'https://ar.wikisource.org/wiki/%D8%AF%D9%84%D8%A7%D8%A6%D9%84_%D8%A7%D9%84%D8%A5%D8%B9%D8%AC%D8%A7%D8%B2_-_%D8%A7%D9%84%D8%AC%D8%B2%D8%A1_%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3',
		usageType: 'verbatim'
	},
	muallaqa: {
		label: 'Mu‘allaqah Imru’ al-Qays (Wikisource Arab, CC BY-SA 4.0)',
		href: 'https://ar.wikisource.org/wiki/%D9%82%D9%81%D8%A7_%D9%86%D8%A8%D9%83_%D9%85%D9%86_%D8%B0%D9%83%D8%B1%D9%89_%D8%AD%D8%A8%D9%8A%D8%A8_%D9%88%D9%85%D9%86%D8%B2%D9%84_(%D9%85%D8%B9%D9%84%D9%82%D8%A9)',
		usageType: 'adaptation'
	},
	tanzil: {
		label: 'Tanzil Quran Text, Uthmani 1.1 (CC BY 3.0, teks apa adanya), tanzil.net',
		href: 'https://tanzil.net/docs/text_license',
		usageType: 'verbatim'
	},
	quranenc: {
		label: 'Terjemahan Kemenag melalui QuranEnc.com, versi 1.0.1 (kunci indonesian_affairs)',
		href: 'https://quranenc.com/id/browse/indonesian_affairs',
		usageType: 'verbatim'
	}
} as const;

/** Halaman Wikipedia dan Wikisource yang dikutip; uji `source-notices.spec.ts` mencocokkannya dengan registri. */
export const tasybihOpenPageUrls: readonly { id: string; url: string }[] = [
	{ id: 'wikipedia', url: tasybihSources.wikipedia.href },
	{ id: 'mafatih', url: tasybihSources.mafatih.href },
	{ id: 'dalail', url: tasybihSources.dalail.href },
	{ id: 'muallaqa', url: tasybihSources.muallaqa.href }
];

export const tasybihReviewNotice =
	'Draf bersumber · menunggu tinjauan ustadz. Cabang Pendalaman, bukan jalur utama. Pendampingan pengajar dianjurkan (ADR-004 D-11).';

export type TasybihRole = 'musyabbah' | 'musyabbah-bih' | 'adat' | 'wajh';

export const tasybihRoleLabels: Readonly<
	Record<TasybihRole, { arabic: string; id: string; hint: string }>
> = {
	musyabbah: {
		arabic: 'الْمُشَبَّهُ',
		id: 'Musyabbah',
		hint: 'yang diserupakan: hal yang sedang dibicarakan'
	},
	'musyabbah-bih': {
		arabic: 'الْمُشَبَّهُ بِهِ',
		id: 'Musyabbah bih',
		hint: 'yang dijadikan pembanding'
	},
	adat: {
		arabic: 'أَدَاةُ التَّشْبِيهِ',
		id: 'Alat tasybīh',
		hint: 'kata penghubung keserupaan, misalnya كَـ, مِثْل, كَأَنَّ, يُشْبِهُ'
	},
	wajh: {
		arabic: 'وَجْهُ الشَّبَهِ',
		id: 'Wajh asy-syabah',
		hint: 'sifat yang dimiliki bersama'
	}
};

export type TasybihKind = 'tamm' | 'mursal-mujmal' | 'muakkad-mufassal' | 'baligh';

export const tasybihKinds: Readonly<
	Record<
		TasybihKind,
		{ id: string; arabic: string; hasAdat: boolean; hasWajh: boolean; explanation: string }
	>
> = {
	tamm: {
		id: 'Tāmm (lengkap)',
		arabic: 'التَّشْبِيهُ التَّامُّ',
		hasAdat: true,
		hasWajh: true,
		explanation: 'Keempat unsur disebut.'
	},
	'mursal-mujmal': {
		id: 'Mursal mujmal',
		arabic: 'مُرْسَلٌ مُجْمَلٌ',
		hasAdat: true,
		hasWajh: false,
		explanation: 'Alat tasybīh disebut (mursal), sifat yang sama tidak disebut (mujmal).'
	},
	'muakkad-mufassal': {
		id: 'Mu’akkad mufaṣṣal',
		arabic: 'مُؤَكَّدٌ مُفَصَّلٌ',
		hasAdat: false,
		hasWajh: true,
		explanation: 'Alat tasybīh dibuang (mu’akkad), sifat yang sama disebut (mufaṣṣal).'
	},
	baligh: {
		id: 'Balīgh',
		arabic: 'التَّشْبِيهُ الْبَلِيغُ',
		hasAdat: false,
		hasWajh: false,
		explanation: 'Alat tasybīh dan sifat yang sama sama-sama dibuang; tinggal dua unsur.'
	}
};

export type TasybihSentence = {
	/** Stabil; dipakai sebagai jangkar tautan dan kunci uji. */
	id: string;
	arabic: string;
	meaning: string;
	kind: TasybihKind;
	/** Potongan teks Arab dari kalimat itu, per unsur yang disebut. */
	parts: readonly { role: TasybihRole; arabic: string }[];
	note?: string;
	/** Diisi bila kalimat hanya mengganti kata pada contoh sumber terbuka (adaptasi CC BY-SA). */
	adaptedFrom?: string;
};

/** Kalimat MSA untuk pelajaran ini: ditulis proyek, kecuali yang bertanda `adaptedFrom` (adaptasi CC BY-SA). */
export const tasybihSentences: readonly TasybihSentence[] = [
	{
		id: 'tamm-asad',
		arabic: 'الْوَلَدُ كَالْأَسَدِ فِي الشَّجَاعَةِ',
		meaning: 'Anak laki-laki itu seperti singa dalam keberanian.',
		kind: 'tamm',
		parts: [
			{ role: 'musyabbah', arabic: 'الْوَلَدُ' },
			{ role: 'adat', arabic: 'كَـ' },
			{ role: 'musyabbah-bih', arabic: 'الْأَسَدِ' },
			{ role: 'wajh', arabic: 'الشَّجَاعَةِ' }
		],
		note: 'Sifat yang sama disebut sesudah فِي.',
		adaptedFrom:
			'Adaptasi contoh artikel Wikipedia Arab «تشبيه» (الرجل كالأسد في شجاعته; CC BY-SA 4.0). Perubahan: الرجل menjadi الولد dan شجاعته menjadi الشجاعة.'
	},
	{
		id: 'tamm-mitsl',
		arabic: 'الْبَحْرُ مِثْلُ الْمِرْآةِ فِي الصَّفَاءِ',
		meaning: 'Laut itu seperti cermin dalam kejernihan.',
		kind: 'tamm',
		parts: [
			{ role: 'musyabbah', arabic: 'الْبَحْرُ' },
			{ role: 'adat', arabic: 'مِثْلُ' },
			{ role: 'musyabbah-bih', arabic: 'الْمِرْآةِ' },
			{ role: 'wajh', arabic: 'الصَّفَاءِ' }
		],
		note: 'Alat tasybīh boleh berupa isim: مِثْلُ adalah khabar dan الْمِرْآةِ mudhāf ilaih.'
	},
	{
		id: 'tamm-yusybih',
		arabic: 'الطَّرِيقُ يُشْبِهُ الثُّعْبَانَ فِي الْتِوَائِهِ',
		meaning: 'Jalan itu menyerupai ular dalam kelok-keloknya.',
		kind: 'tamm',
		parts: [
			{ role: 'musyabbah', arabic: 'الطَّرِيقُ' },
			{ role: 'adat', arabic: 'يُشْبِهُ' },
			{ role: 'musyabbah-bih', arabic: 'الثُّعْبَانَ' },
			{ role: 'wajh', arabic: 'الْتِوَائِهِ' }
		],
		note: 'Alat tasybīh boleh berupa fi‘il: يُشْبِهُ.'
	},
	{
		id: 'mujmal-qamar',
		arabic: 'الْفَتَاةُ كَالْقَمَرِ',
		meaning: 'Gadis itu seperti bulan.',
		kind: 'mursal-mujmal',
		parts: [
			{ role: 'musyabbah', arabic: 'الْفَتَاةُ' },
			{ role: 'adat', arabic: 'كَـ' },
			{ role: 'musyabbah-bih', arabic: 'الْقَمَرِ' }
		],
		note: 'Kalimat tidak menyebut sifat yang sama; pembaca yang menyimpulkannya dari konteks.'
	},
	{
		id: 'mujmal-kaanna',
		arabic: 'كَأَنَّ الْبُحَيْرَةَ مِرْآةٌ',
		meaning: 'Seolah-olah danau itu cermin.',
		kind: 'mursal-mujmal',
		parts: [
			{ role: 'adat', arabic: 'كَأَنَّ' },
			{ role: 'musyabbah', arabic: 'الْبُحَيْرَةَ' },
			{ role: 'musyabbah-bih', arabic: 'مِرْآةٌ' }
		],
		note: 'Sesudah كَأَنَّ, yang diserupakan menjadi isimnya (manṣūb) dan pembandingnya menjadi khabarnya (marfū‘).'
	},
	{
		id: 'mufassal-asad',
		arabic: 'الْوَلَدُ أَسَدٌ فِي الشَّجَاعَةِ',
		meaning: 'Anak laki-laki itu singa dalam keberanian.',
		kind: 'muakkad-mufassal',
		parts: [
			{ role: 'musyabbah', arabic: 'الْوَلَدُ' },
			{ role: 'musyabbah-bih', arabic: 'أَسَدٌ' },
			{ role: 'wajh', arabic: 'الشَّجَاعَةِ' }
		],
		note: 'Bandingkan dengan kalimat pertama: hanya كَـ yang hilang.',
		adaptedFrom:
			'Adaptasi contoh artikel Wikipedia Arab «تشبيه» (الرجل أسد في الشجاعة; CC BY-SA 4.0). Perubahan: الرجل menjadi الولد.'
	},
	{
		id: 'baligh-kitab',
		arabic: 'الْكِتَابُ صَدِيقٌ',
		meaning: 'Buku adalah teman.',
		kind: 'baligh',
		parts: [
			{ role: 'musyabbah', arabic: 'الْكِتَابُ' },
			{ role: 'musyabbah-bih', arabic: 'صَدِيقٌ' }
		],
		note: 'Berbentuk kalimat nominal biasa (mubtada’ dan khabar). Pembaca mengenalinya sebagai tasybīh karena maknanya perbandingan.'
	}
];

/**
 * Kata dalam kalimat contoh. Kata yang sudah ada di kosakata situs memakai artinya dan
 * membawa `vocabularyId` (anchor di /kosakata/); sisanya glos ditulis penyusun untuk pelajaran
 * ini, belum ditinjau ustadz, tanpa sumber kamus per kata.
 */
export const tasybihGlossary: readonly {
	arabic: string;
	meaning: string;
	note?: string;
	vocabularyId?: string;
}[] = [
	{ arabic: 'الْأَسَد', meaning: 'singa', vocabularyId: 'msa-asad' },
	{ arabic: 'الشَّجَاعَة', meaning: 'keberanian' },
	{ arabic: 'الْقَمَر', meaning: 'bulan', vocabularyId: 'msa-qamar' },
	{ arabic: 'الْبَحْر', meaning: 'laut', vocabularyId: 'msa-bahr' },
	{ arabic: 'الْمِرْآة', meaning: 'cermin' },
	{ arabic: 'الصَّفَاء', meaning: 'kejernihan' },
	{ arabic: 'الثُّعْبَان', meaning: 'ular' },
	{
		arabic: 'الْتِوَاء',
		meaning: 'kelok',
		note: 'Bukan ال + kata: huruf ال adalah bagian dari bentuk الْتِوَاء (masdar dari الْتَوَى). Pada الْتِوَائِهِ, ـهِ berarti “-nya”.'
	},
	{ arabic: 'الْبُحَيْرَة', meaning: 'danau' },
	{ arabic: 'الْجَبَل', meaning: 'gunung', vocabularyId: 'msa-jabal' },
	{ arabic: 'الْقَلْعَة', meaning: 'benteng' },
	{ arabic: 'السَّمَاء', meaning: 'langit', vocabularyId: 'msa-sama' },
	{ arabic: 'الزُّرْقَة', meaning: 'warna biru' },
	{ arabic: 'الصَّدِيق', meaning: 'teman, sahabat', vocabularyId: 'msa-sadiq' },
	{ arabic: 'الْفَتَاة', meaning: 'gadis' },
	{ arabic: 'الْمُعَلِّم', meaning: 'guru' }
];

export type TasybihClassical = {
	id: string;
	arabic: string;
	/** Terjemahan dan glos ditulis penyusun; belum ditinjau ustadz. */
	meaning: string;
	attribution: string;
	source: (typeof tasybihSources)[keyof typeof tasybihSources];
	parts: readonly { role: TasybihRole; arabic: string }[];
	/** Kosong bila baris tidak memuat semua unsur wajib, sehingga jenisnya tidak ditetapkan. */
	kind?: TasybihKind;
	/** Dari mana rangka huruf dan harakat berasal. */
	textNote: string;
	note: string;
};

export const tasybihClassical: readonly TasybihClassical[] = [
	{
		id: 'imru-al-qais-layl',
		arabic: 'وَلَيْلٍ كَمَوْجِ الْبَحْرِ أَرْخَى سُدُولَهُ',
		meaning: 'Betapa banyak malam, seperti ombak laut, yang telah menurunkan tirai-tirainya.',
		attribution: 'Imru’ al-Qays, Mu‘allaqah, bagian pertama sebuah bait',
		source: tasybihSources.muallaqa,
		parts: [
			{ role: 'musyabbah', arabic: 'لَيْلٍ' },
			{ role: 'adat', arabic: 'كَـ' },
			{ role: 'musyabbah-bih', arabic: 'مَوْجِ الْبَحْرِ' }
		],
		kind: 'mursal-mujmal',
		textNote:
			'Rangka huruf mengikuti Wikisource Arab. Harakat ditambahkan proyek, kecuali ḍammah akhir pada سُدُولَهُ yang sudah ada di sumber (perubahan dari sumber ditandai di sini, sesuai CC BY-SA).',
		note: 'Sifat yang sama tidak disebut. Huruf وَ di awal dibaca sebagai wāw rubba (“betapa banyak”) dan tanwin pada لَيْلٍ menandai malam yang tidak tertentu; keduanya menunggu ustadz. Bagian sesudah كَمَوْجِ الْبَحْرِ tidak dianalisis di pelajaran ini. Glos penyusun: سُدُول “tirai”.'
	},
	{
		id: 'imru-al-qais-jalmud',
		arabic: 'كَجُلْمُودِ صَخْرٍ حَطَّهُ السَّيْلُ مِنْ عَلِ',
		meaning: 'Seperti bongkahan batu besar yang dijatuhkan arus banjir dari atas.',
		attribution: 'Imru’ al-Qays, Mu‘allaqah, bagian kedua sebuah bait',
		source: tasybihSources.muallaqa,
		parts: [
			{ role: 'adat', arabic: 'كَـ' },
			{ role: 'musyabbah-bih', arabic: 'جُلْمُودِ صَخْرٍ' }
		],
		textNote:
			'Rangka huruf mengikuti Wikisource Arab. Harakat ditambahkan proyek: sukun pada lām dan ḍammah pada mīm di جُلْمُود, sukun pada khā’ di صَخْر, syaddah pada sīn dan sukun pada yā’ di السَّيْل, serta sukun pada nūn di مِنْ. Harakat lain sama dengan sumber (perubahan dari sumber ditandai di sini, sesuai CC BY-SA).',
		note: 'Baris ini hanya memuat alat dan pembanding. Yang diserupakan (kuda, disebut pada bait sebelumnya dan digambarkan di bagian pertama bait ini) tidak ada di baris ini, jadi jenis tasybīh-nya tidak ditetapkan di sini. Glos penyusun: جُلْمُود “bongkahan batu besar”, حَطَّهُ “menjatuhkannya”.'
	}
];

export const tasybihDefinition = {
	arabic: 'التشبيه: تمثيل الشيء بالشيء',
	attribution: 'al-Khwārizmī, Mafātīḥ al-‘Ulūm, bab 5 (teks sumber, tanpa harakat)',
	meaning: 'Tasybīh ialah menyerupakan sesuatu dengan sesuatu. Terjemahan penyusun.',
	source: tasybihSources.mafatih
} as const;

/** Bait Mafātīḥ al-‘Ulūm memakai الخشف; Dalā’il al-I‘jāz memakai الحشف. Dicatat sebagai selisih naskah. */
export const tasybihVariantNote =
	'Contoh klasik lain yang biasa dikutip, bait Imru’ al-Qays tentang hati burung, ditulis الْحَشَفُ di Dalā’il al-I‘jāz dan الْخَشَفُ di salinan Mafātīḥ al-‘Ulūm di Wikisource. Pelajaran ini tidak memakai bait itu sampai selisihnya dicek ke naskah cetak.';

export type TasybihQuran = {
	id: string;
	surah: number;
	ayah: number;
	surahName: string;
	/** Teks Tanzil Uthmani 1.1, tidak diubah. */
	tanzil: string;
	/** Terjemahan Kemenag melalui QuranEnc (indonesian_affairs), tidak diubah. */
	translation: string;
	/** Versi QuranEnc untuk ayat ini, disimpan per ayat. */
	quranencVersion: string;
	/** Kata Arab yang disebut dalam penjelasan; bukan potongan teks ayat. */
	elements: readonly { role: TasybihRole; arabic?: string; text: string }[];
	note: string;
};

export const quranencEditionNote =
	'Redaksi terjemahan di QuranEnc versi 1.0.1 bisa berbeda dari edisi terbaru di quran.kemenag.go.id; QS 101:5 termasuk yang berbeda.';

export const tasybihQuran: readonly TasybihQuran[] = [
	{
		id: 'qs-101-5',
		surah: 101,
		ayah: 5,
		surahName: 'Al-Qāri‘ah',
		tanzil: 'وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ',
		translation: 'dan gunung-gunung seperti bulu yang dihambur-hamburkan.',
		quranencVersion: '1.0.1',
		elements: [
			{ role: 'musyabbah', arabic: 'ٱلْجِبَالُ', text: 'yang diserupakan' },
			{ role: 'adat', arabic: 'كَـ', text: 'alat tasybīh, menempel pada kata berikutnya' },
			{ role: 'musyabbah-bih', arabic: 'ٱلْعِهْنِ ٱلْمَنفُوشِ', text: 'pembanding' },
			{ role: 'wajh', text: 'tidak disebut dalam ayat ini' }
		],
		note: 'Alat tasybīh berupa huruf kāf. Sifat yang sama tidak disebut; penjelasannya milik tafsir dan menunggu ustadz, jadi tidak dituliskan di sini.'
	},
	{
		id: 'qs-55-58',
		surah: 55,
		ayah: 58,
		surahName: 'Ar-Raḥmān',
		tanzil: 'كَأَنَّهُنَّ ٱلْيَاقُوتُ وَٱلْمَرْجَانُ',
		translation: 'Seakan-akan mereka itu permata yakut dan marjan.',
		quranencVersion: '1.0.1',
		elements: [
			{ role: 'adat', arabic: 'كَأَنَّ', text: 'alat tasybīh, pada kata pertama' },
			{
				role: 'musyabbah',
				arabic: 'هُنَّ',
				text: 'yang diserupakan: kata ganti jamak mu’annats yang menempel pada كَأَنَّ'
			},
			{ role: 'musyabbah-bih', arabic: 'ٱلْيَاقُوتُ وَٱلْمَرْجَانُ', text: 'pembanding' },
			{ role: 'wajh', text: 'tidak disebut dalam ayat ini' }
		],
		note: 'Siapa yang dimaksud kata ganti itu bergantung pada ayat sebelumnya dan pada tafsir; hal itu menunggu ustadz dan tidak diputuskan di sini.'
	}
];

export const quranGateLabel = 'Contoh Al-Qur’an · menunggu tinjauan ustadz';

const wikipediaSource = {
	label: tasybihSources.wikipedia.label,
	href: tasybihSources.wikipedia.href,
	usageType: 'adaptation'
} as const;
const planSource = {
	label: tasybihSources.plan.label,
	href: tasybihSources.plan.href,
	usageType: 'independent-original'
} as const;
const muallaqaSource = {
	label: tasybihSources.muallaqa.label,
	href: tasybihSources.muallaqa.href,
	usageType: 'adaptation'
} as const;
const tanzilSource = {
	label: tasybihSources.tanzil.label,
	href: tasybihSources.tanzil.href,
	usageType: 'verbatim'
} as const;
const quranencSource = {
	label: tasybihSources.quranenc.label,
	href: tasybihSources.quranenc.href,
	usageType: 'verbatim'
} as const;

/**
 * Latihan makna BL-01. ID stabil, tidak diturunkan dari urutan. Latihan ini belum menyimpan bukti
 * ke peta (tanpa `lessonId`), seperti latihan varian tasyahud; kompetensi balāghah belum ada di
 * graf kompetensi (lihat rencana, pertanyaan untuk pemilik).
 */
export const tasybihQuestions: MeaningPractice = [
	{
		id: 'bl-01-adat-kaf',
		kind: 'guided',
		context: 'Kalimat pertama pelajaran',
		arabic: 'الْوَلَدُ كَالْأَسَدِ فِي الشَّجَاعَةِ',
		prompt: 'Mana alat tasybīh pada kalimat ini?',
		choices: ['كَـ pada كَالْأَسَدِ', 'فِي pada فِي الشَّجَاعَةِ', 'الْوَلَدُ'],
		correct: 0,
		reason:
			'Alat tasybīh menghubungkan dua hal yang diserupakan. Di sini huruf كَـ yang menempel pada الْأَسَدِ. فِي hanya mendahului sifat yang sama.',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-musyabbah-bih',
		kind: 'transfer',
		context: 'Kalimat dengan pembanding',
		arabic: 'الْمُعَلِّمُ كَالْبَحْرِ فِي الْعِلْمِ',
		prompt: 'Mana musyabbah bih, yaitu yang dijadikan pembanding?',
		choices: ['الْمُعَلِّمُ', 'الْعِلْمِ', 'الْبَحْرِ'],
		correct: 2,
		reason:
			'Guru adalah yang sedang dibicarakan (musyabbah), laut adalah pembandingnya (musyabbah bih), dan العِلْم adalah sifat yang sama (wajh asy-syabah).',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-wajh-hilang',
		kind: 'guided',
		context: 'Kalimat tanpa sifat yang sama',
		arabic: 'الْفَتَاةُ كَالْقَمَرِ',
		prompt: 'Unsur apa yang tidak disebut pada kalimat ini?',
		choices: ['Alat tasybīh', 'Musyabbah bih', 'Sifat yang sama (wajh asy-syabah)'],
		correct: 2,
		reason:
			'Kalimat menyebut yang diserupakan (الْفَتَاةُ), alatnya (كَـ) dan pembandingnya (الْقَمَرِ). Sifat yang sama tidak ditulis, jadi tasybīh ini mursal mujmal.',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-balagh-dua-unsur',
		kind: 'guided',
		context: 'Kalimat dua unsur',
		arabic: 'الْكِتَابُ صَدِيقٌ',
		prompt: 'Apa yang dibuang pada tasybīh balīgh seperti ini?',
		choices: ['Hanya alat tasybīh', 'Alat tasybīh dan sifat yang sama', 'Hanya sifat yang sama'],
		correct: 1,
		reason:
			'Pada tasybīh balīgh hanya musyabbah dan musyabbah bih yang tersisa. Alat dan sifat yang sama dua-duanya dibuang.',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-jenis-mufassal',
		kind: 'guided',
		context: 'Kalimat tanpa alat',
		arabic: 'الْوَلَدُ أَسَدٌ فِي الشَّجَاعَةِ',
		prompt: 'Jenis tasybīh apa ini?',
		choices: [
			'Mursal mujmal: alat disebut, sifat tidak disebut',
			'Balīgh: alat dan sifat dibuang',
			'Mu’akkad mufaṣṣal: alat dibuang, sifat disebut'
		],
		correct: 2,
		reason:
			'Tidak ada كَـ atau alat lain, jadi alatnya dibuang (mu’akkad). Sifat yang sama, الشَّجَاعَةِ, disebut (mufaṣṣal).',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-adat-isim',
		kind: 'transfer',
		context: 'Kalimat baru dengan alat berupa isim',
		arabic: 'السَّمَاءُ مِثْلُ الْبَحْرِ فِي الزُّرْقَةِ',
		prompt: 'Mana alat tasybīh?',
		choices: ['الْبَحْرِ', 'مِثْلُ', 'الزُّرْقَةِ'],
		correct: 1,
		reason:
			'Alat tasybīh tidak selalu huruf. Di sini isim مِثْلُ menghubungkan langit dengan laut; الْبَحْرِ adalah pembandingnya dan الزُّرْقَةِ sifat yang sama.',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-kaanna-pembanding',
		kind: 'transfer',
		context: 'Kalimat baru dengan كَأَنَّ',
		arabic: 'كَأَنَّ الْجَبَلَ قَلْعَةٌ',
		prompt: 'Mana musyabbah bih?',
		choices: ['الْجَبَلَ', 'كَأَنَّ', 'قَلْعَةٌ'],
		correct: 2,
		reason:
			'كَأَنَّ adalah alat tasybīh. Yang diserupakan adalah isimnya, الْجَبَلَ, dan pembandingnya adalah khabarnya, قَلْعَةٌ.',
		sources: [planSource, wikipediaSource]
	},
	{
		id: 'bl-01-klasik-layl',
		kind: 'guided',
		context: 'Baris Mu‘allaqah Imru’ al-Qays',
		arabic: 'وَلَيْلٍ كَمَوْجِ الْبَحْرِ أَرْخَى سُدُولَهُ',
		prompt: 'Malam diserupakan dengan apa pada baris ini?',
		choices: ['سُدُولَهُ', 'مَوْجِ الْبَحْرِ', 'أَرْخَى'],
		correct: 1,
		reason:
			'لَيْلٍ adalah yang diserupakan dan كَـ adalah alatnya. Pembandingnya adalah مَوْجِ الْبَحْرِ, ombak laut.',
		sources: [muallaqaSource, planSource]
	},
	{
		id: 'bl-01-quran-101-5-makna',
		kind: 'guided',
		context: 'QS 101:5, menunggu tinjauan ustadz',
		arabic: 'وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ',
		prompt: 'Menurut terjemahan QuranEnc yang tertera di halaman ini, gunung-gunung seperti apa?',
		choices: [
			'seperti bulu yang dihambur-hamburkan',
			'seperti kapas yang tertiup angin',
			'seperti batu yang keras dan berat'
		],
		correct: 0,
		reason:
			'Terjemahan yang tertera (QuranEnc 1.0.1): “dan gunung-gunung seperti bulu yang dihambur-hamburkan.” Alat tasybīh pada ayat ini adalah huruf kāf pada ٱلْعِهْنِ.',
		sources: [tanzilSource, quranencSource]
	},
	{
		id: 'bl-01-quran-55-58-pembanding',
		kind: 'guided',
		context: 'QS 55:58, menunggu tinjauan ustadz',
		arabic: 'كَأَنَّهُنَّ ٱلْيَاقُوتُ وَٱلْمَرْجَانُ',
		prompt: 'Mana bagian ayat yang menjadi pembanding (musyabbah bih)?',
		choices: ['كَأَنَّ', 'ٱلْيَاقُوتُ وَٱلْمَرْجَانُ', 'هُنَّ'],
		correct: 1,
		reason:
			'كَأَنَّ adalah alat tasybīh dan هُنَّ adalah yang diserupakan. Yang dijadikan pembanding adalah ٱلْيَاقُوتُ وَٱلْمَرْجَانُ.',
		sources: [tanzilSource, quranencSource]
	}
];
