<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/datta-sable-logo-dark.svg">
  <img src="public/brand/datta-sable-logo-light.svg" alt="Datta Sable — Data / Design / Engineering" width="420">
</picture>

# Data, design, and engineering

An independent platform for business intelligence consulting, reproducible research, engineering tools, and technical learning.

[Website](https://dattasable.com/) · [Research](https://dattasable.com/research) · [Engineering products](https://dattasable.com/products/engineering) · [Labs](https://dattasable.com/labs) · [Start a project](https://dattasable.com/contact)

[![Quality gates](https://github.com/sabledattatray/Datta-Sable/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sabledattatray/Datta-Sable/actions/workflows/ci.yml)
[![Dependency audits](https://github.com/sabledattatray/Datta-Sable/actions/workflows/security-audit.yml/badge.svg?branch=main)](https://github.com/sabledattatray/Datta-Sable/actions/workflows/security-audit.yml)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/home/hero-architecture-hd-dark.webp">
  <img src="public/images/home/hero-architecture-hd.webp" alt="Datta Sable — End-to-end data engineering, lakehouse, semantic modeling, and BI analytics architecture" width="760">
</picture>

</div>

## What this project does

[dattasable.com](https://dattasable.com/) brings consulting, technical publishing, research, and digital products into one Next.js application. The public website sits alongside an authenticated CMS, account workflows, and commerce integrations.

| Area | Experience |
| --- | --- |
| **Research** | Three reproducible studies covering weighted KPIs, SQL join aggregation, and sampling pitfalls, with downloadable fixtures. |
| **Knowledge** | Eleven topic-specific learning paths with prerequisites, exercises, references, and next steps. |
| **Engineering tools** | Interactive KPI, planning, analytics, and diagramming experiences. Public dashboard demonstrations use synthetic data. |
| **Products and open source** | Product discovery, source-linked evidence, and technology/category filters. |
| **Publishing and search** | Repository articles combined with published CMS content, public search, filters, and pagination. |
| **Consulting and commerce** | Project inquiries, services, digital products, account access, and protected download workflows. |
| **Shared interface & brand** | Responsive floating navigation, Light (`#fcfcfc` / `#076d67`) and Dark (`#0d0d12` / `#5ed9cb`) themes, native **Syne** brand lockup, and the **D + Rising Analytics** vector mark across header, footer, OG cards, and favicons. |

External applications such as [Fabric](https://fabric.dattasable.com/), [Excel](https://excel.dattasable.com/), and [DataVerity](https://dataverity.dattasable.com/) have independent repositories or deployment configurations. This repository contains their presentation within the main website.

## Architecture

```mermaid
flowchart LR
    Browser[Browser] --> App[Next.js App Router]
    Content[Repository content and research fixtures] --> App
    App --> DB[Prisma / PostgreSQL]
    App --> Providers[Payment, email, and storage integrations]
    App --> Private[Protected download handlers]
```

| Layer | Technologies |
| --- | --- |
| Application | Next.js 15.5, React 19, TypeScript |
| Interface & brand | Tailwind CSS 4, CSS Modules, Radix UI, Framer Motion, Syne & Inter |
| Data and accounts | PostgreSQL, Prisma 5, NextAuth |
| Interactive experiences | ECharts, Zustand, Mermaid |
| Publishing and integrations | Tiptap, Razorpay, Nodemailer, Sharp |
| Quality | Node test runner, ESLint, Playwright/axe verification, GitHub Actions |
| Hosting | Hostinger Node.js application with `main`-branch Git integration |

Exact dependency ranges are maintained in [package.json](package.json); resolved versions are recorded in the lockfiles.

## Local development

Use **Node.js 22**, **pnpm 11**, and a dedicated development PostgreSQL database to match the documented CI setup.

```bash
git clone https://github.com/sabledattatray/Datta-Sable.git
cd Datta-Sable
pnpm install --frozen-lockfile
```

Create a local `.env` file with development values:

```dotenv
NEXT_PUBLIC_SITE_URL="http://localhost:3012"
NEXTAUTH_URL="http://localhost:3012"
NEXTAUTH_SECRET="replace-with-a-generated-development-secret"
DATABASE_URL="postgresql://user:password@localhost:5432/dattasable_dev?schema=public"
AI_PUBLISHING_DISABLED="true"
```

Keep secrets out of Git. Payment, email, and storage features require their corresponding environment configuration; the minimal example above does not enable those providers. Use test credentials for integration development.

Generate the database client and apply the committed migrations to your dedicated development database:

```bash
pnpm exec prisma generate
pnpm exec prisma migrate deploy
pnpm run dev -- --port 3012
```

Open [localhost:3012](http://localhost:3012/). Do not point local migration, seed, or verification scripts at the production database.

### CMS content troubleshooting

The blog combines repository articles with published CMS records. If local results contain only repository content, check database connectivity and the database result from `/api/health`. A restricted network can prevent CMS queries even when credentials are valid. A reduced fallback catalog does not mean published articles were deleted.

## Quality checks

```bash
pnpm run check                     # Types, lint, regression tests, editorial structure
pnpm run audit:dependency-floors   # Reject known vulnerable dependency versions
pnpm audit --audit-level=low       # Audit the pnpm dependency graph
npm audit --audit-level=low        # Audit the committed npm lockfile
```

Browser and connected verification need additional tooling and isolated fixtures. Follow the [CI workflow](.github/workflows/ci.yml) and [isolated release runbook](docs/testing/ISOLATED-RELEASE-RUNBOOK.md) for those checks.

### Recorded verification — 7 December 2026 (Mission 100)

| Check | Recorded result |
| --- | --- |
| Regression suite | 303 passed; zero failed (`node --test tests/*.test.mjs`, 41 files / 306 declarations) |
| Source & schema checks | TypeScript passed (`tsc --noEmit`); ESLint zero errors and 11 warnings; `prisma validate` & `prisma migrate status` passed (61 models, 38 indexes) |
| Repository & release baseline (`c20e5e2`) | 1,673 tracked files; 64 API routes; 161 app pages (36 admin); Hostinger build `01a24cc7` live (`https://dattasable.com/`) |
| Open CI browser gate (`47690169648`) | Linux CI unit tests passed (303/303), but `quality-browser.cjs` flagged 18 views across `/project-planner` and `/services/*` for remediation |
| Windows production build | Passed; 264 generated pages |
| Cross-browser review | 220 unique viewport/theme views; zero unresolved failures |
| Isolated Linux CI | Build, standalone packaging, connected workflows, and database restore passed |
| Research Lighthouse audit | SEO 100, accessibility 100, median mobile performance 90 |
| Dependency review | npm, pnpm, and post-deployment Hostinger scans reported zero known vulnerabilities |
| Live release checks | Representative routes, health endpoint, ten CMS articles, Open Graph image, and matching brand assets passed |

These are dated observations, not permanent guarantees. Laboratory audits do not establish search rankings, field Core Web Vitals, legal compliance, or complete accessibility. Provider email/payment delivery, manual assistive-technology review, and full editorial correctness remain separate acceptance work.

The original Mission 95+ program recorded **68/100 verified acceptance points** ([scorecard](docs/audits/VERIFIED-ACCEPTANCE-SCORECARD.md)). Mission 100 Phases 1–8 raised the verified internal engineering scorecard to **84/100** ([Mission 100 scorecard](docs/mission-100/MISSION-100-FINAL-SCORECARD.md)); items requiring live production telemetry or external audits remain explicitly unscored.

## Build and deployment

The default build produces standalone output for Linux hosting. Its build pipeline checks dependency floors and audits private resume tracing. Hostinger is the production host; `vercel.json` explicitly disables Vercel Git deployments for all branches so the connected Vercel integration does not launch a second deployment pipeline.

```bash
pnpm run build
node scripts/package-standalone.mjs
```

Use the [release runbook](docs/testing/ISOLATED-RELEASE-RUNBOOK.md) for package layout and runtime verification. Production currently deploys through Hostinger's existing integration with `main`; environment values are configured in hosting, not committed to this repository.

For local Windows verification without standalone symlink privileges, use the standard server output in a separate PowerShell terminal:

```powershell
$env:NEXT_BUILD_OUTPUT = 'server'
$env:NEXT_BUILD_DIR = '.next-quality-review'
pnpm run build
pnpm run start -- --port 3100
```

This separate build directory avoids overwriting an active development build. The Windows server check does not replace Linux standalone verification.

## Repository map

```text
app/           Public pages, research, knowledge, accounts, CMS, and API routes
components/    Shared interface, navigation, charts, and interactive tools
content/       Repository-backed articles and editorial content
data/          Learning paths, research fixtures, and shared brand geometry
lib/           Authentication, persistence, search, commerce, and runtime utilities
prisma/        Database schema and migration history
public/        Public assets, fonts, brand exports, and icons
scripts/       Builds, security checks, packaging, and verification tooling
tests/         Automated regression suites
store/         Shared client-side state
resume-system/ Resume generation, validation, and publication tooling
vendor/        Pinned third-party distribution archives
docs/          Indexed requirements, audits, operations, and historical reports
```

## Security and content boundaries

- Dependency floors run during builds; scheduled audits and Dependabot help surface new advisories.
- Public search excludes private and unpublished destinations.
- Packaging checks protect private resume and paid ebook source assets.
- Optional analytics follow consent controls; operational account behavior is documented separately.
- Research fixtures are synthetic and make narrow, reproducible claims. Historical screenshots and externally published product claims are identified in the evidence records.

Do not post credentials, private downloads, customer records, or exploit details in public issues. Contact [info@dattasable.com](mailto:info@dattasable.com) privately for sensitive reports.

## Repository organization

Start with the [documentation index](docs/README.md) and [repository conventions](docs/development/REPOSITORY-STRUCTURE.md). Operational guides live in `docs/operations/`, admin guides in `docs/admin/`, additional briefs in `docs/requirements/`, and historical reports in `docs/archive/`. Profile source documents live in `docs/profile/`; reusable LinkedIn artwork lives in `docs/assets/linkedin/`.

Generated builds, package caches, temporary previews, logs, and verification output stay local and are ignored by Git. Application routes and framework configuration remain in their established locations. See the [script catalog](scripts/README.md) before running operational commands.

## Project documentation

| Document | Purpose |
| --- | --- |
| [Mission 100 audit](docs/mission-100/MISSION-100-ENGINEERING-AUDIT.md) | Phase Zero engineering assessment and reconciled metrics |
| [Mission 100 scorecard](docs/mission-100/MISSION-100-FINAL-SCORECARD.md) | Evidence-backed internal engineering scorecard (84/100) |
| [Third-party notices](docs/mission-100/THIRD-PARTY-NOTICES.md) | SPDX license inventory for direct & vendored dependencies |
| [Mission 95+ PRD](docs/MISSION-95-PRD.md) | Preserved original requirements |
| [Phase II request](docs/MISSION-95-PHASE-II.md) | Completion and verification requirements |
| [Implementation roadmap](docs/IMPLEMENTATION-ROADMAP.md) | Delivery approach and remaining work |
| [Requirements matrix](docs/REQUIREMENTS-TRACEABILITY-MATRIX.md) | Section-level implementation tracking |
| [Release readiness](docs/RELEASE-READINESS-REPORT.md) | Pre-release verification snapshot and limits |
| [Test results](docs/testing/TEST-RESULTS.md) | Executed checks and evidence |
| [Dependency audit](docs/audits/DEPENDENCY-AUDIT.md) | Patches and preventive controls |
| [Brand assets](docs/design/BRAND-ASSETS.md) | Shared artwork, exports, and regeneration |

Some reports are snapshots from before the final deployment; consult their stated scope and date rather than treating every status as a live monitor.

## Ownership and contact

Maintained by **Datta Sable**.

[Website](https://dattasable.com/) · [Project inquiries](https://dattasable.com/contact) · [LinkedIn](https://linkedin.com/in/dattasable) · [Email](mailto:info@dattasable.com)

Copyright © 2026 Datta Sable. All rights reserved. Public repository access does not grant a license to reuse the application, content, or branding. Third-party components retain their respective licenses.
