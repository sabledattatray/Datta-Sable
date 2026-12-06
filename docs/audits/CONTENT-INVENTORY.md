# Content inventory

Source snapshot: 6 December 2026. No database export or data modification.

## Prisma entities

- `User`
- `AdminPasswordReset`
- `Account`
- `Session`
- `Project`
- `AnalyticsStat`
- `ContactMessage`
- `Post`
- `AuditLog`
- `PageView`
- `VerificationToken`
- `Page`
- `Testimonial`
- `Service`
- `Job`
- `Applicant`
- `SystemSetting`
- `Cohort`
- `CareerTrack`
- `MentorshipRequest`
- `MentorshipFeedback`
- `MentorshipProgress`
- `SubmittedProject`
- `MentorshipResource`
- `MentorshipToken`
- `Subscriber`
- `MarketingCampaign`
- `MarketingDelivery`
- `MarketingSuppression`
- `MarketingWorker`
- `CommerceProduct`
- `CommerceResource`
- `CommerceOrder`
- `CommerceOrderItem`
- `CommercePayment`
- `CommerceRefund`
- `CommerceWebhook`
- `CommerceEntitlement`
- `EbookProfile`
- `EbookCategory`
- `EbookCategoryLink`
- `EbookAsset`
- `EbookAccessToken`
- `EbookDownloadGrant`
- `EbookAccessMail`
- `CommerceEmail`
- `CommerceDownload`
- `CommerceLimit`
- `AiTopicOpportunity`
- `AiResearchBrief`
- `AiContentDraft`
- `AiQualityReport`
- `AiContentVersion`
- `AiPublishingSchedule`
- `AiProviderUsage`
- `DevelopmentCampaign`
- `DevelopmentLead`
- `CampaignAllocation`
- `DevelopmentProposal`
- `LeadActivity`
- `DevelopmentPayment`

## Repository sources

- `content/ebooks/import-catalog.json`
- `content/editorial/blog-editorial-review-2026-10-20.md`
- `content/editorial/blog-inventory-2026-10-20.json`
- `content/editorial/dp600-practice-companion.ts`
- `content/editorial/microsoft-fabric-free-certification-voucher-2026/draft.json`
- `content/editorial/microsoft-fabric-real-time-intelligence-guide/article.html`
- `content/editorial/microsoft-fabric-real-time-intelligence-guide/draft.json`
- `content/editorial/microsoft-fabric-real-time-intelligence-guide/validation.json`
- `content/editorial/microsoft-fabric-real-time-intelligence-guide.md`
- `content/editorial/revisions.ts`
- `data/architectures.ts`
- `data/audit.md`
- `data/chains.ts`
- `data/excelProjects.ts`
- `data/glossary.ts`
- `data/knowledge-graph.json`
- `data/knowledge.ts`
- `data/landing-pages.ts`
- `data/servicesData.ts`
- `data/templates.ts`

Blog: app/blog/data.ts and lib/blog-posts.ts; database publication state is authoritative. Project evidence: app/portfolio/data.ts and docs/portfolio/source-review.json. Connected CMS verification remains required.
