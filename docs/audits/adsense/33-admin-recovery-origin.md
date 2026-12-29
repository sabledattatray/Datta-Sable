# Production administrator recovery origin fix

Owner requested a production fix for the recovery form showing Invalid request origin in the attached screenshot; this investigation and live probe occurred on 29 December 2026. This authorizes this narrow authentication release, not an AdSense review or unfinished editorial publication.

Before remediation, a live POST with Origin https://dattasable.com and deliberately invalid email returned 403 / Invalid request origin. A foreign origin also returned 403. These probes cannot send recovery email.

The endpoint compared the browser Origin with the server request URL, which can be internal behind Hostinger's reverse proxy. The correction retains direct same-origin support and explicitly permits HTTPS dattasable.com and www.dattasable.com. Forwarded headers do not confer trust. Existing rate limits, generic recovery responses, code expiry, attempt limits, hashing and session revocation are unchanged.

Local verification: all ten administrator password tests pass, including internal-URL/public-origin cases and rejection of foreign, suffix-spoofed, HTTP, null-string and alternate-port origins. Real email delivery, Google OAuth callbacks and a user password change remain unverified.

Release/live verification pending. Unfinished editorial changes are excluded.

