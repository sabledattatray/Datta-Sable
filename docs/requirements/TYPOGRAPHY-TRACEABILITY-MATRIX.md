# Typography Traceability Matrix (Mission 95 v2.0.0)

| ID | Requirement | Location | Verification Method | Classification |
|---|---|---|---|---|
| TYP-01 | Self-hosted `Syne` + `Kanit` (`0` external requests, `Inter` removed) | `app/layout.tsx`, `app/globals.css` | Playwright network audit (`5–7` `.woff2` files, `0` `Inter`) | Verified Complete |
| TYP-02 | Desktop Hero `80px`, `Syne 600` Nav (Option B), `Syne 600` `13px` Eyebrow, `Kanit 400` Footer | `globals.css`, `Navbar.module.css`, `Hero.module.css`, `Footer.module.css` | Screenshot comparisons + `getComputedStyle` | Verified Complete |
| TYP-03 | Compact UI `15–16px` (`Kanit`) vs `.blog-content` `18px` (`75ch`, `1.75`) | `app/globals.css` | `216` viewport-template checks | Verified Complete |
| TYP-04 | `Typography.tsx` architecture (`Eyebrow` active in `Hero.tsx`; CSS-token modules documented) | `components/ui/Typography.tsx`, `components/home/Hero.tsx` | JSX usage audit + `tsc --noEmit` | Verified Complete |
| TYP-05 | `216` responsive checks (`12` widths × `18` templates) & `244`-route smoke check | Global + route templates | Playwright `vpFailures: []` (`0px` overflow) | Verified Complete |
| TYP-06 | Best Practices `100` & A11y `98–100` via consent-gated AdSense + targeted A11y fixes | `PerformanceOptimizer.tsx`, `TopAnnouncementBar.module.css`, `ServicesContent.tsx`, `interactive/page.tsx`, `blog/page.tsx` | 3× median Lighthouse across `6` routes | Verified Complete |
| TYP-07 | Multilingual Devanagari fallback (`Noto Sans Devanagari`, `Nirmala UI`) | `app/globals.css`, `/blog/mastering-marathi-typing-windows` | Computed CSS + screenshot `multilingual-marathi-1440.png` | Verified Complete |
| TYP-08 | Manual NVDA/VoiceOver & 200%/400% zoom pass; remaining Axe items (`/`, `/dashboards/interactive`, `/contact`) | `docs/audits/TYPOGRAPHY-ACCESSIBILITY-REPORT.md` | Axe sweep + owner checklist | Partially Verified |
| TYP-09 | Dark-mode typography parity | `components/ThemeProvider.tsx` (`DARK_THEME_ENABLED = false`) | Owner theme lock | Deferred by Owner Decision |
| TYP-10 | `/careers` retired route (`404`) | `app/careers/page.tsx` (`notFound()`) | Source inspection + smoke test | Not Applicable |
