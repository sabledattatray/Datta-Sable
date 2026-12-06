# Accessibility verification — 6 December 2026

The final representative matrix covers 220 unique browser/viewport/theme combinations: Chromium at seven widths and Firefox/WebKit at 375/1440px. All checked views have one H1, no horizontal overflow and no unresolved serious/critical axe findings for the selected WCAG 2/2.1/2.2 tags. The exact route list, browser versions, screenshots and retained retries are in output/mission95-phase2/browser/combined-report.json.

Mobile navigation opens and closes with Escape in both themes. The analytics example is loaded on request, offers a data table, reconciles its whole-number pipeline allocation and resets correctly. Footer icons remain decorative to assistive technology while their link text provides the name. Keyboard focus outlines remain despite removal of the decorative body frame.

Corrections include underlined inline research links, darker light-theme accent text, focusable horizontally scrollable code blocks, a proper synthetic dashboard heading, visible brand text as its accessible name and sequential service FAQ headings. The latter two Lighthouse findings were rechecked against the final development source with zero heading-order or label-content-name-mismatch violations.

Firefox required an isolated profile outside the restricted sandbox. WebKit used a temporary loopback HTTPS proxy because production CSP upgrades insecure asset requests. One external Google ad-service CORS error occurred in the first HTTPS run; the same native view passed on recheck and the error remains recorded. Advertising delivery is not certified.

This is scoped automation and representative visual/keyboard inspection. It is not complete WCAG conformance certification. Manual screen-reader and zoom review remain open, as do accessible alternatives for every legacy chart outside the tested scope. The original Phase I 48-view result is historical and is superseded by the matrix above.
