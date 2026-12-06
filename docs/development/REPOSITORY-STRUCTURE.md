# Repository structure and conventions

## Application source

Keep Next.js routes, layouts, metadata, and API handlers in `app/`. Shared UI belongs in `components/`; shared application utilities belong in `lib/`. Client state belongs in `store/`. Preserve existing import aliases and route paths when organizing documentation or assets.

Use `content/` for repository-backed publishing, `data/` for structured content and reproducible fixtures, `prisma/` for database definitions, and `tests/` for regression suites. `scripts/` contains operational entry points; its catalog describes their roles. The separate `resume-system/` owns resume tooling and its historical editing scripts.

## Files that belong at the root

Keep the README, agent instructions, package manifests, lockfiles, and framework/tool configuration at the root. Hidden folders such as `.github/` and `.hostinger/` retain their tool-defined locations. Both package lockfiles are intentionally retained because dependency checks cover both graphs.

## Documentation

- `docs/requirements/`: additional product briefs and supplied requirements. The preserved Mission 95 documents keep their established top-level documentation paths.
- `docs/development/`: repository conventions and contributor workflows.
- `docs/operations/`: setup and operational procedures.
- `docs/admin/`: administrative workspace guidance.
- `docs/profile/`: profile and resume source copy.
- `docs/archive/2026/`: dated historical project reports.
- `docs/archive/readme/`: previous README assessments.
- Existing audit, testing, SEO, architecture, design, commerce, and portfolio folders remain grouped by subject.

Update relative links and executable references whenever a document moves. Preserve historical evidence and label it rather than silently treating old results as current.

## Public assets and local artifacts

Only browser-public files belong in `public/`. Documentation artwork belongs in `docs/assets/`. Credentials, private resume sources, and paid import files must not be moved into public assets. Existing private storage and packaging controls retain their established paths.

`node_modules/`, `.pnpm-store/`, `.next*/`, `output/`, `tmp/`, and debug logs are machine-local or generated artifacts. Ignore them rather than adding them to commits. Removing a cache from Git tracking does not delete the local cache. Historical temporary previews may remain on disk for review.

Do not bulk-delete build folders while a development or verification server may be using them. Local environment files and credentials stay in place and out of Git.
