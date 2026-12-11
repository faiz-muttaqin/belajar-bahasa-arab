/**
 * KB-07a: the sense of each verb that the Tahap 8 direction questions show. One entry per branch of
 * the root families; the value is a part of that branch's `glossId` (split at “;”) which the note of
 * the branch itself calls in line with the usual direction of its form (Lane, Wiktionary). Branches
 * not listed here are not used. Curated by hand because the notes are free text: a parser took the
 * first part it found, which was sometimes a different sense. sharaf-questions.spec.ts compares
 * the sense shown in each question with this list and with the branch.
 */
export const arahGloss: Readonly<Record<string, { form: number; gloss: string }>> = {
	// II: makes something happen to the object, or repeats and stresses
	'mlk-mallaka': { form: 2, gloss: 'menjadikan (seseorang) memiliki sesuatu' },
	'abd-abbada': { form: 2, gloss: 'menjadikan hamba' },
	'jml-jammala': { form: 2, gloss: 'mempercantik' },
	'krm-karrama': { form: 2, gloss: 'memuliakan' },
	'dhhb-dhahhaba': { form: 2, gloss: 'menyepuh dengan emas' },
	'qdr-qaddara': { form: 2, gloss: 'membuat menurut ukuran' },
	// III: directed at or together with another person
	'hsb-hasaba-iii': { form: 3, gloss: 'menghitung bersama seseorang' },
	'tam-taama-iii': { form: 3, gloss: 'makan bersama seseorang' },
	'qad-qaada-iii': { form: 3, gloss: 'duduk bersama seseorang' },
	// IV: makes or causes
	'sbh-asbaha': { form: 4, gloss: 'membuat (seseorang) berenang' },
	'tam-atama': { form: 4, gloss: 'memberi makan' },
	'qad-aqada': { form: 4, gloss: 'mendudukkan' },
	'qdr-aqdara': { form: 4, gloss: 'membuat (seseorang) mampu' },
	// V: receives, becomes, or tries to become
	'jml-tajammala': { form: 5, gloss: 'berusaha tampak baik' },
	'qlb-taqallaba': { form: 5, gloss: 'terbolak-balik' },
	'smaa-tasammaa': { form: 5, gloss: 'mencuri dengar' },
	'drb-tadarraba': { form: 5, gloss: 'berlatih' },
	// VI: reciprocal, or pretending
	'smaa-tasamaa': { form: 6, gloss: 'saling mendengar kabar' },
	'dfa-tadafaa': { form: 6, gloss: 'saling mendorong' },
	'shar-tasaara': { form: 6, gloss: 'berpura-pura menjadi penyair' },
	// VII: result or passive of form I
	'aqd-inqada': { form: 7, gloss: 'terikat' },
	// VIII: concerns the doer
	'qad-iqtaada': { form: 8, gloss: 'mengambil sebagai tempat duduk' },
	// X: asks for or considers
	'tam-istatama': { form: 10, gloss: 'meminta diberi makan' }
};

/** The usual direction of each derived form, as the lesson and the questions word it. */
export const arahDirection: Readonly<Record<number, string>> = {
	2: 'membuat sesuatu terjadi pada objek, atau mengulang dan menekankan perbuatan',
	3: 'perbuatan yang diarahkan kepada atau bersama orang lain',
	4: 'membuat atau menjadikan, atau memasuki suatu keadaan',
	5: 'menerima, menjadi atau berusaha menjadi',
	6: 'perbuatan timbal balik, atau berpura-pura',
	7: 'akibat atau pasif dari bentuk I',
	8: 'perbuatan yang mengenai diri pelaku',
	10: 'meminta atau menganggap'
};

/** Directions that can both describe one verb: never offered as distractors of each other. */
export const arahOverlap: readonly (readonly [number, number])[] = [
	[2, 4],
	[4, 5],
	[5, 7],
	[5, 8],
	[3, 6],
	[8, 10],
	[2, 10],
	[4, 10]
];
