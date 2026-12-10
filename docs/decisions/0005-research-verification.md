# ADR-005 — Research-verified content without mandatory teacher sign-off for ordinary MSA

**17 November 2026 · Owner direction accepted for ordinary, non-religious Arabic learning.**
Scope: ordinary MSA vocabulary and future sourced grammar lessons; this ADR narrows the human-approval requirement of ADR-004 D-7/D-9. It does not retroactively approve existing drafts.

## Decision

- `draft` remains available in the public learning build under ADR-004 D-8/D-9, with visible uncertainty.
- `research_verified` means **every substantive claim displayed as verified** was checked against a precise, relevant entry or grammar chapter, with a date, scope, outcome and conflict notes. Evidence must be claim-specific. A course homepage, keyword match, or a model-generated explanation is not sufficient.
- Research verification is **not** `human_approved`. An Arabic teacher can provide an optional extra review of ordinary MSA text; approval is never fabricated. If a source is ambiguous or sources conflict, leave the claim as draft and state why.
- Qur'an, shalat/adhkar, religious variants, recitation/audio pronunciation, reuse permissions and regulatory tashih remain under existing specialist gates (ADR-004). An open grammar book does not validate recitation.
- Separate validation of **lexical fields**, **grammar rules**, **example sentences** and **pedagogical effectiveness**. A dictionary entry confirming a noun or its plural does not validate a newly authored sentence.
- Our own Indonesian explanations and examples stay original CC BY-SA 4.0 text. Using a source as evidence does not give us permission to copy protected prose, activities, images or audio.

## Pilot implementation

Five existing MSA entries have partial research audits in `src/lib/content/msa-research.ts` with claim-level references and explicit source sections. No item is promoted to fully `research_verified` because not every displayed field, sense, register or original example has been checked.

The gate `validateResearchAudit` rejects non-specific URLs, missing evidence and unresolved conflicts; `isPublishableVocab` permits a non-religious MSA entry through the research path **only when the full coverage gate passes**. Validating metadata mechanically cannot prove the page actually supports each claim: research checking remains a distinct editorial task. The UI shows partial evidence without claiming that the whole entry is approved.

## Amendment: independent witnesses (LM-02, 1 December 2026)

`research_verified` now also needs **at least two independent upstream sources per displayed field**, each with a supporting claim (`independentWitnesses` and `validateResearchAudit` in `src/lib/domain/research/evidence.ts`). The upstream is the host of the claim URL, except that **kaikki.org and every Wiktionary host count as one upstream**: Kaikki is an extract of Wiktionary, so a Kaikki page and a Wiktionary page are one witness, not two. Two pages on one host (for example two Wiktionary entries) also count once. Claims that conflict or were not found are never witnesses. The rule is deliberately conservative; an added witness from another host is the only way to satisfy it. No entry is promoted by this change, and the five pilot audits stay `partial`.

The same change adds `src/lib/domain/vocabulary/morphology.ts`. Plural classification (jamak mudzakkar sālim, jamak muannath sālim, jamak taksir) and the formation label (`loanword`, `compound`, `derived`) are shown only when the audit has a specific, supporting claim for that field. Otherwise the result is `unclassified`, as it is for a pair that fits no rule (suppletion such as نِسَاء beside اِمْرَأَة, a skeleton too thin to compare, or an ending such as ـَات that a form rule cannot tell from a broken plural). The classifier never creates a plural, root or origin, and `validateVocab` rejects a stored plural kind that contradicts the form, a loanword with a forced root, and a compound that is a single word.

## Application: MSA claim audit (LM-02, 4 December 2026)

All 223 MSA entries were audited against English Wiktionary and Wikidata Lexemes, then re-checked by an independent model pass; a third pass tried to refute each promotion. 54 entries were `research_verified` on 4 December; a second round on 8 December added a second meaning witness from Lane's Lexicon or the Arabic Academy of Cairo dictionary, and 117 entries are now `research_verified`, 103 stay partial and 3 have no supported claim. These are model checks under this ADR, not teacher approval. Details: [MSA claim audit](../research/2026-12-04-msa-claim-audit.md).

Witness rules used in the 8 December round: Lane's Lexicon (classical, CC BY-SA 3.0 US) and al-Mu‘jam al-Wasīṭ of the Arabic Academy of Cairo (modern; copyright status unknown, used as evidence only) may serve as the second meaning witness. A sense that Lane marks as tropical does not count, nor does a sense under a specialist field label or one known only through a phrase. Every comma-separated part of the Indonesian gloss needs two upstreams that ship a claim (enforced by `msa-claim-audits.spec.ts`). A claim from a source of unclear status states only which gloss part the source records; it does not translate the definition.

KB-03 (10 December 2026, thematic vocabulary) widened the use of the same two sources to the `arabic`, `plural` and `feminine` fields and added a **register witness rule**: register (ordinary MSA, not colloquial, dialectal, classical-only or archaic) is witnessed by Wiktionary (no such label on the sense) and by an **unlabelled entry for the same sense in al-Mu‘jam al-Wasīṭ**, a general dictionary of contemporary standard Arabic that labels colloquial, loanword, specialist and archaic entries. Lane cannot witness register. Both witnesses observe the absence of a label, and al-Wasīṭ also holds classical vocabulary, so this is an assumption that awaits the end-to-end ustadz review. In KB-03 the Wikidata register claim was not collected, so all 50 promotions depend on this rule; without it none would be `research_verified`. A Wasīṭ headword block that lacks the relevant sense is no register witness (قَلْب was demoted for that reason). See [the KB-03 audit](../research/2026-12-10-msa-thematic-vocabulary-audit.md).

## Source usage / licensing

- Five checked lexemes: [Wiktionary Arabic entries](https://en.wiktionary.org/wiki/Wiktionary:Copyrights), CC BY-SA 4.0 / GFDL, used to cross-check lexical facts, not as copied prose; author/entry link, source section and date are stored on each claim.
- [LibreTexts Introduction to Arabic II · grammar](<https://human.libretexts.org/Bookshelves/Languages/Arabic/Introduction_to_Arabic_II_(Hanaa_Alkassas_Layla_Bahar_Al-Aloom_and_Samira_Murtada)/01:_Myself_and_My_Family/1.06:_Grammar_(1)>), licensed CC BY 4.0: suitable basis for independently authored lessons about the definite article, nisbah, and interrogatives.
- [Madinah Arabic grammar](https://madinaharabic.com/free-content/grammar) and [Al Jazeera Arabic](https://learning.aljazeera.net/en/pages/about-us) are reference-only because free access does not supply reuse permission. Never copy their examples or exercises.
- Avoid LibreTexts chapters that mirror MSU publications with a conflicting CC BY-NC licence until the original authors' grant is clarified.

## Important limitation

The five pilot audits are intentionally incomplete. An evidence record asserts what was checked, but does not prove that the researcher read the right sense or verified the complete published example. Promote only after independent claim-level review and conflict resolution.

## Extension sequence

1. Audit every field for the five pilot lemmas including original examples and register, noting independent corroboration and conflicting variants.
2. Extend to the remaining 152 MSA starters, prioritising the most used words and those used to compose sentences in the curriculum.
3. Add lesson-rule provenance and original examples for new pages, with tests covering exceptions and agreement rather than only a bibliography.
4. Cross-check sample texts against corpus attestation and test them on target learners. Human listening remains mandatory for any claim about pronunciation.

**Not a claim of full linguistic validation**: a green CI only checks recorded evidence structure and application behaviour.
