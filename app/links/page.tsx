import type { Metadata } from 'next';
import { getPublicLinkHubData } from '@/lib/link-hub/service';
import LinksHubClient from '@/components/links/LinksHubClient';

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPublicLinkHubData();

  const title = profile.seoTitle.includes('Datta Sable')
    ? { absolute: profile.seoTitle }
    : profile.seoTitle;

  return {
    title,
    description: profile.seoDescription,
    alternates: {
      canonical: 'https://dattasable.com/links',
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: profile.seoTitle,
      description: profile.seoDescription,
      url: 'https://dattasable.com/links',
      siteName: 'Datta Sable',
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: profile.seoTitle,
      description: profile.seoDescription,
    },
  };
}

export default async function LinksPage() {
  const { profile, categories, featuredItems } = await getPublicLinkHubData();

  // Reference the existing canonical @id (#person) rather than creating a conflicting duplicate Person entity.
  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': 'https://dattasable.com/links#profilepage',
    url: 'https://dattasable.com/links',
    name: profile.seoTitle,
    description: profile.seoDescription,
    mainEntity: {
      '@id': 'https://dattasable.com/#person',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <LinksHubClient
        profile={profile}
        categories={categories}
        featuredItems={featuredItems}
      />
    </>
  );
}
