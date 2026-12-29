# Production administrator recovery origin fix

Owner requested a production fix for the recovery form showing Invalid request origin in the attached screenshot; this investigation and live probe occurred on 29 December 2026. This authorizes this narrow authentication release, not an AdSense review or unfinished editorial publication.

Before remediation, a live POST with Origin https://dattasable.com and deliberately invalid email returned 403 / Invalid request origin. A foreign origin also returned 403. These probes cannot send recovery email.

The endpoint compared the browser Origin with the server request URL, which can be internal behind Hostinger's reverse proxy. The correction retains direct same-origin support and explicitly permits HTTPS dattasable.com and www.dattasable.com. Forwarded headers do not confer trust. Existing rate limits, generic recovery responses, code expiry, attempt limits, hashing and session revocation are unchanged.

Local verification: all ten administrator password tests pass, including internal-URL/public-origin cases and rejection of foreign, suffix-spoofed, HTTP, null-string and alternate-port origins. Real email delivery, Google OAuth callbacks and a user password change remain unverified.

Release/live verification pending. Unfinished editorial changes are excluded.


Release gate follow-up (29 December): current registry audits found new parse5, domutils and Axios advisories after the prior production release. npm additionally found es-toolkit. Pinned patched transitive versions in both package-manager override sets and regenerated both lockfiles: parse5 8.1.1, domutils 4.1.0, Axios 1.22.0, es-toolkit 1.53.1. Dependency-floor checks now cover these packages. The full CI build/test/browser gates must pass with these dependency changes before merge.

References: https://github.com/advisories/GHSA-wp8c-jm64-5g84, https://github.com/advisories/GHSA-42h4-gpjh-8xhf, https://github.com/advisories/GHSA-26pv-57r2-4g6r, https://github.com/advisories/GHSA-mc5p-3gj7-h877.
