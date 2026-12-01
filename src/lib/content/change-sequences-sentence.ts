/**
 * VP-03 change sequences for /kaidah/kalimat/ (issue #17): a nominal sentence becomes a kāna or
 * inna sentence, a muḍāri‘ is negated with لَمْ, and a VSO sentence with a plural doer becomes SVO.
 *
 * Every Arabic form a step mentions is a token of an annotated, sourced sentence; no intermediate
 * sentence is invented. The Indonesian reasons are original teaching text. Everything stays `draft`
 * (ADR-004 D-9). Source check: docs/data/g04-sentence-audit.md.
 */
import type { ChangeSequence } from '#lib/domain/grammar/change-steps.js';
import { aj } from './annotation-builders.js';
import { ajSources, md, qatrSources } from './sentence-annotation-kit.js';

const ownedLimits =
	'Pasangan kalimat ini contoh tertulis proyek. Langkah-langkahnya penjelasan proyek yang disusun dari anotasi bersumber; sumber hanya dipakai untuk memeriksa istilah dan kaidah. Masih draf dan belum ditinjau ustadz.';

const nominalToKana: ChangeSequence = {
	id: 'cs-nominal-ke-kana',
	title: 'Dari kalimat nominal ke kalimat dengan kāna',
	intro:
		'Bandingkan “buku itu baru” dengan “buku itu dahulu baru”. كَانَ masuk di depan: mubtada tetap marfū‘, tetapi khabar berpindah ke naṣb.',
	placement: { kind: 'sentence-rule', ruleId: 'nawasikh' },
	before: 'sn-kitab-jadid',
	after: 'sn-kana-kitab-jadid',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Hanya kāna dengan khabar mufrad. Sumber yang dikutip menyebut bahwa kāna merafa‘kan ism dan menaṣabkan khabar; urutan langkah ini penjelasan proyek.',
	steps: [
		{
			id: 'cs-nominal-ke-kana.s1',
			title: 'كَانَ ditambahkan di depan',
			changes: [
				{
					after: 'sn-kana-kitab-jadid.t1',
					aspect: 'added',
					summary:
						'كَانَ (“dahulu”) muncul di awal kalimat. Ia fi‘il nāsikh: ia masuk ke kalimat nominal dan mengubah hukum i‘rab-nya.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Kedua unsur kalimat nominal tetap ada di belakang كَانَ. Fi‘il nāsikh tidak menghapus keduanya; ia memberi nama baru, ism kāna dan khabar kāna, dan mengubah kasus khabar.',
			sources: [ajSources.awamil, qatrSources.nawasikh, md.kana]
		},
		{
			id: 'cs-nominal-ke-kana.s2',
			title: 'Mubtada menjadi ism kāna dan tetap marfū‘',
			changes: [
				{
					before: 'sn-kitab-jadid.t1',
					after: 'sn-kana-kitab-jadid.t2',
					aspect: 'role',
					summary: 'Dari mubtada menjadi ism kāna.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'sn-kitab-jadid.t1',
					after: 'sn-kana-kitab-jadid.t2',
					note: 'الْكِتَابُ tidak berubah bentuk: kāna merafa‘kan ism-nya, jadi ḍammah tetap.'
				}
			],
			reason:
				'Ism kāna marfū‘, sama dengan mubtada sebelumnya. Karena itu pada kata ini tidak ada harakat yang berubah; hanya namanya.',
			sources: [ajSources.awamil, aj.mubtada]
		},
		{
			id: 'cs-nominal-ke-kana.s3',
			title: 'Khabar menjadi manṣūb',
			changes: [
				{
					before: 'sn-kitab-jadid.t2',
					after: 'sn-kana-kitab-jadid.t3',
					aspect: 'form',
					summary: 'جَدِيدٌ menjadi جَدِيدًا. Tanwin ḍammah diganti tanwin fatḥah.'
				},
				{
					before: 'sn-kitab-jadid.t2',
					after: 'sn-kana-kitab-jadid.t3',
					aspect: 'ending',
					summary: 'Dari rafa‘ (tanwīn ḍammah) ke naṣb (tanwīn fatḥah).'
				},
				{
					before: 'sn-kitab-jadid.t2',
					after: 'sn-kana-kitab-jadid.t3',
					aspect: 'role',
					summary: 'Dari khabar mubtada menjadi khabar kāna.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Kāna menaṣabkan khabar-nya. Inilah yang membedakan kalimat dengan kāna dari kalimat nominal biasa, yang kedua unsurnya marfū‘.',
			sources: [ajSources.awamil, qatrSources.nawasikh, md.kana]
		}
	]
};

const nominalToInna: ChangeSequence = {
	id: 'cs-nominal-ke-inna',
	title: 'Dari kalimat nominal ke kalimat dengan inna',
	intro:
		'Bandingkan “buku itu baru” dengan “sesungguhnya buku itu baru”. إِنَّ membalik pola kāna: ism berpindah ke naṣb, khabar tetap marfū‘.',
	placement: { kind: 'sentence-rule', ruleId: 'nawasikh' },
	before: 'sn-kitab-jadid',
	after: 'sn-inna-kitab-jadid',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Hanya إِنَّ dengan khabar mufrad. Sumber yang dikutip menyebut bahwa إِنَّ menaṣabkan ism dan merafa‘kan khabar; urutan langkah ini penjelasan proyek.',
	steps: [
		{
			id: 'cs-nominal-ke-inna.s1',
			title: 'إِنَّ ditambahkan di depan',
			changes: [
				{
					after: 'sn-inna-kitab-jadid.t1',
					aspect: 'added',
					summary: 'إِنَّ (“sesungguhnya”) muncul di awal kalimat. Ia harf nāsikh.'
				}
			],
			dependents: [],
			stays: [],
			reason:
				'Seperti كَانَ, إِنَّ masuk ke kalimat nominal dan mengubah kasus salah satu unsurnya. Bedanya, إِنَّ adalah huruf, bukan fi‘il.',
			sources: [ajSources.awamil, qatrSources.nawasikh, md.inna]
		},
		{
			id: 'cs-nominal-ke-inna.s2',
			title: 'Mubtada menjadi ism inna dan manṣūb',
			changes: [
				{
					before: 'sn-kitab-jadid.t1',
					after: 'sn-inna-kitab-jadid.t2',
					aspect: 'form',
					summary: 'الْكِتَابُ menjadi الْكِتَابَ. Ḍammah diganti fatḥah.'
				},
				{
					before: 'sn-kitab-jadid.t1',
					after: 'sn-inna-kitab-jadid.t2',
					aspect: 'ending',
					summary: 'Dari rafa‘ (ḍammah) ke naṣb (fatḥah).'
				},
				{
					before: 'sn-kitab-jadid.t1',
					after: 'sn-inna-kitab-jadid.t2',
					aspect: 'role',
					summary: 'Dari mubtada menjadi ism inna.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'sn-kitab-jadid.t2',
					after: 'sn-inna-kitab-jadid.t3',
					note: 'جَدِيدٌ tidak berubah bentuk: khabar inna tetap marfū‘ dengan tanwin ḍammah. Hanya namanya menjadi khabar inna.'
				}
			],
			reason:
				'Pola ini berlawanan dengan كَانَ: pada إِنَّ ism-nya yang manṣūb, sedangkan khabar-nya tetap marfū‘. Dua contoh ini menampilkan perbedaan itu dari kalimat dasar yang sama.',
			sources: [ajSources.awamil, qatrSources.nawasikh, md.inna]
		}
	]
};

const affirmativeToLam: ChangeSequence = {
	id: 'cs-mudhari-ke-lam',
	title: 'Muḍāri‘ marfū‘ menjadi majzūm setelah lam',
	intro:
		'Bandingkan “murid itu menulis pelajaran” dengan “murid itu tidak menulis pelajaran (waktu lampau)”. Selain tambahan لَمْ, hanya akhir fi‘il yang berubah; maknanya menjadi penafian di waktu lampau.',
	placement: { kind: 'sentence-rule', ruleId: 'negation' },
	before: 'sn-yaktub-talib-dars',
	after: 'sn-lam-yaktub',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Hanya fi‘il ṣaḥīḥ al-ākhir tunggal dengan tanda jazm sukūn. Verba tidak diberi label kasus karena kasus hanya untuk isim.',
	steps: [
		{
			id: 'cs-mudhari-ke-lam.s1',
			title: 'لَمْ ditambahkan di depan fi‘il',
			changes: [
				{
					after: 'sn-lam-yaktub.t1',
					aspect: 'added',
					summary: 'لَمْ (“tidak”, lampau) muncul di awal kalimat. Ia harf jazm.'
				}
			],
			dependents: [],
			stays: [],
			reason: 'لَمْ menafikan perbuatan yang telah lalu dan menjazmkan muḍāri‘ sesudahnya.',
			sources: [ajSources.afal, md.negative]
		},
		{
			id: 'cs-mudhari-ke-lam.s2',
			title: 'Muḍāri‘ menjadi majzūm',
			changes: [
				{
					before: 'sn-yaktub-talib-dars.t1',
					after: 'sn-lam-yaktub.t2',
					aspect: 'form',
					summary: 'يَكْتُبُ menjadi يَكْتُبْ. Ḍammah diganti sukūn.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'sn-yaktub-talib-dars.t2',
					after: 'sn-lam-yaktub.t3',
					note: 'الطَّالِبُ tidak berubah: fā‘il tetap marfū‘ (ḍammah).'
				},
				{
					before: 'sn-yaktub-talib-dars.t3',
					after: 'sn-lam-yaktub.t4',
					note: 'الدَّرْسَ tidak berubah: objek tetap manṣūb (fatḥah).'
				}
			],
			reason:
				'لَمْ termasuk harf jazm. Pada fi‘il ṣaḥīḥ al-ākhir tunggal, tanda jazm ialah sukūn pada huruf terakhir. Hanya fi‘il yang terpengaruh; isim sesudahnya mengikuti fungsinya sendiri. Bila disambung dengan kata yang diawali hamzah waṣal, misalnya الْـ, sukūn dibaca kasrah (لَمْ يَكْتُبِ الطَّالِبُ); kasrah itu penolong bacaan, bukan tanda i‘rab.',
			sources: [ajSources.afal, md.declension]
		}
	]
};

const vsoToSvo: ChangeSequence = {
	id: 'cs-vso-ke-svo',
	title: 'Dari urutan fi‘il–pelaku ke pelaku–fi‘il',
	intro:
		'Bandingkan “para murid telah menulis pelajaran itu” dalam dua urutan. Fi‘il yang mendahului pelaku jamak tetap tunggal; fi‘il yang mengikutinya memuat wāw jamā‘ah.',
	placement: { kind: 'sentence-rule', ruleId: 'agreement-plural' },
	before: 'sn-kataba-tullab-dars',
	after: 'sn-tullab-katabu-dars',
	usageType: 'independent-original',
	status: 'draft',
	limits:
		ownedLimits +
		' Hanya jamak maskulin berakal. Kesesuaian fi‘il jamak setelah mubtada tidak dinyatakan pada sumber yang dikutip; langkah 2 adalah penjelasan proyek dan perlu sumber tambahan.',
	steps: [
		{
			id: 'cs-vso-ke-svo.s1',
			title: 'Pelaku pindah ke depan dan menjadi mubtada',
			changes: [
				{
					before: 'sn-kataba-tullab-dars.t2',
					after: 'sn-tullab-katabu-dars.t1',
					aspect: 'role',
					summary: 'Dari fā‘il menjadi mubtada.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'sn-kataba-tullab-dars.t2',
					after: 'sn-tullab-katabu-dars.t1',
					note: 'الطُّلَّابُ tidak berubah bentuk: mubtada dan fā‘il sama-sama marfū‘.'
				}
			],
			reason:
				'Kalimat yang diawali fi‘il adalah kalimat verbal. Bila pelaku disebut lebih dahulu, kalimat menjadi jumlah ismiyyah menurut analisis yang dipakai di sini: pelaku menjadi mubtada, dan fi‘il bersama objeknya menjadi khabar.',
			sources: [qatrSources.fail, qatrSources.mubtada, aj.mubtada]
		},
		{
			id: 'cs-vso-ke-svo.s2',
			title: 'Fi‘il memuat wāw jamā‘ah',
			changes: [
				{
					before: 'sn-kataba-tullab-dars.t1',
					after: 'sn-tullab-katabu-dars.t2',
					aspect: 'form',
					summary:
						'كَتَبَ menjadi كَتَبُوا: fatḥah pada bā’ berganti ḍammah, lalu ditambah wāw jamā‘ah dan alif yang tidak dibaca. Wāw itu adalah pelaku, yang kembali ke الطُّلَّابُ.'
				}
			],
			dependents: [],
			stays: [
				{
					before: 'sn-kataba-tullab-dars.t3',
					after: 'sn-tullab-katabu-dars.t3',
					note: 'الدَّرْسَ tidak berubah: objek tetap manṣūb, kini di dalam khabar.'
				}
			],
			reason:
				'Pada urutan fi‘il–pelaku, Qaṭr an-Nadā menyebut bahwa tanda jamak tidak melekat pada fi‘il. Pada urutan pelaku–fi‘il, fi‘il membawa ḍamīr pelakunya sendiri, sehingga berbentuk jamak.',
			sources: [qatrSources.fail, aj.fail]
		}
	]
};

export const sentenceChangeSequences: readonly ChangeSequence[] = [
	nominalToKana,
	nominalToInna,
	affirmativeToLam,
	vsoToSvo
];
