# Accessibility audit

New editorial pages use semantic sections/headings, native labeled search controls, keyboard links, table captions/scope, live calculation feedback and a reset control. Header search moves into the mobile navigation at narrow widths. Existing skip link, mobile dialog and theme controls retained.

The first local browser pass identified three homepage engagement links with insufficient contrast after the teal update. Their text now uses the primary text token. Initial inspection also found header crowding; narrow header search moved to the mobile menu. A full rerun is recorded in TEST-RESULTS.md when completed.

Target: WCAG 2.2 AA; conformance is not claimed. Manual screen-reader, 200–400% zoom, legacy dashboard and Firefox/WebKit review remain outstanding. Public limitations and assistance channel are at /trust/accessibility.

Final production rerun: all 48 route/view/theme combinations passed with no serious/critical automated axe findings, overflow or browser runtime errors. Lab editing/validation/reset and mobile menu/search access passed. This remains a subset of WCAG verification. See docs/testing/TEST-RESULTS.md.
