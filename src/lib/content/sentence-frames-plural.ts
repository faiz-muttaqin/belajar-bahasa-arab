/**
 * D-05b (extension): G-04 mubtada–khabar frames with a plural subject.
 *
 * The plural is the recorded plural of the vocabulary entry (`msa.plural`), written with ال and
 * the marfū‘ ending; that variant names its recorded form. A plural of things takes a feminine
 * singular khabar, so every khabar here is the recorded feminine of an adjective. Plurals of
 * persons need a recorded plural adjective and are not offered. The dual is not recorded at all.
 * Everything stays `draft`.
 */
import type { SentenceFrame } from './sentence-frames.js';
import { a, authored, FAM, n, own } from './sentence-frames.js';

const subject = (arabic: string, gloss: string, id: string, features: string, plural: string) =>
	n(arabic, gloss, 'topic', 'Mubtada jamak', 'raf', 'ḍamma', id, features, plural);

const predicate = (arabic: string, gloss: string, id: string) =>
	a(arabic, gloss, 'predicate', 'Khabar feminin tunggal', 'raf', 'tanwin ḍamm', id, 'f sg indef');

const explanation = (adjective: string) =>
	'Jamak yang bukan manusia (ghayr ‘āqil) lazimnya memakai khabar feminin tunggal (' +
	adjective +
	') dalam bahasa Arab baku modern; itulah pola yang dilatih di sini. Khabar di sini nakirah dan marfū‘.';

/** Provenance line: the word itself (not an internal id), the grammar reference, and the upstreams. */
const note = (word: string, plural: string, upstreams: string) =>
	own(
		'Jamak ' +
			plural +
			' tercatat untuk kata ' +
			word +
			' (' +
			upstreams +
			'); bentuk ber-ال dan marfū‘ disusun penulis. Rujukan yang direncanakan (belum diperiksa): Karin C. Ryding (2005), A Reference Grammar of Modern Standard Arabic, Cambridge University Press. Kaidah ini belum dicocokkan dengan isi buku; halaman belum dicatat.'
	);

export const pluralSentenceFrames: readonly SentenceFrame[] = [
	authored(
		'pl-houses',
		FAM.adj,
		'nominal',
		'nominal-adjective',
		[
			subject('الْبُيُوتُ', 'rumah-rumah itu', 'msa-bayt', 'm pl def', 'بُيُوتٌ'),
			predicate('كَبِيرَةٌ', 'besar', 'msa-kabir')
		],
		'Rumah-rumah itu besar.',
		explanation('كَبِيرَةٌ'),
		note('بَيْتٌ', 'بُيُوتٌ', 'Wiktionary dan Wikidata'),
		{ pluralAnimacy: 'nonhuman' }
	),
	authored(
		'pl-schools',
		FAM.adj,
		'nominal',
		'nominal-adjective',
		[
			subject('الْمَدَارِسُ', 'sekolah-sekolah itu', 'msa-madrasah', 'f pl def', 'مَدَارِسُ'),
			predicate('جَدِيدَةٌ', 'baru', 'msa-jadid')
		],
		'Sekolah-sekolah itu baru.',
		explanation('جَدِيدَةٌ') +
			' مَدَارِسُ termasuk mamnū‘ min aṣ-ṣarf: saat nakirah ia tidak bertanwin (مَدَارِسُ, bukan مَدَارِسٌ); pada rafa‘ tandanya ḍammah tunggal, bukan ḍammatain (tanwin ḍammah), dengan atau tanpa ال.',
		note('مَدْرَسَةٌ', 'مَدَارِسُ', 'Wiktionary dan Wikidata'),
		{ pluralAnimacy: 'nonhuman' }
	),
	authored(
		'pl-letters',
		FAM.adj,
		'nominal',
		'nominal-adjective',
		[
			subject('الرَّسَائِلُ', 'surat-surat itu', 'msa-risalah', 'f pl def', 'رَسَائِلُ'),
			predicate('صَغِيرَةٌ', 'kecil', 'msa-saghir')
		],
		'Surat-surat itu kecil.',
		explanation('صَغِيرَةٌ') +
			' رَسَائِلُ termasuk mamnū‘ min aṣ-ṣarf: saat nakirah ia tidak bertanwin (رَسَائِلُ, bukan رَسَائِلٌ); pada rafa‘ tandanya ḍammah tunggal, bukan ḍammatain (tanwin ḍammah), dengan atau tanpa ال.',
		note('رِسَالَةٌ', 'رَسَائِلُ', 'Wiktionary dan Wikidata'),
		{ pluralAnimacy: 'nonhuman' }
	),
	authored(
		'pl-universities',
		FAM.adj,
		'nominal',
		'nominal-adjective',
		[
			subject('الْجَامِعَاتُ', 'universitas-universitas itu', 'msa-jamiah', 'f pl def', 'جَامِعَاتٌ'),
			predicate('كَبِيرَةٌ', 'besar', 'msa-kabir')
		],
		'Universitas-universitas itu besar.',
		explanation('كَبِيرَةٌ') +
			' الْجَامِعَاتُ adalah jamak muannats sālim: akhiran ـَاتُ pada rafa‘; bentuk nakirahnya جَامِعَاتٌ (bertanwin).',
		note('جَامِعَةٌ', 'جَامِعَاتٌ', 'hanya Wiktionary; Wikidata belum memuat jamak ini'),
		{ pluralAnimacy: 'nonhuman' }
	),
	authored(
		'pl-cars',
		FAM.adj,
		'nominal',
		'nominal-adjective',
		[
			subject('السَّيَّارَاتُ', 'mobil-mobil itu', 'msa-sayyarah', 'f pl def', 'سَيَّارَاتٌ'),
			predicate('جَمِيلَةٌ', 'indah', 'msa-jamil')
		],
		'Mobil-mobil itu indah.',
		explanation('جَمِيلَةٌ') +
			' السَّيَّارَاتُ adalah jamak muannats sālim: akhiran ـَاتُ pada rafa‘; bentuk nakirahnya سَيَّارَاتٌ (bertanwin).',
		note('سَيَّارَةٌ', 'سَيَّارَاتٌ', 'hanya Wiktionary; Wikidata belum memuat jamak ini'),
		{ pluralAnimacy: 'nonhuman' }
	)
];
