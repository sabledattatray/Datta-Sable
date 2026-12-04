import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Dashboard Gallery — Interactive BI & Excel Projects',
  description: 'Explore Datta Sable’s interactive dashboard demonstrations, downloadable Excel project models, and clearly credited visualization references. Filter by industry and tool.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://dattasable.com/dashboards' },

  openGraph: { title: 'Dashboard Gallery — Interactive BI & Excel Projects', description: 'Explore Datta Sable’s interactive dashboard demonstrations, downloadable Excel project models, and clearly credited visualization references. Filter by industry and tool.', url: 'https://dattasable.com/dashboards', type: 'website', images: [{ url: '/images/dattasable.com.webp', width: 1200, height: 630, alt: 'Datta Sable technology consulting' }] },
  twitter: { card: 'summary_large_image', title: 'Dashboard Gallery — Interactive BI & Excel Projects', description: 'Explore Datta Sable’s interactive dashboard demonstrations, downloadable Excel project models, and clearly credited visualization references. Filter by industry and tool.', images: ['/images/dattasable.com.webp'] },
};
export default function DashboardsLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
