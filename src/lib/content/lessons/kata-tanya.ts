import type { Lesson, MeaningPractice, MeaningQuestion } from './types.js';

// KB-02 · L1. Order and themes follow the textbook sequence recorded in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (2.4, 2.5, 4.5 no. 1).
// Every sentence, answer and question below is written by the project; the sources
// below are cited for sequence, terms and word meanings only (ADR-004 D-9, D-10).
const sources = {
	madinah41: {
		label: 'Madinah Arabic · Kata tanya mā, man, mādhā, limādhā (pelajaran 41)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-41/part-1',
		usageType: 'independent-original'
	},
	madinah42: {
		label: 'Madinah Arabic · Kata tanya matā, ayna, kam, kayfa (pelajaran 42)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-42/part-1',
		usageType: 'independent-original'
	},
	madinah2: {
		label: 'Madinah Arabic · Kata tunjuk jauh ذَلِكَ (pelajaran 2)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-2/part-1',
		usageType: 'independent-original'
	},
	madinah7: {
		label: 'Madinah Arabic · Kata tunjuk jauh تِلْكَ (pelajaran 7)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-7/part-1',
		usageType: 'independent-original'
	},
	wiktionaryLiman: {
		label: 'Wiktionary · لِمَنْ (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/لمن',
		usageType: 'independent-original'
	},
	wiktionaryAyna: {
		label: 'Wiktionary · أَيْنَ (lema dan arti)',
		href: 'https://en.wiktionary.org/wiki/أين',
		usageType: 'independent-original'
	}
} as const;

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

/** 16 distinct prompts: guided reading of each question word, then new everyday transfer. */
export const kataTanyaMeaningQuestions: MeaningPractice = [
	question(
		'l1-where-mosque',
		'guided',
		'Kata tanya di awal kalimat',
		'أَيْنَ الْمَسْجِدُ؟',
		'Apa yang ditanyakan?',
		['Tempat', 'Sebab', 'Jumlah'],
		0,
		'أَيْنَ berarti “di mana”. Kalimat ini bertanya di mana masjid itu berada.',
		'madinah42',
		'wiktionaryAyna'
	),
	question(
		'l1-from-where-she',
		'guided',
		'Kata depan di depan kata tanya',
		'مِنْ أَيْنَ هِيَ؟',
		'Apa yang ditanyakan?',
		['Waktu', 'Asal', 'Cara'],
		1,
		'مِنْ berarti “dari”. Bersama أَيْنَ artinya “dari mana”, jadi kalimat ini bertanya asal. هِيَ berarti “dia (perempuan)”.',
		'madinah42',
		'wiktionaryAyna'
	),
	question(
		'l1-how-many-pens',
		'guided',
		'Kata tanya jumlah',
		'كَمْ قَلَمًا هُنَاكَ؟',
		'Apa yang ditanyakan?',
		['Warna', 'Pemilik', 'Jumlah'],
		2,
		'كَمْ berarti “berapa”. هُنَاكَ berarti “di sana”. Kalimat ini bertanya berapa jumlah pena di sana.',
		'madinah42'
	),
	question(
		'l1-when-train',
		'guided',
		'Kata tanya waktu',
		'مَتَى يَصِلُ الْقِطَارُ؟',
		'Apa yang ditanyakan?',
		['Waktu', 'Tempat', 'Pemilik'],
		0,
		'مَتَى berarti “kapan”. يَصِلُ berarti “tiba”. Kalimat ini bertanya kapan kereta tiba.',
		'madinah42'
	),
	question(
		'l1-why-study',
		'guided',
		'Kata tanya sebab',
		'لِمَاذَا تَدْرُسُ؟',
		'Apa yang ditanyakan?',
		['Jumlah', 'Sebab', 'Cara'],
		1,
		'لِمَاذَا berarti “mengapa”. تَدْرُسُ berarti “kamu belajar”. Kalimat ini bertanya alasan belajar.',
		'madinah41'
	),
	question(
		'l1-whose-house',
		'guided',
		'Kata tanya pemilik',
		'لِمَنْ هَذَا الْبَيْتُ؟',
		'Apa yang ditanyakan?',
		['Tempat', 'Waktu', 'Pemilik'],
		2,
		'لِ berarti “untuk” atau “milik”, dan مَنْ berarti “siapa”. لِمَنْ berarti “milik siapa”.',
		'wiktionaryLiman'
	),
	question(
		'l1-how-food',
		'guided',
		'Kata tanya keadaan',
		'كَيْفَ الطَّعَامُ؟',
		'Apa yang ditanyakan?',
		['Keadaan', 'Jumlah', 'Waktu'],
		0,
		'كَيْفَ berarti “bagaimana”. Kalimat ini bertanya bagaimana keadaan makanan itu.',
		'madinah42'
	),
	question(
		'l1-where-from-student',
		'transfer',
		'Pilih jawaban yang cocok',
		'مِنْ أَيْنَ الطَّالِبُ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Pukul tujuh', 'Dari kota besar', 'Ada tiga'],
		1,
		'Pertanyaan ini meminta asal siswa itu, jadi jawaban yang menyebut tempat asal yang cocok.',
		'madinah42',
		'wiktionaryAyna'
	),
	question(
		'l1-when-appointment',
		'transfer',
		'Pilih jawaban yang cocok',
		'مَتَى الْمَوْعِدُ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Di rumah', 'Milik Ali', 'Besok pagi'],
		2,
		'مَتَى meminta waktu, jadi jawaban yang menyebut waktu yang cocok. الْمَوْعِدُ berarti “janji” atau “jadwal”.',
		'madinah42'
	),
	question(
		'l1-whose-pen',
		'transfer',
		'Pilih jawaban yang cocok',
		'لِمَنْ هَذَا الْقَلَمُ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Milik Fatimah', 'Ada lima', 'Di sekolah'],
		0,
		'لِمَنْ meminta nama pemilik, jadi jawaban “milik Fatimah” yang cocok.',
		'wiktionaryLiman'
	),
	question(
		'l1-what-drink',
		'transfer',
		'Pilih jawaban yang cocok',
		'مَاذَا تَشْرَبُ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Di dapur', 'Air putih', 'Kemarin'],
		1,
		'مَاذَا berarti “apa” dan dipakai bersama kata kerja. تَشْرَبُ berarti “kamu minum”. Jawabannya berupa benda yang diminum.',
		'madinah41'
	),
	question(
		'l1-where-live',
		'transfer',
		'Pilih jawaban yang cocok',
		'أَيْنَ تَسْكُنُ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Seorang guru', 'Dua kali', 'Di kota kecil'],
		2,
		'أَيْنَ meminta tempat. تَسْكُنُ berarti “kamu tinggal”. Jawabannya menyebut tempat tinggal.',
		'madinah42',
		'wiktionaryAyna'
	),
	question(
		'l1-how-weather',
		'transfer',
		'Pilih jawaban yang cocok',
		'كَيْفَ الْجَوُّ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['Cuacanya dingin', 'Dua jam', 'Di kantor'],
		0,
		'كَيْفَ meminta keadaan. الْجَوُّ berarti “cuaca”. Jawaban yang menyebut keadaan cuaca yang cocok.',
		'madinah42'
	),
	question(
		'l1-far-mosque',
		'transfer',
		'Kata tunjuk jauh',
		'ذَلِكَ مَسْجِدٌ.',
		'Apa terjemahan yang tepat?',
		['Ini sebuah masjid.', 'Itu sebuah masjid.', 'Di mana masjid?'],
		1,
		'ذَلِكَ menunjuk benda yang jauh, seperti هَذَا menunjuk benda yang dekat. Jadi artinya “Itu sebuah masjid”.',
		'madinah2'
	),
	question(
		'l1-far-car',
		'transfer',
		'Kata tunjuk jauh untuk benda feminin',
		'تِلْكَ سَيَّارَةٌ.',
		'Apa terjemahan yang tepat?',
		['Ini sebuah mobil.', 'Mobil siapa?', 'Itu sebuah mobil.'],
		2,
		'تِلْكَ adalah kata tunjuk jauh untuk benda feminin. سَيَّارَةٌ berarti “mobil”. Jadi artinya “Itu sebuah mobil”.',
		'madinah7'
	),
	question(
		'l1-chair-bed',
		'transfer',
		'Dekat dan jauh dalam satu kalimat',
		'هَذَا كُرْسِيٌّ وَذَلِكَ سَرِيرٌ.',
		'Benda mana yang jauh dari penutur?',
		['Tempat tidur', 'Kursi', 'Keduanya dekat'],
		0,
		'هَذَا menunjuk benda dekat (كُرْسِيٌّ, kursi). ذَلِكَ menunjuk benda jauh (سَرِيرٌ, tempat tidur).',
		'madinah2'
	)
];

export const kataTanyaLesson: Lesson = {
	track: 'belajar',
	level: 'Dasar',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-l1-01',
	slug: 'kata-tanya-dan-tunjuk-jauh',
	title: 'Tanya di mana, berapa, kapan dan mengapa',
	minutes: 9,
	competencies: ['CB-25'],
	goal: 'Pilih kata tanya untuk tempat, asal, jumlah, waktu, sebab dan pemilik, lalu bedakan kata tunjuk dekat dan jauh.',
	references: [
		{
			label: sources.madinah41.label,
			href: sources.madinah41.href
		},
		{
			label: sources.madinah42.label,
			href: sources.madinah42.href
		},
		{ label: sources.madinah2.label, href: sources.madinah2.href },
		{ label: sources.madinah7.label, href: sources.madinah7.href },
		{ label: sources.wiktionaryAyna.label, href: sources.wiktionaryAyna.href },
		{ label: sources.wiktionaryLiman.label, href: sources.wiktionaryLiman.href }
	],
	selfChecks: [
		{ id: 'l1-ask-origin', exerciseIndex: 1, competencyIds: ['CB-25'], skill: 'meaning' },
		{ id: 'l1-ask-owner', exerciseIndex: 3, competencyIds: ['CB-25'], skill: 'meaning' }
	],
	intro:
		'Di stasiun, di sekolah atau di rumah, pertanyaan sehari-hari tidak hanya “apa” dan “siapa”. Anda ingin tahu di mana sesuatu berada, kapan acara dimulai, atau berapa jumlahnya. Dalam bahasa Arab, kata tanya hampir selalu berada di awal kalimat, jadi mudah dicari.',
	examples: [
		{
			arabic: 'أَيْنَ الْمَدْرَسَةُ؟',
			meaning: 'Di mana sekolah itu?',
			note: 'أَيْنَ menanyakan tempat. Setelah kata tanya, sebut benda yang dicari. Jawabannya bisa menyebut tempat, misalnya هُنَاكَ (“di sana”).'
		},
		{
			arabic: 'مِنْ أَيْنَ أَنْتَ؟',
			meaning: 'Kamu (laki-laki) dari mana?',
			note: 'Kata depan مِنْ (“dari”) berada di depan أَيْنَ. Untuk perempuan, أَنْتَ menjadi أَنْتِ.'
		},
		{
			arabic: 'كَمْ كِتَابًا هُنَاكَ؟',
			meaning: 'Ada berapa buku di sana?',
			note: 'كَمْ menanyakan jumlah. Bila كَمْ menanyakan jumlah benda yang dapat dihitung, bendanya berakhiran tanwin fathah (كِتَابًا). Untuk umur, harga dan jam, bendanya tidak begitu (misalnya كَمْ عُمْرُكَ؟ dan كَمِ السَّاعَةُ؟). Aturan ini dibahas di pelajaran lanjut; di sini cukup dikenali.'
		},
		{
			arabic: 'مَتَى يَصِلُ الْقِطَارُ؟',
			meaning: 'Kapan kereta tiba?',
			note: 'مَتَى menanyakan waktu. Kata kerja يَصِلُ berarti “tiba”.'
		},
		{
			arabic: 'لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟',
			meaning: 'Mengapa kamu belajar bahasa Arab?',
			note: 'لِمَاذَا menanyakan sebab. Sebagian ahli nahwu memandangnya sebagai لِ ditambah مَاذَا; untuk pembaca baru cukup dikenali sebagai satu kata tanya.'
		},
		{
			arabic: 'مَاذَا تَقْرَأُ؟',
			meaning: 'Kamu membaca apa?',
			note: 'مَاذَا berarti “apa” dan biasanya dipakai bersama kata kerja. Untuk benda yang ditunjuk, pakai مَا هَذَا؟.'
		},
		{
			arabic: 'لِمَنْ هَذَا الْقَلَمُ؟',
			meaning: 'Pena ini milik siapa?',
			note: 'لِ berarti “untuk” atau “milik”. Digabung dengan مَنْ (“siapa”) menjadi لِمَنْ, “milik siapa”. Jawabannya: هَذَا الْقَلَمُ لِعَلِيٍّ (“Pena ini milik Ali”).'
		},
		{
			arabic: 'هَذَا قَلَمٌ وَذَلِكَ دَفْتَرٌ.',
			meaning: 'Ini pena dan itu buku catatan.',
			note: 'هَذَا menunjuk benda yang dekat. ذَلِكَ menunjuk benda yang jauh dari penutur.'
		},
		{
			arabic: 'مَا تِلْكَ؟',
			meaning: 'Itu apa?',
			note: 'تِلْكَ adalah kata tunjuk jauh untuk benda feminin. Jawabannya, misalnya: تِلْكَ سَيَّارَةٌ (“Itu sebuah mobil”).'
		}
	],
	patterns: [
		'Letakkan kata tanya di awal kalimat. Sesudahnya datang benda atau kata kerja yang ditanyakan, seperti أَيْنَ الْكِتَابُ؟ dan مَتَى يَصِلُ الْقِطَارُ؟.',
		'مِنْ أَيْنَ menanyakan asal, لِمَنْ menanyakan pemilik, dan لِمَاذَا menanyakan sebab. Ketiganya berawal dari kata depan (مِنْ atau لِ) yang berada di depan kata tanya.',
		'ذَلِكَ menunjuk benda jauh yang maskulin, sama seperti هَذَا untuk benda dekat. تِلْكَ dipakai untuk benda jauh yang feminin. Pasangan dekat untuk benda feminin dipelajari di pelajaran kata tunjuk feminin.'
	],
	exercises: [
		{
			arabic: 'أَيْنَ الْقِطَارُ؟',
			prompt: 'Apa yang ditanyakan, dan jawaban seperti apa yang cocok?',
			answer:
				'Tempat. أَيْنَ berarti “di mana”, jadi jawabannya menyebut lokasi, misalnya الْقِطَارُ هُنَاكَ. (“Kereta ada di sana.”)'
		},
		{
			arabic: 'هُوَ مِنَ الْمَدِينَةِ.',
			prompt: 'Jawaban ini berarti “Dia dari kota itu”. Tulis pertanyaan yang cocok.',
			answer: 'مِنْ أَيْنَ هُوَ؟ (“Dia dari mana?”) مِنْ ditambah أَيْنَ menanyakan asal.'
		},
		{
			arabic: 'كَمْ كِتَابًا هُنَاكَ؟',
			prompt: 'Mana jawaban yang cocok: “Ada tiga buku” atau “Bukunya baru”?',
			answer: '“Ada tiga buku.” كَمْ meminta jumlah, bukan keadaan benda.'
		},
		{
			arabic: 'لِمَنْ هَذَا الْقَلَمُ؟',
			prompt: 'Jawab dengan “Pena ini milik guru”. Guru: الْمُدَرِّسُ.',
			answer:
				'هَذَا الْقَلَمُ لِلْمُدَرِّسِ. (“Pena ini milik guru.”) لِ ditambah الْ menjadi لِلْ: alif pada الْ hilang, dan akhiran kata bendanya menjadi kasrah.'
		},
		{
			arabic: 'هَذَا قَلَمٌ وَذَلِكَ دَفْتَرٌ.',
			prompt: 'Benda mana yang jauh dari penutur?',
			answer: 'دَفْتَرٌ (buku catatan), karena ذَلِكَ menunjuk benda yang jauh.'
		}
	],
	meaningPractice: kataTanyaMeaningQuestions,
	related: [{ label: 'Rujukan kata tanya', path: 'rujukan/kata-tanya/#kata-tanya' }]
};
