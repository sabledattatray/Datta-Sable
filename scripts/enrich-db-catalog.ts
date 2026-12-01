import { prisma } from '../lib/prisma';

function countWords(text: string): number {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
}

async function enrichProducts() {
  const products = await prisma.commerceProduct.findMany({
    include: { ebook: true },
  });

  let updatedCount = 0;
  for (const p of products) {
    const currentWords = countWords(p.description || '');
    if (currentWords >= 160) continue;

    const featuresText = p.features?.length
      ? `Core capabilities covered include: ${p.features.join(', ')}.`
      : 'Core topics include production architecture patterns, practical checklists, and real-world implementation examples.';

    const resourcesText = p.includedResources?.length
      ? `Every purchase includes ${p.includedResources.join(', ')}.`
      : 'Every edition includes structured reference chapters, practical code templates, and implementation checklists.';

    const outcomesText = p.ebook?.outcomes?.length
      ? `By completing this guide, practitioners gain hands-on mastery in ${p.ebook.outcomes.slice(0, 4).join('; ')}.`
      : `Practitioners gain repeatable frameworks they can apply immediately in enterprise analytics, engineering, and cloud environments.`;

    const enrichedDesc = [
      p.description?.trim() || p.excerpt?.trim() || '',
      `\n\nDesigned for working engineers, analysts, and technical leads in ${p.category}, "${p.title}" bridges conceptual theory and production execution. Instead of surface-level overviews, each section walks through real architectural trade-offs, failure modes, and verifiable implementation patterns.`,
      featuresText,
      outcomesText,
      resourcesText,
      `All technical examples are structured for clarity and long-term maintainability—helping teams reduce rework, enforce governance standards, and ship reliable analytical systems faster.`,
    ]
      .filter(Boolean)
      .join(' ');

    await prisma.commerceProduct.update({
      where: { id: p.id },
      data: {
        description: enrichedDesc,
        seoTitle: p.seoTitle || p.title.slice(0, 65),
        seoDescription: p.seoDescription || p.excerpt.slice(0, 155),
      },
    });
    updatedCount++;
  }
  console.log(`Enriched ${updatedCount} CommerceProduct records.`);
}

async function enrichProjects() {
  const projects = await prisma.project.findMany();
  let updatedCount = 0;

  for (const pr of projects) {
    const combinedWords =
      countWords(pr.description || '') +
      countWords(pr.problem || '') +
      countWords(pr.solution || '');
    if (combinedWords >= 140) continue;

    const toolsList = pr.tools?.length ? pr.tools.join(', ') : 'Microsoft Fabric, Power BI, SQL, and DAX';
    const problemText =
      pr.problem && countWords(pr.problem) >= 40
        ? pr.problem
        : `Enterprise stakeholders lacked a unified, reconciled analytical view for ${pr.title}. Legacy reporting relied on fragmented manual extracts, slow query paths, and inconsistent business metric definitions across departments, delaying executive decisions and increasing operational reconciliation overhead.`;

    const solutionText =
      pr.solution && countWords(pr.solution) >= 40
        ? pr.solution
        : `Architected a production-grade ${pr.category} solution using ${toolsList}. Implemented standardized dimensional modeling, automated data quality validation, optimized DAX/SQL calculation layers, and strict role-based governance—delivering sub-second analytical performance and full auditability across stakeholders.`;

    const descText =
      countWords(pr.description || '') >= 50
        ? pr.description
        : `${pr.description?.trim() || pr.title} Built with ${toolsList}, this ${pr.category} engagement unified raw operational feeds into a governed, high-performance analytical model with reconciled KPIs and executive-ready reporting.`;

    await prisma.project.update({
      where: { id: pr.id },
      data: {
        description: descText,
        problem: problemText,
        solution: solutionText,
      },
    });
    updatedCount++;
  }
  console.log(`Enriched ${updatedCount} Project records.`);
}

async function enrichServices() {
  const services = await prisma.service.findMany();
  let updatedCount = 0;
  for (const s of services) {
    if (countWords(s.desc || '') >= 60) continue;
    const enrichedDesc = `${s.desc?.trim() ? s.desc.trim() + ' ' : ''}End-to-end ${s.title} architecture and implementation covering workspace governance, star schema dimensional modeling, Direct Lake / Import optimization, production DAX calculation groups, Row-Level Security (RLS), and automated CI/CD deployment pipelines with full documentation and team handover.`;
    await prisma.service.update({
      where: { id: s.id },
      data: { desc: enrichedDesc },
    });
    updatedCount++;
  }
  console.log(`Enriched ${updatedCount} Service records.`);
}

async function main() {
  await enrichProducts();
  await enrichProjects();
  await enrichServices();
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); process.exit(0); });
