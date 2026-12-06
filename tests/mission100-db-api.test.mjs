import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('relational Prisma models have explicit foreign-key indexes', () => {
  const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
  for (const [model, idx] of [
    ['Session', '@@index([userId])'],
    ['MentorshipRequest', '@@index([cohortId])'],
    ['MentorshipFeedback', '@@index([mentorshipId])'],
    ['MentorshipProgress', '@@index([mentorshipId])'],
    ['SubmittedProject', '@@index([mentorshipId])'],
    ['CommerceRefund', '@@index([paymentId])'],
    ['CommerceDownload', '@@index([resourceId])'],
  ]) {
    const block = schema.match(new RegExp(`model\\s+${model}\\s*\\{[\\s\\S]*?\\n\\}`, 'm'));
    assert.ok(block, `Missing model ${model}`);
    assert.ok(block[0].includes(idx), `Missing ${idx} on ${model}`);
  }
});

test('mentorship initialization uses batch createMany instead of N+1 create loop', () => {
  const src = fs.readFileSync('app/api/mentorship/route.ts', 'utf8');
  assert.match(src, /prisma\.mentorshipProgress\.createMany\(/);
  assert.equal(src.includes('prisma.mentorshipProgress.create('), false);
});

test('sanitized admin API routes use Zod validation and do not leak raw error.message on 500', () => {
  const cat = fs.readFileSync('app/api/admin/category/route.ts', 'utf8');
  assert.match(cat, /CategoryActionSchema\.safeParse/);
  assert.equal(cat.includes('error.message'), false);

  const topic = fs.readFileSync('app/api/admin/topic-authority/route.ts', 'utf8');
  assert.equal(topic.includes('error.message'), false);

  const msg = fs.readFileSync('app/api/admin/messages/[id]/route.ts', 'utf8');
  assert.match(msg, /UpdateMessageSchema\.safeParse/);
});
