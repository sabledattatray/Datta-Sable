# Five priority CMS articles — substantive work still OPEN

**14 December update:** the five bodies below and two unsupported case-study narratives have now been revised using exact title/hash guards. Seven assessments are recorded in `content/editorial/reviews/assessment.json`; browser title/canonical/indexability checks passed. The original issue descriptions below are retained as historical evidence. Full review of the other 124 catalog entries remains open.

These five active URLs returned HTTP 200 without noindex in the production snapshot. Their exported CMS bodies share long generic paragraphs across unrelated subjects. Exact paragraph evidence is in `02-content-quality-report.md`; published originals remain in an ignored local export and were not changed.

| Article slug | Specific review task | Required evidence / useful outcome |
|---|---|---|
| `edge-first-era-web-performance-2026` | Replace cross-topic generic passages with an actual regional-versus-edge decision example. Check database driver/runtime compatibility and source every API example. | Current Next.js version and provider-specific runtime documentation; measured latency only if an actual test protocol/result exists. |
| `agentic-shift-autonomous-intelligence-2026` | Explain a concrete read-only workflow, tool authorization, untrusted data boundaries and reviewable mutations; avoid implying an implemented enterprise deployment. | Actual example/tool schema or clearly labelled hypothetical walkthrough; current provider references. |
| `scaling-data-culture-enterprise` | Replace generic engine/index advice with a realistic, labelled governance pilot, ownership, reconciliation and acceptance criteria. | Distinguish an illustrative curriculum from a completed client engagement; source endorsement behavior. |
| `ai-driven-data-quality-2026` | Separate deterministic validation, model suggestions and human review; include a reproducible labelled example with false positives/negatives. | Fixture, rule definitions, expected results and limitations; no invented precision/recall benchmark. |
| `mastering-dax-patterns-2026` | Match title promises to actually explained patterns; provide a small table and hand-check totals, filter context and zero-denominator cases. | Actual model/test environment if claimed; clearly label unexecuted DAX and verify current function documentation. |

Each article currently has a pending full PRD rubric score. Estimated effort is not fabricated before factual review. These are agent/editorial tasks, not automatically owner-only tasks; owner assets are needed only for real experience, results or screenshots that cannot otherwise be substantiated.

`content/editorial/revisions.ts` has older proposed topic-specific revisions, but the current CMS title/hash does not match the guarded originals. Do not simply add the new hashes: that could overwrite a later edit, reintroduce outdated examples and change indexability through the current word-count heuristic. In particular, the older edge example uses `request.geo`, which must be checked against the project's Next.js version before reuse. Review and prepare an explicit article diff first; retain current URLs and seek the PRD-required approval for any broad indexing consequence.
