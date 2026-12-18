# UX, accessibility and performance

Preserved site identity, Syne typography and current light-only theme behavior. Corrected obsolete tests expecting Kanit and a storage listener that the locked theme intentionally does not register.

Browser scans found inline links that depended on color alone. `app/accessible-brand.css` now underlines inline paragraph/list/definition links, leaving button-style links separate. Recheck passed across Open MIS, portfolio and editorial policy at 360 and 1440 pixels: six views, one H1 each, zero horizontal overflow, zero page errors and zero axe WCAG A/AA violations. Open MIS scenario selection was exercised at both widths.

Evidence: `output/adsense-browser.json`, reproducible `scripts/verify-adsense-browser.cjs`. No full-site accessibility, assistive-technology or keyboard-dialog certification is implied. Shared CSS can affect additional inline links and should be included in wider visual review.

No fresh Lighthouse, CrUX, Search Console field LCP/INP/CLS, or production performance regression measurements are available. The font fix eliminates an external build fetch; no numerical runtime speedup is claimed. The Open MIS page now avoids unsupported benchmark and privacy guarantees.
# 16 December verification addendum

Current bounded browser evidence: 32 local views across 16 routes at 360/1440px pass HTTP/H1/layout/axe/page-error/ad-request assertions (`output/adsense-dec16-browser-final.json`, `output/adsense-dec16-tool-guides-browser-final.json`, `output/adsense-dec16-six-claims-browser.json`). These include the two expanded guides, six additionally corrected guides and schema/meta tools. Three schema date/breadcrumb interactions also pass. Initial failed scans are retained and must not be counted as passing runs.

Search Console root URL-prefix property was inspected directly and showed good mobile Core Web Vitals URL coverage. This establishes a bounded account report, not metric-level verification of every route or desktop coverage. No fresh Lighthouse score, field INP value, or universal performance improvement is claimed. Full manual assistive-technology review remains open. See `26-account-and-search-verification.md` and `27-current-readiness-and-approvals.md` for current limitations.
