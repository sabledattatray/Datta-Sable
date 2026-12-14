# Publisher policy readiness

**14 December update:** the two factual privacy corrections are now applied locally, and advertising is off by default pending explicit production enablement and actual account/CMP verification. Metadata verification and ads.txt are retained. Read the latest resumed report; the historical findings below are not current implementation status.

Latest official references were accessed 13 December 2026; see `policy-references.md`. Publisher obligations are separate from SEO recommendations and the internal scoring rubric.

Verified source controls: existing `public/ads.txt` and AdSense verification are preserved; Google consent defaults deny analytics and advertising purposes; accepting analytics does not grant advertising purposes. No artificial traffic, ad clicks, fake reviews or crawler-specific substantive content were introduced. The public crawler performs GET requests without JavaScript/ad execution.

Technical privacy fixes: pending analytics callbacks are cancelled and recheck consent before recording; consent revocation updates an already loaded Google measurement tag and its disable flag; private/auth/account/API/checkout routes are excluded using the existing shared path policy.

Outstanding material issues:

1. Certified advertising CMP configuration, regional behavior and AdSense account settings are unverified. A custom analytics banner is not proof of a certified TCF CMP. Google requires a certified CMP integrated with TCF when serving personalized ads in the EEA, UK and Switzerland. Confirm intended ad modes and actual configuration in the account; do not assume consent-mode defaults prove compliance.
2. `app/privacy/page.tsx` names Vercel as application hosting, while the repository documents Hostinger deployment. It also says the site participates in AdSense despite the owner-supplied rejection state. A concrete proposed wording correction is in `privacy-corrections-proposal.md`; it has not been applied because the PRD requires owner approval for material legal-policy changes.
3. Full legal applicability, retention practices and actual production provider settings require owner/legal verification. No legal-compliance certification is claimed.
4. Five active articles retain a shared generic body pattern in the published CMS export; this is an editorial priority, not an established Google rejection cause. Do not resubmit before reviewing them.

Verdict: NOT READY. Existing account verification remains intact; no AdSense review was requested.
