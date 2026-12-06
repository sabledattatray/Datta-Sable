# Script catalog

Run commands from the repository root. Existing filenames remain stable because package scripts, CI, tests, and operational guides reference them.

| Category | Entry points and examples |
| --- | --- |
| Development and builds | `ensure-prisma-client.cjs`, `package-standalone.mjs`; normally use package scripts |
| Dependency controls | `check-dependency-floors.cjs` / `pnpm run audit:dependency-floors` |
| Research | `run-engineering-experiments.mjs` |
| Brand assets | `generate-brand-assets.mjs`; see the brand documentation |
| Browser verification | `quality-browser.cjs`, `mission95-browser.cjs`, `phase2-browser.cjs`, `portfolio-browser.cjs` |
| Route and performance evidence | `phase2-crawl.mjs`, `phase2-lighthouse.mjs`, `audit-*.mjs`, `audit-*.ts` |
| Isolated connected verification | `seed-isolated-staging.cjs`, `connected-staging.cjs`, `check-isolated-restore.cjs` |
| Deployment checks | `production-smoke.mjs`, `verify-live-deployment.ts`, `verify-subdomain-deployment.mjs` |
| Content and publishing operations | `publish-*`, `seed-*`, `sync-*`, `import-*`, `update-*`, and remediation scripts; inspect the individual script before use |
| Historical resume editing | `../resume-system/scripts/archive/`; these retain machine-specific source assumptions |

Names alone do not establish safety: operational scripts can write to databases, publish content, or contact providers. Use the isolated release runbook for synthetic verification. Do not execute every script as a setup step.

See [package.json](../package.json) for supported routine commands, [the documentation index](../docs/README.md), [brand assets](../docs/design/BRAND-ASSETS.md), and [isolated verification](../docs/testing/ISOLATED-RELEASE-RUNBOOK.md).
