/**
 * G-05 edge cases (issue #18): istitsnā’ that is negative and incomplete, lākin versus lākinna,
 * tamyīz for number ranges, and the three kinds of ḥāl.
 *
 * Same contract as clause-rules.ts: every sentence is written by the project, sources cover the
 * rule and not the sentence, nothing is derived by a parser, and everything stays `draft`
 * (ADR-004 D-9). The edge groups have no D-05c alternative frames: the closed frame templates do
 * not cover them (docs/data/g05-clause-audit.md).
 */
import {
	clauseRules,
	validateClauseRules,
	type ClauseRule,
	type ClauseSpan,
	type ClauseSpanKind,
	type ClauseToken
} from './clause-rules.js';
import { ajurrumiyyahUrl, qatrUrl } from './annotation-builders.js';
import type { IrabCase } from './phrase-rules.js';
import type { VerbMood } from './sentence-rules.js';

type Marked = { irab: IrabCase; marker: string };
const raf = (marker: string): Marked => ({ irab: 'raf', marker });
const nasb = (marker: string): Marked => ({ irab: 'nasb', marker });
const jarr = (marker: string): Marked => ({ irab: 'jarr', marker });

function tok(
	arabic: string,
	gloss: string,
	role: string,
	extra: Partial<Marked> & { mood?: VerbMood; marker?: string } = {}
): ClauseToken {
	return { arabic, gloss, role, ...extra };
}
const word = (arabic: string, gloss: string, role: string, mark?: Marked): ClauseToken =>
	tok(arabic, gloss, role, mark);

function span(
	id: string,
	kind: ClauseSpanKind,
	note: string,
	...tokens: ClauseToken[]
): ClauseSpan {
	return { id, kind, note, tokens };
}

const qatrSource = (name: string) => ({ name: 'Qaṭr an-Nadā — ' + name, url: qatrUrl });
const ajSource = (name: string) => ({ name: 'Al-Ājurrūmiyyah — ' + name, url: ajurrumiyyahUrl });
const halWikipedia = {
	name: 'Wikipedia Arab, “ḥāl (naḥw)” — jenis ḥāl (CC BY-SA 4.0)',
	url: 'https://ar.wikipedia.org/wiki/%D8%AD%D8%A7%D9%84_(%D9%86%D8%AD%D9%88)'
};

export const clauseEdgeRules: readonly ClauseRule[] = [
	{
		id: 'istitsna-edge',
		title: 'Istitsnā’: negatif dan tak lengkap',
		arabicTerm: 'الِاسْتِثْنَاءُ التَّامُّ الْمَنْفِيُّ وَالنَّاقِصُ',
		summary:
			'Setelah kalimat negatif, kata sesudah إِلَّا tidak selalu manṣūb. Pada kalimat yang menyebut kelompoknya, i‘rab-nya boleh mengikuti kelompok itu; pada kalimat yang tidak menyebutnya, i‘rab-nya mengikuti perannya sendiri.',
		keyRule:
			'Pada kalimat negatif lengkap (tāmm manfī), mustatsnā minhu disebut dan mustatsnā boleh berupa badal, yaitu mengikuti i‘rab mustatsnā minhu, atau manṣūb. Qaṭr an-Nadā menyebut badal lebih kuat pada istitsnā’ muttaṣil, yaitu bila yang dikecualikan termasuk jenis kelompoknya. Pada kalimat tak lengkap (nāqiṣ, disebut juga istitsnā’ mufarragh), mustatsnā minhu tidak disebut dan kata sesudah إِلَّا memperoleh i‘rab sesuai perannya dalam kalimat, misalnya fā‘il atau maf‘ūl bih; إِلَّا tidak mengubahnya.',
		limitation:
			'Hanya إِلَّا sesudah مَا. Tidak dibahas: istitsnā’ munqaṭi‘ (yang dikecualikan bukan bagian kelompok), غَيْر dan سِوَى (yang dikecualikan majrūr sebagai muḍāf ilaih), خَلَا، عَدَا dan حَاشَا, pengecualian sesudah larangan atau pertanyaan, serta إِلَّا yang diulang. Kalimat positif lengkap ada di kelompok “Ḥāl, istitsnā’, dan tamyīz”.',
		examples: [
			{
				id: 'negative-complete',
				spans: [
					span(
						'main',
						'main',
						'Kalimat negatif lengkap: kelompoknya, الطُّلَّابُ, disebut',
						word('مَا', 'tidak', 'Harf nafy'),
						word('حَضَرَ', 'telah hadir', 'Fi‘il māḍī'),
						word('الطُّلَّابُ', 'para murid', 'Fā‘il; mustatsnā minhu', raf('ḍamma'))
					),
					span('link', 'link', 'Partikel pengecualian', word('إِلَّا', 'kecuali', 'Adāt istitsnā’')),
					span(
						'exception',
						'exception',
						'Mustatsnā berupa badal dari الطُّلَّابُ, maka marfū‘',
						word('طَالِبٌ', 'seorang murid', 'Mustatsnā; badal dari الطُّلَّابُ', raf('tanwin ḍamm'))
					)
				],
				translation: 'Para murid tidak hadir kecuali seorang murid.',
				explanation:
					'مَا membuat kalimat negatif, tetapi kalimatnya tetap lengkap karena الطُّلَّابُ disebut. طَالِبٌ boleh menjadi badal dari الطُّلَّابُ sehingga ikut marfū‘. Bentuk manṣūb طَالِبًا juga dibolehkan, sedangkan pada kalimat positif lengkap pilihan itu tidak ada.'
			},
			{
				id: 'incomplete-subject',
				spans: [
					span(
						'main',
						'main',
						'Kalimat tak lengkap: tidak ada kelompok yang disebut',
						word('مَا', 'tidak', 'Harf nafy'),
						word('جَاءَ', 'telah datang', 'Fi‘il māḍī')
					),
					span(
						'link',
						'link',
						'Adāt istitsnā’ yang tidak memengaruhi i‘rab (adāt ḥaṣr)',
						word('إِلَّا', 'kecuali', 'Adāt istitsnā’')
					),
					span(
						'exception',
						'exception',
						'Yang dikecualikan sekaligus pelaku jā’a',
						word('الْمُعَلِّمُ', 'guru itu', 'Fā‘il (kalimat nāqiṣ)', raf('ḍamma'))
					)
				],
				translation: 'Tidak ada yang datang kecuali guru itu.',
				explanation:
					'Mustatsnā minhu tidak disebut. الْمُعَلِّمُ marfū‘ karena menjadi fā‘il جَاءَ, bukan karena إِلَّا. Karena itu bentuk manṣūb tidak boleh dipakai di sini.'
			},
			{
				id: 'incomplete-object',
				spans: [
					span(
						'main',
						'main',
						'Kalimat tak lengkap: tidak ada kelompok yang disebut',
						word('مَا', 'tidak', 'Harf nafy'),
						word('قَرَأْتُ', 'saya membaca', 'Fi‘il māḍī + fā‘il تُ')
					),
					span(
						'link',
						'link',
						'Adāt istitsnā’ yang tidak memengaruhi i‘rab (adāt ḥaṣr)',
						word('إِلَّا', 'kecuali', 'Adāt istitsnā’')
					),
					span(
						'exception',
						'exception',
						'Yang dikecualikan sekaligus objek qara’a',
						word('الْكِتَابَ', 'buku itu', 'Maf‘ūl bih (kalimat nāqiṣ)', nasb('fatḥa'))
					)
				],
				translation: 'Saya tidak membaca apa pun kecuali buku itu.',
				explanation:
					'الْكِتَابَ manṣūb karena menjadi maf‘ūl bih قَرَأْتُ, bukan karena إِلَّا. Bandingkan dengan الْمُعَلِّمُ pada contoh sebelumnya: partikelnya sama, tetapi i‘rab-nya berbeda karena perannya berbeda.'
			}
		],
		exercise: {
			question:
				'Pada مَا حَضَرَ الطُّلَّابُ إِلَّا طَالِبٌ, mengapa طَالِبٌ boleh marfū‘, padahal sesudah إِلَّا sering dipakai manṣūb?',
			answer:
				'Kalimatnya negatif lengkap. طَالِبٌ boleh menjadi badal dari الطُّلَّابُ yang marfū‘; bentuk manṣūb طَالِبًا juga dibolehkan.',
			reason:
				'Al-Ājurrūmiyyah menyebut badal dan naṣb sebagai dua pilihan sesudah nafy. Pilihan itu tidak ada pada kalimat positif lengkap, yang mewajibkan naṣb.'
		},
		sources: [
			ajSource('bāb al-istitsnā’ (Wikisource Arab)'),
			qatrSource('pengecualian dengan إِلَّا (Wikisource Arab)')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'lakin-lakinna',
		title: 'Lākin dan lākinna',
		arabicTerm: 'لَكِنْ وَلَكِنَّ',
		summary:
			'Keduanya berarti “tetapi”, tetapi hanya لَكِنَّ yang bertasydid menaṣabkan isim. Bentuk ringan لَكِنْ tidak bekerja.',
		keyRule:
			'لَكِنَّ adalah saudara إِنَّ: ism-nya manṣūb dan khabar-nya marfū‘. لَكِنْ bersukun tidak menaṣabkan; isim sesudahnya tetap mengikuti perannya sendiri, misalnya fā‘il atau mubtada’ yang marfū‘. Qaṭr an-Nadā menyebut lākin yang diringankan diabaikan (tuhmal). Yang membedakan keduanya adalah tasydid dan i‘rab isim sesudahnya.',
		limitation:
			'Tidak dibahas: لَكِنْ sebagai huruf ‘aṭf sesudah nafy (misalnya مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو) dan pembacaan kasrah لَكِنِ sebelum الْـ. Contoh sengaja tidak menaruh الْـ tepat sesudah لَكِنْ, sehingga soal dua sukun tidak muncul. Contoh tentang لَكِنَّ tambahan ada di kelompok “Kontras dengan lākinna”.',
		examples: [
			{
				id: 'lakinna-noun',
				spans: [
					span(
						'main',
						'main',
						'Informasi pertama',
						word('الدَّرْسُ', 'pelajaran itu', 'Mubtada', raf('ḍamma')),
						word('سَهْلٌ', 'mudah', 'Khabar', raf('tanwin ḍamm'))
					),
					span('link', 'link', 'Harf nāsikh dengan tasydid', word('لَكِنَّ', 'tetapi', 'Harf nāsikh')),
					span(
						'contrast',
						'contrast',
						'Informasi pembanding',
						word('الْكِتَابَ', 'buku itu', 'Ism lakinna', nasb('fatḥa')),
						word('طَوِيلٌ', 'panjang', 'Khabar lakinna', raf('tanwin ḍamm'))
					)
				],
				translation: 'Pelajaran itu mudah, tetapi buku itu panjang.',
				explanation:
					'لَكِنَّ bertasydid menaṣabkan الْكِتَابَ sebagai ism-nya, dan طَوِيلٌ menjadi khabar yang marfū‘.'
			},
			{
				id: 'lakin-verbal',
				spans: [
					span(
						'main',
						'main',
						'Informasi pertama',
						word('حَضَرَ', 'telah hadir', 'Fi‘il māḍī'),
						word('الطُّلَّابُ', 'para murid', 'Fā‘il', raf('ḍamma'))
					),
					span(
						'link',
						'link',
						'Bentuk ringan tanpa tasydid; tidak menaṣabkan',
						word('لَكِنْ', 'tetapi', 'Harf istidrāk')
					),
					span(
						'contrast',
						'contrast',
						'Klausa verbal pembanding',
						word('غَابَ', 'tidak hadir', 'Fi‘il māḍī'),
						word('الْمُعَلِّمُ', 'guru itu', 'Fā‘il', raf('ḍamma'))
					)
				],
				translation: 'Para murid hadir, tetapi guru itu tidak hadir.',
				explanation:
					'لَكِنْ bersukun dan tidak menaṣabkan apa pun. الْمُعَلِّمُ marfū‘ karena fā‘il غَابَ; seandainya yang dipakai لَكِنَّ, isim itu menjadi manṣūb dan klausanya harus nominal, yaitu لَكِنَّ الْمُعَلِّمَ غَابَ.'
			},
			{
				id: 'lakin-pronoun',
				spans: [
					span(
						'main',
						'main',
						'Informasi pertama',
						word('الدَّرْسُ', 'pelajaran itu', 'Mubtada', raf('ḍamma')),
						word('طَوِيلٌ', 'panjang', 'Khabar', raf('tanwin ḍamm'))
					),
					span(
						'link',
						'link',
						'Bentuk ringan tanpa tasydid; tidak menaṣabkan',
						word('لَكِنْ', 'tetapi', 'Harf istidrāk')
					),
					span(
						'contrast',
						'contrast',
						'Jumlah ismiyyah pembanding',
						word('هُوَ', 'ia', 'Mubtada; ḍamīr mabnī, tanpa tanda i‘rab tampak'),
						word('مُفِيدٌ', 'bermanfaat', 'Khabar', raf('tanwin ḍamm'))
					)
				],
				translation: 'Pelajaran itu panjang, tetapi ia bermanfaat.',
				explanation:
					'Bandingkan dengan الدَّرْسُ طَوِيلٌ لَكِنَّهُ مُفِيدٌ. Dengan لَكِنَّ, ḍamīr menempel sebagai ـهُ dan menjadi ism-nya. Dengan لَكِنْ, ḍamīr berdiri sendiri sebagai هُوَ, mubtada’ yang tidak menampakkan tanda i‘rab karena mabnī. Kedua bentuk benar; dalam tulisan MSA, لَكِنَّهُ jauh lebih lazim.'
			}
		],
		exercise: {
			question:
				'Mengapa الْكِتَابَ manṣūb pada لَكِنَّ الْكِتَابَ طَوِيلٌ, sedangkan الْمُعَلِّمُ marfū‘ pada لَكِنْ غَابَ الْمُعَلِّمُ?',
			answer: 'الْكِتَابَ adalah ism لَكِنَّ. الْمُعَلِّمُ adalah fā‘il غَابَ, dan لَكِنْ tidak menaṣabkan.',
			reason: 'Tasydid pada لَكِنَّ menandai harf nāsikh. Tanpa tasydid, huruf itu tidak bekerja.'
		},
		sources: [
			qatrSource('nawāsikh: lākinna dan lākin yang diringankan (Wikisource Arab)'),
			ajSource('bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (Wikisource Arab)')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'tamyiz-numbers',
		title: 'Tamyīz bilangan: 3–10, 11–99, مِائَة dan أَلْف',
		arabicTerm: 'تَمْيِيزُ الْعَدَدِ',
		summary: 'Isim yang dihitung punya kasus dan bentuk yang berbeda menurut rentang bilangannya.',
		keyRule:
			'Bilangan 3–10: isim yang dihitung berbentuk jamak dan majrūr sebagai muḍāf ilaih; kata bilangannya berlawanan jenis dengan yang dihitung. Bilangan 11–99: tamyīz berbentuk tunggal dan manṣūb. Bilangan مِائَةٌ dan أَلْفٌ serta kelipatannya: isim yang dihitung tunggal dan majrūr sebagai muḍāf ilaih.',
		limitation:
			'Hanya yang dihitung maskulin. Tidak dibahas: pembalikan jenis untuk yang feminin, 13–19 yang bagian satuannya berlawanan jenis, bilangan 1 dan 2, bilangan gabungan di atas 100 (misalnya 125) yang mengikuti unsur terakhirnya, عَشَرَة yang berdiri sendiri, bilangan satuan plus puluhan seperti 21, كَمْ, dan keadaan ma‘rifah. Contoh 20 (عِشْرِينَ كِتَابًا) ada di kelompok “Ḥāl, istitsnā’, dan tamyīz”.',
		examples: [
			{
				id: 'range-three-ten',
				spans: [
					span(
						'main',
						'main',
						'Fi‘il dan bilangan 3',
						word('اشْتَرَيْتُ', 'saya membeli', 'Fi‘il māḍī + fā‘il تُ'),
						word('ثَلَاثَةَ', 'tiga', 'Bilangan 3; maf‘ūl bih sekaligus muḍāf', nasb('fatḥa'))
					),
					span(
						'spec',
						'specification',
						'Yang dihitung: jamak dan majrūr, bukan manṣūb',
						word(
							'كُتُبٍ',
							'buku-buku',
							'Ma‘dūd (tamyīz bilangan) jamak; muḍāf ilaih',
							jarr('tanwin kasr')
						)
					)
				],
				translation: 'Saya membeli tiga buku.',
				explanation:
					'Setelah ثَلَاثَةَ, yang dihitung adalah jamak yang majrūr sebagai muḍāf ilaih. Kata bilangan memakai tā’ marbūṭah (ة) karena كِتَابٌ maskulin; untuk yang feminin, bentuknya berlawanan.'
			},
			{
				id: 'range-eleven',
				spans: [
					span(
						'main',
						'main',
						'Fi‘il dan bilangan 11 (dua bagian)',
						word('حَضَرَ', 'telah hadir', 'Fi‘il māḍī'),
						word(
							'أَحَدَ',
							'sebelas (bagian pertama)',
							'Bagian pertama bilangan 11; fā‘il, mabnī ‘alā al-fatḥ'
						),
						word('عَشَرَ', 'sebelas (bagian kedua)', 'Bagian kedua bilangan 11; mabnī ‘alā al-fatḥ')
					),
					span(
						'spec',
						'specification',
						'Tamyīz: tunggal dan manṣūb',
						word('طَالِبًا', 'murid', 'Tamyīz bilangan', nasb('tanwin fatḥ'))
					)
				],
				translation: 'Sebelas murid hadir.',
				explanation:
					'Dua bagian أَحَدَ عَشَرَ tetap berfatḥah walaupun bilangan itu menjadi fā‘il, karena kedua bagian bilangan 11 mabnī ‘alā al-fatḥ. Tamyīz طَالِبًا tunggal dan manṣūb.'
			},
			{
				id: 'range-hundred',
				spans: [
					span(
						'main',
						'main',
						'Fi‘il dan bilangan 100',
						word('اشْتَرَيْتُ', 'saya membeli', 'Fi‘il māḍī + fā‘il تُ'),
						word('مِائَةَ', 'seratus', 'Bilangan 100; maf‘ūl bih sekaligus muḍāf', nasb('fatḥa'))
					),
					span(
						'spec',
						'specification',
						'Yang dihitung: tunggal dan majrūr',
						word(
							'كِتَابٍ',
							'buku',
							'Ma‘dūd (tamyīz bilangan) tunggal; muḍāf ilaih',
							jarr('tanwin kasr')
						)
					)
				],
				translation: 'Saya membeli seratus buku.',
				explanation:
					'Setelah مِائَة (dan أَلْف), yang dihitung tunggal dan majrūr sebagai muḍāf ilaih, tidak manṣūb seperti setelah عِشْرِينَ.'
			}
		],
		exercise: {
			question: 'Mengapa كِتَابًا manṣūb setelah عِشْرِينَ, tetapi كِتَابٍ majrūr setelah مِائَةَ?',
			answer:
				'Rentangnya berbeda: 11–99 memakai tamyīz tunggal manṣūb, sedangkan مِائَة dan أَلْف memakai muḍāf ilaih tunggal majrūr.',
			reason:
				'Kasus isim yang dihitung ditentukan oleh rentang bilangan, bukan oleh jenis kata yang dihitung.'
		},
		sources: [
			qatrSource('tamyīz bilangan dan tamyīz kam khabariyyah (Wikisource Arab)'),
			ajSource('bāb at-tamyīz (Wikisource Arab)')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'hal-types',
		title: 'Ḥāl: kata tunggal, klausa nominal dan klausa verbal',
		arabicTerm: 'أَنْوَاعُ الْحَالِ',
		summary:
			'Ḥāl menerangkan keadaan ṣāḥib al-ḥāl saat kejadian. Bentuknya bisa satu kata, jumlah ismiyyah atau jumlah fi‘liyyah.',
		keyRule:
			'Ḥāl mufrad berupa satu kata yang manṣūb. Pada jumlah ḥāliyyah, kata-katanya tidak diberi tanda naṣb; yang berstatus naṣb adalah seluruh klausa (di tempat naṣb), sedangkan tiap katanya tetap di-i‘rab menurut perannya sendiri. Jumlah ismiyyah biasanya memakai وَ ḥāl dan ḍamīr yang kembali ke ṣāḥib al-ḥāl. Jumlah fi‘liyyah yang diawali muḍāri‘ positif tidak memakai وَ; penghubungnya ḍamīr saja (pada contoh di bawah, ḍamīr tersirat). Ṣāḥib al-ḥāl umumnya ma‘rifah.',
		limitation:
			'Tidak dibahas: ḥāl berupa jār–majrūr atau ẓarf, jumlah māḍī (biasanya memakai قَدْ), jumlah negatif, ṣāḥib al-ḥāl nakirah, ḥāl mu’akkidah, urutan ḥāl dan beberapa ḥāl sekaligus. Contoh ḥāl mufrad lain ada di kelompok “Ḥāl, istitsnā’, dan tamyīz”. Kaidah jumlah ḥāliyyah dan penghubungnya di sini bersumber dari artikel Wikipedia Arab; bab ḥāl Al-Ājurrūmiyyah dan Qaṭr an-Nadā tidak memuatnya. Perlu ditinjau pengajar.',
		examples: [
			{
				id: 'hal-single',
				spans: [
					span(
						'main',
						'main',
						'Peristiwa utama',
						word('جَاءَ', 'telah datang', 'Fi‘il māḍī'),
						word('الطَّالِبُ', 'murid itu', 'Fā‘il; ṣāḥib al-ḥāl', raf('ḍamma'))
					),
					span(
						'hal',
						'circumstance',
						'Ḥāl mufrad: satu kata',
						word('فَرِحًا', 'dengan senang', 'Ḥāl mufrad', nasb('tanwin fatḥ'))
					)
				],
				translation: 'Murid itu datang dengan senang.',
				explanation: 'فَرِحًا adalah satu kata yang manṣūb dan menerangkan keadaan الطَّالِبُ saat datang.'
			},
			{
				id: 'hal-nominal',
				spans: [
					span(
						'main',
						'main',
						'Peristiwa utama',
						word('جَاءَ', 'telah datang', 'Fi‘il māḍī'),
						word('الطَّالِبُ', 'murid itu', 'Fā‘il; ṣāḥib al-ḥāl', raf('ḍamma'))
					),
					span(
						'hal',
						'circumstance',
						'Jumlah ismiyyah ḥāl: seluruhnya berstatus naṣb',
						word('وَهُوَ', 'sementara ia', 'Wāw ḥāl + ḍamīr; mubtada’'),
						word('فَرِحٌ', 'senang', 'Khabar dalam jumlah ḥāl', raf('tanwin ḍamm'))
					)
				],
				translation: 'Murid itu datang dalam keadaan senang.',
				explanation:
					'Klausa وَهُوَ فَرِحٌ menempati posisi naṣb sebagai ḥāl. Di dalamnya, فَرِحٌ tetap marfū‘ karena menjadi khabar; ḍamīr هُوَ kembali ke الطَّالِبُ.'
			},
			{
				id: 'hal-verbal',
				spans: [
					span(
						'main',
						'main',
						'Peristiwa utama',
						word('جَاءَ', 'telah datang', 'Fi‘il māḍī'),
						word('الطَّالِبُ', 'murid itu', 'Fā‘il; ṣāḥib al-ḥāl', raf('ḍamma'))
					),
					span(
						'hal',
						'circumstance',
						'Jumlah fi‘liyyah ḥāl: seluruhnya berstatus naṣb',
						tok('يَبْتَسِمُ', 'tersenyum', 'Fi‘il muḍāri‘; fā‘il tersirat هُوَ', {
							mood: 'indicative',
							marker: 'ḍamma'
						})
					)
				],
				translation: 'Murid itu datang sambil tersenyum.',
				explanation:
					'يَبْتَسِمُ bersama fā‘il tersirat هُوَ membentuk klausa ḥāl. Fi‘ilnya marfū‘ (muḍāri‘ tanpa nāṣib atau jāzim); ḍamīr tersirat itu kembali ke الطَّالِبُ dan menjadi penghubung.'
			}
		],
		exercise: {
			question: 'Pada جَاءَ الطَّالِبُ وَهُوَ فَرِحٌ, mengapa فَرِحٌ marfū‘, padahal ḥāl mufrad manṣūb?',
			answer:
				'فَرِحٌ adalah khabar dari mubtada’ هُوَ. Yang berstatus naṣb sebagai ḥāl adalah seluruh klausa وَهُوَ فَرِحٌ.',
			reason:
				'Pada jumlah ḥāliyyah, naṣb melekat pada klausa; tiap kata di dalamnya di-i‘rab menurut perannya.'
		},
		sources: [
			qatrSource('bāb al-ḥāl (Wikisource Arab)'),
			ajSource('bāb al-ḥāl (Wikisource Arab)'),
			halWikipedia
		],
		reviewStatus: 'draft'
	}
];

/** The ten groups of /kaidah/klausa/ in page order: the six D-05c groups, then the edge groups. */
export const allClauseRules: readonly ClauseRule[] = [...clauseRules, ...clauseEdgeRules];

export function validateAllClauseRules(): string[] {
	return validateClauseRules(allClauseRules);
}
