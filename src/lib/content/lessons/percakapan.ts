import type { Lesson, MeaningPractice, MeaningQuestion } from './types.js';

// KB-06 · cabang Percakapan (CB-20, CB-32). Text first, no audio.
// Topics and order follow the beginner textbooks recorded in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (2.4, 2.5, 4.5 no. 5):
// greetings and introductions first, then profession, hobby and asking for repetition.
// Every dialogue line, answer and question below is written by the project; the sources
// are cited for the sequence of topics, the form of the question words and word meanings
// only (ADR-004 D-9, D-10). Nothing is copied from a book or a course.
const researchHref =
	'https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md';

const wiktionary = (label: string, lemma: string) =>
	({
		label: `Wiktionary · ${label} (lema dan arti)`,
		href: `https://en.wiktionary.org/wiki/${lemma}`,
		usageType: 'independent-original'
	}) as const;

const sources = {
	research: {
		label: 'Riset kurikulum · urutan tema التعارف dan percakapan dasar (2.4, 2.5, 4.5 no. 5)',
		href: researchHref,
		usageType: 'independent-original'
	},
	madinah41: {
		label: 'Madinah Arabic · Kata tanya mā dan man (pelajaran 41)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-41/part-1',
		usageType: 'independent-original'
	},
	madinah42: {
		label: 'Madinah Arabic · Kata tanya ayna dan kayfa (pelajaran 42)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-42/part-1',
		usageType: 'independent-original'
	},
	libretextsIntro: {
		label: 'LibreTexts Arabic Level One · Dialog salam dan perkenalan (4.06)',
		href: 'https://human.libretexts.org/Bookshelves/Languages/Arabic/Arabic_Level_One/04%3A_Chapter_Four-_Introduce_Self/4.06%3A_Dialog_-_Greeting_and_Introduction',
		usageType: 'independent-original'
	},
	kalimahCenter: {
		label: 'Kalimah Center · ungkapan dan kalimat Arab untuk pemula (permintaan mengulang)',
		href: 'https://kalimah-center.com/learn-arabic-phrases-and-sentences/',
		usageType: 'independent-original'
	},
	arabicPod: {
		label: 'ArabicPod101 · ungkapan interaksi dasar (permintaan mengulang)',
		href: 'https://www.arabicpod101.com/lesson/top-arabic-words-review-3-basic-interactions',
		usageType: 'independent-original'
	},
	lingIntro: {
		label: 'Ling · cara memperkenalkan diri dalam bahasa Arab (nama, asal, hobi)',
		href: 'https://ling-app.com/ar/introduce-yourself-in-arabic/',
		usageType: 'independent-original'
	},
	kayfaHalik: wiktionary('كَيْفَ حَالُك', 'كيف_حالك'),
	pola9941: {
		label: 'Riset kurikulum · contoh pola CP 9941 Fase B (مِنْ أَيْنَ أَنْتِ؟ dan مَا مِهْنَتُكِ؟), 2.2',
		href: `${researchHref}#22-cp-bahasa-arab-per-fase`,
		usageType: 'independent-original'
	},
	tema183: {
		label:
			'Riset kurikulum · tema التعارف dan هوايتي pada buku KMA 183 kelas 1 dan tema المهنة dan الهواية di Fase D, 2.2 dan 2.4',
		href: `${researchHref}#24-mi-urutan-per-kelas`,
		usageType: 'independent-original'
	},
	salam: wiktionary('السَّلَامُ عَلَيْكُمْ', 'السلام_عليكم'),
	ahlan: wiktionary('أَهْلًا وَسَهْلًا', 'أهلا_وسهلا'),
	ism: wiktionary('اِسْم', 'اسم'),
	ayna: wiktionary('أَيْنَ', 'أين'),
	indonesia: wiktionary('إِنْدُونِيسِيَا', 'إندونيسيا'),
	saudi: wiktionary('السُّعُودِيَّة', 'السعودية'),
	maSalamah: wiktionary('مَعَ السَّلَامَةِ', 'مع_السلامة'),
	ilaLiqa: wiktionary('إِلَى اللِّقَاءِ', 'إلى_اللقاء'),
	mihnah: wiktionary('مِهْنَة', 'مهنة'),
	hiwayah: wiktionary('هِوَايَة', 'هواية'),
	tabib: wiktionary('طَبِيب', 'طبيب'),
	muhandis: wiktionary('مُهَنْدِس', 'مهندس'),
	sibahah: wiktionary('سِبَاحَة', 'سباحة'),
	ahabba: wiktionary('أَحَبَّ', 'أحب'),
	fahima: wiktionary('فَهِمَ', 'فهم'),
	aada: wiktionary('أَعَادَ', 'أعاد'),
	maana: wiktionary('مَعْنًى', 'معنى'),
	minFadlik: wiktionary('مِنْ فَضْلِكَ', 'من_فضلك'),
	marra: wiktionary('مَرَّة', 'مرة'),
	butaa: wiktionary('بُطْء', 'بطء'),
	takallama: wiktionary('تَكَلَّمَ', 'تكلم'),
	qala: wiktionary('قَالَ', 'قال'),
	shukran: wiktionary('شُكْرًا', 'شكرا'),
	afwan: wiktionary('عَفْوًا', 'عفوا'),
	riyadah: wiktionary('رِيَاضَة', 'رياضة'),
	maa: wiktionary('مَاء', 'ماء'),
	kalimah: wiktionary('كَلِمَة', 'كلمة')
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

/** 10 distinct prompts: guided reading of the dialogue lines, then new everyday transfer. */
export const berkenalanMeaningQuestions: MeaningPractice = [
	question(
		'k1-greeting-reply',
		'guided',
		'Salam dan balasannya',
		'السَّلَامُ عَلَيْكُمْ.',
		'Apa balasan yang lazim untuk salam ini?',
		['مَعَ السَّلَامَةِ.', 'وَعَلَيْكُمُ السَّلَامُ.', 'شُكْرًا.'],
		1,
		'Salam dibalas dengan وَعَلَيْكُمُ السَّلَامُ, “dan atas kalian juga keselamatan”. مَعَ السَّلَامَةِ dipakai saat berpisah, dan شُكْرًا untuk berterima kasih.',
		'salam',
		'maSalamah'
	),
	question(
		'k1-ask-name',
		'guided',
		'Menanyakan nama',
		'مَا اسْمُكَ؟',
		'Apa yang ditanyakan?',
		['Nama', 'Asal', 'Pekerjaan'],
		0,
		'مَا berarti “apa”, اِسْمٌ berarti “nama”, dan كَ di akhirnya berarti “-mu” untuk laki-laki. Jadi kalimat ini bertanya “Siapa namamu?”.',
		'ism',
		'madinah41',
		'libretextsIntro'
	),
	question(
		'k1-say-name',
		'guided',
		'Menyebut nama sendiri',
		'اِسْمِي يُوسُفُ.',
		'Apa yang dikatakan penutur?',
		['Menyebut namanya', 'Menyebut asalnya', 'Berpamitan'],
		0,
		'اِسْمِي berarti “namaku”; ـِي di akhirnya berarti “-ku”. يُوسُفُ adalah nama orang. Kalimat ini menyebut nama penuturnya.',
		'ism'
	),
	question(
		'k1-ask-origin',
		'guided',
		'Menanyakan asal',
		'مِنْ أَيْنَ أَنْتَ؟',
		'Apa yang ditanyakan?',
		['Waktu', 'Jumlah', 'Asal'],
		2,
		'مِنْ berarti “dari” dan أَيْنَ berarti “di mana”. Bersama-sama artinya “dari mana”, jadi kalimat ini bertanya asal. أَنْتَ berarti “kamu (laki-laki)”.',
		'madinah42',
		'ayna'
	),
	question(
		'k1-say-origin',
		'guided',
		'Menyebut asal',
		'أَنَا مِنْ إِنْدُونِيسِيَا.',
		'Apa arti kalimat ini?',
		['Saya dari Indonesia.', 'Dia dari Indonesia.', 'Saya di Indonesia.'],
		0,
		'أَنَا berarti “saya” dan مِنْ berarti “dari”. “Dia (laki-laki)” adalah هُوَ, dan “di” adalah فِي.',
		'indonesia',
		'madinah42'
	),
	question(
		'k1-t-reply-origin',
		'transfer',
		'Pilih jawaban yang cocok',
		'مِنْ أَيْنَ أَنْتِ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['إِلَى اللِّقَاءِ.', 'اِسْمِي فَاطِمَةُ.', 'أَنَا مِنَ السُّعُودِيَّةِ.'],
		2,
		'Pertanyaan ini meminta asal, jadi jawaban yang menyebut tempat asal yang cocok. أَنْتِ dengan kasrah berarti “kamu (perempuan)”. مِنَ adalah مِنْ yang bertemu الْ.',
		'saudi',
		'madinah42'
	),
	question(
		'k1-t-reply-name',
		'transfer',
		'Pilih jawaban yang cocok',
		'مَا اسْمُكِ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['أَنَا مِنَ الْمَدِينَةِ.', 'مَعَ السَّلَامَةِ.', 'اِسْمِي مَرْيَمُ.'],
		2,
		'Pertanyaan ini meminta nama, jadi jawabannya diawali اِسْمِي lalu nama. Kasrah pada كِ menunjukkan lawan bicara perempuan.',
		'ism',
		'madinah41',
		'libretextsIntro'
	),
	question(
		'k1-t-farewell',
		'transfer',
		'Memahami ungkapan',
		'مَعَ السَّلَامَةِ.',
		'Kapan ungkapan ini dipakai?',
		['Saat berpisah', 'Saat baru bertemu', 'Saat bertanya nama'],
		0,
		'مَعَ السَّلَامَةِ berarti “selamat jalan” atau “sampai jumpa”, dan dipakai saat berpisah. إِلَى اللِّقَاءِ juga dipakai saat berpisah, artinya “sampai bertemu lagi”.',
		'maSalamah',
		'ilaLiqa'
	),
	question(
		'k1-t-who-asked',
		'transfer',
		'Memahami lawan bicara',
		'كَيْفَ حَالُكِ؟',
		'Kepada siapa pertanyaan ini ditujukan?',
		['Kepada laki-laki', 'Kepada perempuan', 'Kepada banyak orang'],
		1,
		'Akhiran كِ (dengan kasrah) menunjuk perempuan. Untuk laki-laki akhirannya كَ (dengan fatḥah), seperti pada مَا اسْمُكَ؟. كَيْفَ حَالُكِ؟ berarti “Apa kabarmu?”.',
		'madinah42',
		'kayfaHalik'
	),
	question(
		'k1-t-welcome',
		'transfer',
		'Memahami ungkapan',
		'أَهْلًا وَسَهْلًا.',
		'Apa arti ungkapan ini?',
		['Selamat datang', 'Terima kasih', 'Sampai jumpa'],
		0,
		'أَهْلًا وَسَهْلًا dipakai untuk menyambut tamu atau membalas sapaan hangat. “Terima kasih” adalah شُكْرًا dan “sampai jumpa” adalah إِلَى اللِّقَاءِ.',
		'ahlan',
		'shukran'
	)
];

export const berkenalanLesson: Lesson = {
	track: 'belajar',
	level: 'Dasar',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-k1-01',
	slug: 'salam-dan-perkenalan',
	title: 'Salam, perkenalan dan asal',
	minutes: 10,
	competencies: ['CB-20'],
	goal: 'Pahami dan balas salam, tanyakan dan sebut nama, tanyakan dan sebut asal, lalu berpamitan dalam dialog pendek.',
	references: [
		{ label: sources.research.label, href: sources.research.href },
		{ label: sources.madinah41.label, href: sources.madinah41.href },
		{ label: sources.madinah42.label, href: sources.madinah42.href },
		{ label: sources.salam.label, href: sources.salam.href },
		{ label: sources.ahlan.label, href: sources.ahlan.href },
		{ label: sources.ism.label, href: sources.ism.href },
		{ label: sources.ayna.label, href: sources.ayna.href },
		{ label: sources.indonesia.label, href: sources.indonesia.href },
		{ label: sources.saudi.label, href: sources.saudi.href },
		{ label: sources.maSalamah.label, href: sources.maSalamah.href },
		{ label: sources.ilaLiqa.label, href: sources.ilaLiqa.href },
		{ label: sources.libretextsIntro.label, href: sources.libretextsIntro.href },
		{ label: sources.kayfaHalik.label, href: sources.kayfaHalik.href },
		{ label: sources.pola9941.label, href: sources.pola9941.href }
	],
	selfChecks: [
		{ id: 'k1-reply-greeting', exerciseIndex: 0, competencyIds: ['CB-20'], skill: 'meaning' },
		{ id: 'k1-introduce-yourself', exerciseIndex: 3, competencyIds: ['CB-20'], skill: 'meaning' }
	],
	intro:
		'Percakapan pertama hampir selalu sama: bertukar salam, menyebut nama, lalu menyebut asal. Dialog di bawah mempertemukan Ahmad dan Yusuf. Baca baris demi baris; yang perlu diingat hanya beberapa pola, bukan seluruh kalimatnya.',
	examples: [
		{
			arabic: 'السَّلَامُ عَلَيْكُمْ.',
			meaning: 'Semoga keselamatan atas kalian (salam).',
			note: 'Ahmad membuka dengan salam. Salam ini dipakai untuk satu orang maupun banyak orang.'
		},
		{
			arabic: 'وَعَلَيْكُمُ السَّلَامُ. أَهْلًا وَسَهْلًا.',
			meaning: 'Dan atas kalian juga keselamatan. Selamat datang.',
			note: 'Yusuf membalas salam, lalu menyambut Ahmad dengan أَهْلًا وَسَهْلًا.'
		},
		{
			arabic: 'مَا اسْمُكَ؟',
			meaning: 'Siapa namamu? (kepada laki-laki)',
			note: 'مَا berarti “apa” dan اِسْمٌ berarti “nama”. Akhiran كَ berarti “-mu” untuk laki-laki; untuk perempuan menjadi كِ, yaitu مَا اسْمُكِ؟.'
		},
		{
			arabic: 'اِسْمِي يُوسُفُ. وَمَا اسْمُكَ؟',
			meaning: 'Namaku Yusuf. Dan siapa namamu?',
			note: 'Akhiran ـِي pada اِسْمِي berarti “-ku”. Awalan وَ (“dan”) menyambung pertanyaan balik.'
		},
		{
			arabic: 'اِسْمِي أَحْمَدُ. مِنْ أَيْنَ أَنْتَ؟',
			meaning: 'Namaku Ahmad. Kamu dari mana?',
			note: 'مِنْ أَيْنَ menanyakan asal. Untuk perempuan: مِنْ أَيْنَ أَنْتِ؟.'
		},
		{
			arabic: 'أَنَا مِنْ إِنْدُونِيسِيَا. وَأَنْتَ؟',
			meaning: 'Saya dari Indonesia. Dan kamu?',
			note: 'Jawaban asal mengikuti pola أَنَا مِنْ + tempat. وَأَنْتَ؟ mengembalikan pertanyaan tanpa mengulang seluruh kalimat.'
		},
		{
			arabic: 'أَنَا مِنَ السُّعُودِيَّةِ.',
			meaning: 'Saya dari Arab Saudi.',
			note: 'مِنْ berubah bunyi menjadi مِنَ ketika bertemu kata berawalan الْ, dan kata sesudahnya berakhir kasrah.'
		},
		{
			arabic: 'إِلَى اللِّقَاءِ. مَعَ السَّلَامَةِ.',
			meaning: 'Sampai bertemu lagi. Selamat jalan.',
			note: 'Dua ungkapan perpisahan; keduanya lazim dipakai untuk mengakhiri percakapan.'
		}
	],
	patterns: [
		'Salam السَّلَامُ عَلَيْكُمْ dibalas وَعَلَيْكُمُ السَّلَامُ. Untuk menyambut tamu: أَهْلًا وَسَهْلًا.',
		'Menanyakan nama: مَا اسْمُكَ؟ (laki-laki) atau مَا اسْمُكِ؟ (perempuan). Menjawab: اِسْمِي + nama.',
		'Menanyakan asal: مِنْ أَيْنَ أَنْتَ؟ atau مِنْ أَيْنَ أَنْتِ؟. Menjawab: أَنَا مِنْ + tempat.',
		'Mengembalikan pertanyaan cukup dengan وَأَنْتَ؟ atau وَمَا اسْمُكَ؟.',
		'Berpamitan: إِلَى اللِّقَاءِ atau مَعَ السَّلَامَةِ.'
	],
	exercises: [
		{
			arabic: 'السَّلَامُ عَلَيْكُمْ.',
			prompt: 'Balas salam ini dalam bahasa Arab.',
			answer: 'وَعَلَيْكُمُ السَّلَامُ. Bila ingin menyambut, tambahkan أَهْلًا وَسَهْلًا.'
		},
		{
			arabic: 'مَا اسْمُكِ؟',
			prompt: 'Siapa yang ditanya, dan bagaimana menjawab dengan nama Maryam?',
			answer: 'Seorang perempuan, karena akhiran كِ. Jawaban: اِسْمِي مَرْيَمُ. (“Namaku Maryam.”)'
		},
		{
			arabic: 'مِنْ أَيْنَ أَنْتَ؟',
			prompt: 'Jawab bahwa Anda berasal dari sebuah kota. “Kota itu” adalah الْمَدِينَةُ.',
			answer:
				'Contoh: أَنَا مِنَ الْمَدِينَةِ. (“Saya dari kota itu.”) Pola أَنَا مِنْ + tempat tetap sama; مِنْ menjadi مِنَ karena bertemu الْ.'
		},
		{
			arabic: 'أَنَا مِنْ إِنْدُونِيسِيَا. وَأَنْتَ؟',
			prompt: 'Susun perkenalan singkat: sapa, sebut nama, sebut asal.',
			answer:
				'Contoh: السَّلَامُ عَلَيْكُمْ. اِسْمِي أَحْمَدُ. أَنَا مِنْ إِنْدُونِيسِيَا. وَأَنْتَ؟ Urutan sapa, nama, asal, lalu pertanyaan balik adalah pola yang paling sering dipakai.'
		},
		{
			arabic: 'مَعَ السَّلَامَةِ.',
			prompt: 'Kapan ungkapan ini dipakai dan apa padanannya?',
			answer: 'Saat berpisah. Padanannya إِلَى اللِّقَاءِ (“sampai bertemu lagi”).'
		}
	],
	meaningPractice: berkenalanMeaningQuestions,
	related: [
		{ label: 'Rujukan kata tanya', path: 'rujukan/kata-tanya/#kata-tanya' },
		{ label: 'Cari kosakata sapaan', path: 'kosakata/#msa' }
	]
};

/** 10 distinct prompts: guided reading of the dialogue, then new everyday transfer. */
export const kegiatanMeaningQuestions: MeaningPractice = [
	question(
		'k2-ask-job',
		'guided',
		'Menanyakan profesi',
		'مَا مِهْنَتُكَ؟',
		'Apa yang ditanyakan?',
		['Profesi', 'Hobi', 'Asal'],
		0,
		'مِهْنَةٌ berarti “profesi” dan ـُكَ berarti “-mu” untuk laki-laki. Jadi kalimat ini bertanya “Apa profesimu?”.',
		'mihnah',
		'madinah41',
		'pola9941'
	),
	question(
		'k2-say-job',
		'guided',
		'Menyebut profesi',
		'أَنَا طَبِيبٌ.',
		'Apa arti kalimat ini?',
		['Saya insinyur.', 'Saya dokter.', 'Dia dokter.'],
		1,
		'أَنَا berarti “saya” dan طَبِيبٌ berarti “dokter”. Kalimat nominal seperti ini tidak memakai kata “adalah”.',
		'tabib'
	),
	question(
		'k2-ask-hobby',
		'guided',
		'Menanyakan hobi',
		'مَا هِوَايَتُكَ؟',
		'Apa yang ditanyakan?',
		['Profesi', 'Nama', 'Hobi'],
		2,
		'هِوَايَةٌ berarti “hobi” dan ـُكَ berarti “-mu”. Jadi kalimat ini bertanya “Apa hobimu?”.',
		'hiwayah',
		'madinah41',
		'lingIntro',
		'tema183'
	),
	question(
		'k2-say-hobby',
		'guided',
		'Menyebut hobi',
		'هِوَايَتِي السِّبَاحَةُ.',
		'Apa hobi penutur?',
		['Renang', 'Membaca', 'Sepak bola'],
		0,
		'هِوَايَتِي berarti “hobiku” dan السِّبَاحَةُ berarti “renang”. Jadi kalimat ini berarti “Hobiku renang.”.',
		'hiwayah',
		'sibahah'
	),
	question(
		'k2-like',
		'guided',
		'Menyatakan suka',
		'أُحِبُّ السِّبَاحَةَ.',
		'Apa arti kalimat ini?',
		['Saya tidak suka renang.', 'Dia suka renang.', 'Saya suka renang.'],
		2,
		'أُحِبُّ adalah kata kerja yang berarti “saya suka”, dan السِّبَاحَةَ adalah objeknya, berakhir fatḥah. “Dia suka” adalah يُحِبُّ.',
		'ahabba',
		'sibahah'
	),
	question(
		'k2-t-dont-understand',
		'transfer',
		'Memahami ungkapan',
		'لَا أَفْهَمُ.',
		'Apa yang dikatakan penutur?',
		['Saya tidak mau.', 'Saya tidak mengerti.', 'Saya tidak tahu namamu.'],
		1,
		'لَا meniadakan kata kerja sesudahnya, dan أَفْهَمُ berarti “saya mengerti”. Jadi لَا أَفْهَمُ berarti “saya tidak mengerti”.',
		'fahima'
	),
	question(
		'k2-t-repeat',
		'transfer',
		'Memahami permintaan',
		'أَعِدْ، مِنْ فَضْلِكَ.',
		'Apa yang diminta?',
		['Mengulang', 'Berbicara pelan-pelan', 'Menjelaskan arti'],
		0,
		'أَعِدْ berarti “ulangi” dan مِنْ فَضْلِكَ berarti “tolong”. Permintaan ini ditujukan kepada laki-laki.',
		'aada',
		'minFadlik',
		'kalimahCenter'
	),
	question(
		'k2-t-meaning',
		'transfer',
		'Memahami permintaan',
		'مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟',
		'Apa yang diminta?',
		['Ejaan sebuah kata', 'Asal seseorang', 'Arti sebuah kata'],
		2,
		'مَا مَعْنَى berarti “apa arti” dan هَذِهِ الْكَلِمَةِ berarti “kata ini”. Pertanyaan ini meminta arti sebuah kata.',
		'maana',
		'kalimah'
	),
	question(
		'k2-t-slow',
		'transfer',
		'Memahami permintaan',
		'تَكَلَّمْ بِبُطْءٍ، مِنْ فَضْلِكَ.',
		'Apa yang diminta?',
		['Berbicara lebih keras', 'Berhenti berbicara', 'Berbicara pelan-pelan'],
		2,
		'تَكَلَّمْ berarti “bicaralah”, بِبُطْءٍ berarti “dengan pelan”, dan مِنْ فَضْلِكَ berarti “tolong”.',
		'takallama',
		'butaa',
		'minFadlik',
		'kalimahCenter'
	),
	question(
		'k2-t-reply-job',
		'transfer',
		'Pilih jawaban yang cocok',
		'مَا مِهْنَتُكِ؟',
		'Jawaban mana yang cocok untuk pertanyaan ini?',
		['هِوَايَتِي الرِّيَاضَةُ.', 'أَنَا مُهَنْدِسَةٌ.', 'أَنَا مِنَ السُّعُودِيَّةِ.'],
		1,
		'Pertanyaan ini meminta profesi seorang perempuan (akhiran كِ), jadi jawabannya menyebut profesi. مُهَنْدِسَةٌ adalah “insinyur perempuan”.',
		'mihnah',
		'muhandis',
		'pola9941'
	)
];

export const kegiatanLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-k2-01',
	slug: 'profesi-hobi-dan-meminta-pengulangan',
	title: 'Profesi, hobi dan meminta pengulangan',
	minutes: 10,
	competencies: ['CB-32'],
	goal: 'Tanyakan dan sebut profesi dan hobi, lalu minta lawan bicara mengulang, berbicara pelan-pelan atau menjelaskan arti sebuah kata.',
	references: [
		{ label: sources.research.label, href: sources.research.href },
		{ label: sources.madinah41.label, href: sources.madinah41.href },
		{ label: sources.mihnah.label, href: sources.mihnah.href },
		{ label: sources.hiwayah.label, href: sources.hiwayah.href },
		{ label: sources.tabib.label, href: sources.tabib.href },
		{ label: sources.muhandis.label, href: sources.muhandis.href },
		{ label: sources.sibahah.label, href: sources.sibahah.href },
		{ label: sources.ahabba.label, href: sources.ahabba.href },
		{ label: sources.fahima.label, href: sources.fahima.href },
		{ label: sources.aada.label, href: sources.aada.href },
		{ label: sources.maana.label, href: sources.maana.href },
		{ label: sources.minFadlik.label, href: sources.minFadlik.href },
		{ label: sources.riyadah.label, href: sources.riyadah.href },
		{ label: sources.maa.label, href: sources.maa.href },
		{ label: sources.kalimah.label, href: sources.kalimah.href },
		{ label: sources.qala.label, href: sources.qala.href },
		{ label: sources.shukran.label, href: sources.shukran.href },
		{ label: sources.afwan.label, href: sources.afwan.href },
		{ label: sources.kalimahCenter.label, href: sources.kalimahCenter.href },
		{ label: sources.arabicPod.label, href: sources.arabicPod.href },
		{ label: sources.lingIntro.label, href: sources.lingIntro.href },
		{ label: sources.pola9941.label, href: sources.pola9941.href },
		{ label: sources.tema183.label, href: sources.tema183.href }
	],
	selfChecks: [
		{ id: 'k2-state-hobby', exerciseIndex: 1, competencyIds: ['CB-32'], skill: 'meaning' },
		{ id: 'k2-ask-repeat', exerciseIndex: 2, competencyIds: ['CB-32'], skill: 'meaning' }
	],
	intro:
		'Sesudah berkenalan, percakapan biasanya berlanjut ke pekerjaan dan hobi. Di sini juga ada ungkapan yang paling berguna bagi pemula: meminta lawan bicara mengulang, berbicara lebih pelan atau menjelaskan arti sebuah kata. Ungkapan perintah di dalamnya dikenali sebagai satu kesatuan; aturannya dibahas di pelajaran perintah dan larangan.',
	examples: [
		{
			arabic: 'مَا مِهْنَتُكَ يَا أَحْمَدُ؟',
			meaning: 'Apa profesimu, Ahmad?',
			note: 'Yusuf bertanya. يَا memanggil nama orang, dan nama sesudahnya berakhir ḍammah. Untuk perempuan: مَا مِهْنَتُكِ؟.'
		},
		{
			arabic: 'أَنَا طَبِيبٌ. وَأَنْتَ؟',
			meaning: 'Saya dokter. Dan kamu?',
			note: 'Ahmad menjawab dengan أَنَا + profesi. Kalimat nominal ini tidak memakai kata “adalah”.'
		},
		{
			arabic: 'أَنَا مُهَنْدِسٌ. مَا هِوَايَتُكَ؟',
			meaning: 'Saya insinyur. Apa hobimu?',
			note: 'Yusuf menjawab, lalu menanyakan hobi dengan مَا هِوَايَتُكَ؟.'
		},
		{
			arabic: 'هِوَايَتِي السِّبَاحَةُ. أُحِبُّ السِّبَاحَةَ.',
			meaning: 'Hobiku renang. Saya suka renang.',
			note: 'هِوَايَتِي + kegiatan menyebut hobi. أُحِبُّ berarti “saya suka”; kegiatan yang disukai menjadi objek dan berakhir fatḥah.'
		},
		{
			arabic: 'لَا أَفْهَمُ. أَعِدْ، مِنْ فَضْلِكَ.',
			meaning: 'Saya tidak mengerti. Tolong ulangi.',
			note: 'Yusuf tidak menangkap kalimat tadi. أَعِدْ berarti “ulangi” dan ditujukan kepada laki-laki. Untuk perempuan: أَعِيدِي، مِنْ فَضْلِكِ.'
		},
		{
			arabic: 'مَا مَعْنَى السِّبَاحَةِ؟',
			meaning: 'Apa arti السِّبَاحَةُ?',
			note: 'Meminta arti sebuah kata: مَا مَعْنَى + kata.'
		},
		{
			arabic: 'السِّبَاحَةُ رِيَاضَةٌ فِي الْمَاءِ.',
			meaning: 'Renang adalah olahraga di air.',
			note: 'Ahmad menjelaskan dengan kalimat nominal pendek. Kata yang diterangkan memakai الْ, penjelasannya tidak.'
		},
		{
			arabic: 'شُكْرًا. عَفْوًا.',
			meaning: 'Terima kasih. Sama-sama.',
			note: 'Yusuf berterima kasih dan Ahmad membalas dengan عَفْوًا.'
		},
		{
			arabic: 'مَرَّةً أُخْرَى، مِنْ فَضْلِكَ.',
			meaning: 'Sekali lagi, tolong.',
			note: 'Cara lain meminta pengulangan, tanpa kata kerja.'
		},
		{
			arabic: 'تَكَلَّمْ بِبُطْءٍ، مِنْ فَضْلِكَ.',
			meaning: 'Tolong bicara pelan-pelan.',
			note: 'Dikenali sebagai satu ungkapan; بِبُطْءٍ berarti “dengan pelan”.'
		},
		{
			arabic: 'مَاذَا تَقُولُ؟',
			meaning: 'Kamu bilang apa?',
			note: 'Dipakai bila kalimat lawan bicara kurang jelas; تَقُولُ berarti “kamu berkata”. Bentuk ini untuk lawan bicara laki-laki; untuk perempuan: مَاذَا تَقُولِينَ؟.'
		}
	],
	patterns: [
		'Menanyakan profesi: مَا مِهْنَتُكَ؟ (laki-laki) atau مَا مِهْنَتُكِ؟ (perempuan). Menjawab: أَنَا + profesi, misalnya أَنَا طَبِيبٌ atau أَنَا مُهَنْدِسَةٌ.',
		'Menanyakan hobi: مَا هِوَايَتُكَ؟ Menjawab: هِوَايَتِي + kegiatan, atau أُحِبُّ + kegiatan.',
		'Tidak mengerti: لَا أَفْهَمُ. Meminta ulang: أَعِدْ، مِنْ فَضْلِكَ atau مَرَّةً أُخْرَى، مِنْ فَضْلِكَ. Meminta pelan: تَكَلَّمْ بِبُطْءٍ، مِنْ فَضْلِكَ.',
		'Meminta arti: مَا مَعْنَى + kata, atau مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟ untuk kata yang ditunjuk.'
	],
	exercises: [
		{
			arabic: 'مَا مِهْنَتُكَ؟',
			prompt: 'Jawab bahwa Anda seorang insinyur. “Insinyur” adalah مُهَنْدِسٌ.',
			answer: 'أَنَا مُهَنْدِسٌ. (“Saya insinyur.”) Untuk perempuan: أَنَا مُهَنْدِسَةٌ.'
		},
		{
			arabic: 'مَا هِوَايَتُكَ؟',
			prompt: 'Jawab bahwa hobi Anda renang.',
			answer: 'هِوَايَتِي السِّبَاحَةُ. Boleh ditambah أُحِبُّ السِّبَاحَةَ. (“Saya suka renang.”)'
		},
		{
			arabic: 'لَا أَفْهَمُ.',
			prompt: 'Sebut dua cara meminta lawan bicara mengulang.',
			answer: 'أَعِدْ، مِنْ فَضْلِكَ. atau مَرَّةً أُخْرَى، مِنْ فَضْلِكَ. Untuk lawan bicara perempuan: أَعِيدِي، مِنْ فَضْلِكِ.'
		},
		{
			arabic: 'مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟',
			prompt: 'Terjemahkan, lalu sebut kapan ungkapan ini dipakai.',
			answer: 'Apa arti kata ini? Dipakai ketika bertemu kata baru dalam percakapan.'
		},
		{
			arabic: 'تَكَلَّمْ بِبُطْءٍ، مِنْ فَضْلِكَ.',
			prompt: 'Apa artinya, dan apa yang membuat permintaan ini sopan?',
			answer: '“Tolong bicara pelan-pelan.” مِنْ فَضْلِكَ (“tolong”) membuat permintaan sopan.'
		}
	],
	meaningPractice: kegiatanMeaningQuestions,
	related: [
		{ label: 'Rujukan kata tanya', path: 'rujukan/kata-tanya/#kata-tanya' },
		{ label: 'Cari kosakata pekerjaan dan hobi', path: 'kosakata/#msa' }
	]
};
