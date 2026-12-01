/**
 * G-04 dissection exercises (issue #17): tap the words that fill a role. The answers point at
 * tokens of the VP-01 annotated sentences, so the role of each answer comes from a sourced
 * annotation. Placement is by rule id on /kaidah/kalimat/. Everything stays `draft` (ADR-004 D-9).
 */
import {
	resolveDissection,
	type DissectionExercise,
	type ResolvedDissection
} from '#lib/domain/grammar/dissection.js';
import { grammarAnnotations } from './grammar-annotations.js';

const hintMubtada = 'Cari topik: kata yang dibicarakan oleh kalimat ini.';
const hintKhabar = 'Cari kabar: bagian yang menyampaikan sesuatu tentang topik itu.';

export const dissectionExercises: readonly DissectionExercise[] = [
	{
		id: 'dx-nominal',
		kind: 'subjek-predikat',
		sentenceId: 'sn-kitab-jadid',
		ruleId: 'nominal',
		prompts: [
			{ id: 'mubtada', roles: ['mubtada'], answer: ['sn-kitab-jadid.t1'], hint: hintMubtada },
			{ id: 'khabar', roles: ['khabar'], answer: ['sn-kitab-jadid.t2'], hint: hintKhabar }
		],
		explanation:
			'الْكِتَابُ adalah mubtada (yang dibicarakan) dan جَدِيدٌ adalah khabar (kabar tentangnya). Keduanya marfū‘.',
		status: 'draft'
	},
	{
		id: 'dx-nominal-syibh',
		kind: 'subjek-predikat',
		sentenceId: 'sn-kitab-fi-haqiba',
		ruleId: 'nominal',
		prompts: [
			{ id: 'mubtada', roles: ['mubtada'], answer: ['sn-kitab-fi-haqiba.t1'], hint: hintMubtada },
			{
				id: 'khabar',
				roles: ['khabar'],
				answer: ['sn-kitab-fi-haqiba.t2', 'sn-kitab-fi-haqiba.t3'],
				hint: 'Khabar di sini lebih dari satu kata: harf jar dan isim yang dijarrkannya.'
			}
		],
		explanation:
			'الْكِتَابُ adalah mubtada. Khabar-nya adalah syibh-jumlah فِي الْحَقِيبَةِ: harf jar dan majrūr bersama-sama.',
		status: 'draft'
	},
	{
		id: 'dx-nominal-fiil',
		kind: 'subjek-predikat',
		sentenceId: 'sn-talib-yaktub',
		ruleId: 'nominal',
		prompts: [
			{ id: 'mubtada', roles: ['mubtada'], answer: ['sn-talib-yaktub.t1'], hint: hintMubtada },
			{
				id: 'khabar',
				roles: ['khabar'],
				answer: ['sn-talib-yaktub.t2', 'sn-talib-yaktub.t3'],
				hint: 'Khabar di sini adalah kalimat pendek: fi‘il dan objeknya.'
			}
		],
		explanation:
			'الطَّالِبُ adalah mubtada. يَكْتُبُ الدَّرْسَ adalah jumlah fi‘liyyah yang menjadi khabar; الطَّالِبُ bukan fā‘il fi‘il itu pada struktur ini.',
		status: 'draft'
	},
	{
		id: 'dx-verbal',
		kind: 'fiil-objek',
		sentenceId: 'sn-kataba-talib-dars',
		ruleId: 'verbal',
		prompts: [
			{
				id: 'fiil',
				roles: ['fiil'],
				answer: ['sn-kataba-talib-dars.t1'],
				hint: 'Cari kata kerja: perbuatan yang terjadi.'
			},
			{
				id: 'fail',
				roles: ['fail'],
				answer: ['sn-kataba-talib-dars.t2'],
				hint: 'Cari pelaku: siapa yang melakukan perbuatan itu.'
			},
			{
				id: 'maful',
				roles: ['maful-bih'],
				answer: ['sn-kataba-talib-dars.t3'],
				hint: 'Cari objek: apa yang dikenai perbuatan itu.'
			}
		],
		explanation: 'كَتَبَ adalah fi‘il, الطَّالِبُ fā‘il (marfū‘) dan الدَّرْسَ maf‘ūl bih (manṣūb).',
		status: 'draft'
	},
	{
		id: 'dx-passive',
		kind: 'fiil-objek',
		sentenceId: 'sn-futiha-bab',
		ruleId: 'passive',
		prompts: [
			{
				id: 'fiil',
				roles: ['fiil'],
				answer: ['sn-futiha-bab.t1'],
				hint: 'Cari kata kerja berbentuk pasif.'
			},
			{
				id: 'naib',
				roles: ['naib-fail'],
				answer: ['sn-futiha-bab.t2'],
				hint: 'Cari isim yang dikenai perbuatan dan berkasus rafa‘.'
			}
		],
		explanation:
			'فُتِحَ adalah fi‘il pasif. الْبَابُ adalah nā’ib al-fā‘il: ia pengganti pelaku, marfū‘, dan bukan orang yang membuka.',
		status: 'draft'
	},
	{
		id: 'dx-kana',
		kind: 'subjek-predikat',
		sentenceId: 'sn-kana-kitab-jadid',
		ruleId: 'nawasikh',
		prompts: [
			{
				id: 'ism',
				roles: ['ism-kana'],
				answer: ['sn-kana-kitab-jadid.t2'],
				hint: 'Cari kata yang tetap marfū‘ setelah كَانَ.'
			},
			{
				id: 'khabar',
				roles: ['khabar-kana'],
				answer: ['sn-kana-kitab-jadid.t3'],
				hint: 'Cari kata yang menjadi manṣūb setelah كَانَ.'
			}
		],
		explanation: 'الْكِتَابُ adalah ism kāna (marfū‘) dan جَدِيدًا adalah khabar kāna (manṣūb).',
		status: 'draft'
	},
	{
		id: 'dx-inna',
		kind: 'subjek-predikat',
		sentenceId: 'sn-inna-kitab-jadid',
		ruleId: 'nawasikh',
		prompts: [
			{
				id: 'ism',
				roles: ['ism-inna'],
				answer: ['sn-inna-kitab-jadid.t2'],
				hint: 'Cari kata yang menjadi manṣūb setelah إِنَّ.'
			},
			{
				id: 'khabar',
				roles: ['khabar-inna'],
				answer: ['sn-inna-kitab-jadid.t3'],
				hint: 'Cari kata yang tetap marfū‘ setelah إِنَّ.'
			}
		],
		explanation: 'الْكِتَابَ adalah ism inna (manṣūb) dan جَدِيدٌ adalah khabar inna (marfū‘).',
		status: 'draft'
	},
	{
		id: 'dx-la-jins',
		kind: 'subjek-predikat',
		sentenceId: 'sn-la-rajul-fi-dar',
		ruleId: 'la-jins',
		prompts: [
			{
				id: 'ism',
				roles: ['ism-la'],
				answer: ['sn-la-rajul-fi-dar.t2'],
				hint: 'Cari isim nakirah tanpa tanwin tepat setelah لَا.'
			},
			{
				id: 'khabar',
				roles: ['khabar-la'],
				answer: ['sn-la-rajul-fi-dar.t3', 'sn-la-rajul-fi-dar.t4'],
				hint: 'Khabar di sini berupa harf jar dan isim yang dijarrkannya.'
			}
		],
		explanation:
			'رَجُلَ adalah ism lā: berakhir fatḥah tanpa tanwin (Al-Ājurrūmiyyah menyebutnya manṣūb tanpa tanwin; Qaṭr an-Nadā merincinya sebagai mabnī atas fatḥah pada kedudukan naṣb). Khabar-nya adalah syibh-jumlah فِي الدَّارِ.',
		status: 'draft'
	},
	{
		id: 'dx-ayna',
		kind: 'subjek-predikat',
		sentenceId: 'sn-ayna-kitab',
		ruleId: 'ism-istifham',
		prompts: [
			{
				id: 'khabar',
				roles: ['khabar'],
				answer: ['sn-ayna-kitab.t1'],
				hint: 'Khabar di sini berupa kata tanya yang berada di depan.'
			},
			{ id: 'mubtada', roles: ['mubtada'], answer: ['sn-ayna-kitab.t2'], hint: hintMubtada }
		],
		explanation:
			'أَيْنَ adalah khabar yang mendahului; fatḥah di akhirnya tetap karena ia mabnī, bukan tanda kasus. الْكِتَابُ adalah mubtada yang diakhirkan dan tetap marfū‘.',
		status: 'draft'
	},
	{
		id: 'dx-khabar-jumlah',
		kind: 'subjek-predikat',
		sentenceId: 'sn-talib-kitabuhu-jadid',
		ruleId: 'khabar-types',
		prompts: [
			{
				id: 'mubtada',
				roles: ['mubtada'],
				answer: ['sn-talib-kitabuhu-jadid.t1'],
				hint: 'Cari topik besar kalimat ini, yang disebut paling awal.'
			},
			{
				id: 'khabar',
				roles: ['khabar'],
				answer: ['sn-talib-kitabuhu-jadid.t2', 'sn-talib-kitabuhu-jadid.t3'],
				hint: 'Khabar di sini berupa kalimat nominal pendek yang utuh.'
			}
		],
		explanation:
			'الطَّالِبُ adalah mubtada. كِتَابُهُ جَدِيدٌ adalah jumlah ismiyyah yang menjadi khabar; ـهُ pada كِتَابُهُ kembali ke الطَّالِبُ.',
		status: 'draft'
	},
	{
		id: 'dx-muqaddam',
		kind: 'subjek-predikat',
		sentenceId: 'sn-fi-haqiba-kitab',
		ruleId: 'khabar-types',
		prompts: [
			{
				id: 'khabar',
				roles: ['khabar'],
				answer: ['sn-fi-haqiba-kitab.t1', 'sn-fi-haqiba-kitab.t2'],
				hint: 'Khabar berada di depan kalimat ini: harf jar dan isim yang dijarrkannya.'
			},
			{
				id: 'mubtada',
				roles: ['mubtada'],
				answer: ['sn-fi-haqiba-kitab.t3'],
				hint: 'Mubtada berada di akhir kalimat dan nakirah.'
			}
		],
		explanation:
			'فِي الْحَقِيبَةِ adalah khabar yang mendahului. كِتَابٌ adalah mubtada yang diakhirkan, marfū‘.',
		status: 'draft'
	},
	{
		id: 'dx-two-objects',
		kind: 'fiil-objek',
		sentenceId: 'sn-aata-muallim-talib-kitaban',
		ruleId: 'two-objects',
		prompts: [
			{
				id: 'fiil',
				roles: ['fiil'],
				answer: ['sn-aata-muallim-talib-kitaban.t1'],
				hint: 'Cari kata kerja.'
			},
			{
				id: 'fail',
				roles: ['fail'],
				answer: ['sn-aata-muallim-talib-kitaban.t2'],
				hint: 'Cari yang memberi, isim berkasus rafa‘.'
			},
			{
				id: 'maful1',
				roles: ['maful-bih'],
				answer: ['sn-aata-muallim-talib-kitaban.t3'],
				hint: 'Cari penerima: objek pertama.'
			},
			{
				id: 'maful2',
				roles: ['maful-bih-kedua'],
				answer: ['sn-aata-muallim-talib-kitaban.t4'],
				hint: 'Cari yang diberikan: objek kedua.'
			}
		],
		explanation:
			'أَعْطَى adalah fi‘il, الْمُعَلِّمُ fā‘il, الطَّالِبَ objek pertama (penerima) dan كِتَابًا objek kedua (yang diberikan).',
		status: 'draft'
	},
	{
		id: 'dx-svo',
		kind: 'fiil-objek',
		sentenceId: 'sn-tullab-katabu-dars',
		ruleId: 'agreement-plural',
		prompts: [
			{
				id: 'mubtada',
				roles: ['mubtada'],
				answer: ['sn-tullab-katabu-dars.t1'],
				hint: 'Yang melakukan perbuatan disebut paling awal, jadi ia mubtada; fā‘il-nya adalah wāw pada fi‘il.'
			},
			{
				id: 'fiil',
				roles: ['fiil'],
				answer: ['sn-tullab-katabu-dars.t2'],
				hint: 'Cari kata kerja yang berbentuk jamak.'
			},
			{
				id: 'maful',
				roles: ['maful-bih'],
				answer: ['sn-tullab-katabu-dars.t3'],
				hint: 'Cari objek: apa yang ditulis.'
			}
		],
		explanation:
			'الطُّلَّابُ adalah mubtada, كَتَبُوا fi‘il jamak (wāw adalah pelaku) dan الدَّرْسَ maf‘ūl bih di dalam khabar.',
		status: 'draft'
	}
];

export function dissectionsForSentenceRule(ruleId: string): ResolvedDissection[] {
	return dissectionExercises
		.filter((exercise) => exercise.ruleId === ruleId)
		.map((exercise) => resolveDissection(exercise, grammarAnnotations));
}
