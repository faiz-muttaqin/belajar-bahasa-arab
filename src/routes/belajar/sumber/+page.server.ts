import { formatCheckedOn } from '#lib/content/jenjang-companions.js';
import { learningSources } from '#lib/content/learning-sources.js';
import { lessonsFor } from '#lib/content/lessons/index.js';
import type { PageServerLoad } from './$types';

const lessons = new Map(lessonsFor('belajar').map((lesson) => [lesson.id, lesson]));

export const load: PageServerLoad = () => ({
	sources: learningSources.map(({ checkedOn, lessonMatches, ...source }) => ({
		...source,
		checkedOn: formatCheckedOn(checkedOn),
		lessons: lessonMatches.map(({ lessonId, competencyId, topic }) => {
			const lesson = lessons.get(lessonId);
			if (!lesson?.competencies.includes(competencyId)) {
				throw new Error(`Padanan untuk ${source.id} tidak valid: ${lessonId} / ${competencyId}`);
			}
			return { slug: lesson.slug, title: lesson.title, topic };
		})
	}))
});
