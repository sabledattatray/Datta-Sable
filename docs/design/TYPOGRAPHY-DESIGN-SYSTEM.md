# Typography Design System — Syne + Kanit (Mission 95 v2.0.0)

## Font Architecture
- **Display & Headings (`--font-display`):** `Syne` (`next/font/google`, `weight: "variable"`, `display: "swap"`, self-hosted WOFF2: `34.56 KB`)
- **Body & Interface (`--font-body`):** `Kanit` (`next/font/google`, weights `300, 400, 500, 600, 700`, `display: "swap"`, self-hosted WOFF2: `~10.5 KB` per weight) with script-specific multilingual fallbacks (`'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', sans-serif`)
- **Technical Code (`--font-mono`):** Preserved system monospace stack + self-hosted `JetBrains Mono` (`400`, `600`, loaded only on technical code routes such as `/blog/dp-600-study-guide-2026`)
- **Removed Redundant Declarations:** Legacy `Inter` and duplicate `Syne` `@font-face` blocks removed from `app/globals.css`, eliminating `inter-latin-600-normal.woff2` and duplicate `syne-latin-*.woff2` network requests.

## Final Numérique-Informed Polish Decisions (Verified by Screenshot Comparison)
- **Desktop Hero (`#home-hero-title`):** `clamp(42px, 5.56vw, 80px)` (`80px` at `1440px`, `Syne 600`).
- **Navigation (`components/Navbar.module.css`):** **Option B** selected — `Syne`, `14px`, weight `600`, line-height `1.4`, letter-spacing `-0.012em` (`-0.17px`), sentence/title case (paired cleanly with the `Datta Sable.` Syne wordmark and `Discuss a Project` pill).
- **Buttons:** `Kanit 500` (`14px`) preserved for primary/secondary action controls to maintain clear visual hierarchy between `Syne` navigation/headings and `Kanit` action buttons.
- **Section Eyebrows:** `Syne`, `600`, `13px`, `letter-spacing: 0.06em` (`app/globals.css` `.eyebrow` and `components/home/Hero.module.css` `.eyebrow`).
- **Footer (`components/Footer.module.css`):** `Syne 600` (`14px`) column headings + `Kanit 400` (`14px`) footer links (`12px` legal links), preserving compact 4-column balance without bottom legal link wrapping.
- **Global Compact UI Body (`body`) vs Editorial (`.blog-content`):** Compact UI `clamp(0.9375rem, 1.05vw, 1rem)` (`15px–16px`, `15.12px` at `1440px`); `.blog-content` `18px` (`--text-body-md`, `1.75` line-height, `75ch` measure).

## Reusable Primitives (`components/ui/Typography.tsx`)
Defines `19` semantic variants (`Eyebrow` actively rendered in `components/home/Hero.tsx`; remaining `18` variants preserved as centralized wrappers over `app/globals.css` tokens while section modules consume the same `--font-display`, `--font-body`, and `--text-*` variables directly).
