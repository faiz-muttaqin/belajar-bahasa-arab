import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { competencies } from './competencies.js';
import { lessonsFor } from './lessons/index.js';
import { roadmap, roadmapReferencePaths } from './roadmap.js';
import { validateRoadmap } from '#lib/domain/roadmap/validate.js';

describe('RM-02 published lesson mapping', () => {
	it('maps all 41 lessons exactly once into 39 steps and ten stages', () => {
		const lessons = [...lessonsFor('iqra'), ...lessonsFor('belajar')];
		const steps = roadmap.stages.flatMap((stage) => stage.steps);
		expect(lessons).toHaveLength(41);
		expect(steps).toHaveLength(39);
		expect(roadmap.stages).toHaveLength(10);
		expect(steps.flatMap((step) => step.lessonIds).sort()).toEqual(
			lessons.map((lesson) => lesson.id).sort()
		);
		expect(() =>
			validateRoadmap(roadmap, competencies, lessons, roadmapReferencePaths)
		).not.toThrow();
	});

	it('counts a competency at one primary home while allowing cross-step reading', () => {
		const homes = [
			...roadmap.stages.flatMap((stage) =>
				stage.steps.flatMap((step) => step.primaryCompetencyIds)
			),
			...roadmap.branches.flatMap((branch) => branch.competencyIds)
		];
		expect(homes.sort()).toEqual(competencies.map((node) => node.id).sort());
		expect(roadmap.stages[4]!.steps[2]!.competencyIds).toContain('CB-20');
		expect(roadmap.stages[4]!.steps[2]!.primaryCompetencyIds).not.toContain('CB-20');
		// KB-06: CB-20 lives in the introductions step; the Percakapan branch only links to lessons.
		expect(
			roadmap.stages
				.flatMap((stage) => stage.steps)
				.find((step) => step.primaryCompetencyIds.includes('CB-20'))?.id
		).toBe('step-k1-berkenalan');
		expect(
			roadmap.branches.find((branch) => branch.id === 'branch-conversation')?.competencyIds
		).toEqual([]);
	});

	it('keeps foundations optional, future work unlinked and reference links real', () => {
		expect(roadmap.stages[0]!).toMatchObject({ optional: true, track: 'iqra', number: 0 });
		expect(roadmap.branches.filter((branch) => branch.status === 'planned')).toHaveLength(1);
		expect(roadmap.branches.find((branch) => branch.id === 'branch-conversation')).toMatchObject({
			status: 'available',
			links: [
				{ path: 'belajar/salam-dan-perkenalan/', label: 'Salam, perkenalan dan asal' },
				{
					path: 'belajar/profesi-hobi-dan-meminta-pengulangan/',
					label: 'Profesi, hobi dan meminta pengulangan'
				}
			]
		});
		expect(roadmap.branches.find((branch) => branch.id === 'branch-shalat-variants')).toMatchObject(
			{
				stageId: 'stage-1',
				status: 'available',
				reviewStatus: 'draft',
				competencyIds: ['CB-02'],
				links: expect.arrayContaining([
					{ path: 'belajar/varian-tasyahud/', label: 'Latihan varian tasyahud' }
				])
			}
		);
		expect(
			roadmap.branches
				.filter((branch) => branch.status === 'planned')
				.every((branch) => branch.links.length === 0)
		).toBe(true);
		expect(roadmap.stages.filter((stage) => stage.checkpoint.status === 'available')).toHaveLength(
			10
		);
		expect(roadmap.stages[0]!.checkpoint.path).toBe('belajar/checkpoint-iqra/');
		expect(roadmap.stages[0]!.checkpoint.questionCount).toBe(20);
		expect(roadmap.stages[1]!.checkpoint.path).toBe('belajar/checkpoint-1/');
		expect(roadmap.stages[1]!.checkpoint.questionCount).toBe(20);
		expect(roadmap.stages[2]!.checkpoint.path).toBe('belajar/checkpoint-2/');
		expect(roadmap.stages[2]!.checkpoint.questionCount).toBe(40);
		expect(roadmap.stages[3]!.checkpoint.path).toBe('belajar/checkpoint-3/');
		expect(roadmap.stages[3]!.checkpoint.questionCount).toBe(60);
		expect(roadmap.stages[4]!.checkpoint.path).toBe('belajar/checkpoint-4/');
		expect(roadmap.stages[4]!.checkpoint.questionCount).toBe(40);
		expect(roadmap.stages[5]!.checkpoint.path).toBe('belajar/checkpoint-5/');
		expect(roadmap.stages[5]!.checkpoint.questionCount).toBe(60);
		expect(roadmap.stages[6]!.checkpoint.path).toBe('belajar/checkpoint-6/');
		expect(roadmap.stages[6]!.checkpoint.questionCount).toBe(40);
		expect(roadmap.stages[7]!.checkpoint.path).toBe('belajar/checkpoint-7/');
		expect(roadmap.stages[7]!.checkpoint.questionCount).toBe(40);
		expect(roadmap.stages[8]!.checkpoint.path).toBe('belajar/checkpoint-8/');
		expect(roadmap.stages[8]!.checkpoint.questionCount).toBe(60);
		expect(roadmap.stages[9]!.number).toBe(9);
		expect(roadmap.stages[9]!.checkpoint.path).toBe('belajar/checkpoint-9/');
		expect(roadmap.stages[9]!.checkpoint.questionCount).toBe(40);
		expect(roadmap.stages.every((stage) => stage.checkpoint.status === 'available')).toBe(true);
		const lessonPaths = lessonsFor('belajar').map((lesson) => `belajar/${lesson.slug}/`);
		for (const path of roadmapReferencePaths)
			// A reference is a static page, or (KB-06 Percakapan links) a published lesson page.
			expect(existsSync(`src/routes/${path}+page.svelte`) || lessonPaths.includes(path), path).toBe(
				true
			);
	});
});
