/**
 * VP-03 sequences for /kaidah/klausa/ (issue #18): three pairs of annotated clause examples where
 * a change in the clause shows a change of function.
 *
 * Both sentences of every pair are VP-01 annotations in clause-annotations.ts, so each Arabic form
 * a step mentions already exists as sourced, annotated content; no intermediate sentence is
 * invented. The Indonesian reasons are original teaching text. Everything stays `draft`
 * (ADR-004 D-9). Kept apart from change-sequences.ts so that the G-01/G-03 pilot stays unchanged.
 */
import { ajurrumiyyah } from './annotation-builders.js';
import { clauseAnnotations } from './clause-annotations.js';
import { clauseReferences } from './clause-sources.js';
import {
	resolveChangeSequence,
	type ChangeSequence,
	type ResolvedSequence
} from '#lib/domain/grammar/change-steps.js';
import type { AnnotationSource } from '#lib/domain/grammar/annotation.js';

const ownedLimits =
	'Pasangan kalimat ini contoh tertulis proyek. Langkah-langkahnya penjelasan proyek yang disusun dari anotasi bersumber; sumber hanya dipakai untuk memeriksa istilah dan kaidah. Masih draf dan belum ditinjau ustadz.';

const ref = (ruleId: string, index: number): AnnotationSource => {
	const found = clauseReferences[ruleId]![index]!;
	return { label: found.name, url: found.url, locator: found.locator };
};
const ajIstitsna = ajurrumiyyah('Bāb al-istitsnā’');
const ajAwamil = ajurrumiyyah(
	'Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (inna wa-akhawātuhā)'
);
const ajHal = ajurrumiyyah('Bāb al-ḥāl');

/** Pair 1: lākinna becomes lākin; a pronoun that was attached stands alone. */
const lakinnaToLakin: ChangeSequence = {
	id: 'cs-lakinna-ke-lakin',
	title: 'Dari lākinna ke lākin',
	intro:
		'Bandingkan “pelajaran itu panjang, tetapi ia bermanfaat” dengan lākinna dan dengan lākin. Satu huruf kehilangan tasydid, dan seluruh klausa sesudahnya berganti struktur.',
	placement: { kind: 'clause-rule', ruleId: 'lakin-lakinna' },
	before: 'cl-dars-tawil-lakinnahu-mufid',
	after: 'cl-dars-tawil-lakin-huwa-mufid',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Qaṭr an-Nadā menyebut lākin yang diringankan diabaikan (tuhmal); keterangan bahwa ḍamīr kemudian berdiri sendiri sebagai mubtada’ adalah penjelasan proyek dan perlu sumber tambahan.',
	steps: [
		{
			id: 'cs-lakinna-ke-lakin.s1',
			title: 'Tasydid hilang, ḍamīr melepas diri',
			changes: [
				{
					before: 'cl-dars-tawil-lakinnahu-mufid.t3',
					after: 'cl-dars-tawil-lakin-huwa-mufid.t3',
					aspect: 'form',
					summary: 'لَكِنَّهُ menjadi لَكِنْ. Tasydid hilang, dan ـهُ tidak lagi menempel pada harf.'
				},
				{
					after: 'cl-dars-tawil-lakin-huwa-mufid.t4',
					aspect: 'added',
					summary: 'هُوَ ditulis sebagai kata sendiri: ḍamīr yang tadinya menempel sebagai ـهُ.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'cl-dars-tawil-lakinnahu-mufid.t1',
					after: 'cl-dars-tawil-lakin-huwa-mufid.t1',
					note: 'الدَّرْسُ tidak berubah: tetap mubtada’ yang marfū‘.'
				},
				{
					before: 'cl-dars-tawil-lakinnahu-mufid.t2',
					after: 'cl-dars-tawil-lakin-huwa-mufid.t2',
					note: 'طَوِيلٌ tidak berubah: tetap khabar yang marfū‘.'
				}
			],
			reason:
				'لَكِنَّ bertasydid menaṣabkan isim, sehingga ḍamīr yang mengikutinya ditulis menempel sebagai ism-nya. Tanpa tasydid, لَكِنْ tidak bekerja, jadi ḍamīr tidak menjadi ism-nya dan berdiri sendiri sebagai هُوَ.',
			sources: [ref('lakin-lakinna', 0), ajAwamil]
		},
		{
			id: 'cs-lakinna-ke-lakin.s2',
			title: 'Fungsi khabar ikut berganti',
			changes: [
				{
					before: 'cl-dars-tawil-lakinnahu-mufid.t4',
					after: 'cl-dars-tawil-lakin-huwa-mufid.t5',
					aspect: 'role',
					summary: 'مُفِيدٌ tidak lagi menjadi khabar harf nāsikh, tetapi khabar dari mubtada’ هُوَ.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Tulisan dan harakat مُفِيدٌ sama pada kedua kalimat, dan ia tetap marfū‘. Yang berganti adalah tentang apa ia memberi kabar: tentang ism لَكِنَّ pada kalimat pertama, tentang mubtada’ هُوَ pada kalimat kedua.',
			sources: [ref('lakin-lakinna', 0), ajurrumiyyah('Bāb al-mubtada’ wa-l-khabar')]
		}
	]
};

/** Pair 2: a complete positive istitsnā’ becomes a complete negative one. */
const istitsnaPositiveToNegative: ChangeSequence = {
	id: 'cs-istitsna-positif-negatif',
	title: 'Istitsnā’ positif menjadi negatif',
	intro:
		'Bandingkan “para murid hadir, kecuali seorang murid” dengan bentuk negatifnya. Satu kata ditambahkan, makna berbalik (kini hanya satu murid yang hadir), dan akhir kata mustatsnā boleh berubah.',
	placement: { kind: 'clause-rule', ruleId: 'istitsna-edge' },
	before: 'cl-hadara-tullab-illa-taliban',
	after: 'cl-ma-hadara-tullab-illa-talib',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Pada kalimat negatif, naṣb طَالِبًا tetap dibolehkan; urutan ini menunjukkan pilihan badal, bukan satu-satunya bentuk yang benar. Tidak dibahas: istitsnā’ munqaṭi‘.',
	steps: [
		{
			id: 'cs-istitsna-positif-negatif.s1',
			title: 'Negasi ditambahkan',
			changes: [
				{
					after: 'cl-ma-hadara-tullab-illa-talib.t1',
					aspect: 'added',
					summary: 'مَا ditambahkan di depan fi‘il dan membuat kalimat menjadi negatif.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'cl-hadara-tullab-illa-taliban.t1',
					after: 'cl-ma-hadara-tullab-illa-talib.t2',
					note: 'حَضَرَ tidak berubah: tetap fi‘il māḍī.'
				},
				{
					before: 'cl-hadara-tullab-illa-taliban.t2',
					after: 'cl-ma-hadara-tullab-illa-talib.t3',
					note: 'الطُّلَّابُ tidak berubah: tetap fā‘il yang marfū‘ dan tetap mustatsnā minhu.'
				},
				{
					before: 'cl-hadara-tullab-illa-taliban.t3',
					after: 'cl-ma-hadara-tullab-illa-talib.t4',
					note: 'إِلَّا tidak berubah: tetap adāt istitsnā’.'
				}
			],
			reason:
				'Kalimat kini negatif, tetapi tetap lengkap karena kelompoknya, الطُّلَّابُ, masih disebut. Perbedaan jenis kalimat inilah yang menentukan i‘rab kata sesudah إِلَّا.',
			sources: [ajIstitsna, ref('istitsna-edge', 0)]
		},
		{
			id: 'cs-istitsna-positif-negatif.s2',
			title: 'Mustatsnā boleh berpindah dari naṣb ke rafa‘ sebagai badal',
			changes: [
				{
					before: 'cl-hadara-tullab-illa-taliban.t4',
					after: 'cl-ma-hadara-tullab-illa-talib.t5',
					aspect: 'ending',
					summary:
						'طَالِبًا menjadi طَالِبٌ. Tanwin fatḥ (naṣb) diganti tanwin ḍamm (rafa‘), karena kata ini kini badal dari الطُّلَّابُ.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Pada kalimat positif lengkap, mustatsnā wajib manṣūb. Setelah nafy, Al-Ājurrūmiyyah membolehkan badal atau naṣb. Sebagai badal, طَالِبٌ mengikuti i‘rab الطُّلَّابُ yang marfū‘, sehingga bertanwin ḍamm.',
			sources: [ajIstitsna, ref('istitsna-edge', 0)]
		}
	]
};

/** Pair 3: a single-word ḥāl becomes a nominal clause ḥāl. */
const halWordToClause: ChangeSequence = {
	id: 'cs-hal-kata-ke-klausa',
	title: 'Ḥāl dari satu kata menjadi klausa',
	intro:
		'Bandingkan “murid itu datang dengan senang” dengan “murid itu datang dalam keadaan senang” yang memakai وَهُوَ. Maknanya dekat, tetapi tempat naṣb pindah dari satu kata ke seluruh klausa.',
	placement: { kind: 'clause-rule', ruleId: 'hal-types' },
	before: 'cl-jaa-talib-farihan',
	after: 'cl-jaa-talib-wa-huwa-farih',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Perpaduan وَ ḥāl dan ḍamīr serta syarat jumlah ḥāliyyah berasal dari artikel Wikipedia Arab (CC BY-SA 4.0); bab ḥāl Al-Ājurrūmiyyah dan Qaṭr an-Nadā tidak memuatnya, sehingga perlu sumber klasik tambahan.',
	steps: [
		{
			id: 'cs-hal-kata-ke-klausa.s1',
			title: 'Wāw ḥāl dan ḍamīr ditambahkan',
			changes: [
				{
					after: 'cl-jaa-talib-wa-huwa-farih.t3',
					aspect: 'added',
					summary: 'وَهُوَ ditambahkan: wāw ḥāl membuka klausa, dan ḍamīr هُوَ kembali ke الطَّالِبُ.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'cl-jaa-talib-farihan.t1',
					after: 'cl-jaa-talib-wa-huwa-farih.t1',
					note: 'جَاءَ tidak berubah: tetap fi‘il māḍī kalimat utama.'
				},
				{
					before: 'cl-jaa-talib-farihan.t2',
					after: 'cl-jaa-talib-wa-huwa-farih.t2',
					note: 'الطَّالِبُ tidak berubah: tetap fā‘il dan ṣāḥib al-ḥāl.'
				}
			],
			reason:
				'Agar ḥāl menjadi klausa, ia perlu penghubung ke ṣāḥib al-ḥāl. Pada jumlah ismiyyah penghubungnya berupa وَ ḥāl, ḍamīr yang kembali ke ṣāḥib al-ḥāl, atau keduanya.',
			sources: [ajHal, ref('hal-types', 2)]
		},
		{
			id: 'cs-hal-kata-ke-klausa.s2',
			title: 'Satu kata menjadi khabar di dalam klausa',
			changes: [
				{
					before: 'cl-jaa-talib-farihan.t3',
					after: 'cl-jaa-talib-wa-huwa-farih.t4',
					aspect: 'ending',
					summary: 'فَرِحًا menjadi فَرِحٌ. Tanwin fatḥ (naṣb) diganti tanwin ḍamm (rafa‘).'
				},
				{
					before: 'cl-jaa-talib-farihan.t3',
					after: 'cl-jaa-talib-wa-huwa-farih.t4',
					aspect: 'role',
					summary: 'Dari ḥāl mufrad menjadi khabar di dalam jumlah ḥāl.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Kata yang tadinya ḥāl manṣūb kini menjadi khabar dari mubtada’ هُوَ, sehingga marfū‘. Yang berstatus naṣb sebagai ḥāl adalah seluruh klausa وَهُوَ فَرِحٌ, tanpa tanda naṣb pada kata-katanya.',
			sources: [ajHal, ajurrumiyyah('Bāb al-mubtada’ wa-l-khabar'), ref('hal-types', 2)]
		}
	]
};

export const clauseChangeSequences: readonly ChangeSequence[] = [
	lakinnaToLakin,
	istitsnaPositiveToNegative,
	halWordToClause
];

/** Sequences for one G-05 group on /kaidah/klausa/. */
export function changeSequencesForClauseRule(ruleId: string): ResolvedSequence[] {
	return clauseChangeSequences
		.filter((s) => s.placement.kind === 'clause-rule' && s.placement.ruleId === ruleId)
		.map((sequence) => resolveChangeSequence(sequence, clauseAnnotations));
}
