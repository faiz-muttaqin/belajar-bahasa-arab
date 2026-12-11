import { companions, type CompanionSlot } from './jenjang-companions.js';

export const learningSourceKinds = {
	buku: 'Buku Madrasah',
	youtube: 'YouTube',
	kuliah: 'Perguruan Tinggi'
} as const;

export type LearningSourceKind = keyof typeof learningSourceKinds;

type LessonMatch = {
	lessonId: string;
	competencyId: string;
	topic: string;
};

export type LearningSource = {
	id: string;
	kind: LearningSourceKind;
	slot: CompanionSlot;
	title: string;
	publisher: string;
	url: string;
	detail: string;
	description: string;
	checkedOn: string;
	caveat?: string;
	episodeUrl?: string;
	lessonMatches: readonly LessonMatch[];
};

export const learningSources: readonly LearningSource[] = [
	{
		id: 'buku-kemenag-mts-viii-2020',
		kind: 'buku',
		slot: 'L3',
		title: 'Bahasa Arab MTs Kelas VIII',
		publisher: 'Masrukhin · Direktorat KSKK Madrasah, Kementerian Agama RI',
		url: 'https://sikurma.kemenag.go.id/portal/Buku/detail/cExQcUxIVHdoUkZNOWMyNDBqV0hldz09',
		detail: 'Cetakan pertama, 2020 · Bab 1 الساعة, mulai hlm. 1',
		description: 'Bab pertama melatih cara menanyakan dan menyebutkan jam dalam percakapan.',
		checkedOn: '2026-12-11',
		lessonMatches: [{ lessonId: 'lesson-l3-01', competencyId: 'CB-26', topic: 'Jam' }]
	},
	...companions.map((companion): LearningSource => {
		const hasNumberEpisode = companion.id === 'l3-santri-nabawi-aby';
		return {
			id: companion.sourceId,
			kind: 'youtube',
			slot: companion.slot,
			title: companion.title,
			publisher: companion.publisher,
			url: companion.playlistUrl,
			detail: hasNumberEpisode
				? `Buku 1, Bab 1 B · ${companion.language}`
				: `${companion.language} · ${companion.size}`,
			description: hasNumberEpisode
				? 'Judul episode Bab 1 B menyebut angka. Gunakan sebagai pendamping bagian angka pada pelajaran L3.'
				: companion.reason,
			checkedOn: hasNumberEpisode ? '2026-12-11' : companion.checkedOn,
			caveat: companion.caveat,
			episodeUrl: hasNumberEpisode ? 'https://www.youtube.com/watch?v=205EZZ7os-U' : undefined,
			lessonMatches: hasNumberEpisode
				? [{ lessonId: 'lesson-l3-01', competencyId: 'CB-26', topic: 'Angka' }]
				: []
		};
	}),
	{
		id: 'uin-jakarta-tarjamah-sharaf',
		kind: 'kuliah',
		slot: 'L6',
		title: 'Sharaf',
		publisher: 'S1 Tarjamah · UIN Syarif Hidayatullah Jakarta',
		url: 'https://docs.google.com/document/d/1MWXRjzgpcUjmGxkVbFnw-HiomBOBfRKc/export?format=pdf',
		detail: 'Semester 1 · Module handbook, hlm. 1–2',
		description:
			'Panduan kuliah mencantumkan perubahan bentuk kata kerja dasar dan bertambah serta jenis kata turunan.',
		checkedOn: '2026-12-11',
		lessonMatches: [
			{ lessonId: 'lesson-s8-02', competencyId: 'CB-30', topic: 'Tashrif bentuk bertambah' },
			{ lessonId: 'lesson-s8-03', competencyId: 'CB-31', topic: 'Jenis kata turunan' }
		]
	}
];

export function learningSourcesForLesson(lessonId: string) {
	return learningSources.flatMap(({ id, title, lessonMatches }) =>
		lessonMatches
			.filter((match) => match.lessonId === lessonId)
			.map(({ topic }) => ({ id, title, topic }))
	);
}
