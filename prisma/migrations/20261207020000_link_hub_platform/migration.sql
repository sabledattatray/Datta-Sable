-- Additive migration for Link Hub platform (dattasable.com/links)

CREATE TABLE "LinkHubProfile" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "displayName" TEXT NOT NULL DEFAULT 'Datta Sable',
    "headline" TEXT NOT NULL DEFAULT 'Independent BI & Automation Consultant | Microsoft Fabric Community Blog Author',
    "biography" TEXT NOT NULL,
    "profileImage" TEXT NOT NULL DEFAULT '/images/author.webp',
    "location" TEXT NOT NULL DEFAULT 'Mumbai, Maharashtra, India',
    "expertise" TEXT NOT NULL DEFAULT 'Power BI · Microsoft Fabric · SQL · Python · Excel · Data Engineering · Application Development',
    "tagline" TEXT NOT NULL DEFAULT 'Data | Designing | Engineering',
    "availability" TEXT,
    "seoTitle" TEXT NOT NULL DEFAULT 'Datta Sable | Professional Links, Projects & Community',
    "seoDescription" TEXT NOT NULL,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "LinkHubProfile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LinkHubCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "LinkHubCategory_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LinkHubItem" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "secondaryUrl" TEXT,
    "secondaryLabel" TEXT,
    "icon" TEXT NOT NULL DEFAULT 'globe',
    "thumbnail" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "publishAt" TIMESTAMPTZ(6),
    "expiresAt" TIMESTAMPTZ(6),
    "healthStatus" TEXT NOT NULL DEFAULT 'VERIFIED',
    "lastCheckedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "LinkHubItem_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LinkHubEvent" (
    "id" TEXT NOT NULL,
    "itemId" TEXT,
    "eventType" TEXT NOT NULL,
    "categorySlug" TEXT,
    "referrerOrigin" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LinkHubEvent_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LinkHubCategory_slug_key" ON "LinkHubCategory"("slug");
CREATE INDEX "LinkHubCategory_sortOrder_isVisible_idx" ON "LinkHubCategory"("sortOrder", "isVisible");
CREATE INDEX "LinkHubItem_categoryId_sortOrder_idx" ON "LinkHubItem"("categoryId", "sortOrder");
CREATE INDEX "LinkHubItem_isPublished_isFeatured_idx" ON "LinkHubItem"("isPublished", "isFeatured");
CREATE INDEX "LinkHubEvent_eventType_createdAt_idx" ON "LinkHubEvent"("eventType", "createdAt");
CREATE INDEX "LinkHubEvent_itemId_createdAt_idx" ON "LinkHubEvent"("itemId", "createdAt");

ALTER TABLE "LinkHubItem" ADD CONSTRAINT "LinkHubItem_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "LinkHubCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LinkHubEvent" ADD CONSTRAINT "LinkHubEvent_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "LinkHubItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;
