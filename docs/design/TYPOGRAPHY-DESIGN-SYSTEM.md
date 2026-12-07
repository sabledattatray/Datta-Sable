# Typography Design System — Syne + Kanit (Mission 95 v2.0.0)

## Font Architecture
- **Display & Headings (`--font-display`):** `Syne` (`next/font/google`, `weight: "variable"`, `display: "swap"`, self-hosted WOFF2)
- **Body & Interface (`--font-body`):** `Kanit` (`next/font/google`, weights `300, 400, 500, 600, 700`, `display: "swap"`, self-hosted WOFF2)
- **Technical Code (`--font-mono`):** Preserved system/monospace stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

## Centralized Tokens (`app/globals.css`)
- Scale tokens: `--text-display-xl` (`clamp(3rem, 6.7vw, 6rem)`), `--text-hero` (`clamp(2.625rem, 6.1vw, 5.5rem)`), `--text-page-title`, `--text-h2`–`--text-h6`, `--text-body-xl`–`--text-body-sm`, `--text-stat-xl`–`--text-stat-md`
- Leading & tracking tokens: `--leading-display` (`1`) through `--leading-article` (`1.75`); `--tracking-display` (`-0.035em`) through `--tracking-label` (`0.060em`)
- Measure tokens: `--measure-body: 65ch`, `--measure-article: 75ch`

## Reusable Primitives (`components/ui/Typography.tsx`)
Provides `<Typography variant="..." as="..." />` supporting all 19 semantic variants (`DisplayXL`, `HeroTitle`, `PageTitle`, `SectionTitle`, `SubsectionTitle`, `CardTitle`, `ArticleTitle`, `ArticleHeading`, `BodyXL`, `BodyLG`, `Body`, `BodySmall`, `Eyebrow`, `Caption`, `Metadata`, `StatNumber`, `NavigationLabel`, `FormLabel`, `TechnicalCode`).
