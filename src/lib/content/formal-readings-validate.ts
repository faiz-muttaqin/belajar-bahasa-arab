/**
 * Structural validator for the OER-03 readings. It lives apart from formal-readings.ts on purpose:
 * it needs the whole MSA vocabulary and the root families, which the static page must not ship
 * to the browser. Only the unit tests and the audit register import it.
 */
import {
	arabicSkeleton,
	formalLemmas,
	READING_KINDS,
	unvoweledTokens,
	type FormalReading
} from './formal-readings.js';
import { msaVocabulary } from './msa-vocabulary.js';
import { rootFamilyBySlug } from './root-families/index.js';

/** Every word of the gloss lemma is a word of the listed entry (an entry may be a phrase). */
const lemmaWordsIn = (lemmaText: string, entry: string) => {
	const words = new Set(arabicSkeleton(entry).split(/\s+/));
	return arabicSkeleton(lemmaText)
		.split(/\s+/)
		.every((word) => words.has(word));
};

const vocabById = new Map(msaVocabulary.map((item) => [item.id, item]));

/** Issues in a reading set; an empty list means every structural rule holds. */
export function validateFormalReadings(readings: readonly FormalReading[]): string[] {
	const issues: string[] = [];
	const ids = new Set<string>();
	for (const reading of readings) {
		const at = `reading ${reading.id}`;
		if (!/^[a-z0-9-]+$/.test(reading.id)) issues.push(`${at}: id must be a lowercase slug`);
		if (ids.has(reading.id)) issues.push(`${at}: duplicate id`);
		ids.add(reading.id);
		if (reading.status !== 'draft') issues.push(`${at}: status must stay draft`);
		if (!READING_KINDS.includes(reading.kind)) issues.push(`${at}: unknown kind`);
		if (![1, 2, 3].includes(reading.level)) issues.push(`${at}: level must be 1, 2 or 3`);
		if (reading.title.trim().length < 8 || reading.aim.trim().length < 20)
			issues.push(`${at}: title or aim is missing`);
		if (reading.criticalNote.trim().length < 40) issues.push(`${at}: critical note is missing`);
		const bad = unvoweledTokens(reading.titleAr);
		if (bad.length) issues.push(`${at}: title has unvoweled words ${bad.join(' ')}`);

		if (reading.lines.length < 3) issues.push(`${at}: needs at least 3 lines`);
		reading.lines.forEach((line, index) => {
			const unvowelled = unvoweledTokens(line.arabic);
			if (unvowelled.length)
				issues.push(`${at} line ${index + 1}: unvoweled ${unvowelled.join(' ')}`);
			if (line.translation.trim().length < 8)
				issues.push(`${at} line ${index + 1}: translation missing`);
		});
		const text = [reading.titleAr, ...reading.lines.map((line) => line.arabic)].join('\n');

		if (reading.glosses.length < 8) issues.push(`${at}: needs at least 8 glosses`);
		const forms = new Set<string>();
		for (const gloss of reading.glosses) {
			const g = `${at} gloss ${gloss.form}`;
			if (!text.includes(gloss.form)) issues.push(`${g}: form is not in the text`);
			if (forms.has(gloss.form)) issues.push(`${g}: duplicate gloss`);
			forms.add(gloss.form);
			if (gloss.meaning.trim().length < 2) issues.push(`${g}: meaning missing`);
			const link = gloss.link;
			if (link.kind === 'kosakata') {
				const item = vocabById.get(link.id);
				if (!item) issues.push(`${g}: unknown vocabulary id ${link.id}`);
				else if (!lemmaWordsIn(gloss.lemma, item.arabic))
					issues.push(`${g}: lemma ${gloss.lemma} differs from vocabulary ${item.arabic}`);
			} else if (link.kind === 'akar') {
				const family = rootFamilyBySlug(link.slug);
				if (!family) issues.push(`${g}: unknown root family ${link.slug}`);
				else if (
					!family.branches.some(
						(branch) => arabicSkeleton(branch.lemma) === arabicSkeleton(gloss.lemma)
					)
				)
					issues.push(`${g}: lemma ${gloss.lemma} is not a branch of root family ${link.slug}`);
			} else {
				const lemma = formalLemmas[link.id];
				if (!lemma) issues.push(`${g}: lemma ${link.id} has no dictionary entry`);
				else if (arabicSkeleton(lemma.arabic) !== arabicSkeleton(gloss.lemma))
					issues.push(`${g}: lemma ${gloss.lemma} differs from entry ${lemma.arabic}`);
			}
		}

		if (reading.questions.length < 3) issues.push(`${at}: needs at least 3 questions`);
		for (const q of reading.questions) {
			const where = `${at} question ${q.id}`;
			if (new Set(q.choices).size !== 3) issues.push(`${where}: choices must differ`);
			if (![0, 1, 2].includes(q.correct)) issues.push(`${where}: bad correct index`);
			if (q.prompt.trim().length < 12 || q.reason.trim().length < 20)
				issues.push(`${where}: prompt or reason too short`);
		}
		if (new Set(reading.questions.map((q) => q.id)).size !== reading.questions.length)
			issues.push(`${at}: duplicate question id`);
		if (new Set(reading.questions.map((q) => q.correct)).size < 2)
			issues.push(`${at}: correct answer always in the same position`);

		if (reading.irab.length < 3) issues.push(`${at}: needs at least 3 i‘rāb notes`);
		for (const note of reading.irab) {
			const where = `${at} irab ${note.id}`;
			const line = reading.lines[note.lineIndex];
			if (!line) issues.push(`${where}: no such line`);
			else if (!line.arabic.includes(note.phrase)) issues.push(`${where}: phrase is not in line`);
			if (note.note.trim().length < 40) issues.push(`${where}: note too short`);
			if (note.sources.length === 0) issues.push(`${where}: a source is required`);
			for (const source of note.sources) {
				if (!/^https:\/\//.test(source.url) || source.locator.trim().length < 8)
					issues.push(`${where}: source needs an https URL and a chapter locator`);
			}
		}
	}
	const usedLemmas = new Set(
		readings.flatMap((reading) =>
			reading.glosses.flatMap((gloss) => (gloss.link.kind === 'lemma' ? [gloss.link.id] : []))
		)
	);
	for (const [id, lemma] of Object.entries(formalLemmas)) {
		if (!usedLemmas.has(id)) issues.push(`lemma ${id}: no gloss uses it`);
		if (!/^\d{4}-\d{2}-\d{2}$/.test(lemma.checkedOn)) issues.push(`lemma ${id}: bad check date`);
		if (lemma.entryGloss.trim().length < 3) issues.push(`lemma ${id}: entry gloss missing`);
		if (arabicSkeleton(lemma.arabic) !== arabicSkeleton(lemma.page))
			issues.push(`lemma ${id}: page title does not match the lemma`);
	}
	return issues;
}
