import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file, dependencies = {}) {
  const fixtureModule = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(source, {
    module: fixtureModule, exports: fixtureModule.exports, console: { warn() {} },
    require: name => {
      if (name in dependencies) return dependencies[name];
      throw new Error(`Unexpected dependency: ${name}`);
    },
  });
  return fixtureModule.exports;
}

function fixture() {
  let online = true;
  let uncached = 0;
  const source = Array.from({ length: 99 }, (_, i) => ({
    slug: `article-${i}`, title: `Article ${i}`, content: 'Reviewed article', published: true,
  }));
  const database = [...source, ...Array.from({ length: 30 }, (_, i) => ({
    slug: `cms-article-${i}`, title: `CMS article ${i}`, content: 'CMS content', published: true,
  })), { slug: 'free-website-development-launch-offer', content: 'Launch announcement', published: true }];
  const read = async callback => {
    if (!online) throw new Error('Database unreachable');
    return callback();
  };
  const api = load('lib/blog-posts.ts', {
    react: { cache: fn => fn },
    'next/server': { connection: async () => { uncached++; } },
    './blog-catalog': load('lib/blog-catalog.ts'),
    './editorial-content': { correctEditorialContent: post => post },
    '@/app/blog/data': { posts: source },
    '@/lib/prisma': { prisma: { post: {
      findMany: async () => read(() => database),
      findUnique: async ({ where }) => read(() => database.find(post => post.slug === where.slug)),
    } } },
  });
  return { api, setOnline: value => { online = value; }, uncached: () => uncached };
}

test('database catalog includes all 130 articles and the CMS-only launch announcement', async () => {
  const { api, uncached } = fixture();
  assert.equal((await api.getPublishedBlogPosts()).length, 130);
  assert.equal((await api.getPublishedBlogPostSummaries()).length, 130);
  assert.equal((await api.getPublishedBlogPost('free-website-development-launch-offer')).published, true);
  assert.equal(uncached(), 0);
});

test('database outages cannot cache the partial 99-post catalog or a missing CMS article', async () => {
  const { api, setOnline, uncached } = fixture();
  setOnline(false);
  assert.equal((await api.getPublishedBlogPosts()).length, 99);
  assert.equal((await api.getPublishedBlogPostSummaries()).length, 99);
  assert.equal(await api.getPublishedBlogPost('free-website-development-launch-offer'), null);
  assert.equal(uncached(), 3);
  setOnline(true);
  assert.equal((await api.getPublishedBlogPosts()).length, 130);
  assert.ok(await api.getPublishedBlogPost('free-website-development-launch-offer'));
});

test('build-time blog slugs remain available without a database or request scope', async () => {
  const {api,setOnline,uncached}=fixture();
  const online=await api.getPublishedBlogSlugs();
  setOnline(false);
  const offline=await api.getPublishedBlogSlugs();
  assert.deepEqual(online,offline);
  assert.equal(offline.length,99);
  assert.equal(uncached(),0,'Static route discovery must not call connection()');
});
