# Typography Baseline Audit (Pre-Transformation)

**Target:** `https://dattasable.com/` (`main` baseline `621a67b`)  
**Scope:** Mission 95 v2.0.0 Pre-Implementation Typography Baseline

## 1. Observed Baseline Typography
Prior to the Mission 95 `Syne` + `Kanit` transformation:
- **Primary Body Stack:** `SegoeUINum, Syne, sans-serif` at `13px` base body size.
- **Affected Public Routes Audited at Baseline:** `/`, `/links`, `/blog`, `/services`, `/portfolio`.
- **Theme Lock:** `DARK_THEME_ENABLED = false` in `components/ThemeProvider.tsx` (light theme locked by owner).
- **Monospace Stack:** Preserved system monospace stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) plus bundled `JetBrains Mono` WOFF2 assets for technical code blocks and identifiers.

## 2. Key Baseline Gaps Addressed by Mission 95 v2.0.0
1. **Body Font Modernization:** Replaced `SegoeUINum` body fallback with self-hosted `Kanit` (`300`, `400`, `500`, `600`, `700`) via `next/font/google`.
2. **Display Typography Hierarchy:** Standardized `h1`–`h6` and display elements on self-hosted `Syne` (`weight: "variable"`).
3. **Body Scale Balance:** Raised compact UI baseline from `13px` to `clamp(0.9375rem, 1.05vw, 1rem)` (`15px–16px`, `15.12px` at `1440px`) and long-form `.blog-content` editorial body to `18px` (`--text-body-md`, `1.75` line-height, `75ch` measure) without inflating compact dashboard/card/table UI.
4. **Zero External Runtime Font Requests:** Eliminated runtime Google Fonts dependency in favor of Next.js self-hosted `.woff2` assets.
