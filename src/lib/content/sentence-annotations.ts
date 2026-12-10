/**
 * VP-01 annotations for the original 18 G-04 cards on /kaidah/kalimat/ (issue #17): 16 annotated
 * sentences, because two pairs of cards are the same sentence (one annotation lists both origins).
 * Builders and sources: sentence-annotation-kit.ts. Everything stays `draft` (ADR-004 D-9).
 * Per-sentence source check: docs/data/g04-sentence-audit.md.
 */
import { aj } from './annotation-builders.js';
import type { AnnotatedSentence } from '#lib/domain/grammar/annotation.js';
import {
	ajSources,
	annotate,
	faail,
	fiil,
	harf,
	harfJar,
	khabarTanwin,
	links,
	mafulBih,
	majrur,
	md,
	mubtada,
	noun,
	qatrSources,
	rel,
	syibhNote,
	tandaFiilMudhari,
	vowel
} from './sentence-annotation-kit.js';

const naibNote =
	' Al-Ājurrūmiyyah tidak memakai istilah nā’ib al-fā‘il; ia menyebutnya al-maf‘ūl alladhī lam yusamma fā‘iluh. Istilah nā’ib al-fā‘il mengikuti Madinah Arabic pelajaran 65.';

export const sentenceOriginalAnnotations: readonly AnnotatedSentence[] = [
	annotate({
		id: 'sn-kitab-jadid',
		rule: 'nominal',
		example: 'nominal-simple',
		also: [{ rule: 'nawasikh', example: 'nawasikh-base' }],
		sources: [aj.mubtada, aj.marfuat, md.nominal],
		links: [links.nominal, links.nawasikh],
		tokens: [
			mubtada('buku', 'كِتَابٌ berarti “buku”.'),
			khabarTanwin('Informasi yang melengkapi mubtada’: buku itu baru.', 'جَدِيدٌ berarti “baru”.')
		],
		relations: [rel('mubtada-khabar', [1], [2], 'Kabar tentang buku adalah sifatnya: baru.')]
	}),
	annotate({
		id: 'sn-kitab-fi-haqiba',
		rule: 'nominal',
		example: 'nominal-prepositional',
		sources: [aj.mubtada, aj.makhfudat, md.nominal],
		notes: [syibhNote],
		links: [links.nominal],
		tokens: [
			mubtada('buku', 'كِتَابٌ berarti “buku”.'),
			harfJar('khabar'),
			majrur('حَقِيبَةٌ berarti “tas”.', 'khabar')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Kabar tentang buku adalah tempatnya: di dalam tas.'),
			rel('jar-majrur', [2], [3], 'الْحَقِيبَةِ majrūr karena فِي.')
		]
	}),
	annotate({
		id: 'sn-talib-yaktub',
		rule: 'nominal',
		example: 'nominal-verbal-predicate',
		sources: [aj.mubtada, aj.fail, aj.mafulBih, qatrSources.mubtada],
		links: [links.nominal],
		tokens: [
			mubtada('murid', 'طَالِبٌ berarti “murid”.'),
			fiil(
				'Fi‘il dalam jumlah fi‘liyyah yang menjadi khabar. Pelakunya tersirat هُوَ dan kembali ke mubtada.',
				{
					partOf: 'khabar',
					wc: tandaFiilMudhari
				}
			),
			mafulBih('دَرْسٌ berarti “pelajaran”.', ' Ia berada di dalam khabar.', 'khabar')
		],
		relations: [
			rel('mubtada-khabar', [1], [2, 3], 'Jumlah يَكْتُبُ الدَّرْسَ adalah kabar tentang الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [3], 'Yang ditulis adalah pelajaran.')
		]
	}),
	annotate({
		id: 'sn-kataba-talib-dars',
		rule: 'verbal',
		example: 'verbal-past',
		also: [{ rule: 'passive', example: 'active-writing' }],
		sources: [aj.fail, aj.mafulBih, aj.marfuat, aj.manshubat, md.doer, md.direct],
		links: [links.verbal, links.passive],
		tokens: [
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.'),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-yaqraa-talib-kitab',
		rule: 'verbal',
		example: 'verbal-present',
		sources: [aj.fail, aj.mafulBih, aj.marfuat, aj.manshubat, md.doer, md.direct],
		links: [links.verbal],
		tokens: [
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.', { wc: tandaFiilMudhari }),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('كِتَابٌ berarti “buku”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang membaca adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang dibaca adalah الْكِتَابَ.')
		]
	}),
	annotate({
		id: 'sn-kutiba-dars',
		rule: 'passive',
		example: 'passive-writing',
		sources: [aj.naibFail, aj.marfuat, md.passive, md.proAgent],
		notes: [naibNote],
		links: [links.passive],
		tokens: [
			fiil(
				'Verba pasif: pelaku tidak disebut. Huruf pertamanya berḍammah dan huruf sebelum akhir berkasrah.'
			),
			noun({
				role: 'naib-fail',
				reason:
					'Pengganti pelaku: pada kalimat aktif ia objek (الدَّرْسَ); di sini ia naik ke tempat fā‘il.',
				vowel: vowel('ḍammah', 'raf', 'Nā’ib al-fā‘il berstatus rafa‘, tandanya ḍammah.'),
				stem: 'دَرْسٌ berarti “pelajaran”.'
			})
		],
		relations: [
			rel('fiil-naib-fail', [1], [2], 'Yang ditulis (dan kini menjadi pusat kalimat) adalah الدَّرْسُ.')
		]
	}),
	annotate({
		id: 'sn-fataha-haris-bab',
		rule: 'passive',
		example: 'active-opening',
		sources: [aj.fail, aj.mafulBih, aj.marfuat, aj.manshubat, md.passive],
		links: [links.passive],
		tokens: [
			fiil('Verba kalimat verbal aktif; pelaku disebut sesudahnya.'),
			faail('حَارِسٌ berarti “penjaga”.'),
			mafulBih('بَابٌ berarti “pintu”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang membuka adalah الْحَارِسُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang dibuka adalah الْبَابَ.')
		]
	}),
	annotate({
		id: 'sn-futiha-bab',
		rule: 'passive',
		example: 'passive-opening',
		sources: [aj.naibFail, aj.marfuat, md.passive, md.proAgent],
		notes: [naibNote],
		links: [links.passive],
		tokens: [
			fiil(
				'Verba pasif: pelaku tidak disebut. Huruf pertamanya berḍammah dan huruf sebelum akhir berkasrah.'
			),
			noun({
				role: 'naib-fail',
				reason: 'Pengganti pelaku: objek aktif الْبَابَ naik ke tempat fā‘il.',
				vowel: vowel('ḍammah', 'raf', 'Nā’ib al-fā‘il berstatus rafa‘, tandanya ḍammah.'),
				stem: 'بَابٌ berarti “pintu”.'
			})
		],
		relations: [rel('fiil-naib-fail', [1], [2], 'Yang dibuka adalah الْبَابُ.')]
	}),
	annotate({
		id: 'sn-yaktub-talib-dars',
		rule: 'negation',
		example: 'affirmative-present',
		sources: [aj.fail, aj.mafulBih, ajSources.afal, md.declension],
		links: [links.negation],
		tokens: [
			fiil(
				'Verba kalimat verbal. Tanpa partikel yang menaṣabkan atau menjazmkan, muḍāri‘ ini marfū‘ (ḍammah).',
				{
					wc: tandaFiilMudhari
				}
			),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-la-yaktub',
		rule: 'negation',
		example: 'negation-la',
		sources: [ajSources.afal, aj.fail, aj.mafulBih, md.negative],
		links: [links.negation],
		tokens: [
			harf('harf-nafi', 'Negasi biasa untuk muḍāri‘: menafikan perbuatan tanpa mengubah mood.'),
			fiil(
				'Muḍāri‘ marfū‘ (ḍammah): لَا nāfiyah tidak mengubah akhir fi‘il. Yang menjazmkan adalah لَا nāhiyah (larangan).',
				{ wc: tandaFiilMudhari }
			),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang tidak menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [4], 'Yang tidak ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-lam-yaktub',
		rule: 'negation',
		example: 'negation-lam',
		sources: [ajSources.afal, aj.fail, aj.mafulBih, md.negative, md.declension],
		links: [links.negation],
		tokens: [
			harf(
				'harf-nafi',
				'Harf jazm yang menafikan perbuatan lampau; ia menjazmkan muḍāri‘ sesudahnya.'
			),
			fiil('Muḍāri‘ majzūm: ḍamma يَكْتُبُ berganti sukūn karena لَمْ.', { wc: tandaFiilMudhari }),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang tidak menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [4], 'Yang tidak ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-lan-yaktuba',
		rule: 'negation',
		example: 'negation-lan',
		sources: [ajSources.afal, aj.fail, aj.mafulBih, md.negative, md.declension],
		links: [links.negation],
		tokens: [
			harf(
				'harf-nafi',
				'Harf naṣb yang menafikan perbuatan di masa depan; ia menaṣabkan muḍāri‘ sesudahnya.'
			),
			fiil('Muḍāri‘ manṣūb: ḍamma berganti fatḥah karena لَنْ.', { wc: tandaFiilMudhari }),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang tidak akan menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [4], 'Yang tidak akan ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-inna-kitab-jadid',
		rule: 'nawasikh',
		example: 'nawasikh-inna',
		sources: [ajSources.awamil, qatrSources.nawasikh, md.inna],
		links: [links.nawasikh, links.inna],
		tokens: [
			harf('harf-nasikh', 'Harf nāsikh: إِنَّ menaṣabkan ism-nya dan merafa‘kan khabar-nya.'),
			noun({
				role: 'ism-inna',
				reason: 'Ism inna: asalnya mubtada, kini manṣūb karena إِنَّ.',
				vowel: vowel('fatḥah', 'nasb', 'Ism inna berstatus naṣb, tandanya fatḥah.'),
				stem: 'كِتَابٌ berarti “buku”.'
			}),
			noun({
				role: 'khabar-inna',
				reason: 'Khabar inna: tetap marfū‘.',
				vowel: vowel(
					'tanwīn ḍammah',
					'raf',
					'Khabar inna berstatus rafa‘; di sini bertanwin ḍammah.'
				)
			})
		],
		relations: [
			rel('nasikh-ism', [1], [2], 'إِنَّ menaṣabkan الْكِتَابَ.'),
			rel('ism-khabar-nasikh', [2], [3], 'Kabar tentang buku: baru, tetap marfū‘.')
		]
	}),
	annotate({
		id: 'sn-kana-kitab-jadid',
		rule: 'nawasikh',
		example: 'nawasikh-kana',
		sources: [ajSources.awamil, qatrSources.nawasikh, md.kana],
		links: [links.nawasikh, links.kana],
		tokens: [
			fiil('Fi‘il nāsikh: كَانَ merafa‘kan ism-nya dan menaṣabkan khabar-nya.', {
				role: 'fiil-nasikh'
			}),
			noun({
				role: 'ism-kana',
				reason: 'Ism kāna: asalnya mubtada, tetap marfū‘. Ia bukan fā‘il biasa.',
				vowel: vowel('ḍammah', 'raf', 'Ism kāna berstatus rafa‘, tandanya ḍammah.'),
				stem: 'كِتَابٌ berarti “buku”.'
			}),
			noun({
				role: 'khabar-kana',
				reason: 'Khabar kāna: asalnya marfū‘, kini manṣūb karena كَانَ.',
				vowel: vowel(
					'tanwīn fatḥah',
					'nasb',
					'Khabar kāna berstatus naṣb; di sini bertanwin fatḥah.'
				)
			})
		],
		relations: [
			rel('nasikh-ism', [1], [2], 'كَانَ merafa‘kan الْكِتَابُ.'),
			rel('ism-khabar-nasikh', [2], [3], 'Kabar tentang buku: baru, manṣūb.')
		]
	}),
	annotate({
		id: 'sn-hal-kitab-jadid',
		rule: 'questions',
		example: 'question-nominal',
		sources: [md.q3, aj.mubtada, aj.marfuat],
		links: [links.questions],
		tokens: [
			harf(
				'harf-istifham',
				'Harf istifhām: membuat kalimat tanya ya atau tidak. Ia tidak mengubah kasus isim sesudahnya.'
			),
			mubtada('buku', 'كِتَابٌ berarti “buku”.'),
			khabarTanwin('Informasi yang ditanyakan: apakah buku itu baru.', 'جَدِيدٌ berarti “baru”.')
		],
		relations: [rel('mubtada-khabar', [2], [3], 'Yang ditanyakan: apakah buku itu baru.')]
	}),
	annotate({
		id: 'sn-hal-kataba',
		rule: 'questions',
		example: 'question-verbal',
		sources: [md.q3, aj.fail, aj.mafulBih],
		links: [links.questions],
		tokens: [
			harf(
				'harf-istifham',
				'Harf istifhām: membuat kalimat tanya ya atau tidak. Fā‘il dan objek sesudahnya tidak berubah kasus.'
			),
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.'),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [2], [3], 'Yang menulis adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [2], [4], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-fataha-talib-bab',
		rule: 'verbal',
		example: 'verbal-open',
		sources: [aj.fail, aj.mafulBih, aj.marfuat, aj.manshubat, md.doer, md.direct],
		links: [links.verbal],
		tokens: [
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.'),
			faail('طَالِبٌ berarti “murid”.'),
			mafulBih('بَابٌ berarti “pintu”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang membuka adalah الطَّالِبُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang dibuka adalah الْبَابَ.')
		]
	}),
	annotate({
		id: 'sn-yaktubu-ustadh-dars',
		rule: 'verbal',
		example: 'verbal-teacher-writes',
		sources: [aj.fail, aj.mafulBih, aj.marfuat, aj.manshubat, md.doer, md.direct],
		links: [links.verbal],
		tokens: [
			fiil('Verba kalimat verbal; pelaku disebut sesudahnya.', { wc: tandaFiilMudhari }),
			faail('أُسْتَاذٌ berarti “guru”.'),
			mafulBih('دَرْسٌ berarti “pelajaran”.')
		],
		relations: [
			rel('fiil-fail', [1], [2], 'Yang menulis adalah الْأُسْتَاذُ.'),
			rel('fiil-maful-bih', [1], [3], 'Yang ditulis adalah الدَّرْسَ.')
		]
	}),
	annotate({
		id: 'sn-hal-bab-maftuh',
		rule: 'questions',
		example: 'question-nominal-door',
		sources: [md.q3, aj.mubtada, aj.marfuat],
		links: [links.questions],
		tokens: [
			harf(
				'harf-istifham',
				'Harf istifhām: membuat kalimat tanya ya atau tidak. Ia tidak mengubah kasus isim sesudahnya.'
			),
			mubtada('pintu', 'بَابٌ berarti “pintu”.'),
			khabarTanwin(
				'Informasi yang ditanyakan: apakah pintu itu terbuka.',
				'مَفْتُوحٌ berarti “terbuka”.'
			)
		],
		relations: [rel('mubtada-khabar', [2], [3], 'Yang ditanyakan: apakah pintu itu terbuka.')]
	}),
	annotate({
		id: 'sn-hal-madrasah-kabirah',
		rule: 'questions',
		example: 'question-nominal-school',
		sources: [md.q3, aj.mubtada, aj.marfuat],
		links: [links.questions],
		tokens: [
			harf(
				'harf-istifham',
				'Harf istifhām: membuat kalimat tanya ya atau tidak. Ia tidak mengubah kasus isim sesudahnya.'
			),
			mubtada('sekolah', 'مَدْرَسَةٌ berarti “sekolah”.'),
			khabarTanwin('Informasi yang ditanyakan: apakah sekolah itu besar.', 'كَبِيرَةٌ berarti “besar”.')
		],
		relations: [rel('mubtada-khabar', [2], [3], 'Yang ditanyakan: apakah sekolah itu besar.')]
	})
];
