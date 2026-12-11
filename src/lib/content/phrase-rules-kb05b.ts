/**
 * KB-05b: bilangan urutan (pertama sampai kesepuluh) sebagai kaidah G-03 di /kaidah/frasa/.
 * Bilangan urutan dipakai seperti na‘t: ia mengikuti isim yang diterangkan dalam jenis, ma‘rifah
 * atau nakirah, dan i‘rab. Pelajaran terkait: angka, jam, hari dan bulan (`lesson-l3-01`).
 *
 * Every phrase is written for this project from the cited rule (ADR-004 D-9, D-10); the sources
 * justify the rule and the forms, not the phrases. Status `draft` until the single end-to-end
 * ustadz review. Audit: docs/data/kb05b-kaidah-audit.md.
 */
import { madinah } from './annotation-builders.js';
import type { PhraseRule, PhraseSource } from './phrase-rules.js';

const libreTexts: PhraseSource = {
	name: 'LibreTexts · Introduction to Arabic II, bab 5.6: bilangan urutan dan jam (CC BY 4.0)',
	url: 'https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/05:_My_Daily_Routine/5.06:_Grammar_(1)__Ordinal_Number_and_Telling_Time',
	locator: 'Tabel bilangan urutan 1 sampai 12, bentuk mudzakkar dan mu’annath'
};

const adjective: PhraseSource = {
	name: madinah.adjective.label,
	url: madinah.adjective.url,
	locator: madinah.adjective.locator
};

export const ordinalPhraseRules: readonly PhraseRule[] = [
	{
		id: 'ordinal-numbers',
		title: 'Bilangan urutan: pertama sampai kesepuluh',
		arabicTerm: 'الْعَدَدُ التَّرْتِيبِيُّ',
		summary:
			'Bilangan urutan dipakai seperti kata sifat: ia mengikuti benda yang diterangkan dalam jenis, ma‘rifah atau nakirah, dan i‘rab.',
		keyRule:
			'LibreTexts (bab 5.6) menjelaskan bahwa bilangan urutan berfungsi sebagai kata sifat dan harus sesuai dengan jenis benda yang diterangkan. Bentuk mu’annath memakai ـَة, kecuali “pertama” yang tidak beraturan: الْأَوَّلُ (mudzakkar) dan الْأُولَى (mu’annath). Sebagai na‘t, bilangan urutan ikut man‘ūt-nya dalam ma‘rifah dan kasus: marfū‘ pada الدَّرْسُ الثَّالِثُ, majrūr sesudah ḥarf jarr pada فِي الصَّفِّ الْخَامِسِ.',
		limitation:
			'Hanya pertama sampai kesepuluh; الْحَادِيَ عَشَرَ dan seterusnya tidak dibahas. Bilangan urutan berbeda dari bilangan pokok (ثَلَاثَةٌ), yang aturan jenisnya berlawanan dan punya tamyīz sendiri (lihat kaidah tamyiz bilangan di /kaidah/klausa/). Untuk jam, bilangan urutan mu’annath dipakai dengan pengecualian jam satu (الْوَاحِدَةُ); lihat pelajaran angka, jam, hari dan bulan.',
		examples: [
			{
				id: 'on-masculine',
				tokens: [
					{
						arabic: 'الدَّرْسُ',
						gloss: 'pelajaran itu',
						role: 'Man‘ūt · mudzakkar, ma‘rifah',
						irab: 'raf',
						marker: 'ḍamma'
					},
					{
						arabic: 'الثَّالِثُ',
						gloss: 'ketiga',
						role: 'Na‘t · bilangan urutan mudzakkar',
						irab: 'raf',
						marker: 'ḍamma'
					}
				],
				translation: 'Pelajaran ketiga.',
				explanation:
					'الدَّرْسُ mudzakkar, jadi bilangan urutannya tanpa ـَة. Keduanya ma‘rifah dan marfū‘, sehingga berالْ dan berḍamma.'
			},
			{
				id: 'on-feminine',
				tokens: [
					{
						arabic: 'السَّنَةُ',
						gloss: 'tahun itu',
						role: 'Man‘ūt · mu’annath, ma‘rifah',
						irab: 'raf',
						marker: 'ḍamma'
					},
					{
						arabic: 'الثَّانِيَةُ',
						gloss: 'kedua',
						role: 'Na‘t · bilangan urutan mu’annath',
						irab: 'raf',
						marker: 'ḍamma'
					}
				],
				translation: 'Tahun kedua.',
				explanation:
					'السَّنَةُ mu’annath, jadi bilangan urutannya memakai ـَة. Perbandingan dengan contoh pertama: hanya jenisnya yang berbeda.'
			},
			{
				id: 'on-first-feminine',
				tokens: [
					{
						arabic: 'الْمَرْحَلَةُ',
						gloss: 'tahap itu',
						role: 'Man‘ūt · mu’annath, ma‘rifah',
						irab: 'raf',
						marker: 'ḍamma'
					},
					{
						arabic: 'الْأُولَى',
						gloss: 'pertama',
						role: 'Na‘t · “pertama” mu’annath, tidak beraturan',
						irab: 'raf',
						marker: 'ḍamma taqdīriyyah'
					}
				],
				translation: 'Tahap pertama.',
				explanation:
					'Bentuk mu’annath dari الْأَوَّلُ adalah الْأُولَى, bukan bentuk beraturan dengan ـَة. Alif maqṣūrah tidak dapat memuat ḍamma, jadi tandanya diperkirakan.'
			},
			{
				id: 'on-jarr',
				tokens: [
					{
						arabic: 'فِي',
						gloss: 'di',
						role: 'Ḥarf jarr'
					},
					{
						arabic: 'الصَّفِّ',
						gloss: 'kelas',
						role: 'Man‘ūt · majrūr karena فِي',
						irab: 'jarr',
						marker: 'kasra'
					},
					{
						arabic: 'الْخَامِسِ',
						gloss: 'kelima',
						role: 'Na‘t · bilangan urutan, mengikuti majrūr',
						irab: 'jarr',
						marker: 'kasra'
					}
				],
				translation: 'Di kelas kelima.',
				explanation:
					'Na‘t mengikuti man‘ūt dalam kasus. Sesudah فِي, الصَّفِّ majrūr, dan الْخَامِسِ ikut majrūr dengan kasra.'
			}
		],
		exercise: {
			question: 'Mengapa الثَّالِثُ pada الدَّرْسُ الثَّالِثُ, tetapi الثَّالِثَةُ pada الْمَرْحَلَةُ الثَّالِثَةُ?',
			answer:
				'الدَّرْسُ mudzakkar, jadi bilangan urutannya mudzakkar (الثَّالِثُ). الْمَرْحَلَةُ mu’annath, jadi bilangan urutannya memakai ـَة (الثَّالِثَةُ). Keduanya ma‘rifah dan marfū‘.',
			reason: 'Bilangan urutan adalah na‘t: ia mengikuti man‘ūt dalam jenis, ma‘rifah dan kasus.'
		},
		sources: [libreTexts, adjective],
		reviewStatus: 'draft'
	}
];
