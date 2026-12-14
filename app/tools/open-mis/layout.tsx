import type { Metadata } from 'next';
import SchemaScript from '@/components/SchemaScript';

export const metadata: Metadata = {
  title: { absolute: 'Open MIS — Interactive Reporting Demo | Datta Sable' },
  description:
    'Explore synthetic reporting scenarios, preset KPI cards, category distributions and illustrative Excel formulas in the Open MIS demo.',
  keywords: ['MIS reporting tool', 'management information system', 'corporate analytics simulation', 'KPI reporting dashboard', 'business intelligence simulation'],
  alternates: { canonical: 'https://dattasable.com/tools/open-mis' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Open MIS — Executive Analytics & Reporting Engine | Datta Sable',
    description: 'Explore synthetic reporting scenarios and illustrative formulas. No spreadsheet upload or live customer data.',
    url: 'https://dattasable.com/tools/open-mis',
    siteName: 'Datta Sable',
    type: 'website',
  },

  twitter: { card: 'summary_large_image', title: 'Open MIS — Interactive Reporting Demo | Datta Sable', description: 'Synthetic KPI examples, category distributions and illustrative Excel formulas.', images: ['/images/datta-sable-og.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaScript schema={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "Open MIS",
        "description": "Interactive demonstration of synthetic reporting scenarios, preset KPI cards and illustrative Excel formulas.",
        "url": "https://dattasable.com/tools/open-mis",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "browserRequirements": "Requires JavaScript",
        "featureList": [
          "Synthetic reporting scenario selection",
          "Preset KPI cards",
          "Example category distributions",
          "Illustrative Excel formula explanations"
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

