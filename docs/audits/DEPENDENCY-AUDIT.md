# Dependency vulnerability remediation — 6 December 2026

The Hostinger report listed 18 findings across undici 6.29.1/7.30.2 and minimatch 11.0.9. The pnpm deployment lock now resolves undici 6.29.2 and 7.30.5, and minimatch 11.0.10. Version-scoped overrides preserve the undici major-version APIs and legacy minimatch 3 consumers. Both npm and pnpm constraints include compatible patched minimums.

The stale npm lockfile also contained older Next.js, DOMPurify, cross-spawn and transitive glob/minimatch resolutions. It was refreshed independently with npm audit fix in an isolated directory. Next.js now has a minimum 15.5.29 constraint, DOMPurify 3.5.0 and cross-spawn 7.1.1. The deployed pnpm versions of those packages were already safe and remain in their existing major lines.

## Executed checks

- pnpm 11 frozen install succeeded and passed supply-chain verification (896 entries).
- pnpm audit: info 0, low 0, moderate 0, high 0, critical 0.
- npm audit: total 0 vulnerabilities across all severities.
- npm test with patched dependencies: 294 passed, 0 failed.
- scripts/check-dependency-floors.cjs rejects known vulnerable versions in both lockfiles, including stale alternate npm resolutions.

Raw evidence: output/mission95-phase2/pnpm-audit-final.json, npm-audit-final.json, security-frozen-install.log and security-regressions.log. Audit results are time-bound; they do not prove absence of unknown vulnerabilities or audit the hosting provider's bundled Node.js implementation.

## Prevention

The security workflow now runs daily, on relevant pushes/PRs and by manual dispatch. It checks the dependency floors and audits both lockfiles at low severity or above. The production build command also runs the floor guard, so Hostinger rejects a build that reintroduces these known vulnerable versions. Dependabot is configured for daily npm ecosystem update PRs and weekly GitHub Actions updates. A newly discovered advisory or a reverted unsafe lockfile fails checks; fixes still require review and deployment. Hostinger's periodic scan can lag the deployed lockfile, so the deployed build and fresh scan must be distinguished. Future vulnerabilities cannot be guaranteed never to occur.

Sources: [undici security release](https://github.com/nodejs/undici/releases/tag/v7.30.4), [minimatch patched release](https://github.com/isaacs/minimatch/releases/tag/v11.0.10).
