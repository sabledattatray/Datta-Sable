const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
function assertIsolated() {
  if (process.env.PHASE2_STAGING_CONFIRM !== 'isolated-synthetic-only') throw Error('Explicit isolated staging flag is required.');
  const database = new URL(process.env.DATABASE_URL || '');
  if (!['localhost', '127.0.0.1', 'postgres'].includes(database.hostname) || !/^\/(quality|phase2_staging)$/.test(database.pathname)) throw Error('Only the explicitly named local quality database is permitted.');
}
assertIsolated();
const prisma = new PrismaClient();
(async () => {
  const password = await bcrypt.hash('QualityOnly-Passphrase-2026!', 10);
  for (const role of ['ADMIN', 'USER']) {
    const email = `phase2-${role.toLowerCase()}@example.test`;
    await prisma.user.upsert({ where: { email }, create: { email, name: 'Synthetic staging fixture', role, password, emailVerified: new Date() }, update: { role, password, emailVerified: new Date() } });
  }
  await prisma.post.upsert({ where: { slug: 'free-website-development-launch-offer' }, create: { slug: 'free-website-development-launch-offer', title: 'Synthetic CI campaign article', category: 'Engineering', excerpt: 'An isolated fixture for the campaign discovery link.', content: '<h2>Isolated campaign fixture</h2><p>Synthetic content used only in the ephemeral CI database to verify that campaign navigation reaches a published article. No production content or customer data is copied.</p>', published: true, date: '6 December 2026' }, update: { published: true } });
  console.log('Isolated synthetic staging accounts prepared. No external email or payment provider called.');
})().finally(() => prisma.$disconnect());
