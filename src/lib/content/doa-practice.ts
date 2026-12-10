/**
 * DZ-05: meaning practice on the key words of dzikir. Each question points to one reading in
 * `doa-dzikir.ts` (`entryId`, `word` = the surface form there); `doa-practice.spec.ts` checks that
 * the word is in that reading, that the right choice is its gloss, and that the dalil is cited.
 * No claim of merit; the distractors are other words of the same set so the choice is about meaning.
 */
import type { MeaningPractice, MeaningQuestion } from './lessons/types.js';
import { supplications } from './doa-dzikir.js';
import { hadithHref, hadithLabel } from '#lib/domain/dalil/validate.js';

type Spec = {
	id: string;
	entryId: string;
	word: string;
	kind: 'guided' | 'transfer';
	prompt: string;
	choices: readonly [string, string, string];
	correct: 0 | 1 | 2;
	reason: string;
};

export const doaPracticeSpecs: readonly Spec[] = [
	{
		id: 'dz-05-alhamdu',
		entryId: 'doa-bangun-tidur',
		word: 'الْحَمْدُ',
		kind: 'guided',
		prompt: 'Apa arti kata ini pada awal doa bangun tidur?',
		choices: ['Segala puji', 'Segala syukur', 'Segala nama'],
		correct: 0,
		reason:
			'الْحَمْدُ berarti “segala puji”. Syukur dinyatakan oleh kata lain, الشُّكْر, yang muncul pada doa memohon bantuan untuk mengingat dan bersyukur.'
	},
	{
		id: 'dz-05-ghufranak',
		entryId: 'doa-keluar-kamar-kecil',
		word: 'غُفْرَانَكَ',
		kind: 'guided',
		prompt: 'Apa arti kata ini pada doa keluar kamar kecil?',
		choices: ['Rahmat-Mu', 'Ampunan-Mu', 'Karunia-Mu'],
		correct: 1,
		reason:
			'غُفْرَان berarti “ampunan”, dan akhiran ـكَ berarti “-Mu”. Rahmat dan karunia adalah kata lain (رَحْمَة dan فَضْل).'
	},
	{
		id: 'dz-05-subhana',
		entryId: 'dzikir-tasbih-tahmid-takbir',
		word: 'سُبْحَانَ',
		kind: 'guided',
		prompt: 'Apa arti kata pertama dalam tasbih ini?',
		choices: ['Mahabesar', 'Mahakuasa', 'Mahasuci'],
		correct: 2,
		reason: 'سُبْحَانَ اللَّهِ berarti “Mahasuci Allah”. “Mahabesar” adalah أَكْبَر pada kata terakhir.'
	},
	{
		id: 'dz-05-akbar',
		entryId: 'dzikir-tasbih-tahmid-takbir',
		word: 'أَكْبَرُ',
		kind: 'guided',
		prompt: 'Apa arti kata terakhir dalam rangkaian ini?',
		choices: ['Mahabesar', 'Mahasuci', 'Maha Mendengar'],
		correct: 0,
		reason: 'اللَّهُ أَكْبَرُ berarti “Allah Mahabesar”.'
	},
	{
		id: 'dz-05-audzu',
		entryId: 'doa-singgah',
		word: 'أَعُوذُ',
		kind: 'guided',
		prompt: 'Apa arti kata kerja ini?',
		choices: ['Aku memohon', 'Aku berlindung', 'Aku bertawakal'],
		correct: 1,
		reason: 'أَعُوذُ berarti “aku berlindung”. “Aku bertawakal” ialah تَوَكَّلْتُ pada doa keluar rumah.'
	},
	{
		id: 'dz-05-astaghfir',
		entryId: 'dzikir-istighfar-sesudah-shalat',
		word: 'أَسْتَغْفِرُ',
		kind: 'transfer',
		prompt: 'Apa arti kata ini dalam istighfar?',
		choices: ['Aku memohon ampun', 'Aku mengampuni', 'Aku bersyukur'],
		correct: 0,
		reason:
			'أَسْتَغْفِرُ berasal dari akar غ ف ر. Pola اِسْتَفْعَلَ (sisipan سْتَ) umumnya bermakna meminta, dan أَ- berarti aku: “aku memohon ampun”. Bandingkan غُفْرَان, “ampunan”.'
	},
	{
		id: 'dz-05-dzikrik',
		entryId: 'dzikir-bantuan-dzikir-syukur',
		word: 'ذِكْرِكَ',
		kind: 'transfer',
		prompt: 'Apa arti kata ini dalam doa memohon pertolongan?',
		choices: ['Beribadah kepada-Mu', 'Bersyukur kepada-Mu', 'Mengingat-Mu'],
		correct: 2,
		reason:
			'ذِكْر berarti “mengingat, penyebutan”, dan ـكَ berarti “-Mu”. Syukur adalah شُكْر dan ibadah adalah عِبَادَة, dua kata lain dalam kalimat yang sama.'
	},
	{
		id: 'dz-05-amsayna',
		entryId: 'dzikir-petang-bika-amsayna',
		word: 'أَمْسَيْنَا',
		kind: 'transfer',
		prompt: 'Apa arti kata ini dalam dzikir petang?',
		choices: ['Kami memasuki waktu pagi', 'Kami memasuki waktu petang', 'Kami tidur'],
		correct: 1,
		reason: 'أَمْسَيْنَا berarti “kami memasuki waktu petang”. Padanannya untuk pagi adalah أَصْبَحْنَا.'
	}
];

export function doaPractice(): MeaningPractice {
	const questions = doaPracticeSpecs.map((spec): MeaningQuestion => {
		const entry = supplications.find((s) => s.id === spec.entryId);
		if (!entry) throw new Error(`Bacaan ${spec.entryId} untuk DZ-05 tidak ditemukan.`);
		return {
			id: spec.id,
			kind: spec.kind,
			context: entry.title,
			arabic: spec.word,
			prompt: spec.prompt,
			choices: spec.choices,
			correct: spec.correct,
			reason: spec.reason,
			sources: entry.dalil
				.filter((d) => d.kind === 'hadith' && d.role === 'teks')
				.map((d) => ({
					label: d.kind === 'hadith' ? hadithLabel(d.book, d.number) : '',
					href: d.kind === 'hadith' ? hadithHref(d.book, d.number) : '',
					usageType: 'independent-original' as const
				}))
		};
	});
	const [first, second, ...rest] = questions;
	if (!first || !second) throw new Error('DZ-05 needs at least two questions.');
	return [first, second, ...rest];
}
