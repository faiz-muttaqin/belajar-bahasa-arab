/**
 * G-04, issue #17: ten more sentence groups for /kaidah/kalimat/.
 *
 * Sisters of kāna and inna, negation of nominal sentences (laysa, mā), lā li-l-jins, lā nāhiyah,
 * questions beyond hal (hamzah and the interrogative nouns), the forms of the khabar, verbs with
 * two objects and the agreement of a verb with a plural doer.
 *
 * Every sentence is an original draft written for this project (ADR-004 D-9, D-10); the sources
 * justify the rule, not the sentence. The module is separate from `sentence-rules.ts` on purpose:
 * the D-05b frames refer to the original 18 cards by id, and these cards stay static (no word
 * substitution). Nothing here is an automatic i‘rab analyser. Audit: docs/data/g04-sentence-audit.md.
 */
import { ajurrumiyyahUrl, qatr } from './annotation-builders.js';
import { sentenceKb05bRules } from './sentence-rules-kb05b.js';
import { sentenceRules } from './sentence-rules.js';
import { sentenceMoodRules } from './sentence-rules-mood.js';
import type {
	SentenceExample,
	SentenceRole,
	SentenceRule,
	SentenceToken,
	VerbMood
} from './sentence-rules.js';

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
const qatrAnNada = (chapter: string) => ({
	name: 'Qaṭr an-Nadā (Wikisource Arab) · ' + chapter,
	url: qatr.types.url
});

const awamil = ajurrumiyyah('Bāb al-‘awāmil ad-dākhilah ‘alā l-mubtada’ wa-l-khabar');
const nawasikhQatr = qatrAnNada(
	'Bāb “an-nawāsikh li-ḥukm al-mubtada’ wa-l-khabar thalāthat anwā‘”'
);
const mubtadaQatr = qatrAnNada('Bāb “al-mubtada’ wa-l-khabar marfū‘ān”');

export const sentenceExtraRules: readonly SentenceRule[] = [
	{
		id: 'kana-sisters',
		title: 'Saudara kāna: laysa, ṣāra, aṣbaḥa dan ẓalla',
		arabicTerm: 'أَخَوَاتُ كَانَ',
		summary:
			'Beberapa fi‘il lain masuk ke kalimat nominal seperti كَانَ: ism-nya tetap marfū‘ dan khabar-nya menjadi manṣūb.',
		keyRule:
			'Al-Ājurrūmiyyah menyebut kāna dan saudara-saudaranya, antara lain لَيْسَ، صَارَ، أَصْبَحَ dan ظَلَّ, sebagai fi‘il yang merafa‘kan ism dan menaṣabkan khabar. Makna tiap fi‘il berbeda: لَيْسَ menafikan, صَارَ berarti “menjadi”, أَصْبَحَ menyatakan perubahan keadaan dan ظَلَّ menyatakan keadaan yang berlanjut.',
		limitation:
			'Hanya empat saudara kāna dengan khabar mufrad. أَمْسَى، أَضْحَى، بَاتَ، مَا زَالَ، مَا دَامَ dan lainnya, serta bentuk muḍāri‘-nya, tidak dicontohkan. Isim marfū‘ sesudah fi‘il nāsikh bukan fā‘il, meskipun urutannya mirip kalimat fi‘il–fā‘il: الْكِتَابُ pada contoh pertama adalah ism laysa.',
		examples: [
			ex(
				'ks-laysa',
				[
					plain('لَيْسَ', 'tidak', 'verb', 'Fi‘il nāsikh · negatif'),
					raf('الْكِتَابُ', 'buku itu', 'topic', 'Ism laysa'),
					nasb('جَدِيدًا', 'baru', 'predicate', 'Khabar laysa', 'tanwin fatḥ')
				],
				'Buku itu tidak baru.',
				'لَيْسَ menafikan isi khabar. Ism-nya marfū‘ (الْكِتَابُ) dan khabar-nya manṣūb (جَدِيدًا), sama dengan pola كَانَ.'
			),
			ex(
				'ks-sara',
				[
					plain('صَارَ', 'menjadi', 'verb', 'Fi‘il nāsikh · perubahan'),
					raf('الطَّالِبُ', 'murid itu', 'topic', 'Ism ṣāra'),
					nasb('مُعَلِّمًا', 'guru', 'predicate', 'Khabar ṣāra', 'tanwin fatḥ')
				],
				'Murid itu menjadi guru.',
				'صَارَ menyatakan perpindahan dari satu keadaan ke keadaan lain. Pola kasusnya sama: ism marfū‘, khabar manṣūb.'
			),
			ex(
				'ks-asbaha',
				[
					plain('أَصْبَحَ', 'menjadi', 'verb', 'Fi‘il nāsikh · perubahan'),
					raf('الْجَوُّ', 'cuaca itu', 'topic', 'Ism aṣbaḥa'),
					nasb('بَارِدًا', 'dingin', 'predicate', 'Khabar aṣbaḥa', 'tanwin fatḥ')
				],
				'Cuaca menjadi dingin.',
				'أَصْبَحَ berasal dari makna “masuk waktu pagi”; dalam contoh ini ia dipakai sebagai “menjadi”. Ism-nya الْجَوُّ marfū‘, khabar-nya بَارِدًا manṣūb.'
			),
			ex(
				'ks-zalla',
				[
					plain('ظَلَّ', 'tetap', 'verb', 'Fi‘il nāsikh · berlanjut'),
					raf('الْبَابُ', 'pintu itu', 'topic', 'Ism ẓalla'),
					nasb('مَفْتُوحًا', 'terbuka', 'predicate', 'Khabar ẓalla', 'tanwin fatḥ')
				],
				'Pintu itu tetap terbuka.',
				'ظَلَّ menyatakan keadaan yang terus berlangsung. Kata مَفْتُوحًا manṣūb sebagai khabar, bukan sifat yang menerangkan الْبَابُ.'
			)
		],
		exercise: {
			question: 'Pada أَصْبَحَ الْجَوُّ بَارِدًا, kasus apa yang dimiliki الْجَوُّ dan بَارِدًا?',
			answer: 'الْجَوُّ marfū‘ sebagai ism, بَارِدًا manṣūb sebagai khabar.',
			reason: 'Saudara kāna merafa‘kan ism dan menaṣabkan khabar, bukan sebaliknya seperti إِنَّ.'
		},
		sources: [awamil, nawasikhQatr, madinah(59, 'kāna dan saudara-saudaranya')],
		reviewStatus: 'draft'
	},
	{
		id: 'inna-sisters',
		title: 'Saudara inna: lākinna, la‘alla, ka’anna dan layta',
		arabicTerm: 'أَخَوَاتُ إِنَّ',
		summary:
			'Huruf-huruf ini masuk ke kalimat nominal dan menaṣabkan ism, sedangkan khabar tetap marfū‘.',
		keyRule:
			'Al-Ājurrūmiyyah menyebut إِنَّ dan أَنَّ dan saudara-saudaranya لَكِنَّ، كَأَنَّ، لَيْتَ dan لَعَلَّ sebagai huruf yang menaṣabkan ism dan merafa‘kan khabar. Setiap huruf membawa makna sendiri: لَكِنَّ “tetapi”, لَعَلَّ “mudah-mudahan”, كَأَنَّ “seolah-olah”, لَيْتَ “andai”.',
		limitation:
			'Khabar berupa satu kata sifat marfū‘. أَنَّ tidak dicontohkan karena ia membentuk klausa penjelas yang termasuk pokok bahasan klausa. Contoh لَكِنَّ berdiri sendiri; dalam pemakaian nyata ia biasanya muncul sesudah kalimat lain yang berlawanan.',
		examples: [
			ex(
				'is-lakinna',
				[
					plain('لَكِنَّ', 'tetapi', 'particle', 'Harf nāsikh · pertentangan'),
					nasb('الْكِتَابَ', 'buku itu', 'topic', 'Ism lākinna'),
					raf('قَدِيمٌ', 'lama (tidak baru)', 'predicate', 'Khabar lākinna', 'tanwin ḍamm')
				],
				'Tetapi buku itu lama.',
				'لَكِنَّ menaṣabkan الْكِتَابَ; khabar-nya قَدِيمٌ tetap marfū‘.'
			),
			ex(
				'is-laalla',
				[
					plain('لَعَلَّ', 'mudah-mudahan', 'particle', 'Harf nāsikh · harapan'),
					nasb('الطَّالِبَ', 'murid itu', 'topic', 'Ism la‘alla'),
					raf('حَاضِرٌ', 'hadir', 'predicate', 'Khabar la‘alla', 'tanwin ḍamm')
				],
				'Mudah-mudahan murid itu hadir.',
				'لَعَلَّ menyatakan harapan. Ism-nya الطَّالِبَ manṣūb, khabar-nya حَاضِرٌ marfū‘.'
			),
			ex(
				'is-kaanna',
				[
					plain('كَأَنَّ', 'seolah-olah', 'particle', 'Harf nāsikh · perumpamaan'),
					nasb('الْجَوَّ', 'cuaca itu', 'topic', 'Ism ka’anna'),
					raf('بَارِدٌ', 'dingin', 'predicate', 'Khabar ka’anna', 'tanwin ḍamm')
				],
				'Seolah-olah cuaca itu dingin.',
				'كَأَنَّ menyatakan perumpamaan. Ism-nya الْجَوَّ manṣūb, khabar-nya بَارِدٌ marfū‘.'
			),
			ex(
				'is-layta',
				[
					plain('لَيْتَ', 'andai', 'particle', 'Harf nāsikh · angan-angan (tamannī)'),
					nasb('الْكِتَابَ', 'buku itu', 'topic', 'Ism layta'),
					raf('جَدِيدٌ', 'baru', 'predicate', 'Khabar layta', 'tanwin ḍamm')
				],
				'Andai saja buku itu baru.',
				'لَيْتَ menyatakan angan-angan (tamannī). Bandingkan dengan لَيْسَ الْكِتَابُ جَدِيدًا: di sini ism manṣūb dan khabar marfū‘.'
			)
		],
		exercise: {
			question: 'Pada لَعَلَّ الطَّالِبَ حَاضِرٌ, mengapa الطَّالِبَ berfatḥah tetapi حَاضِرٌ berḍammah?',
			answer: 'Ism setelah لَعَلَّ manṣūb, sedangkan khabar-nya tetap marfū‘.',
			reason:
				'Pola saudara inna berlawanan dengan saudara kāna: ism naṣb, khabar rafa‘. Jangan tertukar: kelompok kāna merafa‘kan ism dan menaṣabkan khabar, kelompok inna sebaliknya.'
		},
		sources: [awamil, nawasikhQatr, madinah(60, 'inna dan saudara-saudaranya')],
		reviewStatus: 'draft'
	},
	{
		id: 'negation-nominal',
		title: 'Negasi kalimat nominal: laysa dan mā',
		arabicTerm: 'نَفْيُ الْجُمْلَةِ الِاسْمِيَّةِ',
		summary:
			'Kalimat nominal dinafikan dengan لَيْسَ, atau dengan مَا, yang pengaruhnya pada khabar berbeda menurut logat Arab yang dicatat para ahli nahwu.',
		keyRule:
			'لَيْسَ adalah saudara kāna: ism marfū‘, khabar manṣūb. Qaṭr an-Nadā menyebut bahwa مَا النَّافِيَةُ menurut orang Ḥijāz bekerja seperti لَيْسَ (khabar manṣūb), sedangkan pada logat Banī Tamīm, menurut penjelasan nahwu umum yang tidak dikutip dari sumber di bawah, مَا hanya menafikan dan mubtada’-khabar tetap marfū‘.',
		limitation:
			'Dua logat pemakaian مَا di sini berasal dari penjelasan nahwu klasik; matan Qaṭr an-Nadā hanya menyebut logat Ḥijāz, sedangkan logat Banī Tamīm tidak dikutip dari sumber di bawah. Dalam bahasa Arab modern, لَيْسَ jauh lebih lazim. Syarat-syarat tambahan agar مَا bekerja seperti لَيْسَ (misalnya urutan ism dan khabar) tidak dirinci. Sumber Madinah Arabic yang dikutip membahas مَا pada fi‘il lampau dan لَيْسَ pada kalimat nominal, bukan مَا pada kalimat nominal.',
		examples: [
			ex(
				'nn-laysa',
				[
					plain('لَيْسَ', 'tidak ada', 'verb', 'Fi‘il nāsikh · negatif'),
					raf('الطَّالِبُ', 'murid itu', 'topic', 'Ism laysa'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · bagian khabar'),
					jarr('الْبَيْتِ', 'rumah itu', 'predicate', 'Majrūr · bagian khabar laysa')
				],
				'Murid itu tidak ada di rumah.',
				'Khabar laysa boleh berupa syibh-jumlah: فِي الْبَيْتِ. Isim sesudah فِي tetap majrūr dengan kasrah; yang berkedudukan naṣb adalah gabungan فِي الْبَيْتِ sebagai khabar, sehingga tidak tampak fatḥah.'
			),
			ex(
				'nn-ma-hijazi',
				[
					plain('مَا', 'tidak', 'particle', 'Harf nafi · seperti laysa'),
					raf('الْكِتَابُ', 'buku itu', 'topic', 'Ism mā (seperti ism laysa)'),
					nasb('جَدِيدًا', 'baru', 'predicate', 'Khabar mā (seperti khabar laysa)', 'tanwin fatḥ')
				],
				'Buku itu tidak baru.',
				'Menurut logat Ḥijāz, مَا bekerja seperti لَيْسَ: ism marfū‘, khabar manṣūb.'
			),
			ex(
				'nn-ma-tamimi',
				[
					plain('مَا', 'tidak', 'particle', 'Harf nafi · tanpa pengaruh'),
					raf('الْكِتَابُ', 'buku itu', 'topic', 'Mubtada'),
					raf('جَدِيدٌ', 'baru', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Buku itu tidak baru.',
				'Pada logat Banī Tamīm, مَا hanya menafikan. Mubtada dan khabar tetap sama-sama marfū‘; terjemahan tidak berbeda dengan contoh sebelumnya.'
			)
		],
		exercise: {
			question: 'Apa beda i‘rab جَدِيدًا pada مَا الْكِتَابُ جَدِيدًا dan جَدِيدٌ pada مَا الْكِتَابُ جَدِيدٌ?',
			answer:
				'Pada contoh pertama مَا bekerja seperti لَيْسَ sehingga khabar manṣūb; pada contoh kedua مَا tidak berpengaruh sehingga khabar marfū‘.',
			reason:
				'Keduanya bermakna sama; yang berbeda adalah logat kabilah Arab (Ḥijāz dan Tamīm) yang kemudian dicatat para ahli nahwu.'
		},
		sources: [
			nawasikhQatr,
			awamil,
			madinah(31, 'kalimat positif dan negatif'),
			madinah(59, 'kāna dan saudara-saudaranya')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'la-jins',
		title: 'Lā nāfiyah li-l-jins: “tidak ada sama sekali”',
		arabicTerm: 'لَا النَّافِيَةُ لِلْجِنْسِ',
		summary:
			'لَا dapat menafikan keberadaan satu jenis secara keseluruhan: isim nakirah sesudahnya manṣūb tanpa tanwin.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb lā): لَا menaṣabkan isim nakirah tanpa tanwin bila لَا langsung diikuti isim itu dan tidak diulang; contohnya لَا رَجُلَ فِي الدَّارِ. Istilah ism lā dan khabar lā mengikuti Qaṭr an-Nadā, yang menyamakan لَا ini dengan إِنَّ: رَجُلَ ialah ism lā dan فِي الدَّارِ khabar-nya. Qaṭr an-Nadā juga merinci bahwa ism lā yang bukan muḍāf dan bukan syabīh bi-l-muḍāf mabnī atas fatḥah. Kartu memakai istilah Al-Ājurrūmiyyah (manṣūb tanpa tanwin).',
		limitation:
			'Hanya isim tunggal nakirah yang langsung mengikuti لَا. Isim ganda, jamak, muḍāf, لَا yang diulang dan لَا yang bekerja seperti لَيْسَ tidak dicakup. Fatḥah pada ism lā adalah tanda mabnī pada kedudukan naṣb (Qaṭr an-Nadā); label kasus pada kartu hanya menyederhanakannya.',
		examples: [
			ex(
				'lj-rajul',
				[
					plain('لَا', 'tidak ada', 'particle', 'Lā nāfiyah li-l-jins · harf nāsikh'),
					nasb('رَجُلَ', 'laki-laki', 'topic', 'Ism lā · nakirah, tanpa tanwin', 'fatḥa tanpa tanwin'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · bagian khabar'),
					jarr('الدَّارِ', 'rumah itu', 'predicate', 'Majrūr · bagian khabar lā')
				],
				'Tidak ada seorang laki-laki pun di dalam rumah.',
				'رَجُلَ tidak bertanwin: لَا menafikan seluruh jenis “laki-laki”. Khabar-nya syibh-jumlah فِي الدَّارِ.'
			),
			ex(
				'lj-talib',
				[
					plain('لَا', 'tidak ada', 'particle', 'Lā nāfiyah li-l-jins · harf nāsikh'),
					nasb('طَالِبَ', 'murid', 'topic', 'Ism lā · nakirah, tanpa tanwin', 'fatḥa tanpa tanwin'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · bagian khabar'),
					jarr('الصَّفِّ', 'kelas itu', 'predicate', 'Majrūr · bagian khabar lā')
				],
				'Tidak ada seorang murid pun di dalam kelas.',
				'Pola sama: لَا + isim nakirah tanpa tanwin + khabar syibh-jumlah.'
			),
			ex(
				'lj-kitab',
				[
					plain('لَا', 'tidak ada', 'particle', 'Lā nāfiyah li-l-jins · harf nāsikh'),
					nasb('كِتَابَ', 'buku', 'topic', 'Ism lā · nakirah, tanpa tanwin', 'fatḥa tanpa tanwin'),
					plain('عَلَى', 'di atas', 'predicate', 'Huruf jar · bagian khabar'),
					jarr('الْمَكْتَبِ', 'meja tulis itu', 'predicate', 'Majrūr · bagian khabar lā')
				],
				'Tidak ada buku sama sekali di atas meja.',
				'Khabar boleh memakai harf jar lain, misalnya عَلَى; isim sesudahnya tetap majrūr.'
			)
		],
		exercise: {
			question: 'Mengapa رَجُلَ pada لَا رَجُلَ فِي الدَّارِ tidak bertanwin?',
			answer: 'Karena ia ism لَا yang manṣūb tanpa tanwin saat nakirah dan langsung mengikuti لَا.',
			reason:
				'Tanpa tanwin itu menandai penafian seluruh jenis, bukan sekadar penafian satu orang (yang masih memungkinkan ada dua orang atau lebih).'
		},
		sources: [
			ajurrumiyyah('Bāb lā'),
			qatrAnNada('Bāb “an-nawāsikh …”, bagian إِنَّ (“wa mithlu inna lā n-nāfiyah li-l-jins”)'),
			madinah(61, 'lā penafi jenis')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'la-nahiyah',
		title: 'Lā nāhiyah: larangan yang menjazmkan',
		arabicTerm: 'لَا النَّاهِيَةُ',
		summary:
			'لَا larangan mendahului muḍāri‘ dan membuatnya majzūm. Ia berbeda dari لَا nāfiyah biasa, yang tidak mengubah i‘rab fi‘il.',
		keyRule:
			'Al-Ājurrūmiyyah (Bāb al-af‘āl) menyebut لَا pada larangan dan doa di antara huruf yang menjazmkan. Pada muḍāri‘ ṣaḥīḥ al-ākhir yang akhirnya tidak bersambung dengan apa pun, tanda jazm ialah sukūn: لَا تَكْتُبْ. لَا nāfiyah (penafian biasa) membiarkan muḍāri‘ tetap marfū‘: لَا تَكْتُبُ (“kamu tidak menulis”).',
		limitation:
			'Hanya muḍāri‘ ṣaḥīḥ al-ākhir orang kedua maskulin tunggal. Larangan untuk orang ketiga tidak dicontohkan. Fi‘il mu‘tal al-ākhir (jazm dengan membuang huruf ‘illah) dan af‘āl khamsah (jazm dengan membuang nūn) memiliki tanda jazm lain. Penggunaan لَا untuk doa tidak dicontohkan.',
		examples: [
			ex(
				'ln-nahy',
				[
					plain('لَا', 'jangan', 'particle', 'Harf nahi · menjazmkan'),
					mood('تَكْتُبْ', 'kamu menulis', 'Muḍāri‘ majzūm', 'jussive', 'sukūn'),
					plain('هُنَا', 'di sini', 'adjunct', 'Ẓarf makān · mabnī')
				],
				'Jangan menulis di sini.',
				'لَا di sini larangan. Akhir تَكْتُبْ majzūm dengan sukūn. Pelakunya ḍamīr mustatir (kata ganti tersembunyi) bermakna أَنْتَ “kamu”; awalan تَـ hanya menandai bentuk muḍāri‘.'
			),
			ex(
				'ln-nafy',
				[
					plain('لَا', 'tidak', 'particle', 'Negasi biasa · tidak menjazmkan'),
					mood('تَكْتُبُ', 'kamu menulis', 'Muḍāri‘ marfū‘', 'indicative', 'ḍamma'),
					plain('هُنَا', 'di sini', 'adjunct', 'Ẓarf makān · mabnī')
				],
				'Kamu tidak menulis di sini.',
				'Huruf dan kata yang sama dengan contoh sebelumnya, tetapi karena ini pernyataan, تَكْتُبُ tetap marfū‘ (ḍamma). تَكْتُبُ juga dapat berarti “dia (perempuan) menulis”; konteks menentukan.'
			),
			ex(
				'ln-taakhkhar',
				[
					plain('لَا', 'jangan', 'particle', 'Harf nahi · menjazmkan'),
					mood('تَتَأَخَّرْ', 'kamu terlambat', 'Muḍāri‘ majzūm', 'jussive', 'sukūn')
				],
				'Jangan terlambat.',
				'Contoh larangan paling pendek: partikel dan fi‘il. Tasydid pada tengah kata tetap, hanya akhir kata yang menjadi sukūn.'
			)
		],
		exercise: {
			question: 'Bagaimana membedakan لَا تَكْتُبْ dari لَا تَكْتُبُ?',
			answer:
				'Akhir fi‘il: sukūn (majzūm) berarti larangan, ḍamma (marfū‘) berarti penafian biasa.',
			reason:
				'Dua bentuk ini sama persis pada tulisan tanpa harakat; harakat akhir menentukan maknanya.'
		},
		sources: [
			ajurrumiyyah('Bāb al-af‘āl (huruf jawāzim: “wa lā fī n-nahy wa d-du‘ā’”)'),
			madinah(36, 'i‘rab fi‘il muḍāri‘'),
			madinah(31, 'kalimat positif dan negatif')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'hamzah',
		title: 'Pertanyaan ya atau tidak dengan hamzah',
		arabicTerm: 'الِاسْتِفْهَامُ بِالْهَمْزَةِ',
		summary:
			'Selain هَلْ, huruf أَ juga membuat kalimat tanya ya atau tidak. Hamzah ini ditulis menyatu dengan kata sesudahnya.',
		keyRule:
			'Hamzah istifhām (أَ) mendahului jumlah fi‘liyyah maupun ismiyyah dan tidak mengubah kasus unsur sesudahnya. Karena ditulis menyatu, أَكَتَبَ dan أَهُوَ masing-masing satu kata tertulis.',
		limitation:
			'Hanya dua pola dan satu sumber (Madinah Arabic, pelajaran 43); Al-Ājurrūmiyyah dan Qaṭr an-Nadā tidak membahasnya secara khusus. Hamzah dengan أَمْ (pertanyaan pilihan), hamzah yang bermakna lain (celaan, penegasan) dan jawaban نَعَمْ atau لَا tidak dicontohkan.',
		examples: [
			ex(
				'hz-verbal',
				[
					plain('أَكَتَبَ', 'apakah telah menulis', 'verb', 'Hamzah istifhām + fi‘il māḍī'),
					raf('الطَّالِبُ', 'murid itu', 'agent', 'Fā‘il'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih')
				],
				'Apakah murid itu telah menulis pelajaran tersebut?',
				'Hamzah menyatu dengan كَتَبَ, tetapi fā‘il tetap marfū‘ dan objek tetap manṣūb. Bandingkan dengan هَلْ كَتَبَ الطَّالِبُ الدَّرْسَ.'
			),
			ex(
				'hz-nominal',
				[
					plain('أَهُوَ', 'apakah dia', 'topic', 'Hamzah istifhām + mubtada (ḍamīr mabnī)'),
					raf('مُعَلِّمٌ', 'seorang guru', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Apakah dia seorang guru?',
				'هُوَ adalah ḍamīr mabnī yang menjadi mubtada; ia tidak diberi label kasus. Khabar مُعَلِّمٌ marfū‘.'
			)
		],
		exercise: {
			question: 'Berapa kata tertulis pada أَكَتَبَ, dan apa saja bagiannya?',
			answer: 'Satu kata: hamzah istifhām أَ dan fi‘il كَتَبَ.',
			reason: 'Hamzah tanya tidak bisa berdiri sendiri; ia selalu menempel pada kata sesudahnya.'
		},
		sources: [madinah(43, 'kata tanya (3 dari 3): هَلْ dan hamzah')],
		reviewStatus: 'draft'
	},
	{
		id: 'ism-istifham',
		title: 'Kata tanya berupa isim',
		arabicTerm: 'أَسْمَاءُ الِاسْتِفْهَامِ',
		summary:
			'مَنْ، مَا، مَاذَا، أَيْنَ، مَتَى، كَيْفَ، كَمْ dan لِمَاذَا menanyakan unsur tertentu, bukan hanya ya atau tidak. Tugasnya dalam kalimat berbeda-beda.',
		keyRule:
			'Dalam contoh di sini, setiap kata tanya menempati satu fungsi (pada kalimat lain fungsinya bisa berbeda, misalnya مَنْ dan مَا sebagai objek atau كَيْفَ sebagai keterangan keadaan): mubtada (مَنْ، مَا), khabar yang mendahului mubtada (أَيْنَ، كَيْفَ), objek yang mendahului fi‘il dan fā‘il-nya (مَاذَا), keterangan waktu atau sebab (مَتَى، لِمَاذَا) atau mubtada yang diikuti tamyīz (كَمْ). Kata-kata ini mabnī, sehingga tidak diberi label kasus.',
		limitation:
			'Satu analisis per kalimat. Para ahli nahwu juga mengurai مَاذَا sebagai مَا + ذَا, dan كَمْ serta كَيْفَ memiliki penggunaan lain. Al-Ājurrūmiyyah tidak membahas kata tanya. Qaṭr an-Nadā memakainya sebagai contoh dan membahas kata mabnī pada bagian pembukanya; rincian tiap kata tanya tidak diperiksa di sini. Sumber utama adalah tiga pelajaran Madinah Arabic.',
		examples: [
			ex(
				'iq-man',
				[
					plain('مَنْ', 'siapa', 'question', 'Ism istifhām · mubtada'),
					plain('كَتَبَ', 'telah menulis', 'verb', 'Fi‘il māḍī dalam khabar; fā‘il tersembunyi'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih dalam khabar')
				],
				'Siapa yang menulis pelajaran itu?',
				'مَنْ menanyakan pelaku. Ia mubtada; كَتَبَ الدَّرْسَ adalah jumlah fi‘liyyah yang menjadi khabar, dengan fā‘il tersirat هُوَ.'
			),
			ex(
				'iq-ma',
				[
					plain('مَا', 'apa', 'question', 'Ism istifhām · mubtada'),
					plain('هَذَا', 'ini', 'predicate', 'Isim isyārah · khabar')
				],
				'Apa ini?',
				'Dua kata mabnī: مَا menanyakan benda, هَذَا menjadi khabar. Keduanya tidak diberi label kasus.'
			),
			ex(
				'iq-madha',
				[
					plain('مَاذَا', 'apa', 'question', 'Ism istifhām · maf‘ūl bih yang mendahului'),
					plain('كَتَبَ', 'telah menulis', 'verb', 'Fi‘il māḍī'),
					raf('الطَّالِبُ', 'murid itu', 'agent', 'Fā‘il')
				],
				'Apa yang ditulis murid itu?',
				'مَاذَا menanyakan objek, jadi ia berfungsi sebagai maf‘ūl bih yang diletakkan di depan. Pelakunya الطَّالِبُ tetap marfū‘.'
			),
			ex(
				'iq-ayna',
				[
					plain('أَيْنَ', 'di mana', 'question', 'Ism istifhām · ẓarf makān, khabar yang mendahului'),
					raf('الْكِتَابُ', 'buku itu', 'topic', 'Mubtada yang diakhirkan')
				],
				'Di mana buku itu?',
				'أَيْنَ menanyakan tempat dan menjadi khabar yang mendahului mubtada الْكِتَابُ.'
			),
			ex(
				'iq-mata',
				[
					plain('مَتَى', 'kapan', 'question', 'Ism istifhām · ẓarf zamān'),
					mood('يَصِلُ', 'tiba', 'Fi‘il muḍāri‘', 'indicative', 'ḍamma'),
					raf('الْمُعَلِّمُ', 'guru itu', 'agent', 'Fā‘il')
				],
				'Kapan guru itu tiba?',
				'مَتَى menanyakan waktu dan menjadi keterangan waktu bagi يَصِلُ. Fā‘il الْمُعَلِّمُ marfū‘.'
			),
			ex(
				'iq-kayfa',
				[
					plain('كَيْفَ', 'bagaimana', 'question', 'Ism istifhām · khabar yang mendahului'),
					raf('الْحَالُ', 'keadaan itu', 'topic', 'Mubtada yang diakhirkan')
				],
				'Bagaimana keadaannya?',
				'كَيْفَ menanyakan keadaan dan menjadi khabar yang mendahului mubtada الْحَالُ.'
			),
			ex(
				'iq-kam',
				[
					plain('كَمْ', 'berapa', 'question', 'Ism istifhām · mubtada'),
					nasb('كِتَابًا', 'buku', 'adjunct', 'Tamyīz', 'tanwin fatḥ'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · bagian khabar'),
					jarr('الْحَقِيبَةِ', 'tas itu', 'predicate', 'Majrūr · bagian khabar')
				],
				'Berapa buku yang ada di dalam tas itu?',
				'كَمْ menanyakan jumlah; yang dihitung (tamyīz) berupa isim tunggal manṣūb: كِتَابًا. Khabar-nya فِي الْحَقِيبَةِ.'
			),
			ex(
				'iq-limadha',
				[
					plain('لِمَاذَا', 'mengapa', 'question', 'Ism istifhām dengan lām jarr · sebab'),
					plain('كَتَبَ', 'telah menulis', 'verb', 'Fi‘il māḍī'),
					raf('الطَّالِبُ', 'murid itu', 'agent', 'Fā‘il'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih')
				],
				'Mengapa murid itu menulis pelajaran tersebut?',
				'لِمَاذَا ditulis satu kata: lām jarr + مَاذَا. Ia menanyakan sebab; unsur lain tetap fā‘il marfū‘ dan objek manṣūb.'
			)
		],
		exercise: {
			question: 'Pada أَيْنَ الْكِتَابُ, mana yang khabar dan mana yang mubtada?',
			answer: 'أَيْنَ adalah khabar yang mendahului; الْكِتَابُ adalah mubtada yang diakhirkan.',
			reason: 'Kata tanya berada di depan, tetapi kasus الْكِتَابُ tetap marfū‘ sebagai mubtada.'
		},
		sources: [
			madinah(41, 'kata tanya (1 dari 3): مَنْ، مَا، مَاذَا، لِمَاذَا'),
			madinah(42, 'kata tanya (2 dari 3): مَتَى، أَيْنَ، كَمْ، كَيْفَ'),
			mubtadaQatr
		],
		reviewStatus: 'draft'
	},
	{
		id: 'khabar-types',
		title: 'Bentuk khabar dan khabar yang mendahului',
		arabicTerm: 'أَنْوَاعُ الْخَبَرِ وَتَقْدِيمُهُ',
		summary:
			'Khabar dapat berupa jumlah ismiyyah, atau syibh-jumlah yang diletakkan di depan mubtada nakirah.',
		keyRule:
			'Khabar berupa jumlah (kalimat) memerlukan rābiṭ, biasanya ḍamīr yang kembali ke mubtada. Qaṭr an-Nadā juga menyebut bahwa khabar boleh mendahului mubtada. Bila mubtada nakirah dan khabar berupa syibh-jumlah, urutannya khabar dahulu: فِي الْحَقِيبَةِ كِتَابٌ.',
		limitation:
			'Khabar jumlah fi‘liyyah dibahas pada kelompok pertama. Syarat lengkap khabar yang wajib atau boleh mendahului, dan aturan bahwa khabar tertentu tidak boleh mendahului fi‘il nāsikh, tidak dirinci di sini.',
		examples: [
			ex(
				'kt-jumlah',
				[
					raf('الطَّالِبُ', 'murid itu', 'topic', 'Mubtada pertama'),
					raf('كِتَابُهُ', 'bukunya', 'predicate', 'Mubtada kedua · bagian khabar'),
					raf('جَدِيدٌ', 'baru', 'predicate', 'Khabar mubtada kedua', 'tanwin ḍamm')
				],
				'Murid itu, bukunya baru.',
				'كِتَابُهُ جَدِيدٌ adalah jumlah ismiyyah yang menjadi khabar bagi الطَّالِبُ. Akhiran ـهُ pada كِتَابُهُ kembali ke الطَّالِبُ dan menjadi rābiṭ.'
			),
			ex(
				'kt-muqaddam-jar',
				[
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · bagian khabar yang mendahului'),
					jarr('الْحَقِيبَةِ', 'tas itu', 'predicate', 'Majrūr · bagian khabar yang mendahului'),
					raf('كِتَابٌ', 'sebuah buku', 'topic', 'Mubtada yang diakhirkan', 'tanwin ḍamm')
				],
				'Di dalam tas ada sebuah buku.',
				'Mubtada كِتَابٌ nakirah dan khabar-nya syibh-jumlah, sehingga khabar diletakkan di depan. Mubtada tetap marfū‘.'
			),
			ex(
				'kt-muqaddam-inda',
				[
					nasb('عِنْدَ', 'di sisi / pada', 'predicate', 'Ẓarf makān · khabar yang mendahului; muḍāf'),
					jarr('الطَّالِبِ', 'murid itu', 'predicate', 'Muḍāf ilaih · bagian khabar'),
					raf('كِتَابٌ', 'sebuah buku', 'topic', 'Mubtada yang diakhirkan', 'tanwin ḍamm')
				],
				'Murid itu mempunyai sebuah buku.',
				'عِنْدَ + isim menyatakan kepemilikan. عِنْدَ berstatus naṣb sebagai ẓarf, muḍāf ilaih-nya jarr, dan mubtada كِتَابٌ marfū‘.'
			),
			ex(
				'kt-laysa-muqaddam',
				[
					plain('لَيْسَ', 'tidak ada', 'verb', 'Fi‘il nāsikh · negatif'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · khabar laysa yang mendahului'),
					jarr('الْحَقِيبَةِ', 'tas itu', 'predicate', 'Majrūr · bagian khabar laysa'),
					raf('كِتَابٌ', 'buku', 'topic', 'Ism laysa yang diakhirkan', 'tanwin ḍamm')
				],
				'Tidak ada buku di dalam tas.',
				'Khabar لَيْسَ (فِي الْحَقِيبَةِ) mendahului ism-nya كِتَابٌ. Ism laysa tetap marfū‘; khabar-nya syibh-jumlah, sehingga فِي tidak diberi label kasus dan الْحَقِيبَةِ majrūr. Pada لَيْسَ urutan ini lazim, tetapi tidak wajib.'
			),
			ex(
				'kt-inna-muqaddam',
				[
					plain('إِنَّ', 'sesungguhnya', 'particle', 'Harf nāsikh'),
					plain('فِي', 'di dalam', 'predicate', 'Huruf jar · khabar inna yang mendahului'),
					jarr('الدَّارِ', 'rumah itu', 'predicate', 'Majrūr · bagian khabar inna'),
					nasb('رَجُلًا', 'seorang laki-laki', 'topic', 'Ism inna yang diakhirkan', 'tanwin fatḥ')
				],
				'Sesungguhnya di dalam rumah ada seorang laki-laki.',
				'Ism inna nakirah dan khabar-nya syibh-jumlah, jadi khabar didahulukan. Ism-nya رَجُلًا manṣūb dan bertanwin, berbeda dari لَا رَجُلَ فِي الدَّارِ (lā nāfiyah li-l-jins), yang ism-nya tanpa tanwin. Qaṭr an-Nadā (bab nawāsikh) menyebut bahwa khabar inna hanya boleh berada di tengah, di depan ism-nya, bila berupa ẓarf atau jar–majrūr.'
			)
		],
		exercise: {
			question: 'Pada فِي الْحَقِيبَةِ كِتَابٌ, mengapa كِتَابٌ berḍammah padahal ia di akhir kalimat?',
			answer: 'Karena كِتَابٌ adalah mubtada yang diakhirkan, dan mubtada marfū‘.',
			reason:
				'Kasus mengikuti fungsi, bukan urutan kata. Khabar yang mendahului tidak mengubah status mubtada.'
		},
		sources: [
			mubtadaQatr,
			ajurrumiyyah('Bāb al-mubtada’ wa-l-khabar'),
			awamil,
			madinah(58, 'kalimat nominal')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'two-objects',
		title: 'Fi‘il dengan dua objek',
		arabicTerm: 'الْفِعْلُ ذُو الْمَفْعُولَيْنِ',
		summary: 'Sebagian fi‘il memerlukan dua objek, dan keduanya manṣūb.',
		keyRule:
			'Pada أَعْطَى, objek pertama ialah penerima dan objek kedua benda yang diberikan. Pada kelompok ظَنَّ, dua objek itu asalnya mubtada dan khabar (Al-Ājurrūmiyyah, Bāb ظَنَنْتُ wa akhawātuhā); keduanya menjadi manṣūb. Madinah Arabic mengenalkan fi‘il transitif yang berobjek satu, dua atau tiga.',
		limitation:
			'Hanya satu fi‘il tipe أَعْطَى dan satu fi‘il tipe ظَنَّ, masing-masing dengan isim tunggal. Daftar fi‘il tipe أَعْطَى tidak ada pada sumber yang dikutip; judul pelajaran Madinah tentang dua objek menyebut kelompok ظَنَّ. Fi‘il berobjek tiga tidak dicontohkan.',
		examples: [
			ex(
				'to-aata',
				[
					plain('أَعْطَى', 'telah memberi', 'verb', 'Fi‘il māḍī · berobjek dua'),
					raf('الْمُعَلِّمُ', 'guru itu', 'agent', 'Fā‘il'),
					nasb('الطَّالِبَ', 'murid itu', 'object', 'Maf‘ūl bih pertama (penerima)'),
					nasb(
						'كِتَابًا',
						'sebuah buku',
						'object2',
						'Maf‘ūl bih kedua (yang diberikan)',
						'tanwin fatḥ'
					)
				],
				'Guru itu memberi murid itu sebuah buku.',
				'Dua objek, keduanya manṣūb. Urutan umum: penerima dahulu, benda yang diberikan kemudian.'
			),
			ex(
				'to-zanna',
				[
					plain('ظَنَنْتُ', 'aku mengira', 'verb', 'Fi‘il māḍī + تُ (pelaku “saya”) · berobjek dua'),
					nasb('الطَّالِبَ', 'murid itu', 'object', 'Maf‘ūl bih pertama (asalnya mubtada)'),
					nasb('مُجْتَهِدًا', 'rajin', 'object2', 'Maf‘ūl bih kedua (asalnya khabar)', 'tanwin fatḥ')
				],
				'Aku mengira murid itu rajin.',
				'Tanpa ظَنَنْتُ, kalimatnya الطَّالِبُ مُجْتَهِدٌ (mubtada dan khabar marfū‘). Setelah ظَنَّ keduanya manṣūb.'
			)
		],
		exercise: {
			question: 'Apa yang membedakan objek pertama dan kedua pada أَعْطَى الْمُعَلِّمُ الطَّالِبَ كِتَابًا?',
			answer: 'Objek pertama adalah penerima (الطَّالِبَ), objek kedua benda yang diberikan (كِتَابًا).',
			reason:
				'Yang menentukan adalah maknanya; urutan penerima lebih dahulu adalah urutan yang lazim, bukan satu-satunya.'
		},
		sources: [
			ajurrumiyyah('Bāb ظَنَنْتُ wa akhawātuhā'),
			ajurrumiyyah('Bāb al-maf‘ūl bih'),
			madinah(33, 'fi‘il transitif dan intransitif'),
			madinah(63, 'fi‘il berobjek dua: ظَنَّ dan saudara-saudaranya')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'agreement-plural',
		title: 'Fi‘il dan pelaku jamak: VSO dan SVO',
		arabicTerm: 'مُطَابَقَةُ الْفِعْلِ لِلْفَاعِلِ الْجَمْعِ',
		summary:
			'Fi‘il yang mendahului pelaku jamak tetap berbentuk tunggal, sedangkan fi‘il yang didahului pelaku jamak memuat kata ganti pelaku jamak (wāw jamā‘ah).',
		keyRule:
			'Qaṭr an-Nadā (Bāb al-fā‘il): tanda dual atau jamak tidak melekat pada fi‘il yang diikuti fā‘il yang disebut. Karena itu: كَتَبَ الطُّلَّابُ. Bila pelaku disebut lebih dahulu, kalimat menjadi jumlah ismiyyah dan fi‘il memuat ḍamīr pelaku jamak, yaitu wāw jamā‘ah yang melekat: الطُّلَّابُ كَتَبُوا.',
		limitation:
			'Hanya jamak maskulin berakal, satu jamak taksir (الطُّلَّابُ) dan satu jamak sālim (الْمُعَلِّمُونَ). Bentuk jamak feminin, jamak benda tak berakal, dual dan bentuk lain yang disebut Qaṭr an-Nadā tidak dicakup. Kesesuaian fi‘il jamak setelah mubtada tidak dinyatakan pada sumber yang dikutip; perlu sumber tambahan.',
		examples: [
			ex(
				'ag-vso-tullab',
				[
					plain('كَتَبَ', 'telah menulis', 'verb', 'Fi‘il māḍī · tunggal'),
					raf('الطُّلَّابُ', 'para murid', 'agent', 'Fā‘il · jamak taksir'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih')
				],
				'Para murid telah menulis pelajaran itu.',
				'Fi‘il mendahului pelaku jamak, jadi tetap كَتَبَ (tunggal). Fā‘il الطُّلَّابُ marfū‘.'
			),
			ex(
				'ag-svo-tullab',
				[
					raf('الطُّلَّابُ', 'para murid', 'topic', 'Mubtada · jamak taksir'),
					plain(
						'كَتَبُوا',
						'telah menulis',
						'predicate',
						'Fi‘il māḍī jamak; wāw adalah fā‘il · khabar jumlah'
					),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih dalam khabar')
				],
				'Para murid telah menulis pelajaran itu.',
				'Pelaku disebut lebih dahulu sebagai mubtada, jadi fi‘il berbentuk jamak: كَتَبُوا. Wāw jamā‘ah menjadi fā‘il dan rābiṭ ke الطُّلَّابُ.'
			),
			ex(
				'ag-vso-muallimun',
				[
					plain('كَتَبَ', 'telah menulis', 'verb', 'Fi‘il māḍī · tunggal'),
					raf('الْمُعَلِّمُونَ', 'para guru', 'agent', 'Fā‘il · jamak mudzakkar sālim', 'wāw'),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih')
				],
				'Para guru telah menulis pelajaran itu.',
				'Fā‘il jamak sālim marfū‘ dengan wāw. Fi‘il tetap tunggal karena mendahului pelaku.'
			),
			ex(
				'ag-svo-muallimun',
				[
					raf('الْمُعَلِّمُونَ', 'para guru', 'topic', 'Mubtada · jamak mudzakkar sālim', 'wāw'),
					plain(
						'كَتَبُوا',
						'telah menulis',
						'predicate',
						'Fi‘il māḍī jamak; wāw adalah fā‘il · khabar jumlah'
					),
					nasb('الدَّرْسَ', 'pelajaran itu', 'object', 'Maf‘ūl bih dalam khabar')
				],
				'Para guru telah menulis pelajaran itu.',
				'Perhatikan dua wāw berbeda: wāw pada الْمُعَلِّمُونَ penanda rafa‘ jamak sālim, wāw pada كَتَبُوا adalah ḍamīr pelaku.'
			)
		],
		exercise: {
			question: 'Mengapa fi‘il كَتَبَ tunggal pada كَتَبَ الطُّلَّابُ, tetapi كَتَبُوا pada الطُّلَّابُ كَتَبُوا?',
			answer:
				'Karena fi‘il yang mendahului pelaku tetap tunggal; bila pelaku mendahului, fi‘il memuat wāw jamā‘ah, yaitu ḍamīr yang menjadi fā‘il-nya.',
			reason:
				'Urutan kata mengubah struktur: kalimat verbal (VSO) lawan kalimat nominal dengan khabar jumlah fi‘liyyah (SVO).'
		},
		sources: [qatrAnNada('Bāb “al-fā‘il marfū‘”'), ajurrumiyyah('Bāb al-fā‘il')],
		reviewStatus: 'draft'
	}
];

/**
 * Every G-04 example on /kaidah/kalimat/: the original six groups, the ten of issue #17, the six
 * mood and command groups of KB-05a, then KB-05b. KB-05b stays last.
 */
export const allSentenceRules: readonly SentenceRule[] = [
	...sentenceRules,
	...sentenceExtraRules,
	...sentenceMoodRules,
	...sentenceKb05bRules
];

export function validateExtraSentenceRules(rules: readonly SentenceRule[]): string[] {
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
