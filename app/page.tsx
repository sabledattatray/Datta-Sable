import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import ConsultingHome from '@/components/home/ConsultingHome';
import { getPublishedBlogPostSummaries } from '@/lib/blog-posts';
import { getCampaignSnapshot } from '@/lib/development-initiative/service';
import { getConsultingProfile } from '@/lib/consulting-profile';
import styles from '@/components/home/ConsultingHome.module.css';

export const revalidate = 300;
const title = 'Datta Sable | BI Consultant, Web Developer & Automation Specialist';
const description = 'Independent technology consultant specializing in web development, Power BI, Microsoft Fabric, data engineering and business automation. Available for freelance and remote projects.';
export const metadata: Metadata = {
  title: { absolute: title }, description,
  openGraph: { title, description, url: 'https://dattasable.com', type: 'website', images: [{ url: '/images/dattasable.com.webp', width: 1200, height: 630, alt: 'Datta Sable — Independent Technology Consultant' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/dattasable.com.webp'] },
  alternates: { canonical: 'https://dattasable.com' },
};
export default async function HomePage() {
  const [posts, campaign, profile] = await Promise.all([
    getPublishedBlogPostSummaries().catch(() => []),
    getCampaignSnapshot().catch(() => null),
    getConsultingProfile(),
  ]);
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': 'https://dattasable.com/#home',
    url: 'https://dattasable.com', name: title, description,
    isPartOf: { '@id': 'https://dattasable.com/#website' }, about: { '@id': 'https://dattasable.com/#person' },
    mainEntity: { '@type': 'Service', name: 'Independent technology consulting & engineering', provider: { '@id': 'https://dattasable.com/#person' }, serviceType: ['Web development', 'Business intelligence', 'Microsoft Fabric', 'Data engineering', 'Business automation'], url: 'https://dattasable.com/services' },
  };
  return <div className={styles.page} data-typography-reference data-consulting-home>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }} />
    <a className="consulting-skip-link" href="#consulting-content">Skip to content</a>
    <Navbar />
    <div id="consulting-content" tabIndex={-1}>
      <Hero profile={profile} />
      <ConsultingHome posts={posts.slice(0, 3)} articleCount={posts.length} categoryCount={new Set(posts.map(post => post.category)).size} campaignActive={Boolean(campaign?.isActive && campaign.bannerEnabled)} />
    </div>
    <Footer />
  </div>;
}
