# Typography Visual & Responsive Regression Report (Mission 95 v2.0.0)

**Branch:** `feat/mission-95-syne-kanit-typography`  
**Evidence:** `output/mission95-verify/prod-matrix.json`, `output/mission95-verify/hero-compare/hero-*.png`, `output/mission95-verify/routes/*.png`

## 1. Hero H1 Size Comparison (`1440×900`)
| Candidate Size | Rendered H1 Height | Above-the-Fold Verdict (`1440×900`) | Selection |
|---|---:|---|---|
| `74.88px` | `314px` | Clean fit, but below PRD `80–88px` target | Replaced |
| `80px` | `336px` | Meets PRD `80–88px` target; H1, description, CTAs, availability & trust bar all sit cleanly above fold alongside BI Dashboard | **Selected** |
| `84px` | `353px` | Pushes trust line near bottom edge of `900px` viewport | Rejected |
| `88px` | `370px` | Pushes trust line right against bottom edge of `900px` viewport | Rejected |

## 2. 12-Viewport Responsive Matrix (`/` & `/links`)
All 24 viewport/route checks recorded `overflowPx: 0`, `Syne` on `h1`, and `Kanit` on `body`:

| Width | `/` `h1` | `/links` `h1` | `body` | Horizontal Overflow |
|---:|---:|---:|---:|---:|
| `320px` | `36px` | `22.4px` | `15px` | `0px` |
| `360px` | `36px` | `25.6px` | `15px` | `0px` |
| `375px` | `40px` | `25.6px` | `15px` | `0px` |
| `390px` | `40px` | `25.6px` | `15px` | `0px` |
| `430px` | `40px` | `25.6px` | `15px` | `0px` |
| `640px` | `42px` | `26.4px` | `15px` | `0px` |
| `768px` | `42.7008px` | `26.4px` | `15px` | `0px` |
| `1024px` | `56.9344px` | `23.2px` | `15px` | `0px` |
| `1280px` | `71.168px` | `23.2px` | `15px` | `0px` |
| `1440px` | `80px` | `23.2px` | `15.12px` | `0px` |
| `1920px` | `80px` | `23.2px` | `16px` | `0px` |
| `2560px` | `80px` | `23.2px` | `16px` | `0px` |

## 3. 27-Route Production Sweep (`1440px`)
- **HTTP `200` (`overflowPx: 0`):** `/`, `/about`, `/services`, `/services/bi-consulting`, `/portfolio`, `/portfolio/fabric-master`, `/research`, `/research/sql-join-aggregation`, `/publications`, `/blog`, `/blog/dp-600-study-guide-2026`, `/knowledge`, `/knowledge/microsoft-fabric`, `/dashboards`, `/dashboards/interactive`, `/tools`, `/tools/bi-roi-calculator`, `/contact`, `/faq`, `/search`, `/privacy`, `/terms`, `/links`, `/project-planner`, `/pricing` (`25` routes).
- **HTTP `404` (`overflowPx: 0`):** `/careers` (pre-existing; active hiring route is `/hiring`), `/nonexistent-404` (expected `404` check).
- **Screenshots Visually Inspected:** `home-1440.png`, `blog_dp-600-study-guide-2026-1440.png`, `dashboards_interactive-1440.png` — clean typography rendering, `#1E3A8A` accent preserved, no clipping or overlap.
