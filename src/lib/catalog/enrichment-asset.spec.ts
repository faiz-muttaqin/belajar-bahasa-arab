import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ENRICHMENT_REVISION, isVerbEnrichment } from '#lib/domain/sharaf/enrichment.js';

describe('published verb enrichment asset', () => {
	it('matches its cache revision and remains usable by the reader', () => {
		const bytes = readFileSync('static/data/verbs-enrich-v1.json');
		expect(createHash('sha256').update(bytes).digest('hex')).toBe(ENRICHMENT_REVISION);
		expect(isVerbEnrichment(JSON.parse(bytes.toString('utf8')))).toBe(true);
	});
});
