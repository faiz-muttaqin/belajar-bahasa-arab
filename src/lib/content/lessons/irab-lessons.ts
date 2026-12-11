import type { Lesson } from './types.js';
import {
	irabAnalysisSentences,
	irabMeaningQuestions,
	irabSources as sources,
	petaIrabMeaningQuestions
} from './irab-questions.js';

// KB-07b · L7. Order and terms follow the sequence in
// docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (3.2 row L7, 4.5 no. 8 and 11):
// first the map of what is marfū‘, manṣūb and majrūr, then i‘rab of new sentences with a reason for
// every sign. Every sentence, question and explanation is written by the project; Al-Ājurrūmiyyah
// and Madinah Arabic are cited for the lists, terms and rules only (ADR-004 D-9, D-10). The cited
// lists were read on 12 December 2026 on the Wikisource page. Status: draft, not reviewed by an
// ustadz. The sentence bank and its labels are checked by irab-lessons.spec.ts.

const references = [
	sources.ajurrumiyyah,
	sources.madinah59,
	sources.madinah60,
	sources.madinah61,
	sources.madinah64,
	sources.madinah66
].map(({ label, href }) => ({ label, href }));

export const petaIrabLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-i9-01',
	slug: 'peta-irab',
	title: 'Peta i‘rab: marfū‘āt, manṣūbāt, majrūrāt dan tawābi‘',
	minutes: 12,
	competencies: ['CB-40'],
	goal: 'Tempatkan sebuah kata benda dalam kalimat pada kelompoknya (marfū‘āt, manṣūbāt atau majrūrāt), dan kenali tābi‘ yang mengikuti kasus kata sebelumnya.',
	references,
	selfChecks: [
		{ id: 'i9-peta-self-group', exerciseIndex: 0, competencyIds: ['CB-40'], skill: 'structure' },
		{ id: 'i9-peta-self-tabi', exerciseIndex: 3, competencyIds: ['CB-40'], skill: 'structure' }
	],
	intro:
		'Pada kalimat Arab, akhir sebuah kata benda memberi tahu tugasnya. Al-Ājurrūmiyyah mengelompokkan kata benda menjadi marfū‘āt (tujuh jenis), manṣūbāt (daftar yang lebih panjang) dan makhfūḍāt atau majrūrāt (tiga jenis), ditambah empat tābi‘ yang mengikuti kata sebelumnya: na‘t, ‘aṭf, tawkīd dan badal. Pelajaran ini memakai peta itu sebagai pegangan. Peta rujukan lengkap dengan tautan ke setiap kaidah ada di halaman Peta i‘rab. Beberapa butir peta belum punya kaidah di situs ini, dan itu dinyatakan di sana.',
	examples: [
		{
			arabic: 'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
			meaning: 'Murid itu membaca buku itu di perpustakaan.',
			note: 'Tiga kelompok dalam satu kalimat: الطَّالِبُ fā‘il (marfū‘āt), الْكِتَابَ maf‘ūl bih (manṣūbāt), الْمَكْتَبَةِ majrūr oleh ḥarf jarr فِي (majrūrāt).'
		},
		{
			arabic: 'الْبَابُ كَبِيرٌ.',
			meaning: 'Pintu itu besar.',
			note: 'Mubtada’ dan khabar sama-sama marfū‘āt.'
		},
		{
			arabic: 'كَانَ الدَّرْسُ سَهْلًا.',
			meaning: 'Pelajaran itu dahulu mudah.',
			note: 'Setelah كَانَ, ism-nya tetap marfū‘ (الدَّرْسُ) dan khabar-nya manṣūb (سَهْلًا).'
		},
		{
			arabic: 'إِنَّ الْبَيْتَ كَبِيرٌ.',
			meaning: 'Sesungguhnya rumah itu besar.',
			note: 'Setelah إِنَّ keadaannya terbalik: ism-nya manṣūb (الْبَيْتَ), khabar-nya tetap marfū‘ (كَبِيرٌ).'
		},
		{
			arabic: 'لَا كِتَابَ فِي الْحَقِيبَةِ.',
			meaning: 'Tidak ada buku sama sekali di dalam tas.',
			note: 'Ism lā manṣūb tanpa tanwin: كِتَابَ.'
		},
		{
			arabic: 'كَتَبَ الطُّلَّابُ الدَّرْسَ إِلَّا طَالِبًا.',
			meaning: 'Para murid menulis pelajaran itu kecuali seorang murid.',
			note: 'Mustatsnā sesudah إِلَّا pada kalimat positif yang lengkap manṣūb: طَالِبًا.'
		},
		{
			arabic: 'جَاءَ الْمُعَلِّمُ فَرِحًا.',
			meaning: 'Guru itu datang dengan senang.',
			note: 'Ḥāl adalah isim nakirah manṣūb yang menjelaskan keadaan: فَرِحًا.'
		},
		{
			arabic: 'اشْتَرَيْتُ عِشْرِينَ قَلَمًا.',
			meaning: 'Saya membeli dua puluh pena.',
			note: 'Tamyīz manṣūb: قَلَمًا menjelaskan bilangan yang samar. عِشْرِينَ manṣūb dengan yā’ karena diperlakukan seperti jamak mudzakkar sālim (mulḥaq).'
		},
		{
			arabic: 'كَتَبَ الْمُعَلِّمُ دَرْسًا جَدِيدًا.',
			meaning: 'Guru itu menulis pelajaran yang baru.',
			note: 'Na‘t mengikuti man‘ūt: جَدِيدًا manṣūb mengikuti دَرْسًا.'
		},
		{
			arabic: 'قَرَأَ الطَّالِبُ الْكِتَابَ وَالدَّرْسَ.',
			meaning: 'Murid itu membaca buku dan pelajaran itu.',
			note: '‘Aṭf: الدَّرْسَ dihubungkan dengan وَ dan mengikuti kasus manṣūb dari الْكِتَابَ.'
		},
		{
			arabic: 'كَتَبَ أَبُو الطَّالِبِ دَرْسًا.',
			meaning: 'Ayah murid itu menulis sebuah pelajaran.',
			note: 'أَبُو adalah salah satu al-asmā’ al-khamsa: marfū‘ dengan wāw, bukan ḍamma.'
		}
	],
	patterns: [
		'Marfū‘āt menurut Al-Ājurrūmiyyah ada tujuh: fā‘il, nā’ib al-fā‘il, mubtada’, khabar, ism kāna dan saudaranya, khabar inna dan saudaranya, serta tābi‘ dari yang marfū‘. Tanda dasarnya ḍamma.',
		'Manṣūbāt menurut daftar yang sama mencakup maf‘ūl bih, maṣdar, ẓarf zamān dan ẓarf makān, ḥāl, tamyīz, mustatsnā, ism lā, munādā, khabar kāna, ism inna, maf‘ūl min ajlih, maf‘ūl ma‘ah, dan tābi‘ dari yang manṣūb. Tanda dasarnya fatḥa.',
		'Majrūrāt ada tiga: yang dijarrkan ḥarf jarr, yang dijarrkan iḍāfah (muḍāf ilaih), dan tābi‘ dari yang majrūr. Tanda dasarnya kasra.',
		'Tābi‘ ada empat: na‘t, ‘aṭf, tawkīd dan badal. Tābi‘ tidak punya kasus sendiri; ia mengikuti kasus kata sebelumnya (marfū‘, manṣūb atau majrūr). Menurut Al-Ājurrūmiyyah (bāb at-tawkīd), tawkīd adalah tābi‘ yang mengikuti kata yang ditegaskan dalam rafa‘, naṣb, jarr, ma‘rifah dan nakirah-nya. Situs ini belum punya kaidah atau contoh untuk tawkīd dan badal.',
		'Tanda dasar tidak selalu tampak. Al-asmā’ al-khamsa (Al-Ājurrūmiyyah menyebut enam isim, dengan هَنٌ), mutsanna dan jamak mudzakkar sālim memakai wāw, alif atau yā’; isim yang tidak menerima tanwin dan isim maqṣūr atau manqūṣ punya aturan sendiri. Aturan itu ada di kaidah G-03.'
	],
	exercises: [
		{
			arabic: 'جَلَسَ الطَّالِبُ فِي الْبَيْتِ.',
			prompt: 'Masukkan الطَّالِبُ dan الْبَيْتِ ke kelompok peta i‘rab.',
			answer: 'الطَّالِبُ marfū‘āt (fā‘il). الْبَيْتِ majrūrāt (majrūr oleh ḥarf jarr فِي).'
		},
		{
			arabic: 'لَا قَلَمَ فِي الْبَيْتِ.',
			prompt: 'Termasuk kelompok apa قَلَمَ, dan mengapa tidak bertanwin?',
			answer:
				'Manṣūbāt: ia ism lā. Ism lā nakirah manṣūb tanpa tanwin (fatḥa saja), seperti pada لَا قَلَمَ.'
		},
		{
			arabic: 'كَانَ الْبَابُ مَفْتُوحًا.',
			prompt: 'Mana yang marfū‘ dan mana yang manṣūb, dan apa sebabnya?',
			answer:
				'الْبَابُ marfū‘ karena ism kāna tetap marfū‘. مَفْتُوحًا manṣūb karena khabar kāna menjadi manṣūb.'
		},
		{
			arabic: 'قَرَأَ الطَّالِبُ الْكِتَابَ وَالدَّرْسَ.',
			prompt: 'Apa jenis tābi‘ الدَّرْسَ dan mengapa manṣūb?',
			answer: '‘Aṭf (ma‘ṭūf): dihubungkan dengan وَ ke الْكِتَابَ, sehingga mengikuti kasus manṣūb-nya.'
		},
		{
			arabic: 'كَتَبَ أَبُو الطَّالِبِ دَرْسًا.',
			prompt: 'Apa tanda rafa‘ pada أَبُو dan apa i‘rab الطَّالِبِ?',
			answer:
				'Tanda rafa‘ أَبُو adalah wāw (al-asmā’ al-khamsa). الطَّالِبِ majrūr (kasra) sebagai muḍāf ilaih.'
		}
	],
	meaningPractice: petaIrabMeaningQuestions,
	related: [
		{ label: 'Peta i‘rab (rujukan)', path: 'kaidah/peta-irab/#peta-irab' },
		{ label: 'Kāna dan inna', path: 'kaidah/kalimat/#nawasikh' },
		{ label: 'Tamyīz, ḥāl dan istitsnā’', path: 'kaidah/klausa/#adjuncts' }
	]
};

export const irabDenganAlasanLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-i9-02',
	slug: 'irab-dengan-alasan',
	title: 'I‘rab kalimat baru dengan alasan',
	minutes: 14,
	competencies: ['CB-41'],
	goal: 'Sebut kasus sebuah kata dalam kalimat baru, tanda akhirnya dan alasannya, kata demi kata, tanpa menebak dari harakat saja.',
	references,
	selfChecks: [
		{ id: 'i9-irab-self-reason', exerciseIndex: 1, competencyIds: ['CB-41'], skill: 'structure' },
		{ id: 'i9-irab-self-order', exerciseIndex: 3, competencyIds: ['CB-41'], skill: 'structure' }
	],
	intro:
		'Menyebut i‘rab bukan menghafal harakat. Tanda di akhir kata adalah akibat dari kedudukan kata, dan kedudukan itu ditentukan oleh kata lain di kalimat: fi‘il, ḥarf jarr, kāna, inna, lā, إِلَّا atau iḍāfah. Pelajaran ini melatih cara yang sama untuk setiap kata: tentukan jenis katanya, kedudukannya, statusnya (marfū‘, manṣūb, majrūr atau, pada muḍāri‘, majzūm), tanda akhirnya, lalu alasannya. Enam kalimat dibedah kata demi kata di bagian bedah per kata.',
	examples: [
		{
			arabic: 'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
			meaning: 'Murid itu membaca buku itu di perpustakaan.',
			note: 'الطَّالِبُ: fā‘il, marfū‘ (ḍamma), karena pelaku sesudah fi‘il. الْكِتَابَ: maf‘ūl bih, manṣūb (fatḥa). الْمَكْتَبَةِ: majrūr (kasra), karena didahului فِي.'
		},
		{
			arabic: 'فَتَحَ الْمُعَلِّمُ بَابَ الْمَدْرَسَةِ.',
			meaning: 'Guru itu membuka pintu sekolah.',
			note: 'بَابَ manṣūb sekaligus muḍāf tanpa tanwin, dan الْمَدْرَسَةِ majrūr sebagai muḍāf ilaih.'
		},
		{
			arabic: 'لَنْ يَكْتُبَ الطَّالِبُ الدَّرْسَ.',
			meaning: 'Murid itu tidak akan menulis pelajaran itu.',
			note: 'يَكْتُبَ muḍāri‘ manṣūb karena لَنْ (fatḥa). Fā‘il-nya الطَّالِبُ marfū‘, dan الدَّرْسَ maf‘ūl bih manṣūb.'
		},
		{
			arabic: 'الطَّالِبُ لَمْ يَجْلِسْ هُنَا.',
			meaning: 'Murid itu tidak duduk di sini (tadi).',
			note: 'يَجْلِسْ muḍāri‘ majzūm karena لَمْ (sukūn). Mubtada’ الطَّالِبُ marfū‘.'
		}
	],
	patterns: [
		'Langkah menyebut i‘rab: (1) jenis kata, (2) kedudukan di kalimat, (3) status, (4) tanda di akhir kata, (5) alasan, yaitu kata atau kaidah yang menentukannya.',
		'Mulai dari fi‘il atau partikel yang membuka kalimat: كَانَ, إِنَّ, لَا, لَنْ, لَمْ atau ḥarf jarr. Partikel itulah yang menjawab “mengapa” untuk kata sesudahnya.',
		'Status dan tanda dibedakan. Status adalah marfū‘, manṣūb atau majrūr; tanda adalah ḍamma, fatḥa, kasra, tanwin, atau pada beberapa kata wāw, alif dan yā’.',
		'Bila dua status tampak mungkin, periksa tandanya, lalu partikel di depannya. Satu bentuk akhir yang sama dapat berasal dari dua kedudukan yang berbeda, sehingga kalimat yang diberi harakat penuh diperlukan.'
	],
	exercises: [
		{
			arabic: 'كَانَ الدَّرْسُ سَهْلًا.',
			prompt: 'Beri status dan tanda untuk الدَّرْسُ dan سَهْلًا, lengkap dengan alasannya.',
			answer:
				'الدَّرْسُ marfū‘ (ḍamma), ism kāna. سَهْلًا manṣūb (tanwin fatḥ), khabar kāna. Setelah كَانَ ism tetap marfū‘ dan khabar menjadi manṣūb.'
		},
		{
			arabic: 'إِنَّ الْبَيْتَ كَبِيرٌ.',
			prompt: 'Mengapa الْبَيْتَ manṣūb sedangkan كَبِيرٌ marfū‘?',
			answer: 'Karena إِنَّ menaṣabkan ism-nya (الْبَيْتَ), sedangkan khabar-nya (كَبِيرٌ) tetap marfū‘.'
		},
		{
			arabic: 'جَاءَ الْمُعَلِّمُ فَرِحًا.',
			prompt: 'Apa kedudukan dan status فَرِحًا?',
			answer: 'Ḥāl, manṣūb (tanwin fatḥ): isim nakirah yang menjelaskan keadaan guru saat datang.'
		},
		{
			arabic: 'كَتَبَ الطُّلَّابُ الدَّرْسَ إِلَّا طَالِبًا.',
			prompt: 'Urutkan alasan untuk طَالِبًا.',
			answer:
				'Jenis: isim. Kedudukan: mustatsnā. Status: manṣūb. Tanda: tanwin fatḥ. Alasan: kalimat sebelum إِلَّا positif dan lengkap.'
		},
		{
			arabic: 'اشْتَرَيْتُ ثَلَاثَةَ أَقْلَامٍ.',
			prompt: 'Apa i‘rab ثَلَاثَةَ dan أَقْلَامٍ?',
			answer:
				'ثَلَاثَةَ manṣūb (fatḥa) sebagai maf‘ūl bih sekaligus muḍāf. أَقْلَامٍ majrūr (tanwin kasr) sebagai muḍāf ilaih, yaitu yang dihitung untuk bilangan tiga sampai sepuluh.'
		}
	],
	analysis: [
		{
			heading: 'Enam kalimat dibedah kata demi kata',
			sentences: irabAnalysisSentences
		}
	],
	meaningPractice: irabMeaningQuestions,
	related: [
		{ label: 'Peta i‘rab (rujukan)', path: 'kaidah/peta-irab/#peta-irab' },
		{ label: 'Kaidah lā nāfiyah li-l-jins', path: 'kaidah/kalimat/#la-jins' },
		{ label: 'Kaidah ḥāl, istitsnā’ dan tamyīz', path: 'kaidah/klausa/#adjuncts' }
	]
};

export const irabLessons: readonly Lesson[] = [petaIrabLesson, irabDenganAlasanLesson];
