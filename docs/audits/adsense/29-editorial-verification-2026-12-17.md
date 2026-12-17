# Editorial and verification checkpoint — 17 December 2026

**NOT READY. The full PRD remains incomplete.** This supersedes older current editorial counts while preserving dated evidence. Branch: `audit/mission-adsense-approval`. No production deployment, main merge, CMS mutation or review request performed.

**Subsequent owner authorization:** The owner explicitly requested committing/pushing all completed changes and deploying them to Hostinger production. Technical merge/deployment is now authorized for this work; the initial statement above describes this checkpoint before execution. Capture the actual result separately, without treating deployment as completed AdSense/editorial acceptance.

## Four individually read and corrected guides

| Article | Correction and evidence | Exact-body rubric | Remaining limitation |
|---|---|---:|---|
| `keyboard-mastery-ctrl-shortcuts` | Removed misleading 26-shortcut completeness, universal app bindings, speed and injury-prevention promises; current Microsoft shortcut references checked | 58/100 — Priority editorial review | Repetition, limited worked examples; no timed productivity or app-by-app keyboard exercise |
| `mastering-marathi-typing-windows` | Qualified layout availability, blanket examination requirements, speed claims, Unicode/encoding and spelling/rendering assumptions; Microsoft input and Indic phonetic guidance checked | 59/100 — Priority editorial review | Native-language review, specific assessment notice and actual Windows setup not executed |
| `building-your-first-website-2025` | Corrected mandatory section template, Grid minimum sizing, hosting plan/runtime assumptions, accessibility guarantees and universal aria-label advice; GitHub Pages and MDN references checked | 61/100 — Priority editorial review | No full example project deployed; repeated sections remain |
| `dp-700-exam-questions-and-scenarios` | Explicitly unofficial practice; corrected exact-exam claims, OneLake default-role assumptions, cross-workspace shortcut location, label inheritance conditions, Direct Lake variants, retention timing and broadcast-join overclaims | 79/100 — Needs improvement | No Fabric tenant or Spark/T-SQL/KQL execution; not Microsoft-endorsed or an exam prediction |

The original dates and URLs remain unchanged. Title/summary corrections apply only to the known legacy titles. Known erroneous passages are corrected narrowly, and future unrelated prose is preserved. CMS originals are untouched. These are subjective PRD-rubric assessments of exact content hashes, not Google scores.

## Executed verification

- `npm run check`: TypeScript, ESLint, **341 tests pass**; source editorial audit: 100 records, zero structural errors, 81 advisory flags. Evidence: `output/adsense-dec17-final-check.log`.
- Three desktop/beginner guides: six mobile/desktop views pass at 360/1440px (`output/adsense-dec17-guides-browser.json`). DP-700: two more views pass (`output/adsense-dec17-dp700-browser.json`). All eight return HTTP 200 with one H1, no overflow, axe findings, page errors or advertising requests.
- Fresh npm and pnpm registry checks: **zero reported vulnerabilities** (`output/adsense-dec17-npm-security.json`, `output/adsense-dec17-pnpm-security.json`).
- Fresh generated assessment inventory: **20 exact rubric assessments / 111 pending** across the retained 131-record published catalogue. Of those assessed, nine remain below 65 and one is 79. No low score is disguised as complete remediation.
- Today's implementation: `52157f1` and **4394d02d61b469ce9f3651ddd8f178f3da85adc4**. New Linux CI requested on the audit branch; record its actual result before calling today's release gate verified. The previous implementation `419e043` passed run 49799101470.
- Preview restarted on port 3012 as a hidden background process, with a temporary local pool limit. An initial cold database readiness request timed out; this is retained as an operational limitation, not hidden by changing the health endpoint. No stored environment or production setting changed.

## Sources accessed on 17 December

- [Microsoft Windows shortcuts](https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows) and [Indic phonetic input](https://support.microsoft.com/en-gb/windows/hardware/input-devices/set-up-and-use-indic-phonetic-keyboards); older direct URLs failed, current official pages were found through search.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [MDN accessibility/HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML).
- [Official DP-700 objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700), [OneLake scopes](https://learn.microsoft.com/en-us/fabric/onelake/security/data-access-control-model), [Direct Lake behavior](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works), [Lakehouse endpoint cross-workspace analysis](https://learn.microsoft.com/en-us/fabric/data-warehouse/get-started-lakehouse-sql-endpoint), [dependency binding](https://learn.microsoft.com/en-us/fabric/cicd/cross-workspace-dependency-binding), [information protection](https://learn.microsoft.com/en-us/fabric/governance/information-protection), [Kusto retention](https://learn.microsoft.com/en-us/kusto/management/retention-policy), [Query Insights](https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights).

## Remaining work and approvals

Remaining factual/rubric work for 111 records and substantive editing of nine priority guides is implementation work, not a request for owner approval. Existing performance/account limitations and the unverified ads.txt account discrepancy remain open. Original dates, client evidence, experiments and credentials require authentic owner input where unavailable.

The prior category evidence score **63/100 is a dated 16 December checkpoint**, not a new completion percentage. It does not close editorial acceptance. Current Linux verification will be recorded separately; no readiness score is inflated just because four more articles were assessed.

Approval boundaries remain in `27-current-readiness-and-approvals.md`: merge/deploy an exact verified revision, any individually proposed destructive content/indexability change, material legal/CMP change, advertising enablement and separate owner-controlled AdSense review. Report 28's deployment revision is historical until explicitly updated to today's tested implementation. Nothing is automatically deployed or submitted.

Planning estimate communicated to the owner: **25–40 focused working hours / approximately 3–5 working days**, dependent on findings and owner evidence. This is an estimate, not a measured duration or guaranteed 22 December completion.
