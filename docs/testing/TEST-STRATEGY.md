# Test strategy

Run npm run check for types, lint, regression tests and offline editorial checks. New tests execute real KPI arithmetic including population splitting, invalid and unsafe counts, search ranking/filtering/private-route rejection, and upload rejection before body parsing. Existing sitemap test now imports the real topic registry and checks new indexable paths while excluding search.

Use existing isolated CI PostgreSQL and browser tooling for production verification. Browser review covers narrow/wide viewports and both themes, axe serious/critical findings, single H1, overflow and runtime errors. Test lab edits, invalid input and reset. Use staging-only records for inquiry, newsletter, CMS, account and payment flows; never trigger real email from automated tests.

Automated accessibility findings do not establish WCAG conformance. Manual screen-reader, zoom and Firefox/WebKit coverage remain required.
