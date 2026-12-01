import { describe, expect, it } from 'vitest';
import type { ClauseExample } from '#lib/content/clause-rules.js';
import { clauseFrames, clauseGaps, type ClauseFrame } from '#lib/content/clause-frames.js';
import type { SlotMeta } from './frame-types.js';
import {
	assessFrame,
	canEditFrameExample,
	canEditFrameSlot,
	frameExample,
	resolveFrameExample,
	searchFrameChoices,
	validateFrameRegistry
} from './sentence-clause-frames.js';

const nfc = (text: string) => text.normalize('NFC');
const frameOf = (id: string) => {
	const frame = clauseFrames.find((item) => item.id === id);
	if (!frame) throw new Error('Missing frame ' + id);
	return frame;
};
const codes = (frame: ClauseFrame) => assessFrame('clause', frame).reasons.map((item) => item.code);

/** A copy of a frame with the n-th flat token and/or its slot metadata changed. */
function patched(
	id: string,
	index: number,
	options: { token?: Record<string, unknown>; slot?: Partial<SlotMeta> }
): ClauseFrame {
	const frame = frameOf(id);
	const example = frameExample('clause', frame) as ClauseExample;
	let counter = -1;
	const spans = example.spans.map((span) => ({
		...span,
		tokens: span.tokens.map((token) => {
			counter += 1;
			return counter === index ? { ...token, ...(options.token ?? {}) } : token;
		})
	}));
	return {
		...frame,
		original: undefined,
		example: { ...example, id: frame.id, spans },
		slots: frame.slots.map((meta, i) => (i === index ? { ...meta, ...(options.slot ?? {}) } : meta))
	} as ClauseFrame;
}

const eight = [
	'if-nominal-result',
	'because-sentence',
	'because-of-noun',
	'but-font',
	'but-lesson',
	'circumstance',
	'exception',
	'number-tamyiz'
] as const;

describe('G-05 static cards: curated alternative frames (issue #18)', () => {
	it('gives each of the eight cards a family with at least one allowed alternative', () => {
		for (const id of eight) {
			expect(canEditFrameExample('clause', id), id).toBe(true);
			const original = frameOf(id);
			const family = clauseFrames.filter((frame) => frame.family === original.family);
			expect(family.length, id).toBeGreaterThanOrEqual(3);
			for (const frame of family) expect(assessFrame('clause', frame).allowed, frame.id).toBe(true);
		}
	});

	it('keeps the registry free of errors, with no singleton family and attested variant sources', () => {
		expect(validateFrameRegistry('clause')).toEqual([]);
	});

	it('uses a template of its own for each card, never the five D-05c templates', () => {
		const templates = eight.map((id) => frameOf(id).template);
		expect(new Set(templates).size).toBe(8);
		expect(templates).toEqual([
			'condition-nominal',
			'reason-anna',
			'reason-prepositional',
			'contrast-lakinna',
			'contrast-pronoun',
			'hal-mufrad',
			'istitsna-positive',
			'number-tamyiz'
		]);
	});

	it('records provenance and at least one https source for every new frame', () => {
		const added = clauseFrames.filter(
			(frame) => !frame.family.match(/^c-(athaf|relative|condition$)/)
		);
		expect(added.length).toBeGreaterThanOrEqual(24);
		for (const frame of added) {
			const choice = assessFrame('clause', frame);
			expect(choice.sourceUrls.length, frame.id).toBeGreaterThan(0);
			for (const url of choice.sourceUrls) expect(url).toMatch(/^https:\/\//);
			expect(frame.provenance.basis.length, frame.id).toBeGreaterThan(20);
			if (!frame.original) expect(frame.provenance.basis, frame.id).toMatch(/ditulis untuk proyek/);
		}
	});

	describe('condition-nominal', () => {
		it('refuses a pronoun, particle or khabar that is not recorded', () => {
			expect(codes(patched('cn-understand', 2, { token: { arabic: 'فَأَنْتِ' } }))).toContain(
				'clitic-token'
			);
			expect(codes(patched('cn-understand', 0, { token: { arabic: 'إِذَا' } }))).toContain(
				'unsupported-particle'
			);
			expect(
				codes(patched('cn-understand', 3, { token: { irab: 'nasb', marker: 'fatḥa' } }))
			).toContain('feature-mismatch');
		});

		it('requires a jussive second-person condition and a masculine singular khabar', () => {
			expect(
				codes(patched('cn-understand', 1, { token: { mood: 'indicative', marker: 'ḍamma' } }))
			).toContain('particle-mood');
			expect(
				codes(
					patched('cn-understand', 3, {
						slot: {
							features: { gender: 'feminine', number: 'singular', definiteness: 'indefinite' }
						}
					})
				)
			).toContain('verb-agreement');
			expect(
				codes(
					patched('cn-understand', 3, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'definite' }
						}
					})
				)
			).toContain('feature-mismatch');
		});

		it('refuses a first-person or feminine condition verb', () => {
			expect(
				codes(
					patched('cn-understand', 1, {
						slot: { features: { ...frameOf('cn-understand').slots[1]!.features, person: 1 } }
					})
				)
			).toContain('verb-person');
		});
	});

	describe('reason-anna and contrast-lakinna', () => {
		it('accepts only its own operator', () => {
			expect(codes(patched('ra-book-easy', 2, { token: { arabic: 'لَكِنَّ' } }))).toContain(
				'unsupported-particle'
			);
			expect(codes(patched('cf-house-small', 2, { token: { arabic: 'لِأَنَّ' } }))).toContain(
				'unsupported-particle'
			);
			expect(codes(patched('cf-house-small', 2, { token: { arabic: 'إِنَّ' } }))).toContain(
				'unsupported-particle'
			);
		});

		it('requires a manṣūb ism and a marfū‘ khabar after the operator', () => {
			expect(
				codes(patched('ra-book-easy', 3, { token: { irab: 'raf', marker: 'ḍamma' } }))
			).toEqual(expect.arrayContaining([expect.stringMatching(/case|mismatch/)]));
			expect(
				codes(patched('cf-house-small', 4, { token: { irab: 'nasb', marker: 'tanwin fatḥ' } }))
			).toEqual(expect.arrayContaining([expect.stringMatching(/nasikh-case|mismatch/)]));
			expect(codes(patched('cf-house-small', 3, { token: { marker: 'ḍamma' } }))).toContain(
				'case-marker'
			);
		});

		it('agrees the first khabar with a feminine mubtada’ and refuses a mismatch', () => {
			expect(assessFrame('clause', frameOf('ra-girl')).allowed).toBe(true);
			const masculineKhabar = patched('ra-girl', 1, {
				token: { arabic: 'فَرِحٌ' },
				slot: {
					features: { gender: 'masculine', number: 'singular', definiteness: 'indefinite' },
					basis: 'project-surface',
					derivedFrom: undefined
				}
			});
			expect(codes(masculineKhabar)).toContain('feature-mismatch');
		});

		it('refuses a second clause about the same noun as the first', () => {
			const same = patched('cf-house-small', 3, {
				token: { arabic: 'الْبَيْتَ' },
				slot: { lexemeId: 'msa-bayt' }
			});
			expect(codes(same)).toContain('template-shape');
		});
	});

	describe('contrast-pronoun', () => {
		it('records only the masculine singular suffix', () => {
			const feminine = patched('cp-book-small', 0, {
				token: { arabic: 'الرِّسَالَةُ' },
				slot: {
					lexemeId: 'msa-risalah',
					features: { gender: 'feminine', number: 'singular', definiteness: 'definite' }
				}
			});
			expect(codes(feminine)).toContain('unrecorded-form');
			expect(codes(patched('cp-book-small', 2, { token: { arabic: 'لَكِنَّهَا' } }))).toContain(
				'unsupported-particle'
			);
			const gap = clauseGaps.find((item) => item.id === 'gap-contrast-pronoun-other')!;
			expect(gap.reason).toMatch(/belum tercatat/);
		});
	});

	describe('reason-prepositional', () => {
		it('requires بِسَبَبِ as recorded and a majrūr muḍāf ilaih', () => {
			expect(codes(patched('rn-teacher', 2, { token: { arabic: 'سَبَبَ' } }))).toContain(
				'unsupported-particle'
			);
			expect(codes(patched('rn-teacher', 2, { token: { irab: 'nasb', marker: 'fatḥa' } }))).toEqual(
				expect.arrayContaining(['feature-mismatch'])
			);
			expect(codes(patched('rn-teacher', 3, { token: { irab: 'nasb', marker: 'fatḥa' } }))).toEqual(
				expect.arrayContaining([expect.stringMatching(/mismatch|case/)])
			);
		});

		it('refuses an object after an intransitive verb and a transitive verb without one', () => {
			expect(
				codes(
					patched('rn-teacher', 0, {
						slot: {
							lexemeId: 'fiil-qaraa',
							features: {
								aspect: 'perfect',
								voice: 'active',
								person: 3,
								gender: 'masculine',
								number: 'singular'
							}
						}
					})
				)
			).toContain('valency');
		});

		it('writes the feminine verb with a kasra only before ال', () => {
			expect(assessFrame('clause', frameOf('rn-girl')).allowed).toBe(true);
			expect(codes(patched('rn-girl', 1, { token: { arabic: 'طَالِبَةٌ' } }))).toContain('sandhi');
		});
	});

	describe('hal-mufrad', () => {
		it('requires a manṣūb nakirah ḥāl of the same gender as the ṣāḥib al-ḥāl', () => {
			expect(
				codes(patched('hl-teacher', 2, { token: { irab: 'raf', marker: 'tanwin ḍamm' } }))
			).toContain('feature-mismatch');
			expect(
				codes(
					patched('hl-teacher', 2, {
						slot: {
							features: { gender: 'feminine', number: 'singular', definiteness: 'indefinite' }
						}
					})
				)
			).toContain('feature-mismatch');
			expect(
				codes(
					patched('hl-teacher', 2, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'definite' }
						}
					})
				)
			).toContain('feature-mismatch');
			expect(codes(patched('hl-teacher', 2, { token: { marker: 'fatḥa' } }))).toContain(
				'case-marker'
			);
		});

		it('keeps the ṣāḥib al-ḥāl definite and the verb lazim', () => {
			expect(
				codes(
					patched('hl-teacher', 1, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'indefinite' }
						}
					})
				)
			).toContain('feature-mismatch');
			expect(
				codes(
					patched('hl-teacher', 0, { slot: { lexemeId: 'fiil-fataha', basis: 'project-surface' } })
				)
			).toContain('valency');
		});

		it('offers the feminine pair as one frame, so a mixed pair is never offered', () => {
			expect(assessFrame('clause', frameOf('hl-girl')).allowed).toBe(true);
			const mixed = patched('hl-girl', 2, {
				token: { arabic: 'مُبْتَسِمًا' },
				slot: { features: { gender: 'masculine', number: 'singular', definiteness: 'indefinite' } }
			});
			expect(codes(mixed)).toContain('feature-mismatch');
		});
	});

	describe('istitsna-positive', () => {
		it('lets the mustatsnā be a manṣūb singular member of the plural group', () => {
			expect(
				codes(patched('ex-came', 3, { token: { irab: 'raf', marker: 'tanwin ḍamm' } }))
			).toContain('feature-mismatch');
			expect(codes(patched('ex-came', 3, { slot: { lexemeId: 'msa-kitab' } }))).toContain(
				'unlisted-collocation'
			);
			expect(
				codes(
					patched('ex-came', 1, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'definite' }
						}
					})
				)
			).toContain('template-shape');
		});

		it('refuses a different particle and a definite mustatsnā', () => {
			expect(codes(patched('ex-came', 2, { token: { arabic: 'غَيْرَ' } }))).toContain(
				'unsupported-particle'
			);
			expect(
				codes(
					patched('ex-came', 3, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'definite' }
						}
					})
				)
			).toEqual(expect.arrayContaining([expect.stringMatching(/feature|definite|mismatch/)]));
		});

		it('swaps only the verb: the plural group is the same token in all four frames', () => {
			const family = clauseFrames.filter((frame) => frame.family === 'c-istitsna');
			expect(family.map((frame) => frame.id).sort()).toEqual([
				'ex-came',
				'ex-entered',
				'ex-sat',
				'exception'
			]);
			const rows = searchFrameChoices('clause', 'exception', 'exception', 0, '');
			expect(
				rows
					.filter((row) => row.allowed)
					.map((row) => row.id)
					.sort()
			).toEqual(['ex-came', 'ex-entered', 'ex-sat', 'exception']);
			expect(canEditFrameSlot('clause', 'exception', 0)).toBe(true);
			expect(canEditFrameSlot('clause', 'exception', 1)).toBe(false);
			expect(canEditFrameSlot('clause', 'exception', 2)).toBe(false);
			expect(canEditFrameSlot('clause', 'exception', 3)).toBe(false);
		});

		it('names the negative and incomplete cases as not curated here', () => {
			const gap = clauseGaps.find((item) => item.id === 'gap-istitsna-negative')!;
			expect(gap.family).toBe('c-istitsna');
			const row = searchFrameChoices('clause', 'exception', 'exception', 0, '').find(
				(item) => item.id === gap.id
			);
			expect(row).toMatchObject({ gap: true, allowed: false });
			expect(row!.reasons[0]!.message).toMatch(/negatif dan tak lengkap/);
		});
	});

	describe('number-tamyiz', () => {
		it('accepts both shapes: first-person verb + number + tamyīz, and verb + fā‘il + number + tamyīz', () => {
			expect(frameOf('number-tamyiz').slots).toHaveLength(3);
			expect(frameOf('nt-read').slots).toHaveLength(4);
			for (const id of ['number-tamyiz', 'nt-read', 'nt-write-letters'])
				expect(assessFrame('clause', frameOf(id)).allowed, id).toBe(true);
		});

		it('refuses numbers that are not recorded and ranges with other rules', () => {
			expect(codes(patched('nt-read', 2, { token: { arabic: 'ثَلَاثِينَ' } }))).toContain(
				'unrecorded-form'
			);
			expect(codes(patched('nt-read', 2, { token: { arabic: 'ثَلَاثَةَ' } }))).toContain(
				'unrecorded-form'
			);
			expect(codes(patched('nt-read', 2, { slot: { lexemeId: 'curr-thalatha' } }))).toContain(
				'unrecorded-form'
			);
		});

		it('requires a singular indefinite manṣūb tamyīz marked with tanwin fatḥ', () => {
			expect(
				codes(patched('nt-read', 3, { token: { irab: 'jarr', marker: 'tanwin kasr' } }))
			).toEqual(expect.arrayContaining(['feature-mismatch']));
			expect(
				codes(
					patched('nt-read', 3, {
						slot: {
							features: { gender: 'masculine', number: 'plural', definiteness: 'indefinite' }
						}
					})
				)
			).toContain('feature-mismatch');
			expect(
				codes(
					patched('nt-read', 3, {
						slot: {
							features: { gender: 'masculine', number: 'singular', definiteness: 'definite' }
						}
					})
				)
			).toEqual(expect.arrayContaining([expect.stringMatching(/feature|definite|mismatch/)]));
			expect(codes(patched('nt-read', 3, { token: { marker: 'fatḥa' } }))).toContain('case-marker');
		});

		it('requires a transitive verb whose counted noun is listed', () => {
			expect(
				codes(patched('nt-read', 0, { slot: { lexemeId: 'wikt-jaa', basis: 'project-surface' } }))
			).toContain('valency');
			expect(codes(patched('nt-read', 3, { slot: { lexemeId: 'bab' } }))).toContain(
				'unlisted-collocation'
			);
			expect(
				codes(patched('number-tamyiz', 0, { slot: { lexemeId: 'curr-unknown-verb' } }))
			).toContain('valency');
		});

		it('refuses a first-person verb in a frame that has a written fā‘il and the reverse', () => {
			expect(
				codes(
					patched('nt-read', 0, {
						slot: {
							features: {
								aspect: 'perfect',
								voice: 'active',
								person: 1,
								gender: 'masculine',
								number: 'singular'
							}
						}
					})
				)
			).toContain('verb-person');
			expect(
				codes(
					patched('number-tamyiz', 0, {
						slot: {
							features: {
								aspect: 'perfect',
								voice: 'active',
								person: 3,
								gender: 'masculine',
								number: 'singular'
							}
						}
					})
				)
			).toContain('verb-person');
		});

		it('names the other number ranges as not curated here', () => {
			const gap = clauseGaps.find((item) => item.id === 'gap-number-other-ranges')!;
			expect(gap.reason).toMatch(/3–10/);
			expect(gap.family).toBe('c-number-tamyiz');
		});
	});

	describe('agreement rules the audit states', () => {
		const feminineAgent = {
			gender: 'feminine' as const,
			number: 'singular' as const,
			definiteness: 'definite' as const
		};
		it('refuses a masculine verb with a feminine fā‘il in every template that has both', () => {
			expect(
				codes(patched('nt-write-letters', 1, { slot: { features: feminineAgent } }))
			).toContain('verb-agreement');
			expect(codes(patched('rn-teacher', 1, { slot: { features: feminineAgent } }))).toContain(
				'verb-agreement'
			);
			expect(codes(patched('hl-teacher', 1, { slot: { features: feminineAgent } }))).toContain(
				'verb-agreement'
			);
			expect(codes(patched('ex-came', 1, { slot: { features: feminineAgent } }))).toContain(
				'verb-agreement'
			);
		});

		it('keeps the ism after لِأَنَّ definite and the khabar indefinite', () => {
			const indefinite = {
				gender: 'masculine' as const,
				number: 'singular' as const,
				definiteness: 'indefinite' as const
			};
			const definite = { ...indefinite, definiteness: 'definite' as const };
			expect(
				codes(patched('ra-book-easy', 3, { slot: { features: indefinite } })).length
			).toBeGreaterThan(0);
			expect(
				codes(patched('ra-book-easy', 4, { slot: { features: definite } })).length
			).toBeGreaterThan(0);
			expect(
				codes(patched('cf-house-small', 3, { slot: { features: indefinite } })).length
			).toBeGreaterThan(0);
		});

		it('refuses a verb with a written fā‘il that is not third person singular', () => {
			const plural = { ...frameOf('rn-teacher').slots[0]!.features, number: 'plural' as const };
			expect(codes(patched('rn-teacher', 0, { slot: { features: plural } }))).toContain(
				'verb-agreement'
			);
		});
	});

	describe('picker behaviour', () => {
		it('swaps a whole card and never accepts a frame from another family', () => {
			expect(resolveFrameExample('clause', 'circumstance', 'hl-girl')?.translation).toBe(
				'Siswi itu datang sambil tersenyum.'
			);
			expect(resolveFrameExample('clause', 'circumstance', 'ex-came')).toBeUndefined();
			expect(resolveFrameExample('clause', 'because-sentence', 'cf-house-small')).toBeUndefined();
			expect(
				resolveFrameExample('clause', 'but-lesson', 'cp-book-small')?.spans[0]!.tokens[0]!.arabic
			).toBe('الْكِتَابُ');
		});

		it('shows every token of a feminine frame together, with the sandhi kasra only before ال', () => {
			const example = resolveFrameExample('clause', 'circumstance', 'hl-girl')!;
			const tokens = example.spans.flatMap((span) => span.tokens.map((token) => nfc(token.arabic)));
			expect(tokens).toEqual(['جَاءَتِ', 'الطَّالِبَةُ', 'مُبْتَسِمَةً'].map(nfc));
		});

		it('offers a different word at each changeable position and none where the token never changes', () => {
			expect(canEditFrameSlot('clause', 'because-sentence', 2)).toBe(false); // لِأَنَّ never changes
			expect(canEditFrameSlot('clause', 'because-sentence', 0)).toBe(true);
			expect(canEditFrameSlot('clause', 'but-font', 2)).toBe(false); // لَكِنَّ never changes
			expect(canEditFrameSlot('clause', 'but-lesson', 2)).toBe(false); // لَكِنَّهُ never changes
			expect(canEditFrameSlot('clause', 'if-nominal-result', 0)).toBe(false); // إِنْ never changes
			expect(canEditFrameSlot('clause', 'if-nominal-result', 2)).toBe(false); // فَأَنْتَ never changes
			expect(canEditFrameSlot('clause', 'if-nominal-result', 1)).toBe(true);
			expect(canEditFrameSlot('clause', 'because-of-noun', 2)).toBe(false); // بِسَبَبِ never changes
			expect(canEditFrameSlot('clause', 'number-tamyiz', 1)).toBe(true);
		});
	});
});
