import 'server-only';
import { unstable_cache } from 'next/cache';
import { z } from 'zod';
import { prisma } from './prisma';

const profileSchema = z.object({
  available: z.boolean().default(true),
  availability: z.string().max(160).default('Available for freelance projects and remote contracts.'),
  heading: z.string().min(1).max(160).default('Engineering Data. Building Intelligence.'),
  introduction: z.string().max(500).default('I build reliable data platforms, business intelligence solutions, engineering tools and automation systems that turn complex information into practical business decisions.'),
  description: z.string().max(500).default('I help businesses build reliable digital systems, automate repetitive operations and turn complex data into practical decisions.'),
});
export type ConsultingProfile = z.infer<typeof profileSchema>;
export const getConsultingProfile = unstable_cache(async (): Promise<ConsultingProfile> => {
  const defaults = profileSchema.parse({ available: process.env.CONSULTING_AVAILABLE !== 'false' });
  try {
    const setting = await prisma.systemSetting.findUnique({ where: { key: 'consulting_homepage_v1' } });
    return setting ? profileSchema.parse({ ...defaults, ...JSON.parse(setting.value) }) : defaults;
  } catch { return defaults; }
}, ['consulting-homepage-v1'], { revalidate: 300, tags: ['consulting-homepage'] });
