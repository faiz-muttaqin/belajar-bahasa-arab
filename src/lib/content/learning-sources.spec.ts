import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { companions } from './jenjang-companions.js';
import { competencyLevels } from './jenjang-map.js';
import { learningSources, learningSourcesForLesson } from './learning-sources.js';
import { lessonsFor } from './lessons/index.js';

type Registry = { sources: { id: string; url?: string; usage: string }[] };
const { sources: registered } = JSON.parse(
	readFileSync('data/sources/registry.json', 'utf8')
) as Registry;

describe('KB-11 sumber belajar', () => {
	it('memakai ID unik dan URL sumber yang sudah terdaftar', () => {
		expect(new Set(learningSources.map(({ id }) => id)).size).toBe(learningSources.length);
		for (const source of learningSources) {
			expect(
				registered.find(({ id }) => id === source.id),
				source.id
			).toMatchObject({
				url: source.url,
				usage: 'reference-only'
			});
			expect(source.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
		}
		expect(learningSources.filter(({ kind }) => kind === 'youtube').map(({ id }) => id)).toEqual(
			companions.map(({ sourceId }) => sourceId)
		);
	});

	it('menautkan topik ke kompetensi pada pelajaran dan jenjang yang sama', () => {
		const lessons = new Map(lessonsFor('belajar').map((lesson) => [lesson.id, lesson]));
		for (const source of learningSources) {
			const lessonIds = source.lessonMatches.map(({ lessonId }) => lessonId);
			expect(new Set(lessonIds).size, source.id).toBe(lessonIds.length);
			for (const { lessonId, competencyId, topic } of source.lessonMatches) {
				expect(lessons.get(lessonId)?.competencies, source.id).toContain(competencyId);
				expect(competencyLevels[competencyId], source.id).toBe(source.slot);
				expect(learningSourcesForLesson(lessonId)).toContainEqual({
					id: source.id,
					title: source.title,
					topic
				});
			}
		}
		expect(learningSourcesForLesson('lesson-l3-01').map(({ topic }) => topic)).toEqual([
			'Jam',
			'Angka'
		]);
		expect(learningSourcesForLesson('lesson-s8-02').map(({ topic }) => topic)).toEqual([
			'Tashrif bentuk bertambah'
		]);
		expect(learningSourcesForLesson('lesson-u1-01')).toEqual([]);
	});
});
