/**
 * VP-01 annotations for the 25 cards of the KB-05a groups on /kaidah/kalimat/: fi‘il amr, muḍāri‘
 * manṣūb after أَنْ and lām kay, muḍāri‘ majzūm after لَمْ, muḍāri‘ manṣūb after لَنْ,
 * al-af‘āl al-khamsah, and maṣdar ṣarīḥ against maṣdar mu’awwal.
 *
 * Builders and sources: sentence-annotation-kit.ts. The Arabic, glosses and translations are read
 * from the example, so an annotation cannot drift from the card. The analysis text is original
 * Indonesian teaching material; the cited sources justify terms and rules, not the sentences.
 * Everything stays `draft` (ADR-004 D-9). Audit: docs/data/kb05a-modus-audit.md.
 */
import type {
	AnnotatedSentence,
	AnnotationSource,
	RuleLink
} from '#lib/domain/grammar/annotation.js';
import type { SentenceRuleId } from './sentence-rules.js';
import { aj } from './annotation-builders.js';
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
	madinahLesson,
	mubtada,
	noun,
	rel,
	tandaFiilMudhari,
	vowel
} from './sentence-annotation-kit.js';

const link = (hash: SentenceRuleId, label: string): RuleLink => ({
	label,
	path: 'kaidah/kalimat/',
	hash
});
const moodLinks = {
	amr: link('amr', 'Kaidah fi‘il amr'),
	anLi: link('an-li-nasb', 'Kaidah muḍāri‘ manṣūb setelah أَنْ dan lām kay'),
	lam: link('lam-majzum', 'Kaidah muḍāri‘ majzūm setelah لَمْ'),
	lan: link('lan-mansub', 'Kaidah muḍāri‘ manṣūb setelah لَنْ'),
	khamsah: link('af-al-khamsah', 'Kaidah al-af‘āl al-khamsah'),
	masdar: link('masdar-sarih', 'Kaidah maṣdar ṣarīḥ dan maṣdar mu’awwal')
};

const wiktionary = (lemma: string, slug: string, locator: string): AnnotationSource => ({
	label: `Wiktionary · tabel konjugasi ${lemma}`,
	url: `https://en.wiktionary.org/wiki/${slug}`,
	locator
});
const wikt = {
	kataba: (locator: string) => wiktionary('كَتَبَ', '%D9%83%D8%AA%D8%A8', locator),
	qaraa: (locator: string) => wiktionary('قَرَأَ', '%D9%82%D8%B1%D8%A3', locator),
	fataha: (locator: string) => wiktionary('فَتَحَ', '%D9%81%D8%AA%D8%AD', locator),
	baa: (locator: string) => wiktionary('بَاعَ', '%D8%A8%D8%A7%D8%B9', locator),
	bana: (locator: string) => wiktionary('بَنَى', '%D8%A8%D9%86%D9%89', locator),
	wajada: (locator: string) => wiktionary('وَجَدَ', '%D9%88%D8%AC%D8%AF', locator),
	jalasa: (locator: string) => wiktionary('جَلَسَ', '%D8%AC%D9%84%D8%B3', locator)
};
const mdl = {
	imperative: madinahLesson(40, 'Indeclension of the Imperative Verb'),
	declension: madinahLesson(36, 'Declension of the Present Verb'),
	five: madinahLesson(35, 'The Five Verbs'),
	fiveDeclension: madinahLesson(37, 'Declension of the Five Verbs'),
	verbalNouns: madinahLesson(50, 'Verbal Nouns')
};
const masdarMuawwal: AnnotationSource = {
	label: 'Wikipedia Arab · المصدر المؤول',
	url: 'https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%AF%D8%B1_%D9%85%D8%A4%D9%88%D9%84',
	locator:
		'Huruf maṣdar أَنْ + muḍāri‘; أَنْ tersembunyi setelah lām at-ta‘līl; i‘rab maṣdar mu’awwal menurut tempatnya'
};

const tanwinNasb = vowel('tanwīn fatḥah', 'nasb', 'Berstatus naṣb; di sini bertanwin fatḥah.');
const objectTanwin = (reason: string) => noun({ role: 'maful-bih', reason, vowel: tanwinNasb });
const wcAmr =
	'Fi‘il amr: salah satu dari tiga jenis fi‘il menurut Al-Ājurrūmiyyah (māḍī, muḍāri‘, amr). Ia menyatakan permintaan perbuatan.';
const hunaIsim = (reason: string) =>
	fixedIsim({
		role: 'zharf',
		reason,
		wc: 'Isim isyārah tempat; dapat didahului harf jarr (misalnya مِنْ هُنَا), salah satu tanda isim.',
		place: 'naṣb'
	});
const pronounMubtada = (reason: string) =>
	fixedIsim({
		role: 'mubtada',
		reason,
		wc: 'Ḍamīr munfaṣil: Madinah Arabic (pelajaran 23) menggolongkan kata ganti sebagai isim yang bentuknya tetap.',
		place: 'rafa‘'
	});

const lamSpec = harf(
	'harf-nafi',
	'Harf jazm yang menafikan perbuatan lampau; ia menjazmkan muḍāri‘ sesudahnya.'
);
const lanSpec = harf(
	'harf-nafi',
	'Harf naṣb yang menafikan perbuatan di masa depan; ia menaṣabkan muḍāri‘ sesudahnya.'
);
/** The same particles inside a verbal clause that serves as the khabar of a mubtada’. */
const lamInKhabar = harf(
	'harf-nafi',
	'Harf jazm yang menafikan perbuatan lampau; ia menjazmkan muḍāri‘ sesudahnya.',
	{ partOf: 'khabar' }
);
const lanInKhabar = harf(
	'harf-nafi',
	'Harf naṣb yang menafikan perbuatan di masa depan; ia menaṣabkan muḍāri‘ sesudahnya.',
	{ partOf: 'khabar' }
);

// ---- fi‘il amr -------------------------------------------------------------------------------
const amrSources = [
	mdl.imperative,
	ajSources.afal,
	wikt.kataba('Tabel aktif · amr dan jazm orang kedua')
] as const;
const amrNote =
	' Al-Ājurrūmiyyah menyebut amr majzūm selalu, Madinah Arabic menyebutnya mabnī; tanda yang tampak sama. Bentuk fi‘il diambil dari sel tabel Wiktionary yang dicatat proyek.';

const amrAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-uktub-huna',
		rule: 'amr',
		example: 'am-iktub-huna',
		sources: amrSources,
		notes: [amrNote],
		links: [moodLinks.amr, links.laNahy],
		tokens: [
			fiil(
				'Fi‘il amr orang kedua maskulin tunggal: perintah kepada satu laki-laki. Akhirnya sukūn; pelakunya ḍamīr mustatir أَنْتَ.',
				{ wc: wcAmr }
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [rel('fiil-zharf', [1], [2], 'Tempat menulis: di sini.')]
	}),
	annotate({
		id: 'sn-iftahi-bab',
		rule: 'amr',
		example: 'am-iftahi-bab',
		sources: [
			mdl.imperative,
			ajSources.afal,
			wikt.fataha('Tabel aktif · muḍāri‘ orang kedua feminin dan amr')
		],
		notes: [amrNote],
		links: [moodLinks.amr, links.verbal],
		tokens: [
			fiil(
				'Fi‘il amr orang kedua feminin tunggal: nūn pada تَفْتَحِينَ gugur. Yā’ di akhir adalah ḍamīr pelaku.',
				{
					wc: wcAmr,
					segments: [
						{
							text: 'اِفْتَحِ',
							kind: 'stem',
							note: 'Pangkal fi‘il amr dari فَتَحَ, berhamzah waṣl berkasrah.'
						},
						{
							text: 'ي',
							kind: 'attached-pronoun',
							note: 'Yā’ mukhāṭabah: ḍamīr pelaku orang kedua feminin tunggal, melekat pada fi‘il.'
						}
					]
				}
			),
			mafulBih('بَابٌ berarti “pintu”.')
		],
		relations: [rel('fiil-maful-bih', [1], [2], 'Yang dibuka adalah الْبَابَ.')]
	}),
	annotate({
		id: 'sn-ibni-baytan',
		rule: 'amr',
		example: 'am-ibni-baytan',
		sources: [mdl.imperative, ajSources.afal, wikt.bana('Tabel aktif · muḍāri‘ يَبْنِي dan amr اِبْنِ')],
		notes: [amrNote],
		links: [moodLinks.amr],
		tokens: [
			fiil('Fi‘il amr dari fi‘il nāqiṣ: yā’ akhir pada يَبْنِي gugur, kasra tersisa pada nūn.', {
				wc: wcAmr
			}),
			objectTanwin('Objek langsung: yang dibangun. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [1], [2], 'Yang dibangun adalah بَيْتًا.')]
	}),
	annotate({
		id: 'sn-bi-baytan',
		rule: 'amr',
		example: 'am-bi-baytan',
		sources: [
			mdl.imperative,
			ajSources.afal,
			wikt.baa('Tabel aktif · muḍāri‘ يَبِيعُ, jazm يَبِعْ dan amr بِعْ')
		],
		notes: [
			amrNote,
			' Pada fi‘il ajwaf, hilangnya yā’ tengah dicatat dari tabel; sebab dua sukūn bertemu adalah penjelasan umum penyusun, bukan rumusan sumber yang dikutip.'
		],
		links: [moodLinks.amr],
		tokens: [
			fiil(
				'Fi‘il amr dari fi‘il ajwaf: yā’ tengah pada يَبِيعُ tidak tampil pada بِعْ. Huruf pertama sudah berharakat, jadi tanpa hamzah waṣl.',
				{ wc: wcAmr }
			),
			objectTanwin('Objek langsung: yang dijual. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [1], [2], 'Yang dijual adalah بَيْتًا.')]
	})
];

// ---- أَنْ dan lām kay ------------------------------------------------------------------------
const anSources = [
	ajSources.afal,
	mdl.declension,
	masdarMuawwal,
	wikt.qaraa('Tabel aktif · muḍāri‘ manṣūb orang pertama dan ketiga')
] as const;
const lamKay = (stem: string, note: string) =>
	fiil(note, {
		wc: tandaFiilMudhari,
		segments: [
			{
				text: 'لِ',
				kind: 'attached-particle',
				note: 'Lām kay (lām at-ta‘līl): “agar, untuk”. Ia melekat pada fi‘il dan menaṣabkannya; menurut Wikipedia Arab أَنْ tersembunyi di antaranya.'
			},
			{ text: stem, kind: 'stem', note: 'Muḍāri‘ manṣūb: ḍamma akhir berganti fatḥa.' }
		]
	});
const anNote =
	' Lām kay dan أَنْ yang tersembunyi didasarkan pada Wikipedia Arab; Al-Ājurrūmiyyah hanya menyebut لَامُ كَيْ dalam daftar pemaṣab.';

const anAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-jalasa-liyaqraa',
		rule: 'an-li-nasb',
		example: 'an-jalasa-liyaqraa',
		sources: anSources,
		notes: [anNote],
		links: [moodLinks.anLi, links.verbal],
		tokens: [
			fiil('Fi‘il māḍī orang ketiga maskulin tunggal.'),
			faail('طَالِبٌ berarti “murid”.'),
			lamKay(
				'يَقْرَأَ',
				'Muḍāri‘ manṣūb: ḍamma pada يَقْرَأُ berganti fatḥa. Pelakunya ḍamīr mustatir هُوَ.'
			),
			mafulBih('كِتَابٌ berarti “buku”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang duduk adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [3], [4], 'Yang dibaca adalah الْكِتَابَ.')
		]
	}),
	annotate({
		id: 'sn-fatahtu-liaqraa',
		rule: 'an-li-nasb',
		example: 'an-fataha-liaqraa',
		sources: [...anSources, wikt.fataha('Tabel aktif · lampau orang pertama')],
		notes: [anNote],
		links: [moodLinks.anLi],
		tokens: [
			fiil('Fi‘il māḍī orang pertama tunggal: tā’ adalah ḍamīr pelaku “saya”.', {
				segments: [
					{ text: 'فَتَحْ', kind: 'stem', note: 'Pangkal fi‘il māḍī dari فَتَحَ.' },
					{
						text: 'تُ',
						kind: 'attached-pronoun',
						note: 'Kata ganti pelaku “saya” (ḍamīr muttaṣil, berkedudukan sebagai fā‘il) yang melekat pada fi‘il.'
					}
				]
			}),
			mafulBih('كِتَابٌ berarti “buku”.'),
			lamKay(
				'أَقْرَأَ',
				'Muḍāri‘ manṣūb orang pertama tunggal: أَقْرَأُ menjadi أَقْرَأَ. Pelakunya ḍamīr mustatir أَنَا.'
			)
		],
		relations: [rel('fiil-maful-bih', [1], [2], 'Yang dibuka adalah الْكِتَابَ.')]
	}),
	annotate({
		id: 'sn-min-almufid-an-taqraa',
		rule: 'an-li-nasb',
		example: 'an-min-almufid-an',
		sources: anSources,
		notes: [
			anNote,
			' Penjelasan أَنْ تَقْرَأَ sebagai mubtada’ muakhkhar mengikuti Wikipedia Arab tentang maṣdar mu’awwal; Al-Ājurrūmiyyah tidak membahas maṣdar mu’awwal.'
		],
		links: [moodLinks.anLi, moodLinks.masdar, links.khabar],
		tokens: [
			harfJar('khabar'),
			majrur('مُفِيدٌ berarti “bermanfaat”.', 'khabar'),
			harf(
				'harf-nashb',
				'Harf naṣb dan harf maṣdar: أَنْ menaṣabkan muḍāri‘ dan membentuk maṣdar mu’awwal bersama fi‘ilnya.',
				{ partOf: 'mubtada' }
			),
			fiil('Muḍāri‘ manṣūb: ḍamma pada تَقْرَأُ berganti fatḥa. Pelakunya ḍamīr mustatir أَنْتَ.', {
				wc: tandaFiilMudhari,
				partOf: 'mubtada'
			})
		],
		relations: [
			rel('jar-majrur', [1], [2], 'الْمُفِيدِ majrūr karena مِنَ.'),
			rel(
				'mubtada-khabar',
				[3, 4],
				[1, 2],
				'Kabar tentang “bahwa kamu membaca” adalah “bermanfaat”, yang ditulis lebih dahulu.'
			)
		]
	}),
	annotate({
		id: 'sn-jalasa-liyabiia',
		rule: 'an-li-nasb',
		example: 'an-jalasa-liyabii-a',
		sources: [...anSources, wikt.baa('Tabel aktif · muḍāri‘ manṣūb يَبِيعَ')],
		notes: [anNote],
		links: [moodLinks.anLi, moodLinks.lam],
		tokens: [
			fiil('Fi‘il māḍī orang ketiga maskulin tunggal.'),
			faail('طَالِبٌ berarti “murid”.'),
			lamKay(
				'يَبِيعَ',
				'Muḍāri‘ manṣūb dari fi‘il ajwaf: yā’ tengah tetap tampil, ḍamma akhir berganti fatḥa.'
			),
			mafulBih('كِتَابٌ berarti “buku”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang duduk adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [3], [4], 'Yang dijual adalah الْكِتَابَ.')
		]
	})
];

// ---- لَمْ ------------------------------------------------------------------------------------
const lamSources = [
	ajSources.afal,
	mdl.declension,
	wikt.jalasa('Tabel aktif · muḍāri‘ majzūm orang kedua')
] as const;
const lamNote =
	' Hanya tanda jazm pada muḍāri‘; gugurnya huruf ‘illah dicatat dari tabel Wiktionary, dan sebabnya adalah penjelasan umum penyusun.';

const lamAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-lam-tajlis-huna',
		rule: 'lam-majzum',
		example: 'lm-lam-tajlis-huna',
		sources: lamSources,
		notes: [lamNote],
		links: [moodLinks.lam, links.negation],
		tokens: [
			lamSpec,
			fiil(
				'Muḍāri‘ majzūm: ḍamma pada تَجْلِسُ berganti sukūn karena لَمْ. Pelakunya ḍamīr mustatir أَنْتَ.',
				{
					wc: tandaFiilMudhari
				}
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan duduk.')
		],
		relations: [rel('fiil-zharf', [2], [3], 'Tempat duduk: di sini.')]
	}),
	annotate({
		id: 'sn-lam-yabi-baytan',
		rule: 'lam-majzum',
		example: 'lm-lam-yabi-baytan',
		sources: [...lamSources, wikt.baa('Tabel aktif · muḍāri‘ يَبِيعُ dan majzūm يَبِعْ')],
		notes: [lamNote],
		links: [moodLinks.lam, moodLinks.lan],
		tokens: [
			lamSpec,
			fiil(
				'Muḍāri‘ majzūm dari fi‘il ajwaf: yā’ tengah pada يَبِيعُ tidak tampil pada يَبِعْ. Pelakunya ḍamīr mustatir هُوَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang dijual. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak dijual adalah بَيْتًا.')]
	}),
	annotate({
		id: 'sn-lam-yabni-baytan',
		rule: 'lam-majzum',
		example: 'lm-lam-yabni-baytan',
		sources: [...lamSources, wikt.bana('Tabel aktif · muḍāri‘ يَبْنِي dan majzūm يَبْنِ')],
		notes: [lamNote],
		links: [moodLinks.lam, moodLinks.lan],
		tokens: [
			lamSpec,
			fiil(
				'Muḍāri‘ majzūm dari fi‘il nāqiṣ: yā’ akhir pada يَبْنِي gugur; tanda jazm adalah pembuangan huruf ‘illah. Pelakunya ḍamīr mustatir هُوَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang dibangun. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak dibangun adalah بَيْتًا.')]
	}),
	annotate({
		id: 'sn-lam-yajid-kitaban',
		rule: 'lam-majzum',
		example: 'lm-lam-yajid-kitaban',
		sources: [...lamSources, wikt.wajada('Tabel aktif · muḍāri‘ يَجِدُ dan majzūm يَجِدْ')],
		notes: [lamNote],
		links: [moodLinks.lam],
		tokens: [
			lamSpec,
			fiil(
				'Muḍāri‘ majzūm dari fi‘il mitsāl: ḍamma pada يَجِدُ berganti sukūn; wāw awal وَجَدَ tidak tampil di muḍāri‘. Pelakunya ḍamīr mustatir هُوَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang ditemukan. كِتَابٌ berarti “buku”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak ditemukan adalah كِتَابًا.')]
	})
];

// ---- لَنْ ------------------------------------------------------------------------------------
const lanSources = [
	ajSources.afal,
	mdl.declension,
	wikt.kataba('Tabel aktif · muḍāri‘ manṣūb orang pertama')
] as const;
const lanNote =
	' Makna “tidak akan” untuk لَنْ adalah penjelasan umum; nuansa penegasan yang diperdebatkan ahli nahwu tidak dibahas.';

const lanAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-lan-aktuba-huna',
		rule: 'lan-mansub',
		example: 'ln-lan-aktuba-huna',
		sources: lanSources,
		notes: [lanNote],
		links: [moodLinks.lan, links.negation],
		tokens: [
			lanSpec,
			fiil(
				'Muḍāri‘ manṣūb: ḍamma pada أَكْتُبُ berganti fatḥa karena لَنْ. Pelakunya ḍamīr mustatir أَنَا.',
				{
					wc: tandaFiilMudhari
				}
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [rel('fiil-zharf', [2], [3], 'Tempat menulis: di sini.')]
	}),
	annotate({
		id: 'sn-lan-yabiia-baytan',
		rule: 'lan-mansub',
		example: 'ln-lan-yabii-baytan',
		sources: [...lanSources, wikt.baa('Tabel aktif · muḍāri‘ manṣūb يَبِيعَ')],
		notes: [lanNote],
		links: [moodLinks.lan, moodLinks.lam],
		tokens: [
			lanSpec,
			fiil(
				'Muḍāri‘ manṣūb dari fi‘il ajwaf: yā’ tengah tetap tampil, ḍamma akhir berganti fatḥa. Pelakunya ḍamīr mustatir هُوَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang dijual. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak akan dijual adalah بَيْتًا.')]
	}),
	annotate({
		id: 'sn-lan-yabniya-baytan',
		rule: 'lan-mansub',
		example: 'ln-lan-yabniya-baytan',
		sources: [...lanSources, wikt.bana('Tabel aktif · muḍāri‘ manṣūb يَبْنِيَ')],
		notes: [lanNote],
		links: [moodLinks.lan, moodLinks.lam],
		tokens: [
			lanSpec,
			fiil(
				'Muḍāri‘ manṣūb dari fi‘il nāqiṣ: yā’ akhir tetap dan berfatḥa. Pelakunya ḍamīr mustatir هُوَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang dibangun. بَيْتٌ berarti “rumah”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak akan dibangun adalah بَيْتًا.')]
	}),
	annotate({
		id: 'sn-lan-tajida-kitaban',
		rule: 'lan-mansub',
		example: 'ln-lan-tajida-kitaban',
		sources: [...lanSources, wikt.wajada('Tabel aktif · muḍāri‘ manṣūb تَجِدَ')],
		notes: [lanNote],
		links: [moodLinks.lan],
		tokens: [
			lanSpec,
			fiil(
				'Muḍāri‘ manṣūb dari fi‘il mitsāl: ḍamma pada تَجِدُ berganti fatḥa. Pelakunya ḍamīr mustatir أَنْتَ.',
				{ wc: tandaFiilMudhari }
			),
			objectTanwin('Objek langsung: yang ditemukan. كِتَابٌ berarti “buku”.')
		],
		relations: [rel('fiil-maful-bih', [2], [3], 'Yang tidak akan ditemukan adalah كِتَابًا.')]
	})
];

// ---- al-af‘āl al-khamsah -------------------------------------------------------------------------
const khamsahSources = [
	aj.irab,
	mdl.five,
	mdl.fiveDeclension,
	wikt.kataba('Tabel aktif · muḍāri‘ marfū‘, manṣūb dan majzūm orang kedua dan ketiga')
] as const;
const khamsahNote =
	' Nūn pada يَكْتُبْنَ bukan nūn af‘āl khamsah; itu ḍamīr jamak feminin dan tidak gugur. Alif sesudah wāw jamā‘ah hanya tulisan; hal itu ketentuan umum yang tidak dirumuskan oleh sumber kutipan.';
const khamsahVerb = (reason: string, note?: string) =>
	fiil(reason, { wc: tandaFiilMudhari, partOf: 'khabar', ...(note ? { note } : {}) });
const tullab = mubtada('para murid', 'طُلَّابٌ berarti “murid-murid”.');

const khamsahAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-tullab-yaktubuna',
		rule: 'af-al-khamsah',
		example: 'kh-tullab-yaktubuna',
		sources: khamsahSources,
		notes: [khamsahNote],
		links: [moodLinks.khamsah, links.agree],
		tokens: [
			tullab,
			khamsahVerb(
				'Muḍāri‘ marfū‘ dengan nūn: ini tanda rafa‘ pada af‘āl khamsah. Wāw adalah ḍamīr pelaku jamak.',
				'يَكْتُبُونَ = يَكْتُبُ + wāw (pelaku) + nūn (tanda rafa‘).'
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [
			rel('mubtada-khabar', [1], [2], 'Kabar tentang para murid adalah kalimat يَكْتُبُونَ هُنَا.'),
			rel('fiil-zharf', [2], [3], 'Tempat menulis: di sini.')
		]
	}),
	annotate({
		id: 'sn-tullab-lan-yaktubu',
		rule: 'af-al-khamsah',
		example: 'kh-tullab-lan-yaktubu',
		sources: khamsahSources,
		notes: [khamsahNote],
		links: [moodLinks.khamsah, moodLinks.lan],
		tokens: [
			tullab,
			lanInKhabar,
			khamsahVerb(
				'Muḍāri‘ manṣūb: tanda naṣb af‘āl khamsah adalah pembuangan nūn, bukan fatḥa. Wāw tetap sebagai ḍamīr pelaku.',
				'يَكْتُبُونَ menjadi يَكْتُبُوا.'
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Kabar tentang para murid adalah kalimat لَنْ يَكْتُبُوا هُنَا.'),
			rel('fiil-zharf', [3], [4], 'Tempat menulis: di sini.')
		]
	}),
	annotate({
		id: 'sn-tullab-lam-yaktubu',
		rule: 'af-al-khamsah',
		example: 'kh-tullab-lam-yaktubu',
		sources: khamsahSources,
		notes: [khamsahNote],
		links: [moodLinks.khamsah, moodLinks.lam],
		tokens: [
			tullab,
			lamInKhabar,
			khamsahVerb(
				'Muḍāri‘ majzūm: tanda jazm af‘āl khamsah adalah pembuangan nūn, bukan sukūn. Bentuknya sama dengan naṣb.',
				'يَكْتُبُونَ menjadi يَكْتُبُوا.'
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Kabar tentang para murid adalah kalimat لَمْ يَكْتُبُوا هُنَا.'),
			rel('fiil-zharf', [3], [4], 'Tempat menulis: di sini.')
		]
	}),
	annotate({
		id: 'sn-anti-lan-taktubi',
		rule: 'af-al-khamsah',
		example: 'kh-anti-lan-taktubi',
		sources: khamsahSources,
		notes: [khamsahNote],
		links: [moodLinks.khamsah, moodLinks.lan],
		tokens: [
			pronounMubtada('Ḍamīr munfaṣil orang kedua feminin tunggal; topik kalimat. Bentuknya mabnī.'),
			lanInKhabar,
			khamsahVerb(
				'Muḍāri‘ manṣūb orang kedua feminin tunggal: nūn pada تَكْتُبِينَ gugur. Yā’ adalah ḍamīr pelaku.',
				'تَكْتُبِينَ menjadi تَكْتُبِي.'
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Kabar tentang “kamu” adalah kalimat لَنْ تَكْتُبِي هُنَا.'),
			rel('fiil-zharf', [3], [4], 'Tempat menulis: di sini.')
		]
	}),
	annotate({
		id: 'sn-huma-lam-yaktuba',
		rule: 'af-al-khamsah',
		example: 'kh-huma-lam-yaktuba',
		sources: khamsahSources,
		notes: [khamsahNote],
		links: [moodLinks.khamsah, moodLinks.lam],
		tokens: [
			pronounMubtada('Ḍamīr munfaṣil dual; topik kalimat. Bentuknya mabnī.'),
			lamInKhabar,
			khamsahVerb(
				'Muḍāri‘ majzūm dual: nūn pada يَكْتُبَانِ gugur. Alif adalah ḍamīr pelaku dual.',
				'يَكْتُبَانِ menjadi يَكْتُبَا.'
			),
			hunaIsim('Ẓarf makān: keterangan tempat bagi perbuatan menulis.')
		],
		relations: [
			rel(
				'mubtada-khabar',
				[1],
				[2, 3],
				'Kabar tentang “mereka berdua” adalah kalimat لَمْ يَكْتُبَا هُنَا.'
			),
			rel('fiil-zharf', [3], [4], 'Tempat menulis: di sini.')
		]
	})
];

// ---- maṣdar ṣarīḥ dan maṣdar mu’awwal ------------------------------------------------------------
const masdarSources = [
	masdarMuawwal,
	mdl.verbalNouns,
	wikt.qaraa('Tabel aktif · muḍāri‘ manṣūb dan maṣdar قِرَاءَة'),
	wikt.kataba('Tabel aktif · muḍāri‘ manṣūb dan maṣdar كِتَابَة')
] as const;
const masdarNote =
	' Khabar maskulin tunggal pada maṣdar mu’awwal adalah ketentuan umum yang tidak dirumuskan oleh sumber kutipan; Wikipedia Arab hanya memberi contoh. Al-Ājurrūmiyyah tidak membahas maṣdar mu’awwal.';
const nashbMasdar = harf(
	'harf-nashb',
	'Harf naṣb dan harf maṣdar: أَنْ menaṣabkan muḍāri‘ dan membentuk maṣdar mu’awwal bersama fi‘ilnya.',
	{ partOf: 'mubtada' }
);

const masdarAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-alqiraa-mufidah',
		rule: 'masdar-sarih',
		example: 'ms-alqiraa-mufidah',
		sources: masdarSources,
		notes: [masdarNote],
		links: [moodLinks.masdar, links.nominal],
		tokens: [
			mubtada('membaca', 'قِرَاءَةٌ berarti “membaca”, maṣdar dari قَرَأَ.'),
			khabarTanwin('Kabar: membaca itu bermanfaat.', 'مُفِيدَةٌ berarti “bermanfaat” (feminin).')
		],
		relations: [rel('mubtada-khabar', [1], [2], 'Yang bermanfaat adalah membaca.')]
	}),
	annotate({
		id: 'sn-an-taqraa-mufid',
		rule: 'masdar-sarih',
		example: 'ms-an-taqraa-mufid',
		sources: masdarSources,
		notes: [masdarNote],
		links: [moodLinks.masdar, moodLinks.anLi],
		tokens: [
			nashbMasdar,
			fiil(
				'Muḍāri‘ manṣūb: ḍamma pada تَقْرَأُ berganti fatḥa. Bersama أَنْ ia dibaca sebagai maṣdar “bacaanmu”. Pelakunya ḍamīr mustatir أَنْتَ.',
				{ wc: tandaFiilMudhari, partOf: 'mubtada' }
			),
			khabarTanwin('Kabar: membaca itu bermanfaat.', 'مُفِيدٌ berarti “bermanfaat”.')
		],
		relations: [rel('mubtada-khabar', [1, 2], [3], 'Yang bermanfaat adalah “bahwa kamu membaca”.')]
	}),
	annotate({
		id: 'sn-min-almuhimm-kitabah',
		rule: 'masdar-sarih',
		example: 'ms-min-almuhimm-kitabah',
		sources: masdarSources,
		notes: [masdarNote],
		links: [moodLinks.masdar, links.khabar],
		tokens: [
			harfJar('khabar'),
			majrur('مُهِمٌّ berarti “penting”.', 'khabar'),
			noun({
				role: 'mubtada',
				also: ['mudhaf'],
				reason:
					'Mubtada’ yang diakhirkan, sekaligus muḍāf: maṣdar ṣarīḥ كِتَابَةٌ yang diberi iḍāfah kepada الدَّرْسِ.',
				vowel: vowel('ḍammah', 'raf', 'Mubtada’ berstatus rafa‘, tandanya ḍammah.'),
				note: 'Muḍāf tidak bertanwin.'
			}),
			noun({
				role: 'mudhaf-ilaih',
				partOf: 'mubtada',
				reason: 'Isim yang mengikuti muḍāf dan majrūr.',
				vowel: vowel('kasrah', 'jarr', 'Muḍāf ilaih berstatus jarr, tandanya kasrah.'),
				stem: 'دَرْسٌ berarti “pelajaran”.'
			})
		],
		relations: [
			rel('jar-majrur', [1], [2], 'الْمُهِمِّ majrūr karena مِنَ.'),
			rel('mudhaf-mudhaf-ilaih', [3], [4], 'كِتَابَةُ adalah muḍāf; الدَّرْسِ adalah muḍāf ilaih.'),
			rel('mubtada-khabar', [3], [1, 2], 'Kabar tentang penulisan pelajaran adalah “penting”.')
		]
	}),
	annotate({
		id: 'sn-min-almuhimm-an-taktuba',
		rule: 'masdar-sarih',
		example: 'ms-min-almuhimm-an-taktuba',
		sources: masdarSources,
		notes: [masdarNote],
		links: [moodLinks.masdar, moodLinks.anLi],
		tokens: [
			harfJar('khabar'),
			majrur('مُهِمٌّ berarti “penting”.', 'khabar'),
			nashbMasdar,
			fiil('Muḍāri‘ manṣūb: ḍamma pada تَكْتُبُ berganti fatḥa. Pelakunya ḍamīr mustatir أَنْتَ.', {
				wc: tandaFiilMudhari,
				partOf: 'mubtada'
			}),
			mafulBih('دَرْسٌ berarti “pelajaran”.', '', 'mubtada')
		],
		relations: [
			rel('jar-majrur', [1], [2], 'الْمُهِمِّ majrūr karena مِنَ.'),
			rel('fiil-maful-bih', [4], [5], 'Yang ditulis adalah الدَّرْسَ.'),
			rel(
				'mubtada-khabar',
				[3, 4, 5],
				[1, 2],
				'Kabar tentang “bahwa kamu menulis pelajaran itu” adalah “penting”.'
			)
		]
	})
];

export const sentenceMoodAnnotations: readonly AnnotatedSentence[] = [
	...amrAnnotations,
	...anAnnotations,
	...lamAnnotations,
	...lanAnnotations,
	...khamsahAnnotations,
	...masdarAnnotations
];
