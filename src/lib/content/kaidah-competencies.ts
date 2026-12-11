/**
 * G-06: which learning-map competencies (RM-02, `competencies.ts`) each kaidah serves.
 *
 * This is not a second graph. A kaidah has no edges to other kaidah here; it only names
 * competency IDs that already exist. Lessons, wazan pages and vocabulary reach a kaidah through
 * those competencies (see `kaidah-registry.ts` and `kaidah-evidence.ts`).
 *
 * ASSUMPTION (authoring decision, not a teacher-reviewed mapping): G-02 rows start from the
 * competencies already declared as prerequisites of each rule and add the competency whose
 * lesson teaches the same skill. G-01 and G-03 to G-05 rows were chosen by matching the rule's
 * topic to the competency titles. Competencies without a published lesson (CR-xx) are kept as
 * links only; each row also names one competency (CB-xx) that has a lesson. The whole table stays `draft` (ADR-004 D-9).
 *
 * Kept free of heavy imports so the evidence list can use it without pulling in every rule page.
 */
export type KaidahStage = 'g01' | 'g02' | 'g03' | 'g04' | 'g05';

export const KAIDAH_STAGE_LABELS: Record<KaidahStage, string> = {
	g01: 'G-01 · Kaidah pertama',
	g02: 'G-02 · Akar dan tashrif',
	g03: 'G-03 · Frasa dan i‘rab',
	g04: 'G-04 · Kalimat lengkap',
	g05: 'G-05 · Hubungan klausa'
};

/** Pages that hold a kaidah section; the section's element ID is the kaidah's own rule ID. */
export type KaidahPage =
	| 'kaidah/'
	| 'kaidah/sharaf/'
	| 'kaidah/participle/'
	| 'kaidah/participle/amal/'
	| 'kaidah/masdar/'
	| 'kaidah/frasa/'
	| 'kaidah/kalimat/'
	| 'kaidah/klausa/';

/** Competencies that point at the 22-wazan verb reference and the root and wazan search. */
export const wazanCompetencies: readonly string[] = ['CR-01', 'CB-13', 'CB-18'];

export const kaidahCompetencies: Readonly<Record<string, readonly string[]>> = {
	// G-01
	'g01.nat-manut': ['CB-11', 'CB-17'],
	'g01.mubtada-khabar': ['CB-06'],
	'g01.idafah': ['CB-09'],
	// G-02
	'g02.akar-dan-wazan': ['CB-13', 'CB-16', 'CB-18'],
	'g02.tashrif-istilahi': ['CB-15', 'CR-01'],
	'g02.tashrif-lughawi': ['CB-14', 'CB-15'],
	'g02.participle-dua-bentuk': ['CB-14', 'CB-16'],
	'g02.participle-pola': ['CR-01', 'CB-16'],
	'g02.participle-batas-pola': ['CB-18', 'CR-01'],
	'g02.participle-tidak-lazim': ['CB-14', 'CR-01'],
	'g02.participle-irab': ['CR-03', 'CB-16', 'CB-17'],
	'g02.akar-naqis': ['CB-18'],
	'g02.akar-lafif': ['CB-18'],
	'g02.akar-mahmuz': ['CB-18'],
	'g02.akar-mudaaf': ['CB-18'],
	'g02.ruba-i-mujarrad': ['CR-01', 'CB-18'],
	'g02.ruba-i-mazid': ['CR-01', 'CB-18'],
	'g02.masdar-vs-fiil': ['CB-15', 'CB-16'],
	'g02.masdar-sebagai-isim': ['CR-03', 'CB-16'],
	'g02.masdar-dalam-dokumen': ['CB-21', 'CB-24'],
	'g02.masdar-form-ii-iv': ['CR-01', 'CB-18'],
	'g02.amal-isim-fail': ['CB-14', 'CR-03'],
	'g02.amal-idafah': ['CB-14', 'CB-09'],
	'g02.amal-isim-maful': ['CB-14', 'CR-03'],
	'g02.amal-batas': ['CB-14'],
	// G-03
	'g03.marifah-nakirah': ['CB-05'],
	'g03.naat-agreement': ['CB-11', 'CB-17'],
	'g03.idafah-jar': ['CB-09', 'CB-07'],
	'g03.perubahan-irab': ['CR-03', 'CB-14'],
	'g03.jumlah-dan-gender': ['CB-17', 'CR-03'],
	'g03.zharf-makan-zaman': ['CB-07', 'CR-03'],
	'g03.muannath-salim': ['CB-17', 'CR-03'],
	'g03.asma-khamsa': ['CR-03', 'CB-09'],
	'g03.jamak-taksir-mamnu': ['CB-17', 'CR-03'],
	'g03.maqshur-manqush': ['CR-03', 'CB-14'],
	'g03.kata-mabni': ['CB-08', 'CB-04', 'CB-12'],
	'g03.idafah-nasb-marifah': ['CB-09', 'CB-05', 'CR-03'],
	'g03.ordinal-numbers': ['CB-26'],
	// G-04
	'g04.nominal': ['CB-06'],
	'g04.verbal': ['CB-14', 'CB-15'],
	'g04.passive': ['CB-14'],
	'g04.negation': ['CB-15', 'CR-03'],
	'g04.nawasikh': ['CB-06', 'CR-03'],
	'g04.questions': ['CB-04', 'CB-20'],
	'g04.kana-sisters': ['CB-06', 'CR-03'],
	'g04.inna-sisters': ['CB-06', 'CR-03'],
	'g04.negation-nominal': ['CB-06', 'CR-03'],
	'g04.la-jins': ['CB-06', 'CR-03'],
	'g04.la-nahiyah': ['CB-27', 'CR-03'],
	'g04.hamzah': ['CB-04', 'CB-20'],
	'g04.ism-istifham': ['CB-04', 'CB-20'],
	'g04.khabar-types': ['CB-06', 'CB-07'],
	'g04.two-objects': ['CB-14'],
	'g04.agreement-plural': ['CB-14', 'CB-17'],
	// KB-05a
	'g04.amr': ['CB-27'],
	'g04.an-li-nasb': ['CB-28'],
	'g04.lam-majzum': ['CB-28'],
	'g04.lan-mansub': ['CB-28'],
	'g04.af-al-khamsah': ['CB-28', 'CR-03'],
	'g04.masdar-sarih': ['CB-28'],
	'g04.munada': ['CB-09', 'CR-03'],
	'g04.taajjub': ['CB-14', 'CR-03'],
	'g04.ism-tafdil': ['CB-11', 'CR-03'],
	// G-05
	'g05.coordination': ['CB-22'],
	'g05.relative-clauses': ['CB-22'],
	'g05.conditions': ['CB-22', 'CR-03'],
	'g05.reasons': ['CB-22', 'CR-03'],
	'g05.contrast': ['CB-22', 'CR-03'],
	'g05.adjuncts': ['CB-22', 'CR-03'],
	'g05.istitsna-edge': ['CB-14', 'CR-03'],
	'g05.lakin-lakinna': ['CB-22', 'CR-03'],
	'g05.tamyiz-numbers': ['CB-17', 'CR-03'],
	'g05.hal-types': ['CB-22', 'CR-03']
};

export const kaidahIds: readonly string[] = Object.keys(kaidahCompetencies);

export function kaidahStageOf(id: string): KaidahStage {
	const stage = id.slice(0, 3);
	if (stage !== 'g01' && stage !== 'g02' && stage !== 'g03' && stage !== 'g04' && stage !== 'g05')
		throw new Error(`Unknown kaidah stage: ${id}`);
	return stage;
}

/** ID of the evidence item for the recall control of one kaidah (RM-05 stable ID pattern). */
export function kaidahRecallItemId(id: string): string {
	return `kaidah-recall-${id.replace(/\./g, '-')}`;
}
