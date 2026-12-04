import { Metadata } from 'next';
import FAQClientPage from './FAQClientPage';
import { getDynamicPage } from '@/lib/dynamic-page';
import DynamicPageRenderer from '@/components/DynamicPageRenderer';

export const metadata: Metadata = {
  title: { absolute: 'Frequently Asked Questions (FAQ) | Datta Sable' },
  description: 'Find answers to common questions about Business Intelligence services, Power BI optimization, SQL automation, project timelines, and engagement models.',
  alternates: { canonical: 'https://dattasable.com/faq' },

  openGraph: { title: 'Frequently Asked Questions (FAQ) | Datta Sable', description: 'Find answers to common questions about Business Intelligence services, Power BI optimization, SQL automation, project timelines, and engagement models.', url: 'https://dattasable.com/faq', type: 'website', images: [{ url: '/images/dattasable.com.webp', width: 1200, height: 630, alt: 'Datta Sable technology consulting' }] },
  twitter: { card: 'summary_large_image', title: 'Frequently Asked Questions (FAQ) | Datta Sable', description: 'Find answers to common questions about Business Intelligence services, Power BI optimization, SQL automation, project timelines, and engagement models.', images: ['/images/dattasable.com.webp'] },
};

export default async function FAQPage() {
  const dynamicPage = await getDynamicPage('faq');
  if (dynamicPage) {
    return <DynamicPageRenderer title={dynamicPage.title} excerpt={dynamicPage.excerpt} content={dynamicPage.content} />;
  }

  return <FAQClientPage />;
}
