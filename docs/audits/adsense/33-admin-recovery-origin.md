# Production administrator recovery origin fix

Owner requested a production fix for the recovery form showing Invalid request origin in the attached screenshot; this investigation and live probe occurred on 29 December 2026. This authorizes this narrow authentication release, not an AdSense review or unfinished editorial publication.

Before remediation, a live POST with Origin https://dattasable.com and deliberately invalid email returned 403 / Invalid request origin. A foreign origin also returned 403. These probes cannot send recovery email.

The endpoint compared the browser Origin with the server request URL, which can be internal behind Hostinger's reverse proxy. The correction retains direct same-origin support and explicitly permits HTTPS dattasable.com and www.dattasable.com. Forwarded headers do not confer trust. Existing rate limits, generic recovery responses, code expiry, attempt limits, hashing and session revocation are unchanged.

Local verification: all ten administrator password tests pass, including internal-URL/public-origin cases and rejection of foreign, suffix-spoofed, HTTP, null-string and alternate-port origins. Real email delivery, Google OAuth callbacks and a user password change remain unverified.

Release/live verification pending. Unfinished editorial changes are excluded.


Release gate follow-up (29 December): current registry audits found new parse5, domutils and Axios advisories after the prior production release. npm additionally found es-toolkit. Pinned patched transitive versions in both package-manager override sets and regenerated both lockfiles: parse5 8.1.1, domutils 4.1.0, Axios 1.22.0, es-toolkit 1.53.1. Dependency-floor checks now cover these packages. The full CI build/test/browser gates must pass with these dependency changes before merge.

References: https://github.com/advisories/GHSA-wp8c-jm64-5g84, https://github.com/advisories/GHSA-42h4-gpjh-8xhf, https://github.com/advisories/GHSA-26pv-57r2-4g6r, https://github.com/advisories/GHSA-mc5p-3gj7-h877.

Compatibility finding: Linux run 52457827081 failed 18 HTML-selector tests because domutils 4 removed deprecated predicate exports used by cheerio-select 2.1.0. The auth tests passed. No deployment or merge occurred. Current upstream cheerio is 1.2.0 and cheerio-select is 2.1.0; domutils 4.1.2 still lacks the exports. Updating css-select alone cannot fix cheerio-select's direct predicate calls.

Proposed owner-reviewable compatibility change: use the official domutils 4.1.2 archive, preserve its license and security fixes, and add only the following re-export to dist/index.js and dist/index.d.ts:

```js
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from 'domhandler';
```

No parser, traversal or security-fix implementation would be changed. Both package managers would use the same vendored archive; selector regression tests and full Linux gates would verify it before production. Automatic approval review rejected creating this custom dependency artifact as an unreviewed supply-chain change beyond general vulnerability-fix authorization. Explicit owner approval is pending. No custom archive has been created, and no security gate has been bypassed.

Owner explicitly approved the compatibility package and full verification in chat on 29 December. Created the documented domutils 4.1.2 archive restoring only six predicate re-exports. See vendor/domutils-compat.md for provenance and hashes. The earlier blocked proposal remains historical evidence; approval now covers this exact artifact. Full checks and deployment remain pending.
