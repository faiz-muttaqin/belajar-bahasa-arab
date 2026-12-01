/**
 * KA-01: data contract for root families (docs/plans/keluarga-akar.md §3).
 *
 * A root family explains words through the core meaning of their root and the branches derived
 * from it. It is an association of meaning drawn from named sources, not a claim about the
 * history of the language. Every branch cites a source; the kind of a word (maṣdar, isim fā‘il,
 * ...) comes from its pattern or from a source, and is never guessed from an ambiguous pattern.
 *
 * Pure TypeScript: no UI, no storage. Curated content lives in `#lib/content/root-families/`.
 */
import type { Swatch } from '#lib/domain/grammar/annotation-layers.js';

export const WORD_KINDS = [
	'fiil',
	'masdar',
	'isim-fail',
	'isim-maful',
	'sifah-musyabbahah',
	'mubalaghah',
	'isim-ala',
	'isim-makan-zaman',
	'isim-tafdil',
	'isim-mansub',
	'tashghir',
	'isim-jamid',
	'belum-ditentukan'
] as const;

export type WordKind = (typeof WORD_KINDS)[number];

/** Indonesian labels in the same transliteration style as `SHARAF_KIND_LABELS`. */
export const WORD_KIND_LABELS: Record<WordKind, string> = {
	fiil: 'Fi‘il',
	masdar: 'Maṣdar',
	'isim-fail': 'Isim fā‘il',
	'isim-maful': 'Isim maf‘ūl',
	'sifah-musyabbahah': 'Ṣifah musyabbahah',
	mubalaghah: 'Ṣīghat mubālaghah',
	'isim-ala': 'Isim alat',
	'isim-makan-zaman': 'Isim makān/zamān',
	'isim-tafdil': 'Isim tafḍīl',
	'isim-mansub': 'Isim manṣūb (nisbah)',
	tashghir: 'Taṣghīr',
	'isim-jamid': 'Isim jamid (benda)',
	'belum-ditentukan': 'Jenis belum ditentukan'
};

/** One-line help for the legend; plain Indonesian, no claim beyond the label. */
export const WORD_KIND_HELP: Record<WordKind, string> = {
	fiil: 'kata kerja',
	masdar: 'kata benda dari perbuatan: “menutup”, “ampunan”',
	'isim-fail': 'pelaku: yang menutup, yang mengampuni',
	'isim-maful': 'yang dikenai perbuatan: yang ditutup, yang diampuni',
	'sifah-musyabbahah': 'sifat yang melekat pada sesuatu',
	mubalaghah: 'pelaku dengan makna sangat atau berulang-ulang',
	'isim-ala': 'alat untuk melakukan sesuatu',
	'isim-makan-zaman': 'tempat atau waktu perbuatan',
	'isim-tafdil': 'bentuk lebih (komparatif/superlatif)',
	'isim-mansub': 'kata bernisbah: “yang berkaitan dengan …”',
	tashghir: 'bentuk kecil atau pengecilan',
	'isim-jamid': 'kata benda yang bukan turunan langsung dari kata kerja',
	'belum-ditentukan': 'pola belum cukup jelas, menunggu tinjauan'
};

/** Colour is only an extra cue on top of the text label (WCAG 1.4.1); see VP-02. */
export const WORD_KIND_SWATCH: Record<WordKind, Swatch> = {
	fiil: 'amber',
	masdar: 'teal',
	'isim-fail': 'blue',
	'isim-maful': 'violet',
	'sifah-musyabbahah': 'blue',
	mubalaghah: 'teal',
	'isim-ala': 'coral',
	'isim-makan-zaman': 'coral',
	'isim-tafdil': 'violet',
	'isim-mansub': 'grey',
	tashghir: 'grey',
	'isim-jamid': 'grey',
	'belum-ditentukan': 'grey'
};

export type RootRegister = 'msa' | 'klasik' | 'qurani';
export type RootConfidence = 'high' | 'medium' | 'low';

export type RootSourceRef = {
	/** ID in data/sources/registry.json. */
	sourceId: string;
	/** Where in the source: page, entry id, volume/page. Never empty. */
	locator: string;
};

export type RootQuote = RootSourceRef & {
	/** At most 120 characters (copyright policy, ADR-004 D-10). */
	text: string;
	lang: 'ar' | 'en';
};

export type RootBranch = {
	/** Stable, for example 'ghfr-mighfar'. Never a slug of the display text. */
	id: string;
	/** With harakat. */
	lemma: string;
	kind: WordKind;
	/** Wazan, for example 'مِفْعَل'. Required when the kind comes from the pattern. */
	pattern?: string;
	/** 1 to 10, for fi‘il and their derivatives. */
	verbForm?: number;
	/** Indonesian meaning. */
	glossId?: string;
	/** English gloss from a source, shown as “belum diterjemahkan” when there is no `glossId`. */
	glossEn?: string;
	/** Indonesian: how this meaning branches from the core. Association, not proven etymology. */
	link: string;
	register?: RootRegister;
	/** Index into `core.senses` for roots whose source gives several unrelated origins. */
	senseIndex?: number;
	/** Needed when the pattern is ambiguous: the source that fixes the kind. */
	kindEvidence?: RootSourceRef;
	/** The religious explanation (Asmaul Husna, shalat readings) awaits ustadz review. */
	awaitsUstadz?: boolean;
	/** Short Indonesian caveat for the learner. */
	note?: string;
	sources: RootSourceRef[];
	confidence: RootConfidence;
};

export type RootFamily = {
	/** Letters without spaces, for example 'غفر'. */
	root: string;
	/** Latin slug for the URL, for example 'ghfr'. */
	slug: string;
	core: {
		/** One Indonesian sentence for cards and search results. */
		short: string;
		/** Indonesian explanation of the core meaning. */
		id: string;
		/** The key word or phrase of the core meaning in Arabic, with harakat. */
		keyAr?: string;
		/** Short Indonesian labels when the source gives several unrelated origins. */
		senses?: string[];
		quotes: RootQuote[];
	};
	branches: RootBranch[];
	/** IDs in data/sources/registry.json. */
	sources: string[];
	reviewStatus: 'draft';
};
