/**
 * D-03 (extension): recorded Form I paradigms for all pronouns, weak roots and the passive.
 *
 * Every Arabic surface comes from a cell of the English Wiktionary conjugation table of the
 * verb (data/wiktionary/verb-paradigms.json, built by scripts/build-verb-paradigms.py). This
 * module only reads those cells. It does not conjugate, does not change a final vowel and does
 * not infer a missing cell: a form that the table does not show is reported as unavailable,
 * with a reason the learner can read. Everything stays `draft` (ADR-004 D-9).
 */
import data from '../../../../data/wiktionary/verb-paradigms.json';
import type {
	Gender,
	GrammaticalNumber,
	LexemeRecord,
	MorphFeatures,
	SurfaceEvidence,
	WordSurface
} from './lexeme-forms.js';

export type PersonKey =
	| '1s'
	| '2ms'
	| '2fs'
	| '3ms'
	| '3fs'
	| '1p'
	| '2d'
	| '3md'
	| '3fd'
	| '2mp'
	| '2fp'
	| '3mp'
	| '3fp';
export type ParadigmTense = 'past' | 'present' | 'subjunctive' | 'jussive' | 'imperative';
export type ParadigmVoice = 'active' | 'passive';
export type VerbClass = 'sound' | 'hamzated' | 'hollow' | 'defective' | 'assimilated';

export const personKeys = [
	'3ms',
	'3fs',
	'3md',
	'3fd',
	'3mp',
	'3fp',
	'2ms',
	'2fs',
	'2d',
	'2mp',
	'2fp',
	'1s',
	'1p'
] as const satisfies readonly PersonKey[];

export const tenseKeys = [
	'past',
	'present',
	'jussive',
	'subjunctive',
	'imperative'
] as const satisfies readonly ParadigmTense[];

export type PersonInfo = {
	person: 1 | 2 | 3;
	number: GrammaticalNumber;
	gender?: Gender;
	/** The independent pronoun, which stays implicit in the verbal sentence. */
	pronoun: string;
	/** Indonesian subject for the translation. */
	gloss: string;
	label: string;
};

export const personInfo: Readonly<Record<PersonKey, PersonInfo>> = {
	'3ms': {
		person: 3,
		number: 'singular',
		gender: 'masculine',
		pronoun: 'هُوَ',
		gloss: 'dia (lk)',
		label: 'هُوَ · dia laki-laki'
	},
	'3fs': {
		person: 3,
		number: 'singular',
		gender: 'feminine',
		pronoun: 'هِيَ',
		gloss: 'dia (pr)',
		label: 'هِيَ · dia perempuan'
	},
	'3md': {
		person: 3,
		number: 'dual',
		gender: 'masculine',
		pronoun: 'هُمَا',
		gloss: 'mereka berdua (lk)',
		label: 'هُمَا · mereka berdua (lk)'
	},
	'3fd': {
		person: 3,
		number: 'dual',
		gender: 'feminine',
		pronoun: 'هُمَا',
		gloss: 'mereka berdua (pr)',
		label: 'هُمَا · mereka berdua (pr)'
	},
	'3mp': {
		person: 3,
		number: 'plural',
		gender: 'masculine',
		pronoun: 'هُمْ',
		gloss: 'mereka (lk)',
		label: 'هُمْ · mereka laki-laki'
	},
	'3fp': {
		person: 3,
		number: 'plural',
		gender: 'feminine',
		pronoun: 'هُنَّ',
		gloss: 'mereka (pr)',
		label: 'هُنَّ · mereka perempuan'
	},
	'2ms': {
		person: 2,
		number: 'singular',
		gender: 'masculine',
		pronoun: 'أَنْتَ',
		gloss: 'kamu (lk)',
		label: 'أَنْتَ · kamu laki-laki'
	},
	'2fs': {
		person: 2,
		number: 'singular',
		gender: 'feminine',
		pronoun: 'أَنْتِ',
		gloss: 'kamu (pr)',
		label: 'أَنْتِ · kamu perempuan'
	},
	'2d': {
		person: 2,
		number: 'dual',
		pronoun: 'أَنْتُمَا',
		gloss: 'kalian berdua',
		label: 'أَنْتُمَا · kalian berdua'
	},
	'2mp': {
		person: 2,
		number: 'plural',
		gender: 'masculine',
		pronoun: 'أَنْتُمْ',
		gloss: 'kalian (lk)',
		label: 'أَنْتُمْ · kalian laki-laki'
	},
	'2fp': {
		person: 2,
		number: 'plural',
		gender: 'feminine',
		pronoun: 'أَنْتُنَّ',
		gloss: 'kalian (pr)',
		label: 'أَنْتُنَّ · kalian perempuan'
	},
	'1s': { person: 1, number: 'singular', pronoun: 'أَنَا', gloss: 'aku', label: 'أَنَا · aku' },
	'1p': {
		person: 1,
		number: 'plural',
		pronoun: 'نَحْنُ',
		gloss: 'kami / kita',
		label: 'نَحْنُ · kami / kita'
	}
};

type RawCells = Partial<Record<PersonKey, string[]>>;
type RawVerb = {
	id: string;
	lemma: string;
	root: string;
	verbClass: VerbClass;
	page: string;
	revid: number;
	active: Partial<Record<ParadigmTense, RawCells>>;
	passive: Partial<Record<ParadigmTense, RawCells>>;
};
const raw = data as unknown as {
	retrievedOn: string;
	license: string;
	verbs: RawVerb[];
};

/** Teaching metadata written by the author. The Arabic stays in the data file. */
type VerbMeta = {
	/** Indonesian dictionary-style meaning for the lexeme. */
	meaning: string;
	/** Indonesian verb for the sentence translation, per voice or mood. */
	gloss: { active: string; passive?: string; imperative?: string };
	transitive: boolean;
	/** Form I group (1 to 6) from the project's wazan table; checked against the data in tests. */
	bab: number;
};

const verbMeta: Readonly<Record<string, VerbMeta>> = {
	'fiil-kataba': {
		meaning: 'menulis',
		gloss: { active: 'menulis', passive: 'ditulis', imperative: 'tulislah' },
		transitive: true,
		bab: 1
	},
	'fiil-qaraa': {
		meaning: 'membaca',
		gloss: { active: 'membaca', passive: 'dibaca', imperative: 'bacalah' },
		transitive: true,
		bab: 3
	},
	'fiil-fataha': {
		meaning: 'membuka',
		gloss: { active: 'membuka', passive: 'dibuka', imperative: 'bukalah' },
		transitive: true,
		bab: 3
	},
	'wikt-baa': {
		meaning: 'menjual',
		gloss: { active: 'menjual', passive: 'dijual', imperative: 'juallah' },
		transitive: true,
		bab: 2
	},
	'wikt-bana': {
		meaning: 'membangun',
		gloss: { active: 'membangun', passive: 'dibangun', imperative: 'dirikanlah' },
		transitive: true,
		bab: 2
	},
	'wikt-wajada': {
		meaning: 'menemukan',
		gloss: { active: 'menemukan', passive: 'ditemukan', imperative: 'temukanlah' },
		transitive: true,
		bab: 2
	},
	'wikt-jalasa': {
		meaning: 'duduk',
		gloss: { active: 'duduk', imperative: 'duduklah' },
		transitive: false,
		bab: 2
	},
	'wikt-ghaba': {
		meaning: 'absen',
		gloss: { active: 'absen' },
		transitive: false,
		bab: 2
	}
};

export type ParadigmVerb = {
	id: string;
	lemma: string;
	root: string;
	verbClass: VerbClass;
	meaning: string;
	gloss: VerbMeta['gloss'];
	transitive: boolean;
	bab: number;
	page: string;
	revid: number;
};

export const verbClassLabels: Readonly<Record<VerbClass, string>> = {
	sound: 'ṣaḥīḥ sālim (akar sehat)',
	hamzated: 'mahmūz al-lām (ṣaḥīḥ berhamzah di akhir akar)',
	hollow: 'mu‘tal ajwaf (huruf ‘illat di tengah)',
	defective: 'mu‘tal nāqiṣ (huruf ‘illat di akhir)',
	assimilated: 'mu‘tal mithāl (huruf ‘illat di awal)'
};

export const paradigmVerbs: readonly ParadigmVerb[] = raw.verbs.map((verb) => {
	const meta = verbMeta[verb.id];
	if (!meta) throw new Error('Missing teaching metadata for paradigm verb: ' + verb.id);
	return {
		id: verb.id,
		lemma: verb.lemma,
		root: verb.root,
		verbClass: verb.verbClass,
		meaning: meta.meaning,
		gloss: meta.gloss,
		transitive: meta.transitive,
		bab: meta.bab,
		page: verb.page,
		revid: verb.revid
	};
});

export const paradigmRetrievedOn = raw.retrievedOn;

const rawById = new Map(raw.verbs.map((verb) => [verb.id, verb]));

export function paradigmVerb(verbId: string): ParadigmVerb | undefined {
	return paradigmVerbs.find((verb) => verb.id === verbId);
}

export type FormQuery = {
	verbId: string;
	voice: ParadigmVoice;
	tense: ParadigmTense;
	person: PersonKey;
};

export type FormGapCode =
	| 'unknown-verb'
	| 'passive-intransitive'
	| 'imperative-person'
	| 'imperative-passive'
	| 'unrecorded-form';

export type FormResult =
	| { ok: true; form: WordSurface; verb: ParadigmVerb }
	| { ok: false; code: FormGapCode; reason: string };

export const tenseLabels: Readonly<Record<ParadigmTense, string>> = {
	past: 'Māḍī · lampau',
	present: 'Muḍāri‘ marfū‘ · nonlampau',
	jussive: 'لَمْ + majzūm · tidak (lampau)',
	subjunctive: 'لَنْ + manṣūb · tidak akan',
	imperative: 'Amr · perintah'
};

function featuresFor(voice: ParadigmVoice, tense: ParadigmTense, person: PersonKey): MorphFeatures {
	const info = personInfo[person];
	const base: MorphFeatures = {
		voice,
		person: info.person,
		number: info.number,
		...(info.gender ? { gender: info.gender } : {})
	};
	if (tense === 'past') return { ...base, aspect: 'perfect' };
	if (tense === 'imperative') return { ...base, aspect: 'imperative' };
	return {
		...base,
		aspect: 'imperfect',
		mood: tense === 'present' ? 'indicative' : tense === 'jussive' ? 'jussive' : 'subjunctive'
	};
}

function evidenceFor(verb: ParadigmVerb): SurfaceEvidence {
	return {
		kind: 'explicit-dictionary-form',
		reviewStatus: 'draft',
		sourceUrls: [verb.page],
		note:
			'Sel tabel konjugasi Wiktionary (revisi ' +
			verb.revid +
			', diambil ' +
			paradigmRetrievedOn +
			'), bukan hasil konjugator proyek. Masih menunggu tashih guru bahasa Arab.'
	};
}

/**
 * The single entry point for a recorded form. Unavailable combinations come back with a
 * reason in Indonesian: that text is shown to the learner as the rejection reason (D-04).
 */
export function resolveParadigmForm(query: FormQuery): FormResult {
	const { verbId, voice, tense, person } = query;
	const verb = paradigmVerb(verbId);
	const source = rawById.get(verbId);
	if (!verb || !source) {
		return {
			ok: false,
			code: 'unknown-verb',
			reason: 'Fi‘il ini belum memiliki tabel tashrif tercatat, jadi bentuknya tidak dibuat.'
		};
	}
	if (voice === 'passive' && !verb.transitive) {
		return {
			ok: false,
			code: 'passive-intransitive',
			reason:
				'Fi‘il lāzim (intransitif) tidak memiliki objek yang dapat naik menjadi nā’ib al-fā‘il, jadi pasif tidak ditawarkan di kartu ini.'
		};
	}
	if (tense === 'imperative' && voice === 'passive') {
		return {
			ok: false,
			code: 'imperative-passive',
			reason: 'Tabel tercatat tidak memuat amr pasif; perintah hanya untuk bentuk aktif.'
		};
	}
	if (tense === 'imperative' && personInfo[person].person !== 2) {
		return {
			ok: false,
			code: 'imperative-person',
			reason:
				'Fi‘il amr hanya ada untuk orang kedua (أَنْتَ, أَنْتِ, أَنْتُمَا, أَنْتُمْ, أَنْتُنَّ). Perintah untuk orang lain memakai لِـ + muḍāri‘ majzūm, yang belum dicakup di kartu ini.'
		};
	}
	const cells = source[voice][tense]?.[person];
	if (!cells || cells.length !== 1 || !cells[0]) {
		return {
			ok: false,
			code: 'unrecorded-form',
			reason:
				cells && cells.length > 1
					? 'Tabel mencatat lebih dari satu bentuk untuk sel ini; pilihan belum dikurasi.'
					: 'Tabel tercatat tidak memuat bentuk ini, jadi tidak dibuat dari kaidah.'
		};
	}
	return {
		ok: true,
		verb,
		form: {
			id: ['paradigm', verbId, voice, tense, person].join(':'),
			text: cells[0],
			features: featuresFor(voice, tense, person),
			evidence: evidenceFor(verb)
		}
	};
}

/** D-02 adapter: a lexeme whose forms are the recorded paradigm cells, with person features. */
export function lexemeFromParadigm(verbId: string): LexemeRecord | undefined {
	const verb = paradigmVerb(verbId);
	if (!verb) return undefined;
	const lemmaEvidence: SurfaceEvidence = {
		kind: 'dictionary-lemma',
		reviewStatus: 'draft',
		sourceUrls: [verb.page],
		note: 'Lema dari halaman Wiktionary; kelas akar dan bab dicatat penulis dan diuji terhadap data.'
	};
	const forms: WordSurface[] = [
		{ id: 'lemma', text: verb.lemma, features: {}, evidence: lemmaEvidence }
	];
	for (const voice of ['active', 'passive'] as const) {
		for (const tense of tenseKeys) {
			for (const person of personKeys) {
				const result = resolveParadigmForm({ verbId, voice, tense, person });
				if (result.ok) forms.push(result.form);
			}
		}
	}
	return {
		id: verb.id,
		wordClass: 'verb',
		lemma: verb.lemma,
		meaning: verb.meaning,
		register: 'msa',
		lexicon: 'paradigm',
		root: verb.root,
		bab: verb.bab,
		wazan: verb.bab,
		lemmaEvidence,
		forms,
		valency: { kind: 'unknown' }
	};
}

/** Every combination the data covers, for tests and the audit table. */
export function recordedFormCount(verbId: string): number {
	const lexeme = lexemeFromParadigm(verbId);
	return lexeme ? lexeme.forms.length - 1 : 0;
}

/** Letters and marks only (U+0621 to U+0652, U+0670): no Latin text, digits or spaces in a cell. */
function isArabicCell(text: string): boolean {
	return (
		text.length > 0 &&
		[...text].every((char) => {
			const code = char.codePointAt(0)!;
			return (code >= 0x621 && code <= 0x652) || code === 0x670;
		})
	);
}

/**
 * Integrity of the registry against the data file. A mismatch is a data error, not a rule
 * to be repaired in code.
 */
export function validateParadigmRegistry(): string[] {
	const errors: string[] = [];
	const ids = new Set<string>();
	for (const verb of raw.verbs) {
		if (ids.has(verb.id)) errors.push('Duplicate paradigm verb: ' + verb.id);
		ids.add(verb.id);
		if (!verbMeta[verb.id]) errors.push('Missing teaching metadata: ' + verb.id);
		if (!verb.page.startsWith('https://en.wiktionary.org/wiki/'))
			errors.push('Bad page: ' + verb.id);
		if (!Number.isSafeInteger(verb.revid) || verb.revid <= 0)
			errors.push('Bad revision: ' + verb.id);
		const meta = verbMeta[verb.id];
		for (const voice of ['active', 'passive'] as const) {
			if (voice === 'passive' && meta && !meta.transitive && Object.keys(verb.passive).length)
				errors.push('Passive recorded for an intransitive verb: ' + verb.id);
			for (const tense of tenseKeys) {
				const cells = verb[voice][tense];
				if (!cells) {
					if (voice === 'active' || meta?.transitive)
						if (!(voice === 'passive' && tense === 'imperative'))
							errors.push('Missing tense: ' + verb.id + '/' + voice + '/' + tense);
					continue;
				}
				const expected = tense === 'imperative' ? 5 : 13;
				if (Object.keys(cells).length !== expected)
					errors.push('Incomplete tense: ' + verb.id + '/' + voice + '/' + tense);
				for (const [person, forms] of Object.entries(cells)) {
					if (forms.length !== 1 || !isArabicCell(forms[0] ?? ''))
						errors.push('Bad cell: ' + [verb.id, voice, tense, person].join('/'));
				}
			}
		}
		if (verb.active.past?.['3ms']?.[0] !== verb.lemma)
			errors.push('Lemma differs from active 3ms past: ' + verb.id);
	}
	for (const id of Object.keys(verbMeta)) {
		if (!ids.has(id)) errors.push('Metadata without data: ' + id);
	}
	return errors;
}
