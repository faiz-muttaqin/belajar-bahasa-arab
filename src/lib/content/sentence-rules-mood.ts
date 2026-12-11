/**
 * G-04, KB-05a: six groups on the mood of the muḍāri‘ and on the command, for /kaidah/kalimat/.
 *
 * Fi‘il amr, muḍāri‘ manṣūb after أَنْ and lām kay, muḍāri‘ majzūm after لَمْ, muḍāri‘ manṣūb
 * after لَنْ, al-af‘āl al-khamsah, and maṣdar ṣarīḥ against maṣdar mu’awwal (أَنْ + fi‘il).
 * Lā nāhiyah has its own group in `sentence-rules-extended.ts` and is not repeated here.
 *
 * Every Arabic sentence is an original draft written for this project (ADR-004 D-9, D-10).
 * Every verb form in a card is a cell of the English Wiktionary conjugation table recorded in
 * `data/wiktionary/verb-paradigms.json`; `sentence-rules-mood.spec.ts` compares each card with
 * that table, so no verb form is guessed. The sources justify the rule, not the sentence. The
 * cards are static (no word substitution) and are not an automatic i‘rab analyser.
 * Audit: docs/data/kb05a-modus-audit.md.
 */
import type {
	SentenceExample,
	SentenceRole,
	SentenceRule,
	SentenceToken,
	VerbMood
} from './sentence-rules.js';
import { ajurrumiyyahUrl } from './annotation-builders.js';

const raf = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'ḍamma'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'raf', marker });
const nasb = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'fatḥa'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'nasb', marker });
const jarr = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'kasra'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'jarr', marker });
const plain = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string
): SentenceToken => ({ arabic, gloss, role, detail });
const mood = (
	arabic: string,
	gloss: string,
	detail: string,
	value: VerbMood,
	marker: string
): SentenceToken => ({ arabic, gloss, role: 'verb', detail, mood: value, marker });
/** Fi‘il amr is mabnī: it carries neither a noun case nor a mood sign, so it has no marker. */
const amr = (arabic: string, gloss: string, detail: string): SentenceToken => ({
	arabic,
	gloss,
	role: 'verb',
	detail
});

const ex = (
	id: string,
	tokens: readonly SentenceToken[],
	translation: string,
	explanation: string
): SentenceExample => ({ id, tokens, translation, explanation });

const madinah = (lesson: number, label: string) => ({
	name: 'Madinah Arabic · ' + label + ' (pelajaran ' + lesson + ')',
	url: 'https://madinaharabic.com/free-content/grammar/lesson-' + lesson + '/part-1'
});
const ajurrumiyyah = (chapter: string) => ({
	name: 'Al-Ājurrūmiyyah (Wikisource Arab) · ' + chapter,
	url: ajurrumiyyahUrl
});
const wiktionary = (lemma: string, slug: string, what: string) => ({
	name: 'Wiktionary · tabel konjugasi ' + lemma + ' (' + what + ')',
	url: 'https://en.wiktionary.org/wiki/' + slug
});
const wikt = {
	kataba: (what: string) => wiktionary('كَتَبَ', '%D9%83%D8%AA%D8%A8', what),
	qaraa: (what: string) => wiktionary('قَرَأَ', '%D9%82%D8%B1%D8%A3', what),
	fataha: (what: string) => wiktionary('فَتَحَ', '%D9%81%D8%AA%D8%AD', what),
	baa: (what: string) => wiktionary('بَاعَ', '%D8%A8%D8%A7%D8%B9', what),
	bana: (what: string) => wiktionary('بَنَى', '%D8%A8%D9%86%D9%89', what),
	wajada: (what: string) => wiktionary('وَجَدَ', '%D9%88%D8%AC%D8%AF', what),
	jalasa: (what: string) => wiktionary('جَلَسَ', '%D8%AC%D9%84%D8%B3', what)
};
const masdarMuawwal = {
	name: 'Wikipedia Arab · المصدر المؤول (huruf maṣdar أَنْ, lām at-ta‘līl dengan أَنْ tersembunyi, tempat i‘rab)',
	url: 'https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%AF%D8%B1_%D9%85%D8%A4%D9%88%D9%84'
};
const masdarLibretexts = {
	name: 'Elementary Arabic · 5.2 Grammar (Mohamed and Issa), rujukan konsep maṣdar',
	url: 'https://human.libretexts.org/Bookshelves/Languages/Arabic/Elementary_Arabic_(Mohamed_and_Issa)/05:_Hobbies_and_Sports/5.02:_Grammar'
};

const huna = plain('هُنَا', 'di sini', 'adjunct', 'Ẓarf makān · mabnī');

export const sentenceMoodRules: readonly SentenceRule[] = [
	{
		id: 'amr',
		title: 'Fi‘il amr: perintah dan bentuknya',
		arabicTerm: 'فِعْلُ الْأَمْرِ',
		summary:
			'Perintah kepada lawan bicara memakai fi‘il amr. Bentuknya tidak berubah menurut kedudukan, hanya menurut orang yang diajak bicara dan jenis akhir kata kerjanya.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb al-af‘āl) menyebut amr majzūm selalu. Madinah Arabic (pelajaran 40) menjelaskan tiga tandanya: sukūn pada fi‘il yang tidak bersambung dengan ḍamīr dan tidak berakhir huruf ‘illah (اُكْتُبْ), pembuangan nūn pada orang kedua feminin tunggal, dual dan jamak maskulin (اُكْتُبِي، اُكْتُبَا، اُكْتُبُوا), dan pembuangan huruf ‘illah pada fi‘il mu‘tal ākhir (اِبْنِ). Pada tabel konjugasi yang dicatat proyek, amr diawali hamzah waṣl: berḍamma pada اُكْتُبْ (dari يَكْتُبُ), berkasrah pada اِفْتَحِي dan اِبْنِ.',
		limitation:
			'Hanya amr untuk lawan bicara (orang kedua) dan hanya fi‘il Form I yang tabelnya dicatat: كَتَبَ، فَتَحَ، بَنَى، بَاعَ. Perintah untuk orang ketiga atau pertama dengan lām amr (لِيَكْتُبْ) tidak dicontohkan. Hamzah waṣl pada awal amr gugur bila bersambung dengan kata sebelumnya; kartu ini memakai bentuk berhenti. Pada fi‘il ajwaf (بِعْ) huruf ‘illah tengah tidak tampil pada tabel; sebabnya (dua sukūn bertemu) adalah penjelasan umum penyusun yang tidak dirumuskan oleh sumber kutipan. Al-Ājurrūmiyyah menamai amr majzūm, Madinah Arabic menamainya mabnī; kartu ini memakai istilah mabnī dan menyebut tanda yang tampak.',
		examples: [
			ex(
				'am-iktub-huna',
				[
					amr('اُكْتُبْ', 'tulislah', 'Fi‘il amr · orang kedua maskulin tunggal · mabnī dengan sukūn'),
					huna
				],
				'Tulislah di sini.',
				'اُكْتُبْ dibentuk dari muḍāri‘ majzūm orang kedua تَكْتُبْ: awalan تَـ gugur dan hamzah waṣl berḍamma ditambahkan. Akhirnya sukūn. Pelakunya ḍamīr mustatir yang bermakna أَنْتَ “kamu”.'
			),
			ex(
				'am-iftahi-bab',
				[
					amr(
						'اِفْتَحِي',
						'bukalah (kepada perempuan)',
						'Fi‘il amr · orang kedua feminin tunggal · mabnī dengan pembuangan nūn'
					),
					nasb('الْبَابَ', 'pintu itu', 'object', 'Maf‘ūl bih')
				],
				'Bukalah pintu itu (kata-kata kepada perempuan).',
				'Muḍāri‘ orang kedua feminin تَفْتَحِينَ kehilangan nūn dan menjadi اِفْتَحِي. Yā’ di akhir adalah ḍamīr pelaku, bukan tanda perintah. Objek الْبَابَ manṣūb.'
			),
			ex(
				'am-ibni-baytan',
				[
					amr(
						'اِبْنِ',
						'bangunlah',
						'Fi‘il amr · fi‘il mu‘tal ākhir · mabnī dengan pembuangan huruf ‘illah'
					),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Bangunlah sebuah rumah.',
				'Muḍāri‘ يَبْنِي berakhir yā’. Pada amr orang kedua maskulin tunggal yā’ itu gugur dan yang tersisa اِبْنِ. Madinah Arabic memberi pola yang sama pada اِمْشِ dan اِسْعَ. بَيْتًا manṣūb dengan tanwin fatḥ.'
			),
			ex(
				'am-bi-baytan',
				[
					amr('بِعْ', 'juallah', 'Fi‘il amr · fi‘il ajwaf · huruf ‘illah tengah tidak tampil'),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Juallah sebuah rumah.',
				'Muḍāri‘ يَبِيعُ memuat yā’ di tengah, tetapi majzūm تَبِعْ dan amr بِعْ tidak: tabel konjugasi hanya mencatat بِعْ. Karena huruf pertama sudah berharakat (بِـ), tidak perlu hamzah waṣl.'
			)
		],
		exercise: {
			question:
				'Dari muḍāri‘ تَكْتُبُ, bagaimana amr untuk satu laki-laki, dan apa yang berubah bila lawan bicaranya perempuan?',
			answer:
				'Untuk satu laki-laki: اُكْتُبْ (sukūn). Untuk perempuan: اُكْتُبِي, karena nūn pada تَكْتُبِينَ gugur.',
			reason:
				'Amr orang kedua dibentuk dari muḍāri‘ orang kedua dengan membuang awalan dan akhiran penanda marfū‘: sukūn untuk maskulin tunggal, nūn gugur untuk feminin tunggal, dual dan jamak maskulin.'
		},
		sources: [
			ajurrumiyyah('Bāb al-af‘āl (“wa-l-amr majzūm abadan”)'),
			madinah(40, 'bināʼ fi‘l al-amr'),
			wikt.kataba('amr, jazm dan muḍāri‘ orang kedua'),
			wikt.fataha('amr orang kedua feminin'),
			wikt.bana('amr fi‘il mu‘tal ākhir'),
			wikt.baa('amr fi‘il ajwaf')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'an-li-nasb',
		title: 'Muḍāri‘ manṣūb setelah أَنْ dan lām kay',
		arabicTerm: 'نَصْبُ الْمُضَارِعِ بِأَنْ وَلَامِ كَيْ',
		summary:
			'أَنْ dan lām kay (lām tujuan, لِـ) menaṣabkan muḍāri‘ sesudahnya: tanda ḍamma berganti fatḥa.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb al-af‘āl) menyebut sepuluh pemaṣab muḍāri‘, di antaranya أَنْ dan lām kay. Madinah Arabic (pelajaran 36) memberi أَنْ dan لَنْ sebagai contoh pemaṣab. Setelah أَنْ tampak langsung: تَقْرَأُ menjadi أَنْ تَقْرَأَ. Setelah لِـ yang bermakna “agar, untuk”, muḍāri‘ juga manṣūb: لِيَقْرَأَ. Wikipedia Arab menerangkan bahwa أَنْ di situ tersembunyi (مُضْمَرَة) setelah lām at-ta‘līl, sehingga لِيَقْرَأَ berarti “agar ia membaca”.',
		limitation:
			'Hanya muḍāri‘ shahih dan mu‘tal tengah (ajwaf) dengan tanda fatḥa yang tampak. Pemaṣab lain dalam daftar Al-Ājurrūmiyyah (إِذَنْ، كَيْ، لَامُ الْجُحُودِ، حَتَّى، فَاءُ السَّبَبِيَّةِ، وَاوُ الْمَعِيَّةِ، أَوْ) tidak dicontohkan, dan لَنْ punya kaidah sendiri. Lām tujuan لِـ berbeda dari lām jarr yang masuk ke isim (لِلطَّالِبِ); yang pertama menaṣabkan fi‘il. Pembahasan أَنْ tersembunyi tidak diperiksa lebih dari yang tercantum di Wikipedia Arab.',
		examples: [
			ex(
				'an-jalasa-liyaqraa',
				[
					plain('جَلَسَ', 'duduk', 'verb', 'Fi‘il māḍī'),
					raf('الطَّالِبُ', 'murid itu', 'agent', 'Fā‘il'),
					mood('لِيَقْرَأَ', 'untuk membaca', 'Lām kay + muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					nasb('الْكِتَابَ', 'buku itu', 'object', 'Maf‘ūl bih')
				],
				'Murid itu duduk untuk membaca buku itu.',
				'لِ + يَقْرَأَ: lām kay berarti “agar, untuk”. Ia menaṣabkan يَقْرَأُ menjadi يَقْرَأَ. Pelaku يَقْرَأَ adalah ḍamīr mustatir هُوَ yang kembali ke الطَّالِبُ; objeknya الْكِتَابَ manṣūb.'
			),
			ex(
				'an-fataha-liaqraa',
				[
					plain('فَتَحْتُ', 'saya membuka', 'verb', 'Fi‘il māḍī · tā’ adalah ḍamīr fā‘il'),
					nasb('الْكِتَابَ', 'buku itu', 'object', 'Maf‘ūl bih'),
					mood('لِأَقْرَأَ', 'untuk membaca', 'Lām kay + muḍāri‘ manṣūb', 'subjunctive', 'fatḥa')
				],
				'Saya membuka buku itu untuk membaca.',
				'Awalan أَـ menandai orang pertama tunggal. لِ + أَقْرَأَ: lām kay menaṣabkan أَقْرَأُ menjadi أَقْرَأَ. Pelakunya ḍamīr mustatir أَنَا.'
			),
			ex(
				'an-min-almufid-an',
				[
					plain('مِنَ', 'dari, di antara', 'particle', 'Ḥarf jarr'),
					jarr('الْمُفِيدِ', 'yang bermanfaat', 'predicate', 'Khabar muqaddam · majrūr oleh مِنْ'),
					plain('أَنْ', 'bahwa', 'particle', 'Harf naṣb'),
					mood('تَقْرَأَ', 'kamu membaca', 'Muḍāri‘ manṣūb', 'subjunctive', 'fatḥa')
				],
				'Bermanfaat bahwa kamu membaca. (Artinya: membaca itu bermanfaat.)',
				'أَنْ menaṣabkan تَقْرَأُ menjadi تَقْرَأَ. Susunan أَنْ + muḍāri‘ ini dapat dibaca sebagai maṣdar (lihat kaidah maṣdar ṣarīḥ). مِنَ الْمُفِيدِ berfungsi sebagai khabar yang mendahului.'
			),
			ex(
				'an-jalasa-liyabii-a',
				[
					plain('جَلَسَ', 'duduk', 'verb', 'Fi‘il māḍī'),
					raf('الطَّالِبُ', 'murid itu', 'agent', 'Fā‘il'),
					mood('لِيَبِيعَ', 'untuk menjual', 'Lām kay + muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					nasb('الْكِتَابَ', 'buku itu', 'object', 'Maf‘ūl bih')
				],
				'Murid itu duduk untuk menjual buku itu.',
				'Pada fi‘il ajwaf yā’ tengah يَبِيعُ tetap tampil di naṣb: يَبِيعَ, hanya ḍamma di akhir yang menjadi fatḥa. Bandingkan dengan jazm, ketika yā’ itu gugur (kaidah لَمْ).'
			)
		],
		exercise: {
			question: 'Setelah لِ pada لِيَقْرَأَ, mengapa akhir fi‘il berfatḥa, bukan berḍamma seperti يَقْرَأُ?',
			answer:
				'Karena lām kay (dengan أَنْ yang tersembunyi) menaṣabkan muḍāri‘, sehingga ḍamma marfū‘ berganti fatḥa.',
			reason:
				'Muḍāri‘ marfū‘ selama tidak didahului pemaṣab atau pejazm. Setelah pemaṣab, tanda akhirnya fatḥa pada fi‘il shahih.'
		},
		sources: [
			ajurrumiyyah('Bāb al-af‘āl (daftar an-nawāṣib: أَنْ, لَنْ, كَيْ, lām kay)'),
			madinah(36, 'i‘rāb al-fi‘l al-muḍāri‘'),
			masdarMuawwal,
			wikt.jalasa('lampau dan muḍāri‘'),
			wikt.qaraa('muḍāri‘ manṣūb orang pertama dan kedua'),
			wikt.fataha('lampau orang pertama'),
			wikt.baa('muḍāri‘ manṣūb')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'lam-majzum',
		title: 'Muḍāri‘ majzūm setelah لَمْ',
		arabicTerm: 'جَزْمُ الْمُضَارِعِ بِلَمْ',
		summary:
			'لَمْ menafikan perbuatan di masa lampau dan menjazmkan muḍāri‘: ḍamma menjadi sukūn, dan huruf ‘illah di akhir atau tengah gugur.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb al-af‘āl) menyebut لَمْ pertama di antara pejazm. Madinah Arabic (pelajaran 36) memberi لَمْ sebagai contoh jazm. Pada fi‘il shahih jazm tampak sebagai sukūn (لَمْ تَجْلِسْ). Pada tabel yang dicatat, fi‘il ajwaf kehilangan yā’ tengah (يَبِيعُ menjadi يَبِعْ), fi‘il nāqiṣ kehilangan yā’ akhir (يَبْنِي menjadi يَبْنِ), sedangkan fi‘il mitsāl seperti وَجَدَ tidak berubah selain sukūn (يَجِدْ).',
		limitation:
			'Hanya orang ketiga dan kedua maskulin tunggal. لَمْ dengan af‘āl khamsah (pembuangan nūn) memiliki kaidah sendiri. Hamzah waṣl pada kata sesudahnya (الْـ) membuat sukūn dibaca kasrah bila bersambung; kartu ini memakai kata tanpa hamzah waṣl agar sukūn tetap terlihat. Sebab gugurnya huruf ‘illah (dua sukūn bertemu) adalah penjelasan umum penyusun, tidak dirumuskan oleh sumber kutipan.',
		examples: [
			ex(
				'lm-lam-tajlis-huna',
				[
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood('تَجْلِسْ', 'kamu duduk', 'Muḍāri‘ majzūm', 'jussive', 'sukūn'),
					huna
				],
				'Kamu tidak duduk di sini (tadi).',
				'تَجْلِسُ menjadi تَجْلِسْ karena لَمْ. Fi‘il shahih: tanda jazm hanya sukūn. Pelakunya ḍamīr mustatir أَنْتَ. Muḍāri‘ setelah لَمْ bermakna lampau.'
			),
			ex(
				'lm-lam-yabi-baytan',
				[
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood(
						'يَبِعْ',
						'dia menjual',
						'Muḍāri‘ majzūm · fi‘il ajwaf',
						'jussive',
						'sukūn (yā’ tengah gugur)'
					),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Dia tidak menjual sebuah rumah.',
				'يَبِيعُ menjadi يَبِعْ: yā’ di tengah tidak tampil lagi pada bentuk majzūm yang dicatat tabel. Huruf akhir bersukūn.'
			),
			ex(
				'lm-lam-yabni-baytan',
				[
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood(
						'يَبْنِ',
						'dia membangun',
						'Muḍāri‘ majzūm · fi‘il nāqiṣ',
						'jussive',
						'pembuangan yā’ akhir'
					),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Dia tidak membangun sebuah rumah.',
				'يَبْنِي menjadi يَبْنِ: yā’ akhir gugur dan kasra tersisa pada nūn. Tanda jazm pada fi‘il nāqiṣ adalah pembuangan huruf ‘illah.'
			),
			ex(
				'lm-lam-yajid-kitaban',
				[
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood('يَجِدْ', 'dia menemukan', 'Muḍāri‘ majzūm · fi‘il mitsāl', 'jussive', 'sukūn'),
					nasb('كِتَابًا', 'sebuah buku', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Dia tidak menemukan sebuah buku.',
				'Wāw di awal وَجَدَ sudah tidak tampil pada muḍāri‘ يَجِدُ. Pada jazm hanya ḍamma yang berganti sukūn, seperti fi‘il shahih.'
			)
		],
		exercise: {
			question: 'Mengapa بِعْ dan يَبِعْ kehilangan yā’ yang tampak pada يَبِيعُ?',
			answer:
				'Pada fi‘il ajwaf, yā’ tengah tidak tampil lagi pada bentuk majzūm dan amr yang dicatat tabel; yang tampil يَبِعْ dan بِعْ.',
			reason:
				'Jazm menghasilkan akhir bersukūn; pada يَبِيعُ hal itu membuat yā’ tengah gugur. Setelah لَنْ yā’ itu tetap (لَنْ يَبِيعَ).'
		},
		sources: [
			ajurrumiyyah('Bāb al-af‘āl (daftar al-jawāzim: لَمْ, لَمَّا, أَلَمْ, ...)'),
			madinah(36, 'i‘rāb al-fi‘l al-muḍāri‘'),
			wikt.jalasa('muḍāri‘ majzūm orang kedua'),
			wikt.baa('muḍāri‘ majzūm fi‘il ajwaf'),
			wikt.bana('muḍāri‘ majzūm fi‘il nāqiṣ'),
			wikt.wajada('muḍāri‘ majzūm fi‘il mitsāl')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'lan-mansub',
		title: 'Muḍāri‘ manṣūb setelah لَنْ',
		arabicTerm: 'نَصْبُ الْمُضَارِعِ بِلَنْ',
		summary:
			'لَنْ menafikan perbuatan di masa depan dan menaṣabkan muḍāri‘: ḍamma menjadi fatḥa, dan huruf ‘illah tetap tampil.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb al-af‘āl) menyebut لَنْ di antara pemaṣab; Madinah Arabic (pelajaran 36) memberi لَنْ أَسْكُنَ sebagai contoh dan menamai tiga keadaan muḍāri‘: marfū‘ (يَشْرَبُ), manṣūb (لَنْ يَشْرَبَ) dan majzūm (لَمْ يَشْرَبْ). Berbeda dari jazm, naṣb tidak menggugurkan huruf ‘illah: tabel mencatat لَنْ يَبِيعَ dan لَنْ يَبْنِيَ dengan yā’ tetap, dan fatḥa tampak di akhir.',
		limitation:
			'Hanya orang pertama, kedua dan ketiga tunggal. لَنْ dengan af‘āl khamsah (pembuangan nūn) memiliki kaidah sendiri. Makna “tidak akan” adalah penjelasan umum untuk لَنْ pada kalimat positif; nuansa penegasan yang diperdebatkan nahwu tidak dibahas. Perbandingan لَا، لَمْ dan لَنْ ada di kaidah negasi.',
		examples: [
			ex(
				'ln-lan-aktuba-huna',
				[
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood('أَكْتُبَ', 'saya menulis', 'Muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					huna
				],
				'Saya tidak akan menulis di sini.',
				'أَكْتُبُ menjadi أَكْتُبَ karena لَنْ. Pelakunya ḍamīr mustatir أَنَا. Muḍāri‘ setelah لَنْ merujuk ke masa depan.'
			),
			ex(
				'ln-lan-yabii-baytan',
				[
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood('يَبِيعَ', 'dia menjual', 'Muḍāri‘ manṣūb · fi‘il ajwaf', 'subjunctive', 'fatḥa'),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Dia tidak akan menjual sebuah rumah.',
				'Yā’ tengah tetap tampil di naṣb (يَبِيعَ); bandingkan dengan لَمْ يَبِعْ, ketika yā’ itu gugur. Hanya ḍamma akhir berganti fatḥa.'
			),
			ex(
				'ln-lan-yabniya-baytan',
				[
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood(
						'يَبْنِيَ',
						'dia membangun',
						'Muḍāri‘ manṣūb · fi‘il nāqiṣ',
						'subjunctive',
						'fatḥa pada yā’'
					),
					nasb('بَيْتًا', 'sebuah rumah', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Dia tidak akan membangun sebuah rumah.',
				'Pada fi‘il nāqiṣ yā’ akhir tetap di naṣb dan menerima fatḥa (يَبْنِيَ). Pada jazm yā’ itu gugur (لَمْ يَبْنِ).'
			),
			ex(
				'ln-lan-tajida-kitaban',
				[
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood('تَجِدَ', 'kamu menemukan', 'Muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					nasb('كِتَابًا', 'sebuah buku', 'object', 'Maf‘ūl bih', 'tanwin fatḥ')
				],
				'Kamu tidak akan menemukan sebuah buku.',
				'تَجِدُ menjadi تَجِدَ. Fi‘il mitsāl tidak memperlihatkan wāw di muḍāri‘; naṣb hanya mengganti ḍamma dengan fatḥa.'
			)
		],
		exercise: {
			question: 'Bandingkan لَنْ يَبْنِيَ dan لَمْ يَبْنِ. Apa yang terjadi pada yā’ akhir?',
			answer: 'Setelah لَنْ yā’ tetap dan berfatḥa (يَبْنِيَ). Setelah لَمْ yā’ gugur (يَبْنِ).',
			reason:
				'Naṣb pada fi‘il nāqiṣ ditandai fatḥa pada huruf ‘illah yang tetap; jazm ditandai pembuangan huruf ‘illah.'
		},
		sources: [
			ajurrumiyyah('Bāb al-af‘āl (daftar an-nawāṣib, termasuk لَنْ)'),
			madinah(36, 'i‘rāb al-fi‘l al-muḍāri‘'),
			wikt.kataba('muḍāri‘ manṣūb orang pertama'),
			wikt.baa('muḍāri‘ manṣūb fi‘il ajwaf'),
			wikt.bana('muḍāri‘ manṣūb fi‘il nāqiṣ'),
			wikt.wajada('muḍāri‘ manṣūb fi‘il mitsāl')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'af-al-khamsah',
		title: 'Al-af‘āl al-khamsah: nūn gugur saat naṣb dan jazm',
		arabicTerm: 'الْأَفْعَالُ الْخَمْسَةُ',
		summary:
			'Lima bentuk muḍāri‘ yang bertanda rafa‘ nūn. Setelah pemaṣab atau pejazm, nūn itu gugur: يَكْتُبُونَ menjadi لَنْ يَكْتُبُوا dan لَمْ يَكْتُبُوا.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb ma‘rifat ‘alāmāt al-i‘rāb) menyebut lima bentuknya: يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ, dan berkata bahwa mereka marfū‘ dengan nūn serta manṣūb dan majzūm dengan membuang nūn. Madinah Arabic (pelajaran 37, yang merujuk ke pelajaran 35 “The Five Verbs”) menamainya “the five verbs” dan menambahkan bahwa tanda ḍamma, fatḥa dan sukūn tidak tampak pada mereka: nūn hanya menandai rafa‘, sedangkan naṣb dan jazm ditandai dengan hilangnya nūn. Pada tabel yang dicatat, 3md يَكْتُبَانِ, 3mp يَكْتُبُونَ, 2mp تَكْتُبُونَ dan 2fs تَكْتُبِينَ kehilangan nūn pada naṣb dan jazm.',
		limitation:
			'Hanya كَتَبَ. Bentuk jamak feminin (يَكْتُبْنَ, تَكْتُبْنَ) bukan af‘āl khamsah: nūn di situ adalah ḍamīr jamak feminin, tidak gugur, dan bentuknya sama pada rafa‘, naṣb dan jazm menurut tabel. Alif tambahan sesudah wāw jamā‘ah (يَكْتُبُوا) hanya tulisan dan tidak dibunyikan; hal itu adalah ketentuan umum yang tidak dirumuskan oleh sumber kutipan. Orang kedua dual (تَكْتُبَا) tidak dicontohkan.',
		examples: [
			ex(
				'kh-tullab-yaktubuna',
				[
					raf('الطُّلَّابُ', 'para murid', 'topic', 'Mubtada'),
					mood('يَكْتُبُونَ', 'mereka menulis', 'Muḍāri‘ marfū‘ · fi‘il khamsah', 'indicative', 'nūn'),
					huna
				],
				'Para murid menulis di sini.',
				'Tanpa pemaṣab atau pejazm, يَكْتُبُونَ marfū‘ dengan nūn. Wāw adalah ḍamīr pelaku jamak.'
			),
			ex(
				'kh-tullab-lan-yaktubu',
				[
					raf('الطُّلَّابُ', 'para murid', 'topic', 'Mubtada'),
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood(
						'يَكْتُبُوا',
						'mereka menulis',
						'Muḍāri‘ manṣūb · fi‘il khamsah',
						'subjunctive',
						'pembuangan nūn'
					),
					huna
				],
				'Para murid tidak akan menulis di sini.',
				'لَنْ menaṣabkan fi‘il khamsah, dan tandanya pembuangan nūn: يَكْتُبُونَ menjadi يَكْتُبُوا. Tidak ada fatḥa di akhir.'
			),
			ex(
				'kh-tullab-lam-yaktubu',
				[
					raf('الطُّلَّابُ', 'para murid', 'topic', 'Mubtada'),
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood(
						'يَكْتُبُوا',
						'mereka menulis',
						'Muḍāri‘ majzūm · fi‘il khamsah',
						'jussive',
						'pembuangan nūn'
					),
					huna
				],
				'Para murid tidak menulis di sini (tadi).',
				'لَمْ menjazmkan fi‘il khamsah dengan pembuangan nūn yang sama, sehingga bentuk naṣb dan jazm sama persis (يَكْتُبُوا). Konteks dan partikel yang membedakan.'
			),
			ex(
				'kh-anti-lan-taktubi',
				[
					plain('أَنْتِ', 'kamu (perempuan)', 'topic', 'Mubtada · ḍamīr munfaṣil · mabnī'),
					plain('لَنْ', 'tidak akan', 'particle', 'Harf naṣb'),
					mood(
						'تَكْتُبِي',
						'kamu menulis',
						'Muḍāri‘ manṣūb · fi‘il khamsah',
						'subjunctive',
						'pembuangan nūn'
					),
					huna
				],
				'Kamu (perempuan) tidak akan menulis di sini.',
				'تَكْتُبِينَ menjadi تَكْتُبِي: nūn gugur, yā’ mukhāṭabah tetap sebagai ḍamīr pelaku.'
			),
			ex(
				'kh-huma-lam-yaktuba',
				[
					plain('هُمَا', 'mereka berdua', 'topic', 'Mubtada · ḍamīr munfaṣil · mabnī'),
					plain('لَمْ', 'tidak (lampau)', 'particle', 'Harf jazm'),
					mood(
						'يَكْتُبَا',
						'mereka berdua menulis',
						'Muḍāri‘ majzūm · fi‘il khamsah',
						'jussive',
						'pembuangan nūn'
					),
					huna
				],
				'Mereka berdua tidak menulis di sini (tadi).',
				'يَكْتُبَانِ menjadi يَكْتُبَا: nūn gugur, alif dual tetap sebagai ḍamīr pelaku.'
			)
		],
		exercise: {
			question: 'Apa tanda rafa‘, naṣb dan jazm pada يَكْتُبُونَ, dan bagaimana bentuk naṣb-nya?',
			answer: 'Rafa‘: nūn (يَكْتُبُونَ). Naṣb dan jazm: nūn gugur, hasilnya يَكْتُبُوا untuk keduanya.',
			reason:
				'Pada af‘āl khamsah tanda ḍamma, fatḥa dan sukūn tidak tampak. Nūn hanya menandai rafa‘; naṣb dan jazm ditandai dengan hilangnya nūn.'
		},
		sources: [
			ajurrumiyyah('Bāb ma‘rifat ‘alāmāt al-i‘rāb (“wa-l-af‘āl al-khamsah ... bi-ḥadhf an-nūn”)'),
			madinah(35, 'al-af‘āl al-khamsah'),
			madinah(37, 'i‘rāb al-af‘āl al-khamsah'),
			wikt.kataba('muḍāri‘ marfū‘, manṣūb dan majzūm orang kedua dan ketiga')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'masdar-sarih',
		title: 'Maṣdar ṣarīḥ dan maṣdar mu’awwal (أَنْ + fi‘il)',
		arabicTerm: 'الْمَصْدَرُ الصَّرِيحُ وَالْمَصْدَرُ الْمُؤَوَّلُ',
		summary:
			'Satu makna dapat ditulis dengan maṣdar ṣarīḥ (satu isim seperti قِرَاءَة) atau dengan maṣdar mu’awwal (أَنْ + muḍāri‘ manṣūb yang “dibaca” sebagai maṣdar).',
		keyRule:
			'Maṣdar ṣarīḥ adalah kata benda maṣdar itu sendiri (قِرَاءَةٌ، كِتَابَةٌ) dan mengikuti i‘rab isim biasa. Maṣdar mu’awwal adalah huruf maṣdar seperti أَنْ ditambah fi‘il; Wikipedia Arab menerangkan bahwa gabungan itu diberi i‘rab menurut tempatnya dalam kalimat (rafa‘, naṣb atau jarr) dan ditafsirkan sebagai maṣdar. أَنْ تَقْرَأَ dapat dibaca “bacaanmu”, sehingga أَنْ تَقْرَأَ مُفِيدٌ dan الْقِرَاءَةُ مُفِيدَةٌ bermakna dekat.',
		limitation:
			'Hanya أَنْ + muḍāri‘ manṣūb, dengan dua maṣdar yang tabelnya dicatat di proyek: كِتَابَةٌ dan قِرَاءَةٌ. Huruf maṣdar lain (أَنَّ، مَا، كَيْ، لَوْ) dan tempat i‘rab selain mubtada’ tidak dicontohkan. Khabar maskulin tunggal pada أَنْ تَقْرَأَ مُفِيدٌ adalah ketentuan umum yang tidak dirumuskan oleh sumber kutipan; Wikipedia Arab hanya memberi contoh. Maṣdar-maṣdar fi‘il mazīd dibahas di kaidah maṣdar (G-02).',
		examples: [
			ex(
				'ms-alqiraa-mufidah',
				[
					raf('الْقِرَاءَةُ', 'membaca', 'topic', 'Mubtada · maṣdar ṣarīḥ'),
					raf('مُفِيدَةٌ', 'bermanfaat', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Membaca itu bermanfaat.',
				'الْقِرَاءَةُ adalah maṣdar ṣarīḥ dari قَرَأَ: satu isim, feminin, marfū‘ sebagai mubtada’. Khabar مُفِيدَةٌ feminin mengikutinya.'
			),
			ex(
				'ms-an-taqraa-mufid',
				[
					plain('أَنْ', 'bahwa', 'particle', 'Harf naṣb · harf maṣdar'),
					mood('تَقْرَأَ', 'kamu membaca', 'Muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					raf('مُفِيدٌ', 'bermanfaat', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Membaca itu bermanfaat. (Secara harfiah: bahwa kamu membaca itu bermanfaat.)',
				'أَنْ تَقْرَأَ adalah maṣdar mu’awwal: ia dibaca “bacaanmu” dan berkedudukan sebagai mubtada’ (di tempat rafa‘). Khabar مُفِيدٌ maskulin tunggal.'
			),
			ex(
				'ms-min-almuhimm-kitabah',
				[
					plain('مِنَ', 'dari, di antara', 'particle', 'Ḥarf jarr'),
					jarr('الْمُهِمِّ', 'yang penting', 'predicate', 'Khabar muqaddam · majrūr oleh مِنْ'),
					raf('كِتَابَةُ', 'penulisan', 'topic', 'Mubtada’ muakhkhar · maṣdar ṣarīḥ · muḍāf'),
					jarr('الدَّرْسِ', 'pelajaran itu', 'adjunct', 'Muḍāf ilaih')
				],
				'Menulis pelajaran itu penting.',
				'كِتَابَةُ الدَّرْسِ memakai maṣdar ṣarīḥ: كِتَابَةُ adalah muḍāf, الدَّرْسِ muḍāf ilaih majrūr. Khabar مِنَ الْمُهِمِّ mendahului mubtada’.'
			),
			ex(
				'ms-min-almuhimm-an-taktuba',
				[
					plain('مِنَ', 'dari, di antara', 'particle', 'Ḥarf jarr'),
					jarr('الْمُهِمِّ', 'yang penting', 'predicate', 'Khabar muqaddam · majrūr oleh مِنْ'),
					plain('أَنْ', 'bahwa', 'particle', 'Harf naṣb · harf maṣdar'),
					mood('تَكْتُبَ', 'kamu menulis', 'Muḍāri‘ manṣūb', 'subjunctive', 'fatḥa'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih')
				],
				'Penting untuk menulis pelajaran itu.',
				'Makna sama dengan kartu sebelumnya, tetapi memakai maṣdar mu’awwal: أَنْ تَكْتُبَ الدَّرْسَ. Fi‘il tetap memiliki objek manṣūb (الدَّرْسَ), sedangkan maṣdar ṣarīḥ mengubahnya menjadi muḍāf ilaih majrūr.'
			)
		],
		exercise: {
			question: 'Apa perbedaan susunan antara مِنَ الْمُهِمِّ كِتَابَةُ الدَّرْسِ dan مِنَ الْمُهِمِّ أَنْ تَكْتُبَ الدَّرْسَ?',
			answer:
				'Yang pertama memakai maṣdar ṣarīḥ كِتَابَةُ dengan muḍāf ilaih majrūr; yang kedua memakai أَنْ + muḍāri‘ manṣūb dengan objek manṣūb.',
			reason:
				'Dua susunan itu bermakna dekat. Maṣdar ṣarīḥ diperlakukan sebagai isim; أَنْ + fi‘il tetap kalimat verbal dengan pelaku dan objeknya.'
		},
		sources: [
			masdarMuawwal,
			masdarLibretexts,
			madinah(50, 'verbal nouns (al-maṣdar)'),
			wikt.kataba('maṣdar كِتَابَة dan muḍāri‘ manṣūb'),
			wikt.qaraa('maṣdar قِرَاءَة dan muḍāri‘ manṣūb')
		],
		reviewStatus: 'draft'
	}
];

export function validateMoodSentenceRules(rules: readonly SentenceRule[]): string[] {
	const errors: string[] = [];
	for (const rule of rules) {
		if (!rule.examples.length) errors.push('No examples: ' + rule.id);
		for (const example of rule.examples) {
			for (const token of example.tokens) {
				if (/\s/u.test(token.arabic.trim()))
					errors.push('Token with a space: ' + rule.id + '/' + example.id);
			}
		}
	}
	return errors;
}
