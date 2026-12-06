# Release quality gates

Release only after final source checks and production build pass, new routes render with correct canonical/indexing, public navigation and keyboard controls work, and serious accessibility failures are resolved.

Existing connected CMS, contact delivery, newsletter opt-out, commerce entitlement and admin authorization require isolated staging verification. Confirm Linux standalone packaging, backups, monitoring and rollback artifact. Do not deploy with unresolved high-risk findings. No release, DNS, billing, secrets or database changes are performed in this work.
