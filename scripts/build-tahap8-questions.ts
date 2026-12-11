/**
 * KB-07a: generates src/lib/content/lessons/sharaf-questions.ts, the questions of the three Tahap 8
 * lessons (sharaf, L6) and of the Tahap 8 checkpoint.
 *
 *   bun scripts/build-tahap8-questions.ts && bunx prettier --write src/lib/content/lessons/sharaf-questions.ts
 *
 * The questions read the curated root families (src/lib/content/root-families), keeping only the
 * branches with confidence `high` that are not `awaitsUstadz` and not a modern-only sense, and the
 * recorded Wiktionary verb data. The choice is deterministic (fixed seed). The unit test
 * sharaf-questions.spec.ts compares every item with the same data, so a change in the root
 * families that breaks a question fails CI. Sentences and reasons are written here by the project;
 * Wiktionary, Lane and the cited pages are evidence for forms and terms only (ADR-004 D-9, D-10).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { rootFamilies } from '../src/lib/content/root-families/index.js';
import {
	arahDirection as DIRECTION,
	arahGloss,
	arahOverlap as OVERLAP
} from '../src/lib/content/lessons/sharaf-arah-gloss.js';
import { classifyPattern, patternsOf } from '../src/lib/domain/roots/classify.js';
import { WORD_KIND_LABELS, type RootFamily, type WordKind } from '../src/lib/domain/roots/types.js';

type Row = RootFamily['branches'][number] & { root: string; slug: string; sound: boolean };
type Q = {
	id: string;
	kind: 'guided' | 'transfer';
	context: string;
	arabic: string;
	prompt: string;
	choices: [string, string, string];
	correct: 0 | 1 | 2;
	reason: string;
	sources: string[];
};

// Deterministic pseudo-random source (mulberry32).
let seed = 20261211;
const rand = () => {
	seed |= 0;
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shuffle = <T>(items: readonly T[]) => {
	const copy = [...items];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[copy[i], copy[j]] = [copy[j]!, copy[i]!];
	}
	return copy;
};

const weak = /[ويء-ئىاة]/u;
const pool: Row[] = [];
for (const family of rootFamilies)
	for (const branch of family.branches) {
		if (branch.confidence !== 'high' || branch.awaitsUstadz || !branch.glossId) continue;
		if (branch.register === 'msa') continue;
		pool.push({
			...branch,
			root: family.root,
			slug: family.slug,
			sound: !weak.test(family.root) && new Set(family.root).size === 3
		});
	}

const spaced = (root: string) => [...root].join(' ');
const FORM_PATTERN: Record<number, string> = {
	2: 'فَعَّلَ',
	3: 'فَاعَلَ',
	4: 'أَفْعَلَ',
	5: 'تَفَعَّلَ',
	6: 'تَفَاعَلَ',
	7: 'اِنْفَعَلَ',
	8: 'اِفْتَعَلَ',
	10: 'اِسْتَفْعَلَ'
};
const ROMAN: Record<number, string> = {
	2: 'II',
	3: 'III',
	4: 'IV',
	5: 'V',
	6: 'VI',
	7: 'VII',
	8: 'VIII',
	10: 'X'
};
const formChoice = (form: number) => `Bentuk ${ROMAN[form]} (${FORM_PATTERN[form]})`;
const FORM_CONFUSION: Record<number, number[]> = {
	2: [5, 4, 3],
	3: [6, 8, 2],
	4: [10, 2, 8],
	5: [2, 7, 6],
	6: [3, 5, 8],
	7: [8, 5, 4],
	8: [7, 5, 6],
	10: [4, 8, 7]
};
const usedRoots = new Map<string, number>();
const usedBranches = new Set<string>();
// The roots of the lāzim and muta‘addī verbs asked in CB-29: no other question uses them, so the quiz
// does not ask the same word twice in different clothes (جَلَسَ and قَاعِد, for example).
for (const root of [
	'جلس',
	'ذهب',
	'خرج',
	'سقط',
	'نوم',
	'سكت',
	'كتب',
	'فتح',
	'ءكل',
	'شرب',
	'ضرب',
	'غلب'
])
	usedRoots.set(root, 99);
const take = (rows: readonly Row[], count: number, perRoot = 1, strict = true): Row[] => {
	const out: Row[] = [];
	for (const row of shuffle(rows)) {
		if (out.length === count) break;
		if (usedBranches.has(row.id)) continue;
		if ((usedRoots.get(row.root) ?? 0) >= perRoot) continue;
		out.push(row);
		usedBranches.add(row.id);
		usedRoots.set(row.root, (usedRoots.get(row.root) ?? 0) + 1);
	}
	if (strict && out.length < count)
		throw new Error(`Not enough branches: wanted ${count}, got ${out.length}`);
	return out;
};
const place = (
	correct: string,
	wrong: [string, string]
): { choices: [string, string, string]; correct: 0 | 1 | 2 } => {
	const at = Math.floor(rand() * 3) as 0 | 1 | 2;
	const choices = [...wrong] as string[];
	choices.splice(at, 0, correct);
	return { choices: choices as [string, string, string], correct: at };
};
const glossParts = (g: string) => g.split(';').map((part) => part.trim());
/** Participles are shown with their participle sense (“yang …”) when the gloss list has one. */
const glossForKind = (row: Row) => {
	const parts = glossParts(row.glossId!);
	if (['isim-fail', 'isim-maful'].includes(row.kind))
		return parts.find((part) => part.startsWith('yang ')) ?? parts[0]!;
	return parts[0]!;
};
/** Weak and hamzated roots change on the surface (iʿlāl), so the stated pattern is not the visible one. */
const flat = (text: string) => text.normalize('NFC').replace(/[أإآٱ]/gu, 'ا');
const surfaceOk = (row: Row) =>
	!!row.pattern && patternsOf(row.lemma, row.root).map(flat).includes(flat(row.pattern));

const questions: Record<string, Q[]> = {};
const push = (group: string, q: Omit<Q, 'kind'> & { kind?: Q['kind'] }) => {
	(questions[group] ??= []).push({ kind: 'transfer', ...q });
};

// ---------- CB-29: mīzān ṣarfī, root, wazan, lāzim and muta‘addī ----------
const fiilOrNoun = (row: Row) =>
	row.sound &&
	!!row.pattern &&
	['fiil', 'isim-fail', 'isim-maful', 'masdar'].includes(row.kind) &&
	classifyPattern(row.pattern).status === 'unik';
const soundPool = pool.filter(fiilOrNoun);

const rootQuestions = take(soundPool, 10);
const wazanQuestions = take(soundPool, 10);
const allRoots = [
	...new Set(
		rootFamilies.filter((f) => !weak.test(f.root) && new Set(f.root).size === 3).map((f) => f.root)
	)
];
const letters = (lemma: string) => new Set([...lemma].filter((c) => /[ء-غف-ي]/u.test(c)));
function rootChoice(row: Row) {
	const own = letters(row.lemma);
	const candidates = shuffle(allRoots).filter(
		(r) => r !== row.root && patternsOf(row.lemma, r).length === 0
	);
	const share = (r: string) => [...r].filter((c) => own.has(c)).length;
	const wrong = [
		...candidates.filter((r) => share(r) >= 2),
		...candidates.filter((r) => share(r) === 1)
	].slice(0, 2);
	if (wrong.length < 2) throw new Error(`No root distractors for ${row.id}`);
	return place(spaced(row.root), [spaced(wrong[0]!), spaced(wrong[1]!)]);
}
rootQuestions.forEach((row) => {
	const { choices, correct } = rootChoice(row);
	push('cb29', {
		id: `akar-${row.id}`,
		context: 'akar dari kata',
		arabic: row.lemma,
		prompt:
			'Pilih akar (tiga huruf pokok) dari kata ini. Huruf tambahan menurut wazannya tidak termasuk akar.',
		choices,
		correct,
		reason: `Dengan timbangan فَعَلَ, kata ini berwazan ${row.pattern}. Huruf yang bukan tambahan wazan adalah ${spaced(row.root)}, akar keluarga katanya.`,
		sources: [`fam:${row.slug}:${row.id}`, `wkt:${row.root}`, 'arwiki-mizan']
	});
});
const patternPool = {
	fiil: [
		...new Set(
			pool
				.filter(
					(r) => r.kind === 'fiil' && r.pattern && classifyPattern(r.pattern).status === 'unik'
				)
				.map((r) => r.pattern!)
		)
	],
	noun: [
		...new Set(
			pool
				.filter(
					(r) => r.kind !== 'fiil' && r.pattern && classifyPattern(r.pattern).status === 'unik'
				)
				.map((r) => r.pattern!)
		)
	]
};
wazanQuestions.forEach((row) => {
	const bag = row.kind === 'fiil' ? patternPool.fiil : patternPool.noun;
	const wrong = shuffle(bag)
		.filter((p) => p !== row.pattern && !patternsOf(row.lemma, row.root).includes(p))
		.slice(0, 2);
	if (wrong.length < 2) throw new Error(`No pattern distractors for ${row.id}`);
	const { choices, correct } = place(row.pattern!, [wrong[0]!, wrong[1]!]);
	push('cb29', {
		id: `wazan-${row.id}`,
		context: 'wazan dari kata',
		arabic: row.lemma,
		prompt: `Akar kata ini ${spaced(row.root)}. Timbang dengan فَعَلَ: pilih wazannya.`,
		choices,
		correct,
		reason: `Huruf akar ${spaced(row.root)} menempati ف ع ل; huruf lain dan harakat disalin ke wazan, sehingga bentuknya ${row.pattern}.`,
		sources: [`fam:${row.slug}:${row.id}`, `wkt:${row.root}`, 'arwiki-mizan']
	});
});

const verbs = JSON.parse(readFileSync('data/wiktionary/verbs-form-i.json', 'utf8')).verbs as {
	id: string;
	ar: string;
	transitive: boolean;
	en: string[];
	page: string;
}[];
const byVerb = new Map(verbs.map((v) => [v.id, v]));
const LAZIM = [
	['جلس-1', 'duduk', 'jalasa'],
	['ذهب-1', 'pergi', 'dhahaba'],
	['خرج-1', 'keluar', 'kharaja'],
	['سقط-1', 'jatuh', 'saqata'],
	['نام-1', 'tidur', 'nama'],
	['سكت-1', 'diam', 'sakata']
] as const;
const MUTAADDI = [
	['كتب-1', 'menulis', 'kataba'],
	['فتح-1', 'membuka', 'fataha'],
	['أكل-1', 'makan', 'akala'],
	['شرب-1', 'minum', 'shariba'],
	['ضرب-1', 'memukul', 'daraba'],
	['غلب-1', 'mengalahkan', 'ghalaba']
] as const;
const lazimLabels = {
	lazim: 'lāzim: tidak butuh objek langsung',
	muta: 'muta‘addī: butuh objek langsung',
	wrong: 'bergantung pada harakat tengah muḍāri‘-nya saja'
};
const lazimRows = shuffle([
	...LAZIM.map((x) => ({ id: x[0], arti: x[1], slug: x[2], lazim: true })),
	...MUTAADDI.map((x) => ({ id: x[0], arti: x[1], slug: x[2], lazim: false }))
]);
for (const item of lazimRows) {
	const verb = byVerb.get(item.id);
	if (!verb || verb.transitive === item.lazim) throw new Error(`Verb data disagrees: ${item.id}`);
	const wrongKind = item.lazim ? lazimLabels.muta : lazimLabels.lazim;
	const { choices, correct } = place(item.lazim ? lazimLabels.lazim : lazimLabels.muta, [
		wrongKind,
		lazimLabels.wrong
	]);
	push('cb29', {
		id: `lazim-${item.slug}`,
		context: 'lāzim atau muta‘addī',
		arabic: verb.ar,
		prompt: `Kata kerja ini berarti “${item.arti}”. Termasuk lāzim atau muta‘addī?`,
		choices,
		correct,
		reason: item.lazim
			? `“${item.arti}” sudah lengkap tanpa objek langsung, jadi فِعْل لَازِم. Harakat tengah muḍāri‘ tidak menentukan hal itu.`
			: `“${item.arti}” perlu sesuatu yang dikenai perbuatan, jadi فِعْل مُتَعَدٍّ. Harakat tengah muḍāri‘ tidak menentukan hal itu.`,
		sources: [`verb:${verb.page}:${verb.ar}`, 'enwiki-verbs']
	});
}

// ---------- CB-30: forms II to X ----------
const formRows = pool.filter(
	(r) =>
		r.kind === 'fiil' &&
		r.verbForm &&
		r.verbForm >= 2 &&
		FORM_PATTERN[r.verbForm] &&
		r.pattern &&
		surfaceOk(r) &&
		classifyPattern(r.pattern).status === 'unik'
);
const forms = [2, 3, 4, 5, 6, 7, 8, 10];
function fillByForm(target: Row[], rows: readonly Row[], count: number, perRoot = 1) {
	const byForm = new Map(forms.map((f) => [f, rows.filter((r) => r.verbForm === f)]));
	console.log('rows per form', Object.fromEntries([...byForm].map(([f, r]) => [f, r.length])));
	for (let round = 0; target.length < count && round < 40; round++) {
		const form = forms[round % forms.length]!;
		const candidates = byForm.get(form) ?? [];
		try {
			target.push(...take(candidates, 1, perRoot));
		} catch {
			// this form has no unused branch left
		}
	}
	if (target.length < count) throw new Error(`Only ${target.length} of ${count} branches`);
}
// Only the branches curated in sharaf-arah-gloss.ts: each has an explicit sense that its note calls in line.
const arahRows = pool.filter((r) => {
	const entry = arahGloss[r.id];
	if (!entry) return false;
	if (r.verbForm !== entry.form || !glossParts(r.glossId!).includes(entry.gloss))
		throw new Error(`Curated direction gloss does not match the branch: ${r.id}`);
	return surfaceOk(r);
});
const arahPick: Row[] = [];
fillByForm(arahPick, arahRows, 13, 2);
for (const row of arahPick) {
	const form = row.verbForm!;
	const others = shuffle(
		forms.filter(
			(f) =>
				f !== form && !OVERLAP.some(([x, y]) => (x === form && y === f) || (y === form && x === f))
		)
	).slice(0, 2);
	const { choices, correct } = place(DIRECTION[form]!, [
		DIRECTION[others[0]!]!,
		DIRECTION[others[1]!]!
	]);
	push('cb30', {
		id: `arah-${row.id}`,
		context: 'arah makna bentuk bertambah',
		arabic: row.lemma,
		prompt: `Kata kerja bentuk ${ROMAN[form]} (${FORM_PATTERN[form]}) ini berarti “${arahGloss[row.id]!.gloss}”. Apa arah makna yang umum bagi bentuk ${ROMAN[form]}?`,
		choices,
		correct,
		reason: `Bentuk ${ROMAN[form]} pada umumnya menyatakan ${DIRECTION[form]}. Arti kata ini menurut sumber sejalan dengan arah itu. Arah wazan adalah pengetahuan sharaf umum, bukan ketentuan yang berlaku untuk setiap kata.`,
		sources: [`fam:${row.slug}:${row.id}`, `wkt:${row.root}`, 'enwiki-verbs']
	});
}

// Forms are chosen after the direction items, which have fewer candidates.
const bentukRows: Row[] = [];
fillByForm(bentukRows, formRows, 13);
for (const row of bentukRows) {
	const form = row.verbForm!;
	const wrongForms = FORM_CONFUSION[form]!.slice(0, 2);
	const { choices, correct } = place(formChoice(form), [
		formChoice(wrongForms[0]!),
		formChoice(wrongForms[1]!)
	]);
	push('cb30', {
		id: `bentuk-${row.id}`,
		context: 'bentuk fi‘il bertambah',
		arabic: row.lemma,
		prompt: `Akar kata kerja ini ${spaced(row.root)}. Pada bentuk (wazan) ke berapa ia berada?`,
		choices,
		correct,
		reason: `Kata ini berwazan ${row.pattern}, yaitu bentuk ${ROMAN[form]}.`,
		sources: [`fam:${row.slug}:${row.id}`, `wkt:${row.root}`, 'enwiki-verbs']
	});
}
// ---------- CB-31: from pattern to kind of word ----------
// Distractor kinds by correct kind, in order of preference. A kind that the pattern itself allows is
// never offered, and an isim fā‘il is never offered next to a sifah or an intensive form, because
// the sources describe such words as participles too.
const CONFUSION: Partial<Record<WordKind, WordKind[]>> = {
	'isim-fail': ['isim-maful', 'masdar', 'isim-ala', 'isim-makan-zaman'],
	'isim-maful': ['isim-fail', 'masdar', 'isim-ala', 'isim-makan-zaman'],
	masdar: ['isim-fail', 'isim-maful', 'isim-ala', 'isim-makan-zaman'],
	mubalaghah: ['isim-ala', 'isim-makan-zaman', 'masdar'],
	'sifah-musyabbahah': ['isim-ala', 'isim-makan-zaman', 'masdar'],
	'isim-ala': ['isim-makan-zaman', 'masdar', 'isim-maful', 'isim-fail'],
	'isim-makan-zaman': ['isim-ala', 'isim-maful', 'isim-fail', 'sifah-musyabbahah']
};
const KIND_LABEL: Partial<Record<WordKind, string>> = {
	'isim-fail': 'Isim fā‘il',
	'isim-maful': 'Isim maf‘ūl',
	masdar: 'Maṣdar',
	'isim-jamid': 'Isim jāmid',
	mubalaghah: 'Ṣīghah mubālaghah',
	'sifah-musyabbahah': 'Ṣifah musyabbahah',
	'isim-ala': 'Isim ālah',
	'isim-makan-zaman': 'Isim makān atau zamān'
};
const labelOf = (kind: WordKind) => KIND_LABEL[kind] ?? WORD_KIND_LABELS[kind];
/** The same label inside a sentence: “isim” and “ṣīghah” are not capitalised mid-sentence. */
const inline = (kind: WordKind) => labelOf(kind).replace(/^(.)/u, (c) => c.toLowerCase());
const quota: [WordKind, number][] = [
	['isim-fail', 4],
	['isim-maful', 4],
	['masdar', 4],
	['mubalaghah', 4],
	['isim-ala', 3],
	['isim-makan-zaman', 4],
	['sifah-musyabbahah', 3]
];
/** The patterns lesson 3 (sharaf-tahap8.ts) teaches; sharaf-questions.spec.ts checks every quiz pattern is listed there. */
const TAUGHT = new Set(
	[
		'فَاعِل',
		'مَفْعُول',
		'مُفْعِل',
		'مُفْعَل',
		'مُفَعِّل',
		'مُفَعَّل',
		'فَعِيل',
		'فَعُول',
		'فَعَّال',
		'مِفْعَال',
		'مِفْعَل',
		'مَفْعَل',
		'مَفْعِل',
		'مَفْعَلَة',
		'فَعَلَان',
		'فِعَال',
		'فِعَالَة',
		'فَعَال',
		'اِفْتِعَال'
	].map(flat)
);
const jenisCandidates = (kind: WordKind) =>
	pool.filter(
		(r) =>
			r.kind === kind &&
			r.pattern &&
			surfaceOk(r) &&
			TAUGHT.has(flat(r.pattern)) &&
			// an isim maf‘ūl is shown only with a participle sense (“yang …”), not with a plain noun sense
			(r.kind !== 'isim-maful' ||
				glossParts(r.glossId!).some((part) => part.startsWith('yang '))) &&
			['unik', 'ambigu'].includes(classifyPattern(r.pattern).status)
	);
const jenisRows: Row[] = [];
for (const [kind, count] of quota) {
	// one branch per root where possible, a second one from the same root only when a kind runs short
	const first = take(jenisCandidates(kind), count, 1, false);
	jenisRows.push(...first, ...take(jenisCandidates(kind), count - first.length, 2));
}
for (const row of shuffle(jenisRows)) {
	const kind = row.kind as keyof typeof CONFUSION;
	const cls = classifyPattern(row.pattern!);
	const wrong = CONFUSION[kind]!.filter((k) => !cls.kinds.includes(k));
	if (wrong.length < 2) throw new Error(`No kind distractors for ${row.id}`);
	const { choices, correct } = place(labelOf(row.kind), [labelOf(wrong[0]!), labelOf(wrong[1]!)]);
	const meaning = glossForKind(row);
	const reason =
		cls.status === 'unik'
			? `Pola ${row.pattern} dikenal untuk ${inline(row.kind)}; artinya “${meaning}” sesuai. Penentuan jenis dari pola ini adalah klasifikasi proyek, dan arti kata dicek ke sumbernya.`
			: `Pola ${row.pattern} bisa lebih dari satu jenis (${cls.kinds.map(inline).join(', ')}). Dengan arti “${meaning}”, ${row.kindEvidence?.sourceId === 'lane' ? 'Lane' : 'Wiktionary'} menetapkannya sebagai ${inline(row.kind)}.`;
	push('cb31', {
		id: `jenis-${row.id}`,
		context: 'jenis kata dari pola',
		arabic: row.lemma,
		prompt: `Kata ini berpola ${row.pattern} dan berarti “${meaning}”. Termasuk jenis kata apa?`,
		choices,
		correct,
		reason,
		sources: [`fam:${row.slug}:${row.id}`, `wkt:${row.root}`, 'enwiki-verbs']
	});
}

// ---------- hand-written concept questions (mīzān) ----------
const concept: Q[] = [
	{
		id: 'mizan-huruf-kedua',
		kind: 'guided',
		context: 'mīzān ṣarfī',
		arabic: 'قَدَّمَ',
		prompt: 'Dalam timbangan فَعَّلَ, huruf yang digandakan sesuai dengan huruf akar yang mana?',
		choices: ['huruf akar kedua (ع)', 'huruf akar pertama (ف)', 'huruf akar ketiga (ل)'],
		correct: 0,
		reason:
			'قَدَّمَ ditimbang فَعَّلَ: ق = ف, د = ع (digandakan), م = ل. Penggandaan huruf akar ditimbang dengan menggandakan huruf yang sesuai pada فعل.',
		sources: ['arwiki-mizan', 'enwiki-verbs']
	},
	{
		id: 'mizan-huruf-tambahan',
		kind: 'guided',
		context: 'mīzān ṣarfī',
		arabic: 'اِسْتَخْرَجَ',
		prompt: 'Timbang kata ini dengan فَعَلَ. Pilih wazannya.',
		choices: ['اِسْتَفْعَلَ', 'اِفْتَعَلَ', 'اِنْفَعَلَ'],
		correct: 0,
		reason:
			'Akarnya خ ر ج menempati ف ع ل; huruf tambahan اِسْتَ disalin apa adanya ke wazan, sehingga اِسْتَفْعَلَ.',
		sources: ['arwiki-mizan', 'enwiki-verbs']
	},
	{
		id: 'mizan-tambahan-salin',
		kind: 'transfer',
		context: 'mīzān ṣarfī',
		arabic: 'اِضْطَرَبَ',
		prompt: 'Timbang kata ini dengan فَعَلَ. Pilih wazannya.',
		choices: ['اِفْتَعَلَ', 'اِسْتَفْعَلَ', 'اِنْفَعَلَ'],
		correct: 0,
		reason:
			'Akarnya ض ر ب; ط pada اِضْطَرَبَ adalah tambahan (pengganti ت) sesudah huruf akar pertama, sehingga wazannya اِفْتَعَلَ.',
		sources: ['arwiki-mizan', 'enwiki-verbs']
	}
];

// ---------- assemble: lesson practice (6 to 9 each) and checkpoint (20 each) ----------
const ofType = (group: string, prefix: string) =>
	(questions[group] ?? []).filter((q) => q.id.startsWith(prefix));
const lessonAndCheckpoint = (parts: { items: Q[]; lesson: number; checkpoint: number }[]) => ({
	lesson: parts.flatMap((p) => p.items.slice(0, p.lesson)),
	checkpoint: parts.flatMap((p) => p.items.slice(p.lesson, p.lesson + p.checkpoint))
});
const cb29 = lessonAndCheckpoint([
	{ items: ofType('cb29', 'akar-'), lesson: 2, checkpoint: 8 },
	{ items: ofType('cb29', 'wazan-'), lesson: 2, checkpoint: 8 },
	{ items: ofType('cb29', 'lazim-'), lesson: 2, checkpoint: 4 }
]);
cb29.lesson.unshift(...concept);
const cb30 = lessonAndCheckpoint([
	{ items: ofType('cb30', 'bentuk-'), lesson: 3, checkpoint: 10 },
	{ items: ofType('cb30', 'arah-'), lesson: 3, checkpoint: 10 }
]);
const cb31all = shuffle(questions.cb31 ?? []);
const cb31 = { lesson: cb31all.slice(0, 6), checkpoint: cb31all.slice(6, 26) };
const groups = { cb29, cb30, cb31 };
for (const [name, g] of Object.entries(groups)) {
	if (g.checkpoint.length !== 20)
		throw new Error(`${name}: checkpoint has ${g.checkpoint.length} questions`);
	g.lesson.forEach((q, i) => {
		q.kind = i < 2 ? 'guided' : 'transfer';
	});
}
const ids = Object.values(groups).flatMap((g) => [...g.lesson, ...g.checkpoint].map((q) => q.id));
if (new Set(ids).size !== ids.length) throw new Error('Duplicate question id');
const arabics = Object.values(groups).flatMap((g) => g.checkpoint.map((q) => q.arabic));
console.log('checkpoint arabic unique', new Set(arabics).size, 'of', arabics.length);
const header = [
	'// GENERATED by scripts/build-tahap8-questions.ts from the curated root families and the recorded Wiktionary verb data.',
	'// Do not edit by hand: run the script and prettier. sharaf-questions.spec.ts compares every item with the data.',
	'// Sentences and reasons are written by the project; the cited pages are evidence for forms and terms (ADR-004 D-9, D-10).',
	"import type { MeaningQuestion } from './types.js';",
	'',
	"export type RawSharafQuestion = Omit<MeaningQuestion, 'sources'> & { sources: readonly string[] };",
	''
];
const body = `export const sharafRaw: Record<'cb29' | 'cb30' | 'cb31', { lesson: readonly RawSharafQuestion[]; checkpoint: readonly RawSharafQuestion[] }> = ${JSON.stringify(groups, null, 1)};\n`;
writeFileSync('src/lib/content/lessons/sharaf-questions-data.ts', header.join('\n') + '\n' + body);
console.log(
	Object.fromEntries(
		Object.entries(groups).map(([k, g]) => [k, [g.lesson.length, g.checkpoint.length]])
	)
);
