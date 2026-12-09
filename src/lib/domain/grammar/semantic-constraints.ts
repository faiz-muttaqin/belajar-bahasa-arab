/**
 * D-04 (extension): meaning checks with a reason the learner can read.
 *
 * Grammar can accept a sentence that no one would say (a school that is written, a letter that
 * is built). This module states WHY a pairing is refused, from a small set of traits written
 * by the author per noun and per verb sense. A trait is a teaching judgement for the sample
 * sentences of this site: a pair that is not listed means "not curated", not "impossible".
 * Every trait set is `draft` until the one end-to-end review (ADR-004 D-9).
 */
import { paradigmVerb, personInfo, type PersonKey } from './verb-paradigms.js';

export type NounTrait =
	'animate' | 'writable' | 'readable' | 'openable' | 'sellable' | 'buildable' | 'findable';

export type NounSense = {
	id: string;
	gender: 'masculine' | 'feminine';
	gloss: string;
	traits: readonly NounTrait[];
};

/** What a verb needs from its object (or, in the passive, from the one who undergoes it). */
export type VerbSense = {
	verbId: string;
	objectTrait?: NounTrait;
	/** Phrase for the reason text, for example "dapat dibangun". */
	objectNeeds?: string;
	/** True when a person (not only a thing) may undergo the action, so a pronoun may be the nā’ib. */
	animatePatient?: boolean;
	/** False when a command with this verb makes no sense without special context. */
	commandable: boolean;
};

export const nounSenses: readonly NounSense[] = [
	{
		id: 'msa-risalah',
		gender: 'feminine',
		gloss: 'surat',
		traits: ['writable', 'readable', 'openable', 'findable']
	},
	{ id: 'curr-muallim', gender: 'masculine', gloss: 'guru', traits: ['animate', 'findable'] },
	{ id: 'curr-haris', gender: 'masculine', gloss: 'penjaga', traits: ['animate', 'findable'] },
	{
		id: 'curr-dars',
		gender: 'masculine',
		gloss: 'pelajaran',
		traits: ['writable', 'readable', 'findable']
	},
	{
		id: 'msa-kitab',
		gender: 'masculine',
		gloss: 'buku',
		traits: ['writable', 'readable', 'openable', 'sellable', 'findable']
	},
	{ id: 'bab', gender: 'masculine', gloss: 'pintu', traits: ['openable', 'sellable', 'findable'] },
	{
		id: 'msa-bayt',
		gender: 'masculine',
		gloss: 'rumah',
		traits: ['buildable', 'sellable', 'openable', 'findable']
	},
	{
		id: 'msa-madrasah',
		gender: 'feminine',
		gloss: 'sekolah',
		traits: ['buildable', 'sellable', 'openable', 'findable']
	},
	{ id: 'msa-talib', gender: 'masculine', gloss: 'murid', traits: ['animate', 'findable'] },
	{ id: 'msa-ustadh', gender: 'masculine', gloss: 'guru', traits: ['animate', 'findable'] },
	{
		id: 'msa-walad',
		gender: 'masculine',
		gloss: 'anak laki-laki',
		traits: ['animate', 'findable']
	},
	{ id: 'curr-talibah', gender: 'feminine', gloss: 'siswi', traits: ['animate', 'findable'] }
];

export const verbSenses: readonly VerbSense[] = [
	{
		verbId: 'fiil-kataba',
		objectTrait: 'writable',
		objectNeeds: 'dapat ditulis (surat atau buku)',
		commandable: true
	},
	{
		verbId: 'fiil-qaraa',
		objectTrait: 'readable',
		objectNeeds: 'dapat dibaca (surat atau buku)',
		commandable: true
	},
	{
		verbId: 'fiil-fataha',
		objectTrait: 'openable',
		objectNeeds: 'dapat dibuka (pintu, buku, surat, rumah atau sekolah)',
		commandable: true
	},
	{
		verbId: 'wikt-baa',
		objectTrait: 'sellable',
		objectNeeds: 'dapat dijual (pintu, buku, rumah atau sekolah)',
		commandable: true
	},
	{
		verbId: 'wikt-bana',
		objectTrait: 'buildable',
		objectNeeds: 'dapat dibangun (rumah atau sekolah)',
		commandable: true
	},
	{
		verbId: 'wikt-wajada',
		objectTrait: 'findable',
		objectNeeds: 'dapat ditemukan',
		animatePatient: true,
		commandable: true
	},
	{ verbId: 'wikt-jalasa', commandable: true },
	{ verbId: 'wikt-ghaba', commandable: false }
];

export type SemanticCode =
	| 'semantic-object'
	| 'semantic-agent'
	| 'semantic-passive-person'
	| 'semantic-imperative'
	| 'semantic-no-object'
	| 'agreement-gender';

export type SemanticReason = { code: SemanticCode; message: string };
export type SemanticResult = { allowed: boolean; reasons: readonly SemanticReason[] };

const ok: SemanticResult = { allowed: true, reasons: [] };
const refuse = (code: SemanticCode, message: string): SemanticResult => ({
	allowed: false,
	reasons: [{ code, message }]
});

export function nounSense(id: string): NounSense | undefined {
	return nounSenses.find((item) => item.id === id);
}

export function verbSense(verbId: string): VerbSense | undefined {
	return verbSenses.find((item) => item.verbId === verbId);
}

const verbName = (verbId: string) => paradigmVerb(verbId)?.lemma ?? verbId;

/** Object of an active transitive verb, or the nā’ib al-fā’il of its passive. */
export function evaluateObjectMeaning(verbId: string, objectId: string): SemanticResult {
	const sense = verbSense(verbId);
	const noun = nounSense(objectId);
	if (!sense || !noun) {
		return refuse('semantic-object', 'Makna pasangan ini belum dikurasi, jadi tidak ditawarkan.');
	}
	if (!sense.objectTrait) {
		return refuse(
			'semantic-no-object',
			'Fi‘il ' + verbName(verbId) + ' lāzim (intransitif): ia tidak diikuti objek langsung.'
		);
	}
	if (!noun.traits.includes(sense.objectTrait)) {
		return refuse(
			'semantic-object',
			'Pada contoh ini fi‘il ' +
				verbName(verbId) +
				' dipasangkan dengan objek yang ' +
				sense.objectNeeds +
				'; ' +
				noun.gloss +
				' belum dikurasi untuk itu.'
		);
	}
	return ok;
}

/** The doer must be a person; things do not write, sell or sit in these sample sentences. */
export function evaluateAgentMeaning(verbId: string, agentId: string): SemanticResult {
	const noun = nounSense(agentId);
	if (!verbSense(verbId) || !noun) {
		return refuse('semantic-agent', 'Makna pelaku ini belum dikurasi, jadi tidak ditawarkan.');
	}
	if (!noun.traits.includes('animate')) {
		return refuse(
			'semantic-agent',
			'Pelaku fi‘il ' +
				verbName(verbId) +
				' pada contoh ini harus orang; ' +
				noun.gloss +
				' bukan orang.'
		);
	}
	return ok;
}

/**
 * Passive with a pronoun as the nā’ib (every person except the explicit 3rd singular): the
 * pronoun stands for a person, so the verb must be one that can happen to a person.
 */
export function evaluatePassivePerson(verbId: string, person: PersonKey): SemanticResult {
	const sense = verbSense(verbId);
	if (!sense) return refuse('semantic-passive-person', 'Fi‘il ini belum dikurasi untuk pasif.');
	if (person === '3ms' || person === '3fs') return ok;
	if (sense.animatePatient) return ok;
	const info = personInfo[person];
	const passive = paradigmVerb(verbId)?.gloss.passive ?? 'pasif';
	if (info.person === 3) {
		return refuse(
			'semantic-passive-person',
			'Bentuk pasif untuk ' +
				info.gloss +
				' sah bila nā’ib al-fā‘il-nya ḍamīr yang merujuk kepada isim yang sudah disebut sebelumnya. Pada contoh ini nā’ib al-fā‘il selalu isim tunggal sesudah fi‘il, sehingga fi‘il tetap tunggal; bentuk ini belum dikurasi.'
		);
	}
	return refuse(
		'semantic-passive-person',
		'Pasif untuk ' +
			info.gloss +
			' berarti yang bersangkutan sendiri yang mengalami fi‘il ' +
			verbName(verbId) +
			' (' +
			passive +
			'); makna itu tidak lazim, jadi tidak ditawarkan.'
	);
}

export function evaluateCommandMeaning(verbId: string): SemanticResult {
	const sense = verbSense(verbId);
	if (!sense) return refuse('semantic-imperative', 'Fi‘il ini belum dikurasi untuk perintah.');
	if (!sense.commandable) {
		return refuse(
			'semantic-imperative',
			'Perintah dengan fi‘il ' +
				verbName(verbId) +
				' (' +
				(paradigmVerb(verbId)?.gloss.active ?? '') +
				') tidak lazim tanpa konteks khusus, jadi tidak ditawarkan.'
		);
	}
	return ok;
}

/** The 3rd singular verb must match the gender of the explicit subject (fā‘il or nā’ib). */
export function evaluateSubjectGender(person: PersonKey, nounId: string): SemanticResult {
	const noun = nounSense(nounId);
	const info = personInfo[person];
	if (!noun || info.person !== 3 || info.number !== 'singular') {
		return refuse('agreement-gender', 'Isim hanya disebut bersama fi‘il orang ketiga tunggal.');
	}
	if (noun.gender === info.gender) return ok;
	const person_ = noun.traits.includes('animate');
	if (!person_ && noun.gender === 'feminine') {
		return refuse(
			'agreement-gender',
			'Pada contoh ini fi‘il dibuat muannats mengikuti ' +
				noun.gloss +
				' (bentuk yang lazim untuk isim muannats); fi‘il mudzakkar untuk isim ini belum dikurasi.'
		);
	}
	return refuse(
		'agreement-gender',
		'Fi‘il untuk ' +
			info.gloss +
			' tidak cocok dengan ' +
			noun.gloss +
			' yang ' +
			(noun.gender === 'feminine' ? 'muannats' : 'mudzakkar') +
			'; fi‘il mengikuti gender isim.'
	);
}

/** Registry integrity used by unit tests. */
export function validateSemanticRegistry(): string[] {
	const errors: string[] = [];
	const ids = new Set<string>();
	for (const noun of nounSenses) {
		if (ids.has(noun.id)) errors.push('Duplicate noun sense: ' + noun.id);
		ids.add(noun.id);
		if (!noun.traits.length) errors.push('Noun without traits: ' + noun.id);
	}
	for (const sense of verbSenses) {
		const verb = paradigmVerb(sense.verbId);
		if (!verb) errors.push('Verb sense without paradigm: ' + sense.verbId);
		else if (verb.transitive !== Boolean(sense.objectTrait))
			errors.push('Transitivity differs from object trait: ' + sense.verbId);
		if (sense.objectTrait && !sense.objectNeeds)
			errors.push('Missing reason text: ' + sense.verbId);
	}
	return errors;
}
