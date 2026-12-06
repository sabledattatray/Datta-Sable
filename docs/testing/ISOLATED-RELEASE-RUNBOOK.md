# Isolated release verification and rollback

The branch workflow runs on Ubuntu with Node 22, pnpm 11 and an ephemeral PostgreSQL 16 service. It uses only synthetic credentials and a quality database. Local Windows uses Node 24; the installed WSL distribution cannot attach its missing ext4.vhdx and Docker has no running engine. Linux results must come from the linked CI run, never from the Windows build.

## Executed workflow

The workflow generates Prisma, pushes the schema only to the ephemeral quality database, seeds two synthetic users, checks types/lint/tests/editorial structure, builds, packages standalone output, starts the package, runs browser/discovery checks and tests connected HTTP flows. It then dumps the quality database into a separate quality_restore database using the matching client tools inside the PostgreSQL service container, and compares user, article and inquiry counts. This is a scoped restore exercise, not production disaster-recovery certification.

Scripts: scripts/seed-isolated-staging.cjs, scripts/package-standalone.mjs, scripts/connected-staging.cjs and .github/workflows/ci.yml. The staging scripts reject remote database hosts and external email/payment secrets.

## Packaging and rollback

Run the packaging script after a successful server build. It copies generated static/public files and rejects private resume, paid ebook source and environment files in the package. Start the resulting standalone/server.js with the deployment port and hostname. No deployment was executed in this chat.

The pre-change source baseline is 87b44a9670094b00ad5834bb76429c2ec19fa54c. The first pushed implementation is 8b8e482. A production rollback would select a previously verified immutable deployment artifact, restore its environment through the deployment platform and verify health/public routes before switching traffic. No destructive reset or database restore against production is authorized or required by these source changes.

No production schema migration, DNS change, customer mutation, purchase, campaign send or notification delivery is part of this verification. Provider delivery, payment reconciliation and real backup retention remain separate operating gates.
