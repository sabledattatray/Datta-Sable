# UX, accessibility and performance

Preserved site identity, Syne typography and current light-only theme behavior. Corrected obsolete tests expecting Kanit and a storage listener that the locked theme intentionally does not register.

Browser scans found inline links that depended on color alone. `app/accessible-brand.css` now underlines inline paragraph/list/definition links, leaving button-style links separate. Recheck passed across Open MIS, portfolio and editorial policy at 360 and 1440 pixels: six views, one H1 each, zero horizontal overflow, zero page errors and zero axe WCAG A/AA violations. Open MIS scenario selection was exercised at both widths.

Evidence: `output/adsense-browser.json`, reproducible `scripts/verify-adsense-browser.cjs`. No full-site accessibility, assistive-technology or keyboard-dialog certification is implied. Shared CSS can affect additional inline links and should be included in wider visual review.

No fresh Lighthouse, CrUX, Search Console field LCP/INP/CLS, or production performance regression measurements are available. The font fix eliminates an external build fetch; no numerical runtime speedup is claimed. The Open MIS page now avoids unsupported benchmark and privacy guarantees.
