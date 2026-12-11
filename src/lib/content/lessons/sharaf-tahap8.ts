import type { Lesson } from './types.js';
import {
	jenisMeaningQuestions,
	mazidMeaningQuestions,
	mizanMeaningQuestions,
	sharafSources
} from './sharaf-questions.js';

// KB-07a · L6 · Tahap 8. Order follows the sharaf topics of the research on the madrasah and
// university curriculum (docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md, 3.2 and 4.5
// no. 10): the balance فَعَلَ, lāzim and muta‘addī; the derived verb forms; then the kind of a word
// read from its pattern. The examples come from the curated root families (src/lib/content/root-families,
// all draft) and are checked against them by sharaf-tahap8.spec.ts. The sentences, explanations and
// questions are written by the project; the cited pages are evidence for terms and forms, not copied
// (ADR-004 D-9, D-10). Not covered yet, and said so on the pages: i‘lāl and ibdāl. Status: draft, not
// reviewed by an ustadz.

const refs = {
	mizan: { label: sharafSources.arwikiMizan.label, href: sharafSources.arwikiMizan.href },
	verbs: { label: sharafSources.enwikiVerbs.label, href: sharafSources.enwikiVerbs.href },
	wiktKataba: {
		label: 'Wiktionary · كتب (kata kerja)',
		href: 'https://en.wiktionary.org/wiki/%D9%83%D8%AA%D8%A8'
	},
	wiktJalasa: {
		label: 'Wiktionary · جلس (kata kerja)',
		href: 'https://en.wiktionary.org/wiki/%D8%AC%D9%84%D8%B3'
	},
	lane: {
		label: "Lane's Lexicon (Perseus, Alpheios) · artikel akar yang dikutip keluarga akar",
		href: 'https://github.com/alpheios-project/lan'
	},
	keluargaAkar: {
		label: 'Rencana keluarga akar proyek · sumber, kontrak data dan keterbatasan',
		href: 'https://github.com/faiz-muttaqin/belajar-bahasa-arab/blob/main/docs/plans/keluarga-akar.md'
	}
};

export const mizanLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-s8-01',
	slug: 'mizan-sharfi-dan-akar',
	title: 'Mīzān ṣarfī: akar, wazan, lāzim dan muta‘addī',
	minutes: 14,
	competencies: ['CB-29'],
	goal: 'Timbang sebuah kata dengan فَعَلَ untuk menemukan akar dan wazannya, lalu bedakan kata kerja lāzim dari muta‘addī.',
	references: [refs.mizan, refs.verbs, refs.wiktKataba, refs.wiktJalasa, refs.keluargaAkar],
	selfChecks: [
		{ id: 's8-mizan-self-wazan', exerciseIndex: 1, competencyIds: ['CB-29'], skill: 'structure' },
		{ id: 's8-mizan-self-lazim', exerciseIndex: 3, competencyIds: ['CB-29'], skill: 'structure' }
	],
	intro:
		'Kamus Arab dan keluarga akar tersusun menurut akar, biasanya tiga huruf. Untuk mencari akar dan menyebut pola sebuah kata, sharaf memakai timbangan (mīzān) فَعَلَ: ف mewakili huruf akar pertama, ع yang kedua, dan ل yang ketiga. Huruf pokok kata yang ditimbang menempati tiga tempat itu; harakatnya dan huruf tambahan disalin apa adanya ke wazan. Dari wazan terbaca banyak hal: bentuk kata kerjanya, atau jenis katanya. Pelajaran ini juga memisahkan kata kerja lāzim (tidak butuh objek langsung) dari muta‘addī (butuh objek langsung).',
	examples: [
		{
			arabic: 'كَتَبَ',
			meaning: 'ia menulis',
			note: 'Akar ك ت ب. Harakat tiap huruf sama dengan فَعَلَ, jadi wazannya فَعَلَ. Pada akar yang sehat, wazan ini mudah dibaca.'
		},
		{
			arabic: 'شَرِبَ',
			meaning: 'ia minum',
			note: 'Akar ش ر ب. Huruf kedua berkasra, sehingga wazannya فَعِلَ. Wikipedia Arab menimbang شَرِبَ dengan cara ini.'
		},
		{
			arabic: 'كَرُمَ',
			meaning: 'ia mulia',
			note: 'Akar ك ر م. Huruf kedua berḍamma, sehingga wazannya فَعُلَ. Kata kerja jenis ini biasanya menyatakan sifat.'
		},
		{
			arabic: 'قَدَّمَ',
			meaning: 'ia mendahulukan',
			note: 'Akar ق د م. Huruf kedua digandakan dengan tasydid, jadi huruf yang sesuai pada timbangan juga digandakan: فَعَّلَ.'
		},
		{
			arabic: 'اِسْتَخْرَجَ',
			meaning: 'ia mengeluarkan (dengan upaya)',
			note: 'Akar خ ر ج. اِسْتَ adalah huruf tambahan; ia disalin ke wazan sehingga menjadi اِسْتَفْعَلَ.'
		},
		{
			arabic: 'اِضْطَرَبَ',
			meaning: 'ia goncang',
			note: 'Akar ض ر ب. Sesudah huruf akar pertama ada huruf tambahan ط (ت yang berubah). Wazannya اِفْتَعَلَ, seperti yang dicatat Wikipedia Arab untuk اِضْطَرَبَ.'
		},
		{
			arabic: 'رَاكِب',
			meaning: 'penunggang',
			note: 'Akar ر ك ب. Alif sesudah huruf akar pertama dan kasra sebelum huruf terakhir: فَاعِل. Pola ini nama pelaku untuk kata kerja bentuk I.'
		},
		{
			arabic: 'مَكْتُوب',
			meaning: 'yang ditulis',
			note: 'Akar ك ت ب. مَـ di awal dan wāw sesudah huruf akar kedua: مَفْعُول, nama objek (yang dikenai perbuatan).'
		},
		{
			arabic: 'جَلَسَ الطَّالِبُ.',
			meaning: 'Murid itu duduk.',
			note: 'جَلَسَ lāzim: kalimat sudah lengkap tanpa objek langsung.'
		},
		{
			arabic: 'كَتَبَ الطَّالِبُ الدَّرْسَ.',
			meaning: 'Murid itu menulis pelajaran.',
			note: 'كَتَبَ muta‘addī: الدَّرْسَ adalah objek langsung dan berakhir fatḥa (manṣūb). Tanpa objek, kalimat terasa belum selesai.'
		}
	],
	patterns: [
		'Timbang dengan فَعَلَ: ف = akar 1, ع = akar 2, ل = akar 3. Huruf yang bukan akar disalin ke wazan, begitu pula harakatnya. Huruf akar yang digandakan digandakan juga pada wazan (قَدَّمَ: فَعَّلَ).',
		'Akar menyatukan keluarga kata (كَتَبَ، كَاتِب، مَكْتُوب); wazan menunjukkan bentuk dan jenisnya (فَعَلَ, فَاعِل, مَفْعُول). Tebak akar dengan membuang huruf tambahan, lalu periksa dengan kamus.',
		'Tiga wazan pertama kata kerja bentuk I berbeda pada harakat huruf kedua: فَعَلَ, فَعِلَ, فَعُلَ. Pada akar lemah atau berhamzah (akar yang memuat و، ي atau ء) huruf pokok bisa berubah atau hilang, sehingga akar tidak selalu tampil utuh. Perubahan itu (iʿlāl dan ibdāl) belum dibahas di halaman ini.',
		'Lāzim: tidak butuh objek langsung (جَلَسَ، ذَهَبَ، خَرَجَ). Muta‘addī: butuh objek langsung yang manṣūb (كَتَبَ، فَتَحَ، أَكَلَ). Harakat tengah muḍāri‘ tidak menentukan hal ini; arti kata yang menentukannya.'
	],
	exercises: [
		{
			arabic: 'سَمِعَ',
			prompt: 'Timbang kata ini. Sebut akar dan wazannya.',
			answer: 'Akar س م ع, wazan فَعِلَ (huruf kedua berkasra).'
		},
		{
			arabic: 'أَرْسَلَ',
			prompt: 'Timbang kata ini. Mana huruf tambahan, dan apa wazannya?',
			answer: 'Akar ر س ل. أَ di depan adalah tambahan, sehingga wazannya أَفْعَلَ.'
		},
		{
			arabic: 'مَكْتُوب',
			prompt: 'Sebut akar dan wazannya, lalu apa yang dinyatakan wazan itu?',
			answer: 'Akar ك ت ب, wazan مَفْعُول: nama yang dikenai perbuatan, “yang ditulis”.'
		},
		{
			arabic: 'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ.',
			prompt: 'Apakah ذَهَبَ lāzim atau muta‘addī? Mengapa?',
			answer:
				'Lāzim. Kalimat lengkap tanpa objek langsung; الْمَدْرَسَةِ berakhir kasra karena إِلَى (majrūr), bukan objek langsung.'
		},
		{
			arabic: 'فَتَحَ الْوَلَدُ الْبَابَ.',
			prompt: 'Apakah فَتَحَ lāzim atau muta‘addī? Mana objeknya?',
			answer: 'Muta‘addī. الْبَابَ berakhir fatḥa (manṣūb): itu objek langsungnya, yang dibuka.'
		}
	],
	meaningPractice: mizanMeaningQuestions,
	related: [
		{ label: 'Tabel tashrif istilahi dan 22 wazan', path: 'rujukan/fiil/#tashrif-istilahi' },
		{ label: 'Kaidah sharaf', path: 'kaidah/sharaf/#' },
		{ label: 'Keluarga akar', path: 'akar/#' }
	]
};

export const mazidLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-s8-02',
	slug: 'fawaid-al-mazid',
	title: 'Bentuk bertambah (fawā’id al-mazīd)',
	minutes: 14,
	competencies: ['CB-30'],
	goal: 'Kenali bentuk kata kerja bertambah II sampai X dari wazannya dan baca arah maknanya, memakai keluarga akar sebagai contoh.',
	references: [refs.mizan, refs.verbs, refs.lane, refs.keluargaAkar],
	selfChecks: [
		{ id: 's8-mazid-self-bentuk', exerciseIndex: 0, competencyIds: ['CB-30'], skill: 'structure' },
		{ id: 's8-mazid-self-arah', exerciseIndex: 3, competencyIds: ['CB-30'], skill: 'meaning' }
	],
	intro:
		'Kata kerja bentuk I (فَعَلَ، فَعِلَ، فَعُلَ) bisa diperluas dengan huruf tambahan menjadi bentuk II sampai X. Setiap bentuk punya wazan sendiri dan, pada umumnya, arah makna sendiri: membuat sesuatu terjadi, saling berbuat, meminta, dan seterusnya. Arah ini kecenderungan sharaf, bukan hukum yang berlaku untuk setiap kata; arti pasti sebuah kata diambil dari kamus. Karena itu setiap contoh di bawah dipakai dari keluarga akar proyek, yang artinya bersumber Lane dan Wiktionary. Bentuk IX (اِفْعَلَّ) hanya untuk warna dan cacat, dan tidak dibahas.',
	examples: [
		{
			arabic: 'سَمِعَ',
			meaning: 'ia mendengar (bentuk I)',
			note: 'Akar س م ع. Kata dasar; wazannya فَعِلَ.'
		},
		{
			arabic: 'سَمَّعَ',
			meaning: 'ia memperdengarkan (bentuk II, فَعَّلَ)',
			note: 'Bentuk II pada umumnya membuat sesuatu terjadi pada objek atau mengulang dan menekankan perbuatan; di sini “membuat orang mendengar”.'
		},
		{
			arabic: 'عَامَلَ',
			meaning: 'ia berurusan dengan seseorang (bentuk III, فَاعَلَ)',
			note: 'Akar ع م ل. Bentuk III pada umumnya menyatakan perbuatan yang diarahkan kepada atau bersama orang lain.'
		},
		{
			arabic: 'أَسْمَعَ',
			meaning: 'ia memperdengarkan (bentuk IV, أَفْعَلَ)',
			note: 'Bentuk IV pada umumnya membuat atau menjadikan, atau memasuki suatu keadaan: di sini “membuat (seseorang) mendengar”. Bentuk II dan IV bisa berarti hampir sama; kamus yang menentukan.'
		},
		{
			arabic: 'تَسَمَّعَ',
			meaning: 'ia berusaha mendengar, mencuri dengar (bentuk V, تَفَعَّلَ)',
			note: 'Bentuk V pada umumnya menerima, menjadi, atau berusaha menjadi; di sini “berusaha mendengar”.'
		},
		{
			arabic: 'تَسَامَعَ',
			meaning: 'mereka saling mendengar kabar (bentuk VI, تَفَاعَلَ)',
			note: 'Bentuk VI pada umumnya menyatakan perbuatan timbal balik; di sini kabar sampai dari satu orang ke yang lain.'
		},
		{
			arabic: 'اِنْقَلَبَ',
			meaning: 'ia berubah, terbalik (bentuk VII, اِنْفَعَلَ)',
			note: 'Akar ق ل ب. Bentuk VII pada umumnya menyatakan akibat atau pasif dari bentuk I (قَلَبَ, membalikkan).'
		},
		{
			arabic: 'اِسْتَمَعَ',
			meaning: 'ia mendengarkan (bentuk VIII, اِفْتَعَلَ)',
			note: 'Bentuk VIII pada umumnya menyatakan perbuatan yang mengenai diri pelaku; arti اِسْتَمَعَ di sumber, “mendengarkan”, dekat dengan arah itu.'
		},
		{
			arabic: 'اِسْتَأْمَرَ',
			meaning: 'ia meminta perintah atau pendapat (bentuk X, اِسْتَفْعَلَ)',
			note: 'Akar أ م ر. Bentuk X pada umumnya menyatakan meminta atau menganggap; di sini “meminta perintah atau pendapat”.'
		}
	],
	patterns: [
		'Bentuk II فَعَّلَ (huruf kedua digandakan), III فَاعَلَ, IV أَفْعَلَ, V تَفَعَّلَ, VI تَفَاعَلَ, VII اِنْفَعَلَ, VIII اِفْتَعَلَ, X اِسْتَفْعَلَ. Hafalkan wazannya dulu; lihat huruf tambahan di awal dan di tengah.',
		'Arah makna umum: II membuat sesuatu terjadi atau menekankan; III kepada atau bersama orang lain; IV membuat atau menjadikan, atau memasuki suatu keadaan; V menerima atau berusaha menjadi; VI timbal balik atau berpura-pura; VII akibat atau pasif dari bentuk I; VIII mengenai diri pelaku; X meminta atau menganggap.',
		'Arah makna adalah kecenderungan. Sebagian kata mengikuti arah itu, sebagian tidak (misalnya sebuah kata bentuk IV yang tidak berobjek). Karena itu, baca arti dari kamus dan pakai arah makna untuk menebak, bukan untuk memastikan.',
		'Satu akar yang sama bisa muncul pada banyak bentuk (سَمِعَ، سَمَّعَ، أَسْمَعَ، تَسَمَّعَ، تَسَامَعَ، اِسْتَمَعَ); itulah satu keluarga kata. Buka halaman akar untuk melihat daftar bentuknya dan sumbernya.'
	],
	exercises: [
		{
			arabic: 'تَسَمَّعَ',
			prompt: 'Pada bentuk ke berapa kata kerja ini, dan apa arah maknanya?',
			answer:
				'Bentuk V (تَفَعَّلَ): pada umumnya menerima, menjadi atau berusaha; di sini “berusaha mendengar”.'
		},
		{
			arabic: 'تَسَامَعَ',
			prompt: 'Bentuk ke berapa dan apa arah maknanya?',
			answer: 'Bentuk VI (تَفَاعَلَ): timbal balik; di sini kabar saling sampai.'
		},
		{
			arabic: 'أَسْمَعَ',
			prompt: 'Bentuk ke berapa? Apa bedanya dengan سَمِعَ?',
			answer:
				'Bentuk IV (أَفْعَلَ). سَمِعَ “mendengar”, أَسْمَعَ “membuat (orang) mendengar”: arahnya membuat atau menjadikan.'
		},
		{
			arabic: 'اِسْتَأْمَرَ',
			prompt: 'Bentuk ke berapa, dan mengapa artinya “meminta perintah atau pendapat”?',
			answer:
				'Bentuk X (اِسْتَفْعَلَ), arah makna meminta atau menganggap; اِسْتَأْمَرَ “meminta pendapat” sejalan dengan itu.'
		},
		{
			arabic: 'اِنْقَلَبَ',
			prompt: 'Bentuk ke berapa, dan apa hubungannya dengan قَلَبَ?',
			answer:
				'Bentuk VII (اِنْفَعَلَ): akibat atau pasif dari قَلَبَ “membalikkan”; اِنْقَلَبَ “terbalik, berubah”.'
		}
	],
	meaningPractice: mazidMeaningQuestions,
	related: [
		{ label: 'Tabel tashrif istilahi dan 22 wazan', path: 'rujukan/fiil/#tashrif-istilahi' },
		{ label: 'Kaidah sharaf', path: 'kaidah/sharaf/#' },
		{ label: 'Keluarga akar', path: 'akar/#' }
	]
};

export const jenisLesson: Lesson = {
	track: 'belajar',
	level: 'Menengah',
	register: 'msa',
	reviewStatus: 'draft',
	revision: 1,
	id: 'lesson-s8-03',
	slug: 'dari-pola-ke-jenis-kata',
	title: 'Dari pola ke jenis kata',
	minutes: 14,
	competencies: ['CB-31'],
	goal: 'Tebak jenis sebuah kata dari polanya dan artinya: isim fā‘il, isim maf‘ūl, ṣifah musyabbahah, ṣīghah mubālaghah, isim ālah, isim makān atau zamān, dan maṣdar mīmī.',
	references: [refs.mizan, refs.verbs, refs.lane, refs.keluargaAkar],
	selfChecks: [
		{ id: 's8-jenis-self-pola', exerciseIndex: 0, competencyIds: ['CB-31'], skill: 'structure' },
		{ id: 's8-jenis-self-makan', exerciseIndex: 3, competencyIds: ['CB-31'], skill: 'meaning' }
	],
	intro:
		'Setelah akar ditemukan, pola yang tersisa memberi petunjuk jenis kata, tetapi jarang memutuskannya sendiri. Hanya sebagian pola condong ke satu jenis menurut klasifikasi proyek (فَاعِل isim fā‘il, مَفْعُول isim maf‘ūl, فَعَّال ṣīghah mubālaghah, مِفْعَل isim ālah). Banyak pola lain bisa lebih dari satu jenis: مِفْعَال isim ālah atau ṣīghah mubālaghah; فَعُول ṣīghah mubālaghah, maṣdar, isim maf‘ūl atau isim jāmid; مَفْعَل isim makān, isim zamān atau maṣdar mīmī. Di situ artinya yang memutuskan. Contoh pelajaran ini diambil dari keluarga akar proyek, dengan jenis kata yang ditetapkan sumber (Lane dan data kata kerja Wiktionary), bukan ditebak.',
	examples: [
		{
			arabic: 'رَاكِب',
			meaning: 'penunggang',
			note: 'Pola فَاعِل dari kata kerja bentuk I: isim fā‘il, nama pelaku.'
		},
		{
			arabic: 'مَكْتُوب',
			meaning: 'yang ditulis',
			note: 'Pola مَفْعُول: isim maf‘ūl, nama yang dikenai perbuatan.'
		},
		{
			arabic: 'جَمِيل',
			meaning: 'indah, elok',
			note: 'Pola فَعِيل: bisa ṣifah musyabbahah (sifat yang melekat), isim maf‘ūl, atau maṣdar. Untuk جَمِيل, data kata kerja Wiktionary mencatatnya sebagai sifat dari جَمُلَ.'
		},
		{
			arabic: 'أَكُول',
			meaning: 'yang banyak makan',
			note: 'Pola فَعُول: ṣīghah mubālaghah bila artinya “yang banyak atau sering melakukan”. Lane mencatat أَكُول sebagai orang yang banyak makan.'
		},
		{
			arabic: 'دَفُوع',
			meaning: 'yang kuat atau sering mendorong dan menolak',
			note: 'Pola فَعُول juga: ṣīghah mubālaghah. Lane mencatat دَفُوع sebagai yang sering atau keras mendorong.'
		},
		{
			arabic: 'مِضْرَاب',
			meaning: 'alat pemukul, pemetik',
			note: 'Pola مِفْعَال bisa isim ālah atau ṣīghah mubālaghah. Untuk مِضْرَاب, Lane mencatat alat yang dipakai memetik kecapi, jadi isim ālah.'
		},
		{
			arabic: 'مِقْلَب',
			meaning: 'alat besi untuk membalik tanah',
			note: 'Pola مِفْعَل: isim ālah pada umumnya; Lane mencatat مِقْلَب sebagai alat besi untuk membalik tanah.'
		},
		{
			arabic: 'مَشْرَب',
			meaning: 'tempat atau waktu minum',
			note: 'Pola مَفْعَل dengan arti tempat atau waktu: isim makān atau zamān. Lane mencatatnya juga sebagai maṣdar.'
		},
		{
			arabic: 'مَقْعَد',
			meaning: 'tempat duduk',
			note: 'Pola مَفْعَل: Lane mencatat مَقْعَد sebagai maṣdar قَعَدَ dan sebagai tempat duduk. Sebagai maṣdar ia disebut maṣdar mīmī; sebagai tempat, isim makān.'
		},
		{
			arabic: 'شَاعِر',
			meaning: 'penyair',
			note: 'Pola فَاعِل: isim fā‘il dari شَعَرَ.'
		},
		{
			arabic: 'مُقَصِّر',
			meaning: 'yang lalai atau kurang',
			note: 'Pola مُفَعِّل: isim fā‘il dari kata kerja bentuk II (قَصَّرَ). Bentuk bertambah memakai مُـ di awal.'
		},
		{
			arabic: 'مُرْسَل',
			meaning: 'yang dikirim, yang diutus',
			note: 'Pola مُفْعَل: dari kata kerja bentuk IV (أَرْسَلَ). Polanya juga cocok untuk maṣdar atau tempat; arti “yang dikirim” menunjuk isim maf‘ūl.'
		},
		{
			arabic: 'مَجْلِس',
			meaning: 'tempat duduk, majelis',
			note: 'Pola مَفْعِل (kasra pada huruf akar ketiga): isim makān atau zamān; arti “tempat duduk” menunjuk tempat.'
		},
		{
			arabic: 'اِضْطِرَاب',
			meaning: 'kegoncangan, kekacauan',
			note: 'Pola اِفْتِعَال: maṣdar kata kerja bentuk VIII (اِضْطَرَبَ).'
		}
	],
	patterns: [
		'Pola yang condong ke satu jenis menurut klasifikasi proyek: فَاعِل (pelaku), مَفْعُول (yang dikenai perbuatan), فَعَّال (ṣīghah mubālaghah: banyak atau sering) dan مِفْعَل (alat). Dari bentuk bertambah: مُفْعِل (bentuk IV) dan مُفَعِّل (bentuk II) untuk pelaku, dengan مُـ di awal dan kasra sebelum huruf terakhir.',
		'Pola yang bisa lebih dari satu jenis: فَعِيل (ṣifah musyabbahah, ṣīghah mubālaghah, isim maf‘ūl, maṣdar atau isim jāmid), فَعُول (ṣīghah mubālaghah, maṣdar, isim maf‘ūl atau isim jāmid), مِفْعَال (isim ālah atau ṣīghah mubālaghah), مَفْعَل, مَفْعِل dan مَفْعَلَة (isim makān, isim zamān atau maṣdar mīmī), serta مُفْعَل dan مُفَعَّل (isim maf‘ūl bentuk IV dan II, tetapi polanya juga cocok untuk maṣdar atau tempat). Di sini arti dan kamus yang memutuskan.',
		'Maṣdar kata kerja bentuk I tidak punya satu pola. Latihan memakai فَعَلَان, فِعَال, فِعَالَة dan فَعَال (pola ini juga bisa kata benda biasa, isim jāmid), serta اِفْتِعَال sebagai maṣdar bentuk VIII. Untuk bentuk I, arti dan kamus yang memastikan.',
		'Maṣdar mīmī dibentuk dengan مَـ di awal dan menyatakan perbuatannya, mis. مَقْعَد “duduk”. Bentuknya sama dengan isim makān, jadi artinya menentukan: “tempat duduk” (isim makān) atau “duduk” (maṣdar mīmī).',
		'Jangan menebak dari pola saja bila polanya ambigu. Cari arti di kamus atau di halaman keluarga akar, yang mencatat sumber dan jenis tiap kata.'
	],
	exercises: [
		{
			arabic: 'مِفْتَاح',
			prompt: 'Kata ini berpola مِفْعَال dan berarti “kunci”. Jenis katanya apa?',
			answer:
				'Isim ālah. Pola مِفْعَال bisa isim ālah atau ṣīghah mubālaghah; arti “kunci” (alat untuk membuka) menunjuk isim ālah.'
		},
		{
			arabic: 'أَكُول',
			prompt: 'Berpola فَعُول dan berarti “yang banyak makan”. Jenis katanya?',
			answer: 'Ṣīghah mubālaghah: bentuk yang menyatakan banyak atau sering.'
		},
		{
			arabic: 'مَلْعَب',
			prompt: 'Berpola مَفْعَل dan berarti “tempat bermain”. Jenis katanya?',
			answer: 'Isim makān: nama tempat perbuatan bermain.'
		},
		{
			arabic: 'مَشْرَب',
			prompt:
				'Berpola مَفْعَل. Dalam Lane ia tercatat sebagai tempat atau waktu minum, dan juga maṣdar. Mengapa polanya tidak cukup untuk memutuskan jenisnya?',
			answer:
				'Karena مَفْعَل dipakai untuk isim makān, isim zamān dan maṣdar mīmī. Arti “tempat atau waktu minum” menunjuk isim makān atau zamān; arti “minum” menunjuk maṣdar mīmī.'
		},
		{
			arabic: 'شَاعِر',
			prompt: 'Berpola فَاعِل. Apa jenisnya dan apa yang diwakilinya?',
			answer: 'Isim fā‘il: pelaku perbuatan; شَاعِر “yang bersyair” (penyair).'
		}
	],
	meaningPractice: jenisMeaningQuestions,
	related: [
		{ label: 'Kaidah isim fā‘il dan maf‘ūl', path: 'kaidah/participle/#' },
		{ label: 'Kaidah maṣdar', path: 'kaidah/masdar/#' },
		{ label: 'Keluarga akar', path: 'akar/#' }
	]
};

export const sharafLessons: readonly Lesson[] = [mizanLesson, mazidLesson, jenisLesson];
