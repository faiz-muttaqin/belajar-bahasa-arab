/**
 * G-05: extra analysis exercises, so that every group has at least three questions.
 *
 * Each exercise points at one example of its group, in the same reveal style as the first
 * exercise of the group (`ClauseRule.exercise`). The answers are written by the project from the
 * rule sources; they check the analysis, not the translation. All stay `draft` (ADR-004 D-9).
 */
import type { ClauseRule } from './clause-rules.js';

export type ClauseExercise = {
	id: string;
	ruleId: ClauseRule['id'];
	/** The example of the group this question analyses. */
	exampleId: string;
	question: string;
	answer: string;
	reason: string;
};

export const clauseExercises: readonly ClauseExercise[] = [
	{
		id: 'coordination-then',
		ruleId: 'coordination',
		exampleId: 'then-sequence',
		question: 'Pada دَخَلَ الطَّالِبُ ثُمَّ جَلَسَ, apa yang ditandai ثُمَّ, dan siapa fā‘il جَلَسَ?',
		answer: 'ثُمَّ menandai urutan dengan jeda. Fā‘il جَلَسَ tersirat (هُوَ) dan kembali ke الطَّالِبُ.',
		reason: 'Fā‘il tidak ditulis lagi bila pelaku kedua sama dengan pelaku pertama.'
	},
	{
		id: 'coordination-subjects',
		ruleId: 'coordination',
		exampleId: 'coordinated-subjects',
		question: 'Mengapa وَالطَّالِبُ berḍammah pada جَاءَ الْمُعَلِّمُ وَالطَّالِبُ?',
		answer:
			'Karena di-‘aṭf-kan pada الْمُعَلِّمُ yang marfū‘ sebagai fā‘il. Ma‘ṭūf mengikuti i‘rab ma‘ṭūf ‘alaih.',
		reason: 'Wāw ‘aṭf hanya menyambung; kasus kata sesudahnya ikut unsur awal.'
	},
	{
		id: 'relative-female',
		ruleId: 'relative-clauses',
		exampleId: 'relative-female',
		question: 'Pada الطَّالِبَةُ الَّتِي تَكْتُبُ الدَّرْسَ مُجْتَهِدَةٌ, mana ṣilah dan mana khabar utama?',
		answer: 'Ṣilah-nya تَكْتُبُ الدَّرْسَ. Khabar utamanya مُجْتَهِدَةٌ.',
		reason:
			'Klausa sesudah الَّتِي menerangkan الطَّالِبَةُ; khabar milik mubtada’ itu datang sesudah klausa tersebut.'
	},
	{
		id: 'relative-male-object',
		ruleId: 'relative-clauses',
		exampleId: 'relative-male',
		question: 'Pada الطَّالِبُ الَّذِي يَقْرَأُ الْكِتَابَ مُجْتَهِدٌ, mengapa الْكِتَابَ manṣūb sedangkan الطَّالِبُ marfū‘?',
		answer:
			'الْكِتَابَ adalah maf‘ūl bih يَقْرَأُ di dalam ṣilah, sedangkan الطَّالِبُ adalah mubtada’ kalimat utama.',
		reason: 'Setiap kata di-i‘rab menurut perannya di dalam klausa tempat ia berada.'
	},
	{
		id: 'conditions-read',
		ruleId: 'conditions',
		exampleId: 'if-read',
		question:
			'Sebutkan fi‘l asy-syarṭ dan jawāb asy-syarṭ pada إِنْ تَقْرَأْ تَفْهَمْ, serta i‘rab keduanya.',
		answer: 'Fi‘l asy-syarṭ-nya تَقْرَأْ dan jawāb-nya تَفْهَمْ. Keduanya majzūm dengan sukūn.',
		reason: 'إِنْ menjazmkan dua fi‘il muḍāri‘ sekaligus.'
	},
	{
		id: 'conditions-fa',
		ruleId: 'conditions',
		exampleId: 'if-nominal-result',
		question: 'Mengapa jawāb pada إِنْ تَدْرُسْ فَأَنْتَ نَاجِحٌ diawali فَـ?',
		answer:
			'Jawāb-nya jumlah ismiyyah, yang tidak dapat langsung mengikuti partikel syarat jazm, sehingga dihubungkan dengan فَـ.',
		reason:
			'Qaṭr an-Nadā menyebut bahwa jawāb yang tidak layak langsung mengikuti partikel syarat dikaitkan dengan فَـ.'
	},
	{
		id: 'reasons-khabar',
		ruleId: 'reasons',
		exampleId: 'because-sentence',
		question: 'Pada الطَّالِبُ فَرِحٌ لِأَنَّ الدَّرْسَ سَهْلٌ, apa khabar أَنَّ (dalam لِأَنَّ) dan apa i‘rab-nya?',
		answer: 'Khabar-nya سَهْلٌ, marfū‘ dengan tanwin ḍamm.',
		reason: 'Ism أَنَّ manṣūb (الدَّرْسَ), khabar-nya marfū‘.'
	},
	{
		id: 'reasons-genitive',
		ruleId: 'reasons',
		exampleId: 'because-of-noun',
		question: 'Mengapa الْمَرَضِ berkasrah pada غَابَ الطَّالِبُ بِسَبَبِ الْمَرَضِ?',
		answer:
			'الْمَرَضِ adalah muḍāf ilaih bagi سَبَبِ, sehingga majrūr. Kata سَبَبِ sendiri majrūr oleh huruf بِـ.',
		reason: 'بِسَبَبِ adalah frasa, bukan klausa yang diawali nāsikh.'
	},
	{
		id: 'contrast-pronoun',
		ruleId: 'contrast',
		exampleId: 'but-lesson',
		question: 'Pada الدَّرْسُ طَوِيلٌ لَكِنَّهُ مُفِيدٌ, apa ism dan khabar لَكِنَّ?',
		answer: 'Ism-nya ḍamīr ـهُ yang menempel pada لَكِنَّهُ. Khabar-nya مُفِيدٌ, marfū‘.',
		reason: 'Ḍamīr yang menempel pada harf nāsikh menjadi ism-nya.'
	},
	{
		id: 'contrast-font',
		ruleId: 'contrast',
		exampleId: 'but-font',
		question: 'Mengapa الْخَطَّ berfatḥah pada الْكِتَابُ صَغِيرٌ لَكِنَّ الْخَطَّ كَبِيرٌ?',
		answer: 'Karena sesudah لَكِنَّ bertasydid, isim sesudahnya manṣūb sebagai ism-nya.',
		reason:
			'Bandingkan dengan لَكِنْ tanpa tasydid yang tidak menaṣabkan; lihat kelompok “Lākin dan lākinna”.'
	},
	{
		id: 'adjuncts-hal',
		ruleId: 'adjuncts',
		exampleId: 'circumstance',
		question: 'Mengapa مُبْتَسِمًا pada جَاءَ الطَّالِبُ مُبْتَسِمًا bukan maf‘ūl bih?',
		answer:
			'مُبْتَسِمًا bukan sesuatu yang dikenai perbuatan datang. Ia sifat nakirah yang menerangkan keadaan الطَّالِبُ saat datang, jadi ḥāl.',
		reason: 'Ḥāl menjawab pertanyaan “bagaimana keadaannya?”, bukan “apa yang dikenai perbuatan?”.'
	},
	{
		id: 'adjuncts-tamyiz',
		ruleId: 'adjuncts',
		exampleId: 'number-tamyiz',
		question: 'Pada اشْتَرَيْتُ عِشْرِينَ كِتَابًا, mana tamyīz dan apa i‘rab-nya?',
		answer: 'Tamyīz-nya كِتَابًا, manṣūb dengan tanwin fatḥ.',
		reason: 'Untuk bilangan 11–99, tamyīz tunggal dan manṣūb.'
	},
	{
		id: 'istitsna-subject',
		ruleId: 'istitsna-edge',
		exampleId: 'incomplete-subject',
		question: 'Pada مَا جَاءَ إِلَّا الْمُعَلِّمُ, apa yang menentukan i‘rab الْمُعَلِّمُ?',
		answer:
			'Perannya sebagai fā‘il جَاءَ. Mustatsnā minhu tidak disebut, sehingga إِلَّا tidak menentukan i‘rab-nya.',
		reason: 'Pada kalimat nāqiṣ, kata sesudah إِلَّا mengikuti perannya dalam kalimat.'
	},
	{
		id: 'istitsna-object',
		ruleId: 'istitsna-edge',
		exampleId: 'incomplete-object',
		question: 'Mengapa الْكِتَابَ manṣūb pada مَا قَرَأْتُ إِلَّا الْكِتَابَ? Apakah karena إِلَّا?',
		answer: 'Bukan karena إِلَّا. الْكِتَابَ manṣūb karena menjadi maf‘ūl bih قَرَأْتُ.',
		reason: 'Bandingkan dengan الْمُعَلِّمُ yang marfū‘ sebagai fā‘il pada kalimat tak lengkap lain.'
	},
	{
		id: 'lakin-noun',
		ruleId: 'lakin-lakinna',
		exampleId: 'lakinna-noun',
		question: 'Sebutkan ism dan khabar لَكِنَّ pada الدَّرْسُ سَهْلٌ لَكِنَّ الْكِتَابَ طَوِيلٌ.',
		answer: 'Ism-nya الْكِتَابَ (manṣūb) dan khabar-nya طَوِيلٌ (marfū‘).',
		reason: 'لَكِنَّ bertasydid bekerja seperti إِنَّ.'
	},
	{
		id: 'lakin-pronoun',
		ruleId: 'lakin-lakinna',
		exampleId: 'lakin-pronoun',
		question: 'Apa beda ḍamīr pada لَكِنَّهُ مُفِيدٌ dengan هُوَ pada لَكِنْ هُوَ مُفِيدٌ?',
		answer:
			'Pada لَكِنَّهُ, ـهُ menempel dan menjadi ism لَكِنَّ. Pada لَكِنْ هُوَ, هُوَ berdiri sendiri sebagai mubtada’.',
		reason: 'Tasydid menunjukkan harf nāsikh; tanpa tasydid, harfnya tidak bekerja.'
	},
	{
		id: 'tamyiz-eleven',
		ruleId: 'tamyiz-numbers',
		exampleId: 'range-eleven',
		question: 'Mengapa أَحَدَ عَشَرَ berfatḥah pada حَضَرَ أَحَدَ عَشَرَ طَالِبًا, padahal bilangan itu fā‘il?',
		answer:
			'Kedua bagian bilangan 11 mabnī ‘alā al-fatḥ, sehingga kasusnya tidak tampak pada harakat.',
		reason: 'Harakat tetap pada kata mabnī tidak menunjukkan kasus.'
	},
	{
		id: 'tamyiz-three',
		ruleId: 'tamyiz-numbers',
		exampleId: 'range-three-ten',
		question: 'Mengapa كُتُبٍ majrūr setelah ثَلَاثَةَ pada اشْتَرَيْتُ ثَلَاثَةَ كُتُبٍ?',
		answer: 'Karena كُتُبٍ adalah muḍāf ilaih bagi ثَلَاثَةَ; bilangan 3–10 diikuti jamak majrūr.',
		reason: 'Bandingkan dengan bilangan 11–99 yang diikuti tamyīz tunggal manṣūb.'
	},
	{
		id: 'hal-verbal',
		ruleId: 'hal-types',
		exampleId: 'hal-verbal',
		question: 'Siapa fā‘il يَبْتَسِمُ pada جَاءَ الطَّالِبُ يَبْتَسِمُ, dan apa kedudukan klausanya?',
		answer:
			'Fā‘il-nya tersirat (هُوَ) dan kembali ke الطَّالِبُ. Klausa يَبْتَسِمُ berkedudukan ḥāl, di tempat naṣb.',
		reason: 'Ḍamīr tersirat itu menghubungkan klausa ḥāl dengan ṣāḥib al-ḥāl.'
	},
	{
		id: 'hal-compare',
		ruleId: 'hal-types',
		exampleId: 'hal-single',
		question: 'Apa beda فَرِحًا pada جَاءَ الطَّالِبُ فَرِحًا dengan فَرِحٌ pada جَاءَ الطَّالِبُ وَهُوَ فَرِحٌ?',
		answer:
			'فَرِحًا adalah ḥāl mufrad yang manṣūb. فَرِحٌ adalah khabar yang marfū‘ di dalam klausa ḥāl وَهُوَ فَرِحٌ.',
		reason: 'Naṣb pada ḥāl jumlah melekat pada seluruh klausa, bukan pada tiap katanya.'
	}
];

export function exercisesForRule(ruleId: ClauseRule['id']): readonly ClauseExercise[] {
	return clauseExercises.filter((exercise) => exercise.ruleId === ruleId);
}
