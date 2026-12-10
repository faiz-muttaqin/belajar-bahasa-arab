/**
 * D-05c: curated alternative frames for the G-05 clause cards (‘aṭf, isim mawṣūl + ṣilah, syarat).
 *
 * Same contract as sentence-frames.ts: one frame is one complete example, original
 * curriculum examples are referenced by id, new ones are authored for the project and
 * stay `draft`. Reasons, contrast and adjunct cards have no sourced alternative and stay static.
 */
import type { ClauseExample, ClauseSpan, ClauseSpanKind, ClauseToken } from './clause-rules.js';
import type { VerbMood } from './sentence-rules.js';
import type { IrabCase } from './phrase-rules.js';
import type {
	ClauseTemplate,
	FrameDef,
	FrameGap,
	SlotMeta
} from '#lib/domain/grammar/frame-types.js';
import { d03, slot, sourcesFor } from './frame-authoring.js';

export type ClauseFrame = FrameDef<ClauseExample, ClauseTemplate>;

export type Part = { token: ClauseToken; slot: SlotMeta };

export const noun = (
	arabic: string,
	gloss: string,
	role: string,
	irab: IrabCase,
	marker: string,
	lexemeId: string,
	features: string,
	options: { from?: string; clitic?: 'وَ' | 'فَ'; stem?: string } = {}
): Part => ({
	token: { arabic, gloss, role, irab, marker },
	slot: slot(lexemeId, 'noun', features, options)
});

const adjective = (
	arabic: string,
	gloss: string,
	role: string,
	irab: IrabCase,
	marker: string,
	lexemeId: string,
	features: string
): Part => ({
	token: { arabic, gloss, role, irab, marker },
	slot: slot(lexemeId, 'adjective', features)
});

export const verbPart = (
	arabic: string,
	gloss: string,
	role: string,
	meta: SlotMeta,
	mood?: VerbMood,
	marker?: string
): Part => ({ token: { arabic, gloss, role, mood, marker }, slot: meta });

const variantVerb = (
	arabic: string,
	gloss: string,
	role: string,
	lexemeId: string,
	features: string,
	from: string,
	options: { clitic?: 'وَ' | 'فَ'; stem?: string; mood?: VerbMood; marker?: string } = {}
): Part =>
	verbPart(
		arabic,
		gloss,
		role,
		slot(lexemeId, 'verb', features, { from, clitic: options.clitic, stem: options.stem }),
		options.mood,
		options.marker
	);

export const word = (arabic: string, gloss: string, role: string, lexemeId: string): Part => ({
	token: { arabic, gloss, role },
	slot: slot(lexemeId, 'particle', '')
});

export function span(id: string, kind: ClauseSpanKind, note: string, parts: readonly Part[]) {
	return { id, kind, note, parts };
}
type SpanSpec = ReturnType<typeof span>;

type Extra = { pluralAnimacy?: 'human' | 'nonhuman' };

export function authored(
	id: string,
	family: string,
	ruleId: string,
	template: ClauseTemplate,
	spans: readonly SpanSpec[],
	translation: string,
	explanation: string,
	basis: string,
	extra: Extra = {}
): ClauseFrame {
	const slots = spans.flatMap((item) => item.parts.map((part) => part.slot));
	const clauseSpans: ClauseSpan[] = spans.map((item) => ({
		id: item.id,
		kind: item.kind,
		note: item.note,
		tokens: item.parts.map((part) => part.token)
	}));
	return {
		id,
		family,
		ruleId,
		template,
		example: { id, spans: clauseSpans, translation, explanation },
		slots,
		...extra,
		provenance: { basis, sources: sourcesFor(slots) }
	};
}

function original(
	id: string,
	family: string,
	ruleId: string,
	template: ClauseTemplate,
	slots: readonly SlotMeta[]
): ClauseFrame {
	return {
		id,
		family,
		ruleId,
		template,
		original: true,
		slots,
		provenance: {
			basis: 'Contoh asli G-05 dari kurikulum proyek; metadata slot ditulis oleh pengurasi.',
			sources: sourcesFor(slots)
		}
	};
}

export const own = (note: string) =>
	'Kalimat ditulis untuk proyek ini dari bentuk yang sudah tercatat. ' + note;

export const FAM = {
	actions: 'c-athaf-actions',
	then: 'c-athaf-then',
	subjects: 'c-athaf-subjects',
	relative: 'c-relative',
	condition: 'c-condition',
	conditionNominal: 'c-condition-nominal',
	reasonAnna: 'c-reason-anna',
	reasonNoun: 'c-reason-noun',
	contrastNoun: 'c-contrast-noun',
	contrastPronoun: 'c-contrast-pronoun',
	hal: 'c-hal',
	istitsna: 'c-istitsna',
	numberTamyiz: 'c-number-tamyiz'
} as const;

// Slot metadata reused by original examples.
const talib = slot('msa-talib', 'noun', 'm sg def');
const talibah = slot('curr-talibah', 'noun', 'f sg def');
const kitab = slot('msa-kitab', 'noun', 'm sg def');
const dars = slot('curr-dars', 'noun', 'm sg def');
const alladhi = slot('curr-alladhi', 'noun', 'm sg def');
const allati = slot('curr-allati', 'noun', 'f sg def');
const mujtahid = slot('curr-mujtahid', 'adjective', 'm sg indef');
const mujtahidah = slot('curr-mujtahid', 'adjective', 'f sg indef');
const mufid = slot('msa-mufid', 'adjective', 'm sg indef');
const nonVerb = (id: string) => slot(id, 'particle', '');

const sila = (lexemeId: string, features: string) => slot(lexemeId, 'verb', features);

// Helpers for the eight cards that were static before issue #18.
const faAnta = slot('curr-fa-anta', 'noun', '2 m sg', { clitic: 'فَ', stem: 'أَنْتَ' });
const faAntaPart: Part = {
	token: { arabic: 'فَأَنْتَ', gloss: 'maka kamu', role: 'فَ + dhamir mubtada' },
	slot: faAnta
};
const conditionVerbPart = (arabic: string, gloss: string, lexemeId: string): Part =>
	verbPart(
		arabic,
		gloss,
		'Fi‘il muḍāri‘; subjek tersirat',
		slot(lexemeId, 'verb', '2 m sg impf act'),
		'jussive',
		'sukūn'
	);
const adjectiveVariant = (
	arabic: string,
	gloss: string,
	role: string,
	irab: IrabCase,
	marker: string,
	lexemeId: string,
	features: string,
	from: string
): Part => ({
	token: { arabic, gloss, role, irab, marker },
	slot: slot(lexemeId, 'adjective', features, { from })
});
const halAdjective = (arabic: string, features: string): Part =>
	adjective(arabic, 'sambil tersenyum', 'Ḥāl', 'nasb', 'tanwin fatḥ', 'curr-mubtasim', features);
const mustatsnaGroup = noun(
	'الطُّلَّابُ',
	'para murid',
	'Fā‘il; mustatsnā minhu',
	'raf',
	'ḍamma',
	'msa-talib',
	'm pl def'
);
const mustatsnaMember = noun(
	'طَالِبًا',
	'seorang murid',
	'Mustatsnā',
	'nasb',
	'tanwin fatḥ',
	'msa-talib',
	'm sg indef'
);
const ishrun = noun(
	'عِشْرِينَ',
	'dua puluh',
	'Bilangan; maf‘ūl bih',
	'nasb',
	'yā’',
	'curr-ishrun',
	'm pl indef'
);

export const clauseFrames: readonly ClauseFrame[] = [
	// ---- ‘Aṭf: dua tindakan oleh pelaku yang sama ---------------------------------------
	original('and-two-actions', FAM.actions, 'coordination', 'athaf-actions', [
		d03('fiil-qaraa', 'past'),
		talib,
		kitab,
		slot('fiil-kataba', 'verb', '3 m sg perf act', { clitic: 'وَ', stem: 'كَتَبَ' }),
		dars
	]),
	authored(
		'athaf-girl',
		FAM.actions,
		'coordination',
		'athaf-actions',
		[
			span('first', 'main', 'Tindakan pertama', [
				variantVerb('قَرَأَتِ', 'telah membaca', 'Fi‘il māḍī', 'fiil-qaraa', '3 f sg perf act', 'قَرَأَ'),
				noun('الطَّالِبَةُ', 'siswi itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-talibah', 'f sg def'),
				noun('الْكِتَابَ', 'buku itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def')
			]),
			span('join', 'link', 'وَ melekat (tanpa spasi) pada fi‘il kedua', [
				variantVerb(
					'وَكَتَبَتِ',
					'dan telah menulis',
					'وَ + fi‘il māḍī; fā‘il tersirat هِيَ',
					'fiil-kataba',
					'3 f sg perf act',
					'كَتَبَ',
					{ clitic: 'وَ', stem: 'كَتَبَتِ' }
				)
			]),
			span('next', 'main', 'Objek tindakan kedua', [
				noun('الدَّرْسَ', 'pelajaran itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'curr-dars', 'm sg def')
			])
		],
		'Siswi itu telah membaca buku itu dan menulis pelajaran itu.',
		'وَ melekat pada كَتَبَتِ. Pelaku kedua sama dengan pelaku pertama, maka kedua fi‘il feminin: قَرَأَتْ dibaca قَرَأَتِ dan كَتَبَتْ dibaca كَتَبَتِ karena bertemu ال-.',
		own('قَرَأَتِ dan كَتَبَتِ disusun dari قَرَأَ dan كَتَبَ (D-03) sebagai bentuk feminin.')
	),
	authored(
		'athaf-guard',
		FAM.actions,
		'coordination',
		'athaf-actions',
		[
			span('first', 'main', 'Tindakan pertama', [
				verbPart('فَتَحَ', 'telah membuka', 'Fi‘il māḍī', d03('fiil-fataha', 'past')),
				noun('الْحَارِسُ', 'penjaga itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-haris', 'm sg def'),
				noun('الْبَابَ', 'pintu itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'bab', 'm sg def')
			]),
			span(
				'join',
				'link',
				'وَ melekat (tanpa spasi) pada fi‘il kedua (fi‘il lāzim, tanpa objek), fā‘il tersirat هُوَ',
				[
					variantVerb(
						'وَدَخَلَ',
						'dan masuk',
						'وَ + fi‘il māḍī lāzim',
						'wikt-dakhala',
						'3 m sg perf act',
						'دَخَلَ',
						{ clitic: 'وَ', stem: 'دَخَلَ' }
					)
				]
			)
		],
		'Penjaga itu membuka pintu dan masuk.',
		'وَدَخَلَ ditulis tanpa spasi, terdiri atas dua kata: وَ dan دَخَلَ. دَخَلَ dipakai secara lāzim (tanpa objek) pada contoh ini, jadi tidak ada objek kedua; pelakunya tetap penjaga yang sama.',
		own('فَتَحَ dari D-03; دَخَلَ adalah token contoh G-05 (then-sequence), وَ ditambahkan penulis.')
	),
	authored(
		'athaf-boy',
		FAM.actions,
		'coordination',
		'athaf-actions',
		[
			span('first', 'main', 'Tindakan pertama', [
				verbPart('كَتَبَ', 'telah menulis', 'Fi‘il māḍī', d03('fiil-kataba', 'past')),
				noun('الْوَلَدُ', 'anak laki-laki itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-walad', 'm sg def'),
				noun('الرِّسَالَةَ', 'surat itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-risalah', 'f sg def')
			]),
			span('join', 'link', 'وَ melekat (tanpa spasi) pada fi‘il kedua', [
				variantVerb(
					'وَقَرَأَ',
					'dan membaca',
					'وَ + fi‘il māḍī',
					'fiil-qaraa',
					'3 m sg perf act',
					'قَرَأَ',
					{ clitic: 'وَ', stem: 'قَرَأَ' }
				)
			]),
			span('next', 'main', 'Objek tindakan kedua', [
				noun('الْكِتَابَ', 'buku itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def')
			])
		],
		'Anak laki-laki itu menulis surat dan membaca buku.',
		'Dua tindakan oleh pelaku yang sama; objek tiap tindakan manṣūb.',
		own('Fi‘il dari D-03 (kataba, qaraa); isim adalah bentuk pilot G-06, وَ ditambahkan penulis.')
	),

	// ---- ‘Aṭf dengan ثُمَّ ---------------------------------------------------------------
	original('then-sequence', FAM.then, 'coordination', 'athaf-sequence', [
		slot('wikt-dakhala', 'verb', '3 m sg perf act'),
		talib,
		nonVerb('curr-thumma'),
		slot('wikt-jalasa', 'verb', '3 m sg perf act')
	]),
	authored(
		'then-girl',
		FAM.then,
		'coordination',
		'athaf-sequence',
		[
			span('first', 'main', 'Kejadian pertama', [
				variantVerb('دَخَلَتِ', 'telah masuk', 'Fi‘il māḍī', 'wikt-dakhala', '3 f sg perf act', 'دَخَلَ'),
				noun('الطَّالِبَةُ', 'siswi itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-talibah', 'f sg def')
			]),
			span('then', 'link', 'Urutan dengan jeda', [
				word('ثُمَّ', 'kemudian', 'Huruf ‘aṭf', 'curr-thumma')
			]),
			span('second', 'result', 'Kejadian berikutnya', [
				variantVerb(
					'جَلَسَتْ',
					'telah duduk',
					'Fi‘il māḍī; fā‘il tersirat هِيَ',
					'wikt-jalasa',
					'3 f sg perf act',
					'جَلَسَ'
				)
			])
		],
		'Siswi itu masuk, kemudian duduk.',
		'ثُمَّ menandai urutan; fi‘il kedua feminin (جَلَسَتْ) karena pelakunya siswi yang sama. دَخَلَتْ dibaca دَخَلَتِ karena bertemu ال-; جَلَسَتْ di akhir kalimat tetap bersukūn.',
		own('دَخَلَتِ dan جَلَسَتْ disusun dari دَخَلَ dan جَلَسَ sebagai bentuk feminin.')
	),
	authored(
		'then-teacher',
		FAM.then,
		'coordination',
		'athaf-sequence',
		[
			span('first', 'main', 'Kejadian pertama', [
				verbPart('جَاءَ', 'telah datang', 'Fi‘il māḍī', slot('wikt-jaa', 'verb', '3 m sg perf act')),
				noun('الْمُعَلِّمُ', 'guru itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-muallim', 'm sg def')
			]),
			span('then', 'link', 'Urutan dengan jeda', [
				word('ثُمَّ', 'kemudian', 'Huruf ‘aṭf', 'curr-thumma')
			]),
			span('second', 'result', 'Kejadian berikutnya', [
				verbPart(
					'جَلَسَ',
					'telah duduk',
					'Fi‘il māḍī; fā‘il tersirat هُوَ',
					slot('wikt-jalasa', 'verb', '3 m sg perf act')
				)
			])
		],
		'Guru itu datang, kemudian duduk.',
		'Fā‘il جَلَسَ tersirat (هُوَ) dan mengacu kepada guru tadi.',
		own('Semua token adalah token contoh G-05 yang sudah ada.')
	),
	authored(
		'then-attend',
		FAM.then,
		'coordination',
		'athaf-sequence',
		[
			span('first', 'main', 'Kejadian pertama', [
				verbPart(
					'حَضَرَ',
					'telah hadir',
					'Fi‘il māḍī',
					slot('wikt-hadara', 'verb', '3 m sg perf act')
				),
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def')
			]),
			span('then', 'link', 'Urutan dengan jeda', [
				word('ثُمَّ', 'kemudian', 'Huruf ‘aṭf', 'curr-thumma')
			]),
			span('second', 'result', 'Kejadian berikutnya', [
				verbPart(
					'جَلَسَ',
					'telah duduk',
					'Fi‘il māḍī; fā‘il tersirat هُوَ',
					slot('wikt-jalasa', 'verb', '3 m sg perf act')
				)
			])
		],
		'Murid itu hadir, kemudian duduk.',
		'ثُمَّ menunjukkan urutan; kedua fi‘il dipakai tanpa objek pada contoh ini dan memakai pelaku yang sama.',
		own('Semua token adalah token contoh G-05 yang sudah ada.')
	),

	// ---- ‘Aṭf antar fā‘il ----------------------------------------------------------------
	original('coordinated-subjects', FAM.subjects, 'coordination', 'athaf-subjects', [
		slot('wikt-jaa', 'verb', '3 m sg perf act'),
		slot('curr-muallim', 'noun', 'm sg def'),
		slot('msa-talib', 'noun', 'm sg def', { clitic: 'وَ', stem: 'الطَّالِبُ' })
	]),
	authored(
		'subj-attend',
		FAM.subjects,
		'coordination',
		'athaf-subjects',
		[
			span('verb', 'main', 'Kejadian', [
				verbPart('حَضَرَ', 'telah hadir', 'Fi‘il māḍī', slot('wikt-hadara', 'verb', '3 m sg perf act'))
			]),
			span('subject', 'main', 'Ma‘ṭūf ‘alaih yang marfū‘', [
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def')
			]),
			span('join', 'link', 'Wāw melekat pada ma‘ṭūf', [
				noun('وَالْمُعَلِّمُ', 'dan guru itu', 'وَ + ma‘ṭūf', 'raf', 'ḍamma', 'curr-muallim', 'm sg def', {
					from: 'الْمُعَلِّمُ',
					clitic: 'وَ',
					stem: 'الْمُعَلِّمُ'
				})
			])
		],
		'Murid dan guru itu hadir.',
		'الْمُعَلِّمُ di-‘aṭf-kan pada fā‘il sehingga tetap marfū‘, walaupun وَ melekat pada kata itu.',
		own('Semua kata adalah token contoh G-05; hanya susunan وَ + ma‘ṭūf yang ditulis ulang.')
	),
	authored(
		'subj-guard-ustadh',
		FAM.subjects,
		'coordination',
		'athaf-subjects',
		[
			span('verb', 'main', 'Kejadian', [
				verbPart('جَاءَ', 'telah datang', 'Fi‘il māḍī', slot('wikt-jaa', 'verb', '3 m sg perf act'))
			]),
			span('subject', 'main', 'Ma‘ṭūf ‘alaih yang marfū‘', [
				noun('الْحَارِسُ', 'penjaga itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-haris', 'm sg def')
			]),
			span('join', 'link', 'Wāw melekat pada ma‘ṭūf', [
				noun('وَالْأُسْتَاذُ', 'dan guru itu', 'وَ + ma‘ṭūf', 'raf', 'ḍamma', 'msa-ustadh', 'm sg def', {
					from: 'الْأُسْتَاذُ',
					clitic: 'وَ',
					stem: 'الْأُسْتَاذُ'
				})
			])
		],
		'Penjaga dan guru itu datang.',
		'Ma‘ṭūf mengikuti kasus ma‘ṭūf ‘alaih; fi‘il tetap tunggal dan maskulin.',
		own('الْأُسْتَاذُ adalah bentuk pilot G-06; وَ ditambahkan penulis.')
	),

	// ---- Isim mawṣūl dan ṣilah ---------------------------------------------------------
	original('relative-male', FAM.relative, 'relative-clauses', 'relative', [
		talib,
		alladhi,
		d03('fiil-qaraa', 'present'),
		kitab,
		mujtahid
	]),
	original('relative-female', FAM.relative, 'relative-clauses', 'relative', [
		talibah,
		allati,
		slot('fiil-kataba', 'verb', '3 f sg impf act'),
		dars,
		mujtahidah
	]),
	original('relative-object-return', FAM.relative, 'relative-clauses', 'relative', [
		kitab,
		alladhi,
		sila('fiil-qaraa', '1 sg perf act'),
		mufid
	]),
	authored(
		'rel-male-write',
		FAM.relative,
		'relative-clauses',
		'relative',
		[
			span('topic', 'main', 'Mubtada yang diterangkan', [
				noun('الطَّالِبُ', 'murid itu', 'Mubtada', 'raf', 'ḍamma', 'msa-talib', 'm sg def')
			]),
			span('relative', 'link', 'Isim mawṣūl maskulin', [
				{ token: { arabic: 'الَّذِي', gloss: 'yang', role: 'Isim mawṣūl' }, slot: alladhi }
			]),
			span('sila', 'relative', 'Jumlah ṣilah', [
				verbPart(
					'يَكْتُبُ',
					'menulis',
					'Fi‘il, fā‘il tersirat',
					d03('fiil-kataba', 'present'),
					'indicative',
					'ḍamma'
				),
				noun('الدَّرْسَ', 'pelajaran itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'curr-dars', 'm sg def')
			]),
			span('predicate', 'main', 'Khabar dari mubtada awal', [
				adjective('مُجْتَهِدٌ', 'rajin', 'Khabar', 'raf', 'tanwin ḍamm', 'curr-mujtahid', 'm sg indef')
			])
		],
		'Murid yang menulis pelajaran itu rajin.',
		'الَّذِي + يَكْتُبُ الدَّرْسَ menerangkan الطَّالِبُ; مُجْتَهِدٌ adalah khabar utama.',
		own('يَكْتُبُ dari D-03 (kataba); sisanya token contoh G-05.')
	),
	authored(
		'rel-female-read',
		FAM.relative,
		'relative-clauses',
		'relative',
		[
			span('topic', 'main', 'Mubtada feminin', [
				noun('الطَّالِبَةُ', 'siswi itu', 'Mubtada', 'raf', 'ḍamma', 'curr-talibah', 'f sg def')
			]),
			span('relative', 'link', 'Isim mawṣūl feminin', [
				{ token: { arabic: 'الَّتِي', gloss: 'yang', role: 'Isim mawṣūl' }, slot: allati }
			]),
			span('sila', 'relative', 'Jumlah ṣilah', [
				variantVerb(
					'تَقْرَأُ',
					'membaca',
					'Fi‘il, fā‘il tersirat هِيَ',
					'fiil-qaraa',
					'3 f sg impf act',
					'يَقْرَأُ',
					{ mood: 'indicative', marker: 'ḍamma' }
				),
				noun('الْكِتَابَ', 'buku itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def')
			]),
			span('predicate', 'main', 'Khabar feminin', [
				adjective('مُجْتَهِدَةٌ', 'rajin', 'Khabar', 'raf', 'tanwin ḍamm', 'curr-mujtahid', 'f sg indef')
			])
		],
		'Siswi yang membaca buku itu rajin.',
		'الَّتِي mengikuti kata benda feminin; fi‘il ṣilah feminin (تَقْرَأُ) dengan fā‘il tersirat هِيَ.',
		own('تَقْرَأُ disusun dari يَقْرَأُ (D-03) sebagai bentuk feminin; sisanya token contoh G-05.')
	),
	authored(
		'rel-male-open',
		FAM.relative,
		'relative-clauses',
		'relative',
		[
			span('topic', 'main', 'Mubtada yang diterangkan', [
				noun('الْحَارِسُ', 'penjaga itu', 'Mubtada', 'raf', 'ḍamma', 'curr-haris', 'm sg def')
			]),
			span('relative', 'link', 'Isim mawṣūl maskulin', [
				{ token: { arabic: 'الَّذِي', gloss: 'yang', role: 'Isim mawṣūl' }, slot: alladhi }
			]),
			span('sila', 'relative', 'Jumlah ṣilah', [
				verbPart(
					'يَفْتَحُ',
					'membuka',
					'Fi‘il, fā‘il tersirat',
					d03('fiil-fataha', 'present'),
					'indicative',
					'ḍamma'
				),
				noun('الْبَابَ', 'pintu itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'bab', 'm sg def')
			]),
			span('predicate', 'main', 'Khabar dari mubtada awal', [
				adjective('مُجْتَهِدٌ', 'rajin', 'Khabar', 'raf', 'tanwin ḍamm', 'curr-mujtahid', 'm sg indef')
			])
		],
		'Penjaga yang membuka pintu itu rajin.',
		'Ṣilah berisi fi‘il dan objek manṣūb; fā‘ilnya tersirat dan kembali ke الْحَارِسُ.',
		own('يَفْتَحُ dari D-03 (fataha); sisanya token contoh G-04/G-05.')
	),
	authored(
		'rel-return-lesson',
		FAM.relative,
		'relative-clauses',
		'relative',
		[
			span('topic', 'main', 'Benda yang diterangkan', [
				noun('الدَّرْسُ', 'pelajaran itu', 'Mubtada', 'raf', 'ḍamma', 'curr-dars', 'm sg def')
			]),
			span('relative', 'link', 'Isim mawṣūl', [
				{ token: { arabic: 'الَّذِي', gloss: 'yang', role: 'Isim mawṣūl' }, slot: alladhi }
			]),
			span('sila', 'relative', 'Ḍamīr -هُ kembali ke الدَّرْسُ', [
				verbPart(
					'قَرَأْتُهُ',
					'saya membacanya',
					'Fi‘il + subjek + dhamir objek',
					sila('fiil-qaraa', '1 sg perf act')
				)
			]),
			span('predicate', 'main', 'Khabar utama', [
				adjective('مُفِيدٌ', 'bermanfaat', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-mufid', 'm sg indef')
			])
		],
		'Pelajaran yang saya baca itu bermanfaat.',
		'Sufiks ـهُ pada قَرَأْتُهُ adalah ‘ā’id yang merujuk kepada الدَّرْسُ (maskulin); jangan dipisahkan dengan spasi.',
		own('Semua token adalah token contoh G-04/G-05; hanya kepala frasa yang diganti.')
	),
	authored(
		'rel-return-book-easy',
		FAM.relative,
		'relative-clauses',
		'relative',
		[
			span('topic', 'main', 'Benda yang diterangkan', [
				noun('الْكِتَابُ', 'buku itu', 'Mubtada', 'raf', 'ḍamma', 'msa-kitab', 'm sg def')
			]),
			span('relative', 'link', 'Isim mawṣūl', [
				{ token: { arabic: 'الَّذِي', gloss: 'yang', role: 'Isim mawṣūl' }, slot: alladhi }
			]),
			span('sila', 'relative', 'Ḍamīr -هُ kembali ke الْكِتَابُ', [
				verbPart(
					'قَرَأْتُهُ',
					'saya membacanya',
					'Fi‘il + subjek + dhamir objek',
					sila('fiil-qaraa', '1 sg perf act')
				)
			]),
			span('predicate', 'main', 'Khabar utama', [
				adjective('سَهْلٌ', 'mudah', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-sahl', 'm sg indef')
			])
		],
		'Buku yang saya baca itu mudah.',
		'ـهُ pada قَرَأْتُهُ adalah ‘ā’id: dhamir yang kembali kepada الَّذِي, yaitu الْكِتَابُ; khabar utama سَهْلٌ marfū‘.',
		own('Semua token adalah token contoh G-04/G-05.')
	),

	// ---- Syarat dan jawab ----------------------------------------------------------------
	original('if-study', FAM.condition, 'conditions', 'condition', [
		nonVerb('curr-in'),
		slot('curr-darasa', 'verb', '2 m sg impf act'),
		slot('curr-najaha', 'verb', '2 m sg impf act')
	]),
	original('if-read', FAM.condition, 'conditions', 'condition', [
		nonVerb('curr-in'),
		slot('fiil-qaraa', 'verb', '2 m sg impf act'),
		slot('curr-fahima', 'verb', '2 m sg impf act')
	]),
	authored(
		'if-study-understand',
		FAM.condition,
		'conditions',
		'condition',
		[
			span('link', 'link', 'Harf syarat jazm', [word('إِنْ', 'jika', 'Harf syarat', 'curr-in')]),
			span('condition', 'condition', 'Fi‘l asy-syarṭ', [
				verbPart(
					'تَدْرُسْ',
					'kamu belajar',
					'Fi‘il muḍāri‘; subjek tersirat',
					slot('curr-darasa', 'verb', '2 m sg impf act'),
					'jussive',
					'sukūn'
				)
			]),
			span('result', 'result', 'Jawāb asy-syarṭ', [
				verbPart(
					'تَفْهَمْ',
					'kamu memahami',
					'Fi‘il muḍāri‘; subjek tersirat',
					slot('curr-fahima', 'verb', '2 m sg impf act'),
					'jussive',
					'sukūn'
				)
			])
		],
		'Jika kamu belajar, kamu akan memahami.',
		'إِنْ menjazmkan kedua muḍāri‘: تَدْرُسْ (syarat) dan تَفْهَمْ (jawab), keduanya dengan sukūn.',
		own(
			'Kedua fi‘il adalah token contoh G-05 yang sudah ada; hanya pasangan syarat–jawab yang baru.'
		)
	),
	authored(
		'if-read-succeed',
		FAM.condition,
		'conditions',
		'condition',
		[
			span('link', 'link', 'Harf syarat jazm', [word('إِنْ', 'jika', 'Harf syarat', 'curr-in')]),
			span('condition', 'condition', 'Fi‘l asy-syarṭ', [
				verbPart(
					'تَقْرَأْ',
					'kamu membaca',
					'Fi‘il muḍāri‘',
					slot('fiil-qaraa', 'verb', '2 m sg impf act'),
					'jussive',
					'sukūn'
				)
			]),
			span('result', 'result', 'Jawāb asy-syarṭ', [
				verbPart(
					'تَنْجَحْ',
					'kamu berhasil',
					'Fi‘il muḍāri‘',
					slot('curr-najaha', 'verb', '2 m sg impf act'),
					'jussive',
					'sukūn'
				)
			])
		],
		'Jika kamu membaca, kamu akan berhasil.',
		'Dua fi‘il muḍāri‘ menjadi majzūm; terjemahan Indonesia tidak perlu menyalin sukūn.',
		own(
			'Kedua fi‘il adalah token contoh G-05 yang sudah ada; hanya pasangan syarat–jawab yang baru.'
		)
	),
	// ======================================================================================
	// Delapan kartu yang tadinya statis (issue #18). Setiap keluarga punya templat dan validator
	// sendiri di clause-card-constraints.ts; kalimat ditulis untuk proyek dari bentuk yang
	// sudah tercatat di kartu G-05 atau di tabel D-03.
	// ======================================================================================

	// ---- Syarat dengan jawāb nominal berawalan فَـ ---------------------------------------
	original('if-nominal-result', FAM.conditionNominal, 'conditions', 'condition-nominal', [
		nonVerb('curr-in'),
		slot('curr-darasa', 'verb', '2 m sg impf act'),
		faAnta,
		slot('curr-najih', 'adjective', 'm sg indef')
	]),
	authored(
		'cn-understand',
		FAM.conditionNominal,
		'conditions',
		'condition-nominal',
		[
			span('link', 'link', 'Harf syarat jazm', [word('إِنْ', 'jika', 'Harf syarat', 'curr-in')]),
			span('condition', 'condition', 'Fi‘l asy-syarṭ', [
				conditionVerbPart('تَفْهَمْ', 'kamu paham', 'curr-fahima')
			]),
			span('result', 'result', 'فَـ menghubungkan jawāb nominal', [
				faAntaPart,
				adjective(
					'نَاجِحٌ',
					'berhasil',
					'Khabar marfū‘',
					'raf',
					'tanwin ḍamm',
					'curr-najih',
					'm sg indef'
				)
			])
		],
		'Jika kamu paham, kamu berhasil.',
		'Jawāb berupa jumlah ismiyyah, sehingga diawali فَـ; تَفْهَمْ majzūm oleh إِنْ, sedangkan نَاجِحٌ adalah khabar marfū‘, bukan fi‘il majzūm.',
		own(
			'Semua kata adalah token contoh G-05 yang sudah ada; hanya pasangan syarat–jawāb yang baru.'
		)
	),
	authored(
		'cn-study-diligent',
		FAM.conditionNominal,
		'conditions',
		'condition-nominal',
		[
			span('link', 'link', 'Harf syarat jazm', [word('إِنْ', 'jika', 'Harf syarat', 'curr-in')]),
			span('condition', 'condition', 'Fi‘l asy-syarṭ', [
				conditionVerbPart('تَدْرُسْ', 'kamu belajar', 'curr-darasa')
			]),
			span('result', 'result', 'فَـ menghubungkan jawāb nominal', [
				faAntaPart,
				adjective(
					'مُجْتَهِدٌ',
					'rajin',
					'Khabar marfū‘',
					'raf',
					'tanwin ḍamm',
					'curr-mujtahid',
					'm sg indef'
				)
			])
		],
		'Jika kamu belajar, kamu rajin.',
		'Jawāb nominal فَأَنْتَ مُجْتَهِدٌ diawali فَـ; تَدْرُسْ majzūm oleh إِنْ dan مُجْتَهِدٌ adalah khabar marfū‘.',
		own(
			'Semua kata adalah token contoh G-05 yang sudah ada; hanya pasangan syarat–jawāb yang baru.'
		)
	),

	// ---- Sebab dengan لِأَنَّ -------------------------------------------------------------
	original('because-sentence', FAM.reasonAnna, 'reasons', 'reason-anna', [
		slot('msa-talib', 'noun', 'm sg def'),
		slot('curr-farih', 'adjective', 'm sg indef'),
		nonVerb('curr-li-anna'),
		dars,
		slot('msa-sahl', 'adjective', 'm sg indef')
	]),
	authored(
		'ra-book-useful',
		FAM.reasonAnna,
		'reasons',
		'reason-anna',
		[
			span('main', 'main', 'Keadaan utama', [
				noun('الطَّالِبُ', 'murid itu', 'Mubtada', 'raf', 'ḍamma', 'msa-talib', 'm sg def'),
				adjective('فَرِحٌ', 'senang', 'Khabar', 'raf', 'tanwin ḍamm', 'curr-farih', 'm sg indef')
			]),
			span('link', 'link', 'لِـ + أَنَّ memperkenalkan sebab', [
				word('لِأَنَّ', 'karena', 'Harf ta‘līl + nāsikh', 'curr-li-anna')
			]),
			span('reason', 'reason', 'Jumlah sebab', [
				noun('الْكِتَابَ', 'buku itu', 'Ism anna', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def'),
				adjective(
					'مُفِيدٌ',
					'bermanfaat',
					'Khabar anna',
					'raf',
					'tanwin ḍamm',
					'msa-mufid',
					'm sg indef'
				)
			])
		],
		'Murid itu senang karena buku itu bermanfaat.',
		'الْكِتَابَ adalah ism أَنَّ sehingga manṣūb; مُفِيدٌ adalah khabar-nya sehingga marfū‘.',
		own('Semua kata adalah token contoh G-04/G-05 yang sudah ada.')
	),
	authored(
		'ra-book-easy',
		FAM.reasonAnna,
		'reasons',
		'reason-anna',
		[
			span('main', 'main', 'Keadaan utama', [
				noun('الطَّالِبُ', 'murid itu', 'Mubtada', 'raf', 'ḍamma', 'msa-talib', 'm sg def'),
				adjective('فَرِحٌ', 'senang', 'Khabar', 'raf', 'tanwin ḍamm', 'curr-farih', 'm sg indef')
			]),
			span('link', 'link', 'لِـ + أَنَّ memperkenalkan sebab', [
				word('لِأَنَّ', 'karena', 'Harf ta‘līl + nāsikh', 'curr-li-anna')
			]),
			span('reason', 'reason', 'Jumlah sebab', [
				noun('الْكِتَابَ', 'buku itu', 'Ism anna', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def'),
				adjective('سَهْلٌ', 'mudah', 'Khabar anna', 'raf', 'tanwin ḍamm', 'msa-sahl', 'm sg indef')
			])
		],
		'Murid itu senang karena buku itu mudah.',
		'الْكِتَابَ adalah ism أَنَّ sehingga manṣūb; سَهْلٌ adalah khabar-nya sehingga marfū‘.',
		own('Semua kata adalah token contoh G-04/G-05 yang sudah ada.')
	),
	authored(
		'ra-girl',
		FAM.reasonAnna,
		'reasons',
		'reason-anna',
		[
			span('main', 'main', 'Keadaan utama', [
				noun('الطَّالِبَةُ', 'siswi itu', 'Mubtada', 'raf', 'ḍamma', 'curr-talibah', 'f sg def'),
				adjectiveVariant(
					'فَرِحَةٌ',
					'senang',
					'Khabar',
					'raf',
					'tanwin ḍamm',
					'curr-farih',
					'f sg indef',
					'فَرِحٌ'
				)
			]),
			span('link', 'link', 'لِـ + أَنَّ memperkenalkan sebab', [
				word('لِأَنَّ', 'karena', 'Harf ta‘līl + nāsikh', 'curr-li-anna')
			]),
			span('reason', 'reason', 'Jumlah sebab', [
				noun('الدَّرْسَ', 'pelajaran itu', 'Ism anna', 'nasb', 'fatḥa', 'curr-dars', 'm sg def'),
				adjective('سَهْلٌ', 'mudah', 'Khabar anna', 'raf', 'tanwin ḍamm', 'msa-sahl', 'm sg indef')
			])
		],
		'Siswi itu senang karena pelajaran itu mudah.',
		'Khabar mengikuti mubtada’ feminin (فَرِحَةٌ); klausa sebab tidak berubah: الدَّرْسَ manṣūb sebagai ism أَنَّ.',
		own('فَرِحَةٌ disusun dari فَرِحٌ sebagai bentuk feminin; sisanya token contoh G-05.')
	),

	// ---- Sebab dengan بِسَبَبِ ------------------------------------------------------------
	original('because-of-noun', FAM.reasonNoun, 'reasons', 'reason-prepositional', [
		slot('wikt-ghaba', 'verb', '3 m sg perf act'),
		slot('msa-talib', 'noun', 'm sg def'),
		slot('curr-bi-sabab', 'noun', 'm sg'),
		slot('curr-maradh', 'noun', 'm sg def')
	]),
	authored(
		'rn-teacher',
		FAM.reasonNoun,
		'reasons',
		'reason-prepositional',
		[
			span('main', 'main', 'Kejadian utama', [
				verbPart('غَابَ', 'tidak hadir', 'Fi‘il māḍī', slot('wikt-ghaba', 'verb', '3 m sg perf act')),
				noun('الْمُعَلِّمُ', 'guru itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-muallim', 'm sg def')
			]),
			span('reason', 'reason', 'Frasa sebab, bukan jumlah sesudah anna', [
				noun(
					'بِسَبَبِ',
					'karena',
					'Bi + sabab sebagai isim majrūr',
					'jarr',
					'kasra',
					'curr-bi-sabab',
					'm sg'
				),
				noun('الْمَرَضِ', 'sakit', 'Muḍāf ilaih', 'jarr', 'kasra', 'curr-maradh', 'm sg def')
			])
		],
		'Guru itu tidak hadir karena sakit.',
		'بِسَبَبِ الْمَرَضِ adalah frasa sebab; الْمَرَضِ majrūr sebagai muḍāf ilaih.',
		own('Semua kata adalah token contoh G-05 yang sudah ada; hanya fā‘il yang diganti.')
	),
	authored(
		'rn-girl',
		FAM.reasonNoun,
		'reasons',
		'reason-prepositional',
		[
			span('main', 'main', 'Kejadian utama', [
				variantVerb(
					'غَابَتِ',
					'tidak hadir',
					'Fi‘il māḍī + tā’ ta’nīts',
					'wikt-ghaba',
					'3 f sg perf act',
					'غَابَ'
				),
				noun('الطَّالِبَةُ', 'siswi itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-talibah', 'f sg def')
			]),
			span('reason', 'reason', 'Frasa sebab, bukan jumlah sesudah anna', [
				noun(
					'بِسَبَبِ',
					'karena',
					'Bi + sabab sebagai isim majrūr',
					'jarr',
					'kasra',
					'curr-bi-sabab',
					'm sg'
				),
				noun('الْمَرَضِ', 'sakit', 'Muḍāf ilaih', 'jarr', 'kasra', 'curr-maradh', 'm sg def')
			])
		],
		'Siswi itu tidak hadir karena sakit.',
		'Fi‘il feminin (غَابَتْ) karena fā‘ilnya siswi. Tā’ ta’nīts yang sukun diberi kasra (غَابَتِ) agar tidak bertemu dua huruf mati ketika disambung dengan ال-; kasra ini bukan tanda i‘rab. Frasa sebab tidak berubah.',
		own('غَابَتِ disusun dari غَابَ sebagai bentuk feminin; sisanya token contoh G-05.')
	),

	// ---- Kontras dengan لَكِنَّ + isim -----------------------------------------------------
	original('but-font', FAM.contrastNoun, 'contrast', 'contrast-lakinna', [
		slot('msa-kitab', 'noun', 'm sg def'),
		slot('msa-saghir', 'adjective', 'm sg indef'),
		nonVerb('curr-lakinna'),
		slot('curr-khatt', 'noun', 'm sg def'),
		slot('msa-kabir', 'adjective', 'm sg indef')
	]),
	authored(
		'cf-house-small',
		FAM.contrastNoun,
		'contrast',
		'contrast-lakinna',
		[
			span('main', 'main', 'Informasi pertama', [
				noun('الْبَيْتُ', 'rumah itu', 'Mubtada', 'raf', 'ḍamma', 'msa-bayt', 'm sg def', {
					from: 'الْبَيْتِ'
				}),
				adjective('صَغِيرٌ', 'kecil', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-saghir', 'm sg indef')
			]),
			span('link', 'link', 'Harf nāsikh untuk kontras', [
				word('لَكِنَّ', 'tetapi', 'Harf nāsikh', 'curr-lakinna')
			]),
			span('contrast', 'contrast', 'Informasi pembanding', [
				noun('الْبَابَ', 'pintunya', 'Ism lakinna', 'nasb', 'fatḥa', 'bab', 'm sg def'),
				adjective(
					'كَبِيرٌ',
					'besar',
					'Khabar lakinna',
					'raf',
					'tanwin ḍamm',
					'msa-kabir',
					'm sg indef'
				)
			])
		],
		'Rumah itu kecil, tetapi pintunya besar.',
		'لَكِنَّ menashabkan الْبَابَ sebagai ism-nya; كَبِيرٌ adalah khabar yang marfū‘.',
		own('الْبَيْتُ disusun dari الْبَيْتِ (kasus nominatif); kata lain adalah token contoh G-04/G-05.')
	),
	authored(
		'cf-house-large',
		FAM.contrastNoun,
		'contrast',
		'contrast-lakinna',
		[
			span('main', 'main', 'Informasi pertama', [
				noun('الْبَيْتُ', 'rumah itu', 'Mubtada', 'raf', 'ḍamma', 'msa-bayt', 'm sg def', {
					from: 'الْبَيْتِ'
				}),
				adjective('كَبِيرٌ', 'besar', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-kabir', 'm sg indef')
			]),
			span('link', 'link', 'Harf nāsikh untuk kontras', [
				word('لَكِنَّ', 'tetapi', 'Harf nāsikh', 'curr-lakinna')
			]),
			span('contrast', 'contrast', 'Informasi pembanding', [
				noun('الْبَابَ', 'pintunya', 'Ism lakinna', 'nasb', 'fatḥa', 'bab', 'm sg def'),
				adjective(
					'صَغِيرٌ',
					'kecil',
					'Khabar lakinna',
					'raf',
					'tanwin ḍamm',
					'msa-saghir',
					'm sg indef'
				)
			])
		],
		'Rumah itu besar, tetapi pintunya kecil.',
		'لَكِنَّ menashabkan الْبَابَ sebagai ism-nya; صَغِيرٌ adalah khabar yang marfū‘.',
		own('الْبَيْتُ disusun dari الْبَيْتِ (kasus nominatif); kata lain adalah token contoh G-04/G-05.')
	),

	// ---- Kontras dengan لَكِنَّهُ ------------------------------------------------------------
	original('but-lesson', FAM.contrastPronoun, 'contrast', 'contrast-pronoun', [
		dars,
		slot('msa-tawil', 'adjective', 'm sg indef'),
		nonVerb('curr-lakinnahu'),
		mufid
	]),
	authored(
		'cp-book-small',
		FAM.contrastPronoun,
		'contrast',
		'contrast-pronoun',
		[
			span('main', 'main', 'Keadaan awal', [
				noun('الْكِتَابُ', 'buku itu', 'Mubtada', 'raf', 'ḍamma', 'msa-kitab', 'm sg def'),
				adjective('صَغِيرٌ', 'kecil', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-saghir', 'm sg indef')
			]),
			span('link', 'link', 'Lakinna + dhamir sebagai ism-nya', [
				word('لَكِنَّهُ', 'tetapi ia', 'لَكِنَّ + dhamir ism', 'curr-lakinnahu')
			]),
			span('contrast', 'contrast', 'Khabar lakinna', [
				adjective(
					'مُفِيدٌ',
					'bermanfaat',
					'Khabar lakinna',
					'raf',
					'tanwin ḍamm',
					'msa-mufid',
					'm sg indef'
				)
			])
		],
		'Buku itu kecil, tetapi bermanfaat.',
		'Dhamir ـهُ pada لَكِنَّهُ menjadi ism lakinna dan kembali ke الْكِتَابُ (maskulin); مُفِيدٌ tetap marfū‘.',
		own('Semua kata adalah token contoh G-04/G-05 yang sudah ada.')
	),
	authored(
		'cp-book-long',
		FAM.contrastPronoun,
		'contrast',
		'contrast-pronoun',
		[
			span('main', 'main', 'Keadaan awal', [
				noun('الْكِتَابُ', 'buku itu', 'Mubtada', 'raf', 'ḍamma', 'msa-kitab', 'm sg def'),
				adjective('طَوِيلٌ', 'panjang', 'Khabar', 'raf', 'tanwin ḍamm', 'msa-tawil', 'm sg indef')
			]),
			span('link', 'link', 'Lakinna + dhamir sebagai ism-nya', [
				word('لَكِنَّهُ', 'tetapi ia', 'لَكِنَّ + dhamir ism', 'curr-lakinnahu')
			]),
			span('contrast', 'contrast', 'Khabar lakinna', [
				adjective(
					'مُفِيدٌ',
					'bermanfaat',
					'Khabar lakinna',
					'raf',
					'tanwin ḍamm',
					'msa-mufid',
					'm sg indef'
				)
			])
		],
		'Buku itu panjang, tetapi bermanfaat.',
		'Dhamir ـهُ pada لَكِنَّهُ menjadi ism lakinna dan kembali ke الْكِتَابُ (maskulin); مُفِيدٌ tetap marfū‘.',
		own('Semua kata adalah token contoh G-04/G-05 yang sudah ada.')
	),

	// ---- Ḥāl mufrad ---------------------------------------------------------------------------
	original('circumstance', FAM.hal, 'adjuncts', 'hal-mufrad', [
		slot('wikt-jaa', 'verb', '3 m sg perf act'),
		slot('msa-talib', 'noun', 'm sg def'),
		slot('curr-mubtasim', 'adjective', 'm sg indef')
	]),
	authored(
		'hl-teacher',
		FAM.hal,
		'adjuncts',
		'hal-mufrad',
		[
			span('main', 'main', 'Peristiwa utama', [
				verbPart(
					'دَخَلَ',
					'telah masuk',
					'Fi‘il māḍī',
					slot('wikt-dakhala', 'verb', '3 m sg perf act')
				),
				noun('الْمُعَلِّمُ', 'guru itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-muallim', 'm sg def')
			]),
			span('hal', 'circumstance', 'Keadaan saat kejadian', [halAdjective('مُبْتَسِمًا', 'm sg indef')])
		],
		'Guru itu masuk sambil tersenyum.',
		'مُبْتَسِمًا menyatakan keadaan guru saat masuk, bukan objek dari دَخَلَ.',
		own('Semua kata adalah token contoh G-05 yang sudah ada; hanya fi‘il dan fā‘il yang diganti.')
	),
	authored(
		'hl-guard',
		FAM.hal,
		'adjuncts',
		'hal-mufrad',
		[
			span('main', 'main', 'Peristiwa utama', [
				verbPart('جَاءَ', 'telah datang', 'Fi‘il māḍī', slot('wikt-jaa', 'verb', '3 m sg perf act')),
				noun('الْحَارِسُ', 'penjaga itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-haris', 'm sg def')
			]),
			span('hal', 'circumstance', 'Keadaan saat kejadian', [halAdjective('مُبْتَسِمًا', 'm sg indef')])
		],
		'Penjaga itu datang sambil tersenyum.',
		'مُبْتَسِمًا menyatakan keadaan penjaga saat datang.',
		own('Semua kata adalah token contoh G-04/G-05 yang sudah ada.')
	),
	authored(
		'hl-girl',
		FAM.hal,
		'adjuncts',
		'hal-mufrad',
		[
			span('main', 'main', 'Peristiwa utama', [
				variantVerb(
					'جَاءَتِ',
					'telah datang',
					'Fi‘il māḍī + tā’ ta’nīts',
					'wikt-jaa',
					'3 f sg perf act',
					'جَاءَ'
				),
				noun('الطَّالِبَةُ', 'siswi itu', 'Fā‘il', 'raf', 'ḍamma', 'curr-talibah', 'f sg def')
			]),
			span('hal', 'circumstance', 'Keadaan saat kejadian', [
				adjectiveVariant(
					'مُبْتَسِمَةً',
					'sambil tersenyum',
					'Ḥāl',
					'nasb',
					'tanwin fatḥ',
					'curr-mubtasim',
					'f sg indef',
					'مُبْتَسِمًا'
				)
			])
		],
		'Siswi itu datang sambil tersenyum.',
		'Ḥāl mengikuti jenis ṣāḥib al-ḥāl yang feminin: مُبْتَسِمَةً. Tā’ ta’nīts pada جَاءَتْ diberi kasra (جَاءَتِ) agar tidak bertemu dua huruf mati ketika disambung dengan ال-; kasra ini bukan tanda i‘rab.',
		own('جَاءَتِ dan مُبْتَسِمَةً disusun dari جَاءَ dan مُبْتَسِمًا sebagai bentuk feminin.')
	),

	// ---- Istitsnā’ dari kalimat positif lengkap -----------------------------------------------
	original('exception', FAM.istitsna, 'adjuncts', 'istitsna-positive', [
		slot('wikt-hadara', 'verb', '3 m sg perf act'),
		slot('msa-talib', 'noun', 'm pl def'),
		nonVerb('curr-illa'),
		slot('msa-talib', 'noun', 'm sg indef')
	]),
	authored(
		'ex-came',
		FAM.istitsna,
		'adjuncts',
		'istitsna-positive',
		[
			span('main', 'main', 'Pernyataan positif lengkap', [
				verbPart('جَاءَ', 'telah datang', 'Fi‘il māḍī', slot('wikt-jaa', 'verb', '3 m sg perf act')),
				mustatsnaGroup
			]),
			span('link', 'link', 'Partikel pengecualian', [
				word('إِلَّا', 'kecuali', 'Adāt istitsnā’', 'curr-illa')
			]),
			span('exception', 'exception', 'Mustatsnā', [mustatsnaMember])
		],
		'Para murid datang, kecuali seorang murid.',
		'Dalam pernyataan positif lengkap, طَالِبًا menjadi mustatsnā manṣūb.',
		own('Semua kata adalah token contoh G-05 yang sudah ada; hanya fi‘il yang diganti.')
	),
	authored(
		'ex-entered',
		FAM.istitsna,
		'adjuncts',
		'istitsna-positive',
		[
			span('main', 'main', 'Pernyataan positif lengkap', [
				verbPart(
					'دَخَلَ',
					'telah masuk',
					'Fi‘il māḍī',
					slot('wikt-dakhala', 'verb', '3 m sg perf act')
				),
				mustatsnaGroup
			]),
			span('link', 'link', 'Partikel pengecualian', [
				word('إِلَّا', 'kecuali', 'Adāt istitsnā’', 'curr-illa')
			]),
			span('exception', 'exception', 'Mustatsnā', [mustatsnaMember])
		],
		'Para murid masuk, kecuali seorang murid.',
		'Dalam pernyataan positif lengkap, طَالِبًا menjadi mustatsnā manṣūb.',
		own('Semua kata adalah token contoh G-05 yang sudah ada; hanya fi‘il yang diganti.')
	),
	authored(
		'ex-sat',
		FAM.istitsna,
		'adjuncts',
		'istitsna-positive',
		[
			span('main', 'main', 'Pernyataan positif lengkap', [
				verbPart(
					'جَلَسَ',
					'telah duduk',
					'Fi‘il māḍī',
					slot('wikt-jalasa', 'verb', '3 m sg perf act')
				),
				mustatsnaGroup
			]),
			span('link', 'link', 'Partikel pengecualian', [
				word('إِلَّا', 'kecuali', 'Adāt istitsnā’', 'curr-illa')
			]),
			span('exception', 'exception', 'Mustatsnā', [mustatsnaMember])
		],
		'Para murid duduk, kecuali seorang murid.',
		'Dalam pernyataan positif lengkap, طَالِبًا menjadi mustatsnā manṣūb.',
		own('Semua kata adalah token contoh G-05 yang sudah ada; hanya fi‘il yang diganti.')
	),

	// ---- Tamyīz bilangan 11–99 ----------------------------------------------------------------
	original('number-tamyiz', FAM.numberTamyiz, 'adjuncts', 'number-tamyiz', [
		slot('curr-ishtara', 'verb', '1 sg perf act'),
		slot('curr-ishrun', 'noun', 'm pl indef'),
		slot('msa-kitab', 'noun', 'm sg indef')
	]),
	authored(
		'nt-read',
		FAM.numberTamyiz,
		'adjuncts',
		'number-tamyiz',
		[
			span('main', 'main', 'Fi‘il, pelaku dan bilangan', [
				verbPart('قَرَأَ', 'telah membaca', 'Fi‘il māḍī', d03('fiil-qaraa', 'past')),
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def'),
				ishrun
			]),
			span('spec', 'specification', 'Penjelas bilangan', [
				noun('كِتَابًا', 'buku', 'Tamyīz bilangan', 'nasb', 'tanwin fatḥ', 'msa-kitab', 'm sg indef')
			])
		],
		'Murid itu membaca dua puluh buku.',
		'كِتَابًا menjelaskan yang dihitung; setelah عِشْرِينَ, tamyīz berupa mufrad manṣūb. Fā‘il قَرَأَ adalah الطَّالِبُ.',
		own('Semua kata adalah token contoh G-05 atau D-03; hanya fā‘il dan fi‘il yang diganti.')
	),
	authored(
		'nt-write-letters',
		FAM.numberTamyiz,
		'adjuncts',
		'number-tamyiz',
		[
			span('main', 'main', 'Fi‘il, pelaku dan bilangan', [
				verbPart('كَتَبَ', 'telah menulis', 'Fi‘il māḍī', d03('fiil-kataba', 'past')),
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def'),
				ishrun
			]),
			span('spec', 'specification', 'Penjelas bilangan', [
				noun(
					'رِسَالَةً',
					'surat',
					'Tamyīz bilangan',
					'nasb',
					'tanwin fatḥ',
					'msa-risalah',
					'f sg indef',
					{
						from: 'الرِّسَالَةَ'
					}
				)
			])
		],
		'Murid itu menulis dua puluh surat.',
		'رِسَالَةً tunggal dan manṣūb sebagai tamyīz; عِشْرِينَ berbentuk sama untuk benda mudzakkar maupun mu’annats, dan di sini manṣūb dengan yā’ sebagai maf‘ūl bih.',
		own('رِسَالَةً disusun dari الرِّسَالَةَ (nakirah); kata lain adalah token contoh G-05 atau D-03.')
	),
	// ---- KB-04: contoh baru G-05 (sebab dan kontras) --------------------------------------
	original('because-school-big', FAM.reasonAnna, 'reasons', 'reason-anna', [
		slot('msa-talib', 'noun', 'm sg def'),
		slot('curr-farih', 'adjective', 'm sg indef'),
		nonVerb('curr-li-anna'),
		slot('msa-madrasah', 'noun', 'f sg def'),
		slot('msa-kabir', 'adjective', 'f sg indef')
	]),
	original('because-teacher-book', FAM.reasonAnna, 'reasons', 'reason-anna', [
		slot('mudarris', 'noun', 'm sg def'),
		slot('curr-farih', 'adjective', 'm sg indef'),
		nonVerb('curr-li-anna'),
		slot('msa-kitab', 'noun', 'm sg def'),
		slot('msa-jadid', 'adjective', 'm sg indef')
	]),
	original('but-room', FAM.contrastNoun, 'contrast', 'contrast-lakinna', [
		slot('ghurfah', 'noun', 'f sg def'),
		slot('msa-saghir', 'adjective', 'f sg indef'),
		nonVerb('curr-lakinna'),
		slot('msa-madrasah', 'noun', 'f sg def'),
		slot('msa-kabir', 'adjective', 'f sg indef')
	]),
	original('but-school-house', FAM.contrastNoun, 'contrast', 'contrast-lakinna', [
		slot('msa-madrasah', 'noun', 'f sg def'),
		slot('msa-saghir', 'adjective', 'f sg indef'),
		nonVerb('curr-lakinna'),
		slot('msa-bayt', 'noun', 'm sg def'),
		slot('msa-kabir', 'adjective', 'm sg indef')
	])
];

export const clauseGaps: readonly FrameGap[] = [
	{
		id: 'gap-relative-feminine-return',
		family: FAM.relative,
		label: 'Isim mawṣūl feminin dengan dhamir ‘ā’id ـهَا (الَّتِي + fi‘il + ـهَا)',
		surfaces: ['الَّتِي'],
		reason:
			'Token utuh dengan sufiks feminin ـهَا (seperti قَرَأْتُهَا) belum tercatat; hanya ـهُ pada قَرَأْتُهُ yang ada di data.'
	},
	{
		id: 'gap-relative-dual-plural',
		family: FAM.relative,
		label: 'Isim mawṣūl mutsanna dan jamak',
		surfaces: [],
		reason:
			'Bentuk relatif mutsanna dan jamak tidak dibahas pada tahap pengantar ini dan belum tercatat pada data.'
	},
	{
		id: 'gap-athaf-fa',
		family: FAM.actions,
		label: 'Penghubung فَ pada fi‘il kedua',
		surfaces: ['فَ'],
		reason:
			'Contoh فَ + fi‘il belum tercatat pada data; hanya وَ yang dikurasi untuk dua tindakan berurutan.'
	},
	{
		id: 'gap-condition-other',
		family: FAM.condition,
		label: 'Syarat dengan إِذَا atau jawab nominal dengan فَ',
		surfaces: ['إِذَا'],
		reason:
			'Contoh إِنْ dengan jawab nominal (فَأَنْتَ نَاجِحٌ) belum punya pasangan alternatif yang dicatat; إِذَا berperilaku berbeda dan tidak dikurasi.'
	},
	{
		id: 'gap-contrast-pronoun-other',
		family: FAM.contrastPronoun,
		label: 'Dhamir ـهَا atau ـهُمْ pada لَكِنَّ (لَكِنَّهَا، لَكِنَّهُمْ)',
		surfaces: [],
		reason:
			'Hanya لَكِنَّهُ untuk mubtada’ maskulin tunggal yang tercatat; bentuk feminin dan jamak belum tercatat sebagai token utuh.'
	},
	{
		id: 'gap-number-other-ranges',
		family: FAM.numberTamyiz,
		label: 'Bilangan 3–10, مِائَة dan أَلْف, atau puluhan lain',
		surfaces: [],
		reason:
			'Hanya عِشْرِينَ yang tercatat. Bilangan 11–99 mengikuti pola yang sama (benda yang dihitung tunggal dan manṣūb), tetapi bentuknya belum tercatat. Bilangan 3–10 diikuti benda jamak majrūr, sedangkan مِائَة dan أَلْف diikuti benda tunggal majrūr; kaidahnya ada di kelompok “Tamyīz bilangan”.'
	},
	{
		id: 'gap-istitsna-negative',
		family: FAM.istitsna,
		label: 'Istitsnā’ dalam kalimat negatif (misalnya sesudah مَا), atau kalimat tak lengkap',
		surfaces: [],
		reason:
			'Hanya pernyataan positif lengkap yang dikurasi di sini. Kasus mustatsnā pada kalimat negatif dan tak lengkap bergantung pada jenis kalimat dan dibahas di kelompok “Istitsnā’ negatif dan tak lengkap”.'
	},
	{
		id: 'gap-hal-clause',
		family: FAM.hal,
		label: 'Ḥāl berupa klausa nominal atau verbal',
		surfaces: [],
		reason:
			'Hanya ḥāl satu kata (mufrad) yang dikurasi di sini. Jumlah ḥāliyyah memerlukan pengikat (rābiṭ), yaitu wāw al-ḥāl dan/atau ḍamīr yang kembali ke ṣāḥib al-ḥāl, dan dibahas di kelompok “Ḥāl”.'
	}
];
