# Typography Reference & Computed CSS Audit (Mission 95 v2.0.0)

## 1. Reference Site Inner-Iframe Inspection (`https://numerique.vamtam.com/`)
- **Method:** Playwright Chromium inspection of `https://themes.vamtam.com/?theme=numerique&path=/` via `iframe#iframe-preview` (`https://numerique.vamtam.com/`), waiting for `document.fonts.ready` at `1440px`, `768px`, and `390px`.
- **Loaded Fonts (`document.fonts`):** `Syne`, `Kanit` (alongside icon fonts `theme-icons`, `Font Awesome 5 Brands`, `Font Awesome 5 Free`; `Inter Tight` also observed at `390px`/`768px`).
- **Evidence Artifacts:** `output/mission95-verify/reference/numerique-audit.json` and `numerique-{1440,768,390}.png`.

### Computed Reference Properties (Inner Frame)
| Element | Viewport | `font-family` | `font-size` | `font-weight` | `line-height` | `letter-spacing` | `text-transform` | `margin-bottom` |
|---|---|---|---:|---:|---:|---:|---|---:|
| `header` | `1440px` | `Kanit, sans-serif` | `16px` | `300` | `24px` | `normal` | `none` | `0px` |
| `nav` (`A` `"H."`) | `1440px` | `Syne, sans-serif` | `14px` | `600` | `19.6px` | `-0.17px` | `uppercase` | `0px` |
| `heroH1` (`"Marketing without borders"`) | `1440px` | `Syne, sans-serif` | `66px` | `700` | `72.6px` | `-1px` | `none` | `0px` |
| `heroH1` | `768px` | `Syne, sans-serif` | `40px` | `700` | `44px` | `-1px` | `none` | `0px` |
| `heroH1` | `390px` | `Syne, sans-serif` | `32px` | `700` | `35.2px` | `-1px` | `none` | `0px` |
| `sectionH2` (`"What we do"`) | `1440px` | `Syne, sans-serif` | `16px` | `700` | `22.4px` | `-1px` | `uppercase` | `0px` |
| `sectionH2` | `768px` | `Syne, sans-serif` | `16px` | `700` | `19.2px` | `-1px` | `uppercase` | `0px` |
| `sectionH2` | `390px` | `Syne, sans-serif` | `16px` | `700` | `17.6px` | `-1px` | `uppercase` | `0px` |
| `cardH3` (`"2,120,240,368"`) | `1440px` | `Syne, sans-serif` | `40px` | `700` | `40px` | `-2px` | `none` | `0px` |
| `cardH3` | `768px` | `Syne, sans-serif` | `30px` | `700` | `33px` | `-2px` | `none` | `0px` |
| `cardH3` | `390px` | `Syne, sans-serif` | `26px` | `700` | `28.6px` | `-2px` | `none` | `0px` |
| `paragraph` (`P`) | `1440px` | `Kanit, sans-serif` | `20px` | `400` | `26px` | `normal` | `none` | `20px` |
| `button` (`A` `"Contact"`) | `1440px` | `Syne, sans-serif` | `14px` | `600` | `19.6px` | `-0.17px` | `uppercase` | `0px` |
| `footer` | `1440px` | `Kanit, sans-serif` | `16px` | `300` | `24px` | `normal` | `none` | `0px` |

### Intentional Deviations for DattaSable.com
1. **Desktop Hero H1 (`80px` vs. Numérique `66px`):** PRD v2.0.0 specifies `80–88px` desktop hero display scale. Visual comparison across `74.88px`, `80px`, `84px`, and `88px` at `1440×900` confirmed `80px` (`clamp(42px, 5.56vw, 80px)`) satisfies the PRD target while keeping the Hero H1, description, dual CTAs, availability indicator, and trust bar comfortably above the `900px` fold alongside the BI Dashboard (`84px` and `88px` pushed the trust line to the bottom edge).
2. **Global UI Body (`15.12px` at `1440px`, `16px` at `1920px+`) vs. Editorial Body (`18px`):** Numérique uses `20px` marketing paragraphs and `16px` header/footer. DattaSable.com preserves compact application UI legibility (`clamp(0.9375rem, 1.05vw, 1rem)`, `15.12px` at `1440px`) across dashboards, cards, tables, and navigation, while applying `18px` (`--text-body-md`) to long-form `.blog-content` articles.
3. **Nav/Button Casing & Family (`Kanit` normal case vs. Numérique `Syne` uppercase):** DattaSable.com keeps `Kanit` (`500`) sentence/title case on navigation links and action buttons for technical consulting clarity and PRD v2.0.0 compliance.

## 2. DattaSable.com Production Computed CSS Verification (Post-Fix)
Measured against production build `.next-m95-final` (`next start -p 3005`, `output/mission95-verify/prod-matrix.json`):

| Route | Viewport | `body` (`fontFamily` / `fontSize`) | `h1` (`fontFamily` / `fontSize`) | Overflow |
|---|---|---|---:|---:|
| `/` | `1440px` | `Kanit` (`15.12px`) | `Syne` (`80px`) | `0px` |
| `/` | `768px` | `Kanit` (`15px`) | `Syne` (`42.7008px`) | `0px` |
| `/` | `390px` | `Kanit` (`15px`) | `Syne` (`40px`) | `0px` |
| `/links` | `1440px` | `Kanit` (`15.12px`) | `Syne` (`23.2px`) | `0px` |
| `/links` | `768px` | `Kanit` (`15px`) | `Syne` (`26.4px`) | `0px` |
| `/links` | `390px` | `Kanit` (`15px`) | `Syne` (`25.6px`) | `0px` |

All 12 PRD viewports (`320px`, `360px`, `375px`, `390px`, `430px`, `640px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`, `2560px`) passed with `0px` horizontal overflow, and `14` unique self-hosted `.woff2` font requests returned HTTP `200` with zero external Google Fonts runtime requests.
