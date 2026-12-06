import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('admin MFA route enforces admin authentication, same-origin, rate limiting, and no-store headers', () => {
  const src = fs.readFileSync('app/api/admin/mfa/route.ts', 'utf8');
  assert.match(src, /await customer\(true\)/);
  assert.match(src, /sameOrigin\(req\)/);
  assert.match(src, /rateLimit\(/);
  assert.match(src, /Cache-Control['"]:\s*['"]private, no-store['"]/);
});

test('mentorship resume upload never uses public Vercel Blob access or public/uploads/resumes', () => {
  const src = fs.readFileSync('app/api/mentorship/route.ts', 'utf8');
  assert.equal(src.includes("access: 'public'"), false);
  assert.equal(src.includes("'public', 'uploads', 'resumes'"), false);
  assert.match(src, /storage.*mentorship-resumes|mentorship-resumes/);
});

test('admin mentorship resume endpoint enforces admin auth and prevents path traversal', () => {
  const src = fs.readFileSync('app/api/admin/mentorship/resume/route.ts', 'utf8');
  assert.match(src, /await customer\(true\)/);
  assert.match(src, /path\.basename\(/);
  assert.match(src, /!fullPath\.startsWith\(/);
  assert.match(src, /private, no-store/);
});

test('security-sensitive server routes and middleware avoid Math.random()', () => {
  for (const file of ['middleware.ts', 'lib/whatsapp.ts', 'app/api/apply/route.ts']) {
    const src = fs.readFileSync(file, 'utf8');
    assert.equal(src.includes('Math.random'), false, `Unexpected Math.random() in ${file}`);
  }
});
