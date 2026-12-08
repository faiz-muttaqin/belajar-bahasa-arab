/** Original Indonesian explanations and example sentences based on cited grammar rules.
 * Status remains draft; references validate rule/lexeme, not necessarily every new sentence.
 * No examples copied from course materials. */
export const nisbahSources = {
	grammar: {
		label: 'LibreTexts · Introduction to Arabic II, Grammar (1)',
		href: 'https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01:_Myself_and_My_Family/1.06:_Grammar_(1)',
		license: 'CC BY 4.0',
		usage: 'Kaidah nisbah dan ma‘rifah; tidak menyalin teks atau latihan'
	},
	agreement: {
		label: 'Madinah Arabic · Lesson 9 Part 2',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-9/part-2',
		license: 'View-only',
		usage: 'Rujukan kesesuaian na‘at; contoh dibuat mandiri'
	},
	ajurrumiyyah: {
		label: 'Al-Ājurrūmiyyah (Wikisource Arab) · bab mubtada’ wa-khabar dan bab na‘at',
		href: 'https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A7%D9%84%D9%86%D8%AD%D9%88',
		license: 'CC BY-SA 4.0 (salinan digital); teks asli domain publik',
		usage: 'Mubtada’ marfū‘; na‘at mengikuti dalam i‘rab dan ta‘rīf/tankīr; tidak menyalin contoh'
	},
	arabic: {
		label: 'Wiktionary · عربي',
		href: 'https://en.wiktionary.org/wiki/عربي',
		license: 'CC BY-SA 4.0/GFDL',
		usage: 'Pemeriksaan lema, bukan izin menyalin contoh'
	},
	official: {
		label: 'Wiktionary · رسمي',
		href: 'https://en.wiktionary.org/wiki/رسمي',
		license: 'CC BY-SA 4.0/GFDL',
		usage: 'Pemeriksaan lema, bukan izin menyalin contoh'
	},
	digital: {
		label: 'Wiktionary · رقمي',
		href: 'https://en.wiktionary.org/wiki/رقمي',
		license: 'CC BY-SA 4.0/GFDL',
		usage: 'Pemeriksaan lema, bukan izin menyalin contoh'
	},
	medical: {
		label: 'Wiktionary · طبي',
		href: 'https://en.wiktionary.org/wiki/طبي',
		license: 'CC BY-SA 4.0/GFDL',
		usage: 'Pemeriksaan lema, bukan izin menyalin contoh'
	}
} as const;

export type NisbahSourceId = keyof typeof nisbahSources;

export const nisbahRules = [
	{
		id: 'nisbah-gender',
		title: 'Nisbah: sifat yang menyatakan hubungan',
		arabic: 'نِسْبَةٌ',
		explanation:
			'Kata sifat nisbah dibentuk dari sebuah kata benda untuk menyatakan hubungan dengannya, misalnya dengan bahasa, bidang atau sistem. Bentuk maskulin berakhir dengan ـِيّ dan bentuk feminin dengan ـِيَّة (عَرَبِيٌّ, عَرَبِيَّةٌ). Tidak setiap kata benda dapat dijadikan nisbah hanya dengan menambahkan akhiran ini; periksa kamus.',
		sourceIds: ['grammar', 'arabic', 'official'] as const
	},
	{
		id: 'nisbah-agreement',
		title: 'Sifat mengikuti kata benda yang diterangkan',
		arabic: 'النَّعْتُ وَالْمَنْعُوتُ',
		explanation:
			'Dalam frasa sifat, na‘at terletak sesudah kata benda dan mengikutinya dalam gender, jumlah, ma‘rifah atau nakirah, dan akhiran i‘rab. Contoh: رِسَالَةٌ رَسْمِيَّةٌ adalah frasa “sebuah surat resmi”, sedangkan الرِّسَالَةُ الرَّسْمِيَّةُ adalah “surat resmi itu”. Catatan: jamak benda tak berakal diikuti sifat feminin tunggal, misalnya مَعْلُومَاتٌ رَسْمِيَّةٌ; catatan ini belum dicek ke sumber tingkat bab.',
		sourceIds: ['grammar', 'agreement', 'ajurrumiyyah', 'official'] as const
	},
	{
		id: 'nisbah-predicate',
		title: 'Bedakan sifat dalam frasa dan khabar',
		arabic: 'الْمُبْتَدَأُ وَالْخَبَرُ',
		explanation:
			'الْمَوْقِعُ الرَّسْمِيُّ merupakan frasa “situs resmi itu”. Tetapi الْمَوْقِعُ رَسْمِيٌّ menjadi kalimat “situs itu resmi”: na‘at harus sama ma‘rifah atau nakirahnya dengan kata benda, sehingga sifat nakirah yang marfū‘ sesudah kata benda ma‘rifah di sini bukan na‘at, melainkan khabar bagi mubtada’. Ini simpulan dari kaidah na‘at, bukan kutipan sumber. Jangan menyimpulkan setiap dua kata Arab merupakan kalimat lengkap.',
		sourceIds: ['ajurrumiyyah', 'official'] as const
	}
] as const;

export type NisbahTask = {
	id: string;
	arabic: string;
	question: string;
	answer: string;
	lexicalSource: NisbahSourceId;
	ruleId: (typeof nisbahRules)[number]['id'];
	status: 'draft';
};

export const nisbahTasks: readonly NisbahTask[] = [
	{
		id: 'nis-01',
		arabic: 'كِتَابٌ عَرَبِيٌّ',
		question: 'Bagian mana menyatakan hubungan dengan bahasa?',
		answer: 'عَرَبِيٌّ menerangkan كِتَابٌ: buku berbahasa Arab; keduanya tidak tertentu (nakirah).',
		lexicalSource: 'arabic',
		ruleId: 'nisbah-gender',
		status: 'draft'
	},
	{
		id: 'nis-02',
		arabic: 'رِسَالَةٌ رَسْمِيَّةٌ',
		question: 'Mengapa sifat di akhir memakai bentuk feminin?',
		answer: 'رِسَالَةٌ feminin; رَسْمِيَّةٌ mengikuti gendernya dalam frasa “surat resmi”.',
		lexicalSource: 'official',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-03',
		arabic: 'مَلَفٌّ رَقْمِيٌّ',
		question: 'Apa makna sifat dalam konteks berkas?',
		answer: 'رَقْمِيٌّ berarti digital; frasa ini menunjuk sebuah berkas digital.',
		lexicalSource: 'digital',
		ruleId: 'nisbah-gender',
		status: 'draft'
	},
	{
		id: 'nis-04',
		arabic: 'مَجَلَّةٌ طِبِّيَّةٌ',
		question: 'Apakah طِبِّيَّةٌ di sini kata benda yang berdiri sendiri atau sifat?',
		answer:
			'Sifat. Kata ini berarti “medis” dan menerangkan مَجَلَّةٌ; bentuknya feminin mengikuti مَجَلَّةٌ.',
		lexicalSource: 'medical',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-05',
		arabic: 'بَيَانٌ رَسْمِيٌّ',
		question: 'Tentukan kata yang berarti resmi.',
		answer:
			'رَسْمِيٌّ adalah sifat resmi untuk بَيَانٌ, sehingga keseluruhan berarti suatu pernyataan resmi.',
		lexicalSource: 'official',
		ruleId: 'nisbah-gender',
		status: 'draft'
	},
	{
		id: 'nis-06',
		arabic: 'خِدْمَةٌ رَقْمِيَّةٌ',
		question: 'Bagaimana kesesuaian gender bekerja?',
		answer: 'خِدْمَةٌ dan رَقْمِيَّةٌ sama-sama feminin; artinya layanan digital.',
		lexicalSource: 'digital',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-07',
		arabic: 'مَوْقِعٌ رَسْمِيٌّ',
		question: 'Apakah ini sudah pasti satu kalimat berita lengkap?',
		answer:
			'Tidak. Dalam pembacaan frasa dasar, keduanya nakirah dan رَسْمِيٌّ menjadi sifat: sebuah situs resmi.',
		lexicalSource: 'official',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-08',
		arabic: 'نُسْخَةٌ رَقْمِيَّةٌ',
		question: 'Apa sifat yang menjelaskan salinan?',
		answer: 'رَقْمِيَّةٌ berarti digital dan memakai bentuk feminin mengikuti نُسْخَةٌ: salinan digital.',
		lexicalSource: 'digital',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-09',
		arabic: 'تَقْرِيرٌ طِبِّيٌّ',
		question: 'Bidang apa yang dinyatakan oleh nisbah?',
		answer: 'طِبِّيٌّ berkaitan dengan kedokteran, sehingga frasa berarti laporan medis.',
		lexicalSource: 'medical',
		ruleId: 'nisbah-gender',
		status: 'draft'
	},
	{
		id: 'nis-10',
		arabic: 'مَعْلُومَاتٌ رَسْمِيَّةٌ',
		question: 'Mengapa sifat berbentuk feminin tunggal meski kata pertama jamak?',
		answer:
			'Dalam bahasa Arab baku modern, jamak benda tak berakal seperti مَعْلُومَاتٌ lazim diikuti sifat feminin tunggal: informasi resmi.',
		lexicalSource: 'official',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-11',
		arabic: 'الْكِتَابُ الْعَرَبِيُّ',
		question: 'Apa fungsi الْـ pada kedua kata?',
		answer: 'Keduanya ma‘rifah; الْعَرَبِيُّ menerangkan الْكِتَابُ, yakni buku berbahasa Arab itu.',
		lexicalSource: 'arabic',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-12',
		arabic: 'الرِّسَالَةُ الرَّسْمِيَّةُ',
		question: 'Bedakan bentuk ini dari رِسَالَةٌ رَسْمِيَّةٌ.',
		answer:
			'الـ pada kedua kata membuat frasa ini ma‘rifah (tertentu): surat resmi itu, bukan sembarang surat resmi.',
		lexicalSource: 'official',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-13',
		arabic: 'الْمَلَفُّ الرَّقْمِيُّ',
		question: 'Apa tanda sifat ini termasuk bagian dari frasa benda yang sama?',
		answer:
			'Sifat ikut memakai الـ seperti kata bendanya (sama-sama ma‘rifah), dan gender serta akhiran i‘rabnya juga sama; artinya berkas digital itu. Bandingkan الْمَلَفُّ رَقْمِيٌّ, yang merupakan kalimat.',
		lexicalSource: 'digital',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-14',
		arabic: 'الْمَجَلَّةُ الطِّبِّيَّةُ',
		question: 'Bagaimana bentuk ini berbeda dari مَجَلَّةٌ طِبِّيَّةٌ?',
		answer: 'Kedua unsur kini ma‘rifah dengan الْـ: majalah medis itu.',
		lexicalSource: 'medical',
		ruleId: 'nisbah-agreement',
		status: 'draft'
	},
	{
		id: 'nis-15',
		arabic: 'الْمَوْقِعُ رَسْمِيٌّ',
		question: 'Kata kedua menjadi na‘at atau khabar?',
		answer: 'رَسْمِيٌّ adalah khabar yang nakirah bagi mubtada’ yang ma‘rifah: “situs itu resmi”.',
		lexicalSource: 'official',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	},
	{
		id: 'nis-16',
		arabic: 'الرِّسَالَةُ رَسْمِيَّةٌ',
		question: 'Apa berita utama dalam kalimat ini?',
		answer:
			'Bahwa surat tersebut resmi. رَسْمِيَّةٌ adalah khabar feminin; kalau na‘at, bentuknya الرَّسْمِيَّةُ.',
		lexicalSource: 'official',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	},
	{
		id: 'nis-17',
		arabic: 'الْخِدْمَةُ رَقْمِيَّةٌ',
		question: 'Terjemahkan makna kalimat, bukan hanya dua kata lepas.',
		answer: 'Layanan itu bersifat digital. الْخِدْمَةُ mubtada’, رَقْمِيَّةٌ khabar.',
		lexicalSource: 'digital',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	},
	{
		id: 'nis-18',
		arabic: 'التَّقْرِيرُ طِبِّيٌّ',
		question: 'Apakah kedua kata sama-sama ma‘rifah?',
		answer:
			'Tidak. التَّقْرِيرُ ma‘rifah, طِبِّيٌّ nakirah berfungsi sebagai khabar: laporan itu bersifat medis.',
		lexicalSource: 'medical',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	},
	{
		id: 'nis-19',
		arabic: 'هَذَا مَلَفٌّ رَقْمِيٌّ',
		question: 'Apa peran kata tunjuk هَذَا?',
		answer:
			'هَذَا adalah mubtada’ (kata tunjuk untuk benda maskulin tunggal yang dekat). مَلَفٌّ adalah khabar, dan رَقْمِيٌّ adalah na‘at bagi مَلَفٌّ, bukan khabar tersendiri: “Ini sebuah berkas digital.”',
		lexicalSource: 'digital',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	},
	{
		id: 'nis-20',
		arabic: 'هَذِهِ صَفْحَةٌ رَسْمِيَّةٌ',
		question: 'Mengapa memilih هَذِهِ, bukan هَذَا?',
		answer:
			'صَفْحَةٌ termasuk feminin, sehingga kata tunjuknya هَذِهِ. صَفْحَةٌ adalah khabar dan رَسْمِيَّةٌ adalah na‘at yang menerangkannya: “Ini sebuah halaman resmi.”',
		lexicalSource: 'official',
		ruleId: 'nisbah-predicate',
		status: 'draft'
	}
];

export function validateNisbahTasks(tasks: readonly NisbahTask[]): string[] {
	const issues: string[] = [];
	if (tasks.length !== 20) issues.push('Expected 20 independently authored practice stimuli');
	const ids = new Set<string>();
	const examples = new Set<string>();
	for (const task of tasks) {
		if (ids.has(task.id)) issues.push(`Duplicate ID: ${task.id}`);
		ids.add(task.id);
		if (examples.has(task.arabic.normalize('NFC'))) issues.push(`Duplicate stimulus: ${task.id}`);
		examples.add(task.arabic.normalize('NFC'));
		if (!task.arabic || !task.question.trim() || !task.answer.trim())
			issues.push(`Missing practice content: ${task.id}`);
		if (!Object.hasOwn(nisbahSources, task.lexicalSource))
			issues.push(`Missing lexical source: ${task.id}`);
		if (!nisbahRules.some((rule) => rule.id === task.ruleId))
			issues.push(`Unknown rule: ${task.id}`);
	}
	return issues;
}
