/**
 * D-05c (extension): G-05 condition frames whose verbs are cells of the recorded paradigm table.
 *
 * Each pair shows how the jazm after إِنْ looks on a sound, a hollow, a defective and an
 * assimilated verb. The Arabic is read from the table. The sentences are minimal pairs for the
 * form of the jussive; they are not claims about idiom. Everything stays `draft`.
 */
import type { ClauseFrame } from './clause-frames.js';
import { authored, FAM, noun, own, span, verbPart, word } from './clause-frames.js';
import { paradigmCell } from './frame-authoring.js';

function jussive(verbId: string, gloss: string, role: string) {
	const cell = paradigmCell(verbId, 'active', 'jussive', '2ms');
	return verbPart(cell.arabic, gloss, role, cell.meta, cell.mood, cell.marker);
}

/** A verb token from the table cell, optionally with the conjunction attached (one token). */
function cellVerb(
	verbId: string,
	tense: 'past' | 'present',
	person: '3ms',
	gloss: string,
	role: string,
	clitic?: 'وَ' | 'فَ'
) {
	const cell = paradigmCell(verbId, 'active', tense, person, clitic);
	return verbPart(cell.arabic, gloss, role, cell.meta, cell.mood, cell.marker);
}

function condition(
	id: string,
	conditionVerb: [string, string],
	resultVerb: [string, string],
	translation: string,
	explanation: string,
	note: string
): ClauseFrame {
	return authored(
		id,
		FAM.condition,
		'conditions',
		'condition',
		[
			span('link', 'link', 'Harf syarat jazm', [word('إِنْ', 'jika', 'Harf syarat', 'curr-in')]),
			span('condition', 'condition', 'Fi‘l asy-syarṭ', [
				jussive(conditionVerb[0], conditionVerb[1], 'Fi‘il muḍāri‘; subjek tersirat')
			]),
			span('result', 'result', 'Jawāb asy-syarṭ', [
				jussive(resultVerb[0], resultVerb[1], 'Fi‘il muḍāri‘; subjek tersirat')
			])
		],
		translation,
		explanation,
		own(note)
	);
}

export const paradigmClauseFrames: readonly ClauseFrame[] = [
	condition(
		'pd-if-sit-read',
		['wikt-jalasa', 'kamu duduk'],
		['fiil-qaraa', 'kamu membaca'],
		'Jika kamu duduk, kamu akan membaca.',
		'إِنْ menjazmkan kedua muḍāri‘: تَجْلِسْ (syarat) dan تَقْرَأْ (jawab), keduanya dengan sukūn. Pelaku أَنْتَ tersimpan di dalam kedua fi‘il (ḍamīr mustatir) dan tidak ditulis. Ejaan yang sama juga dipakai untuk هِيَ (dia perempuan); di sini artinya kamu.',
		'Kedua fi‘il adalah sel jazm orang kedua maskulin tunggal pada tabel tercatat.'
	),
	condition(
		'pd-if-read-find',
		['fiil-qaraa', 'kamu membaca'],
		['wikt-wajada', 'kamu menemukan'],
		'Jika kamu membaca, kamu akan menemukan.',
		'إِنْ menjazmkan kedua muḍāri‘: تَقْرَأْ dan تَجِدْ. Pada تَجِدْ, huruf و awal sudah gugur sejak muḍāri‘ (تَجِدُ), jadi pada jazm sukūn menggantikan ḍamma. Ejaan yang sama juga dipakai untuk هِيَ.',
		'Pasangan ini contoh bentuk jazm fi‘il mithāl, bukan ungkapan baku.'
	),
	condition(
		'pd-if-build-sell',
		['wikt-bana', 'kamu membangun'],
		['wikt-baa', 'kamu menjual'],
		'Jika kamu membangun, kamu akan menjual.',
		'Setelah إِنْ, تَبْنِي menjadi تَبْنِ: pada fi‘il nāqiṣ dalam bentuk tanpa akhiran ḍamīr, tanda jazm adalah gugurnya huruf ‘illat akhir (yā’). Setelah إِنْ, تَبِيعُ menjadi تَبِعْ: tanda jazm tetap sukūn, dan huruf ‘illat tengah gugur sebagai akibatnya. Kalimat ini memperlihatkan dua wujud tanda jazm. Ejaan yang sama juga dipakai untuk هِيَ.',
		'Pasangan minimal untuk membandingkan jazm fi‘il nāqiṣ dan ajwaf; bukan ungkapan baku.'
	),
	// ---- ‘Aṭf dengan fi‘il dari tabel ------------------------------------------------------
	authored(
		'pd-athaf-sell-find',
		FAM.actions,
		'coordination',
		'athaf-actions',
		[
			span('first', 'main', 'Tindakan pertama', [
				cellVerb('wikt-baa', 'past', '3ms', 'telah menjual', 'Fi‘il māḍī, ajwaf'),
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def'),
				noun('الْكِتَابَ', 'buku itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-kitab', 'm sg def')
			]),
			span('join', 'link', 'وَ melekat (tanpa spasi) pada fi‘il kedua', [
				cellVerb(
					'wikt-wajada',
					'past',
					'3ms',
					'dan telah menemukan',
					'وَ + fi‘il māḍī, mithāl; fā‘il tersirat هُوَ',
					'وَ'
				)
			]),
			span('next', 'main', 'Objek tindakan kedua', [
				noun('الرِّسَالَةَ', 'surat itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-risalah', 'f sg def')
			])
		],
		'Murid itu menjual buku itu dan menemukan surat itu.',
		'وَوَجَدَ ditulis tanpa spasi tetapi terdiri atas dua kata: وَ (huruf ‘aṭf, “dan”) dan وَجَدَ; wāw pertama adalah “dan”, wāw kedua huruf asli fi‘il. Pelaku kedua sama dengan pelaku pertama dan tidak ditulis ulang.',
		own(
			'Kedua fi‘il disalin dari sel tabel; وَ ditambahkan penulis. Pasangan ini contoh susunan, bukan ungkapan baku.'
		)
	),
	authored(
		'pd-athaf-build-read',
		FAM.actions,
		'coordination',
		'athaf-actions',
		[
			span('first', 'main', 'Tindakan pertama', [
				cellVerb('wikt-bana', 'past', '3ms', 'telah membangun', 'Fi‘il māḍī, nāqiṣ'),
				noun('الْأُسْتَاذُ', 'guru itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-ustadh', 'm sg def'),
				noun('الْبَيْتَ', 'rumah itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-bayt', 'm sg def', {
					from: 'الْبَيْتِ'
				})
			]),
			span('join', 'link', 'وَ melekat (tanpa spasi) pada fi‘il kedua', [
				cellVerb(
					'fiil-qaraa',
					'past',
					'3ms',
					'dan telah membaca',
					'وَ + fi‘il māḍī; fā‘il tersirat هُوَ',
					'وَ'
				)
			]),
			span('next', 'main', 'Objek tindakan kedua', [
				noun('الرِّسَالَةَ', 'surat itu', 'Maf‘ūl bih', 'nasb', 'fatḥa', 'msa-risalah', 'f sg def')
			])
		],
		'Guru itu membangun rumah itu dan membaca surat itu.',
		'Dua tindakan oleh pelaku yang sama; objek tiap tindakan manṣūb.',
		own(
			'Kedua fi‘il disalin dari sel tabel; الْبَيْتَ disusun dari الْبَيْتِ (contoh G-03); وَ ditambahkan penulis.'
		)
	),
	authored(
		'pd-then-sit-absent',
		FAM.then,
		'coordination',
		'athaf-sequence',
		[
			span('first', 'main', 'Kejadian pertama', [
				cellVerb('wikt-jalasa', 'past', '3ms', 'telah duduk', 'Fi‘il māḍī'),
				noun('الطَّالِبُ', 'murid itu', 'Fā‘il', 'raf', 'ḍamma', 'msa-talib', 'm sg def')
			]),
			span('then', 'link', 'Urutan dengan jeda', [
				word('ثُمَّ', 'kemudian', 'Huruf ‘aṭf', 'curr-thumma')
			]),
			span('second', 'result', 'Kejadian berikutnya', [
				cellVerb(
					'wikt-ghaba',
					'past',
					'3ms',
					'telah menghilang (juga: tidak hadir)',
					'Fi‘il māḍī, ajwaf; fā‘il tersirat هُوَ'
				)
			])
		],
		'Murid itu duduk, kemudian menghilang.',
		'ثُمَّ menandai urutan dengan jeda waktu, sedangkan وَ hanya menggabungkan tanpa menegaskan urutan. غَابَ adalah fi‘il ajwaf; pelakunya sama dengan pelaku pertama dan tidak ditulis ulang.',
		own('Kedua fi‘il disalin dari sel tabel.')
	)
];
