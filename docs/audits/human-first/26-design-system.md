# Design System — Mission Human-First

Date: 2026-12-14 | Branch: `feat/mission-human-first`

## 1. Design Philosophy

The design system for **dattasable.com** is built around an independent Business Intelligence, Microsoft Fabric, and Automation Consultant identity rather than a SaaS template or agency showcase. Every visual token prioritizes reading comfort, factual clarity, accessible contrast, and responsive reliability across `320px`–`1920px`.

## 2. Typography

- **Primary Display & Headings:** `Syne` (`var(--font-syne)`), preserving established brand recognition with tightened tracking (`-0.035em` to `-0.055em`) and fluid `clamp()` sizing (`--type-display: clamp(34px, 3.8vw, 52px)` on desktop, `clamp(30px, 8vw, 38px)` on mobile).
- **Body & UI Copy:** `Kanit` / `var(--font-body)` at `15px` desktop (`--type-body`), `14px` mobile, `1.8` line-height, and comfortable prose line widths (`max-width: 78ch` on editorial tracks).
- **Mobile Input Zoom Guard:** Inputs, textareas, and selects below `767px` enforce `font-size: 16px` and `min-height: 44px` (`app/globals.css`).

## 3. Color Palette & Accessibility

- **Brand Accent:** `#2862B0` (`--accent`, `--color-brand-accent`, `--color-brand-action`, `--color-brand-readable`), hover `#3376CD` (`--brand-hover`).
- **On-Accent Foreground:** `#ffffff` (`--btn-primary-text`, `--color-on-accent`).
- **Light & Dark Theme Support:**
  - Dark mode canvas `--boxed-bg: #1F1F1F`, `--text: #ffffff`, `--muted: #b1b1b1`.
  - Light mode canvas `--bg: #fcfcfc`, `--text: #17212f`, `--muted: #475569`.
- **Contrast Fix (`app/accessible-brand.css`):** Excluded `#mobile-navigation *` from the `#main-content` link-color override so the mobile drawer CTA (`Let’s build something`) retains white `#ffffff` text on `#2862B0` background.

## 4. Component Standards

- **Navigation (`components/Navbar.module.css`):**
  - Fixed header centered with `left: 0; right: 0; margin-inline: auto;` (avoiding `100vw` / `translateX(-50%)` overflow).
  - Clean `"Discuss a Project"` pill CTA without stray decorative dots.
  - Full-height mobile navigation drawer with `44px+` touch targets, `01`–`07` numbered sections, and clear `"Let’s build something"` primary action.
- **Editorial Cards (`components/BlogList.module.css`):** `16:9` thumbnail frames, `minmax(0, 1fr)` grid tracks on mobile, wrapping hero metadata (`flex-wrap: wrap`), and `overflow-x: clip` on `.room`.
- **Interactive Dashboards (`components/dashboards/ExecutiveDashboard.module.css`):** Preserved functional charts and slicers while fixing mobile (`<= 540px`) 2-column `.slicers` grid and `.tableWrap` horizontal containment.
- **Trust Center (`app/trust/TrustCenter.module.css`):** `min-width: 0` on `.section` and `.matrixWrap`, wrapping `.scopePill` badges, and `minmax(0, 1fr)` mobile card grids.

## 5. Tone & Label Cleanups

Removed cyber-HUD and AI-hype terminology (`SURGICAL-WORKSPACE-V1.1`, `Surgical Execution Chains™`, `Surgical AI Workspace`, `// KNOWLEDGE_BASE_2026`, `>_ MODERN_DATA_STACK_RADAR`, `Precision_Modules`) in favor of plain-language engineering labels (`UTILITIES & WORKFLOWS`, `Engineering & Content Utilities`, `LEARNING PATHWAYS · START HERE`, `ARCHITECTURE OVERVIEW`).
