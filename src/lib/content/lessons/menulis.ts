import type { Lesson, MeaningPractice, MeaningQuestion, WritingTask } from './types.js';

// KB-06 · latihan menulis pendek dalam bahasa Arab (CB-33), Tahap 5.
// The summary, descriptive and narrative tasks follow the writing targets recorded in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (4.5 no. 9). Every Arabic
// sentence below (source texts, model answers, frames, questions) is written by the project
// from words and constructions already taught on the site; nothing is copied from a book.
// The model answers are one possible answer each, not the only correct one.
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
		label:
			'Riset kurikulum · menulis dalam bahasa Arab: ringkasan, paragraf deskriptif dan naratif (4.5 no. 9)',
		href: researchHref,
		usageType: 'independent-original'
	},
	dhahaba: wiktionary('ذَهَبَ', 'ذهب'),
	ishtara: wiktionary('اِشْتَرَى', 'اشترى'),
	raja: wiktionary('رَجَعَ', 'رجع'),
	qaraa: wiktionary('قَرَأَ', 'قرأ'),
	kataba: wiktionary('كَتَبَ', 'كتب'),
	thumma: wiktionary('ثُمَّ', 'ثم'),
	suq: wiktionary('سُوق', 'سوق'),
	madrasah: wiktionary('مَدْرَسَة', 'مدرسة'),
	maktabah: wiktionary('مَكْتَبَة', 'مكتبة'),
	wajib: wiktionary('وَاجِب', 'واجب'),
	mujtahid: wiktionary('مُجْتَهِد', 'مجتهد')
} as const;

type SourceKey = keyof typeof sources;
const pick = (...keys: readonly [SourceKey, ...SourceKey[]]) => keys.map((key) => sources[key]);

const rubric = (prefix: string, own: { id: string; text: string }) =>
	[
		{
			id: `${prefix}-isi-pokok`,
			text: 'Tulisan saya memuat semua hal pokok dari bahan tugas dan tidak menambah hal yang tidak ada di dalamnya.'
		},
		own,
		{
			id: `${prefix}-kalimat-lengkap`,
			text: 'Setiap kalimat saya lengkap: ada fi‘il dan fā‘il, atau mubtada’ dan khabar.'
		},
		{
			id: `${prefix}-kesesuaian`,
			text: 'Sifat, kata kerja dan kata ganti saya sesuai dengan yang diterangkan dalam gender dan jumlah.'
		}
	] as const;

export const writingTasks: readonly [WritingTask, ...WritingTask[]] = [
	{
		id: 'w5-ringkasan',
		kind: 'ringkasan',
		title: 'Ringkas sebuah teks pendek',
		prompt:
			'Baca teks Arab di bawah, lalu tulis ringkasannya dalam satu atau dua kalimat Arab. Ambil hanya kejadian pokok dan buang detail kecil.',
		source: {
			arabic:
				'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا. اِشْتَرَى كِتَابًا جَدِيدًا وَقَلَمًا. ثُمَّ رَجَعَ إِلَى الْبَيْتِ. قَرَأَ الْكِتَابَ فِي الْمَسَاءِ.',
			meaning:
				'Ahmad pergi ke pasar pada pagi hari. Ia membeli sebuah buku baru dan sebuah pena. Kemudian ia kembali ke rumah. Ia membaca buku itu pada sore hari.'
		},
		words: [
			{ arabic: 'ذَهَبَ', meaning: 'pergi' },
			{ arabic: 'اِشْتَرَى', meaning: 'membeli' },
			{ arabic: 'قَرَأَ', meaning: 'membaca' },
			{ arabic: 'قَرَأَهُ', meaning: 'ia membacanya (ـهُ berarti “-nya”)' },
			{ arabic: 'ثُمَّ', meaning: 'kemudian' },
			{ arabic: 'السُّوقُ', meaning: 'pasar' },
			{ arabic: 'الْمَسَاءُ', meaning: 'sore' },
			{ arabic: 'كِتَابٌ', meaning: 'buku' }
		],
		frames: [
			{ arabic: 'ذَهَبَ ... إِلَى ...', meaning: '... pergi ke ...' },
			{ arabic: '..., ثُمَّ ...', meaning: '..., kemudian ...' }
		],
		sample: {
			arabic: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ وَاشْتَرَى كِتَابًا، ثُمَّ قَرَأَهُ فِي الْمَسَاءِ.',
			meaning: 'Ahmad pergi ke pasar dan membeli sebuah buku, kemudian membacanya pada sore hari.',
			note: 'Contoh ini menyimpan tiga kejadian pokok (pergi, membeli buku, membaca) dan membuang pena, waktu pagi dan kepulangan ke rumah. Ringkasan lain yang menyimpan kejadian pokok yang sama juga benar.'
		},
		criteria: rubric('w5-ringkasan', {
			id: 'w5-ringkasan-ringkas',
			text: 'Ringkasan saya jauh lebih pendek daripada teksnya dan membuang detail kecil.'
		}),
		sources: pick('research', 'dhahaba', 'ishtara', 'raja', 'qaraa', 'thumma', 'suq')
	},
	{
		id: 'w5-deskriptif',
		kind: 'deskriptif',
		title: 'Gambarkan sebuah sekolah',
		prompt:
			'Tulis paragraf deskriptif tiga atau empat kalimat Arab tentang sekolah yang punya ciri berikut: besar, berada di kota, punya perpustakaan baru, dan murid laki-lakinya rajin.',
		words: [
			{ arabic: 'الْمَدْرَسَةُ', meaning: 'sekolah' },
			{ arabic: 'كَبِيرَةٌ', meaning: 'besar (perempuan)' },
			{ arabic: 'الْمَدِينَةُ', meaning: 'kota' },
			{ arabic: 'مَكْتَبَةٌ', meaning: 'perpustakaan' },
			{ arabic: 'جَدِيدَةٌ', meaning: 'baru (perempuan)' },
			{ arabic: 'الطَّالِبُ', meaning: 'murid itu (laki-laki)' },
			{ arabic: 'مُجْتَهِدٌ', meaning: 'rajin (laki-laki)' },
			{ arabic: 'وَهِيَ', meaning: 'dan ia (perempuan)' }
		],
		frames: [
			{ arabic: 'الْمَدْرَسَةُ ...', meaning: 'Sekolah itu ...' },
			{ arabic: 'فِي الْمَدْرَسَةِ ...', meaning: 'Di sekolah itu ada ...' },
			{ arabic: 'الطَّالِبُ ...', meaning: 'Murid itu ...' }
		],
		sample: {
			arabic: 'الْمَدْرَسَةُ كَبِيرَةٌ وَهِيَ فِي الْمَدِينَةِ. فِي الْمَدْرَسَةِ مَكْتَبَةٌ جَدِيدَةٌ. الطَّالِبُ مُجْتَهِدٌ.',
			meaning:
				'Sekolah itu besar dan berada di kota. Di sekolah itu ada perpustakaan baru. Murid itu rajin.',
			note: 'Tulisan deskriptif memakai kalimat nominal: kata yang diterangkan lebih dulu, lalu sifat atau keadaannya. Kata sifat كَبِيرَةٌ dan جَدِيدَةٌ feminin karena yang diterangkan feminin; مُجْتَهِدٌ maskulin tunggal karena الطَّالِبُ maskulin tunggal.'
		},
		criteria: rubric('w5-deskriptif', {
			id: 'w5-deskriptif-keadaan',
			text: 'Tulisan saya menggambarkan keadaan dan ciri, bukan menceritakan urutan kejadian.'
		}),
		sources: pick('research', 'madrasah', 'maktabah', 'mujtahid')
	},
	{
		id: 'w5-naratif',
		kind: 'naratif',
		title: 'Ceritakan kegiatan satu pagi',
		prompt:
			'Tulis paragraf naratif pendek berisi tiga kejadian berurutan: Fatimah pergi ke sekolah pada pagi hari, membaca pelajaran lalu menulis tugas, dan pulang ke rumah pada sore hari.',
		words: [
			{ arabic: 'فَاطِمَةُ', meaning: 'Fatimah (nama perempuan)' },
			{ arabic: 'ذَهَبَتْ', meaning: 'ia (perempuan) pergi' },
			{ arabic: 'قَرَأَتْ', meaning: 'ia (perempuan) membaca' },
			{ arabic: 'كَتَبَتْ', meaning: 'ia (perempuan) menulis' },
			{ arabic: 'رَجَعَتْ', meaning: 'ia (perempuan) kembali' },
			{ arabic: 'الْوَاجِبُ', meaning: 'tugas, pekerjaan rumah' },
			{ arabic: 'الدَّرْسُ', meaning: 'pelajaran' },
			{ arabic: 'الْمَدْرَسَةُ', meaning: 'sekolah' },
			{ arabic: 'الْبَيْتُ', meaning: 'rumah' },
			{ arabic: 'صَبَاحًا', meaning: 'pada pagi hari' },
			{ arabic: 'الْمَسَاءُ', meaning: 'sore' },
			{ arabic: 'ثُمَّ', meaning: 'kemudian' }
		],
		frames: [
			{ arabic: 'ذَهَبَتْ ... إِلَى ... صَبَاحًا', meaning: '... pergi ke ... pada pagi hari' },
			{ arabic: 'قَرَأَتِ ... ثُمَّ كَتَبَتِ ...', meaning: '... membaca ..., kemudian menulis ...' }
		],
		sample: {
			arabic: 'ذَهَبَتْ فَاطِمَةُ إِلَى الْمَدْرَسَةِ صَبَاحًا. قَرَأَتِ الدَّرْسَ ثُمَّ كَتَبَتِ الْوَاجِبَ. وَرَجَعَتْ إِلَى الْبَيْتِ فِي الْمَسَاءِ.',
			meaning:
				'Fatimah pergi ke sekolah pada pagi hari. Ia membaca pelajaran, kemudian menulis tugas. Dan ia kembali ke rumah pada sore hari.',
			note: 'Kata kerja lampau untuk pelaku perempuan berakhir تْ (ذَهَبَتْ). Sebelum kata berawalan الْ, akhiran itu diberi kasrah (قَرَأَتِ الدَّرْسَ) agar mudah dibaca. ثُمَّ dan وَ menyambung kejadian secara berurutan.'
		},
		criteria: rubric('w5-naratif', {
			id: 'w5-naratif-urutan',
			text: 'Kejadian dalam tulisan saya berurutan dan dihubungkan dengan penghubung seperti ثُمَّ atau وَ.'
		}),
		sources: pick('research', 'dhahaba', 'qaraa', 'kataba', 'raja', 'wajib', 'thumma')
	}
];

const writingQuestion = (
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
	sources: pick(...keys)
});

/** 6 distinct prompts: what a good summary, description and narration keep and connect. */
export const menulisMeaningQuestions: MeaningPractice = [
	writingQuestion(
		'w5-pick-summary',
		'guided',
		'Memilih ringkasan',
		'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا. اِشْتَرَى كِتَابًا جَدِيدًا وَقَلَمًا. ثُمَّ رَجَعَ إِلَى الْبَيْتِ. قَرَأَ الْكِتَابَ فِي الْمَسَاءِ.',
		'Ringkasan mana yang paling baik untuk teks ini?',
		[
			'رَجَعَ أَحْمَدُ إِلَى الْبَيْتِ.',
			'اِشْتَرَى أَحْمَدُ قَلَمًا وَكَتَبَ الدَّرْسَ.',
			'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ وَاشْتَرَى كِتَابًا، ثُمَّ قَرَأَهُ فِي الْمَسَاءِ.'
		],
		2,
		'Ringkasan terbaik memuat kejadian pokok teks dan tidak menambah hal baru. Pilihan pertama hanya memuat satu kejadian kecil, dan pilihan kedua menambah kejadian (menulis pelajaran) yang tidak ada di teks.',
		'research',
		'dhahaba',
		'ishtara'
	),
	writingQuestion(
		'w5-drop-detail',
		'guided',
		'Membuang detail kecil',
		'اِشْتَرَى كِتَابًا جَدِيدًا وَقَلَمًا.',
		'Dalam teks, buku itu dibaca pada akhir cerita, sedangkan pena tidak disebut lagi. Bagian mana dari kalimat ini yang paling aman dibuang dari ringkasan?',
		['Pembelian pena', 'Pembelian buku', 'Siapa yang membeli'],
		0,
		'Ringkasan menyimpan kejadian pokok. Buku dibaca kemudian, jadi pembeliannya penting; pena tidak muncul lagi, jadi pembeliannya detail kecil yang tidak mengubah inti teks.',
		'research',
		'ishtara'
	),
	writingQuestion(
		'w5-describe-state',
		'guided',
		'Mengenali tulisan deskriptif',
		'فِي الْمَدْرَسَةِ مَكْتَبَةٌ جَدِيدَةٌ.',
		'Kalimat ini menggambarkan apa?',
		['Kejadian berurutan', 'Keadaan sebuah tempat', 'Perintah'],
		1,
		'Kalimat ini menyebut apa yang ada di sekolah dan sifat benda itu, jadi menggambarkan keadaan. Tidak ada kata kerja yang menceritakan kejadian.',
		'madrasah',
		'maktabah'
	),
	writingQuestion(
		'w5-first-action',
		'guided',
		'Membaca urutan kejadian',
		'قَرَأَتِ الدَّرْسَ ثُمَّ كَتَبَتِ الْوَاجِبَ.',
		'Apa yang dilakukan lebih dulu?',
		['Menulis tugas', 'Membaca pelajaran', 'Pulang ke rumah'],
		1,
		'ثُمَّ berarti “kemudian”, jadi yang disebut sebelum ثُمَّ terjadi lebih dulu: قَرَأَتِ الدَّرْسَ (“ia membaca pelajaran”).',
		'thumma',
		'qaraa'
	),
	writingQuestion(
		'w5-t-feminine-verb',
		'transfer',
		'Memilih bentuk yang sesuai',
		'ذَهَبَتْ فَاطِمَةُ إِلَى الْمَدْرَسَةِ.',
		'Mengapa kata kerja ذَهَبَتْ berakhir تْ?',
		['Pelakunya perempuan', 'Pelakunya banyak orang', 'Kejadiannya sedang berlangsung'],
		0,
		'Kata kerja lampau berakhir تْ bila pelakunya perempuan tunggal. Di sini pelakunya فَاطِمَةُ.',
		'dhahaba'
	),
	writingQuestion(
		'w5-t-connector',
		'transfer',
		'Memilih penghubung',
		'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ ثُمَّ رَجَعَ إِلَى الْبَيْتِ.',
		'Kata mana yang menunjukkan bahwa dua kejadian ini berurutan?',
		['إِلَى', 'ثُمَّ', 'فِي'],
		1,
		'ثُمَّ berarti “kemudian” dan menyambung dua kejadian yang terjadi berurutan. إِلَى berarti “ke” dan فِي berarti “di”.',
		'thumma',
		'raja'
	)
];

export const menulisLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-w5-01',
	slug: 'menulis-ringkasan-dan-paragraf-pendek',
	title: 'Tulis ringkasan dan paragraf pendek',
	minutes: 20,
	competencies: ['CB-33'],
	goal: 'Tulis ringkasan, paragraf deskriptif dan paragraf naratif pendek dalam bahasa Arab, lalu nilai tulisan Anda per butir rubrik.',
	references: [
		{ label: sources.research.label, href: sources.research.href },
		{ label: sources.dhahaba.label, href: sources.dhahaba.href },
		{ label: sources.ishtara.label, href: sources.ishtara.href },
		{ label: sources.raja.label, href: sources.raja.href },
		{ label: sources.qaraa.label, href: sources.qaraa.href },
		{ label: sources.kataba.label, href: sources.kataba.href },
		{ label: sources.thumma.label, href: sources.thumma.href },
		{ label: sources.suq.label, href: sources.suq.href },
		{ label: sources.madrasah.label, href: sources.madrasah.href },
		{ label: sources.maktabah.label, href: sources.maktabah.href },
		{ label: sources.wajib.label, href: sources.wajib.href },
		{ label: sources.mujtahid.label, href: sources.mujtahid.href }
	],
	intro:
		'Sampai tahap ini Anda membaca dan memahami. Di sini Anda menulis: tiga tugas pendek yang memakai kalimat yang sudah Anda kenal. Anda menulis di kertas atau di kotak yang tidak menyimpan apa pun, membandingkannya dengan contoh, lalu menilai tulisan Anda butir demi butir. Contoh adalah satu kemungkinan jawaban, bukan satu-satunya yang benar.',
	examples: [
		{
			arabic: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ ثُمَّ رَجَعَ.',
			meaning: 'Ahmad pergi ke pasar, kemudian kembali.',
			note: 'ثُمَّ menyambung dua kejadian yang berurutan. Pelaku yang sama tidak perlu disebut dua kali.'
		},
		{
			arabic: 'الْمَدْرَسَةُ كَبِيرَةٌ.',
			meaning: 'Sekolah itu besar.',
			note: 'Tulisan deskriptif banyak memakai kalimat nominal: yang diterangkan lebih dulu, lalu sifatnya.'
		},
		{
			arabic: 'قَرَأَتِ الدَّرْسَ ثُمَّ كَتَبَتِ الْوَاجِبَ.',
			meaning: 'Ia membaca pelajaran, kemudian menulis tugas.',
			note: 'Untuk pelaku perempuan, kata kerja lampau berakhir تْ; sebelum الْ diberi kasrah (قَرَأَتِ الدَّرْسَ).'
		},
		{
			arabic: 'الْمَدْرَسَةُ كَبِيرَةٌ وَهِيَ فِي الْمَدِينَةِ.',
			meaning: 'Sekolah itu besar dan berada di kota.',
			note: 'وَهِيَ (“dan ia (perempuan)”) menyambung satu kalimat nominal dengan kalimat nominal berikutnya.'
		}
	],
	patterns: [
		'Ringkasan: simpan kejadian pokok, buang detail kecil, jangan menambah hal yang tidak ada di teks.',
		'Deskripsi: kalimat nominal; yang diterangkan lebih dulu, lalu sifat atau keadaannya. Sifat mengikuti gender dan jumlah yang diterangkan.',
		'Narasi: kata kerja lampau, disusun menurut urutan kejadian dan disambung dengan ثُمَّ atau وَ. Pelaku perempuan memakai kata kerja berakhir تْ.',
		'Sebelum selesai: periksa pelaku, gender, jumlah dan harakat. Nilai tulisan Anda per butir rubrik, bukan sebagai satu angka.'
	],
	exercises: writingTasks.map((task) => ({
		...(task.source ? { arabic: task.source.arabic } : {}),
		prompt: task.prompt,
		answer: `${task.sample.arabic} (“${task.sample.meaning}”) ${task.sample.note}`
	})),
	meaningPractice: menulisMeaningQuestions,
	writing: writingTasks,
	related: [{ label: 'Peta belajar: ringkasan dan gagasan utama', path: 'belajar/#step-u11-06' }]
};
