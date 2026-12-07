# Typography Traceability Matrix (Mission 95 v2.0.0)

| ID | Requirement | Location | Verification Method | Status |
|---|---|---|---|---|
| TYP-01 | Self-hosted `Syne` (`weight: variable`) + `Kanit` (`300–700`) via `next/font/google` | `app/layout.tsx` | `tsc`, `next build`, `14` `.woff2` HTTP `200` requests, Playwright `document.fonts` | Verified Complete |
| TYP-02 | Centralized fluid typography, leading, tracking & measure tokens (`80px` Hero clamp) | `app/globals.css` | Playwright `getComputedStyle` across `12` viewports (`320px–2560px`) | Verified Complete |
| TYP-03 | Global compact UI `body` (`Kanit` `15–16px`), `h1..h6` (`Syne`), `.blog-content` (`18px`, `75ch`, `1.75`) | `app/globals.css` | Playwright on `27` routes + visual inspection | Verified Complete |
| TYP-04 | Reusable semantic `<Typography />` primitives (`19` variants; `Eyebrow` active in `Hero.tsx`) | `components/ui/Typography.tsx`, `components/home/Hero.tsx` | `tsc --noEmit`, `eslint .`, JSX usage audit | Verified Complete |
| TYP-05 | Reference inner-iframe inspection (`numerique.vamtam.com`) & Hero `80px` visual selection | `docs/audits/TYPOGRAPHY-REFERENCE-AUDIT.md` | Playwright inner-frame inspection + `74.88/80/84/88px` comparison | Verified Complete |
| TYP-06 | Responsive zero-overflow across all `12` PRD viewports (`320px–2560px`) & `27` routes | Global + CSS Modules | Playwright `scrollWidth <= innerWidth` (`0px` overflow on all checks) | Verified Complete |
| TYP-07 | WCAG 1.4.12 text-spacing stress test (`0px` overflow) + Lighthouse 3× medians | `output/mission95-verify/` | Playwright text-spacing + production Lighthouse 3× median (`6` routes) | Verified (Manual SR/zoom pending) |
| TYP-08 | Multilingual non-Latin fallbacks & dark-mode parity | `Kanit` + system fallbacks; `DARK_THEME_ENABLED = false` | Theme locked to light by owner (`ThemeProvider.tsx`) | Deferred by Owner Decision |
