# Technical debt

| Priority | Finding | Next acceptance check |
|---|---|---|
| P0 | Upload endpoint pretended to queue work; corrected to explicit unavailable | Regression confirms 503 and no body parsing |
| P1 | Existing content includes editorial age/source flags | Owner review of each flagged claim and revision history |
| P1 | Connected CMS, transactional mail and payments need staging verification | Isolated test accounts; no real customer messages or purchases |
| P1 | Production standalone output needs Linux verification | Existing CI build and rollback artifact |
| P1 | New topic paths need editorial expansion | Distinct worked examples and reviewed advanced resources |
| P2 | Search covers summaries and curated destinations | Exhaustive product coverage and manual relevance review |
| P2 | Repository metadata is historical | Authorized read-only source refresh; no invented license or release state |
| P2 | Existing lint warnings | Reduce module by module without suppression |
| P2 | i18n behavior not fully traced | Language, route, canonical and reciprocal hreflang review |

No unresolved item is considered complete solely because a page exists.
