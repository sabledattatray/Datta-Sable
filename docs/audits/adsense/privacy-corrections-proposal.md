# Concrete privacy corrections — applied in local source

The two proposed factual corrections below were applied in `app/privacy/page.tsx` following the owner's renewed instruction to fix all. No deployment occurred. Broader legal-policy changes still require the PRD's approval and supporting facts.

1. Hosting disclosure currently says `Vercel (application hosting and edge delivery)`. Replace that phrase with `Hostinger (application hosting)`. Evidence: current README, `.hostinger/`, `next.config.ts` standalone configuration and disabled Vercel Git deployment. Verify separately whether Vercel Blob or another storage provider is actually used in production before changing storage disclosures.
2. Advertising disclosure currently says `has applied to and participates in the Google AdSense programme`. Replace with `has applied to use the Google AdSense programme`. The PRD describes a rejected application; owner must confirm whether any existing participation status makes different wording necessary.
3. Verify actual hosting, database, storage, payment and Google account settings and retention practices before approving broader policy wording. Do not claim certified CMP deployment until the actual configuration and regional behavior are checked.

Approval basis: PRD section 28 says, “Pause for owner approval before destructive content removal, broad indexability changes, material legal-policy changes or production deployment.” No approval is inferred for these material legal statements from routine technical remediation.
