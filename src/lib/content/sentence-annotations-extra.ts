/**
 * VP-01 annotations for the 38 new G-04 cards (issue #17): sisters of kāna and inna, negation of
 * nominal sentences, lā li-l-jins, lā nāhiyah, hamzah and interrogative nouns, forms of the khabar,
 * verbs with two objects and agreement with a plural doer.
 *
 * Builders and sources: sentence-annotation-kit.ts. Everything stays `draft` (ADR-004 D-9).
 * Per-sentence source check and limits of the evidence: docs/data/g04-sentence-audit.md.
 */
import { aj, tandaFiil, withSubjectPronoun } from './annotation-builders.js';
import type { TokenSegment } from '#lib/domain/grammar/annotation.js';
import type { AnnotatedSentence, RoleId } from '#lib/domain/grammar/annotation.js';
import {
	ajSources,
	annotate,
	faail,
	fiil,
	fixedIsim,
	harf,
	harfJar,
	khabarTanwin,
	links,
	mafulBih,
	majrur,
	mabniQuestionNote,
	md,
	mubtada,
	noun,
	pluralNote,
	qatrSources,
	rel,
	syibhNote,
	tandaFiilMudhari,
	tandaLaysa,
	tandaQuestionIsim,
	vowel
} from './sentence-annotation-kit.js';

const tanwinNasb = vowel('tanwīn fatḥah', 'nasb', 'Berstatus naṣb; di sini bertanwin fatḥah.');
const tanwinRaf = vowel('tanwīn ḍammah', 'raf', 'Berstatus rafa‘; di sini bertanwin ḍammah.');

// ---- kāna and its sisters --------------------------------------------------------------------
const kanaSources = [ajSources.awamil, qatrSources.nawasikh, md.kana] as const;
const nasikhVerb = (meaning: string, wc = tandaFiil) =>
	fiil(`Fi‘il nāsikh (${meaning}): merafa‘kan ism-nya dan menaṣabkan khabar-nya.`, {
		role: 'fiil-nasikh',
		wc
	});
const ismKana = (name: string, stem: string) =>
	noun({
		role: 'ism-kana',
		reason: `Ism ${name}: asalnya mubtada, tetap marfū‘. Ia bukan fā‘il ${name}, meskipun berada sesudah fi‘il.`,
		vowel: vowel('ḍammah', 'raf', `Ism ${name} berstatus rafa‘, tandanya ḍammah.`),
		stem
	});
const khabarKana = (name: string) =>
	noun({
		role: 'khabar-kana',
		reason: `Khabar ${name}: asalnya marfū‘, kini manṣūb.`,
		vowel: tanwinNasb
	});
const nasikhPair = (verb: string, ism: string, khabar: string) => [
	rel('nasikh-ism', [1], [2], `${verb} merafa‘kan ${ism}.`),
	rel('ism-khabar-nasikh', [2], [3], `${khabar} menjadi kabar tentang ${ism} dan manṣūb.`)
];

const kanaAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-laysa-kitab-jadid',
		rule: 'kana-sisters',
		example: 'ks-laysa',
		sources: kanaSources,
		links: [links.kana, links.negNominal],
		tokens: [
			nasikhVerb('negatif', tandaLaysa),
			ismKana('laysa', 'كِتَابٌ berarti “buku”.'),
			khabarKana('laysa')
		],
		relations: nasikhPair('لَيْسَ', 'الْكِتَابُ', 'جَدِيدًا')
	}),
	annotate({
		id: 'sn-sara-talib-muallim',
		rule: 'kana-sisters',
		example: 'ks-sara',
		sources: kanaSources,
		links: [links.kana],
		tokens: [
			nasikhVerb('perubahan keadaan'),
			ismKana('ṣāra', 'طَالِبٌ berarti “murid”.'),
			khabarKana('ṣāra')
		],
		relations: nasikhPair('صَارَ', 'الطَّالِبُ', 'مُعَلِّمًا')
	}),
	annotate({
		id: 'sn-asbaha-jaww-barid',
		rule: 'kana-sisters',
		example: 'ks-asbaha',
		sources: kanaSources,
		links: [links.kana],
		tokens: [
			nasikhVerb('perubahan keadaan'),
			ismKana('aṣbaḥa', 'جَوٌّ berarti “cuaca”.'),
			khabarKana('aṣbaḥa')
		],
		relations: nasikhPair('أَصْبَحَ', 'الْجَوُّ', 'بَارِدًا')
	}),
	annotate({
		id: 'sn-zalla-bab-maftuh',
		rule: 'kana-sisters',
		example: 'ks-zalla',
		sources: kanaSources,
		links: [links.kana],
		tokens: [
			nasikhVerb('keadaan yang berlanjut'),
			ismKana('ẓalla', 'بَابٌ berarti “pintu”.'),
			khabarKana('ẓalla')
		],
		relations: nasikhPair('ظَلَّ', 'الْبَابُ', 'مَفْتُوحًا')
	})
];

// ---- inna and its sisters --------------------------------------------------------------------
const innaSources = [ajSources.awamil, qatrSources.nawasikh, md.inna] as const;
const nasikhHarf = (name: string, meaning: string) =>
	harf(
		'harf-nasikh',
		`Harf nāsikh (${meaning}): ${name} menaṣabkan ism-nya dan merafa‘kan khabar-nya.`
	);
const ismInna = (name: string, stem: string) =>
	noun({
		role: 'ism-inna',
		reason: `Ism ${name}: asalnya mubtada, kini manṣūb.`,
		vowel: vowel('fatḥah', 'nasb', `Ism ${name} berstatus naṣb, tandanya fatḥah.`),
		stem
	});
const khabarInna = (name: string) =>
	noun({
		role: 'khabar-inna',
		reason: `Khabar ${name}: tetap marfū‘.`,
		vowel: tanwinRaf
	});
const innaPair = (harfName: string, ism: string, khabar: string) => [
	rel('nasikh-ism', [1], [2], `${harfName} menaṣabkan ${ism}.`),
	rel('ism-khabar-nasikh', [2], [3], `${khabar} tetap marfū‘ sebagai kabar tentang ${ism}.`)
];

const innaAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-lakinna-kitab-qadim',
		rule: 'inna-sisters',
		example: 'is-lakinna',
		sources: innaSources,
		links: [links.inna],
		tokens: [
			nasikhHarf('لَكِنَّ', 'pertentangan'),
			ismInna('lākinna', 'كِتَابٌ berarti “buku”.'),
			khabarInna('lākinna')
		],
		relations: innaPair('لَكِنَّ', 'الْكِتَابَ', 'قَدِيمٌ')
	}),
	annotate({
		id: 'sn-laalla-talib-hadir',
		rule: 'inna-sisters',
		example: 'is-laalla',
		sources: innaSources,
		links: [links.inna],
		tokens: [
			nasikhHarf('لَعَلَّ', 'harapan'),
			ismInna('la‘alla', 'طَالِبٌ berarti “murid”.'),
			khabarInna('la‘alla')
		],
		relations: innaPair('لَعَلَّ', 'الطَّالِبَ', 'حَاضِرٌ')
	}),
	annotate({
		id: 'sn-kaanna-jaww-barid',
		rule: 'inna-sisters',
		example: 'is-kaanna',
		sources: innaSources,
		links: [links.inna],
		tokens: [
			nasikhHarf('كَأَنَّ', 'perumpamaan'),
			ismInna('ka’anna', 'جَوٌّ berarti “cuaca”.'),
			khabarInna('ka’anna')
		],
		relations: innaPair('كَأَنَّ', 'الْجَوَّ', 'بَارِدٌ')
	}),
	annotate({
		id: 'sn-layta-kitab-jadid',
		rule: 'inna-sisters',
		example: 'is-layta',
		sources: innaSources,
		links: [links.inna, links.kana],
		tokens: [
			nasikhHarf('لَيْتَ', 'angan-angan, tamannī'),
			ismInna('layta', 'كِتَابٌ berarti “buku”.'),
			khabarInna('layta')
		],
		relations: innaPair('لَيْتَ', 'الْكِتَابَ', 'جَدِيدٌ')
	})
];

// ---- negation of nominal sentences -----------------------------------------------------------
const negationNote =
	' Matan Qaṭr an-Nadā hanya menyebut logat Ḥijāz (مَا bekerja seperti لَيْسَ, khabar manṣūb). Bacaan khabar marfū‘ pada logat Banī Tamīm berasal dari penjelasan nahwu umum dan tidak dikutip dari sumber di atas. Syarat tambahan bagi مَا yang bekerja seperti لَيْسَ tidak dirinci. Sumber Madinah Arabic yang dikutip membahas مَا pada fi‘il lampau, bukan pada kalimat nominal.';

const negationNominalAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-laysa-talib-fi-bait',
		rule: 'negation-nominal',
		example: 'nn-laysa',
		sources: [...kanaSources, md.negative],
		notes: [syibhNote],
		links: [links.negNominal, links.kana],
		tokens: [
			nasikhVerb('negatif', tandaLaysa),
			ismKana('laysa', 'طَالِبٌ berarti “murid”.'),
			harfJar('khabar-kana'),
			majrur('بَيْتٌ berarti “rumah”.', 'khabar-kana')
		],
		relations: [
			rel('nasikh-ism', [1], [2], 'لَيْسَ merafa‘kan الطَّالِبُ.'),
			rel(
				'ism-khabar-nasikh',
				[2],
				[3, 4],
				'Kabar tentang murid itu: ada di rumah. Khabar syibh-jumlah ini dinafikan.'
			),
			rel('jar-majrur', [3], [4], 'الْبَيْتِ majrūr karena فِي.')
		]
	}),
	annotate({
		id: 'sn-ma-kitab-jadid-hijazi',
		rule: 'negation-nominal',
		example: 'nn-ma-hijazi',
		sources: [qatrSources.nawasikh, ajSources.awamil, md.negative],
		notes: [negationNote],
		links: [links.negNominal],
		tokens: [
			harf(
				'harf-nafi',
				'Harf nafi. Menurut logat Ḥijāz, مَا bekerja seperti لَيْسَ: ia merafa‘kan ism dan menaṣabkan khabar.',
				{
					also: ['harf-nasikh']
				}
			),
			noun({
				role: 'ism-kana',
				reason:
					'Ism mā dalam logat Ḥijāz, setara ism laysa: marfū‘. Label “Ism kāna dan saudaranya” dipakai karena مَا di sini disamakan dengan لَيْسَ; مَا sendiri harf, bukan saudara kāna.',
				vowel: vowel('ḍammah', 'raf', 'Ism berstatus rafa‘, tandanya ḍammah.'),
				stem: 'كِتَابٌ berarti “buku”.'
			}),
			noun({
				role: 'khabar-kana',
				reason:
					'Khabar mā dalam logat Ḥijāz, setara khabar laysa: manṣūb. Label “Khabar kāna dan saudaranya” dipakai karena مَا di sini disamakan dengan لَيْسَ.',
				vowel: tanwinNasb
			})
		],
		relations: [
			rel('nasikh-ism', [1], [2], 'مَا (logat Ḥijāz) merafa‘kan الْكِتَابُ.'),
			rel('ism-khabar-nasikh', [2], [3], 'جَدِيدًا manṣūb sebagai khabar.')
		]
	}),
	annotate({
		id: 'sn-ma-kitab-jadid-tamimi',
		rule: 'negation-nominal',
		example: 'nn-ma-tamimi',
		sources: [qatrSources.nawasikh, qatrSources.mubtada, md.negative],
		notes: [negationNote],
		links: [links.negNominal],
		tokens: [
			harf(
				'harf-nafi',
				'Harf nafi tanpa pengaruh: ia hanya menafikan, jadi mubtada dan khabar tetap marfū‘.'
			),
			mubtada('buku', 'كِتَابٌ berarti “buku”.'),
			khabarTanwin('Informasi yang dinafikan: buku itu baru.', 'جَدِيدٌ berarti “baru”.')
		],
		relations: [
			rel(
				'mubtada-khabar',
				[2],
				[3],
				'Kabar tentang buku adalah sifatnya: baru (dinafikan oleh مَا).'
			)
		]
	})
];

// ---- lā li-l-jins ----------------------------------------------------------------------------
const laNote =
	' Istilah “nāfiyah li-l-jins” tidak ada pada Al-Ājurrūmiyyah (ia memakai “Bāb lā”); istilah itu dipakai Qaṭr an-Nadā dan Madinah Arabic. Qaṭr an-Nadā menyebut ism lā yang bukan muḍāf dan bukan syabīh bi-l-muḍāf mabnī atas fatḥah; keterangan bahwa kedudukannya naṣb (maḥall) berasal dari penjelasan nahwu umum. Kartu menyederhanakannya menjadi “manṣūb tanpa tanwin” mengikuti Al-Ājurrūmiyyah.';
const laJinsSources = [ajSources.la, qatrSources.nawasikh, md.la, ajSources.awamil] as const;
const laJins = (
	id: string,
	example: string,
	stem: string,
	preposition: 'فِي' | 'عَلَى',
	majrurStem: string,
	sample: string
) =>
	annotate({
		id,
		rule: 'la-jins',
		example,
		sources: laJinsSources,
		notes: [laNote, syibhNote],
		links: [links.laJins],
		tokens: [
			harf(
				'harf-nasikh',
				'Lā nāfiyah li-l-jins: menafikan seluruh jenis dan menaṣabkan isim nakirah yang langsung mengikutinya.'
			),
			noun({
				role: 'ism-la',
				reason:
					'Ism lā: isim nakirah yang dinaṣabkan lā tanpa tanwin. Tanpa tanwin berarti penafian seluruh jenis, bukan sekadar penafian satu saja (yang masih memungkinkan ada dua atau lebih).',
				vowel: vowel('fatḥah tanpa tanwin', 'nasb', 'Ism lā berstatus naṣb dan tidak bertanwin.'),
				wc: `Isim nakirah; dapat didahului harf jarr (misalnya ${sample}), salah satu tanda isim. Setelah لَا, tanwinnya dilepas.`,
				note: `Kata dasar: ${stem}`
			}),
			harfJar('khabar-la'),
			majrur(majrurStem, 'khabar-la')
		],
		relations: [
			rel('nasikh-ism', [1], [2], 'لَا menaṣabkan isim nakirah sesudahnya.'),
			rel('ism-khabar-nasikh', [2], [3, 4], `Kabar tentang ism lā: ${preposition} + isim majrūr.`),
			rel('jar-majrur', [3], [4], `Isim sesudah ${preposition} majrūr dengan kasrah.`)
		]
	});

const laJinsAnnotations: readonly AnnotatedSentence[] = [
	laJins(
		'sn-la-rajul-fi-dar',
		'lj-rajul',
		'رَجُلٌ berarti “laki-laki”.',
		'فِي',
		'دَارٌ berarti “rumah”.',
		'لِرَجُلٍ'
	),
	laJins(
		'sn-la-talib-fi-saff',
		'lj-talib',
		'طَالِبٌ berarti “murid”.',
		'فِي',
		'صَفٌّ berarti “kelas”.',
		'لِطَالِبٍ'
	),
	laJins(
		'sn-la-kitab-ala-maktab',
		'lj-kitab',
		'كِتَابٌ berarti “buku”.',
		'عَلَى',
		'مَكْتَبٌ berarti “meja tulis”.',
		'فِي كِتَابٍ'
	)
];

// ---- lā nāhiyah ------------------------------------------------------------------------------
const nahySources = [ajSources.afal, md.declension, md.negative] as const;
const nahyNote =
	' Bentuk jazm pada fi‘il mu‘tal dan af‘āl khamsah memakai tanda lain dan tidak dibahas. Pelakunya ḍamīr mustatir bermakna أَنْتَ “kamu”; awalan تَـ adalah huruf muḍāra‘ah yang menandai bentuk orang kedua (atau orang ketiga feminin), bukan ḍamīr. Tidak ada token pelaku.';
const nahiyah = harf(
	'harf-nahi',
	'Harf nahi: لَا larangan menjazmkan muḍāri‘ sesudahnya. Al-Ājurrūmiyyah menyebutnya “lā fī n-nahy”.'
);
const hunaIsim = (reason: string) =>
	fixedIsim({
		role: 'zharf',
		reason,
		wc: 'Isim isyārah tempat; dapat didahului harf jarr (misalnya مِنْ هُنَا), salah satu tanda isim.',
		place: 'naṣb'
	});

const nahyAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-la-taktub-huna',
		rule: 'la-nahiyah',
		example: 'ln-nahy',
		sources: nahySources,
		notes: [nahyNote],
		links: [links.laNahy, links.negation],
		tokens: [
			nahiyah,
			fiil('Muḍāri‘ majzūm: ḍamma تَكْتُبُ berganti sukūn karena لَا larangan.', {
				wc: tandaFiilMudhari
			}),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: []
	}),
	annotate({
		id: 'sn-la-taktubu-huna',
		rule: 'la-nahiyah',
		example: 'ln-nafy',
		sources: nahySources,
		notes: [nahyNote],
		links: [links.laNahy, links.negation],
		tokens: [
			harf(
				'harf-nafi',
				'Negasi biasa: لَا nāfiyah biasa tidak menjazmkan, jadi muḍāri‘ tetap marfū‘.'
			),
			fiil(
				'Muḍāri‘ marfū‘ (ḍamma): pernyataan, bukan larangan. Bentuk ini juga dapat berarti “dia (perempuan) menulis”.',
				{ wc: tandaFiilMudhari }
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: []
	}),
	annotate({
		id: 'sn-la-tataakhkhar',
		rule: 'la-nahiyah',
		example: 'ln-taakhkhar',
		sources: nahySources,
		notes: [nahyNote],
		links: [links.laNahy],
		tokens: [
			nahiyah,
			fiil(
				'Muḍāri‘ majzūm: huruf terakhir bersukūn karena لَا larangan. Tasydid di tengah kata tidak berubah.',
				{
					wc: tandaFiilMudhari
				}
			)
		],
		relations: []
	})
];

// ---- hamzah ----------------------------------------------------------------------------------
const hamzahAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-a-kataba-talib',
		rule: 'hamzah',
		example: 'hz-verbal',
		sources: [md.q3, aj.fail, aj.mafulBih],
		notes: [
			' Al-Ājurrūmiyyah tidak membahas hamzah istifhām; dasar peran hamzah dan penulisannya yang menyatu adalah pelajaran Madinah Arabic.'
		],
		links: [links.hamzah],
		tokens: [
			fiil('Verba kalimat verbal. Hamzah yang menyatu membuatnya kalimat tanya ya atau tidak.', {
				also: ['harf-istifham'],
				segments: [
					{
						text: 'أَ',
						kind: 'attached-particle',
						note: 'Hamzah istifhām: huruf tanya yang menyatu pada awal kata. Ia tetap bagian dari satu kata tertulis ini.'
					},
					{ text: 'كَتَبَ', kind: 'stem', note: 'Fi‘il māḍī كَتَبَ berarti “menulis”.' }
				]
			}),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel(
				'fiil-fail',
				[1],
				[2],
				'Yang menulis adalah الطَّالِبُ; yang ditanyakan ialah terjadi atau tidaknya perbuatan itu.'
			),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-a-huwa-muallim',
		rule: 'hamzah',
		example: 'hz-nominal',
		sources: [md.q3, aj.mubtada, md.nominal],
		notes: [
			' Al-Ājurrūmiyyah tidak membahas hamzah istifhām; dasar peran hamzah adalah pelajaran Madinah Arabic. Ke-mabnī-an ḍamīr tidak dibahas Al-Ājurrūmiyyah.'
		],
		links: [links.hamzah],
		tokens: [
			fixedIsim({
				role: 'mubtada',
				also: ['harf-istifham'],
				reason:
					'Topik kalimat nominal: “dia”. Hamzah yang menyatu membuat kalimat ini tanya ya atau tidak.',
				wc: 'Ḍamīr munfaṣil (هُوَ) termasuk isim; Al-Ājurrūmiyyah menyebutnya isim muḍmar.',
				place: 'rafa‘',
				segments: [
					{
						text: 'أَ',
						kind: 'attached-particle',
						note: 'Hamzah istifhām: huruf tanya yang menyatu pada awal kata. Ia tetap bagian dari satu kata tertulis ini.'
					},
					{ text: 'هُوَ', kind: 'stem', note: 'Ḍamīr munfaṣil “dia (laki-laki)”.' }
				]
			}),
			khabarTanwin('Informasi yang ditanyakan: apakah dia seorang guru.', 'مُعَلِّمٌ berarti “guru”.')
		],
		relations: [rel('mubtada-khabar', [1], [2], 'Kabar tentang “dia”: seorang guru (ditanyakan).')]
	})
];

// ---- interrogative nouns ---------------------------------------------------------------------
const q1Sources = [md.q1] as const;
const q2Sources = [md.q2] as const;
const qNote = mabniQuestionNote;
const qWord = (also: readonly RoleId[], reason: string, place?: string, note?: string) =>
	fixedIsim({
		role: 'ism-istifham',
		also,
		reason,
		wc: tandaQuestionIsim,
		...(place ? { place } : {}),
		...(note ? { note } : {})
	});
const placeUnclear =
	'Mabnī (berakhir fatḥah tetap), jadi ia tidak membawa tanda i‘rab. Sebagai ẓarf ia di tempat naṣb dan mengisi posisi khabar; sumber yang dikutip tidak merinci maḥall-nya.';

const questionAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-man-kataba-dars',
		rule: 'ism-istifham',
		example: 'iq-man',
		sources: [...q1Sources, qatrSources.mubtada, aj.mubtada],
		notes: [qNote],
		links: [links.ismQ],
		tokens: [
			qWord(
				['mubtada'],
				'Kata tanya untuk orang (“siapa”). Kedudukannya mubtada; khabar-nya jumlah fi‘liyyah.',
				'rafa‘'
			),
			fiil('Fi‘il dalam jumlah yang menjadi khabar. Pelakunya tersirat هُوَ dan kembali ke مَنْ.', {
				partOf: 'khabar'
			}),
			mafulBih('دَرْسٌ berarti “pelajaran”.', ' Ia berada di dalam khabar.', 'khabar')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Jumlah كَتَبَ الدَّرْسَ adalah kabar tentang مَنْ.'),
			rel('fiil-maful-bih', [2], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-ma-hadha',
		rule: 'ism-istifham',
		example: 'iq-ma',
		sources: [...q1Sources, qatrSources.mubtada, aj.mubtada],
		notes: [
			qNote,
			' Siapa yang mubtada dan siapa yang khabar pada kalimat مَا هَذَا diurai berbeda oleh para ahli nahwu; di sini مَا dianggap mubtada.'
		],
		links: [links.ismQ],
		tokens: [
			qWord(['mubtada'], 'Kata tanya untuk benda (“apa”). Kedudukannya mubtada.', 'rafa‘'),
			fixedIsim({
				role: 'khabar',
				reason: 'Khabar: benda yang ditunjuk, yang ditanyakan nama atau jenisnya.',
				wc: 'Isim isyārah (isyarat dekat); dapat didahului harf jarr (misalnya عَنْ هَذَا), salah satu tanda isim.',
				place: 'rafa‘'
			})
		],
		relations: [rel('mubtada-khabar', [1], [2], 'Yang ditanyakan adalah benda yang ditunjuk: ini.')]
	}),
	annotate({
		id: 'sn-madha-kataba-talib',
		rule: 'ism-istifham',
		example: 'iq-madha',
		sources: q1Sources,
		notes: [
			qNote,
			' Sebagian ahli nahwu menguraikan مَاذَا sebagai مَا + ذَا; di sini ia dianggap satu kata tanya.'
		],
		links: [links.ismQ],
		tokens: [
			qWord(
				['maful-bih'],
				'Kata tanya untuk objek (“apa”). Kedudukannya maf‘ūl bih yang diletakkan di depan fi‘il.',
				'naṣb'
			),
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.'),
			faail('طَالِبٌ berarti “murid”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [1], 'Yang ditanyakan adalah apa yang ditulis: مَاذَا.')
		]
	}),
	annotate({
		id: 'sn-ayna-kitab',
		rule: 'ism-istifham',
		example: 'iq-ayna',
		sources: [...q2Sources, qatrSources.mubtada, aj.mubtada, aj.zharf],
		notes: [qNote],
		links: [links.ismQ, links.khabar],
		tokens: [
			qWord(
				['zharf', 'khabar'],
				'Kata tanya untuk tempat (“di mana”): ẓarf makān yang mengisi khabar dan mendahului mubtada.',
				undefined,
				placeUnclear
			),
			mubtada('buku', 'كِتَابٌ berarti “buku”.')
		],
		relations: [
			rel('mubtada-khabar', [2], [1], 'Kabar tentang buku adalah tempatnya, yang ditanyakan.')
		]
	}),
	annotate({
		id: 'sn-mata-yasilu-muallim',
		rule: 'ism-istifham',
		example: 'iq-mata',
		sources: [...q2Sources, aj.zharf],
		notes: [qNote],
		links: [links.ismQ],
		tokens: [
			qWord(['zharf'], 'Kata tanya untuk waktu (“kapan”): ẓarf zamān bagi perbuatan tiba.', 'naṣb'),
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.', { wc: tandaFiilMudhari }),
			faail('مُعَلِّمٌ berarti “guru”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang tiba adalah الْمُعَلِّمُ.'),
			rel('fiil-zharf', [2], [1], 'مَتَى menerangkan waktu perbuatan يَصِلُ.')
		]
	}),
	annotate({
		id: 'sn-kayfa-hal',
		rule: 'ism-istifham',
		example: 'iq-kayfa',
		sources: [...q2Sources, qatrSources.mubtada, aj.mubtada],
		notes: [qNote],
		links: [links.ismQ, links.khabar],
		tokens: [
			qWord(
				['khabar'],
				'Kata tanya untuk keadaan (“bagaimana”): mengisi khabar dan mendahului mubtada.',
				'rafa‘'
			),
			mubtada('keadaan', 'حَالٌ berarti “keadaan”.')
		],
		relations: [
			rel(
				'mubtada-khabar',
				[2],
				[1],
				'Kabar tentang keadaan itu (bagaimana) adalah hal yang ditanyakan.'
			)
		]
	}),
	annotate({
		id: 'sn-kam-kitaban-haqiba',
		rule: 'ism-istifham',
		example: 'iq-kam',
		sources: [
			...q2Sources,
			qatrSources.mubtada,
			aj.mubtada,
			aj.makhfudat,
			ajSources.tamyiz,
			qatrSources.tamyiz
		],
		notes: [
			qNote,
			' Qaṭr an-Nadā (bab tamyīz) memberi contoh كَمْ عَبْدًا مَلَكْتَ; tamyīz berbentuk isim tunggal manṣūb. Al-Ājurrūmiyyah punya Bāb at-tamyīz tetapi tidak menyebut كَمْ.',
			syibhNote
		],
		links: [links.ismQ],
		tokens: [
			qWord(
				['mubtada'],
				'Kata tanya untuk jumlah (“berapa”). Kedudukannya mubtada; khabar-nya syibh-jumlah.',
				'rafa‘'
			),
			noun({
				role: 'tamyiz',
				reason: 'Tamyīz: menjelaskan apa yang dihitung oleh كَمْ.',
				vowel: vowel('tanwīn fatḥah', 'nasb', 'Tamyīz berstatus naṣb; di sini bertanwin fatḥah.'),
				stem: 'كِتَابٌ berarti “buku”.'
			}),
			harfJar('khabar'),
			majrur('حَقِيبَةٌ berarti “tas”.', 'khabar')
		],
		relations: [
			rel(
				'mubtada-khabar',
				[1],
				[3, 4],
				'Kabar tentang jumlah buku adalah tempatnya: di dalam tas.'
			),
			rel('mumayyaz-tamyiz', [1], [2], 'كِتَابًا menjelaskan apa yang ditanyakan jumlahnya oleh كَمْ.'),
			rel('jar-majrur', [3], [4], 'الْحَقِيبَةِ majrūr karena فِي.')
		]
	}),
	annotate({
		id: 'sn-limadha-kataba-talib-dars',
		rule: 'ism-istifham',
		example: 'iq-limadha',
		sources: q1Sources,
		notes: [
			qNote,
			' Pemisahan لِ (harf jarr) dan مَاذَا di sini hanya penjelasan proyek; sumber yang dikutip menyebut kata tanya ini tanpa merincinya.'
		],
		links: [links.ismQ],
		tokens: [
			{
				...qWord(
					['majrur'],
					'Kata tanya untuk sebab (“mengapa”): lām jarr yang menyatu dengan مَاذَا.',
					'jarr'
				),
				segments: [
					{
						text: 'لِ',
						kind: 'attached-particle',
						note: 'Lām jarr (lām ta‘līl): huruf jarr yang menyatu pada awal kata. Ia tetap bagian dari satu kata tertulis ini.'
					},
					{
						text: 'مَاذَا',
						kind: 'stem',
						note: 'Ism istifhām mabnī; catatan kedudukan (maḥall jarr) berlaku untuk bagian ini.'
					}
				]
			},
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.'),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [4], 'Yang ditulis adalah الدَّرْسَ.')
		]
	})
];

// ---- forms of the khabar ---------------------------------------------------------------------
const khabarSources = [qatrSources.mubtada, aj.mubtada, md.nominal] as const;
const khabarNote =
	' Aturan bahwa khabar syibh-jumlah mendahului mubtada nakirah adalah ketentuan umum nahwu; sumber yang dikutip hanya menyebut bahwa khabar boleh mendahului mubtada.';

const khabarAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-talib-kitabuhu-jadid',
		rule: 'khabar-types',
		example: 'kt-jumlah',
		sources: [...khabarSources, aj.makhfudat],
		notes: [
			' Pelajaran Madinah dan Al-Ājurrūmiyyah tidak menyebut istilah rābiṭ secara terpisah; Qaṭr an-Nadā menyebut bahwa khabar jumlah memerlukan rābiṭ.'
		],
		links: [links.khabar, links.nominal],
		tokens: [
			mubtada('murid', 'طَالِبٌ berarti “murid”.'),
			noun({
				role: 'mubtada',
				also: ['mudhaf'],
				partOf: 'khabar',
				reason:
					'Mubtada kedua. Bersama khabar-nya ia membentuk jumlah ismiyyah yang menjadi khabar bagi الطَّالِبُ. Ia juga muḍāf bagi kata ganti ـهُ.',
				wc: 'Dapat didahului harf jarr (misalnya فِي كِتَابِهِ), salah satu tanda isim.',
				vowel: vowel('ḍammah', 'raf', 'Mubtada’ berstatus rafa‘, tandanya ḍammah.'),
				segments: [
					{ text: 'كِتَابُ', kind: 'stem', note: 'كِتَابٌ berarti “buku”; di sini berbentuk muḍāf.' },
					{
						text: 'هُ',
						kind: 'attached-pronoun',
						note: 'Kata ganti “-nya” (ḍamīr muttaṣil): kembali ke الطَّالِبُ dan menjadi rābiṭ antara khabar jumlah dan mubtada pertama. Ia muḍāf ilaih, mabnī, di tempat jarr.'
					}
				]
			}),
			noun({
				role: 'khabar',
				partOf: 'khabar',
				reason: 'Khabar bagi كِتَابُهُ: “baru”.',
				vowel: vowel('tanwīn ḍammah', 'raf', 'Khabar berstatus rafa‘; di sini bertanwin ḍammah.')
			})
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Jumlah كِتَابُهُ جَدِيدٌ adalah kabar tentang الطَّالِبُ.'),
			rel('mubtada-khabar', [2], [3], 'Di dalam jumlah itu: kabar tentang buku adalah baru.'),
			rel('dhamir-marji', [2], [1], 'ـهُ pada كِتَابُهُ kembali ke الطَّالِبُ.')
		]
	}),
	annotate({
		id: 'sn-fi-haqiba-kitab',
		rule: 'khabar-types',
		example: 'kt-muqaddam-jar',
		sources: [...khabarSources, aj.makhfudat],
		notes: [khabarNote, syibhNote],
		links: [links.khabar, links.nominal],
		tokens: [
			harfJar('khabar'),
			majrur('حَقِيبَةٌ berarti “tas”.', 'khabar'),
			noun({
				role: 'mubtada',
				reason: 'Mubtada yang diakhirkan: nakirah, sehingga khabar syibh-jumlah mendahuluinya.',
				vowel: vowel('tanwīn ḍammah', 'raf', 'Mubtada’ berstatus rafa‘; di sini bertanwin ḍammah.')
			})
		],
		relations: [
			rel(
				'mubtada-khabar',
				[3],
				[1, 2],
				'Kabar tentang buku adalah tempatnya, yang ditulis lebih dahulu.'
			),
			rel('jar-majrur', [1], [2], 'الْحَقِيبَةِ majrūr karena فِي.')
		]
	}),
	annotate({
		id: 'sn-inda-talib-kitab',
		rule: 'khabar-types',
		example: 'kt-muqaddam-inda',
		sources: [...khabarSources, aj.zharf, aj.makhfudat],
		notes: [
			khabarNote,
			' Para ahli nahwu menerangkan kedudukan ẓarf sebagai khabar dengan cara yang berbeda-beda; sumber yang dikutip tidak merincinya.'
		],
		links: [links.khabar],
		tokens: [
			noun({
				role: 'zharf',
				also: ['mudhaf', 'khabar'],
				reason:
					'Ẓarf makān: عِنْدَ + isim menyatakan kepemilikan. Ia muḍāf bagi isim sesudahnya dan mengisi posisi khabar yang mendahului.',
				wc: 'Dapat didahului harf jarr (misalnya مِنْ عِنْدِ الطَّالِبِ), salah satu tanda isim.',
				vowel: vowel('fatḥah', 'nasb', 'Ẓarf berstatus naṣb, tandanya fatḥah.')
			}),
			noun({
				role: 'mudhaf-ilaih',
				partOf: 'khabar',
				reason: 'Kata kedua iḍāfah: isim sesudah muḍāf, selalu majrūr.',
				vowel: vowel('kasrah', 'jarr', 'Muḍāf ilaih berstatus jarr, tandanya kasrah.'),
				stem: 'طَالِبٌ berarti “murid”.'
			}),
			noun({
				role: 'mubtada',
				reason: 'Mubtada yang diakhirkan: nakirah, sehingga khabar yang berupa ẓarf mendahuluinya.',
				vowel: vowel('tanwīn ḍammah', 'raf', 'Mubtada’ berstatus rafa‘; di sini bertanwin ḍammah.')
			})
		],
		relations: [
			rel('mubtada-khabar', [3], [1, 2], 'Kabar tentang buku adalah kepemilikan oleh murid.'),
			rel('mudhaf-mudhaf-ilaih', [1], [2], 'Muḍāf ilaih majrūr; عِنْدَ tidak bertanwin.')
		]
	}),
	annotate({
		id: 'sn-laysa-fi-haqiba-kitab',
		rule: 'khabar-types',
		example: 'kt-laysa-muqaddam',
		sources: [...khabarSources, ajSources.awamil, md.kana, aj.makhfudat, qatrSources.nawasikh],
		notes: [khabarNote, syibhNote],
		links: [links.khabar, links.kana, links.negNominal],
		tokens: [
			nasikhVerb('negatif', tandaLaysa),
			harfJar('khabar-kana'),
			majrur('حَقِيبَةٌ berarti “tas”.', 'khabar-kana'),
			noun({
				role: 'ism-kana',
				reason: 'Ism laysa yang diakhirkan: tetap marfū‘, meskipun khabar-nya mendahuluinya.',
				vowel: vowel('tanwīn ḍammah', 'raf', 'Ism laysa berstatus rafa‘; di sini bertanwin ḍammah.')
			})
		],
		relations: [
			rel('nasikh-ism', [1], [4], 'لَيْسَ merafa‘kan كِتَابٌ.'),
			rel('ism-khabar-nasikh', [4], [2, 3], 'Khabar laysa: فِي الْحَقِيبَةِ.'),
			rel('jar-majrur', [2], [3], 'الْحَقِيبَةِ majrūr karena فِي.')
		]
	}),
	annotate({
		id: 'sn-inna-fi-dar-rajulan',
		rule: 'khabar-types',
		example: 'kt-inna-muqaddam',
		sources: [...khabarSources, ajSources.awamil, md.inna, aj.makhfudat, qatrSources.nawasikh],
		notes: [khabarNote, syibhNote],
		links: [links.khabar, links.inna],
		tokens: [
			harf('harf-nasikh', 'Harf nāsikh: إِنَّ menaṣabkan ism-nya dan merafa‘kan khabar-nya.'),
			harfJar('khabar-inna'),
			majrur('دَارٌ berarti “rumah”.', 'khabar-inna'),
			noun({
				role: 'ism-inna',
				reason: 'Ism inna yang diakhirkan: nakirah, sehingga khabar syibh-jumlah mendahuluinya.',
				vowel: tanwinNasb
			})
		],
		relations: [
			rel('nasikh-ism', [1], [4], 'إِنَّ menaṣabkan رَجُلًا.'),
			rel('ism-khabar-nasikh', [4], [2, 3], 'Khabar inna: فِي الدَّارِ.'),
			rel('jar-majrur', [2], [3], 'الدَّارِ majrūr karena فِي.')
		]
	})
];

// ---- verbs with two objects ------------------------------------------------------------------
const secondObject = (reason: string) =>
	noun({
		role: 'maful-bih-kedua',
		reason,
		vowel: vowel('tanwīn fatḥah', 'nasb', 'Objek berstatus naṣb; di sini bertanwin fatḥah.')
	});

const twoObjectsAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-aata-muallim-talib-kitaban',
		rule: 'two-objects',
		example: 'to-aata',
		sources: [aj.mafulBih, md.transitive],
		notes: [
			' Daftar fi‘il tipe أَعْطَى tidak ada pada sumber yang dikutip; Madinah Arabic (pelajaran 33) hanya memperkenalkan fi‘il berobjek satu, dua atau tiga.'
		],
		links: [links.two],
		tokens: [
			fiil('Verba kalimat verbal yang memerlukan dua objek.'),
			faail('مُعَلِّمٌ berarti “guru”.'),
			mafulBih(
				'طَالِبٌ berarti “murid”.',
				' Pada fi‘il ini ia penerima pemberian (objek pertama), bukan benda yang diberikan.'
			),
			secondObject('Objek kedua: benda yang diberikan. Ia manṣūb seperti objek pertama.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang memberi adalah الْمُعَلِّمُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang diberi (penerima) adalah الطَّالِبَ.'),
			rel('fiil-maful-bih-kedua', [1], [4], 'Yang diberikan adalah كِتَابًا.')
		]
	}),
	annotate({
		id: 'sn-zanantu-talib-mujtahidan',
		rule: 'two-objects',
		example: 'to-zanna',
		sources: [ajSources.zann, aj.fail, md.twoObjects],
		notes: [
			' Al-Ājurrūmiyyah dan Madinah Arabic (pelajaran 63) menyebut bahwa dua objek ظَنَّ asalnya mubtada dan khabar; kata ganti pelaku تُ termasuk fā‘il muḍmar yang dicontohkan Al-Ājurrūmiyyah (Bāb al-fā‘il).'
		],
		links: [links.two],
		tokens: [
			fiil(
				'Verba kalimat verbal. Pelakunya, “saya”, melekat pada kata ini sebagai تُ. Fi‘il kelompok ظَنَّ memerlukan dua objek.',
				{
					segments: withSubjectPronoun(
						'ظَنَنْتُ',
						'تُ',
						'Batang fi‘il māḍī ظَنَّ; di depan تُ tasydid diurai menjadi dua nūn (ظَنَنْـ) dan nūn kedua bersukun.'
					)
				}
			),
			mafulBih('طَالِبٌ berarti “murid”.', ' Ia objek pertama; sebelum ظَنَّ masuk, ia mubtada.'),
			secondObject('Objek kedua; sebelum ظَنَّ ia khabar (مُجْتَهِدٌ), kini manṣūb.')
		],
		relations: [
			rel('fiil-maful-bih', [1], [2], 'Yang dikira: الطَّالِبَ.'),
			rel('fiil-maful-bih-kedua', [1], [3], 'Sifat yang disangkakan kepadanya: مُجْتَهِدًا.')
		]
	})
];

// ---- agreement of verb and plural doer -------------------------------------------------------
const agreeSources = [qatrSources.fail, aj.fail] as const;
const agreeNote = pluralNote;
const muallimunSegments: readonly TokenSegment[] = [
	{
		text: 'الْ',
		kind: 'definite-article',
		note: 'Awalan الْـ membuat kata ini tertentu (ma‘rifah).'
	},
	{ text: 'مُعَلِّمُ', kind: 'stem', note: 'مُعَلِّمٌ berarti “guru”.' },
	{
		text: 'ونَ',
		kind: 'stem',
		note: 'Wāw tanda rafa‘ jamak mudzakkar sālim, disusul nūn. Wāw ini penanda kasus, berbeda dari wāw jamā‘ah pada كَتَبُوا.'
	}
];
const wawJama = (stemNote: string) => [
	{ text: 'كَتَبُ', kind: 'stem' as const, note: stemNote },
	{
		text: 'وا',
		kind: 'attached-pronoun' as const,
		note: 'Wāw jamā‘ah: kata ganti pelaku jamak (ḍamīr muttaṣil, berkedudukan fā‘il) yang melekat pada fi‘il. Alif sesudah wāw tidak dibaca.'
	}
];

const agreementAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-kataba-tullab-dars',
		rule: 'agreement-plural',
		example: 'ag-vso-tullab',
		sources: agreeSources,
		notes: [agreeNote],
		links: [links.agree, links.verbal],
		tokens: [
			fiil('Verba kalimat verbal yang mendahului pelaku jamak; ia tetap berbentuk tunggal.'),
			noun({
				role: 'fail',
				reason: 'Pelaku (fā‘il): jamak taksir dari طَالِبٌ.',
				wc: 'Diawali الْـ; menyebut orang.',
				vowel: vowel('ḍammah', 'raf', 'Fā‘il berstatus rafa‘, tandanya ḍammah.'),
				stem: 'طُلَّابٌ berarti “para murid”.'
			}),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang menulis adalah الطُّلَّابُ; fi‘il tidak ikut jamak.'),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-tullab-katabu-dars',
		rule: 'agreement-plural',
		example: 'ag-svo-tullab',
		sources: agreeSources,
		notes: [agreeNote],
		links: [links.agree, links.nominal],
		tokens: [
			noun({
				role: 'mubtada',
				reason: 'Topik kalimat nominal: kalimat memberi kabar tentang para murid.',
				wc: 'Diawali الْـ; menyebut orang.',
				vowel: vowel('ḍammah', 'raf', 'Mubtada’ berstatus rafa‘, tandanya ḍammah.'),
				stem: 'طُلَّابٌ berarti “para murid”.'
			}),
			fiil(
				'Fi‘il dalam jumlah yang menjadi khabar. Pelaku jamak sudah disebut di depan, jadi fi‘il memuat wāw jamā‘ah.',
				{
					partOf: 'khabar',
					segments: wawJama(
						'Batang fi‘il māḍī كَتَبَ “menulis”; bentuk jamak mengambil ḍammah pada bā’.'
					)
				}
			),
			mafulBih('دَرْسٌ berarti “pelajaran”.', ' Ia berada di dalam khabar.', 'khabar')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Jumlah كَتَبُوا الدَّرْسَ adalah kabar tentang الطُّلَّابُ.'),
			rel('fiil-maful-bih', [2], [3], 'Yang ditulis adalah الدَّرْسَ.'),
			rel('dhamir-marji', [2], [1], 'Wāw jamā‘ah pada كَتَبُوا kembali ke الطُّلَّابُ.')
		]
	}),
	annotate({
		id: 'sn-kataba-muallimun-dars',
		rule: 'agreement-plural',
		example: 'ag-vso-muallimun',
		sources: [...agreeSources, aj.irab],
		notes: [agreeNote],
		links: [links.agree, links.verbal],
		tokens: [
			fiil('Verba kalimat verbal yang mendahului pelaku jamak; ia tetap berbentuk tunggal.'),
			noun({
				role: 'fail',
				reason: 'Pelaku (fā‘il): jamak mudzakkar sālim dari مُعَلِّمٌ.',
				wc: 'Diawali الْـ; menyebut orang.',
				vowel: vowel(
					'wāw',
					'raf',
					'Jamak mudzakkar sālim berstatus rafa‘ dengan huruf wāw (الْمُعَلِّمُونَ).'
				),
				segments: muallimunSegments
			}),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang menulis adalah الْمُعَلِّمُونَ; fi‘il tidak ikut jamak.'),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-muallimun-katabu-dars',
		rule: 'agreement-plural',
		example: 'ag-svo-muallimun',
		sources: [...agreeSources, aj.irab],
		notes: [agreeNote],
		links: [links.agree, links.nominal],
		tokens: [
			noun({
				role: 'mubtada',
				reason: 'Topik kalimat nominal: kalimat memberi kabar tentang para guru.',
				wc: 'Diawali الْـ; menyebut orang.',
				vowel: vowel(
					'wāw',
					'raf',
					'Jamak mudzakkar sālim berstatus rafa‘ dengan huruf wāw (الْمُعَلِّمُونَ).'
				),
				segments: muallimunSegments
			}),
			fiil(
				'Fi‘il dalam jumlah yang menjadi khabar. Pelaku jamak sudah disebut di depan, jadi fi‘il memuat wāw jamā‘ah.',
				{
					partOf: 'khabar',
					segments: wawJama(
						'Batang fi‘il māḍī كَتَبَ “menulis”; bentuk jamak mengambil ḍammah pada bā’.'
					)
				}
			),
			mafulBih('دَرْسٌ berarti “pelajaran”.', ' Ia berada di dalam khabar.', 'khabar')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Jumlah كَتَبُوا الدَّرْسَ adalah kabar tentang الْمُعَلِّمُونَ.'),
			rel('fiil-maful-bih', [2], [3], 'Yang ditulis adalah الدَّرْسَ.'),
			rel('dhamir-marji', [2], [1], 'Wāw jamā‘ah pada كَتَبُوا kembali ke الْمُعَلِّمُونَ.')
		]
	})
];

export const sentenceExtraAnnotations: readonly AnnotatedSentence[] = [
	...kanaAnnotations,
	...innaAnnotations,
	...negationNominalAnnotations,
	...laJinsAnnotations,
	...nahyAnnotations,
	...hamzahAnnotations,
	...questionAnnotations,
	...khabarAnnotations,
	...twoObjectsAnnotations,
	...agreementAnnotations
];
