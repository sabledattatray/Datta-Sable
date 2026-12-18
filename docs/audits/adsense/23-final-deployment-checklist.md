# Final Deployment & Rollback Checklist (Phase 4)

**Historical checklist — superseded on 16 December by [the current deployment proposal](28-deployment-approval-proposal.md). Do not follow the direct-main-push instruction or hard-coded rollback revision/build below. They are retained as historical evidence only. Current AGENTS.md prohibits direct pushes to main.**

Date: 2026-12-14 | Branch: `audit/mission-adsense-approval` -> Target: `main` (Hostinger Auto-Deploy)  
**Status: AWAITING EXPLICIT OWNER APPROVAL TO MERGE & DEPLOY.**

---

## Pre-Deployment Verification (Completed on `audit/mission-adsense-approval`)

- [x] `next.config.ts` broken/unrelated redirects removed (`/blog/video-sql-tuning-live` -> `404` target eliminated; all `8` rewritten articles restored to canonical HTTP 200 paths).
- [x] Automated redirect regression test added in `tests/adsense-readiness.test.mjs`.
- [x] Phase 4 claim cleanup applied in `lib/editorial-content.ts` (preserving CMS originals and hash guards).
- [x] `pnpm run check` (`tsc --noEmit`, `eslint .`, `pnpm test`, `audit:editorial`) passed post-final edit.
- [x] `pnpm run build` (`282/282` static pages, `check-dependency-floors.cjs`, resume packaging guard) passed post-final edit.
- [x] `NEXT_PUBLIC_ADSENSE_ENABLED` remains disabled (`false` / unset) by default.

## Owner-Gated Deployment Steps

1. [ ] Owner reviews `20-phase4-blocker-resolution-report.md`, `21-merge-noindex-owner-decisions.md`, and `22-owner-evidence-requirements.md`.
2. [ ] Owner approves merging `audit/mission-adsense-approval` into `main` and deploying to Hostinger.
3. [ ] Merge `audit/mission-adsense-approval` -> `main` and push to `origin/main` (triggers Hostinger build on Node.js 22.x).
4. [ ] Confirm Hostinger build `state: completed` and `✓ Lockfile passes supply-chain policies`.

## Post-Deployment Live Verification (Run Immediately After Hostinger Restarts)

- [ ] `https://dattasable.com/blog/video-sql-tuning-live` -> **HTTP 200** (no longer 308 -> 404)
- [ ] `https://dattasable.com/blog/self-healing-etl-pipelines` -> **HTTP 200** with self-canonical
- [ ] `https://dattasable.com/blog/gartner-magic-quadrant-2026-bi` -> **HTTP 200** with self-canonical
- [ ] `https://dattasable.com/ads.txt`, `/robots.txt`, `/sitemap.xml`, `/privacy`, `/trust`, `/tools/open-mis` -> **HTTP 200**
- [ ] Confirm `0` `googlesyndication` script tags rendered while `NEXT_PUBLIC_ADSENSE_ENABLED` is off.

## Rollback Plan

If any live regression occurs after merging `audit/mission-adsense-approval` -> `main`:
1. Run `git revert -m 1 <merge-commit-sha>` on `main` and push `origin/main` (reverts back to `38e5110` cleanly via Hostinger auto-deploy in ~3.5 minutes), OR switch Hostinger's active version back to build `01a272f7-c67a-7dd2-9f85-1dae584c490f` in hPanel.
