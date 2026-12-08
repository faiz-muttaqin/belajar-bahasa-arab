/**
 * D-03 / D-04 / D-05 card "Tashrif dinamis": one verbal sentence whose verb form follows the
 * person (ḍamīr), the tense, the voice and the verb itself.
 *
 * The Arabic of the verb is a recorded cell of a Wiktionary conjugation table (see
 * verb-paradigms.ts). The nouns are the sample nouns of the G-06 pilot, each with a hand-written
 * nominative and accusative form. Nothing is derived from a lemma. Every choice that is not
 * available is returned with the reason the learner reads (grammar, agreement or meaning).
 */
import { publishedVocabulary } from '#lib/content/vocabulary.js';
import type { SurfaceEvidence } from './lexeme-forms.js';
import {
	evaluateAgentMeaning,
	evaluateCommandMeaning,
	evaluateObjectMeaning,
	evaluatePassivePerson,
	evaluateSubjectGender,
	nounSense,
	verbSense,
	validateSemanticRegistry
} from './semantic-constraints.js';
import {
	paradigmVerb,
	paradigmVerbs,
	personInfo,
	personKeys,
	resolveParadigmForm,
	tenseKeys,
	tenseLabels,
	validateParadigmRegistry,
	verbClassLabels,
	type ParadigmTense,
	type ParadigmVoice,
	type PersonKey
} from './verb-paradigms.js';

export type ParadigmSlot = 'verb' | 'agent' | 'object';
export type ParadigmAxis = 'verb' | 'voice' | 'tense' | 'person' | 'agent' | 'object';

export type ParadigmState = {
	verb: string;
	voice: ParadigmVoice;
	tense: ParadigmTense;
	person: PersonKey;
	/** Noun id of an explicit doer, or '' when the doer is the implicit pronoun. */
	agent: string;
	/** Noun id of the object (active) or of the nā’ib al-fā‘il (passive 3rd singular). */
	object: string;
};

export const initialParadigmState: ParadigmState = {
	verb: 'fiil-kataba',
	voice: 'active',
	tense: 'past',
	person: '3ms',
	agent: 'msa-talib',
	object: 'msa-risalah'
};

type Noun = { id: string; raf: string; nasb: string; gloss: string; sources: readonly string[] };

const vocabulary = [...publishedVocabulary('msa'), ...publishedVocabulary('harian')];
/** Nouns that are not vocabulary items need their own recorded source; there is no generic fallback. */
const extraNounSources: Readonly<Record<string, readonly string[]>> = {
	'curr-talibah': ['https://en.wiktionary.org/wiki/%D8%B7%D8%A7%D9%84%D8%A8%D8%A9']
};
const nounSources = (id: string): readonly string[] => {
	const found = vocabulary.find((item) => item.id === id)?.sources ?? extraNounSources[id];
	if (!found?.length) throw new Error('Noun without a recorded source: ' + id);
	return found;
};

const nounList: readonly Omit<Noun, 'sources'>[] = [
	{ id: 'msa-talib', raf: 'الطَّالِبُ', nasb: 'الطَّالِبَ', gloss: 'murid itu' },
	{ id: 'msa-ustadh', raf: 'الْأُسْتَاذُ', nasb: 'الْأُسْتَاذَ', gloss: 'guru itu' },
	{ id: 'msa-walad', raf: 'الْوَلَدُ', nasb: 'الْوَلَدَ', gloss: 'anak laki-laki itu' },
	{ id: 'curr-talibah', raf: 'الطَّالِبَةُ', nasb: 'الطَّالِبَةَ', gloss: 'siswi itu' },
	{ id: 'msa-risalah', raf: 'الرِّسَالَةُ', nasb: 'الرِّسَالَةَ', gloss: 'surat itu' },
	{ id: 'msa-kitab', raf: 'الْكِتَابُ', nasb: 'الْكِتَابَ', gloss: 'buku itu' },
	{ id: 'bab', raf: 'الْبَابُ', nasb: 'الْبَابَ', gloss: 'pintu itu' },
	{ id: 'msa-bayt', raf: 'الْبَيْتُ', nasb: 'الْبَيْتَ', gloss: 'rumah itu' },
	{ id: 'msa-madrasah', raf: 'الْمَدْرَسَةُ', nasb: 'الْمَدْرَسَةَ', gloss: 'sekolah itu' }
];

export const nouns: readonly Noun[] = nounList.map((noun) => ({
	...noun,
	sources: nounSources(noun.id)
}));

const nounById = (id: string) => nouns.find((noun) => noun.id === id);

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const isThirdSingular = (person: PersonKey) => person === '3ms' || person === '3fs';

// ---------------------------------------------------------------------------------------------
// Validation: first reason wins, so the learner sees one clear sentence per refusal.
// ---------------------------------------------------------------------------------------------

export type StateCheck = { valid: true } | { valid: false; reasons: readonly string[] };

export function validateParadigmState(state: ParadigmState): StateCheck {
	const reasons: string[] = [];
	const verb = paradigmVerb(state.verb);
	if (!verb || !verbSense(state.verb)) {
		return { valid: false, reasons: ['Fi‘il ini belum memiliki tabel tashrif tercatat.'] };
	}
	const form = resolveParadigmForm({
		verbId: state.verb,
		voice: state.voice,
		tense: state.tense,
		person: state.person
	});
	if (!form.ok) reasons.push(form.reason);
	if (state.tense === 'imperative') {
		const command = evaluateCommandMeaning(state.verb);
		reasons.push(...command.reasons.map((item) => item.message));
	}
	if (state.voice === 'active') {
		if (verb.transitive) {
			if (!nounById(state.object)) reasons.push('Objek belum dipilih.');
			else
				reasons.push(
					...evaluateObjectMeaning(state.verb, state.object).reasons.map((r) => r.message)
				);
		}
		if (state.agent) {
			if (state.tense === 'imperative' || !isThirdSingular(state.person)) {
				reasons.push(
					'Pelaku isim hanya dipakai dengan orang ketiga tunggal bentuk biasa; untuk bentuk lain pelaku berupa ḍamīr (tersirat atau bersambung pada fi‘il).'
				);
			} else {
				reasons.push(
					...evaluateSubjectGender(state.person, state.agent).reasons.map((r) => r.message)
				);
			}
			reasons.push(...evaluateAgentMeaning(state.verb, state.agent).reasons.map((r) => r.message));
			if (verb.transitive && state.agent === state.object)
				reasons.push('Pelaku dan objek tidak boleh kata yang sama pada contoh ini.');
		}
	} else {
		if (state.agent) {
			reasons.push('Kalimat pasif tidak menyebut fā‘il, jadi pelaku isim tidak dipakai.');
		}
		if (verb.transitive) {
			if (isThirdSingular(state.person)) {
				if (!nounById(state.object)) reasons.push('Nā’ib al-fā‘il belum dipilih.');
				else {
					reasons.push(
						...evaluateSubjectGender(state.person, state.object).reasons.map((r) => r.message)
					);
					reasons.push(
						...evaluateObjectMeaning(state.verb, state.object).reasons.map((r) => r.message)
					);
				}
			} else {
				reasons.push(
					...evaluatePassivePerson(state.verb, state.person).reasons.map((r) => r.message)
				);
			}
		}
	}
	const unique = [...new Set(reasons)];
	return unique.length ? { valid: false, reasons: unique } : { valid: true };
}

// ---------------------------------------------------------------------------------------------
// Changes: a patch is applied, dependent slots are re-chosen, and the result is checked.
// ---------------------------------------------------------------------------------------------

/** Axes that a patch on the key may NOT move; the others (nouns, person for nouns) may adapt. */
const protectedAxes: Readonly<Record<ParadigmAxis, readonly ParadigmAxis[]>> = {
	verb: ['voice', 'tense', 'person'],
	voice: ['verb', 'tense', 'person'],
	tense: ['verb', 'voice', 'person'],
	person: ['verb', 'voice', 'tense'],
	agent: ['verb', 'voice', 'tense', 'object'],
	object: ['verb', 'voice', 'tense']
};

export type ChangeResult =
	| { allowed: true; state: ParadigmState; notices: readonly string[] }
	| { allowed: false; reasons: readonly string[] };

const genderPerson = (id: string): PersonKey =>
	nounSense(id)?.gender === 'feminine' ? '3fs' : '3ms';

function firstValid(state: ParadigmState, slot: 'agent' | 'object'): string | undefined {
	const pool =
		slot === 'agent'
			? nouns.filter((noun) => nounSense(noun.id)?.traits.includes('animate'))
			: nouns;
	return pool.find((noun) => validateParadigmState({ ...state, [slot]: noun.id }).valid)?.id;
}

function adaptDependents(next: ParadigmState, key: ParadigmAxis, notices: string[]): ParadigmState {
	const state = { ...next };
	const verb = paradigmVerb(state.verb);
	if (!verb) return state;

	// Nouns that decide the person: an explicit doer (active) or nā’ib (passive 3rd singular).
	const passiveNoun = state.voice === 'passive' && isThirdSingular(state.person) && verb.transitive;
	if (key === 'agent' && state.agent && state.voice === 'active') {
		const person = genderPerson(state.agent);
		if (person !== state.person && isThirdSingular(state.person)) {
			state.person = person;
			notices.push(
				'Fi‘il mengikuti gender pelaku: ḍamīr diganti ke ' + personInfo[person].gloss + '.'
			);
		}
	}
	if (key === 'object' && passiveNoun) {
		const person = genderPerson(state.object);
		if (person !== state.person) {
			state.person = person;
			notices.push(
				'Fi‘il pasif mengikuti gender nā’ib al-fā‘il: ḍamīr diganti ke ' +
					personInfo[person].gloss +
					'.'
			);
		}
	}

	if (state.voice === 'passive' && state.agent) {
		state.agent = '';
		notices.push('Kalimat pasif tidak menyebut fā‘il, jadi pelaku isim dihapus.');
	}
	if (key === 'tense' && state.tense === 'imperative' && personInfo[state.person].person !== 2) {
		state.person = '2ms';
		notices.push('Amr hanya untuk orang kedua: ḍamīr diganti ke ' + personInfo['2ms'].gloss + '.');
	}
	if (state.voice === 'active' && state.agent && key !== 'agent') {
		if (state.tense === 'imperative' || !isThirdSingular(state.person)) {
			state.agent = '';
			notices.push(
				'Pelaku berupa ḍamīr (tersirat atau bersambung pada fi‘il), jadi pelaku isim dihapus.'
			);
		} else if (!agentFits(state)) {
			const replacement = firstValid(state, 'agent');
			if (replacement && replacement !== state.agent) {
				state.agent = replacement;
				notices.push('Pelaku isim diganti agar cocok dengan gender fi‘il dan makna kalimat.');
			}
		}
	}
	if (verb.transitive && key !== 'object' && !objectFits(state)) {
		const replacement = firstValid(state, 'object');
		if (replacement) {
			state.object = replacement;
			notices.push('Objek diganti otomatis agar cocok dengan fi‘il dan gender yang dipilih.');
		}
	}
	return state;
}

function agentFits(state: ParadigmState): boolean {
	return (
		evaluateSubjectGender(state.person, state.agent).allowed &&
		evaluateAgentMeaning(state.verb, state.agent).allowed &&
		(!paradigmVerb(state.verb)?.transitive || state.agent !== state.object)
	);
}

function objectFits(state: ParadigmState): boolean {
	if (!nounById(state.object)) return false;
	if (!evaluateObjectMeaning(state.verb, state.object).allowed) return false;
	if (state.voice === 'passive' && isThirdSingular(state.person))
		return evaluateSubjectGender(state.person, state.object).allowed;
	return state.agent !== state.object;
}

/** What would happen if the learner changed one axis. Never throws; refusal carries reasons. */
export function previewChange(
	state: ParadigmState,
	key: ParadigmAxis,
	value: string
): ChangeResult {
	const notices: string[] = [];
	const patched = { ...state, [key]: value } as ParadigmState;
	const before = validateParadigmState(patched);
	const adapted = adaptDependents(patched, key, notices);
	const after = validateParadigmState(adapted);
	if (!after.valid) {
		return { allowed: false, reasons: before.valid ? after.reasons : before.reasons };
	}
	const protectedNow =
		key === 'tense' && value === 'imperative'
			? protectedAxes.tense.filter((axis) => axis !== 'person')
			: protectedAxes[key];
	for (const axis of protectedNow) {
		if (adapted[axis] !== state[axis]) {
			return {
				allowed: false,
				reasons: before.valid ? ['Pilihan ini mengubah bagian lain contoh.'] : before.reasons
			};
		}
	}
	return { allowed: true, state: adapted, notices };
}

// ---------------------------------------------------------------------------------------------
// Options shown to the learner (every option appears; unavailable ones carry reasons).
// ---------------------------------------------------------------------------------------------

export type AxisOption = {
	value: string;
	label: string;
	allowed: boolean;
	reasons: readonly string[];
};

function optionFor(
	state: ParadigmState,
	key: ParadigmAxis,
	value: string,
	label: string
): AxisOption {
	const result = previewChange(state, key, value);
	return { value, label, allowed: result.allowed, reasons: result.allowed ? [] : result.reasons };
}

export const voiceLabels: Readonly<Record<ParadigmVoice, string>> = {
	active: 'Aktif · fā‘il isim atau ḍamīr',
	passive: 'Pasif · nā’ib al-fā‘il'
};

export function personOptions(state: ParadigmState): AxisOption[] {
	return personKeys.map((key) => optionFor(state, 'person', key, personInfo[key].label));
}
export function tenseOptions(state: ParadigmState): AxisOption[] {
	return tenseKeys.map((key) => optionFor(state, 'tense', key, tenseLabels[key]));
}
export function voiceOptions(state: ParadigmState): AxisOption[] {
	return (['active', 'passive'] as const).map((key) =>
		optionFor(state, 'voice', key, voiceLabels[key])
	);
}

export type SlotCandidate = {
	id: string;
	arabic: string;
	gloss: string;
	detail: string;
	allowed: boolean;
	reasons: readonly string[];
	evidence: SurfaceEvidence;
};

function nounEvidence(noun: Noun, kind: 'nominative' | 'accusative'): SurfaceEvidence {
	return {
		kind: 'curated-example',
		reviewStatus: 'draft',
		sourceUrls: noun.sources,
		note:
			'Bentuk ' +
			(kind === 'nominative' ? 'marfū‘' : 'manṣūb') +
			' tunggal ber-ال ditulis untuk contoh ini dari kata rujukan proyek. Masih menunggu tashih guru bahasa Arab.'
	};
}

export function slotCandidates(state: ParadigmState, slot: ParadigmSlot): SlotCandidate[] {
	if (slot === 'verb') {
		return paradigmVerbs.map((verb) => {
			const result = previewChange(state, 'verb', verb.id);
			return {
				id: verb.id,
				arabic: verb.lemma,
				gloss: verb.meaning,
				detail: verbClassLabels[verb.verbClass] + ' · bab ' + verb.bab,
				allowed: result.allowed,
				reasons: result.allowed ? [] : result.reasons,
				evidence: {
					kind: 'explicit-dictionary-form',
					reviewStatus: 'draft',
					sourceUrls: [verb.page],
					note: 'Tabel konjugasi Wiktionary revisi ' + verb.revid + '.'
				}
			};
		});
	}
	return nouns.map((noun) => {
		const result = previewChange(state, slot, noun.id);
		const asNasb = slot === 'object' && state.voice === 'active';
		return {
			id: noun.id,
			arabic: asNasb ? noun.nasb : noun.raf,
			gloss: noun.gloss,
			detail: asNasb ? 'Manṣūb sebagai objek' : 'Marfū‘',
			allowed: result.allowed,
			reasons: result.allowed ? [] : result.reasons,
			evidence: nounEvidence(noun, asNasb ? 'accusative' : 'nominative')
		};
	});
}

/** Extra action: name the doer as a noun (3rd singular active only), or return to the pronoun. */
export function agentToggle(state: ParadigmState): ChangeResult {
	if (state.agent) return previewChange(state, 'agent', '');
	const sameGender = (id: string) => nounSense(id)?.gender === personInfo[state.person].gender;
	const candidate = nouns
		.filter((noun) => nounSense(noun.id)?.traits.includes('animate'))
		.sort((a, b) => Number(sameGender(b.id)) - Number(sameGender(a.id)))
		.map((noun) => previewChange(state, 'agent', noun.id))
		.find((result) => result.allowed);
	if (candidate) return candidate;
	return {
		allowed: false,
		reasons: ['Pelaku isim hanya untuk orang ketiga tunggal dalam bentuk aktif biasa.']
	};
}

// ---------------------------------------------------------------------------------------------
// Composition.
// ---------------------------------------------------------------------------------------------

export type ParadigmToken = {
	slot: 'operator' | 'verb' | 'agent' | 'object';
	arabic: string;
	gloss: string;
	role: string;
	marker: string;
	/** The verb as the table records it, when the printed form takes a linking vowel. */
	tableForm?: string;
};

export type ParadigmExample = {
	tokens: readonly ParadigmToken[];
	translation: string;
	explanation: string;
	/** Surface evidence of every token, for audit and display. */
	evidence: readonly SurfaceEvidence[];
};

const tenseMarkers: Readonly<Record<ParadigmTense, { role: string; marker: string }>> = {
	past: { role: 'Fi‘il māḍī', marker: 'Māḍī · bentuk tetap' },
	present: { role: 'Fi‘il muḍāri‘', marker: 'Muḍāri‘ marfū‘' },
	jussive: { role: 'Fi‘il muḍāri‘', marker: 'Muḍāri‘ majzūm setelah لَمْ' },
	subjunctive: { role: 'Fi‘il muḍāri‘', marker: 'Muḍāri‘ manṣūb setelah لَنْ' },
	imperative: { role: 'Fi‘il amr', marker: 'Amr · bentuk perintah' }
};

const mabniPlace = {
	present: 'raf‘',
	jussive: 'jazm setelah لَمْ',
	subjunctive: 'naṣb setelah لَنْ'
} as const;

/** Feminine plural imperfects end in nūn an-niswah and do not change with the i‘rāb. */
function isFemininePluralImperfect(state: ParadigmState): boolean {
	return (
		(state.person === '3fp' || state.person === '2fp') &&
		(state.tense === 'present' || state.tense === 'jussive' || state.tense === 'subjunctive')
	);
}

/**
 * Is the doer pronoun hidden in the verb (mustatir) or written on it (muttaṣil)? Judged by
 * the person and the tense, not by the spelling of the cell.
 */
export function pronounKind(tense: ParadigmTense, person: PersonKey): 'hidden' | 'attached' {
	if (tense === 'past') return person === '3ms' || person === '3fs' ? 'hidden' : 'attached';
	if (tense === 'imperative') return person === '2ms' ? 'hidden' : 'attached';
	return ['3ms', '3fs', '2ms', '1s', '1p'].includes(person) ? 'hidden' : 'attached';
}

/**
 * Orthographic linking vowel before الْ (hamzat al-waṣl): a final sukūn takes kasra (ḍamma after
 * the plural mīm of تُمْ), and wāw jamā‘ah with sukūn takes ḍamma (بَنَوْا to بَنَوُا). This is a rule
 * of writing, applied to a recorded cell; a long ū (كَتَبُوا) is left as it is.
 */
export function connectBeforeArticle(text: string): string {
	if (text.endsWith('وْا')) return text.slice(0, -3) + 'وُا';
	if (!text.endsWith(sukun)) return text;
	const stem = text.slice(0, -1);
	return stem + (stem.endsWith('\u064F\u0645') ? '\u064F' : '\u0650');
}

const imperativeAudience = (gloss: string) => gloss.replace(/ \((lk|pr)\)/, ', $1');

function translate(
	state: ParadigmState,
	subject: string,
	object: string | undefined,
	gloss: string
): string {
	const tail = object ? ' ' + object : '';
	const verbPhrase = gloss + tail;
	switch (state.tense) {
		case 'past':
			return capitalize(subject) + ' telah ' + verbPhrase + '.';
		case 'present':
			return capitalize(subject) + ' ' + verbPhrase + ' (konteks nonlampau).';
		case 'jussive':
			return capitalize(subject) + ' tidak ' + verbPhrase + ' (pada waktu lampau).';
		case 'subjunctive':
			return capitalize(subject) + ' tidak akan ' + verbPhrase + '.';
		case 'imperative':
			return capitalize(verbPhrase) + '! (kepada ' + imperativeAudience(subject) + ')';
	}
}

function classNote(state: ParadigmState): string {
	const verb = paradigmVerb(state.verb)!;
	const cell = (voice: ParadigmVoice, tense: ParadigmTense, person: PersonKey) => {
		const result = resolveParadigmForm({ verbId: state.verb, voice, tense, person });
		return result.ok ? result.form.text : '';
	};
	const sample = (person: PersonKey) => cell('active', 'past', person);
	switch (verb.verbClass) {
		case 'sound':
			return 'Akar ṣaḥīḥ sālim: huruf akar tidak berubah di tabel tercatat.';
		case 'hamzated':
			return (
				'Akar berhamzah di akhir (mahmūz al-lām): ejaan hamzah pada tiap bentuk (misalnya ' +
				sample('3ms') +
				', ' +
				sample('3mp') +
				') dicatat apa adanya dari tabel.'
			);
		case 'hollow':
			return state.voice === 'passive'
				? 'Pada fi‘il ini (ajwaf), bentuk pasif tercatat: māḍī ' +
						cell('passive', 'past', '3ms') +
						', muḍāri‘ ' +
						cell('passive', 'present', '3ms') +
						', dan bentuk dengan huruf ‘illat gugur (' +
						cell('passive', 'past', '1s') +
						', لَمْ ' +
						cell('passive', 'jussive', '3ms') +
						'); ikuti bentuk tercatat.'
				: 'Pada fi‘il ini (ajwaf), huruf ‘illat tengah tampil sebagai alif (' +
						sample('3ms') +
						'), sebagai huruf mad pada muḍāri‘ (' +
						cell('active', 'present', '3ms') +
						') atau gugur (' +
						sample('1s') +
						', لَمْ ' +
						cell('active', 'jussive', '3ms') +
						'), sehingga bentuknya tidak mengikuti pola ṣaḥīḥ; ikuti bentuk tercatat.';
		case 'defective':
			return (
				'Pada fi‘il ini (nāqiṣ), huruf ‘illat akhir berubah menurut ḍamīr (tercatat ' +
				sample('3ms') +
				', ' +
				sample('3mp') +
				' dan ' +
				sample('1s') +
				'), sehingga bentuknya tidak mengikuti pola ṣaḥīḥ; ikuti bentuk tercatat.' +
				(state.tense === 'jussive' && pronounKind('jussive', state.person) === 'hidden'
					? ' Pada bentuk tanpa ḍamīr bersambung (هُوَ, هِيَ, أَنْتَ, أَنَا, نَحْنُ), tanda jazm adalah gugurnya huruf ‘illat akhir (لَمْ ' +
						cell(state.voice, 'jussive', state.person) +
						'), bukan sukūn.'
					: '') +
				(state.tense === 'jussive' &&
				pronounKind('jussive', state.person) === 'attached' &&
				!isFemininePluralImperfect(state)
					? ' Pada bentuk dengan ḍamīr bersambung, jazm ditandai gugurnya nūn.'
					: '') +
				(state.tense === 'jussive' && isFemininePluralImperfect(state)
					? ' Bentuk ini mabnī: nūn an-niswah tidak gugur, sehingga sama dengan bentuk marfū‘-nya.'
					: '') +
				(state.tense === 'subjunctive' &&
				state.voice === 'passive' &&
				pronounKind('subjunctive', state.person) === 'hidden'
					? ' لَنْ ' +
						cell('passive', 'subjunctive', state.person) +
						' tampak sama dengan marfū‘ karena fatḥah pada alif maqṣūrah tidak tampak (fatḥah muqaddarah).'
					: '') +
				(state.tense === 'imperative'
					? ' Amr ' +
						cell('active', 'imperative', '2ms') +
						' dibentuk dengan gugurnya huruf ‘illat akhir; kasrah-nya asli, bukan harakat penghubung.'
					: '')
			);
		case 'assimilated':
			return (
				'Pada fi‘il ini (mithāl), huruf ‘illat awal (و) gugur pada muḍāri‘ aktif dan amr (tercatat ' +
				cell('active', 'present', '3ms') +
				' dan ' +
				cell('active', 'imperative', '2ms') +
				'), tetapi tetap ada pada pasif (' +
				cell('passive', 'present', '3ms') +
				'). Tidak semua fi‘il mithāl begitu (misalnya وَجِلَ tetap يَوْجَلُ; fi‘il itu tidak ada di tabel ini).' +
				(state.voice === 'passive' && state.tense === 'present' && state.person === '3ms'
					? ' ' +
						cell('passive', 'present', '3ms') +
						' juga lazim berarti “ada” atau “terdapat”, di samping “ditemukan”.'
					: '')
			);
	}
}

const sukun = '\u0652';

export function composeParadigmExample(state: ParadigmState): ParadigmExample {
	const check = validateParadigmState(state);
	if (!check.valid) throw new Error('Invalid paradigm state: ' + check.reasons.join(' '));
	const verb = paradigmVerb(state.verb)!;
	const form = resolveParadigmForm({
		verbId: state.verb,
		voice: state.voice,
		tense: state.tense,
		person: state.person
	});
	if (!form.ok) throw new Error(form.reason);
	const info = personInfo[state.person];
	const marker = tenseMarkers[state.tense];
	const passive = state.voice === 'passive';
	const evidence: SurfaceEvidence[] = [form.form.evidence];
	const tokens: ParadigmToken[] = [];

	if (state.tense === 'jussive' || state.tense === 'subjunctive') {
		tokens.push({
			slot: 'operator',
			arabic: state.tense === 'jussive' ? 'لَمْ' : 'لَنْ',
			gloss: state.tense === 'jussive' ? 'tidak (lampau)' : 'tidak akan',
			role: 'Harf ' + (state.tense === 'jussive' ? 'jazm' : 'naṣb'),
			marker: state.tense === 'jussive' ? 'Menjazmkan muḍāri‘' : 'Menashabkan muḍāri‘'
		});
	}

	const explicitNoun = state.agent
		? nounById(state.agent)
		: passive && isThirdSingular(state.person) && verb.transitive
			? nounById(state.object)
			: undefined;
	const implicit = !explicitNoun;
	const verbGloss =
		state.tense === 'imperative'
			? (verb.gloss.imperative ?? verb.gloss.active)
			: passive
				? (verb.gloss.passive ?? verb.gloss.active)
				: verb.gloss.active;
	tokens.push({
		slot: 'verb',
		arabic: form.form.text,
		gloss: verbGloss,
		role: (passive ? 'Pasif · ' : '') + marker.role,
		marker:
			(isFemininePluralImperfect(state)
				? 'Muḍāri‘ mabnī (nūn an-niswah), bentuk tidak berubah menurut i‘rāb; fī maḥall ' +
					mabniPlace[state.tense as 'present' | 'jussive' | 'subjunctive']
				: marker.marker) +
			' · ' +
			(implicit
				? (passive ? 'nā’ib al-fā‘il berupa ḍamīr ' : 'pelaku berupa ḍamīr ') +
					(pronounKind(state.tense, state.person) === 'hidden'
						? info.pronoun + ' = ' + info.gloss + ', tersirat di dalam fi‘il'
						: 'bersambung pada fi‘il, setara ' + info.pronoun + ' = ' + info.gloss)
				: 'mengikuti gender ' + (info.gender === 'feminine' ? 'muannats' : 'mudzakkar'))
	});

	let object: string | undefined;
	if (!passive && state.agent) {
		const agent = nounById(state.agent)!;
		evidence.push(nounEvidence(agent, 'nominative'));
		tokens.push({
			slot: 'agent',
			arabic: agent.raf,
			gloss: agent.gloss,
			role: 'Fā‘il',
			marker: 'Rafa‘ · ḍamma'
		});
	}
	if (passive && explicitNoun) {
		evidence.push(nounEvidence(explicitNoun, 'nominative'));
		tokens.push({
			slot: 'object',
			arabic: explicitNoun.raf,
			gloss: explicitNoun.gloss,
			role: 'Nā’ib al-fā‘il',
			marker: 'Rafa‘ · ḍamma'
		});
	}
	if (!passive && verb.transitive) {
		const noun = nounById(state.object)!;
		evidence.push(nounEvidence(noun, 'accusative'));
		object = noun.gloss;
		tokens.push({
			slot: 'object',
			arabic: noun.nasb,
			gloss: noun.gloss,
			role: 'Maf‘ūl bih',
			marker: 'Naṣb · fatḥa'
		});
	}

	const subject = passive
		? (explicitNoun?.gloss ?? info.gloss)
		: (nounById(state.agent)?.gloss ?? info.gloss);
	const translation = translate(state, subject, object, verbGloss);

	// Linking vowel: the verb is printed as it is written in connected, vocalised text.
	const verbToken = tokens.find((token) => token.slot === 'verb')!;
	const next = tokens[tokens.indexOf(verbToken) + 1];
	let tableForm: string | undefined;
	if (next && next.arabic.startsWith('ال')) {
		const connected = connectBeforeArticle(verbToken.arabic);
		if (connected !== verbToken.arabic) {
			tableForm = verbToken.arabic;
			verbToken.arabic = connected;
			verbToken.tableForm = tableForm;
		}
	}

	return {
		tokens,
		translation,
		explanation:
			(isFemininePluralImperfect(state)
				? 'Muḍāri‘ mabnī ‘alā as-sukūn (fī maḥall ' +
					mabniPlace[state.tense as 'present' | 'jussive' | 'subjunctive'] +
					')'
				: tenseLabels[state.tense]) +
			(passive ? ', bentuk pasif' : ', bentuk aktif') +
			(implicit
				? ' untuk ' + info.pronoun + ' = ' + info.gloss + '. '
				: ' orang ketiga tunggal ' +
					(info.gender === 'feminine' ? 'muannats' : 'mudzakkar') +
					', mengikuti isim yang disebut sesudahnya. ') +
			classNote(state) +
			(tableForm
				? ' Sebelum الْ, bentuk tabel ' +
					tableForm +
					' ditulis dengan harakat penghubung: ' +
					verbToken.arabic +
					' (ḍamma pada mīm jamak dan wāw jamā‘ah, selain itu kasra).'
				: ' Bentuk fi‘il disalin dari tabel yang tercatat.'),
		evidence
	};
}

/** Registry checks for unit tests. */
export function validateParadigmCardRegistry(): string[] {
	const errors = [...validateParadigmRegistry(), ...validateSemanticRegistry()];
	for (const noun of nouns) {
		if (!nounSense(noun.id)) errors.push('Noun without semantic sense: ' + noun.id);
		if (!noun.sources.length) errors.push('Noun without source: ' + noun.id);
	}
	const initial = validateParadigmState(initialParadigmState);
	if (!initial.valid) errors.push('Initial state invalid: ' + initial.reasons.join(' '));
	return errors;
}
