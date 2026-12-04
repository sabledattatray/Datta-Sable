import { prisma } from '@/lib/prisma';

export async function getOperationsHealth() {
  const overdue = new Date(Date.now() - 15 * 60000);
  const followup = new Date(Date.now() - 48 * 3600000);
  const checks = await Promise.allSettled([
    prisma.contactMessage.count({ where: { status: 'UNREAD', createdAt: { lt: followup } } }),
    prisma.commerceEmail.count({ where: { status: { in: ['FAILED', 'UNCERTAIN'] } } }),
    prisma.commerceEmail.count({ where: { status: { in: ['PENDING', 'RETRY'] }, nextAttemptAt: { lt: overdue } } }),
    prisma.commerceWebhook.count({ where: { status: 'FAILED' } }),
  ]);
  const definitions = [
    { label: 'Inquiries awaiting follow-up · 48h+', href: '/admin/messages' },
    { label: 'Receipt emails needing review', href: '/admin/email-logs' },
    { label: 'Overdue receipt queue · 15m+', href: '/admin/email-logs' },
    { label: 'Failed payment reconciliation jobs', href: '/admin/payments' },
  ];
  return { updatedAt: new Date().toISOString(), checks: definitions.map((definition, index) => ({ ...definition, count: checks[index].status === 'fulfilled' ? checks[index].value : null })) };
}
