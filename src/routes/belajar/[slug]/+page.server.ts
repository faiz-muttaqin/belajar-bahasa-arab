import { learningSourcesForLesson } from '#lib/content/learning-sources.js';
import { lessonPages } from '#lib/content/lessons/pages.js';
import type { PageServerLoad } from './$types';

const mainLessons = lessonPages('belajar');

export const { entries } = mainLessons;

export const load: PageServerLoad = ({ params }) => {
	const data = mainLessons.load({ params });
	return { ...data, learningSources: learningSourcesForLesson(data.lesson.id) };
};
