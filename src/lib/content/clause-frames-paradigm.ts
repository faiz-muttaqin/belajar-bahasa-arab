/**
 * D-05c (extension): G-05 condition frames whose verbs are cells of the recorded paradigm table.
 *
 * Each pair shows how the jazm after إِنْ looks on a sound, a hollow, a defective and an
 * assimilated verb. The Arabic is read from the table. The sentences are minimal pairs for the
 * form of the jussive; they are not claims about idiom. Everything stays `draft`.
 */
import type { ClauseFrame } from './clause-frames.js';
import { authored, FAM, own, span, verbPart, word } from './clause-frames.js';
import { paradigmCell } from './frame-authoring.js';

function jussive(verbId: string, gloss: string, role: string) {
	const cell = paradigmCell(verbId, 'active', 'jussive', '2ms');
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
	)
];
