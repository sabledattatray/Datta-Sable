# System architecture

Retain Next.js App Router, React, NextAuth, Prisma/PostgreSQL and the existing deployment pipeline. Public article helpers merge authoritative publication state with source fallback; new topic pages reuse the published summary helper; search reuses the full published article helper. No drafts or private records are queried for public discovery.

New server components render editorial pages using EngineeringPage. The only new client calculation module is WeightedKpiLab; it executes fixed arithmetic locally with validated counts, no arbitrary code or file upload. Search uses a GET form with shareable query URLs and server rendering; query combinations are noindex.

Research and topic content are repository-backed for this increment. No parallel CMS, database table, external repository change or production migration was introduced. CMS research authoring and product metadata ingestion remain future work.
