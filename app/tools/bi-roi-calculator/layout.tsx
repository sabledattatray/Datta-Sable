import type { Metadata } from 'next';
import SchemaScript from '@/components/SchemaScript';

export const metadata: Metadata = {
  title: { absolute: 'BI ROI Calculator — Estimate Reporting Capacity and Costs | Datta Sable' },
  description:
    'Free BI ROI Calculator by Datta Sable. Model reporting capacity, implementation costs, ongoing costs and illustrative first-year ROI using transparent assumptions.',
  keywords: ['BI ROI calculator', 'business intelligence ROI', 'data analytics ROI', 'BI investment calculator', 'analytics value calculator'],
  alternates: { canonical: 'https://dattasable.com/tools/bi-roi-calculator' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'BI ROI Calculator — Estimate Reporting Capacity and Costs',
    description: 'Explore illustrative reporting capacity and costs with explicit assumptions.',
    url: 'https://dattasable.com/tools/bi-roi-calculator',
    siteName: 'Datta Sable',
    type: 'website',
  },

  twitter: { card: 'summary_large_image', title: 'BI ROI Calculator — Estimate Reporting Capacity and Costs | Datta Sable', description: 'Free BI ROI Calculator by Datta Sable. Model reporting capacity, implementation costs, ongoing costs and illustrative first-year ROI using transparent assumptions.', images: ['/images/datta-sable-og.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaScript schema={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "BI ROI Calculator",
        "description": "Estimate reporting capacity, explicit implementation and running costs, and illustrative ROI.",
        "url": "https://dattasable.com/tools/bi-roi-calculator",
        "applicationCategory": "WebApplication",
        "operatingSystem": "Web",
        "browserRequirements": "Requires JavaScript",
        "featureList": [
          "ROI Percentage Calculation",
          "Capacity Value Estimate",
          "Hours Reclaimed Analysis",
          "Team Size & Salary Inputs",
          "Explicit Implementation and Running Costs"
        ],
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "author": { "@id": "https://dattasable.com/#person" },
        "publisher": { "@id": "https://dattasable.com/#organization" },
        "isPartOf": { "@id": "https://dattasable.com/#website" }
      }} />
      {children}
    </>
  );
}
