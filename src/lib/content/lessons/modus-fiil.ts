import type { Lesson } from './types.js';
import {
	modusMeaningQuestions,
	modusSources as sources,
	perintahMeaningQuestions
} from './modus-fiil-questions.js';

// KB-05a · L4. Order and themes follow the sequence in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (3.2, 4.5 no. 6): command and
// prohibition first, then the mood of the muḍāri‘ after a particle, then maṣdar ṣarīḥ.
// Every sentence, exercise and question is written by the project. Madinah Arabic, Al-Ājurrūmiyyah,
// Wikipedia Arab and the Wiktionary conjugation tables are cited for sequence, terms and verb
// forms only (ADR-004 D-9, D-10). Each verb form is a cell of the recorded table; the unit test
// modus-fiil.spec.ts checks that. Status: draft, not reviewed by an ustadz.

const wiktionaryRefs = [
	sources.wiktKataba,
	sources.wiktJalasa,
	sources.wiktFataha,
	sources.wiktBana,
	sources.wiktBaa
].map(({ label, href }) => ({ label, href }));

export const perintahLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-m7-01',
	slug: 'perintah-dan-larangan',
	title: 'Perintah dan larangan',
	minutes: 10,
	competencies: ['CB-27'],
	goal: 'Kenali perintah (amr) untuk satu laki-laki, satu perempuan dan banyak orang, lalu bedakan larangan dengan لَا dari penafian biasa.',
	references: [
		{ label: sources.madinah40.label, href: sources.madinah40.href },
		{ label: sources.madinah36.label, href: sources.madinah36.href },
		{ label: sources.ajurrumiyyah.label, href: sources.ajurrumiyyah.href },
		...wiktionaryRefs
	],
	selfChecks: [
		{ id: 'm7-amr-self-ban', exerciseIndex: 1, competencyIds: ['CB-27'], skill: 'structure' },
		{ id: 'm7-amr-self-translate', exerciseIndex: 3, competencyIds: ['CB-27'], skill: 'meaning' }
	],
	intro:
		'Papan petunjuk, pesan singkat dan tugas di kelas sering berbentuk perintah: “Duduklah di sini”, “Jangan menulis di sini”. Bahasa Arab memakai fi‘il amr untuk perintah, dan لَا dengan muḍāri‘ untuk larangan. Bentuknya berubah menurut siapa yang diajak bicara: satu laki-laki, satu perempuan atau banyak orang. Pelajaran ini melatih membaca bentuk-bentuk itu; bentuk yang dipakai diambil dari tabel konjugasi Wiktionary yang dicatat proyek, bukan ditebak.',
	examples: [
		{
			arabic: 'اُكْتُبْ هُنَا.',
			meaning: 'Tulislah di sini. (kepada satu laki-laki)',
			note: 'اُكْتُبْ berakhir sukūn. Ia dibentuk dari muḍāri‘ تَكْتُبُ dengan membuang تَـ dan menambah hamzah waṣl berḍamma di awal.'
		},
		{
			arabic: 'اُكْتُبِي هُنَا.',
			meaning: 'Tulislah di sini. (kepada satu perempuan)',
			note: 'Untuk perempuan, nūn pada تَكْتُبِينَ gugur dan yā’ tetap: اُكْتُبِي.'
		},
		{
			arabic: 'اُكْتُبُوا هُنَا.',
			meaning: 'Tulislah di sini. (kepada banyak laki-laki)',
			note: 'Untuk banyak laki-laki, nūn pada تَكْتُبُونَ gugur dan wāw serta alif tetap: اُكْتُبُوا. Alif sesudah wāw hanya tulisan.'
		},
		{
			arabic: 'اِجْلِسْ هُنَا.',
			meaning: 'Duduklah di sini. (kepada satu laki-laki)',
			note: 'Hamzah waṣl di awal amr berkasrah pada اِجْلِسْ dan berḍamma pada اُكْتُبْ. Pada tabel yang dicatat proyek, hamzah itu ḍamma untuk يَكْتُبُ dan kasrah untuk يَجْلِسُ, يَفْتَحُ dan يَبْنِي.'
		},
		{
			arabic: 'اِفْتَحِي بَابًا.',
			meaning: 'Bukalah sebuah pintu. (kepada satu perempuan)',
			note: 'Yā’ di akhir اِفْتَحِي adalah ḍamīr pelaku untuk perempuan, bukan tanda perintah.'
		},
		{
			arabic: 'اِبْنِ بَيْتًا.',
			meaning: 'Bangunlah sebuah rumah. (kepada satu laki-laki)',
			note: 'يَبْنِي berakhir yā’. Pada amr untuk satu laki-laki yā’ itu gugur dan tersisa اِبْنِ. Madinah Arabic memberi pola yang sama pada اِمْشِ dan اِسْعَ.'
		},
		{
			arabic: 'بِعْ بَيْتًا.',
			meaning: 'Juallah sebuah rumah. (kepada satu laki-laki)',
			note: 'يَبِيعُ memuat yā’ di tengah, tetapi amr بِعْ tidak: tabel konjugasi hanya mencatat بِعْ.'
		},
		{
			arabic: 'لَا تَجْلِسْ هُنَا.',
			meaning: 'Jangan duduk di sini.',
			note: 'لَا larangan menjazmkan muḍāri‘: تَجْلِسُ menjadi تَجْلِسْ, berakhir sukūn.'
		},
		{
			arabic: 'لَا تَجْلِسِي هُنَا.',
			meaning: 'Jangan duduk di sini. (kepada satu perempuan)',
			note: 'Larangan untuk perempuan: nūn pada تَجْلِسِينَ gugur, jadi تَجْلِسِي.'
		},
		{
			arabic: 'لَا تَجْلِسُوا هُنَا.',
			meaning: 'Jangan duduk di sini. (kepada banyak laki-laki)',
			note: 'Larangan untuk banyak laki-laki: nūn pada تَجْلِسُونَ gugur, jadi تَجْلِسُوا.'
		},
		{
			arabic: 'لَا تَجْلِسُ هُنَا.',
			meaning: 'Kamu tidak duduk di sini. (penafian biasa)',
			note: 'Bedanya hanya satu harakat: تَجْلِسُ berakhir ḍamma, jadi masih marfū‘. Ini pernyataan, bukan larangan. تَجْلِسُ juga dapat berarti “dia (perempuan) duduk”; konteks menentukan.'
		}
	],
	patterns: [
		'Perintah untuk orang kedua dibentuk dari muḍāri‘ orang kedua. Untuk satu laki-laki akhirnya sukūn (اُكْتُبْ). Untuk satu perempuan akhirnya yā’ (اُكْتُبِي), dan untuk banyak laki-laki wāw dan alif (اُكْتُبُوا).',
		'Pada fi‘il yang berakhir huruf ‘illah (يَبْنِي) atau bertengah huruf ‘illah (يَبِيعُ), huruf itu tidak tampil pada amr untuk satu laki-laki: اِبْنِ dan بِعْ.',
		'Larangan: لَا + muḍāri‘ yang berakhir sukūn (لَا تَجْلِسْ). Penafian biasa: لَا + muḍāri‘ yang berakhir ḍamma (لَا تَجْلِسُ). Karena bedanya satu harakat, baca akhir kata dengan teliti.',
		'Larangan untuk perempuan dan banyak laki-laki memakai pola yang sama dengan perintah: nūn gugur (لَا تَجْلِسِي، لَا تَجْلِسُوا).'
	],
	exercises: [
		{
			arabic: 'اُكْتُبْ',
			prompt: 'Ubah menjadi perintah untuk satu perempuan.',
			answer: 'اُكْتُبِي. Tambahkan yā’ di akhir, seperti تَكْتُبِينَ yang kehilangan nūn.'
		},
		{
			arabic: 'لَا تَجْلِسُ هُنَا.',
			prompt: 'Larangan atau penafian biasa? Mengapa?',
			answer:
				'Penafian biasa: “kamu tidak duduk di sini”. تَجْلِسُ berakhir ḍamma. Larangan memakai تَجْلِسْ yang berakhir sukūn.'
		},
		{
			arabic: 'اِبْنِ بَيْتًا.',
			prompt: 'Dari muḍāri‘ apa amr ini dibentuk, dan apa yang gugur?',
			answer: 'Dari يَبْنِي. Yā’ akhir gugur, hamzah waṣl berkasrah ditambahkan, dan tersisa اِبْنِ.'
		},
		{
			arabic: 'لَا تَقْرَأْ كِتَابًا.',
			prompt: 'Terjemahkan kalimat ini.',
			answer: 'Jangan membaca sebuah buku. تَقْرَأْ berakhir sukūn setelah لَا larangan.'
		},
		{
			arabic: 'بِعْ بَيْتًا.',
			prompt: 'Kepada siapa perintah ini, dan apa yang tidak tampil dari يَبِيعُ?',
			answer: 'Kepada satu laki-laki. Yā’ tengah tidak tampil pada بِعْ.'
		}
	],
	meaningPractice: perintahMeaningQuestions,
	related: [
		{ label: 'Kaidah fi‘il amr', path: 'kaidah/kalimat/#amr' },
		{ label: 'Kaidah lā nāhiyah', path: 'kaidah/kalimat/#la-nahiyah' }
	]
};

export const modusLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-m7-02',
	slug: 'mudhari-setelah-partikel',
	title: 'Muḍāri‘ setelah lam, lan, an dan lām kay',
	minutes: 12,
	competencies: ['CB-28'],
	goal: 'Baca akhir muḍāri‘ setelah لَمْ, لَنْ, أَنْ dan lām kay, ikuti nūn yang gugur pada af‘āl khamsah, dan kenali أَنْ + fi‘il sebagai pengganti maṣdar.',
	references: [
		{ label: sources.madinah36.label, href: sources.madinah36.href },
		{ label: sources.madinah37.label, href: sources.madinah37.href },
		{ label: sources.ajurrumiyyah.label, href: sources.ajurrumiyyah.href },
		{ label: sources.masdarWiki.label, href: sources.masdarWiki.href },
		...wiktionaryRefs,
		{ label: sources.wiktQaraa.label, href: sources.wiktQaraa.href },
		{ label: sources.wiktWajada.label, href: sources.wiktWajada.href }
	],
	selfChecks: [
		{ id: 'm7-modus-self-lan', exerciseIndex: 0, competencyIds: ['CB-28'], skill: 'structure' },
		{ id: 'm7-modus-self-masdar', exerciseIndex: 4, competencyIds: ['CB-28'], skill: 'meaning' }
	],
	intro:
		'Pada kalimat verbal, huruf terakhir muḍāri‘ memberi tahu partikel apa yang mendahuluinya. Tanpa partikel, يَجْلِسُ berakhir ḍamma. Setelah لَنْ ia berakhir fatḥa (لَنْ يَجْلِسَ, “tidak akan duduk”), dan setelah لَمْ berakhir sukūn (لَمْ يَجْلِسْ, “tidak duduk (tadi)”). Pelajaran ini melatih membaca akhir itu, termasuk pada fi‘il yang kehilangan huruf ‘illah dan pada af‘āl khamsah yang kehilangan nūn. Bentuk fi‘il diambil dari tabel konjugasi Wiktionary yang dicatat proyek.',
	examples: [
		{
			arabic: 'هُوَ يَجْلِسُ هُنَا.',
			meaning: 'Dia duduk di sini.',
			note: 'Tanpa partikel, muḍāri‘ marfū‘: akhirnya ḍamma.'
		},
		{
			arabic: 'هُوَ لَنْ يَجْلِسَ هُنَا.',
			meaning: 'Dia tidak akan duduk di sini.',
			note: 'لَنْ menaṣabkan muḍāri‘: ḍamma berganti fatḥa, dan perbuatannya di masa depan.'
		},
		{
			arabic: 'هُوَ لَمْ يَجْلِسْ هُنَا.',
			meaning: 'Dia tidak duduk di sini (tadi).',
			note: 'لَمْ menjazmkan muḍāri‘: ḍamma berganti sukūn, dan perbuatannya di masa lampau.'
		},
		{
			arabic: 'لَنْ يَبِيعَ بَيْتًا.',
			meaning: 'Dia tidak akan menjual sebuah rumah.',
			note: 'Pada fi‘il ajwaf, yā’ tengah tetap tampil di naṣb: يَبِيعَ.'
		},
		{
			arabic: 'لَمْ يَبِعْ بَيْتًا.',
			meaning: 'Dia tidak menjual sebuah rumah.',
			note: 'Pada jazm, yā’ tengah tidak tampil lagi: يَبِعْ. Bandingkan dengan لَنْ يَبِيعَ.'
		},
		{
			arabic: 'لَنْ يَبْنِيَ بَيْتًا.',
			meaning: 'Dia tidak akan membangun sebuah rumah.',
			note: 'Pada fi‘il nāqiṣ, yā’ akhir tetap di naṣb dan berfatḥa: يَبْنِيَ.'
		},
		{
			arabic: 'لَمْ يَبْنِ بَيْتًا.',
			meaning: 'Dia tidak membangun sebuah rumah.',
			note: 'Pada jazm, yā’ akhir gugur dan kasra tersisa pada nūn: يَبْنِ.'
		},
		{
			arabic: 'جَلَسَ الطَّالِبُ لِيَقْرَأَ الْكِتَابَ.',
			meaning: 'Murid itu duduk untuk membaca buku itu.',
			note: 'لِ yang berarti “agar, untuk” (lām kay) menaṣabkan muḍāri‘: يَقْرَأُ menjadi يَقْرَأَ.'
		},
		{
			arabic: 'مِنَ الْمُفِيدِ أَنْ تَقْرَأَ.',
			meaning: 'Membaca itu bermanfaat. (Secara harfiah: bahwa kamu membaca itu bermanfaat.)',
			note: 'أَنْ juga menaṣabkan muḍāri‘: تَقْرَأُ menjadi تَقْرَأَ. أَنْ تَقْرَأَ dibaca seperti kata benda “membaca”.'
		},
		{
			arabic: 'الطُّلَّابُ يَكْتُبُونَ هُنَا.',
			meaning: 'Para murid menulis di sini.',
			note: 'يَكْتُبُونَ adalah salah satu af‘āl khamsah: tanda rafa‘-nya nūn di akhir.'
		},
		{
			arabic: 'الطُّلَّابُ لَنْ يَكْتُبُوا هُنَا.',
			meaning: 'Para murid tidak akan menulis di sini.',
			note: 'Setelah لَنْ nūn gugur: يَكْتُبُونَ menjadi يَكْتُبُوا. Tidak ada fatḥa di akhir.'
		},
		{
			arabic: 'الطُّلَّابُ لَمْ يَكْتُبُوا هُنَا.',
			meaning: 'Para murid tidak menulis di sini (tadi).',
			note: 'Setelah لَمْ nūn gugur dengan cara yang sama, sehingga bentuk naṣb dan jazm sama: يَكْتُبُوا.'
		},
		{
			arabic: 'الْقِرَاءَةُ مُفِيدَةٌ.',
			meaning: 'Membaca itu bermanfaat.',
			note: 'قِرَاءَةٌ adalah maṣdar ṣarīḥ dari قَرَأَ: satu kata benda biasa.'
		},
		{
			arabic: 'أَنْ تَقْرَأَ مُفِيدٌ.',
			meaning: 'Membaca itu bermanfaat. (Secara harfiah: bahwa kamu membaca itu bermanfaat.)',
			note: 'أَنْ تَقْرَأَ adalah maṣdar mu’awwal. Maknanya dekat dengan الْقِرَاءَةُ, tetapi susunannya masih أَنْ + fi‘il.'
		}
	],
	patterns: [
		'Muḍāri‘ marfū‘ bila tidak didahului partikel. Setelah لَنْ, أَنْ atau lām kay ia manṣūb: fatḥa di akhir. Setelah لَمْ ia majzūm: sukūn di akhir.',
		'Pada fi‘il mu‘tal, naṣb dan jazm tidak sama. Naṣb mempertahankan huruf ‘illah (لَنْ يَبِيعَ، لَنْ يَبْنِيَ); jazm menggugurkannya (لَمْ يَبِعْ، لَمْ يَبْنِ).',
		'Af‘āl khamsah (يَكْتُبَانِ، تَكْتُبَانِ، يَكْتُبُونَ، تَكْتُبُونَ، تَكْتُبِينَ) marfū‘ dengan nūn. Pada naṣb dan jazm nūn itu gugur: يَكْتُبُوا. Bentuk jamak feminin (يَكْتُبْنَ) bukan af‘āl khamsah dan nūn-nya tidak gugur.',
		'أَنْ + muḍāri‘ manṣūb dapat dibaca seperti maṣdar: أَنْ تَقْرَأَ ≈ الْقِرَاءَةُ. Keduanya bermakna dekat, tetapi أَنْ + fi‘il tetap memiliki pelaku dan objeknya sendiri.'
	],
	exercises: [
		{
			arabic: 'يَجْلِسُ',
			prompt: 'Bentuk manṣūb setelah لَنْ dan majzūm setelah لَمْ?',
			answer: 'لَنْ يَجْلِسَ (fatḥa) dan لَمْ يَجْلِسْ (sukūn).'
		},
		{
			arabic: 'لَمْ يَبْنِ بَيْتًا.',
			prompt: 'Apa yang terjadi pada yā’ akhir يَبْنِي, dan apa bedanya dengan لَنْ يَبْنِيَ؟',
			answer:
				'Setelah لَمْ yā’ gugur (يَبْنِ). Setelah لَنْ yā’ tetap dan berfatḥa (يَبْنِيَ). Jazm menggugurkan huruf ‘illah, naṣb mempertahankannya.'
		},
		{
			arabic: 'الطُّلَّابُ لَنْ يَكْتُبُوا هُنَا.',
			prompt: 'Mengapa tidak ada nūn pada يَكْتُبُوا, padahal bentuk marfū‘-nya يَكْتُبُونَ?',
			answer: 'Karena يَكْتُبُونَ adalah fi‘il khamsah, dan tanda naṣb-nya adalah pembuangan nūn.'
		},
		{
			arabic: 'جَلَسَ الطَّالِبُ لِيَقْرَأَ.',
			prompt: 'Apa arti لِ di sini, dan mengapa يَقْرَأَ berfatḥa?',
			answer: 'Lām kay: “untuk, agar”. Ia menaṣabkan muḍāri‘, jadi ḍamma pada يَقْرَأُ berganti fatḥa.'
		},
		{
			arabic: 'أَنْ تَقْرَأَ مُفِيدٌ.',
			prompt: 'Tulis kalimat dengan maṣdar ṣarīḥ yang bermakna dekat.',
			answer: 'الْقِرَاءَةُ مُفِيدَةٌ. Maṣdar ṣarīḥ قِرَاءَةٌ menggantikan أَنْ تَقْرَأَ.'
		}
	],
	meaningPractice: modusMeaningQuestions,
	related: [
		{ label: 'Kaidah لَمْ', path: 'kaidah/kalimat/#lam-majzum' },
		{ label: 'Kaidah لَنْ', path: 'kaidah/kalimat/#lan-mansub' },
		{ label: 'Kaidah al-af‘āl al-khamsah', path: 'kaidah/kalimat/#af-al-khamsah' },
		{ label: 'Kaidah maṣdar ṣarīḥ', path: 'kaidah/kalimat/#masdar-sarih' }
	]
};

export const modusFiilLessons: readonly Lesson[] = [perintahLesson, modusLesson];
