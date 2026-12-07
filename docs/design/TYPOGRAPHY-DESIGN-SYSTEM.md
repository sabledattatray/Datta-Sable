# Typography Design System — Syne + Kanit (Mission 95 v2.0.0)

## Font Architecture
- **Display & Headings (`--font-display`):** `Syne` (`next/font/google`, `weight: "variable"`, `display: "swap"`, self-hosted WOFF2)
- **Body & Interface (`--font-body`):** `Kanit` (`next/font/google`, weights `300, 400, 500, 600, 700`, `display: "swap"`, self-hosted WOFF2)
- **Technical Code (`--font-mono`):** Preserved system/monospace stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`, plus bundled `JetBrains Mono` WOFF2 assets)

## Centralized Tokens & Decisions (`app/globals.css`)
- **Desktop Hero Display (`#home-hero-title`):** `clamp(42px, 5.56vw, 80px)` (`80px` at `1440px`, `42.7008px` at `768px`, `40px` at `390px` / mobile clamps). Selected over `74.88px` (below PRD `80–88px` target) and `84px`/`88px` (which pushed the hero trust line to the `900px` fold edge) after side-by-side visual comparison at `1440×900`.
- **Global Compact UI Body (`body`):** `clamp(0.9375rem, 1.05vw, 1rem)` (`15px` mobile/tablet, `15.12px` at `1440px`, `16px` at `1920px+`). Prevents 38.46% layout inflation inside compact dashboards, cards, tables, mega-menus, and forms while exceeding the historical `13px` baseline.
- **Editorial Long-Form Body (`.blog-content`):** `--text-body-md` (`18px`) with `--leading-article` (`1.75`) and `--measure-article` (`75ch`).
- **Scale Tokens:** `--text-display-xl` (`clamp(3rem, 6.7vw, 6rem)`), `--text-hero` (`clamp(2.625rem, 6.1vw, 5.5rem)`), `--text-page-title`, `--text-h2`–`--text-h6`, `--text-body-xl`–`--text-body-sm`, `--text-stat-xl`–`--text-stat-md`.
- **Leading & Tracking Tokens:** `--leading-display` (`1`) through `--leading-article` (`1.75`); `--tracking-display` (`-0.035em`) through `--tracking-label` (`0.060em`).
- **Measure Tokens:** `--measure-body: 65ch`, `--measure-article: 75ch`.

## Reusable Primitives (`components/ui/Typography.tsx`)
Provides `<Typography variant="..." as="..." />` supporting 19 semantic variants (`DisplayXL`, `HeroTitle`, `PageTitle`, `SectionTitle`, `SubsectionTitle`, `CardTitle`, `ArticleTitle`, `ArticleHeading`, `BodyXL`, `BodyLG`, `Body`, `BodySmall`, `Eyebrow`, `Caption`, `Metadata`, `StatNumber`, `NavigationLabel`, `FormLabel`, `TechnicalCode`).
- **Active Production Adoption:** `Eyebrow` is actively rendered in `components/home/Hero.tsx`; the remaining 18 variants are defined as centralized semantic wrappers over `app/globals.css` tokens, while section modules use CSS Module / Tailwind classes backed by the same `--font-display`, `--font-body`, and `--text-*` variables.
