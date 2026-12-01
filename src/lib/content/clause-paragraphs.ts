/**
 * G-05: from two clauses to a short paragraph (issue #18).
 *
 * The paragraph is built in four stages from four sentences that already exist in clause-rules.ts,
 * so no Arabic is invented and every span keeps the labelled tokens of its original card. Only the
 * Indonesian text is new: what each sentence does for the paragraph, and the links between
 * sentences (same subject, repeated action, shared topic). Nothing is derived by a parser. All
 * stay `draft` (ADR-004 D-9); the whole group waits for the single end-to-end ustadz review.
 */
import { clauseRules, type ClauseExample, type ClauseSpanKind } from './clause-rules.js';

export type ParagraphLinkKind = 'topic' | 'athaf' | 'relative' | 'reason' | 'contrast';

export const PARAGRAPH_LINK_LABELS: Record<ParagraphLinkKind, string> = {
	topic: 'Pokok yang sama',
	athaf: '‘Aṭf',
	relative: 'Ṣilah',
	reason: 'Sebab',
	contrast: 'Kontras'
};

export type ParagraphSentence = {
	id: string;
	/** The clause card this sentence is, by rule and example id. */
	ref: { ruleId: string; exampleId: string };
	/** What this sentence does for the paragraph, in Indonesian. */
	role: string;
	/** How selected spans serve the paragraph, by span id of the example. */
	spanRoles: Readonly<Record<string, string>>;
};

export type ParagraphLink = {
	kind: ParagraphLinkKind;
	/** Sentence ids; `from` comes later in the paragraph than `to`. */
	from: string;
	to: string;
	/** The Arabic word in each sentence, copied from the example. */
	fromWord: string;
	toWord: string;
	label: string;
	note: string;
};

export type ParagraphStage = {
	id: string;
	title: string;
	intro: string;
	/** Sentences read so far, in paragraph order. The last one is new in this stage. */
	sentenceIds: readonly string[];
	/** Which kind of clause relation the new sentence adds. */
	adds: ClauseSpanKind;
};

export type ClauseParagraph = {
	id: string;
	title: string;
	intro: string;
	sentences: readonly ParagraphSentence[];
	stages: readonly ParagraphStage[];
	links: readonly ParagraphLink[];
	limits: string;
	reviewStatus: 'draft';
};

export const clauseParagraph: ClauseParagraph = {
	id: 'murid-rajin',
	title: 'Dari dua klausa ke paragraf pendek',
	intro:
		'Satu kalimat yang berisi dua klausa dapat tumbuh menjadi paragraf. Pada tiap tahap, satu kalimat ditambahkan dan satu hubungan klausa baru muncul: ‘aṭf, ṣilah, sebab, lalu kontras. Perhatikan bagaimana tiap klausa berperan dalam paragraf, bukan hanya dalam kalimatnya sendiri.',
	sentences: [
		{
			id: 'p1',
			ref: { ruleId: 'coordination', exampleId: 'and-two-actions' },
			role: 'Membuka paragraf: menyebut murid dan dua tindakannya.',
			spanRoles: {
				first: 'Tindakan pertama; murid dan bukunya diperkenalkan di sini.',
				join: 'وَ menyambung tindakan kedua tanpa menulis ulang pelaku.',
				next: 'Objek tindakan kedua; pelajaran muncul pertama kali di sini.'
			}
		},
		{
			id: 'p2',
			ref: { ruleId: 'relative-clauses', exampleId: 'relative-male' },
			role: 'Memberi penilaian: murid yang membaca buku itu rajin.',
			spanRoles: {
				topic: 'Menyebut kembali murid yang sama, kini sebagai mubtada’.',
				relative: 'الَّذِي mengikat klausa sesudahnya pada murid itu.',
				sila: 'Ṣilah menyebut lagi perbuatan membaca, kini dengan fi‘il muḍāri‘ يَقْرَأُ, sebagai ciri murid.',
				predicate: 'Khabar utama: penilaian yang menjadi inti kalimat.'
			}
		},
		{
			id: 'p3',
			ref: { ruleId: 'reasons', exampleId: 'because-sentence' },
			role: 'Menjelaskan keadaan murid dengan sebab.',
			spanRoles: {
				main: 'Keadaan murid: senang.',
				link: 'لِأَنَّ membuka klausa sebab.',
				reason: 'Sebab: sifat pelajaran yang tadi ditulis murid.'
			}
		},
		{
			id: 'p4',
			ref: { ruleId: 'contrast', exampleId: 'but-lesson' },
			role: 'Menutup dengan pembanding: pelajaran itu panjang, tetapi bermanfaat.',
			spanRoles: {
				main: 'Sifat pelajaran yang tampak sebagai kekurangan.',
				link: 'لَكِنَّ membalik kesan dengan informasi yang berlawanan.',
				contrast: 'Penilaian akhir: manfaat pelajaran itu.'
			}
		}
	],
	stages: [
		{
			id: 'tahap-1',
			title: 'Tahap 1. Dua klausa dalam satu kalimat',
			intro:
				'Mulailah dari satu kalimat yang berisi dua klausa tindakan, disambung dengan وَ. Pelaku disebut sekali; pada klausa kedua ia diwakili ḍamīr tersirat.',
			sentenceIds: ['p1'],
			adds: 'link'
		},
		{
			id: 'tahap-2',
			title: 'Tahap 2. Kalimat kedua memakai ṣilah, lalu memberi penilaian',
			intro:
				'Kalimat kedua mengambil murid yang sama dan memakai perbuatan membaca sebagai ṣilah. Perbuatan yang tadi diceritakan dengan قَرَأَ kini, dengan يَقْرَأُ, menerangkan siapa muridnya.',
			sentenceIds: ['p1', 'p2'],
			adds: 'relative'
		},
		{
			id: 'tahap-3',
			title: 'Tahap 3. Kalimat ketiga menambahkan sebab',
			intro:
				'Kalimat ketiga menjelaskan keadaan murid dengan klausa sebab. Isi klausa sebab itu menunjuk kembali pada pelajaran yang disebut di kalimat pertama.',
			sentenceIds: ['p1', 'p2', 'p3'],
			adds: 'reason'
		},
		{
			id: 'tahap-4',
			title: 'Tahap 4. Kalimat keempat menutup dengan kontras',
			intro:
				'Kalimat keempat kembali ke pelajaran dan membandingkan dua sifatnya. Kontras memberi paragraf kesimpulan yang tidak sepihak.',
			sentenceIds: ['p1', 'p2', 'p3', 'p4'],
			adds: 'contrast'
		}
	],
	links: [
		{
			kind: 'topic',
			from: 'p2',
			to: 'p1',
			fromWord: 'الطَّالِبُ',
			toWord: 'الطَّالِبُ',
			label: 'Murid yang sama',
			note: 'Kalimat kedua mengulang الطَّالِبُ. Pada kalimat pertama ia fā‘il, pada kalimat kedua mubtada’; kata yang sama berperan lain.'
		},
		{
			kind: 'relative',
			from: 'p2',
			to: 'p1',
			fromWord: 'يَقْرَأُ',
			toWord: 'قَرَأَ',
			label: 'Ṣilah menyebut lagi perbuatan membaca',
			note: 'Ṣilah يَقْرَأُ الْكِتَابَ memakai fi‘il dan objek yang sama dengan قَرَأَ … الْكِتَابَ pada kalimat pertama; bentuk fi‘ilnya berganti dari māḍī ke muḍāri‘.'
		},
		{
			kind: 'reason',
			from: 'p3',
			to: 'p1',
			fromWord: 'الدَّرْسَ',
			toWord: 'الدَّرْسَ',
			label: 'Sebab menunjuk pelajaran',
			note: 'Klausa sebab membicarakan pelajaran yang ditulis murid pada kalimat pertama. الدَّرْسَ manṣūb di sini sebagai ism أَنَّ, sedangkan di kalimat pertama sebagai maf‘ūl bih.'
		},
		{
			kind: 'contrast',
			from: 'p4',
			to: 'p3',
			fromWord: 'الدَّرْسُ',
			toWord: 'الدَّرْسَ',
			label: 'Pelajaran dinilai dua kali',
			note: 'Kalimat ketiga menilai pelajaran “mudah”; kalimat keempat menilainya “panjang” dan “bermanfaat”. لَكِنَّ bekerja di dalam kalimat keempat saja: ia mempertentangkan “panjang” dengan “bermanfaat”.'
		}
	],
	limits:
		'Paragraf ini ditulis dari empat contoh klausa proyek, bukan teks Arab yang disalin. Hubungan antarkalimat dalam teks Arab sungguhan juga memakai penghubung antarkalimat (misalnya وَ atau فَـ di awal kalimat) dan pronomina yang tidak dibahas di sini. Masih draf dan belum ditinjau ustadz.',
	reviewStatus: 'draft'
};

/** The original clause example a paragraph sentence stands for. Throws when content and paragraph drift. */
export function paragraphExample(sentence: ParagraphSentence): ClauseExample {
	const example = clauseRules
		.find((rule) => rule.id === sentence.ref.ruleId)
		?.examples.find((item) => item.id === sentence.ref.exampleId);
	if (!example)
		throw new Error(`Missing clause example ${sentence.ref.ruleId}/${sentence.ref.exampleId}`);
	return example;
}

/** The sentence as written: tokens in span order, joined by single spaces. */
export function paragraphSentenceText(sentence: ParagraphSentence): string {
	return paragraphExample(sentence)
		.spans.flatMap((span) => span.tokens.map((token) => token.arabic))
		.join(' ');
}

const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu;
export const bare = (text: string) => text.normalize('NFC').replace(MARKS, '');

export function validateClauseParagraph(paragraph: ClauseParagraph): string[] {
	const errors: string[] = [];
	const ids = new Set<string>();
	for (const sentence of paragraph.sentences) {
		if (ids.has(sentence.id)) errors.push(`${sentence.id}: duplicate sentence id`);
		ids.add(sentence.id);
		const example = clauseRules
			.find((rule) => rule.id === sentence.ref.ruleId)
			?.examples.find((item) => item.id === sentence.ref.exampleId);
		if (!example) {
			errors.push(
				`${sentence.id}: example ${sentence.ref.ruleId}/${sentence.ref.exampleId} not found`
			);
			continue;
		}
		if (!sentence.role.trim()) errors.push(`${sentence.id}: missing role`);
		const spanIds = new Set(example.spans.map((span) => span.id));
		for (const [spanId, text] of Object.entries(sentence.spanRoles)) {
			if (!spanIds.has(spanId)) errors.push(`${sentence.id}: unknown span ${spanId}`);
			if (!text.trim()) errors.push(`${sentence.id}: empty note for span ${spanId}`);
		}
	}
	if (paragraph.sentences.length < 3 || paragraph.sentences.length > 4)
		errors.push('a short paragraph has 3 to 4 sentences');
	if (paragraph.reviewStatus !== 'draft') errors.push('paragraph must stay draft');

	let previous: readonly string[] = [];
	for (const stage of paragraph.stages) {
		if (!stage.title.trim() || !stage.intro.trim())
			errors.push(`${stage.id}: missing title or intro`);
		const order = paragraph.sentences.map((sentence) => sentence.id);
		if (stage.sentenceIds.some((id) => !ids.has(id))) errors.push(`${stage.id}: unknown sentence`);
		if (stage.sentenceIds.join() !== order.slice(0, stage.sentenceIds.length).join())
			errors.push(`${stage.id}: sentences must follow paragraph order`);
		if (stage.sentenceIds.length !== previous.length + 1)
			errors.push(`${stage.id}: each stage adds exactly one sentence`);
		previous = stage.sentenceIds;
		const added = paragraph.sentences.find((sentence) => sentence.id === stage.sentenceIds.at(-1));
		if (added) {
			const kinds = paragraphExample(added).spans.map((span) => span.kind);
			if (!kinds.includes(stage.adds))
				errors.push(`${stage.id}: the new sentence has no ${stage.adds} span`);
		}
	}
	if (previous.length !== paragraph.sentences.length)
		errors.push('the last stage must contain every sentence');

	for (const link of paragraph.links) {
		const from = paragraph.sentences.find((sentence) => sentence.id === link.from);
		const to = paragraph.sentences.find((sentence) => sentence.id === link.to);
		if (!from || !to) {
			errors.push(`link ${link.label}: unknown sentence`);
			continue;
		}
		if (paragraph.sentences.indexOf(from) <= paragraph.sentences.indexOf(to))
			errors.push(`link ${link.label}: from must come after to`);
		const has = (sentence: ParagraphSentence, word: string) =>
			paragraphSentenceText(sentence)
				.normalize('NFC')
				.split(' ')
				.some((w) => w === word.normalize('NFC'));
		if (!has(from, link.fromWord))
			errors.push(`link ${link.label}: ${link.fromWord} is not in ${from.id}`);
		if (!has(to, link.toWord)) errors.push(`link ${link.label}: ${link.toWord} is not in ${to.id}`);
		if (!link.note.trim() || !link.label.trim()) errors.push(`link ${link.label}: missing text`);
	}
	return errors;
}
