import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';
export const metadata: Metadata = {
  title: { absolute: 'Start a Project | Datta Sable Technology Consulting' },
  description: 'Discuss web development, custom applications, Power BI, Microsoft Fabric, data engineering and automation with independent technology consultant Datta Sable.',
  keywords: ['contact Datta Sable', 'BI consulting', 'data analytics consultant', 'Power BI developer', 'hire data analyst India'],
  alternates: {
    canonical: 'https://dattasable.com/contact',
  },
  openGraph: {
    title: 'Contact Datta Sable | BI Consulting & Data Analytics',
    description: 'Reach out for dashboard development, data analytics consulting, SQL automation, and Power BI projects. Available for freelance and enterprise engagements.',
    url: 'https://dattasable.com/contact',
    type: 'website',
    images: [{ url: '/images/dattasable.com.webp', width: 1200, height: 630, alt: 'Contact Datta Sable | BI Expert' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Datta Sable | BI Consulting',
    description: 'Available for freelance BI consulting. Dashboard development, SQL automation, Python ETL. Discuss your project scope and requirements.',
    images: ['/images/dattasable.com.webp'],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
