-- Mission 100 Phase C: Additive Foreign-Key & Status Indexes
-- Non-destructive index additions only (zero table/column drops).
-- Note: For large high-traffic production tables, consider running with CONCURRENTLY outside a transaction block.

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "Session"("userId");

-- CreateIndex
CREATE INDEX "MentorshipRequest_cohortId_idx" ON "MentorshipRequest"("cohortId");

-- CreateIndex
CREATE INDEX "MentorshipRequest_trackId_idx" ON "MentorshipRequest"("trackId");

-- CreateIndex
CREATE INDEX "MentorshipRequest_status_idx" ON "MentorshipRequest"("status");

-- CreateIndex
CREATE INDEX "MentorshipFeedback_mentorshipId_idx" ON "MentorshipFeedback"("mentorshipId");

-- CreateIndex
CREATE INDEX "MentorshipProgress_mentorshipId_idx" ON "MentorshipProgress"("mentorshipId");

-- CreateIndex
CREATE INDEX "SubmittedProject_mentorshipId_idx" ON "SubmittedProject"("mentorshipId");

-- CreateIndex
CREATE INDEX "CommerceRefund_paymentId_idx" ON "CommerceRefund"("paymentId");

-- CreateIndex
CREATE INDEX "CommerceDownload_resourceId_idx" ON "CommerceDownload"("resourceId");

-- CreateIndex
CREATE INDEX "CommerceDownload_userId_idx" ON "CommerceDownload"("userId");
