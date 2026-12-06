# Dependency audit

Installed framework version was read with node -p require('next/package.json').version: 15.5.29. Package scripts include typecheck, lint, test, audit:editorial, build and browser/discovery checks. CI uses pnpm-lock.yaml. package-lock.json also exists; standardize lockfile ownership deliberately rather than deleting one during this feature.

No package was added or upgraded. The installed node_modules/next/dist/docs directory requested by AGENTS.md is missing. Consulted the official Next.js 15 page convention documentation: https://nextjs.org/docs/15/app/api-reference/file-conventions/page (Promise-based params/searchParams). Existing server/client boundaries were followed.

The previous 6 December report records no known production vulnerabilities at its audit time. That is historical evidence; a new remote advisory scan is required before release. Avoid inferring security from semver ranges.

Fresh check: pnpm audit --prod --audit-level=high completed on 6 December 2026 using the public npm advisory service: no known vulnerabilities found. Log: output/mission95-dependency-audit-network.log. The sandbox-only attempt could not access the registry; the permitted network execution succeeded. This does not prove absence of unknown vulnerabilities.
