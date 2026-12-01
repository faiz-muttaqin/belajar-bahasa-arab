/**
 * G-05 follow-up (issue #18): fail-closed validators for the eight clause cards that had no
 * curated alternative: nominal jawāb with فَـ, sebab with لِأَنَّ and بِسَبَبِ, kontras with لَكِنَّ,
 * ḥāl mufrad, istitsnā’ positif and tamyīz bilangan.
 *
 * Same contract as sentence-clause-constraints.ts: each function checks relations on slots whose
 * features the curator declared; nothing is parsed from a spelling or generated; a missing
 * feature is never treated as compatible; a pairing that is not listed means "not curated for
 * this example", not "ungrammatical". The particles and the one pronoun suffix each template
 * accepts are listed by their exact spelling, so an unrecorded form is refused.
 */
import {
	agreeGender,
	evaluateCaseMarker,
	evaluateClitic,
	evaluateNominalAdjective,
	evaluateVerbalFrame,
	noun,
	reason,
	verbBasics,
	type FrameReason,
	type FrameSlot,
	type VerbValency
} from './sentence-clause-constraints.js';

const nfc = (text: string) => text.normalize('NFC');

function particle(slot: FrameSlot | undefined, expected: string, label: string): FrameReason[] {
	return slot && slot.wordClass === 'particle' && nfc(slot.text) === nfc(expected)
		? []
		: [
				reason(
					'unsupported-particle',
					label + ' memerlukan ' + expected + ' sebagai token terpisah.'
				)
			];
}

/** A khabar or ḥāl adjective: its gender and number are recorded and it is indefinite. */
function indefiniteAdjective(slot: FrameSlot | undefined, label: string): FrameReason[] {
	if (!slot || slot.wordClass !== 'adjective')
		return [reason('word-class', label + ' harus berupa kata sifat.')];
	const reasons: FrameReason[] = [];
	if (slot.features.definiteness !== 'indefinite')
		reasons.push(reason('feature-mismatch', label + ' harus nakirah.'));
	for (const key of ['gender', 'number'] as const)
		if (slot.features[key] === undefined)
			reasons.push(reason('missing-feature', label + ': ' + key + ' belum dicatat.'));
	return reasons;
}

/** Fi‘l asy-syarṭ: muḍāri‘ majzūm, only second-person masculine singular is curated. */
function conditionVerb(slot: FrameSlot | undefined, label: string): FrameReason[] {
	if (!slot || slot.wordClass !== 'verb')
		return [reason('word-class', label + ' memerlukan kata kerja.')];
	const f = slot.features;
	const reasons: FrameReason[] = [];
	if (f.aspect !== 'imperfect' || f.mood !== 'jussive' || f.voice !== 'active')
		reasons.push(reason('particle-mood', label + ' harus muḍāri‘ majzūm.'));
	if (f.person !== 2 || f.gender !== 'masculine' || f.number !== 'singular')
		reasons.push(
			reason('verb-person', label + ': hanya orang kedua maskulin tunggal yang dikurasi.')
		);
	reasons.push(...evaluateCaseMarker(slot));
	return reasons;
}

/**
 * إِنْ + fi‘l asy-syarṭ + jawāb berupa jumlah ismiyyah yang diawali فَـ (فَأَنْتَ + khabar).
 * The jawāb has no jazm sign because it is not a verb; its khabar is marfū‘.
 */
export function evaluateConditionNominal(input: {
	particle: FrameSlot | undefined;
	condition: FrameSlot | undefined;
	joined: FrameSlot | undefined;
	khabar: FrameSlot | undefined;
}): FrameReason[] {
	const { joined, khabar } = input;
	const reasons = [
		...particle(input.particle, 'إِنْ', 'Syarat jazm'),
		...conditionVerb(input.condition, 'Fi‘l asy-syarṭ'),
		...evaluateClitic(joined)
	];
	if (joined) {
		if (joined.clitic !== 'فَ')
			reasons.push(
				reason('clitic-token', 'Jawāb nominal dihubungkan dengan فَـ, bukan huruf lain.')
			);
		if (nfc(joined.text) !== nfc('فَأَنْتَ'))
			reasons.push(
				reason(
					'unrecorded-form',
					'Hanya فَأَنْتَ yang tercatat sebagai mubtada’ jawāb; ḍamīr lain belum tercatat.'
				)
			);
		const f = joined.features;
		if (f.person !== 2 || f.gender !== 'masculine' || f.number !== 'singular')
			reasons.push(
				reason('verb-person', 'Mubtada’ jawāb hanya orang kedua maskulin tunggal yang dikurasi.')
			);
		if (f.case !== undefined || joined.marker)
			reasons.push(
				reason('case-marker', 'Ḍamīr mabnī tidak diberi kasus atau penanda akhir pada kartu.')
			);
	}
	reasons.push(...indefiniteAdjective(khabar, 'Khabar jawāb'));
	if (khabar) {
		if (khabar.features.case !== 'raf')
			reasons.push(reason('feature-mismatch', 'Khabar jawāb harus marfū‘.'));
		const f = khabar.features;
		if (f.gender !== 'masculine' || f.number !== 'singular')
			reasons.push(
				reason('verb-agreement', 'Khabar harus maskulin tunggal agar sesuai dengan أَنْتَ.')
			);
		reasons.push(...evaluateCaseMarker(khabar));
	}
	return reasons;
}

/**
 * Kalimat nominal + harf nāsikh (لِأَنَّ atau لَكِنَّ) + ism manṣūb + khabar marfū‘.
 * `operatorText` is the only operator this template accepts.
 */
export function evaluateNasikhClause(input: {
	operatorText: string;
	subject: FrameSlot | undefined;
	predicate: FrameSlot | undefined;
	operator: FrameSlot | undefined;
	ism: FrameSlot | undefined;
	khabar: FrameSlot | undefined;
}): FrameReason[] {
	const reasons = [
		...evaluateNominalAdjective({ subject: input.subject, predicate: input.predicate }),
		...particle(input.operator, input.operatorText, 'Klausa kedua'),
		...evaluateNominalAdjective({
			subject: input.ism,
			predicate: input.khabar,
			subjectCase: 'nasb',
			predicateCase: 'raf'
		}).map((item) =>
			item.code === 'feature-mismatch' && /i‘rab|case/u.test(item.message)
				? reason('nasikh-case', item.message)
				: item
		)
	];
	if (input.subject && input.ism && input.subject.id === input.ism.id)
		reasons.push(
			reason('template-shape', 'Klausa kedua harus membahas isim lain daripada klausa pertama.')
		);
	return reasons;
}

/** Kalimat nominal + لَكِنَّهُ (ism berupa ḍamīr yang menempel) + khabar marfū‘. */
export function evaluateContrastPronoun(input: {
	subject: FrameSlot | undefined;
	predicate: FrameSlot | undefined;
	operator: FrameSlot | undefined;
	khabar: FrameSlot | undefined;
}): FrameReason[] {
	const { subject, khabar } = input;
	const reasons = [
		...evaluateNominalAdjective({ subject, predicate: input.predicate }),
		...particle(input.operator, 'لَكِنَّهُ', 'Klausa kedua')
	];
	if (
		subject &&
		(subject.features.gender !== 'masculine' || subject.features.number !== 'singular')
	)
		reasons.push(
			reason(
				'unrecorded-form',
				'Ḍamīr untuk mubtada’ feminin atau jamak (ـهَا, ـهُمْ) belum tercatat; hanya ـهُ untuk maskulin tunggal.'
			)
		);
	reasons.push(...indefiniteAdjective(khabar, 'Khabar لَكِنَّ'));
	if (khabar) {
		if (khabar.features.case !== 'raf')
			reasons.push(reason('nasikh-case', 'Khabar harf nāsikh harus marfū‘.'));
		if (khabar.features.gender !== 'masculine' || khabar.features.number !== 'singular')
			reasons.push(
				reason('verb-agreement', 'Khabar harus maskulin tunggal agar sesuai dengan ـهُ.')
			);
		reasons.push(...evaluateCaseMarker(khabar));
	}
	return reasons;
}

/** Fi‘il lazim + fā‘il + بِسَبَبِ + muḍāf ilaih majrūr. */
export function evaluateReasonPrepositional(input: {
	verb: FrameSlot | undefined;
	agent: FrameSlot | undefined;
	cause: FrameSlot | undefined;
	complement: FrameSlot | undefined;
	valency: VerbValency | undefined;
}): FrameReason[] {
	const { cause, complement } = input;
	const reasons = evaluateVerbalFrame({
		verb: input.verb,
		agent: input.agent,
		valency: input.valency
	});
	if (!cause || nfc(cause.text) !== nfc('بِسَبَبِ'))
		reasons.push(
			reason('unsupported-particle', 'Frasa sebab memerlukan بِسَبَبِ sebagai token terpisah.')
		);
	else {
		if (cause.features.case !== 'jarr')
			reasons.push(reason('feature-mismatch', 'بِسَبَبِ majrūr karena بِـ yang menempel padanya.'));
		reasons.push(...evaluateCaseMarker(cause));
	}
	reasons.push(...noun(complement, 'jarr', 'Muḍāf ilaih'));
	if (complement) reasons.push(...evaluateCaseMarker(complement));
	return reasons;
}

/** Fi‘il lazim + fā‘il ma‘rifah + ḥāl mufrad nakirah manṣūb yang sesuai jenisnya dengan fā‘il. */
export function evaluateHalMufrad(input: {
	verb: FrameSlot | undefined;
	agent: FrameSlot | undefined;
	hal: FrameSlot | undefined;
	valency: VerbValency | undefined;
}): FrameReason[] {
	const { agent, hal } = input;
	const reasons = evaluateVerbalFrame({ verb: input.verb, agent, valency: input.valency });
	reasons.push(...indefiniteAdjective(hal, 'Ḥāl'));
	if (hal) {
		if (hal.features.case !== 'nasb')
			reasons.push(reason('feature-mismatch', 'Ḥāl mufrad harus manṣūb.'));
		if (hal.marker !== 'tanwin fatḥ')
			reasons.push(reason('case-marker', 'Ḥāl nakirah pada contoh ini ditandai tanwin fatḥ.'));
		reasons.push(...evaluateCaseMarker(hal));
		if (agent) {
			if (
				!agent.features.gender ||
				!hal.features.gender ||
				agent.features.gender !== hal.features.gender
			)
				reasons.push(
					reason('feature-mismatch', 'Ḥāl harus sama jenisnya dengan ṣāḥib al-ḥāl (fā‘il).')
				);
			if (agent.features.number !== 'singular' || hal.features.number !== 'singular')
				reasons.push(reason('feature-mismatch', 'Ḥāl dan ṣāḥib al-ḥāl tunggal pada contoh ini.'));
		}
	}
	return reasons;
}

/**
 * Istitsnā’ dari kalimat positif lengkap: fi‘il lazim + fā‘il jamak + إِلَّا + mustatsnā manṣūb.
 * The mustatsnā must be a member of the group named by the fā‘il (same lexeme, singular).
 */
export function evaluateIstitsnaPositive(input: {
	verb: FrameSlot | undefined;
	agent: FrameSlot | undefined;
	particle: FrameSlot | undefined;
	mustatsna: FrameSlot | undefined;
	valency: VerbValency | undefined;
}): FrameReason[] {
	const { agent, mustatsna } = input;
	const reasons = evaluateVerbalFrame({ verb: input.verb, agent, valency: input.valency });
	if (agent && agent.features.number !== 'plural')
		reasons.push(
			reason(
				'template-shape',
				'Kelompok yang dikecualikan dari harus berupa jamak pada contoh ini.'
			)
		);
	reasons.push(...particle(input.particle, 'إِلَّا', 'Pengecualian'));
	reasons.push(...noun(mustatsna, 'nasb', 'Mustatsnā', { definite: false }));
	if (mustatsna) {
		if (mustatsna.features.definiteness !== 'indefinite')
			reasons.push(reason('feature-mismatch', 'Mustatsnā nakirah pada contoh ini (tanwin fatḥ).'));
		if (mustatsna.features.number !== 'singular')
			reasons.push(reason('feature-mismatch', 'Mustatsnā pada contoh ini tunggal.'));
		reasons.push(...evaluateCaseMarker(mustatsna));
		if (agent && agent.id !== mustatsna.id)
			reasons.push(
				reason(
					'unlisted-collocation',
					'Mustatsnā harus anggota kelompok yang disebut fā‘il. Pasangan ini belum dikurasi; ini tidak berarti salah.'
				)
			);
	}
	return reasons;
}

/** Bilangan dengan tamyīz, curated by the exact spelling and range. */
const curatedNumbers: Readonly<Record<string, { text: string; range: '11–99' }>> = {
	'curr-ishrun': { text: nfc('عِشْرِينَ'), range: '11–99' }
};

/**
 * Fi‘il muta‘addi + bilangan 11–99 (manṣūb sebagai maf‘ūl bih) + tamyīz tunggal manṣūb.
 * Either a first-person verb with no written agent (اشْتَرَيْتُ) or a third-person verb with a
 * fā‘il. Other ranges are refused: 3–10 and 100 ke atas follow other rules and are not curated.
 */
export function evaluateNumberTamyiz(input: {
	verb: FrameSlot | undefined;
	agent: FrameSlot | undefined;
	number: FrameSlot | undefined;
	tamyiz: FrameSlot | undefined;
	valency: VerbValency | undefined;
}): FrameReason[] {
	const { verb, agent, number, tamyiz, valency } = input;
	const reasons = verbBasics(verb, {
		aspects: ['perfect'],
		voice: 'active',
		person: agent ? 3 : 1
	});
	if (agent) {
		reasons.push(...noun(agent, 'raf', 'Fā‘il'));
		if (verb) {
			reasons.push(...agreeGender(verb, agent, 'fā‘il'));
			if (verb.features.number !== 'singular')
				reasons.push(reason('verb-agreement', 'Fi‘il tetap tunggal di depan fā‘il.'));
		}
		reasons.push(...evaluateCaseMarker(agent));
	}
	if (!valency) reasons.push(reason('valency', 'Valensi fi‘il ini belum dikurasi.'));
	else if (valency.kind !== 'transitive')
		reasons.push(reason('valency', 'Bilangan dengan tamyīz memerlukan fi‘il muta‘addi.'));
	else if (tamyiz && !valency.objectIds.includes(tamyiz.id))
		reasons.push(
			reason(
				'unlisted-collocation',
				'Pasangan fi‘il dan benda yang dihitung ini belum dikurasi. Ini tidak berarti susunannya salah.'
			)
		);
	const curated = number ? curatedNumbers[number.id] : undefined;
	if (!number || !curated || curated.range !== '11–99' || nfc(number.text) !== curated.text)
		reasons.push(
			reason(
				'unrecorded-form',
				'Hanya bilangan 11–99 yang tercatat (عِشْرِينَ); 3–10 dan 100 ke atas memakai kaidah lain.'
			)
		);
	if (number) {
		if (number.features.case !== 'nasb')
			reasons.push(reason('feature-mismatch', 'Bilangan sebagai maf‘ūl bih harus manṣūb.'));
		if (number.marker !== 'yā’')
			reasons.push(reason('case-marker', 'Bilangan puluhan manṣūb ditandai yā’.'));
		reasons.push(...evaluateCaseMarker(number));
	}
	reasons.push(...noun(tamyiz, 'nasb', 'Tamyīz', { definite: false }));
	if (tamyiz) {
		if (tamyiz.features.definiteness !== 'indefinite')
			reasons.push(reason('feature-mismatch', 'Tamyīz harus nakirah.'));
		if (tamyiz.features.number !== 'singular')
			reasons.push(reason('feature-mismatch', 'Tamyīz bilangan 11–99 berbentuk tunggal.'));
		if (tamyiz.marker !== 'tanwin fatḥ')
			reasons.push(reason('case-marker', 'Tamyīz nakirah ditandai tanwin fatḥ.'));
		reasons.push(...evaluateCaseMarker(tamyiz));
	}
	return reasons;
}
