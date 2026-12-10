/**
 * VP-01 annotations for the G-05 clause examples (issue #18): the 16 examples of the six D-05c
 * groups and the 12 edge-case examples of /kaidah/klausa/.
 *
 * Arabic text, glosses and translations are read from the examples in clause-rules.ts and
 * clause-rules-edge.ts, so an annotation cannot drift from the page it explains. The Indonesian
 * analysis is original teaching text; the cited sources check terms and rules, not the sentences.
 * Everything stays `draft` (ADR-004 D-9). Limits of the evidence: docs/data/g05-clause-audit.md.
 *
 * Kept apart from `grammarAnnotations` so that the G-01/G-03 coverage counts do not move.
 */
import {
	analysis,
	ajurrumiyyah,
	sentence,
	tandaIsimAl,
	tandaIsimTanwin,
	tandaFiil,
	withArticle,
	withSubjectPronoun
} from './annotation-builders.js';
import { clauseReferences, type ClauseReference } from './clause-sources.js';
import { allClauseRules } from './clause-rules-edge.js';
import type { ClauseExample, ClauseToken } from './clause-rules.js';
import type {
	AnnotatedSentence,
	AnnotatedToken,
	AnnotationSource,
	RelationType,
	RoleId,
	RuleLink,
	TokenSegment
} from '#lib/domain/grammar/annotation.js';

type ClauseRuleKey = (typeof allClauseRules)[number]['id'];
type Spec = Omit<AnnotatedToken, 'id' | 'text' | 'gloss'>;
type SpecInput = Spec | ((text: string, token: ClauseToken) => Spec);
type Relation = {
	type: RelationType;
	from: readonly [number, ...number[]];
	to: readonly [number, ...number[]];
	reason: string;
};

const aj = {
	af: ajurrumiyyah('Bāb al-af‘āl: fi‘il māḍī, muḍāri‘ dan amr'),
	irab: ajurrumiyyah('Bāb ma‘rifat ‘alāmāt al-i‘rāb'),
	mubtada: ajurrumiyyah('Bāb al-mubtada’ wa-l-khabar'),
	fail: ajurrumiyyah('Bāb al-fā‘il'),
	mafulBih: ajurrumiyyah('Bāb al-maf‘ūl bih'),
	athaf: ajurrumiyyah('Bāb al-‘aṭf: wāw, fā’, thumma, lākin dan lainnya'),
	awamil: ajurrumiyyah(
		'Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (inna wa-akhawātuhā)'
	),
	hal: ajurrumiyyah('Bāb al-ḥāl'),
	tamyiz: ajurrumiyyah('Bāb at-tamyīz'),
	istitsna: ajurrumiyyah('Bāb al-istitsnā’'),
	majrurat: ajurrumiyyah('Bāb makhfūḍāt al-asmā’: khafḍ dengan iḍāfah')
};

const fromRef = (ref: ClauseReference): AnnotationSource => ({
	label: ref.name,
	url: ref.url,
	locator: ref.locator
});
const ref = (ruleId: ClauseRuleKey, index: number): AnnotationSource =>
	fromRef(clauseReferences[ruleId]![index]!);

const tandaMudhari =
	'Fi‘il muḍāri‘: diawali salah satu huruf muḍāra‘ah (أ، ن، ي، ت), ciri fi‘il muḍāri‘ menurut Al-Ājurrūmiyyah.';
const tandaHarf = (name: string) =>
	`${name}: bentuknya tetap dan tidak memiliki tanda isim maupun fi‘il, sehingga ia harf.`;
const tandaDhamir =
	'Kata ganti (ḍamīr), termasuk isim. Bentuknya mabnī, tidak berubah menurut kasus.';

const link = (ruleId: ClauseRuleKey, label: string): RuleLink => ({
	label,
	path: 'kaidah/klausa/',
	hash: ruleId
});
const links = {
	coordination: link('coordination', 'Kaidah ‘aṭf'),
	relative: link('relative-clauses', 'Kaidah isim mawṣūl dan ṣilah'),
	conditions: link('conditions', 'Kaidah syarat dan jawāb'),
	reasons: link('reasons', 'Kaidah sebab dengan li’anna'),
	contrast: link('contrast', 'Kaidah kontras dengan lākinna'),
	adjuncts: link('adjuncts', 'Kaidah ḥāl, istitsnā’ dan tamyīz'),
	istitsna: link('istitsna-edge', 'Kaidah istitsnā’ negatif dan tak lengkap'),
	lakin: link('lakin-lakinna', 'Kaidah lākin dan lākinna'),
	tamyiz: link('tamyiz-numbers', 'Kaidah tamyīz bilangan'),
	hal: link('hal-types', 'Kaidah jenis ḥāl')
};

/** A noun whose case sign comes from the clause example, with a reason written for this role. */
function isim(o: {
	role: RoleId;
	partOf?: RoleId;
	alsoRoles?: readonly RoleId[];
	roleReason: string;
	vowelReason?: string;
	wordClassReason?: string;
	segments?: (text: string, token: ClauseToken) => readonly TokenSegment[];
	note?: string;
}): SpecInput {
	return (text, token) => {
		const article = text.startsWith('ال');
		const segments =
			o.segments?.(text, token) ??
			(article
				? withArticle(text, `Batang kata ini bermakna “${token.gloss.replace(/\s+itu$/u, '')}”.`)
				: undefined);
		return {
			wordClass: 'isim',
			wordClassReason: o.wordClassReason ?? (article ? tandaIsimAl : tandaIsimTanwin),
			role: o.role,
			...(o.partOf ? { partOf: o.partOf } : {}),
			...(o.alsoRoles ? { alsoRoles: o.alsoRoles } : {}),
			roleReason: o.roleReason,
			...(token.irab && o.vowelReason
				? { finalVowel: { sign: token.marker!, case: token.irab, reason: o.vowelReason } }
				: {}),
			...(segments ? { segments } : {}),
			...(o.note ? { note: o.note } : {})
		};
	};
}

function fiil(o: {
	role?: RoleId;
	partOf?: RoleId;
	alsoRoles?: readonly RoleId[];
	roleReason: string;
	wordClassReason?: string;
	segments?: (text: string) => readonly TokenSegment[];
	note?: string;
}): SpecInput {
	return (text) => ({
		wordClass: 'fiil',
		wordClassReason: o.wordClassReason ?? tandaFiil,
		role: o.role ?? 'fiil',
		...(o.partOf ? { partOf: o.partOf } : {}),
		...(o.alsoRoles ? { alsoRoles: o.alsoRoles } : {}),
		roleReason: o.roleReason,
		...(o.segments ? { segments: o.segments(text) } : {}),
		...(o.note ? { note: o.note } : {})
	});
}

function harf(
	role: RoleId,
	name: string,
	roleReason: string,
	extra: { partOf?: RoleId; alsoRoles?: readonly RoleId[]; segments?: readonly TokenSegment[] } = {}
): Spec {
	return {
		wordClass: 'harf',
		wordClassReason: tandaHarf(name),
		role,
		roleReason,
		...(extra.partOf ? { partOf: extra.partOf } : {}),
		...(extra.alsoRoles ? { alsoRoles: extra.alsoRoles } : {}),
		...(extra.segments ? { segments: extra.segments } : {})
	};
}

const conj = (text: string, note: string): TokenSegment => ({ text, kind: 'conjunction', note });
const particle = (text: string, note: string): TokenSegment => ({ text, kind: 'particle', note });
const wawAthaf = conj(
	'وَ',
	'Wāw ‘aṭf: huruf yang menyambung unsur ini ke unsur sebelumnya. Ia ditulis menempel, tetapi bukan bagian dari kata yang disambung.'
);

/** A word that begins with a written conjunction: the conjunction, then the stem. */
function withConjunction(
	text: string,
	first: TokenSegment,
	stemNote: string
): readonly TokenSegment[] {
	if (!text.startsWith(first.text)) throw new Error(`${text} does not begin with ${first.text}`);
	return [first, { text: text.slice(first.text.length), kind: 'stem', note: stemNote }];
}

const subjectTa = (stem: string) => ({
	suffix: 'تُ',
	stemNote: `Batang fi‘il māḍī ${stem}; di depan تُ huruf akhirnya bersukun.`
});

const faail = (note?: string) =>
	isim({
		role: 'fail',
		roleReason: 'Pelaku perbuatan (fā‘il).',
		vowelReason: 'Fā‘il berstatus rafa‘.',
		note
	});
const mubtada = (why = 'Topik kalimat nominal: kalimat memberi kabar tentangnya.') =>
	isim({ role: 'mubtada', roleReason: why, vowelReason: 'Mubtada’ berstatus rafa‘.' });
const khabar = (why = 'Kabar tentang mubtada’.') =>
	isim({ role: 'khabar', roleReason: why, vowelReason: 'Khabar berstatus rafa‘.' });
const verbWith = (why: string) => fiil({ roleReason: why });
const madhiDoer = verbWith('Verba klausa verbal; pelakunya disebut sesudahnya.');
const madhiSubject = (stem: string, why: string) =>
	fiil({
		roleReason: why,
		segments: (text) => withSubjectPronoun(text, 'تُ', subjectTa(stem).stemNote)
	});

const rel = (
	type: RelationType,
	from: Relation['from'],
	to: Relation['to'],
	reason: string
): Relation => ({ type, from, to, reason });

const fiilFail = (from: number, to: readonly [number, ...number[]]) =>
	rel('fiil-fail', [from], to, 'Fi‘il memberi tindakan, fā‘il menyebut pelakunya.');

/** The clause example `exampleId` of rule `ruleId`; throws when content and annotation drift. */
function exampleOf(ruleId: ClauseRuleKey, exampleId: string): ClauseExample {
	const example = allClauseRules
		.find((rule) => rule.id === ruleId)
		?.examples.find((item) => item.id === exampleId);
	if (!example) throw new Error(`Missing clause example ${ruleId}/${exampleId}`);
	return example;
}

function annotate(input: {
	id: string;
	rule: ClauseRuleKey;
	example: string;
	sources: readonly [AnnotationSource, ...AnnotationSource[]];
	notes?: readonly string[];
	links: readonly RuleLink[];
	tokens: readonly SpecInput[];
	relations: readonly Relation[];
}): AnnotatedSentence {
	const example = exampleOf(input.rule, input.example);
	const flat = example.spans.flatMap((span) => [...span.tokens]);
	if (flat.length !== input.tokens.length)
		throw new Error(`${input.id}: ${input.tokens.length} specs for ${flat.length} tokens`);
	return sentence({
		id: input.id,
		unit: 'sentence',
		origins: [{ kind: 'clause-rule', ruleId: input.rule, exampleId: input.example }],
		translation: example.translation,
		analysis: analysis(input.sources, ...(input.notes ?? [])),
		ruleLinks: input.links,
		tokens: flat.map((token, index) => {
			const spec = input.tokens[index]!;
			return {
				text: token.arabic,
				gloss: token.gloss,
				...(typeof spec === 'function' ? spec(token.arabic, token) : spec)
			};
		}),
		relations: input.relations
	});
}

const noteRelative =
	' Al-Ājurrūmiyyah tidak memuat bab isim mawṣūl. Syarat ‘ā’id diambil dari Qaṭr an-Nadā, dengan Sharḥ Ibn ‘Aqīl sebagai rujukan tambahan. Kedudukan isim mawṣūl sebagai na‘t bagi isim sebelumnya adalah analisis proyek dan perlu ditinjau ustadz.';
const noteCondition =
	' Al-Ājurrūmiyyah hanya mendaftar إِنْ sebagai salah satu jawāzim; bagian syarṭ dan jawāb dibahas Qaṭr an-Nadā. Contoh terbatas pada verba ṣaḥīḥ dengan jazm berupa sukūn.';
const noteReasonAnna =
	' Sumber yang dikutip tidak menyebut لِأَنَّ secara khusus; ia dibaca sebagai لِـ + أَنَّ, dan أَنَّ adalah saudara إِنَّ.';
const noteReasonBisabab =
	' Sumber yang dikutip tidak menyebut بِسَبَبِ secara khusus; ia dibaca sebagai harf jarr بِـ + isim سَبَب yang menjadi muḍāf.';
const noteAthaf =
	' Klausa kedua yang menyembunyikan fā‘il tidak dibahas rinci oleh Al-Ājurrūmiyyah; ia memakai istilah ‘aṭf pada kata, sedangkan ‘aṭf antarklausa di sini diterapkan dengan analogi.';
const noteContrast =
	' Al-Ājurrūmiyyah hanya menyebut lākinna sebagai salah satu saudara إِنَّ dengan makna istidrāk; pembahasan lākin yang diringankan ada di Qaṭr an-Nadā.';
const noteHal =
	' Jumlah ḥāliyyah dan penghubungnya tidak dibahas Al-Ājurrūmiyyah maupun Qaṭr an-Nadā pada bab ḥāl; rujukannya artikel Wikipedia Arab (CC BY-SA 4.0), yang perlu ditinjau pengajar.';
const noteNumber =
	' Pembagian kasus menurut rentang bilangan berasal dari Qaṭr an-Nadā; Al-Ājurrūmiyyah hanya memuat tamyīz manṣūb.';
const noteNumberRange =
	' Untuk 3–10 dan مِائَة satu-satunya rujukan adalah kalimat Qaṭr an-Nadā tentang tamyīz kam khabariyyah, sehingga perlu sumber tambahan.';
const noteIstitsna =
	' Istilah tāmm mūjab, tāmm manfī dan nāqiṣ berasal dari Al-Ājurrūmiyyah, bāb al-istitsnā’; kitab lain menyebut yang nāqiṣ sebagai istitsnā’ mufarragh.';

const coordinationAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-qaraa-wa-kataba',
		rule: 'coordination',
		example: 'and-two-actions',
		sources: [aj.athaf, aj.fail, aj.mafulBih, ref('coordination', 0)],
		notes: [noteAthaf],
		links: [links.coordination],
		tokens: [
			fiil({
				partOf: 'maathuf-alaih',
				roleReason: 'Fi‘il klausa pertama; klausa ini menjadi tempat klausa kedua disambungkan.'
			}),
			isim({
				role: 'fail',
				partOf: 'maathuf-alaih',
				roleReason:
					'Fā‘il قَرَأَ. Pelaku كَتَبَ adalah ḍamīr tersirat (هُوَ) yang kembali kepadanya, sehingga ia tidak ditulis ulang.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			isim({
				role: 'maful-bih',
				partOf: 'maathuf-alaih',
				roleReason: 'Objek klausa pertama.',
				vowelReason: 'Maf‘ūl bih berstatus naṣb.'
			}),
			fiil({
				partOf: 'maathuf',
				roleReason:
					'Fi‘il klausa kedua. Fā‘il-nya tersirat (هُوَ) dan kembali ke الطَّالِبُ; klausa ini disambungkan ke klausa pertama.',
				segments: (text) => withConjunction(text, wawAthaf, 'Batang fi‘il māḍī كَتَبَ.')
			}),
			isim({
				role: 'maful-bih',
				partOf: 'maathuf',
				roleReason: 'Objek klausa kedua.',
				vowelReason: 'Maf‘ūl bih berstatus naṣb.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('fiil-maful-bih', [1], [3], 'Buku adalah yang dibaca.'),
			rel('fiil-maful-bih', [4], [5], 'Pelajaran adalah yang ditulis.'),
			rel(
				'athaf',
				[4, 5],
				[1, 2, 3],
				'Wāw menyambung klausa kedua ke klausa pertama. Keduanya tindakan murid yang sama.'
			)
		]
	}),
	annotate({
		id: 'cl-dakhala-thumma-jalasa',
		rule: 'coordination',
		example: 'then-sequence',
		sources: [aj.athaf, aj.fail, ref('coordination', 0)],
		notes: [noteAthaf],
		links: [links.coordination],
		tokens: [
			fiil({ partOf: 'maathuf-alaih', roleReason: 'Fi‘il klausa pertama.' }),
			isim({
				role: 'fail',
				partOf: 'maathuf-alaih',
				roleReason: 'Pelaku masuk.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			harf(
				'harf-athaf',
				'Huruf ‘aṭf',
				'Huruf ‘aṭf yang menyambung dua kejadian dan menandai urutan dengan jeda (ثُمَّ).'
			),
			fiil({
				partOf: 'maathuf',
				roleReason: 'Fi‘il klausa kedua. Fā‘il-nya tersirat (هُوَ) dan kembali ke الطَّالِبُ.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel(
				'athaf',
				[4],
				[1, 2],
				'Klausa kedua disambungkan ke klausa pertama dengan ثُمَّ: kejadian kedua mengikuti yang pertama setelah jeda.'
			)
		]
	}),
	annotate({
		id: 'cl-jaa-muallim-wa-talib',
		rule: 'coordination',
		example: 'coordinated-subjects',
		sources: [aj.athaf, aj.fail, aj.irab, ref('coordination', 0)],
		links: [links.coordination],
		tokens: [
			fiil({ roleReason: 'Verba klausa verbal; dua pelaku disebut sesudahnya.' }),
			isim({
				role: 'fail',
				alsoRoles: ['maathuf-alaih'],
				roleReason: 'Pelaku pertama. Ia juga tempat pelaku kedua disambungkan.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			isim({
				role: 'maathuf',
				alsoRoles: ['fail'],
				roleReason:
					'Disambungkan dengan وَ pada الْمُعَلِّمُ, sehingga ia juga pelaku. Wāw-nya ditulis menempel.',
				vowelReason:
					'Ma‘ṭūf mengikuti i‘rab ma‘ṭūf ‘alaih: الْمُعَلِّمُ marfū‘, maka ia pun marfū‘ (Al-Ājurrūmiyyah, bāb al-‘aṭf).',
				wordClassReason:
					'Menyebut benda dan diawali الْـ, salah satu tanda isim. Wāw di depannya adalah huruf ‘aṭf, bukan bagian isim.',
				segments: (text) => {
					const first = wawAthaf;
					const rest = text.slice(first.text.length);
					return [first, ...withArticle(rest, 'Batang kata ini bermakna “murid”.')];
				}
			})
		],
		relations: [
			fiilFail(1, [2, 3]),
			rel('athaf', [3], [2], 'Wāw menyambung pelaku kedua ke pelaku pertama; kasusnya mengikuti.')
		]
	})
];

const relativeAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-talib-alladhi-yaqrau',
		rule: 'relative-clauses',
		example: 'relative-male',
		sources: [ref('relative-clauses', 0), ref('relative-clauses', 1), aj.mubtada, aj.mafulBih],
		notes: [noteRelative],
		links: [links.relative],
		tokens: [
			mubtada('Topik kalimat: kalimat memberi kabar tentang murid.'),
			{
				wordClass: 'isim',
				wordClassReason:
					'Isim mawṣūl, salah satu ma‘rifah yang disebut Qaṭr an-Nadā. Bentuk tunggalnya mabnī: tidak menerima tanda i‘rab.',
				role: 'ism-mawshul',
				roleReason:
					'Isim mawṣūl maskulin tunggal: menghubungkan الطَّالِبُ dengan klausa ṣilah sesudahnya. Bersama ṣilah-nya ia menjadi na‘t bagi isim sebelumnya.'
			},
			fiil({
				partOf: 'shilah',
				roleReason:
					'Fi‘il di dalam ṣilah. Fā‘il-nya tersirat (هُوَ); ḍamīr ini ‘ā’id yang kembali ke الَّذِي, yang merujuk الطَّالِبُ.',
				wordClassReason: tandaMudhari
			}),
			isim({
				role: 'maful-bih',
				partOf: 'shilah',
				roleReason: 'Objek fi‘il ṣilah, bukan objek kalimat utama.',
				vowelReason: 'Maf‘ūl bih berstatus naṣb.'
			}),
			khabar('Khabar kalimat utama: menjelaskan murid itu, bukan klausa ṣilah.')
		],
		relations: [
			rel('mawshul-shilah', [2], [3, 4], 'Isim mawṣūl belum lengkap maknanya sebelum ṣilah.'),
			rel('fiil-maful-bih', [3], [4], 'Dalam ṣilah: buku adalah yang dibaca.'),
			rel('mubtada-khabar', [1], [5], 'Khabar utama tentang murid: rajin.')
		]
	}),
	annotate({
		id: 'cl-talibah-allati-taktubu',
		rule: 'relative-clauses',
		example: 'relative-female',
		sources: [ref('relative-clauses', 0), ref('relative-clauses', 1), aj.mubtada, aj.mafulBih],
		notes: [noteRelative],
		links: [links.relative],
		tokens: [
			mubtada('Topik kalimat: kalimat memberi kabar tentang siswi.'),
			{
				wordClass: 'isim',
				wordClassReason:
					'Isim mawṣūl, salah satu ma‘rifah yang disebut Qaṭr an-Nadā. Bentuk tunggalnya mabnī: tidak menerima tanda i‘rab.',
				role: 'ism-mawshul',
				roleReason:
					'Isim mawṣūl feminin tunggal: mengikuti jenis الطَّالِبَةُ dan membuka klausa ṣilah. Bersama ṣilah-nya ia menjadi na‘t bagi isim sebelumnya.'
			},
			fiil({
				partOf: 'shilah',
				roleReason:
					'Fi‘il di dalam ṣilah. Fā‘il-nya tersirat (هِيَ); ḍamīr ini ‘ā’id yang kembali ke الَّتِي, yang merujuk الطَّالِبَةُ. Awalan تَـ menandai feminin.',
				wordClassReason: tandaMudhari
			}),
			isim({
				role: 'maful-bih',
				partOf: 'shilah',
				roleReason: 'Objek fi‘il ṣilah.',
				vowelReason: 'Maf‘ūl bih berstatus naṣb.'
			}),
			khabar('Khabar kalimat utama: menjelaskan siswi itu.')
		],
		relations: [
			rel('mawshul-shilah', [2], [3, 4], 'Isim mawṣūl belum lengkap maknanya sebelum ṣilah.'),
			rel('fiil-maful-bih', [3], [4], 'Dalam ṣilah: pelajaran adalah yang ditulis.'),
			rel('mubtada-khabar', [1], [5], 'Khabar utama tentang siswi: rajin.')
		]
	}),
	annotate({
		id: 'cl-kitab-alladhi-qaraatuhu',
		rule: 'relative-clauses',
		example: 'relative-object-return',
		sources: [ref('relative-clauses', 0), ref('relative-clauses', 1), aj.mubtada],
		notes: [noteRelative],
		links: [links.relative],
		tokens: [
			mubtada('Topik kalimat: kalimat memberi kabar tentang buku.'),
			{
				wordClass: 'isim',
				wordClassReason:
					'Isim mawṣūl, salah satu ma‘rifah yang disebut Qaṭr an-Nadā. Bentuk tunggalnya mabnī: tidak menerima tanda i‘rab.',
				role: 'ism-mawshul',
				roleReason:
					'Isim mawṣūl maskulin tunggal: membuka klausa ṣilah. Bersama ṣilah-nya ia menjadi na‘t bagi isim sebelumnya.'
			},
			fiil({
				partOf: 'shilah',
				roleReason:
					'Fi‘il di dalam ṣilah, lengkap dengan pelakunya (تُ, “saya”) dan objeknya (هُ, “nya”). Sufiks هُ adalah ‘ā’id: kembali ke الَّذِي, yang merujuk الْكِتَابُ.',
				segments: (text) => [
					{
						text: text.slice(0, -4),
						kind: 'stem',
						note: 'Batang fi‘il māḍī قَرَأَ; di depan تُ huruf akhirnya bersukun.'
					},
					{
						text: text.slice(-4, -2),
						kind: 'attached-pronoun',
						note: 'Kata ganti pelaku “saya” (fā‘il) yang melekat pada fi‘il.'
					},
					{
						text: text.slice(-2),
						kind: 'attached-pronoun',
						note: 'Kata ganti objek “-nya” (maf‘ūl bih) yang kembali ke الْكِتَابُ: ‘ā’id.'
					}
				]
			}),
			khabar('Khabar kalimat utama: menjelaskan buku itu.')
		],
		relations: [
			rel('mawshul-shilah', [2], [3], 'Isim mawṣūl belum lengkap maknanya sebelum ṣilah.'),
			rel(
				'dhamir-marji',
				[3],
				[2],
				'Sufiks هُ pada قَرَأْتُهُ adalah ‘ā’id: ia kembali ke الَّذِي, yang merujuk الْكِتَابُ.'
			),
			rel('mubtada-khabar', [1], [4], 'Khabar utama tentang buku: bermanfaat.')
		]
	})
];

const harfSyarth = harf(
	'harf-syarth',
	'Harf syarat',
	'Partikel syarat jazm: ia menjazmkan dua fi‘il muḍāri‘ sesudahnya.'
);
const syarthVerb = (name: string) =>
	fiil({
		role: 'fiil-syarth',
		roleReason: `${name}: fi‘il pertama sesudah إِنْ. Fā‘il-nya tersirat (أَنْتَ).`,
		wordClassReason: tandaMudhari
	});
const jawabVerb = fiil({
	role: 'jawab-syarth',
	roleReason: 'Jawāb asy-syarṭ: akibat dari syarat. Fā‘il-nya tersirat (أَنْتَ).',
	wordClassReason: tandaMudhari
});

const conditionAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-in-tadrus-tanjah',
		rule: 'conditions',
		example: 'if-study',
		sources: [ref('conditions', 0), aj.af],
		notes: [noteCondition],
		links: [links.conditions],
		tokens: [harfSyarth, syarthVerb('Fi‘l asy-syarṭ'), jawabVerb],
		relations: [
			rel(
				'syarth-jawab',
				[2],
				[3],
				'Syarat (belajar) dan jawāb (berhasil) sama-sama majzūm oleh إِنْ.'
			)
		]
	}),
	annotate({
		id: 'cl-in-taqra-tafham',
		rule: 'conditions',
		example: 'if-read',
		sources: [ref('conditions', 0), aj.af],
		notes: [noteCondition],
		links: [links.conditions],
		tokens: [harfSyarth, syarthVerb('Fi‘l asy-syarṭ'), jawabVerb],
		relations: [
			rel(
				'syarth-jawab',
				[2],
				[3],
				'Syarat (membaca) dan jawāb (memahami) sama-sama majzūm oleh إِنْ.'
			)
		]
	}),
	annotate({
		id: 'cl-in-tadrus-fa-anta-najih',
		rule: 'conditions',
		example: 'if-nominal-result',
		sources: [ref('conditions', 0), aj.af, aj.mubtada],
		notes: [
			noteCondition,
			' Keterangan bahwa jawāb ber-فَـ menempati posisi jazm adalah analisis proyek.'
		],
		links: [links.conditions],
		tokens: [
			{
				...harfSyarth,
				roleReason:
					'Partikel syarat jazm: ia menjazmkan fi‘l asy-syarṭ تَدْرُسْ. Jawāb-nya di sini jumlah ismiyyah ber-فَـ, yang menempati posisi jazm tanpa tanda jazm pada katanya.'
			},
			syarthVerb('Fi‘l asy-syarṭ'),
			{
				wordClass: 'isim',
				wordClassReason: tandaDhamir,
				role: 'mubtada',
				partOf: 'jawab-syarth',
				roleReason:
					'Mubtada’ pada jawāb berupa jumlah ismiyyah. Fā’ di depannya menghubungkan jawāb itu dengan syarat.',
				segments: [
					particle(
						'فَ',
						'Fā’ yang menghubungkan jawāb dengan syarat, karena jawāb berupa jumlah ismiyyah.'
					),
					{ text: 'أَنْتَ', kind: 'stem', note: 'Kata ganti “kamu” (ḍamīr munfaṣil), mubtada’.' }
				]
			},
			isim({
				role: 'khabar',
				partOf: 'jawab-syarth',
				roleReason: 'Khabar dari mubtada’ أَنْتَ; ia bukan fi‘il majzūm.',
				vowelReason: 'Khabar berstatus rafa‘.'
			})
		],
		relations: [
			rel(
				'syarth-jawab',
				[2],
				[3, 4],
				'Jawāb berupa jumlah ismiyyah, sehingga diawali فَـ dan khabar-nya tidak majzūm.'
			),
			rel('mubtada-khabar', [3], [4], 'Kabar tentang “kamu”: berhasil.')
		]
	})
];

const nasikhNote = (name: string) =>
	`${name} adalah saudara إِنَّ: menaṣabkan isim yang menjadi ism-nya dan merafa‘kan khabar-nya.`;
const khabarNasikh = isim({
	role: 'khabar-nasikh',
	roleReason: 'Khabar harf nāsikh: kabar tentang ism-nya.',
	vowelReason: 'Khabar harf nāsikh berstatus rafa‘.'
});
const ismNasikh = (name: string) =>
	isim({
		role: 'ism-nasikh',
		roleReason: `Ism ${name}: isim yang dinaṣabkan oleh harf nāsikh.`,
		vowelReason: 'Ism harf nāsikh berstatus naṣb, bukan rafa‘ seperti mubtada’.'
	});

const reasonAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-talib-farih-li-anna-dars-sahl',
		rule: 'reasons',
		example: 'because-sentence',
		sources: [ref('reasons', 0), aj.awamil, aj.mubtada],
		notes: [noteReasonAnna],
		links: [links.reasons],
		tokens: [
			mubtada('Topik kalimat utama.'),
			khabar('Khabar kalimat utama: keadaan murid.'),
			(text) => ({
				...harf(
					'harf-nasikh',
					'Harf nāsikh',
					'لِأَنَّ terdiri atas لِـ (harf jarr bermakna sebab) dan أَنَّ. أَنَّ adalah saudara إِنَّ: menaṣabkan ism-nya dan merafa‘kan khabar-nya.'
				),
				segments: [
					{
						text: text.slice(0, 2),
						kind: 'preposition',
						note: 'Harf jarr لِـ (lām ta‘līl): “untuk”, “karena”.'
					},
					{
						text: text.slice(2),
						kind: 'stem',
						note: 'أَنَّ, saudara إِنَّ: harf nāsikh bertasydid.'
					}
				]
			}),
			ismNasikh('أَنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Murid itu senang.'),
			rel('nasikh-ism', [3], [4], 'أَنَّ (dalam لِأَنَّ) menaṣabkan الدَّرْسَ.'),
			rel('nasikh-khabar', [4], [5], 'سَهْلٌ adalah kabar tentang الدَّرْسَ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-ghaba-bi-sabab-maradh',
		rule: 'reasons',
		example: 'because-of-noun',
		sources: [ref('reasons', 2), aj.fail, aj.majrurat],
		notes: [noteReasonBisabab],
		links: [links.reasons],
		tokens: [
			madhiDoer,
			faail(),
			{
				wordClass: 'isim',
				wordClassReason:
					'Isim: didahului harf jarr بِـ, salah satu tanda isim; kata سَبَبٌ bermakna “sebab”.',
				role: 'mudhaf',
				alsoRoles: ['majrur'],
				roleReason:
					'Muḍāf: kata pertama iḍāfah. Ia sekaligus majrūr oleh huruf بِـ yang menempel padanya.',
				finalVowel: {
					sign: 'kasra',
					case: 'jarr',
					reason: 'Majrūr oleh harf jarr بِـ.'
				},
				segments: [
					{
						text: 'بِ',
						kind: 'preposition',
						note: 'Harf jarr بِـ (“dengan”, “karena”): menjarrkan kata sesudahnya.'
					},
					{ text: 'سَبَبِ', kind: 'stem', note: 'Batang kata سَبَبٌ, bermakna “sebab”.' }
				]
			},
			isim({
				role: 'mudhaf-ilaih',
				roleReason: 'Kata kedua iḍāfah: isim sesudah muḍāf, selalu majrūr.',
				vowelReason: 'Muḍāf ilaih berstatus jarr.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('mudhaf-mudhaf-ilaih', [3], [4], 'Sebab apa? Sebab sakit: iḍāfah.')
		]
	})
];

const contrastAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-kitab-saghir-lakinna-khatt',
		rule: 'contrast',
		example: 'but-font',
		sources: [ref('contrast', 0), aj.awamil, aj.mubtada],
		notes: [noteContrast],
		links: [links.contrast],
		tokens: [
			mubtada(),
			khabar(),
			harf('harf-nasikh', 'Harf nāsikh', nasikhNote('لَكِنَّ (dengan tasydid)')),
			ismNasikh('لَكِنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Buku itu kecil.'),
			rel('nasikh-ism', [3], [4], 'لَكِنَّ menaṣabkan الْخَطَّ.'),
			rel('nasikh-khabar', [4], [5], 'كَبِيرٌ adalah kabar tentang الْخَطَّ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-dars-tawil-lakinnahu-mufid',
		rule: 'contrast',
		example: 'but-lesson',
		sources: [ref('contrast', 0), aj.awamil, aj.mubtada],
		notes: [noteContrast],
		links: [links.contrast],
		tokens: [
			mubtada(),
			khabar(),
			(text) => ({
				...harf(
					'harf-nasikh',
					'Harf nāsikh',
					nasikhNote('لَكِنَّ (dengan tasydid)') +
						' Ism-nya adalah ḍamīr ـهُ yang menempel pada kata ini.',
					{ alsoRoles: ['ism-nasikh'] }
				),
				segments: [
					{
						text: text.slice(0, -2),
						kind: 'stem',
						note: 'Harf nāsikh لَكِنَّ, bertasydid, bermakna “tetapi”.'
					},
					{
						text: text.slice(-2),
						kind: 'attached-pronoun',
						note: 'Kata ganti “-nya” yang menempel: ism لَكِنَّ, kembali ke الدَّرْسُ.'
					}
				]
			}),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Pelajaran itu panjang.'),
			rel('dhamir-marji', [3], [1], 'Sufiks هُ pada لَكِنَّهُ kembali ke الدَّرْسُ.'),
			rel('nasikh-khabar', [3], [4], 'مُفِيدٌ adalah kabar tentang ḍamīr ـهُ dan marfū‘.')
		]
	})
];

const halNote = (kind: string) => `Ḥāl ${kind}: menerangkan keadaan pelaku saat kejadian.`;

const adjunctAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-jaa-talib-mubtasiman',
		rule: 'adjuncts',
		example: 'circumstance',
		sources: [aj.hal, aj.fail, ref('adjuncts', 0)],
		links: [links.adjuncts],
		tokens: [
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['shahib-hal'],
				roleReason: 'Pelaku, sekaligus ṣāḥib al-ḥāl: kata ma‘rifah yang keadaannya diterangkan.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			isim({
				role: 'hal',
				roleReason:
					halNote('mufrad') + ' Ia satu kata, nakirah, dan datang sesudah kalimat lengkap.',
				vowelReason: 'Ḥāl berstatus naṣb.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('hal-shahib', [3], [2], 'Murid itulah yang tersenyum saat datang.')
		]
	}),
	annotate({
		id: 'cl-hadara-tullab-illa-taliban',
		rule: 'adjuncts',
		example: 'exception',
		sources: [aj.istitsna, aj.fail, ref('adjuncts', 2)],
		notes: [noteIstitsna],
		links: [links.adjuncts],
		tokens: [
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['mustatsna-minhu'],
				roleReason: 'Pelaku, sekaligus kelompok tempat pengecualian dibuat (mustatsnā minhu).',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			harf(
				'adat-istitsna',
				'Adāt istitsnā’',
				'Salah satu harf istitsnā’ yang disebut Al-Ājurrūmiyyah (إِلَّا).'
			),
			isim({
				role: 'mustatsna',
				roleReason: 'Yang dikecualikan dari kelompok.',
				vowelReason:
					'Pada kalimat positif lengkap, mustatsnā manṣūb (Al-Ājurrūmiyyah, bāb al-istitsnā’).'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('adat-mustatsna', [3], [4], 'إِلَّا membuka mustatsnā.'),
			rel('mustatsna-minhu', [4], [2], 'Seorang murid dikeluarkan dari kelompok para murid.')
		]
	}),
	annotate({
		id: 'cl-ishtaraytu-ishrin-kitaban',
		rule: 'adjuncts',
		example: 'number-tamyiz',
		sources: [aj.tamyiz, aj.mafulBih, ref('adjuncts', 1)],
		notes: [noteNumber],
		links: [links.adjuncts],
		tokens: [
			madhiSubject('اشْتَرَى', 'Verba klausa verbal. Pelakunya, “saya”, melekat sebagai تُ.'),
			isim({
				role: 'maful-bih',
				alsoRoles: ['mumayyaz'],
				wordClassReason:
					'Isim bilangan “dua puluh”; berakhiran ـِينَ seperti jamak mudzakkar sālim, ciri isim.',
				roleReason:
					'Objek langsung, sekaligus bilangan yang dijelaskan oleh tamyīz sesudahnya (mumayyaz).',
				vowelReason: 'Naṣb sebagai maf‘ūl bih, ditandai yā’ karena akhiran ـِينَ.'
			}),
			isim({
				role: 'tamyiz',
				roleReason: 'Isim nakirah yang menjelaskan apa yang dihitung.',
				vowelReason: 'Tamyīz bilangan 11–99 berstatus naṣb (Al-Ājurrūmiyyah: tamyīz isim manṣūb).'
			})
		],
		relations: [
			rel('fiil-maful-bih', [1], [2], 'Yang dibeli: dua puluh.'),
			rel('tamyiz-mumayyaz', [3], [2], 'Dua puluh apa? Buku.')
		]
	})
];

const istitsnaAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-ma-hadara-tullab-illa-talib',
		rule: 'istitsna-edge',
		example: 'negative-complete',
		sources: [aj.istitsna, aj.fail, ref('istitsna-edge', 0)],
		notes: [noteIstitsna],
		links: [links.istitsna],
		tokens: [
			harf('harf-nafy', 'Harf nafy', 'Partikel negasi: membuat kalimat negatif.'),
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['mustatsna-minhu'],
				roleReason: 'Pelaku, sekaligus kelompok yang disebut (mustatsnā minhu): kalimat ini tāmm.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			harf('adat-istitsna', 'Adāt istitsnā’', 'Harf istitsnā’ (إِلَّا).'),
			isim({
				role: 'mustatsna',
				alsoRoles: ['badal'],
				roleReason:
					'Yang dikecualikan. Pada kalimat negatif lengkap ia boleh menjadi badal dari mustatsnā minhu atau manṣūb. Di sini ia badal (ba‘ḍ min kull) dari الطُّلَّابُ.',
				vowelReason:
					'Di sini ia badal dari الطُّلَّابُ yang marfū‘, maka marfū‘. Bentuk manṣūb طَالِبًا juga dibolehkan.',
				note: 'Bentuk manṣūb طَالِبًا juga benar pada kalimat yang sama.'
			})
		],
		relations: [
			fiilFail(2, [3]),
			rel('adat-mustatsna', [4], [5], 'إِلَّا membuka mustatsnā.'),
			rel('mustatsna-minhu', [5], [3], 'Seorang murid dikeluarkan dari kelompok para murid.')
		]
	}),
	annotate({
		id: 'cl-ma-jaa-illa-muallim',
		rule: 'istitsna-edge',
		example: 'incomplete-subject',
		sources: [aj.istitsna, aj.fail, ref('istitsna-edge', 0)],
		notes: [noteIstitsna],
		links: [links.istitsna],
		tokens: [
			harf('harf-nafy', 'Harf nafy', 'Partikel negasi: membuat kalimat negatif.'),
			madhiDoer,
			harf(
				'adat-istitsna',
				'Adāt istitsnā’',
				'Harf istitsnā’ (إِلَّا), di sini adāt ḥaṣr; tanpa mustatsnā minhu ia tidak mengubah i‘rab.'
			),
			isim({
				role: 'fail',
				alsoRoles: ['mustatsna'],
				roleReason:
					'Kalimat nāqiṣ: mustatsnā minhu tidak disebut, sehingga kata ini mendapat i‘rab menurut perannya, yaitu fā‘il جَاءَ.',
				vowelReason: 'Fā‘il berstatus rafa‘; ini ditentukan perannya, bukan oleh إِلَّا.'
			})
		],
		relations: [
			fiilFail(2, [4]),
			rel('adat-mustatsna', [3], [4], 'إِلَّا membuka kata yang dikecualikan.')
		]
	}),
	annotate({
		id: 'cl-ma-qaraatu-illa-kitab',
		rule: 'istitsna-edge',
		example: 'incomplete-object',
		sources: [aj.istitsna, aj.mafulBih, ref('istitsna-edge', 0)],
		notes: [noteIstitsna],
		links: [links.istitsna],
		tokens: [
			harf('harf-nafy', 'Harf nafy', 'Partikel negasi: membuat kalimat negatif.'),
			madhiSubject('قَرَأَ', 'Verba klausa verbal. Pelakunya, “saya”, melekat sebagai تُ.'),
			harf(
				'adat-istitsna',
				'Adāt istitsnā’',
				'Harf istitsnā’ (إِلَّا), di sini adāt ḥaṣr; tanpa mustatsnā minhu ia tidak mengubah i‘rab.'
			),
			isim({
				role: 'maful-bih',
				alsoRoles: ['mustatsna'],
				roleReason: 'Kalimat nāqiṣ: kata ini mendapat i‘rab menurut perannya, yaitu objek قَرَأْتُ.',
				vowelReason: 'Maf‘ūl bih berstatus naṣb; ini ditentukan perannya, bukan oleh إِلَّا.'
			})
		],
		relations: [
			rel('fiil-maful-bih', [2], [4], 'Yang dibaca: buku itu.'),
			rel('adat-mustatsna', [3], [4], 'إِلَّا membuka kata yang dikecualikan.')
		]
	})
];

const harfIstidrak = harf(
	'harf-istidrak',
	'Harf istidrāk',
	'لَكِنْ bersukun adalah bentuk ringan yang tidak bekerja: ia tidak menaṣabkan isim sesudahnya.'
);

const lakinAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-dars-sahl-lakinna-kitab-tawil',
		rule: 'lakin-lakinna',
		example: 'lakinna-noun',
		sources: [ref('lakin-lakinna', 0), aj.awamil, aj.mubtada],
		notes: [noteContrast],
		links: [links.lakin],
		tokens: [
			mubtada(),
			khabar(),
			harf('harf-nasikh', 'Harf nāsikh', nasikhNote('لَكِنَّ (dengan tasydid)')),
			ismNasikh('لَكِنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Pelajaran itu mudah.'),
			rel('nasikh-ism', [3], [4], 'لَكِنَّ menaṣabkan الْكِتَابَ.'),
			rel('nasikh-khabar', [4], [5], 'طَوِيلٌ adalah kabar tentang الْكِتَابَ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-hadara-tullab-lakin-ghaba-muallim',
		rule: 'lakin-lakinna',
		example: 'lakin-verbal',
		sources: [ref('lakin-lakinna', 0), aj.fail],
		notes: [noteContrast],
		links: [links.lakin],
		tokens: [
			madhiDoer,
			faail(),
			harfIstidrak,
			fiil({ roleReason: 'Verba klausa verbal pembanding; pelakunya disebut sesudahnya.' }),
			isim({
				role: 'fail',
				roleReason: 'Pelaku غَابَ. Ia marfū‘ karena fā‘il; لَكِنْ tidak menaṣabkannya.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			})
		],
		relations: [fiilFail(1, [2]), fiilFail(4, [5])]
	}),
	annotate({
		id: 'cl-dars-tawil-lakin-huwa-mufid',
		rule: 'lakin-lakinna',
		example: 'lakin-pronoun',
		sources: [ref('lakin-lakinna', 0), aj.mubtada, aj.awamil],
		notes: [noteContrast],
		links: [links.lakin],
		tokens: [
			mubtada(),
			khabar(),
			harfIstidrak,
			{
				wordClass: 'isim',
				wordClassReason: tandaDhamir,
				role: 'mubtada',
				roleReason:
					'Mubtada’ baru: ḍamīr yang berdiri sendiri. Ia mubtada’ karena لَكِنْ tidak menaṣabkan; dengan لَكِنَّ ia akan menempel sebagai ـهُ.'
			},
			khabar('Khabar dari mubtada’ هُوَ.')
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Pelajaran itu panjang.'),
			rel('dhamir-marji', [4], [1], 'هُوَ kembali ke الدَّرْسُ.'),
			rel('mubtada-khabar', [4], [5], 'Ia (pelajaran itu) bermanfaat.')
		]
	})
];

const tamyizAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-ishtaraytu-thalatha-kutub',
		rule: 'tamyiz-numbers',
		example: 'range-three-ten',
		sources: [ref('tamyiz-numbers', 0), ref('tamyiz-numbers', 1), aj.tamyiz, aj.majrurat],
		notes: [noteNumber, noteNumberRange],
		links: [links.tamyiz],
		tokens: [
			madhiSubject('اشْتَرَى', 'Verba klausa verbal. Pelakunya, “saya”, melekat sebagai تُ.'),
			isim({
				role: 'maful-bih',
				alsoRoles: ['mudhaf', 'mumayyaz'],
				wordClassReason: 'Isim bilangan “tiga”; berakhiran tā’ marbūṭah (ة), ciri isim.',
				roleReason:
					'Objek langsung, sekaligus muḍāf bagi yang dihitung dan bilangan yang dijelaskan (mumayyaz). Bilangan 3–10: yang dihitung jamak dan majrūr.',
				vowelReason: 'Naṣb sebagai maf‘ūl bih.'
			}),
			isim({
				role: 'mudhaf-ilaih',
				alsoRoles: ['tamyiz'],
				wordClassReason: 'Isim jamak, bertanwin: ciri isim.',
				roleReason:
					'Kata kedua iḍāfah: yang dihitung (ma‘dūd, tamyīz bilangan) berbentuk jamak dan majrūr sebagai muḍāf ilaih, bukan manṣūb.',
				vowelReason: 'Muḍāf ilaih berstatus jarr.'
			})
		],
		relations: [
			rel('fiil-maful-bih', [1], [2], 'Yang dibeli: tiga (buku).'),
			rel('tamyiz-mumayyaz', [3], [2], 'Tiga apa? Buku.'),
			rel('mudhaf-mudhaf-ilaih', [2], [3], 'Tiga apa? Tiga buku: iḍāfah.')
		]
	}),
	annotate({
		id: 'cl-hadara-ahada-ashara-taliban',
		rule: 'tamyiz-numbers',
		example: 'range-eleven',
		sources: [ref('tamyiz-numbers', 0), ref('tamyiz-numbers', 2), aj.tamyiz, aj.fail],
		notes: [noteNumber],
		links: [links.tamyiz],
		tokens: [
			madhiDoer,
			{
				wordClass: 'isim',
				wordClassReason: 'Bagian bilangan majemuk “sebelas”; ia isim bilangan.',
				role: 'fail',
				alsoRoles: ['mumayyaz'],
				roleReason:
					'Bagian pertama bilangan 11, yang bersama عَشَرَ menjadi fā‘il. Bilangan 11–99: yang dihitung tunggal dan manṣūb.',
				note: 'Mabnī ‘alā al-fatḥ: harakat tetap berfatḥah dan tidak menunjukkan kasus; ia berada di tempat rafa‘ (fī maḥall raf‘) sebagai fā‘il.'
			},
			{
				wordClass: 'isim',
				wordClassReason: 'Bagian bilangan majemuk “sebelas”; ia isim bilangan.',
				role: 'fail',
				alsoRoles: ['mumayyaz'],
				roleReason: 'Bagian kedua bilangan 11; keduanya satu kesatuan.',
				note: 'Mabnī ‘alā al-fatḥ: harakat tetap berfatḥah dan tidak menunjukkan kasus.'
			},
			isim({
				role: 'tamyiz',
				roleReason: 'Isim nakirah tunggal yang menjelaskan apa yang dihitung.',
				vowelReason: 'Tamyīz bilangan 11–99 berstatus naṣb.'
			})
		],
		relations: [fiilFail(1, [2, 3]), rel('tamyiz-mumayyaz', [4], [2, 3], 'Sebelas apa? Murid.')]
	}),
	annotate({
		id: 'cl-ishtaraytu-mi-a-kitab',
		rule: 'tamyiz-numbers',
		example: 'range-hundred',
		sources: [ref('tamyiz-numbers', 0), aj.tamyiz, aj.majrurat],
		notes: [noteNumber, noteNumberRange],
		links: [links.tamyiz],
		tokens: [
			madhiSubject('اشْتَرَى', 'Verba klausa verbal. Pelakunya, “saya”, melekat sebagai تُ.'),
			isim({
				role: 'maful-bih',
				alsoRoles: ['mudhaf', 'mumayyaz'],
				wordClassReason: 'Isim bilangan “seratus”; berakhiran tā’ marbūṭah (ة), ciri isim.',
				roleReason:
					'Objek langsung, sekaligus muḍāf bagi yang dihitung dan bilangan yang dijelaskan (mumayyaz). مِائَة: yang dihitung tunggal dan majrūr.',
				vowelReason: 'Naṣb sebagai maf‘ūl bih.'
			}),
			isim({
				role: 'mudhaf-ilaih',
				alsoRoles: ['tamyiz'],
				wordClassReason: 'Isim bertanwin: ciri isim.',
				roleReason:
					'Kata kedua iḍāfah: yang dihitung (ma‘dūd, tamyīz bilangan) berbentuk tunggal dan majrūr sebagai muḍāf ilaih.',
				vowelReason: 'Muḍāf ilaih berstatus jarr.'
			})
		],
		relations: [
			rel('fiil-maful-bih', [1], [2], 'Yang dibeli: seratus (buku).'),
			rel('tamyiz-mumayyaz', [3], [2], 'Seratus apa? Buku.'),
			rel('mudhaf-mudhaf-ilaih', [2], [3], 'Seratus apa? Seratus buku: iḍāfah.')
		]
	})
];

const halAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-jaa-talib-farihan',
		rule: 'hal-types',
		example: 'hal-single',
		sources: [aj.hal, aj.fail, ref('hal-types', 0)],
		links: [links.hal],
		tokens: [
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['shahib-hal'],
				roleReason: 'Pelaku, sekaligus ṣāḥib al-ḥāl: kata ma‘rifah yang keadaannya diterangkan.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			isim({
				role: 'hal',
				roleReason:
					halNote('mufrad') + ' Ia satu kata, nakirah, dan datang sesudah kalimat lengkap.',
				vowelReason: 'Ḥāl berstatus naṣb.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('hal-shahib', [3], [2], 'Murid itulah yang senang saat datang.')
		]
	}),
	annotate({
		id: 'cl-jaa-talib-wa-huwa-farih',
		rule: 'hal-types',
		example: 'hal-nominal',
		sources: [aj.hal, aj.mubtada, ref('hal-types', 2)],
		notes: [noteHal],
		links: [links.hal],
		tokens: [
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['shahib-hal'],
				roleReason: 'Pelaku, sekaligus ṣāḥib al-ḥāl yang ma‘rifah.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			{
				wordClass: 'isim',
				wordClassReason:
					'Kata ganti (ḍamīr) هُوَ, isim mabnī. Wāw di depannya adalah huruf, bukan isim.',
				role: 'mubtada',
				partOf: 'hal',
				roleReason:
					'Mubtada’ di dalam jumlah ḥāl. Wāw ḥāl dan ḍamīr yang kembali ke الطَّالِبُ menghubungkan klausa ini dengan ṣāḥib al-ḥāl.',
				segments: [
					particle(
						'وَ',
						'Wāw ḥāl: huruf yang membuka jumlah ḥāl. Ia bukan wāw ‘aṭf, tetapi ditulis menempel.'
					),
					{ text: 'هُوَ', kind: 'stem', note: 'Kata ganti “ia”, kembali ke الطَّالِبُ.' }
				]
			},
			isim({
				role: 'khabar',
				partOf: 'hal',
				roleReason: 'Khabar di dalam jumlah ḥāl.',
				vowelReason:
					'Khabar berstatus rafa‘ di dalam klausanya; yang berstatus naṣb adalah klausa وَهُوَ فَرِحٌ secara keseluruhan.'
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('mubtada-khabar', [3], [4], 'Kabar tentang “ia”: senang.'),
			rel('dhamir-marji', [3], [2], 'هُوَ kembali ke الطَّالِبُ.'),
			rel('hal-shahib', [3, 4], [2], 'Klausa وَهُوَ فَرِحٌ menerangkan keadaan murid itu saat datang.')
		]
	}),
	annotate({
		id: 'cl-jaa-talib-yabtasimu',
		rule: 'hal-types',
		example: 'hal-verbal',
		sources: [aj.hal, aj.af, ref('hal-types', 2)],
		notes: [noteHal],
		links: [links.hal],
		tokens: [
			madhiDoer,
			isim({
				role: 'fail',
				alsoRoles: ['shahib-hal'],
				roleReason: 'Pelaku, sekaligus ṣāḥib al-ḥāl yang ma‘rifah.',
				vowelReason: 'Fā‘il berstatus rafa‘.'
			}),
			fiil({
				partOf: 'hal',
				roleReason:
					'Fi‘il dalam jumlah ḥāl. Fā‘il-nya tersirat (هُوَ) dan kembali ke الطَّالِبُ, menjadi penghubung dengan ṣāḥib al-ḥāl. Fi‘il ini marfū‘ karena muḍāri‘ tanpa nāṣib dan jāzim.',
				wordClassReason: tandaMudhari
			})
		],
		relations: [
			fiilFail(1, [2]),
			rel('hal-shahib', [3], [2], 'Klausa يَبْتَسِمُ menerangkan keadaan murid itu saat datang.')
		]
	})
];

const kb04ClauseAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'cl-talib-farih-li-anna-madrasah-kabir',
		rule: 'reasons',
		example: 'because-school-big',
		sources: [ref('reasons', 0), aj.awamil, aj.mubtada],
		notes: [noteReasonAnna],
		links: [links.reasons],
		tokens: [
			mubtada('Topik kalimat utama.'),
			khabar('Khabar kalimat utama: keadaan murid.'),
			(text) => ({
				...harf(
					'harf-nasikh',
					'Harf nāsikh',
					'لِأَنَّ terdiri atas لِـ (harf jarr bermakna sebab) dan أَنَّ. أَنَّ adalah saudara إِنَّ: menaṣabkan ism-nya dan merafa‘kan khabar-nya.'
				),
				segments: [
					{
						text: text.slice(0, 2),
						kind: 'preposition',
						note: 'Harf jarr لِـ (lām ta‘līl): “untuk”, “karena”.'
					},
					{
						text: text.slice(2),
						kind: 'stem',
						note: 'أَنَّ, saudara إِنَّ: harf nāsikh bertasydid.'
					}
				]
			}),
			ismNasikh('أَنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Murid itu senang.'),
			rel('nasikh-ism', [3], [4], 'أَنَّ (dalam لِأَنَّ) menaṣabkan الْمَدْرَسَةَ.'),
			rel('nasikh-khabar', [4], [5], 'كَبِيرَةٌ adalah kabar tentang الْمَدْرَسَةَ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-mudarris-farih-li-anna-kitab-jadid',
		rule: 'reasons',
		example: 'because-teacher-book',
		sources: [ref('reasons', 0), aj.awamil, aj.mubtada],
		notes: [noteReasonAnna],
		links: [links.reasons],
		tokens: [
			mubtada('Topik kalimat utama.'),
			khabar('Khabar kalimat utama: keadaan guru.'),
			(text) => ({
				...harf(
					'harf-nasikh',
					'Harf nāsikh',
					'لِأَنَّ terdiri atas لِـ (harf jarr bermakna sebab) dan أَنَّ. أَنَّ adalah saudara إِنَّ: menaṣabkan ism-nya dan merafa‘kan khabar-nya.'
				),
				segments: [
					{
						text: text.slice(0, 2),
						kind: 'preposition',
						note: 'Harf jarr لِـ (lām ta‘līl): “untuk”, “karena”.'
					},
					{
						text: text.slice(2),
						kind: 'stem',
						note: 'أَنَّ, saudara إِنَّ: harf nāsikh bertasydid.'
					}
				]
			}),
			ismNasikh('أَنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Guru itu senang.'),
			rel('nasikh-ism', [3], [4], 'أَنَّ (dalam لِأَنَّ) menaṣabkan الْكِتَابَ.'),
			rel('nasikh-khabar', [4], [5], 'جَدِيدٌ adalah kabar tentang الْكِتَابَ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-ghurfah-kecil-lakinna-madrasah-besar',
		rule: 'contrast',
		example: 'but-room',
		sources: [ref('contrast', 0), aj.awamil, aj.mubtada],
		notes: [noteContrast],
		links: [links.contrast],
		tokens: [
			mubtada(),
			khabar(),
			harf('harf-nasikh', 'Harf nāsikh', nasikhNote('لَكِنَّ (dengan tasydid)')),
			ismNasikh('لَكِنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Ruangan itu kecil.'),
			rel('nasikh-ism', [3], [4], 'لَكِنَّ menaṣabkan الْمَدْرَسَةَ.'),
			rel('nasikh-khabar', [4], [5], 'كَبِيرَةٌ adalah kabar tentang الْمَدْرَسَةَ dan marfū‘.')
		]
	}),
	annotate({
		id: 'cl-madrasah-jadid-lakinna-bayt-kabir',
		rule: 'contrast',
		example: 'but-school-house',
		sources: [ref('contrast', 0), aj.awamil, aj.mubtada],
		notes: [noteContrast],
		links: [links.contrast],
		tokens: [
			mubtada(),
			khabar(),
			harf('harf-nasikh', 'Harf nāsikh', nasikhNote('لَكِنَّ (dengan tasydid)')),
			ismNasikh('لَكِنَّ'),
			khabarNasikh
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Sekolah itu kecil.'),
			rel('nasikh-ism', [3], [4], 'لَكِنَّ menaṣabkan الْبَيْتَ.'),
			rel('nasikh-khabar', [4], [5], 'كَبِيرٌ adalah kabar tentang الْبَيْتَ dan marfū‘.')
		]
	})
];

export const clauseAnnotations: readonly AnnotatedSentence[] = [
	...coordinationAnnotations,
	...relativeAnnotations,
	...conditionAnnotations,
	...reasonAnnotations,
	...contrastAnnotations,
	...adjunctAnnotations,
	...istitsnaAnnotations,
	...lakinAnnotations,
	...tamyizAnnotations,
	...halAnnotations,
	...kb04ClauseAnnotations
];

/** Annotated examples of one G-05 group, in the order of the group's examples. */
export function annotationsForClauseRule(ruleId: ClauseRuleKey): AnnotatedSentence[] {
	const rule = allClauseRules.find((item) => item.id === ruleId);
	return (rule?.examples ?? []).flatMap((example) => {
		const found = clauseAnnotations.find((item) =>
			item.origins.some(
				(origin) =>
					origin.kind === 'clause-rule' &&
					origin.ruleId === ruleId &&
					origin.exampleId === example.id
			)
		);
		return found ? [found] : [];
	});
}

export type AnnotatedClauseRuleId = ClauseRuleKey;
