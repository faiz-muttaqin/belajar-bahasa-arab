/**
 * D-05a: auditable, static-first inline variant registry for G-01 and G-03.
 *
 * Every proposed output is an EXISTING, complete example from curriculum data.
 * An individual word can open the picker, but the whole frame (including its
 * dependent adjective / possessor) changes together; we do not synthesize
 * inflections or mix arbitrary dictionary lemmas in unreviewed constructions.
 */
import { grammarRules, type GrammarExample } from '#lib/content/grammar-rules.js';
import { phraseRules, type PhraseExample } from '#lib/content/phrase-rules.js';
import { sentenceRules } from '#lib/content/sentence-rules.js';
import { clauseRules } from '#lib/content/clause-rules.js';
import { publishedVocabulary } from '#lib/content/vocabulary.js';
import { normalizeArabicSearch } from '#lib/domain/sharaf/lexicon.js';
import { evaluateAdjectiveAgreement, evaluateSlotCandidate } from './grammar-constraints.js';
import {
	evaluateIdafa,
	evaluatePrepositionalPhrase,
	type RelationWord,
	type RelationReason
} from './phrase-relation-constraints.js';
import type { MorphFeatures, WordClass } from './lexeme-forms.js';

export type InlineExampleSource = 'grammar' | 'phrase';
type FrameKind = 'naat' | 'khabar' | 'idafa' | 'definiteness' | 'preposition';
export type InlineFrameSpec = {
	source: InlineExampleSource;
	ruleId: string;
	exampleId: string;
	family: string;
	kind: FrameKind;
	/** Exact Arabic surfaces from the original authored example; fail closed if changed. */
	arabic: readonly string[];
	lexemeIds: readonly string[];
	classes: readonly WordClass[];
	/** Curator-supplied, scoped morphology; not parsed from the example spelling. */
	features: readonly MorphFeatures[];
	pluralAnimacy?: 'human' | 'nonhuman';
	/**
	 * D-05 extension: an example written for this project, for a phrase card that has no second
	 * curriculum example. Its id equals `exampleId` and its tokens equal `arabic`. Every form that
	 * the curriculum does not print is listed in `variantOf` with the printed form it comes from.
	 */
	authored?: PhraseExample;
	variantOf?: readonly (string | undefined)[];
};

/**
 * An iḍāfah phrase written for this project. Muḍāf: raf (one context), no tanwin, no article;
 * muḍāf ilaih: definite and jarr. Forms the curriculum does not print name their source form.
 */
function idafaAuthored(
	key: string,
	arabic: readonly [string, string],
	lexemeIds: readonly [string, string],
	glosses: readonly [string, string],
	translation: string,
	variantOf: readonly (string | undefined)[]
): InlineFrameSpec {
	const exampleId = 'idafah-door-' + key;
	return {
		source: 'phrase',
		ruleId: 'idafah-jar',
		exampleId,
		family: 'g03-idafa-door',
		kind: 'idafa',
		arabic,
		lexemeIds,
		classes: ['noun', 'noun'],
		features: [
			{ number: 'singular', case: 'raf' },
			{ number: 'singular', case: 'jarr', definiteness: 'definite' }
		],
		variantOf,
		authored: {
			id: exampleId,
			tokens: [
				{ arabic: arabic[0], gloss: glosses[0], role: 'Muḍāf', irab: 'raf', marker: 'ḍamma' },
				{
					arabic: arabic[1],
					gloss: glosses[1],
					role: 'Muḍāf ilaih',
					irab: 'jarr',
					marker: 'kasra'
				}
			],
			translation,
			explanation:
				'Muḍāf ilaih majrūr; muḍāf tidak bertanwin dan tidak ber-ال. Muḍāf ditulis marfū‘ sebagai bentuk lepas; dalam kalimat, i‘rābnya mengikuti kedudukannya. Susunan ini frasa, bukan kalimat lengkap. Frasa ini disusun untuk proyek dari kata-kata contoh yang sudah dipakai di kartu lain.'
		}
	};
}

/**
 * Only complete, recorded examples. Definite and indefinite adjective phrases
 * must NEVER be mixed token-by-token, and broken plurals are not generalized.
 */
const frames: readonly InlineFrameSpec[] = [
	{
		source: 'grammar',
		ruleId: 'nat-manut',
		exampleId: 'sifat-nakirah',
		family: 'g01-naat',
		kind: 'naat',
		arabic: ['كِتَابٌ', 'جَدِيدٌ'],
		lexemeIds: ['msa-kitab', 'msa-jadid'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'indefinite' },
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'grammar',
		ruleId: 'nat-manut',
		exampleId: 'sifat-feminin',
		family: 'g01-naat',
		kind: 'naat',
		arabic: ['مَدْرَسَةٌ', 'كَبِيرَةٌ'],
		lexemeIds: ['msa-madrasah', 'msa-kabir'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' },
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'grammar',
		ruleId: 'mubtada-khabar',
		exampleId: 'khabar-buku',
		family: 'g01-khabar',
		kind: 'khabar',
		arabic: ['الْكِتَابُ', 'جَدِيدٌ'],
		lexemeIds: ['msa-kitab', 'msa-jadid'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'definite' },
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'grammar',
		ruleId: 'mubtada-khabar',
		exampleId: 'khabar-sekolah',
		family: 'g01-khabar',
		kind: 'khabar',
		arabic: ['الْمَدْرَسَةُ', 'كَبِيرَةٌ'],
		lexemeIds: ['msa-madrasah', 'msa-kabir'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'definite' },
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'grammar',
		ruleId: 'idafah',
		exampleId: 'idafah-buku',
		family: 'g01-idafa',
		kind: 'idafa',
		arabic: ['كِتَابُ', 'الطَّالِبِ'],
		lexemeIds: ['msa-kitab', 'msa-talib'],
		classes: ['noun', 'noun'],
		features: [
			{ number: 'singular', case: 'raf' },
			{ number: 'singular', case: 'jarr', definiteness: 'definite' }
		]
	},
	{
		source: 'grammar',
		ruleId: 'idafah',
		exampleId: 'idafah-pintu',
		family: 'g01-idafa',
		kind: 'idafa',
		arabic: ['بَابُ', 'الْبَيْتِ'],
		lexemeIds: ['bab', 'msa-bayt'],
		classes: ['noun', 'noun'],
		features: [
			{ number: 'singular', case: 'raf' },
			{ number: 'singular', case: 'jarr', definiteness: 'definite' }
		]
	},
	{
		source: 'phrase',
		ruleId: 'marifah-nakirah',
		exampleId: 'indefinite-book',
		family: 'g03-definiteness',
		kind: 'definiteness',
		arabic: ['كِتَابٌ'],
		lexemeIds: ['msa-kitab'],
		classes: ['noun'],
		features: [{ number: 'singular', case: 'raf', definiteness: 'indefinite' }]
	},
	{
		source: 'phrase',
		ruleId: 'marifah-nakirah',
		exampleId: 'definite-book',
		family: 'g03-definiteness',
		kind: 'definiteness',
		arabic: ['الْكِتَابُ'],
		lexemeIds: ['msa-kitab'],
		classes: ['noun'],
		features: [{ number: 'singular', case: 'raf', definiteness: 'definite' }]
	},
	{
		source: 'phrase',
		ruleId: 'naat-agreement',
		exampleId: 'indefinite-adjective',
		family: 'g03-naat',
		kind: 'naat',
		arabic: ['كِتَابٌ', 'جَدِيدٌ'],
		lexemeIds: ['msa-kitab', 'msa-jadid'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'indefinite' },
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'phrase',
		ruleId: 'naat-agreement',
		exampleId: 'definite-adjective',
		family: 'g03-naat',
		kind: 'naat',
		arabic: ['الْكِتَابُ', 'الْجَدِيدُ'],
		lexemeIds: ['msa-kitab', 'msa-jadid'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'definite' },
			{ gender: 'masculine', number: 'singular', case: 'raf', definiteness: 'definite' }
		]
	},
	{
		source: 'phrase',
		ruleId: 'naat-agreement',
		exampleId: 'feminine-adjective',
		family: 'g03-naat',
		kind: 'naat',
		arabic: ['مَدْرَسَةٌ', 'كَبِيرَةٌ'],
		lexemeIds: ['msa-madrasah', 'msa-kabir'],
		classes: ['noun', 'adjective'],
		features: [
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' },
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'phrase',
		ruleId: 'naat-agreement',
		exampleId: 'nonhuman-plural',
		family: 'g03-naat',
		kind: 'naat',
		arabic: ['كُتُبٌ', 'جَدِيدَةٌ'],
		lexemeIds: ['msa-kitab', 'msa-jadid'],
		classes: ['noun', 'adjective'],
		pluralAnimacy: 'nonhuman',
		features: [
			{ gender: 'masculine', number: 'plural', case: 'raf', definiteness: 'indefinite' },
			{ gender: 'feminine', number: 'singular', case: 'raf', definiteness: 'indefinite' }
		]
	},
	{
		source: 'phrase',
		ruleId: 'idafah-jar',
		exampleId: 'preposition-house',
		family: 'g03-jar',
		kind: 'preposition',
		arabic: ['فِي', 'الْبَيْتِ'],
		lexemeIds: ['fi', 'msa-bayt'],
		classes: ['particle', 'noun'],
		features: [{}, { number: 'singular', case: 'jarr', definiteness: 'definite' }]
	},
	{
		source: 'phrase',
		ruleId: 'idafah-jar',
		exampleId: 'preposition-idafah',
		family: 'g03-jar',
		kind: 'preposition',
		arabic: ['فِي', 'كِتَابِ', 'الطَّالِبِ'],
		lexemeIds: ['fi', 'msa-kitab', 'msa-talib'],
		classes: ['particle', 'noun', 'noun'],
		features: [
			{},
			{ number: 'singular', case: 'jarr' },
			{ number: 'singular', case: 'jarr', definiteness: 'definite' }
		]
	},
	// ---- G-03 iḍāfah-door: the original card and four authored iḍāfah phrases -------------------
	{
		source: 'phrase',
		ruleId: 'idafah-jar',
		exampleId: 'idafah-door',
		family: 'g03-idafa-door',
		kind: 'idafa',
		arabic: ['بَابُ', 'الْبَيْتِ'],
		lexemeIds: ['bab', 'msa-bayt'],
		classes: ['noun', 'noun'],
		features: [
			{ number: 'singular', case: 'raf' },
			{ number: 'singular', case: 'jarr', definiteness: 'definite' }
		]
	},
	idafaAuthored(
		'school',
		['بَابُ', 'الْمَدْرَسَةِ'],
		['bab', 'msa-madrasah'],
		['pintu', 'sekolah itu'],
		'Pintu sekolah itu.',
		[undefined, 'الْمَدْرَسَةُ']
	),
	idafaAuthored(
		'book-teacher',
		['كِتَابُ', 'الْأُسْتَاذِ'],
		['msa-kitab', 'msa-ustadh'],
		['buku', 'guru itu'],
		'Buku guru itu.',
		[undefined, 'أُسْتَاذٌ']
	),
	idafaAuthored(
		'house-boy',
		['بَيْتُ', 'الْوَلَدِ'],
		['msa-bayt', 'msa-walad'],
		['rumah', 'anak laki-laki itu'],
		'Rumah anak laki-laki itu.',
		['الْبَيْتِ', 'وَلَدٌ']
	),
	idafaAuthored(
		'letter-student',
		['رِسَالَةُ', 'الطَّالِبِ'],
		['msa-risalah', 'msa-talib'],
		['surat', 'murid itu'],
		'Surat murid itu.',
		['رِسَالَةٌ', undefined]
	)
];

function findGrammarExample(frame: InlineFrameSpec): GrammarExample | undefined {
	return grammarRules
		.find((rule) => rule.id === frame.ruleId)
		?.examples.find((example) => example.id === frame.exampleId);
}

function findPhraseExample(frame: InlineFrameSpec): PhraseExample | undefined {
	if (frame.authored) return frame.authored;
	return phraseRules
		.find((rule) => rule.id === frame.ruleId)
		?.examples.find((example) => example.id === frame.exampleId);
}

function sourced(frame: InlineFrameSpec) {
	const grammar =
		frame.source === 'grammar' ? grammarRules.find((rule) => rule.id === frame.ruleId) : undefined;
	const phrase =
		frame.source === 'phrase' ? phraseRules.find((rule) => rule.id === frame.ruleId) : undefined;
	const example =
		grammar?.examples.find((item) => item.id === frame.exampleId) ??
		frame.authored ??
		phrase?.examples.find((item) => item.id === frame.exampleId);
	const sources =
		grammar?.sources.map((item) => item.url) ?? phrase?.sources.map((item) => item.url) ?? [];
	return { example, sources };
}

function word(frame: InlineFrameSpec, index: number, sourceUrls: readonly string[]): RelationWord {
	return {
		id: frame.lexemeIds[index]!,
		text: frame.arabic[index]!,
		wordClass: frame.classes[index]!,
		features: frame.features[index]!,
		evidence: {
			kind: 'curated-example',
			reviewStatus: 'draft',
			sourceUrls,
			note: frame.authored
				? 'Bentuk contoh tulisan penulis dari kata contoh proyek; menunggu tashih pengajar.'
				: 'Bentuk contoh dari teks kurikulum saat ini; menunggu tashih pengajar.'
		}
	};
}

export type InlineExampleAssessment = {
	id: string;
	surfaces: readonly string[];
	glosses: readonly string[];
	translation: string;
	allowed: boolean;
	reasons: readonly RelationReason[];
	sourceUrls: readonly string[];
	/** Relation-specific summary, not approval of a new synthetic phrase. */
	explanation: string;
	/** For an authored phrase: what comes from the curriculum and what the author wrote. */
	provenance?: string;
};

/** Fail closed if any current example spelling or metadata differs from the curator contract. */
export function assessInlineFrame(frame: InlineFrameSpec): InlineExampleAssessment {
	const { example, sources } = sourced(frame);
	const tokens = example?.tokens ?? [];
	const reasons: RelationReason[] = [];
	if (
		!example ||
		!sources.length ||
		!sources.every((url) => url.startsWith('https://')) ||
		frame.arabic.length !== tokens.length ||
		frame.lexemeIds.length !== tokens.length ||
		frame.classes.length !== tokens.length ||
		frame.features.length !== tokens.length ||
		tokens.some((token, i) => token.arabic !== frame.arabic[i])
	) {
		reasons.push({
			code: 'unverified-surface',
			message:
				'Bentuk contoh berubah atau data per-slot belum lengkap; pilihan ini perlu audit ulang.'
		});
	}
	const words = frame.arabic.map((_, index) => word(frame, index, sources));
	for (const item of words) {
		reasons.push(
			...evaluateSlotCandidate(
				{
					expectedClass: item.wordClass,
					required: item.features,
					explanation: 'Bentuk lengkap harus ada di contoh sumber.'
				},
				item
			).reasons
		);
	}
	let explanation =
		'Pilihan menggunakan seluruh contoh yang telah dicatat, bukan merangkai bentuk baru.';
	if (frame.kind === 'naat' || frame.kind === 'khabar') {
		if (
			words.length !== 2 ||
			words[0]?.wordClass !== 'noun' ||
			words[1]?.wordClass !== 'adjective'
		) {
			reasons.push({ code: 'word-class', message: 'Pasangan isim dan sifat belum terverifikasi.' });
		} else {
			const relation = evaluateAdjectiveAgreement({
				head: words[0].features,
				adjective: words[1].features,
				relation: frame.kind === 'naat' ? 'attributive' : 'nominal-predicate',
				pluralAnimacy: frame.pluralAnimacy
			});
			reasons.push(...relation.reasons);
			explanation = relation.allowedExplanation;
		}
	} else if (frame.kind === 'idafa') {
		if (words.length !== 2) {
			reasons.push({ code: 'unverified-surface', message: 'Iḍāfah memerlukan dua isim utuh.' });
		} else {
			const relation = evaluateIdafa({
				head: words[0]!,
				dependent: words[1]!,
				headCase: 'raf',
				construct: 'construct',
				headHasArticle: false,
				headHasTanwin: false,
				allowedPairs: [
					{
						headId: words[0]!.id,
						headText: words[0]!.text,
						dependentId: words[1]!.id,
						dependentText: words[1]!.text
					}
				]
			});
			reasons.push(...relation.reasons);
			explanation = relation.explanation;
		}
	} else if (frame.kind === 'preposition') {
		if (words.length !== 2 && words.length !== 3) {
			reasons.push({
				code: 'unverified-surface',
				message: 'Susunan jar pilot belum terverifikasi.'
			});
		} else {
			const prepositional = evaluatePrepositionalPhrase({
				preposition: words[0]!,
				complement: words[1]!,
				allowedPairs: [
					{ particle: words[0]!.text, complementId: words[1]!.id, complementText: words[1]!.text }
				]
			});
			reasons.push(...prepositional.reasons);
			explanation = prepositional.explanation;
			if (words.length === 3) {
				const nested = evaluateIdafa({
					head: words[1]!,
					dependent: words[2]!,
					headCase: 'jarr',
					construct: 'construct',
					headHasArticle: false,
					headHasTanwin: false,
					allowedPairs: [
						{
							headId: words[1]!.id,
							headText: words[1]!.text,
							dependentId: words[2]!.id,
							dependentText: words[2]!.text
						}
					]
				});
				reasons.push(...nested.reasons);
			}
		}
	} else if (frame.kind === 'definiteness') {
		if (
			words.length !== 1 ||
			words[0]?.features.case !== 'raf' ||
			!words[0]?.features.definiteness ||
			words[0]?.features.number !== 'singular'
		) {
			reasons.push({
				code: 'missing-feature',
				message: 'Kasus atau ma‘rifah/nakirah isim belum diketahui.'
			});
		}
		explanation =
			'Satu lema dengan bentuk ma‘rifah atau nakirah yang sudah tertulis pada contoh G-03.';
	}
	return {
		id: frame.exampleId,
		surfaces: frame.arabic,
		glosses: tokens.map((token) => token.gloss),
		translation: example?.translation ?? '',
		allowed: reasons.length === 0,
		reasons,
		sourceUrls: sources,
		explanation,
		provenance: frame.authored ? describeAuthored(frame) : undefined
	};
}

function describeAuthored(frame: InlineFrameSpec): string {
	const parts = frame.arabic.map((text, index) => {
		const from = frame.variantOf?.[index];
		return from ? text + ' diturunkan dari ' + from : text + ' tercetak di kurikulum';
	});
	return (
		'Frasa susunan proyek, bukan contoh kurikulum. Kata penyusunnya: ' +
		parts.join('; ') +
		'. Masih draf.'
	);
}

const nfc = (text: string) => text.normalize('NFC');

/** Every Arabic surface the curriculum prints in G-01 to G-05 examples, and the dictionary form of each published vocabulary word. */
function printedSurfaces(): Set<string> {
	const set = new Set<string>();
	for (const rule of grammarRules)
		for (const example of rule.examples)
			for (const token of example.tokens) set.add(nfc(token.arabic));
	for (const rule of phraseRules)
		for (const example of rule.examples)
			for (const token of example.tokens) {
				if (example.id.startsWith('idafah-door-')) continue;
				set.add(nfc(token.arabic));
			}
	for (const rule of sentenceRules)
		for (const example of rule.examples)
			for (const token of example.tokens) set.add(nfc(token.arabic));
	for (const rule of clauseRules)
		for (const example of rule.examples)
			for (const span of example.spans) for (const token of span.tokens) set.add(nfc(token.arabic));
	for (const item of [...publishedVocabulary('msa'), ...publishedVocabulary('harian')])
		set.add(nfc(item.arabic));
	return set;
}

/** Stable registry lookup for audit and regression checks. */
export function curatedInlineFrame(
	source: InlineExampleSource,
	id: string
): InlineFrameSpec | undefined {
	return frames.find((frame) => frame.source === source && frame.exampleId === id);
}

function framesFor(source: InlineExampleSource, originalId: string): readonly InlineFrameSpec[] {
	const base = frames.find((frame) => frame.source === source && frame.exampleId === originalId);
	if (!base) return [];
	return frames.filter((frame) => frame.source === source && frame.family === base.family);
}

export function canEditInlineExample(source: InlineExampleSource, id: string): boolean {
	const options = framesFor(source, id);
	return options.length > 1 && options.some((frame) => assessInlineFrame(frame).allowed);
}

/** Do not offer a misleading Ganti button when no alternate surface exists at this position. */
export function canEditInlineSlot(
	source: InlineExampleSource,
	originalId: string,
	tokenIndex: number
): boolean {
	const alternatives = framesFor(source, originalId)
		.filter((frame) => tokenIndex >= 0 && tokenIndex < frame.arabic.length)
		.filter((frame) => assessInlineFrame(frame).allowed)
		.map((frame) => frame.arabic[tokenIndex]);
	return new Set(alternatives).size > 1;
}

export function searchInlineExampleChoices(
	source: InlineExampleSource,
	originalId: string,
	tokenIndex: number,
	query: string
): InlineExampleAssessment[] {
	const normalized = normalizeArabicSearch(query);
	return framesFor(source, originalId)
		.filter((frame) => tokenIndex >= 0 && tokenIndex < frame.arabic.length)
		.map(assessInlineFrame)
		.filter(
			(item) =>
				!normalized ||
				[...item.surfaces, ...item.glosses, item.translation].some((text) =>
					normalizeArabicSearch(text).includes(normalized)
				)
		);
}

/** Never accept a frame from a different source/family or an unvalidated item. */
function acceptedFrame(source: InlineExampleSource, originalId: string, selectedId: string) {
	return framesFor(source, originalId).find(
		(frame) => frame.exampleId === selectedId && assessInlineFrame(frame).allowed
	);
}

export function resolveInlineGrammarExample(
	originalId: string,
	selectedId: string
): GrammarExample | undefined {
	const frame = acceptedFrame('grammar', originalId, selectedId);
	return frame ? findGrammarExample(frame) : undefined;
}

export function resolveInlinePhraseExample(
	originalId: string,
	selectedId: string
): PhraseExample | undefined {
	const frame = acceptedFrame('phrase', originalId, selectedId);
	return frame ? findPhraseExample(frame) : undefined;
}

/** Provenance of an authored phrase: every token is printed, or names a different printed or dictionary form. */
export function variantProblems(frame: InlineFrameSpec): string[] {
	if (!frame.authored) return [];
	const printed = printedSurfaces();
	const errors: string[] = [];
	const key = frame.source + ':' + frame.exampleId;
	if (frame.variantOf?.length !== frame.arabic.length)
		errors.push(key + ': variantOf must name every token');
	frame.arabic.forEach((text, index) => {
		const from = frame.variantOf?.[index];
		if (from === undefined) {
			if (!printed.has(nfc(text)))
				errors.push(key + ': token is not printed in the curriculum: ' + text);
		} else if (!printed.has(nfc(from)) || nfc(from) === nfc(text)) {
			errors.push(key + ': variant source is not a different printed form: ' + from);
		}
	});
	return errors;
}

export function validateInlineFrameRegistry(): string[] {
	const errors: string[] = [];
	const keys = new Set<string>();
	for (const frame of frames) {
		const key = frame.source + ':' + frame.exampleId;
		if (keys.has(key)) errors.push('Duplicate frame ID: ' + key);
		keys.add(key);
		const result = assessInlineFrame(frame);
		for (const reason of result.reasons)
			errors.push(key + ': ' + reason.code + ' — ' + reason.message);
	}
	for (const frame of frames) errors.push(...variantProblems(frame));
	for (const frame of frames) {
		if (framesFor(frame.source, frame.exampleId).length < 2)
			errors.push('Singleton interactive family: ' + frame.source + '/' + frame.exampleId);
	}
	return errors;
}
