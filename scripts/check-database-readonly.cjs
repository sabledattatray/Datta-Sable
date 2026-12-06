require('@next/env').loadEnvConfig(process.cwd());
const { PrismaClient } = require('@prisma/client');
const fs = require('node:fs');
const prisma = new PrismaClient({ log: [] });
(async () => {
  const result = { checkedAt: new Date().toISOString(), provider: 'PostgreSQL', configured: Boolean(process.env.DATABASE_URL), scope: 'Read-only connection and migration metadata; optional published article export; no drafts, customer records or secret values exported' };
  try {
    const metadata = await prisma.$transaction(async tx => {
      await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY');
      const version = await tx.$queryRawUnsafe("SELECT current_setting('server_version') AS version");
      const migrationTable = await tx.$queryRawUnsafe("SELECT to_regclass('public._prisma_migrations') IS NOT NULL AS present");
      const migrations = migrationTable[0].present ? await tx.$queryRawUnsafe('SELECT COUNT(*)::integer AS total, COUNT(*) FILTER (WHERE finished_at IS NULL AND rolled_back_at IS NULL)::integer AS unfinished FROM "_prisma_migrations"') : [];
      const publicArticles = process.argv.includes('--public-content') ? await tx.post.findMany({ where: { published: true }, select: { slug: true, title: true, excerpt: true, content: true, category: true, image: true, date: true, updatedAt: true, readTime: true } }) : undefined;
      return { version: version[0].version, migrationTablePresent: migrationTable[0].present, migrationSummary: migrations[0] || null, publicArticles };
    }, { timeout: 30000 });
    if (metadata.publicArticles) {
      fs.mkdirSync('output/mission95-phase2', { recursive: true });
      fs.writeFileSync('output/mission95-phase2/published-content.json', JSON.stringify(metadata.publicArticles, null, 2));
      result.publishedArticleCount = metadata.publicArticles.length;
      delete metadata.publicArticles;
    }
    Object.assign(result, { connected: true, ...metadata });
  } catch (error) { Object.assign(result, { connected: false, code: typeof error.code === 'string' ? error.code : 'CONNECTION_UNAVAILABLE' }); }
  finally { await prisma.$disconnect(); }
  fs.mkdirSync('output/mission95-phase2', { recursive: true });
  fs.writeFileSync('output/mission95-phase2/database-readonly.json', JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  if (!result.connected) process.exitCode = 1;
})().catch(() => { console.error('Read-only diagnostic could not complete.'); process.exitCode = 1; });
