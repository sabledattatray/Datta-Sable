# Typography Reference & Computed CSS Audit (Mission 95 v2.0.0)

## 1. Reference Site Inner-Iframe Inspection (`https://numerique.vamtam.com/`)
- **Method:** Playwright Chromium inspection of `https://themes.vamtam.com/?theme=numerique&path=/` via `iframe#iframe-preview` (`https://numerique.vamtam.com/`), waiting for `document.fonts.ready` at `1440px`, `768px`, and `390px`.
- **Loaded Fonts (`document.fonts`):** `Syne`, `Kanit` (alongside icon fonts `theme-icons`, `Font Awesome 5 Brands`, `Font Awesome 5 Free`; `Inter Tight` also observed at `390px`/`768px`).

### Computed Reference Properties (Inner Frame)
| Element | Viewport | `font-family` | `font-size` | `font-weight` | `line-height` | `letter-spacing` | `text-transform` | `margin-bottom` |
|---|---|---|---:|---:|---:|---:|---|---:|
| `header` | `1440px` | `Kanit, sans-serif` | `16px` | `300` | `24px` | `normal` | `none` | `0px` |
| `nav` (`A` `"H."`) | `1440px` | `Syne, sans-serif` | `14px` | `600` | `19.6px` | `-0.17px` | `uppercase` | `0px` |
| `heroH1` (`"Marketing without borders"`) | `1440px` | `Syne, sans-serif` | `66px` | `700` | `72.6px` | `-1px` | `none` | `0px` |
| `heroH1` | `768px` | `Syne, sans-serif` | `40px` | `700` | `44px` | `-1px` | `none` | `0px` |
| `heroH1` | `390px` | `Syne, sans-serif` | `32px` | `700` | `35.2px` | `-1px` | `none` | `0px` |
| `sectionH2` (`"What we do"`) | `1440px` | `Syne, sans-serif` | `16px` | `700` | `22.4px` | `-1px` | `uppercase` | `0px` |
| `cardH3` (`"2,120,240,368"`) | `1440px` | `Syne, sans-serif` | `40px` | `700` | `40px` | `-2px` | `none` | `0px` |
| `paragraph` (`P`) | `1440px` | `Kanit, sans-serif` | `20px` | `400` | `26px` | `normal` | `none` | `20px` |
| `button` (`A` `"Contact"`) | `1440px` | `Syne, sans-serif` | `14px` | `600` | `19.6px` | `-0.17px` | `uppercase` | `0px` |
| `footer` | `1440px` | `Kanit, sans-serif` | `16px` | `300` | `24px` | `normal` | `none` | `0px` |

## 2. Polish Comparison Decisions
- **Navigation (`Option B`):** `Syne 600` `14px` (`-0.17px`, sentence/title case) selected over `Kanit` (`Option A`) and `Syne` uppercase (`Option C`) to preserve architectural cohesion with the `Datta Sable.` wordmark and `Discuss a Project` pill.
- **Buttons (`Kanit 500` `14px`):** Retained for action buttons to distinguish interactive controls from `Syne` navigation and headings.
- **Eyebrows (`Syne 600` `13px`, `0.06em`):** Selected over `Kanit` `12px` and `Syne 700` `16px` for crisp editorial hierarchy without competing with the `80px` H1.
- **Footer (`Kanit 400` `14px` links / `Syne 600` `14px` headings):** Selected over `Kanit 300` `16px` (which wrapped bottom legal navigation onto two lines).
