import type { Metadata } from 'next';
const title = 'Rider Operations Dashboard | Datta Sable';
const description = 'Explore a demonstration dashboard for rider operations, delivery performance and workforce reporting.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: 'https://dattasable.com/dashboards/rider-ops' }, openGraph: { title, description, url: 'https://dattasable.com/dashboards/rider-ops', type: 'website', images: ['/images/dattasable.com.webp'] }, twitter: { card: 'summary_large_image', title, description, images: ['/images/dattasable.com.webp'] } };
export default function RiderOpsLayout({ children }: { children: React.ReactNode }) { return children; }
