import type { Lesson, MeaningPractice, MeaningQuestion } from './types.js';

// KB-02 · L3. Order and themes follow the textbook sequence recorded in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (2.4, 2.5, 4.5 no. 2).
// Every phrase, sentence and question below is written by the project; the sources
// below are cited for sequence, terms and word forms only (ADR-004 D-9, D-10).
// Number agreement ('adad-ma'dud) is only recognised through two short examples
// (ثَلَاثَةُ أَقْلَامٍ, عِشْرُونَ طَالِبًا); the full rule stays on the clause rules page (tamyiz-numbers).
const sources = {
	madinah19: {
		label: 'Madinah Arabic · Bilangan 1 sampai 10 untuk benda maskulin (pelajaran 19)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-19/part-1',
		usageType: 'independent-original'
	},
	madinah20: {
		label: 'Madinah Arabic · Bilangan 1 sampai 10 untuk benda feminin (pelajaran 20)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-20/part-1',
		usageType: 'independent-original'
	},
	madinah26: {
		label: 'Madinah Arabic · Bilangan 11 sampai 19 (pelajaran 26)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-26/part-1',
		usageType: 'independent-original'
	},
	madinah42: {
		label: 'Madinah Arabic · Pelajaran 42: كَمْ dan jam',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-42/part-1',
		usageType: 'independent-original'
	},
	libretexts: {
		label:
			'LibreTexts · Introduction to Arabic II (Hanaa Alkassas, Layla Bahar Al-Aloom, Samira Murtada), bab 5.6: bilangan urutan dan jam, termasuk latihan tertanam (CC BY 4.0)',
		href: 'https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05:_My_Daily_Routine/5.06:_Grammar_(1)__Ordinal_Number_and_Telling_Time',
		usageType: 'independent-original'
	},
	numerals: {
		label: 'Wiktionary · Lampiran angka Arab',
		href: 'https://en.wiktionary.org/wiki/Appendix:Arabic_numerals',
		usageType: 'independent-original'
	},
	ordinals: {
		label: 'Wiktionary · Kategori bilangan urutan Arab',
		href: 'https://en.wiktionary.org/wiki/Category:Arabic_ordinal_numbers',
		usageType: 'independent-original'
	},
	clock: {
		label: 'Wiktionary · كم الساعة dan سَاعَة (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/كم_الساعة',
		usageType: 'independent-original'
	},
	days: {
		label: 'Wiktionary · nama hari: الْأَحَد dan الْجُمُعَة (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/الأحد',
		usageType: 'independent-original'
	},
	friday: {
		label: 'Wiktionary · الْجُمُعَة (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/الجمعة',
		usageType: 'independent-original'
	},
	hijri: {
		label: 'Wiktionary · bulan hijriah: مُحَرَّم dan رَمَضَان (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/محرم',
		usageType: 'independent-original'
	},
	ramadan: {
		label: 'Wiktionary · رَمَضَان (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/رمضان',
		usageType: 'independent-original'
	},
	gregorian: {
		label: 'Wiktionary · يَنَايِر (lema dan arti; ejaan bulan masehi bervariasi)',
		href: 'https://en.wiktionary.org/wiki/يناير',
		usageType: 'independent-original'
	}
} as const;

/** The LibreTexts page this lesson cites; checked by source-notices.spec.ts (OER-04). */
export const angkaWaktuLibretextsUrl = sources.libretexts.href;

type SourceKey = keyof typeof sources;

const question = (
	id: string,
	kind: MeaningQuestion['kind'],
	context: string,
	arabic: string,
	prompt: string,
	choices: MeaningQuestion['choices'],
	correct: MeaningQuestion['correct'],
	reason: string,
	...keys: readonly [SourceKey, ...SourceKey[]]
): MeaningQuestion => ({
	id,
	kind,
	context,
	arabic,
	prompt,
	choices,
	correct,
	reason,
	sources: keys.map((key) => sources[key])
});

/** 19 distinct prompts: guided reading first, then new everyday transfer. */
export const angkaWaktuMeaningQuestions: MeaningPractice = [
	question(
		'l3-number-eight',
		'guided',
		'Angka dasar',
		'ثَمَانِيَة',
		'Angka berapa ini?',
		['8', '6', '18'],
		0,
		'ثَمَانِيَة adalah delapan. Bedakan dari سِتَّة (enam) dan ثَمَانِيَةَ عَشَرَ (delapan belas).',
		'madinah19',
		'numerals'
	),
	question(
		'l3-number-twenty',
		'guided',
		'Puluhan',
		'عِشْرُونَ',
		'Angka berapa ini?',
		['12', '20', '200'],
		1,
		'عِشْرُونَ adalah dua puluh. Puluhan berakhiran ـُونَ.',
		'madinah26',
		'numerals'
	),
	question(
		'l3-number-thirty-seven',
		'guided',
		'Angka dua digit',
		'سَبْعَةٌ وَثَلَاثُونَ',
		'Angka berapa ini?',
		['73', '307', '37'],
		2,
		'Satuan disebut lebih dulu: سَبْعَة adalah 7. Lalu وَ (“dan”), lalu ثَلَاثُونَ adalah 30. Hasilnya 37.',
		'madinah26',
		'numerals'
	),
	question(
		'l3-ordinal-lesson-four',
		'guided',
		'Bilangan urutan',
		'الدَّرْسُ الرَّابِعُ',
		'Apa artinya?',
		['Pelajaran keempat', 'Pelajaran keempat belas', 'Empat pelajaran'],
		0,
		'الرَّابِعُ adalah bilangan urutan “keempat”. Ia mengikuti kata benda seperti kata sifat.',
		'ordinals',
		'libretexts'
	),
	question(
		'l3-time-six',
		'guided',
		'Jam',
		'السَّاعَةُ السَّادِسَةُ',
		'Jam berapa ini?',
		['Pukul tujuh', 'Pukul enam', 'Pukul enam belas'],
		1,
		'السَّاعَةُ berarti “jam”. السَّادِسَةُ adalah bilangan urutan feminin, “keenam”, karena سَاعَة feminin. Jadi “pukul enam”.',
		'clock',
		'ordinals',
		'libretexts'
	),
	question(
		'l3-day-saturday',
		'guided',
		'Nama hari',
		'يَوْمُ السَّبْتِ',
		'Hari apa ini?',
		['Ahad', 'Jumat', 'Sabtu'],
		2,
		'يَوْمُ berarti “hari”. السَّبْتُ adalah hari Sabtu.',
		'days'
	),
	question(
		'l3-month-rajab',
		'guided',
		'Bulan hijriah',
		'رَجَب',
		'Bulan hijriah ke berapa ini?',
		['Ketujuh', 'Kedua', 'Kedelapan'],
		0,
		'رَجَب adalah bulan ketujuh kalender hijriah, sesudah جُمَادَى الْآخِرَة dan sebelum شَعْبَان.',
		'hijri'
	),
	question(
		'l3-number-sixty-nine',
		'transfer',
		'Angka dua digit baru',
		'تِسْعَةٌ وَسِتُّونَ',
		'Angka berapa ini?',
		['96', '69', '609'],
		1,
		'تِسْعَة adalah 9 dan سِتُّونَ adalah 60. Satuan disebut dulu, jadi hasilnya 69.',
		'madinah26',
		'numerals'
	),
	question(
		'l3-number-fifty',
		'transfer',
		'Puluhan baru',
		'خَمْسُونَ',
		'Angka berapa ini?',
		['15', '500', '50'],
		2,
		'خَمْسُونَ adalah lima puluh. Bedakan dari خَمْسَةَ عَشَرَ (lima belas).',
		'madinah26',
		'numerals'
	),
	question(
		'l3-time-half',
		'transfer',
		'Jam dengan setengah',
		'السَّاعَةُ الْعَاشِرَةُ وَالنِّصْفُ.',
		'Jam berapa ini?',
		['10.30', '10.15', '9.30'],
		0,
		'الْعَاشِرَةُ adalah “kesepuluh” (pukul sepuluh). وَالنِّصْفُ berarti “dan setengah”, yaitu 10.30.',
		'clock',
		'ordinals',
		'libretexts'
	),
	question(
		'l3-day-tuesday',
		'transfer',
		'Nama hari baru',
		'يَوْمُ الثُّلَاثَاءِ',
		'Hari apa ini?',
		['Rabu', 'Selasa', 'Senin'],
		1,
		'الثُّلَاثَاءُ adalah hari Selasa, hari ketiga pekan. Namanya berasal dari kata ثَلَاثَة (“tiga”).',
		'days'
	),
	question(
		'l3-ordinal-year-three',
		'transfer',
		'Bilangan urutan feminin',
		'السَّنَةُ الثَّالِثَةُ',
		'Apa artinya?',
		['Tahun kedua', 'Tiga tahun', 'Tahun ketiga'],
		2,
		'السَّنَةُ berarti “tahun” (feminin), jadi bilangan urutannya berakhiran ـَةُ: الثَّالِثَةُ, “ketiga”.',
		'ordinals',
		'libretexts'
	),
	question(
		'l3-lesson-eight',
		'transfer',
		'Jam dalam kalimat',
		'يَبْدَأُ الدَّرْسُ السَّاعَةَ الثَّامِنَةَ.',
		'Apa artinya?',
		[
			'Pelajaran mulai pukul delapan.',
			'Pelajaran selesai pukul delapan.',
			'Pelajaran mulai hari kedelapan.'
		],
		0,
		'يَبْدَأُ berarti “mulai”. السَّاعَةَ الثَّامِنَةَ berarti “pada pukul delapan”.',
		'clock',
		'ordinals',
		'libretexts',
		'madinah42'
	),
	question(
		'l3-today-friday',
		'transfer',
		'Hari ini',
		'الْيَوْمُ يَوْمُ الْجُمُعَةِ.',
		'Apa artinya?',
		['Besok hari Jumat.', 'Hari ini hari Jumat.', 'Kemarin hari Jumat.'],
		1,
		'الْيَوْمُ berarti “hari ini”. يَوْمُ الْجُمُعَةِ berarti “hari Jumat”.',
		'friday'
	),
	question(
		'l3-number-eleven',
		'transfer',
		'Angka 11 sampai 19',
		'أَحَدَ عَشَرَ',
		'Angka berapa ini?',
		['12', '10', '11'],
		2,
		'أَحَدَ عَشَرَ adalah sebelas. اثْنَا عَشَرَ adalah dua belas.',
		'madinah26',
		'numerals'
	),
	question(
		'l3-number-hundred',
		'transfer',
		'Seratus',
		'مِائَة',
		'Angka berapa ini?',
		['100', '10', '1.000'],
		0,
		'مِائَة adalah seratus. Ejaan lainnya مِئَة.',
		'numerals'
	),
	question(
		'l3-what-time',
		'transfer',
		'Kata tanya jam',
		'كَمِ السَّاعَةُ؟',
		'Apa artinya?',
		['Berapa harganya?', 'Jam berapa sekarang?', 'Kapan acaranya?'],
		1,
		'كَمْ berarti “berapa” dan السَّاعَةُ berarti “jam”. Pertanyaan ini lazim untuk menanyakan waktu sekarang.',
		'clock'
	),
	question(
		'l3-month-ramadan',
		'transfer',
		'Nama bulan dalam frasa',
		'شَهْرُ رَمَضَانَ',
		'Apa artinya?',
		['Hari Ramadan', 'Tahun Ramadan', 'Bulan Ramadan'],
		2,
		'شَهْرُ berarti “bulan”. Bersama رَمَضَانَ artinya “bulan Ramadan”.',
		'ramadan'
	),
	question(
		'l3-first-day',
		'transfer',
		'Bilangan urutan pertama',
		'الْيَوْمُ الْأَوَّلُ',
		'Apa artinya?',
		['Hari pertama', 'Hari terakhir', 'Satu hari'],
		0,
		'الْأَوَّلُ adalah bilangan urutan “pertama”. Ia mengikuti kata benda dan menyesuaikan jenisnya.',
		'ordinals',
		'libretexts'
	)
];

export const angkaWaktuLesson: Lesson = {
	track: 'belajar',
	level: 'Dasar',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-l3-01',
	slug: 'angka-jam-hari-dan-bulan',
	title: 'Baca angka, jam, hari dan bulan',
	minutes: 12,
	competencies: ['CB-26'],
	goal: 'Kenali angka 1 sampai 100, bilangan urutan, jam, nama hari dan nama bulan dalam pesan pendek.',
	references: [
		{ label: sources.madinah19.label, href: sources.madinah19.href },
		{ label: sources.madinah20.label, href: sources.madinah20.href },
		{ label: sources.madinah26.label, href: sources.madinah26.href },
		{ label: sources.madinah42.label, href: sources.madinah42.href },
		{ label: sources.numerals.label, href: sources.numerals.href },
		{ label: sources.ordinals.label, href: sources.ordinals.href },
		{ label: sources.libretexts.label, href: sources.libretexts.href },
		{ label: sources.clock.label, href: sources.clock.href },
		{ label: sources.days.label, href: sources.days.href },
		{ label: sources.friday.label, href: sources.friday.href },
		{ label: sources.hijri.label, href: sources.hijri.href },
		{ label: sources.ramadan.label, href: sources.ramadan.href },
		{ label: sources.gregorian.label, href: sources.gregorian.href }
	],
	selfChecks: [
		{ id: 'l3-two-digit', exerciseIndex: 1, competencyIds: ['CB-26'], skill: 'meaning' },
		{ id: 'l3-half-hour', exerciseIndex: 2, competencyIds: ['CB-26'], skill: 'meaning' }
	],
	intro:
		'Pengumuman, jadwal kereta, dan undangan penuh dengan angka dan tanggal. Anda tidak perlu menghitung dalam bahasa Arab untuk mengerti pesan itu; cukup mengenali angka, jam, hari, dan bulan saat membacanya.',
	examples: [
		{
			arabic: 'وَاحِد، اثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة',
			meaning: '1, 2, 3, 4, 5',
			note: 'Bentuk ini dipakai untuk benda maskulin. Pada angka 3 sampai 10, bentuk angka berlawanan jenis dengan benda yang dihitung; aturan lengkapnya ada di kaidah tamyiz bilangan, jadi di sini angka hanya dikenali.'
		},
		{
			arabic: 'سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة',
			meaning: '6, 7, 8, 9, 10'
		},
		{
			arabic: 'أَحَدَ عَشَرَ، اثْنَا عَشَرَ، ثَلَاثَةَ عَشَرَ',
			meaning: '11, 12, 13',
			note: 'Angka 11 sampai 19 terdiri dari dua bagian: satuan, lalu عَشَرَ. Bentuk di sini untuk benda maskulin.'
		},
		{
			arabic: 'عِشْرُونَ، ثَلَاثُونَ، أَرْبَعُونَ',
			meaning: '20, 30, 40',
			note: 'Puluhan berakhiran ـُونَ. Pada posisi genitif atau akusatif, misalnya sesudah kata depan atau sebagai objek, akhirannya menjadi ـِينَ. Itu angka yang sama.'
		},
		{
			arabic: 'خَمْسُونَ، سِتُّونَ، سَبْعُونَ، ثَمَانُونَ، تِسْعُونَ',
			meaning: '50, 60, 70, 80, 90'
		},
		{
			arabic: 'مِائَة',
			meaning: '100',
			note: 'Juga ditulis مِئَة.'
		},
		{
			arabic: 'خَمْسَةٌ وَثَلَاثُونَ',
			meaning: '35',
			note: 'Pada 21 sampai 99, satuan disebut lebih dulu, lalu وَ (“dan”), lalu puluhan: “lima dan tiga puluh”.'
		},
		{
			arabic: 'ثَلَاثَةُ أَقْلَامٍ',
			meaning: 'tiga pena',
			note: 'Untuk benda maskulin, angka 3 sampai 10 berbentuk ـَة, dan benda yang dihitung berbentuk jamak dan berakhiran kasrah (tanwin): أَقْلَام adalah jamak dari قَلَم. Aturan lengkap ada di kaidah tamyiz bilangan.'
		},
		{
			arabic: 'عِشْرُونَ طَالِبًا',
			meaning: 'dua puluh siswa',
			note: 'Mulai 11 sampai 99, benda yang dihitung berbentuk tunggal dan berakhiran tanwin fathah.'
		},
		{
			arabic: 'الْأَوَّل، الثَّانِي، الثَّالِث، الرَّابِع، الْخَامِس',
			meaning: 'pertama, kedua, ketiga, keempat, kelima (maskulin)',
			note: 'Bilangan urutan dipakai seperti kata sifat: ia mengikuti kata benda dan menyesuaikan jenis serta الْ-nya.'
		},
		{
			arabic: 'السَّادِس، السَّابِع، الثَّامِن، التَّاسِع، الْعَاشِر',
			meaning: 'keenam, ketujuh, kedelapan, kesembilan, kesepuluh (maskulin)'
		},
		{
			arabic: 'الْأُولَى، الثَّانِيَة، الثَّالِثَة، الرَّابِعَة، الْخَامِسَة',
			meaning: 'pertama, kedua, ketiga, keempat, kelima (feminin)',
			note: 'Bentuk feminin dipakai untuk benda feminin dan untuk jam. “Pertama” feminin tidak beraturan: الْأُولَى.'
		},
		{
			arabic: 'السَّادِسَة، السَّابِعَة، الثَّامِنَة، التَّاسِعَة، الْعَاشِرَة',
			meaning: 'keenam, ketujuh, kedelapan, kesembilan, kesepuluh (feminin)'
		},
		{
			arabic: 'الدَّرْسُ الثَّالِثُ',
			meaning: 'Pelajaran ketiga'
		},
		{
			arabic: 'السَّنَةُ الثَّانِيَةُ',
			meaning: 'Tahun kedua',
			note: 'سَنَة feminin, jadi bilangan urutannya berakhiran ـَةُ.'
		},
		{
			arabic: 'كَمِ السَّاعَةُ؟',
			meaning: 'Jam berapa sekarang?',
			note: 'كَمْ (“berapa”) sudah dikenal dari pelajaran kata tanya. السَّاعَةُ berarti “jam”.'
		},
		{
			arabic: 'السَّاعَةُ الثَّالِثَةُ.',
			meaning: 'Pukul tiga.',
			note: 'Jam disebut dengan bilangan urutan feminin karena سَاعَة feminin.'
		},
		{
			arabic: 'السَّاعَةُ الْوَاحِدَةُ.',
			meaning: 'Pukul satu.',
			note: 'Jam satu adalah pengecualian: dipakai الْوَاحِدَةُ (“satu” bentuk feminin), bukan الْأُولَى. Jam sebelas dan dua belas berbentuk dua bagian, الْحَادِيَةَ عَشْرَةَ dan الثَّانِيَةَ عَشْرَةَ; keduanya hanya dikenali di sini.'
		},
		{
			arabic: 'السَّاعَةُ الْعَاشِرَةُ وَالنِّصْفُ.',
			meaning: 'Pukul sepuluh lewat tiga puluh menit (10.30).',
			note: 'وَالنِّصْفُ (“dan setengah”) dan وَالرُّبْعُ (“dan seperempat”) ditambahkan di belakang jam. Hati-hati: “setengah sepuluh” dalam bahasa Indonesia berarti 9.30, sedangkan الْعَاشِرَةُ وَالنِّصْفُ berarti 10.30.'
		},
		{
			arabic: 'يَبْدَأُ الدَّرْسُ السَّاعَةَ الثَّامِنَةَ.',
			meaning: 'Pelajaran dimulai pukul delapan.'
		},
		{
			arabic: 'الْأَحَد، الاِثْنَيْن، الثُّلَاثَاء، الْأَرْبِعَاء',
			meaning: 'Ahad, Senin, Selasa, Rabu',
			note: 'Pekan dalam hitungan tradisional dimulai pada الْأَحَد. Nama-nama hari ini berasal dari kata angka satu, dua, tiga, dan empat.'
		},
		{
			arabic: 'الْخَمِيس، الْجُمُعَة، السَّبْت',
			meaning: 'Kamis, Jumat, Sabtu',
			note: 'الْخَمِيس berasal dari kata خَمْسَة (“lima”), hari kelima.'
		},
		{
			arabic: 'الْيَوْمُ يَوْمُ الْجُمُعَةِ.',
			meaning: 'Hari ini hari Jumat.',
			note: 'Nama hari sering didahului يَوْمُ (“hari”).'
		},
		{
			arabic: 'مُحَرَّم، صَفَر، رَبِيع الْأَوَّل، رَبِيع الْآخِر، جُمَادَى الْأُولَى، جُمَادَى الْآخِرَة',
			meaning: 'Enam bulan pertama kalender hijriah',
			note: 'Nama bulan di sini ditulis tanpa tanda akhir, seperti di kamus. رَبِيع الْآخِر juga disebut رَبِيع الثَّانِي, dan جُمَادَى الْآخِرَة juga جُمَادَى الثَّانِيَة.'
		},
		{
			arabic: 'رَجَب، شَعْبَان، رَمَضَان، شَوَّال، ذُو الْقَعْدَة، ذُو الْحِجَّة',
			meaning: 'Enam bulan terakhir kalender hijriah',
			note: 'Nama bulan sering didahului شَهْرُ (“bulan”), misalnya شَهْرُ رَمَضَانَ.'
		},
		{
			arabic: 'يَنَايِر، فِبْرَايِر، مَارِس، أَبْرِيل، مَايُو، يُونْيُو',
			meaning: 'Januari sampai Juni',
			note: 'Nama bulan masehi ini diserap dari nama Latin atau Eropa. Daftar lain, misalnya كَانُون الثَّانِي untuk Januari, dipakai di Levant dan Irak. Harakat nama bulan masehi bervariasi antarkamus; yang penting dikenali hurufnya.'
		},
		{
			arabic: 'يُولْيُو، أَغُسْطُس، سِبْتَمْبِر، أُكْتُوبَر، نُوفِمْبِر، دِيسَمْبِر',
			meaning: 'Juli sampai Desember'
		}
	],
	patterns: [
		'Angka 3 sampai 10 berlawanan jenis dengan benda yang dihitung (aturan ‘adad dan ma‘dūd), seperti pada ثَلَاثَةُ أَقْلَامٍ. Aturan lengkapnya ada di kaidah tamyiz bilangan (halaman Klausa).',
		'Angka 11 sampai 19 memakai dua bagian (satuan lalu عَشَرَ). Pada 21 sampai 99, satuan disebut lebih dulu, lalu وَ, lalu puluhan.',
		'Jam disebut dengan bilangan urutan feminin karena السَّاعَةُ feminin: السَّاعَةُ الثَّالِثَةُ berarti “pukul tiga”. Pengecualiannya jam satu: السَّاعَةُ الْوَاحِدَةُ. Tambahkan وَالنِّصْفُ untuk setengah dan وَالرُّبْعُ untuk seperempat.',
		'Nama hari dan nama bulan sering didahului يَوْمُ (“hari”) dan شَهْرُ (“bulan”).'
	],
	exercises: [
		{
			arabic: 'أَرْبَعَةٌ وَعِشْرُونَ',
			prompt: 'Tulis angkanya.',
			answer: '24. Satuan disebut lebih dulu: أَرْبَعَة adalah 4, lalu وَ, lalu عِشْرُونَ adalah 20.'
		},
		{
			arabic: 'سَبْعَةٌ وَسِتُّونَ',
			prompt: 'Tulis angkanya.',
			answer: '67. سَبْعَة adalah 7 dan سِتُّونَ adalah 60.'
		},
		{
			arabic: 'السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ.',
			prompt: 'Jam berapa ini?',
			answer: 'Pukul 5.30. الْخَامِسَةُ adalah “kelima” dan وَالنِّصْفُ berarti “dan setengah”.'
		},
		{
			arabic: 'يَوْمُ الْخَمِيسِ',
			prompt: 'Hari apa ini, dan hari ke berapa jika الْأَحَد dihitung hari pertama?',
			answer: 'Hari Kamis, hari kelima. الْخَمِيس berasal dari kata خَمْسَة (“lima”).'
		},
		{
			arabic: 'رَمَضَان',
			prompt: 'Bulan ke berapa dalam kalender hijriah?',
			answer:
				'Bulan kesembilan. Urutannya: مُحَرَّم, صَفَر, رَبِيع الْأَوَّل, رَبِيع الْآخِر, جُمَادَى الْأُولَى, جُمَادَى الْآخِرَة, رَجَب, شَعْبَان, رَمَضَان.'
		},
		{
			arabic: 'الصَّفُّ الرَّابِعُ',
			prompt: 'Apa artinya?',
			answer: 'Kelas keempat. الرَّابِعُ mengikuti kata benda seperti kata sifat.'
		}
	],
	meaningPractice: angkaWaktuMeaningQuestions,
	related: [
		{ label: 'Kaidah bilangan urutan', path: 'kaidah/frasa/#ordinal-numbers' },
		{ label: 'Kaidah tamyiz bilangan', path: 'kaidah/klausa/#tamyiz-numbers' },
		{ label: 'Rujukan kata tanya (كَمْ)', path: 'rujukan/kata-tanya/#kata-tanya' }
	]
};
