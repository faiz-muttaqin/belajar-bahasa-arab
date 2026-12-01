import { describe, expect, it } from 'vitest';
import { annotatedText } from '#lib/domain/grammar/annotation.js';
import { validateChangeSequences } from '#lib/domain/grammar/change-steps.js';
import { clauseAnnotations } from './clause-annotations.js';
import { clauseChangeSequences, changeSequencesForClauseRule } from './clause-change-sequences.js';
import { allClauseRules } from './clause-rules-edge.js';

describe('VP-03 sequences for G-05', () => {
	it('pass the change-step contract against the annotated clause examples', () => {
		expect(validateChangeSequences(clauseChangeSequences, clauseAnnotations)).toEqual([]);
	});

	it('cover three pairs where a clause changes function', () => {
		expect(
			clauseChangeSequences.map((s) => [s.before, s.after, s.steps.length, s.placement])
		).toEqual([
			[
				'cl-dars-tawil-lakinnahu-mufid',
				'cl-dars-tawil-lakin-huwa-mufid',
				2,
				{ kind: 'clause-rule', ruleId: 'lakin-lakinna' }
			],
			[
				'cl-hadara-tullab-illa-taliban',
				'cl-ma-hadara-tullab-illa-talib',
				2,
				{ kind: 'clause-rule', ruleId: 'istitsna-edge' }
			],
			[
				'cl-jaa-talib-farihan',
				'cl-jaa-talib-wa-huwa-farih',
				2,
				{ kind: 'clause-rule', ruleId: 'hal-types' }
			]
		]);
	});

	it('shows only sentences that already exist on the page as annotated, sourced content', () => {
		for (const sequence of clauseChangeSequences)
			for (const id of [sequence.before, sequence.after]) {
				const found = clauseAnnotations.find((item) => item.id === id);
				expect(found, id).toBeDefined();
				expect(annotatedText(found!)).not.toBe('');
				expect(found!.analysis.sources.length).toBeGreaterThan(0);
			}
	});

	it('is placed on groups that exist, and the sentences belong to that group', () => {
		for (const sequence of clauseChangeSequences) {
			expect(sequence.placement.kind).toBe('clause-rule');
			const ruleId = sequence.placement.kind === 'clause-rule' ? sequence.placement.ruleId : '';
			expect(allClauseRules.some((rule) => rule.id === ruleId)).toBe(true);
			// The before sentence may belong to another group (the core group it is compared with).
			const after = clauseAnnotations.find((item) => item.id === sequence.after)!;
			expect(after.origins.some((o) => o.kind === 'clause-rule' && o.ruleId === ruleId)).toBe(true);
		}
	});

	it('gives every step a source and a reason, and every sequence draft status and limits', () => {
		for (const sequence of clauseChangeSequences) {
			expect(sequence.status).toBe('draft');
			expect(sequence.limits.length).toBeGreaterThan(40);
			for (const step of sequence.steps) {
				expect(step.reason.length).toBeGreaterThan(40);
				expect(step.sources.length).toBeGreaterThan(0);
			}
		}
	});

	it('shows both an ending change and a role change for the same word', () => {
		const aspects = clauseChangeSequences.flatMap((s) =>
			s.steps.flatMap((step) => step.changes.map((c) => c.aspect))
		);
		expect(aspects).toContain('ending');
		expect(aspects).toContain('role');
		expect(aspects).toContain('added');
		expect(aspects).toContain('form');
	});

	it('looks sequences up by group', () => {
		expect(changeSequencesForClauseRule('lakin-lakinna').map((s) => s.id)).toEqual([
			'cs-lakinna-ke-lakin'
		]);
		expect(changeSequencesForClauseRule('istitsna-edge').map((s) => s.id)).toEqual([
			'cs-istitsna-positif-negatif'
		]);
		expect(changeSequencesForClauseRule('hal-types').map((s) => s.id)).toEqual([
			'cs-hal-kata-ke-klausa'
		]);
		expect(changeSequencesForClauseRule('coordination')).toEqual([]);
	});
});
