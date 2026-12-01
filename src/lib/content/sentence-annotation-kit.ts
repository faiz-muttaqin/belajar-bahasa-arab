/**
 * Builders and source constants shared by the G-04 annotation files (issue #17):
 * sentence-annotations.ts (the original 18 cards) and sentence-annotations-extra.ts (38 new cards).
 *
 * Arabic text, glosses and translations are read from the example, so an annotation cannot drift
 * from the page it explains. The Indonesian analysis is original teaching text; the cited sources
 * justify terms and rules, not the sentences. Everything stays `draft` (ADR-004 D-9).
 */
import {
	ajurrumiyyah,
	analysis,
	limitNotes,
	qatr,
	sentence,
	tandaFiil,
	tandaIsimTanwin,
	withArticle
} from './annotation-builders.js';
import type { SentenceRuleId } from './sentence-rules.js';
import { allSentenceRules } from './sentence-rules-extended.js';
import type {
	AnnotatedSentence,
	AnnotatedToken,
	AnnotationSource,
	FinalVowel,
	RelationType,
	RoleId,
	RuleLink,
	TokenSegment
} from '#lib/domain/grammar/annotation.js';
import type { IrabCase } from './phrase-rules.js';

export type Spec = Omit<AnnotatedToken, 'id' | 'text' | 'gloss'>;
export type SpecInput = Spec | ((text: string) => Spec);
export type Relation = {
	type: RelationType;
	from: readonly [number, ...number[]];
	to: readonly [number, ...number[]];
	reason: string;
};

function exampleOf(ruleId: SentenceRuleId, exampleId: string) {
	const example = allSentenceRules
		.find((rule) => rule.id === ruleId)
		?.examples.find((item) => item.id === exampleId);
	if (!example) throw new Error(`Missing sentence example ${ruleId}/${exampleId}`);
	return example;
}

// ---------------------------------------------------------------------------------------------
// Sources (chapter level). The chapter titles of Al-Ājurrūmiyyah were read on the Wikisource page;
// Qaṭr an-Nadā has no chapter pages, so its passages are named by their opening words.
// ---------------------------------------------------------------------------------------------
export const ajSources = {
	awamil: ajurrumiyyah('Bāb al-‘awāmil ad-dākhilah ‘alā l-mubtada’ wa-l-khabar'),
	la: ajurrumiyyah('Bāb lā'),
	afal: ajurrumiyyah('Bāb al-af‘āl: nawāṣib dan jawāzim'),
	tamyiz: ajurrumiyyah('Bāb at-tamyīz'),
	zann: ajurrumiyyah('Bāb ظَنَنْتُ wa akhawātuhā')
};
export const qatrIn = (locator: string): AnnotationSource => ({ ...qatr.types, locator });
export const qatrSources = {
	tamyiz: qatrIn('Bāb at-tamyīz: contoh كَمْ عَبْدًا مَلَكْتَ (kam istifhāmiyyah)'),
	mubtada: qatrIn('Bāb “al-mubtada’ wa-l-khabar marfū‘ān”: khabar jumlah dan taqdīm al-khabar'),
	nawasikh: qatrIn('Bāb “an-nawāsikh li-ḥukm al-mubtada’ wa-l-khabar thalāthat anwā‘”'),
	fail: qatrIn('Bāb “al-fā‘il marfū‘”: tanda dual dan jamak tidak melekat pada fi‘il')
};
export const madinahLesson = (lesson: number, title: string): AnnotationSource => ({
	label: `Madinah Arabic · ${title}`,
	url: `https://madinaharabic.com/free-content/grammar/lesson-${lesson}/part-1`,
	locator: `Grammar Lesson ${lesson}: ${title} (judul pelajaran; nomor bagian tidak dicek)`
});
export const md = {
	proAgent: madinahLesson(65, 'The pro agent'),
	nominal: madinahLesson(58, 'The nominal sentence'),
	kana: madinahLesson(59, 'kāna and its sisters'),
	inna: madinahLesson(60, 'Annuller particles (inna and its sisters)'),
	la: madinahLesson(61, 'lā of generic negation'),
	negative: madinahLesson(31, 'Verb in the Affirmative and the Negative Form'),
	declension: madinahLesson(36, 'Declension of the Present Verb'),
	passive: madinahLesson(34, 'Active and Passive Voice'),
	doer: madinahLesson(64, 'The doer'),
	direct: madinahLesson(66, 'The direct object'),
	transitive: madinahLesson(33, 'Transitive and Intransitive Verbs'),
	twoObjects: madinahLesson(63, 'Transitive verbs over two objects (ẓanna and its sisters)'),
	q1: madinahLesson(41, 'Interrogative (questioning) Articles (1 of 3)'),
	q2: madinahLesson(42, 'Interrogative Words (2 of 3)'),
	q3: madinahLesson(43, 'Interrogative Words (3 of 3)'),
	gender: madinahLesson(30, 'Masculinity and Feminization of Verb')
};

const link = (hash: SentenceRuleId, label: string): RuleLink => ({
	label,
	path: 'kaidah/kalimat/',
	hash
});
export const links = {
	nominal: link('nominal', 'Kaidah jumlah ismiyyah dan bentuk khabar'),
	verbal: link('verbal', 'Kaidah jumlah fi‘liyyah'),
	passive: link('passive', 'Kaidah aktif dan pasif'),
	negation: link('negation', 'Kaidah negasi dan perubahan akhir muḍāri‘'),
	nawasikh: link('nawasikh', 'Kaidah kāna dan inna'),
	questions: link('questions', 'Kaidah kalimat tanya dengan hal'),
	kana: link('kana-sisters', 'Kaidah saudara kāna'),
	inna: link('inna-sisters', 'Kaidah saudara inna'),
	negNominal: link('negation-nominal', 'Kaidah negasi kalimat nominal'),
	laJins: link('la-jins', 'Kaidah lā nāfiyah li-l-jins'),
	laNahy: link('la-nahiyah', 'Kaidah lā nāhiyah'),
	hamzah: link('hamzah', 'Kaidah pertanyaan dengan hamzah'),
	ismQ: link('ism-istifham', 'Kaidah kata tanya berupa isim'),
	khabar: link('khabar-types', 'Kaidah bentuk khabar dan khabar yang mendahului'),
	two: link('two-objects', 'Kaidah fi‘il dengan dua objek'),
	agree: link('agreement-plural', 'Kaidah fi‘il dan pelaku jamak')
};

// ---------------------------------------------------------------------------------------------
// Token builders
// ---------------------------------------------------------------------------------------------
export const vowel = (sign: string, kase: IrabCase, reason: string): FinalVowel => ({
	sign,
	case: kase,
	reason
});

export const tandaIsimArticle = 'Diawali الْـ, salah satu tanda isim menurut Al-Ājurrūmiyyah.';
export const tandaFiilMudhari =
	'Fi‘il muḍāri‘: dapat didahului سَ atau سَوْفَ, keduanya tanda fi‘il menurut Al-Ājurrūmiyyah.';
export const tandaHarf =
	'Harf: tidak menerima tanda isim maupun tanda fi‘il (Al-Ājurrūmiyyah, pembuka). Maknanya baru muncul bersama kata lain.';
export const tandaLaysa =
	'Fi‘il jāmid yang menerima tā’ ta’nīth sākinah (لَيْسَتْ), salah satu tanda fi‘il menurut Al-Ājurrūmiyyah.';
export const tandaMabniIsim = (sample: string) =>
	`Dapat didahului harf jarr (misalnya ${sample}), salah satu tanda isim.`;
export const tandaQuestionIsim =
	'Kata tanya yang digolongkan isim (isim istifhām) oleh Madinah Arabic. Al-Ājurrūmiyyah tidak membahas kata tanya, jadi tanda isimnya tidak diperiksa di sini.';
export const mabniNote = (place: string) =>
	`Mabnī: bentuk akhirnya tetap dan tidak berubah oleh kedudukannya, jadi ia tidak membawa tanda i‘rab. Kedudukannya dinyatakan menurut tempat: di tempat ${place} (maḥall).`;

export function noun(o: {
	role: RoleId;
	also?: readonly RoleId[];
	partOf?: RoleId;
	reason: string;
	vowel?: FinalVowel;
	stem?: string;
	wc?: string;
	note?: string;
	segments?: readonly TokenSegment[];
}): SpecInput {
	return (text) => {
		const article = text.startsWith('ال');
		return {
			wordClass: 'isim',
			wordClassReason: o.wc ?? (article ? tandaIsimArticle : tandaIsimTanwin),
			role: o.role,
			...(o.also ? { alsoRoles: o.also } : {}),
			...(o.partOf ? { partOf: o.partOf } : {}),
			roleReason: o.reason,
			...(o.vowel ? { finalVowel: o.vowel } : {}),
			...(o.segments
				? { segments: o.segments }
				: article && o.stem
					? { segments: withArticle(text, o.stem) }
					: {}),
			...(o.note ? { note: o.note } : {})
		};
	};
}

/** A word whose form never changes (pronoun, demonstrative, question word): no case sign. */
export function fixedIsim(o: {
	role: RoleId;
	also?: readonly RoleId[];
	partOf?: RoleId;
	reason: string;
	wc: string;
	place?: string;
	/** Replaces the standard mabnī note when the place of the word is explained differently. */
	note?: string;
	segments?: readonly TokenSegment[];
}): Spec {
	return {
		wordClass: 'isim',
		wordClassReason: o.wc,
		role: o.role,
		...(o.also ? { alsoRoles: o.also } : {}),
		...(o.partOf ? { partOf: o.partOf } : {}),
		roleReason: o.reason,
		...(o.segments ? { segments: o.segments } : {}),
		note: o.note ?? mabniNote(o.place ?? 'tertentu')
	};
}

export function fiil(
	reason: string,
	o: {
		role?: RoleId;
		also?: readonly RoleId[];
		partOf?: RoleId;
		wc?: string;
		segments?: readonly TokenSegment[];
		note?: string;
	} = {}
): Spec {
	return {
		wordClass: 'fiil',
		wordClassReason: o.wc ?? tandaFiil,
		role: o.role ?? 'fiil',
		...(o.also ? { alsoRoles: o.also } : {}),
		...(o.partOf ? { partOf: o.partOf } : {}),
		roleReason: reason,
		...(o.segments ? { segments: o.segments } : {}),
		...(o.note ? { note: o.note } : {})
	};
}

export function harf(
	role: RoleId,
	reason: string,
	o: { also?: readonly RoleId[]; partOf?: RoleId; wc?: string } = {}
): Spec {
	return {
		wordClass: 'harf',
		wordClassReason: o.wc ?? tandaHarf,
		role,
		...(o.also ? { alsoRoles: o.also } : {}),
		...(o.partOf ? { partOf: o.partOf } : {}),
		roleReason: reason
	};
}

export const harfJar = (partOf?: RoleId): Spec =>
	harf('harf-jar', 'Harf jarr: membuat isim sesudahnya majrūr.', {
		wc: 'Salah satu harf jarr yang disebut Al-Ājurrūmiyyah. Bentuknya tetap dan tidak punya tanda isim atau fi‘il.',
		...(partOf ? { partOf } : {})
	});

export const majrur = (stem: string, partOf?: RoleId): SpecInput =>
	noun({
		role: 'majrur',
		...(partOf ? { partOf } : {}),
		reason: 'Isim yang dijarrkan oleh harf jarr sebelumnya.',
		vowel: vowel('kasrah', 'jarr', 'Majrūr berstatus jarr, tandanya kasrah.'),
		stem
	});

export const mubtada = (topic: string, stem: string): SpecInput =>
	noun({
		role: 'mubtada',
		reason: `Topik kalimat nominal: kalimat memberi kabar tentang ${topic}.`,
		vowel: vowel('ḍammah', 'raf', 'Mubtada’ berstatus rafa‘, tandanya ḍammah.'),
		stem
	});

export const khabarTanwin = (reason: string, stem = ''): SpecInput =>
	noun({
		role: 'khabar',
		reason,
		vowel: vowel('tanwīn ḍammah', 'raf', 'Khabar berstatus rafa‘; di sini ia bertanwin ḍammah.'),
		stem
	});

export const faail = (stem: string, reason = 'Pelaku perbuatan (fā‘il).'): SpecInput =>
	noun({
		role: 'fail',
		reason,
		vowel: vowel('ḍammah', 'raf', 'Fā‘il berstatus rafa‘, tandanya ḍammah.'),
		stem
	});

export const mafulBih = (stem: string, extra = '', partOf?: RoleId): SpecInput =>
	noun({
		role: 'maful-bih',
		...(partOf ? { partOf } : {}),
		reason: `Objek langsung: yang dikenai perbuatan.${extra}`,
		vowel: vowel('fatḥah', 'nasb', 'Maf‘ūl bih berstatus naṣb, tandanya fatḥah.'),
		stem
	});

export const rel = (
	type: RelationType,
	from: Relation['from'],
	to: Relation['to'],
	reason: string
): Relation => ({ type, from, to, reason });

export function annotate(input: {
	id: string;
	rule: SentenceRuleId;
	example: string;
	/** Other examples with exactly the same Arabic, glosses and translation. */
	also?: readonly { rule: SentenceRuleId; example: string }[];
	sources: readonly [AnnotationSource, ...AnnotationSource[]];
	notes?: readonly string[];
	links: readonly RuleLink[];
	tokens: readonly SpecInput[];
	relations: readonly Relation[];
}): AnnotatedSentence {
	const example = exampleOf(input.rule, input.example);
	if (example.tokens.length !== input.tokens.length)
		throw new Error(
			`${input.id}: ${input.tokens.length} specs for ${example.tokens.length} tokens`
		);
	return sentence({
		id: input.id,
		unit: 'sentence',
		origins: [
			{ kind: 'sentence-rule', ruleId: input.rule, exampleId: input.example },
			...(input.also ?? []).map((other) => ({
				kind: 'sentence-rule' as const,
				ruleId: other.rule,
				exampleId: other.example
			}))
		],
		translation: example.translation,
		analysis: analysis(input.sources, ...(input.notes ?? [])),
		ruleLinks: input.links,
		tokens: example.tokens.map((token, index) => {
			const spec = input.tokens[index]!;
			return {
				text: token.arabic,
				gloss: token.gloss,
				...(typeof spec === 'function' ? spec(token.arabic) : spec)
			};
		}),
		relations: input.relations
	});
}

export const khabarAgreementNote = limitNotes.khabarAgreement;
export const pluralNote =
	' Al-Ājurrūmiyyah (Bāb al-fā‘il) hanya memberi contoh fi‘il tunggal dengan fā‘il jamak (قَامَ الزَّيْدُونَ) dan fā‘il ḍamīr (ضَرَبُوا، ضَرَبْتُ) tanpa merumuskan kaidahnya; rumusannya dari Qaṭr an-Nadā (Bāb al-fā‘il).';
export const syibhNote =
	' Al-Ājurrūmiyyah (Bāb al-mubtada’ wa-l-khabar) menyebut jār–majrūr dan ẓarf sebagai khabar ghayr mufrad; Qaṭr an-Nadā menerangkan bahwa keduanya bergantung pada مُسْتَقِرٌّ atau اسْتَقَرَّ yang dihapus. Di sini dipakai penyebutan yang pertama.';
export const mabniQuestionNote =
	' Al-Ājurrūmiyyah tidak membahas kata mabnī; Qaṭr an-Nadā membahasnya pada bagian pembuka, tetapi rincian tiap kata tanya tidak diperiksa di sini. Label tempat (maḥall) rafa‘ atau naṣb berasal dari penjelasan nahwu umum yang tidak dikutip dari sumber di atas.';
