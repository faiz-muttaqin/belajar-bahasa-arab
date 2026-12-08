/**
 * Regenerates the register in docs/data/oer-claim-audit.md from the content modules.
 * Run: bun scripts/gen-oer-claim-audit.ts (then prettier --write on the document).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { buildOerClaimAudit, renderAuditRegister } from '#lib/content/oer-claim-audit.js';

const path = 'docs/data/oer-claim-audit.md';
const BEGIN = '<!-- oer-claim-audit:begin -->';
const END = '<!-- oer-claim-audit:end -->';
const text = readFileSync(path, 'utf8');
const start = text.indexOf(BEGIN);
const stop = text.indexOf(END);
if (start < 0 || stop < start) throw new Error(`${path}: markers missing`);
const register = renderAuditRegister(buildOerClaimAudit());
writeFileSync(path, `${text.slice(0, start + BEGIN.length)}\n${register}\n${text.slice(stop)}`);
console.log('register regenerated');
