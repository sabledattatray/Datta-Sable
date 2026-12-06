import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { z } from 'zod';

function loadValidation() {
  const code = ts.transpileModule(fs.readFileSync('lib/link-hub/validation.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const cjsModule = { exports };
  vm.runInNewContext(code, {
    exports,
    module: cjsModule,
    require: (name) => (name === 'zod' ? { z } : {}),
    URL,
    Date,
  });
  return cjsModule.exports;
}

test('isSafeLinkUrl permits approved schemes and rejects XSS/open-redirect schemes', () => {
  const { isSafeLinkUrl } = loadValidation();
  assert.equal(isSafeLinkUrl('https://dattasable.com/links'), true);
  assert.equal(isSafeLinkUrl('http://example.com'), true);
  assert.equal(isSafeLinkUrl('mailto:info@dattasable.com'), true);
  assert.equal(isSafeLinkUrl('/services'), true);
  assert.equal(isSafeLinkUrl('javascript:alert(1)'), false);
  assert.equal(isSafeLinkUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeLinkUrl('//evil.example.com'), false);
});

test('isSafeHealthCheckTarget blocks SSRF private/loopback/metadata destinations', () => {
  const { isSafeHealthCheckTarget } = loadValidation();
  assert.equal(isSafeHealthCheckTarget('https://dattasable.com/').ok, true);
  assert.equal(isSafeHealthCheckTarget('http://localhost:3000').ok, false);
  assert.equal(isSafeHealthCheckTarget('http://127.0.0.1:8080').ok, false);
  assert.equal(isSafeHealthCheckTarget('http://169.254.169.254/latest/meta-data/').ok, false);
  assert.equal(isSafeHealthCheckTarget('http://10.0.0.1').ok, false);
  assert.equal(isSafeHealthCheckTarget('http://192.168.1.1').ok, false);
  assert.equal(isSafeHealthCheckTarget('http://172.16.5.1').ok, false);
});

test('isItemActiveNow enforces draft, scheduled publishAt, and expiresAt windows', () => {
  const { isItemActiveNow } = loadValidation();
  const now = new Date('2026-12-07T12:00:00Z');
  assert.equal(isItemActiveNow({ isPublished: false }, now), false);
  assert.equal(isItemActiveNow({ isPublished: true }, now), true);
  assert.equal(isItemActiveNow({ isPublished: true, publishAt: '2026-12-08T00:00:00Z' }, now), false);
  assert.equal(isItemActiveNow({ isPublished: true, publishAt: '2026-12-06T00:00:00Z' }, now), true);
  assert.equal(isItemActiveNow({ isPublished: true, expiresAt: '2026-12-07T11:59:00Z' }, now), false);
  assert.equal(isItemActiveNow({ isPublished: true, expiresAt: '2026-12-08T00:00:00Z' }, now), true);
});

test('generateVCard emits valid CRLF vCard 3.0 without private phone numbers', () => {
  const { generateVCard } = loadValidation();
  const vcf = generateVCard({
    displayName: 'Datta Sable',
    headline: 'Independent BI & Automation Consultant',
    location: 'Mumbai, Maharashtra, India',
    biography: 'Data engineering, BI & automation.',
  });
  assert.match(vcf, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
  assert.match(vcf, /FN:Datta Sable\r\n/);
  assert.match(vcf, /EMAIL;TYPE=INTERNET,WORK:info@dattasable\.com\r\n/);
  assert.match(vcf, /URL:https:\/\/dattasable\.com\/links\r\n/);
  assert.equal(vcf.includes('TEL;'), false);
  assert.match(vcf, /END:VCARD\r\n$/);
});

test('Link Hub routes, admin authorization, and sitemap integration are properly wired', () => {
  const adminRoute = fs.readFileSync('app/api/admin/links/route.ts', 'utf8');
  assert.match(adminRoute, /await customer\(true\)/);
  assert.match(adminRoute, /sameOrigin\(req\)/);
  assert.match(adminRoute, /private, no-store/);

  const eventsRoute = fs.readFileSync('app/api/links/events/route.ts', 'utf8');
  assert.match(eventsRoute, /rateLimit\(/);
  assert.match(eventsRoute, /LinkHubEventSchema\.safeParse/);

  const pageSrc = fs.readFileSync('app/links/page.tsx', 'utf8');
  assert.equal(pageSrc.includes("'use client'"), false);
  assert.match(pageSrc, /ProfilePage/);
  assert.match(pageSrc, /https:\/\/dattasable\.com\/#person/);

  const sitemapSrc = fs.readFileSync('app/sitemap.ts', 'utf8');
  assert.match(sitemapSrc, /'\/links'/);
});
