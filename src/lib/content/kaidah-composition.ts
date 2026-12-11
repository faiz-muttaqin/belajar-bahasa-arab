/**
 * G-06: staged composition practice, phrase to sentence to clause to short paragraph.
 *
 * Nothing here is new Arabic or a new rule. Every item points at an example that already exists
 * in the G-03, G-04 and G-05 rule modules (by rule and example ID); `kaidah-registry.ts` copies
 * the Arabic and the Indonesian translation from that example. Only the instruction, the reason
 * for the order and the paragraph prompts are new Indonesian text, written from the existing
 * example explanation and the existing rule. All items stay `draft` (ADR-004 D-9).
 *
 * Kept light (no imports of the rule modules) so the evidence list can use the item IDs.
 */
export type CompositionLevel = 'frasa' | 'kalimat' | 'klausa' | 'paragraf';

export const COMPOSITION_LEVEL_LABELS: Record<CompositionLevel, string> = {
	frasa: 'Tahap 1 · Frasa',
	kalimat: 'Tahap 2 · Kalimat',
	klausa: 'Tahap 3 · Dua klausa',
	paragraf: 'Tahap 4 · Paragraf pendek'
};

export type ExampleRef = { ruleId: string; exampleId: string };

/** Put the units of one source example in the order the rule gives. */
export type OrderTask = {
	id: string;
	level: 'frasa' | 'kalimat' | 'klausa';
	/** Kaidah this task practises; its competencies come from `kaidah-competencies.ts`. */
	kaidahId: string;
	source: ExampleRef;
	/** Names the roles in order, so the learner has to match each word to a role. */
	instruction: string;
	/** Why this order, in Indonesian, restating the rule and the example explanation. */
	reason: string;
};

export const orderTasks: readonly OrderTask[] = [
	{
		id: 'kaidah-compose-frasa-naat',
		level: 'frasa',
		kaidahId: 'g03.naat-agreement',
		source: { ruleId: 'naat-agreement', exampleId: 'feminine-adjective' },
		instruction: 'Susun frasa nomina sesuai arti: man‘ūt lebih dulu, na‘at (sifat) sesudahnya.',
		reason:
			'Na‘at mengikuti man‘ūt dalam i‘rab serta ma‘rifah atau nakirahnya. Pada contoh ini keduanya juga sama-sama feminin tunggal; keduanya nakirah dan marfū‘.'
	},
	{
		id: 'kaidah-compose-frasa-idafah',
		level: 'frasa',
		kaidahId: 'g03.idafah-jar',
		source: { ruleId: 'idafah-jar', exampleId: 'idafah-door' },
		instruction: 'Susun iḍāfah: muḍāf lebih dulu, muḍāf ilaih sesudahnya.',
		reason:
			'Muḍāf tidak bertanwin; muḍāf ilaih berada sesudahnya dan majrūr. Susunan ini frasa, belum kalimat.'
	},
	{
		id: 'kaidah-compose-frasa-jar-idafah',
		level: 'frasa',
		kaidahId: 'g03.idafah-jar',
		source: { ruleId: 'idafah-jar', exampleId: 'preposition-idafah' },
		instruction: 'Susun frasa dengan ḥarf jarr: ḥarf jarr, lalu muḍāf, lalu muḍāf ilaih.',
		reason:
			'Ḥarf jarr membuat isim sesudahnya majrūr; isim itu sendiri menjadi muḍāf dan memberi jarr kepada muḍāf ilaih. Kedua isim berkasrah karena alasan yang berbeda.'
	},
	{
		id: 'kaidah-compose-kalimat-verbal',
		level: 'kalimat',
		kaidahId: 'g04.verbal',
		source: { ruleId: 'verbal', exampleId: 'verbal-past' },
		instruction: 'Susun kalimat verbal: fi‘il lebih dulu, lalu fā‘il, lalu maf‘ūl bih.',
		reason:
			'Pada jumlah fi‘liyyah fi‘il membuka kalimat. Fā‘il marfū‘ dan maf‘ūl bih manṣūb; akhir kata berbeda karena fungsi, bukan karena makna kamus.'
	},
	{
		id: 'kaidah-compose-kalimat-inna',
		level: 'kalimat',
		kaidahId: 'g04.nawasikh',
		source: { ruleId: 'nawasikh', exampleId: 'nawasikh-inna' },
		instruction: 'Susun kalimat dengan إِنَّ: إِنَّ, lalu ism-nya, lalu khabar-nya.',
		reason:
			'إِنَّ menyebabkan ism-nya manṣūb, sedangkan khabar-nya tetap marfū‘. Urutan ini mengikuti pola nāsikh pada kaidah G-04.'
	},
	{
		id: 'kaidah-compose-kalimat-khabar-muqaddam',
		level: 'kalimat',
		kaidahId: 'g04.khabar-types',
		source: { ruleId: 'khabar-types', exampleId: 'kt-muqaddam-jar' },
		instruction:
			'Susun kalimat nominal: khabar yang berupa syibh-jumlah di depan, lalu mubtada’ yang nakirah.',
		reason:
			'Bila mubtada’ nakirah dan khabarnya syibh-jumlah, khabar diletakkan di depan. Mubtada’ tetap marfū‘.'
	},
	{
		id: 'kaidah-compose-klausa-then',
		level: 'klausa',
		kaidahId: 'g05.coordination',
		source: { ruleId: 'coordination', exampleId: 'then-sequence' },
		instruction:
			'Susun dua klausa tindakan sesuai arti: klausa pertama, penghubung urutan, klausa kedua.',
		reason:
			'ثُمَّ menandai urutan berjeda antartindakan. Fā‘il klausa kedua berupa ḍamīr mustatir dan mengacu kepada murid pada klausa pertama.'
	},
	{
		id: 'kaidah-compose-klausa-condition',
		level: 'klausa',
		kaidahId: 'g05.conditions',
		source: { ruleId: 'conditions', exampleId: 'if-study' },
		instruction:
			'Susun kalimat syarat sesuai arti: إِنْ, lalu fi‘l asy-syarṭ (belajar), lalu jawāb asy-syarṭ (berhasil).',
		reason:
			'Dalam pola syarat dan jawāb yang sederhana, fi‘l asy-syarṭ dan jawābnya sama-sama majzūm karena إِنْ.'
	},
	{
		id: 'kaidah-compose-kalimat-amr',
		level: 'kalimat',
		kaidahId: 'g04.amr',
		source: { ruleId: 'amr', exampleId: 'am-iftahi-bab' },
		instruction:
			'Susun kalimat perintah kepada satu perempuan: fi‘il amr lebih dulu, lalu objeknya.',
		reason:
			'Amr membuka kalimat. Nūn pada تَفْتَحِينَ gugur sehingga menjadi اِفْتَحِي, dan objeknya manṣūb.'
	},
	{
		id: 'kaidah-compose-kalimat-an-li',
		level: 'kalimat',
		kaidahId: 'g04.an-li-nasb',
		source: { ruleId: 'an-li-nasb', exampleId: 'an-jalasa-liyaqraa' },
		instruction:
			'Susun kalimat tujuan: fi‘il lampau, pelaku, lalu lām kay bersama muḍāri‘ manṣūb, lalu objeknya.',
		reason:
			'Lām kay melekat pada muḍāri‘ dan menaṣabkannya: لِيَقْرَأَ. Pelaku disebut sesudah fi‘il lampau, dan objek muḍāri‘ ada di akhir.'
	},
	{
		id: 'kaidah-compose-kalimat-lam',
		level: 'kalimat',
		kaidahId: 'g04.lam-majzum',
		source: { ruleId: 'lam-majzum', exampleId: 'lm-lam-yabni-baytan' },
		instruction: 'Susun kalimat penafian lampau: لَمْ, lalu muḍāri‘ majzūm, lalu objeknya.',
		reason:
			'لَمْ harus langsung mendahului muḍāri‘ yang dijazmkannya. Pada fi‘il nāqiṣ jazm tampak sebagai gugurnya yā’ akhir: يَبْنِ.'
	},
	{
		id: 'kaidah-compose-kalimat-lan',
		level: 'kalimat',
		kaidahId: 'g04.lan-mansub',
		source: { ruleId: 'lan-mansub', exampleId: 'ln-lan-yabniya-baytan' },
		instruction: 'Susun kalimat penafian masa depan: لَنْ, lalu muḍāri‘ manṣūb, lalu objeknya.',
		reason:
			'لَنْ harus langsung mendahului muḍāri‘ yang dinaṣabkannya. Pada fi‘il nāqiṣ yā’ akhir tetap dan berfatḥa: يَبْنِيَ.'
	},
	{
		id: 'kaidah-compose-kalimat-khamsah',
		level: 'kalimat',
		kaidahId: 'g04.af-al-khamsah',
		source: { ruleId: 'af-al-khamsah', exampleId: 'kh-tullab-lan-yaktubu' },
		instruction:
			'Susun kalimat nominal dengan khabar berupa kalimat verbal: pelaku jamak, لَنْ, fi‘il khamsah, lalu keterangan tempat.',
		reason:
			'Setelah لَنْ nūn pada يَكْتُبُونَ gugur dan hasilnya يَكْتُبُوا. Pelaku jamak disebut lebih dulu sebagai mubtada’.'
	},
	{
		id: 'kaidah-compose-kalimat-masdar',
		level: 'kalimat',
		kaidahId: 'g04.masdar-sarih',
		source: { ruleId: 'masdar-sarih', exampleId: 'ms-min-almuhimm-an-taktuba' },
		instruction:
			'Susun kalimat dengan maṣdar mu’awwal: khabar yang mendahului, lalu أَنْ, muḍāri‘ manṣūb dan objeknya.',
		reason:
			'مِنَ الْمُهِمِّ adalah khabar yang mendahului. أَنْ تَكْتُبَ الدَّرْسَ berfungsi sebagai mubtada’ yang diakhirkan dan dibaca seperti maṣdar.'
	},
	{
		id: 'kaidah-compose-frasa-bilangan-urutan',
		level: 'frasa',
		kaidahId: 'g03.ordinal-numbers',
		source: { ruleId: 'ordinal-numbers', exampleId: 'on-feminine' },
		instruction:
			'Susun frasa: man‘ūt mu’annath lebih dulu, lalu bilangan urutan mu’annath sebagai na‘t.',
		reason:
			'Bilangan urutan adalah na‘t: ia mengikuti man‘ūt dalam jenis, ma‘rifah dan kasus. Karena السَّنَةُ mu’annath, bilangan urutannya berakhiran ـَة.'
	},
	{
		id: 'kaidah-compose-kalimat-munada',
		level: 'kalimat',
		kaidahId: 'g04.munada',
		source: { ruleId: 'munada', exampleId: 'mn-mudhaf' },
		instruction:
			'Susun seruan: يَا, munādā muḍāf, muḍāf ilaih, lalu kalimat nominal (mubtada’ dan khabar).',
		reason:
			'Ḥarf nidā’ membuka seruan. Munādā muḍāf manṣūb dan muḍāf ilaih-nya majrūr; kalimat sesudahnya berdiri sendiri sebagai mubtada’ dan khabar.'
	},
	{
		id: 'kaidah-compose-kalimat-taajjub',
		level: 'kalimat',
		kaidahId: 'g04.taajjub',
		source: { ruleId: 'taajjub', exampleId: 'tj-train' },
		instruction: 'Susun ungkapan takjub: مَا, lalu fi‘il berpola أَفْعَلَ, lalu isim yang dikagumi.',
		reason:
			'Pola مَا أَفْعَلَ diikuti isim manṣūb: مَا mubtada’, fi‘il māḍī dengan fā‘il ḍamīr yang kembali ke مَا, dan isim sesudahnya maf‘ūl bih.'
	},
	{
		id: 'kaidah-compose-kalimat-tafdil',
		level: 'kalimat',
		kaidahId: 'g04.ism-tafdil',
		source: { ruleId: 'ism-tafdil', exampleId: 'tf-min-big' },
		instruction:
			'Susun perbandingan: mubtada’, isim tafḍīl sebagai khabar, مِنَ, lalu yang dibandingkan.',
		reason:
			'Isim tafḍīl tanpa الْ dan tanpa muḍāf ilaih diikuti مِنْ; isim sesudahnya majrūr. Bentuknya tetap tunggal mudzakkar.'
	}
];

/**
 * One paragraph step: choose the sentence that adds the relation named by `adds`.
 * The right answer is checkable from data: it is the only choice whose clause card has a span of
 * that kind (verified in the unit tests), not a judgement about style or order.
 */
export type ParagraphTask = {
	id: string;
	/** Stage of `clauseParagraph` this step follows (`tahap-2` to `tahap-4`). */
	stageId: 'tahap-2' | 'tahap-3' | 'tahap-4';
	kaidahId: string;
	prompt: string;
	adds: 'relative' | 'reason' | 'contrast';
	correct: ExampleRef;
	distractors: readonly [ExampleRef, ExampleRef];
	reason: string;
};

export const paragraphTasks: readonly ParagraphTask[] = [
	{
		id: 'kaidah-compose-paragraf-silah',
		stageId: 'tahap-2',
		kaidahId: 'g05.relative-clauses',
		prompt:
			'Paragraf baru berisi kalimat pertama. Pilih kalimat kedua yang menyebut murid itu lagi dan menerangkannya dengan ṣilah (klausa relatif).',
		adds: 'relative',
		correct: { ruleId: 'relative-clauses', exampleId: 'relative-male' },
		distractors: [
			{ ruleId: 'conditions', exampleId: 'if-study' },
			{ ruleId: 'adjuncts', exampleId: 'circumstance' }
		],
		reason:
			'Kalimat yang benar memakai الَّذِي: klausa sesudahnya (ṣilah) menerangkan murid itu. Dua pilihan lain tidak punya ṣilah.'
	},
	{
		id: 'kaidah-compose-paragraf-sebab',
		stageId: 'tahap-3',
		kaidahId: 'g05.reasons',
		prompt: 'Pilih kalimat ketiga yang menjelaskan keadaan murid dengan klausa sebab.',
		adds: 'reason',
		correct: { ruleId: 'reasons', exampleId: 'because-sentence' },
		distractors: [
			{ ruleId: 'coordination', exampleId: 'then-sequence' },
			{ ruleId: 'relative-clauses', exampleId: 'relative-female' }
		],
		reason:
			'Kalimat yang benar memakai لِأَنَّ untuk membuka klausa sebab. Dua pilihan lain menyatakan urutan dan ṣilah, bukan sebab.'
	},
	{
		id: 'kaidah-compose-paragraf-kontras',
		stageId: 'tahap-4',
		kaidahId: 'g05.contrast',
		prompt: 'Pilih kalimat keempat yang menutup dengan kontras.',
		adds: 'contrast',
		correct: { ruleId: 'contrast', exampleId: 'but-lesson' },
		distractors: [
			{ ruleId: 'reasons', exampleId: 'because-of-noun' },
			{ ruleId: 'conditions', exampleId: 'if-read' }
		],
		reason:
			'Kalimat yang benar memakai لَكِنَّ (di sini dengan ḍamīr ـهُ) untuk mempertentangkan dua sifat. Dua pilihan lain menyatakan sebab dan syarat.'
	}
];

export const compositionItemIds: readonly { id: string; kaidahId: string }[] = [
	...orderTasks.map(({ id, kaidahId }) => ({ id, kaidahId })),
	...paragraphTasks.map(({ id, kaidahId }) => ({ id, kaidahId }))
];

/**
 * Deterministic order for the word pool, never equal to the answer.
 * A fixed rotation instead of a random shuffle keeps prerendered HTML identical on every build.
 */
export function poolOrder(length: number, seed: number): number[] {
	const indexes = Array.from({ length }, (_, index) => index);
	if (length < 2) return indexes;
	// Reverse, then rotate by a seed-dependent amount that keeps the result away from the identity.
	const reversed = indexes.reverse();
	const shift = seed % length;
	const rotated = [...reversed.slice(shift), ...reversed.slice(0, shift)];
	return rotated.every((value, index) => value === index) ? reversed : rotated;
}
