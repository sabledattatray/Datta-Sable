import Script from 'next/script';
import { siteStructuredData } from '@/lib/site-structured-data';
import { googleConsentBootstrap } from '@/lib/google-consent';
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Viewport } from 'next';
import { Providers } from "@/components/Providers";
import ClientOnlyWrapper from "@/components/ClientOnlyWrapper";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import { getPublicTypography } from '@/lib/site-typography-store';
import PublicTypography from '@/components/PublicTypography';
import WebMcpProvider from '@/components/WebMcpProvider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://dattasable.com'),
  title: {
    template: '%s | Datta Sable',
    default: 'Datta Sable — Technology Consulting & Engineering',
  },
  description: "Independent technology consulting, web applications, business intelligence, Microsoft Fabric and automation by Datta Sable.",
  keywords: [
    "Datta Sable",
    "Microsoft Fabric",
    "Data Engineering",
    "Power BI",
    "SQL",
    "Next.js",
    "SEO"
  ],
  authors: [{ name: "Datta Sable" }],
  openGraph: {
    title: "Datta Sable — Technology Consulting & Engineering",
    description: "Independent technology consulting, web applications, business intelligence, Microsoft Fabric and automation.",
    url: "https://dattasable.com",
    siteName: "Datta Sable",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/dattasable.com.webp",
        width: 1200,
        height: 630,
        alt: "Datta Sable | Enterprise Data Engineer & Solution Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Datta Sable — Technology Consulting & Engineering",
    description: "Independent technology consulting, web applications, business intelligence, Microsoft Fabric and automation.",
    images: ["/images/dattasable.com.webp"],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.svg',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  verification: {
    google: "XV8qSN_qy63Tsmx3naTd1yXZr5CbLhaT22Xsmhf5cAw",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const typography = await getPublicTypography();

  return (
    <html lang="en" suppressHydrationWarning className="light">
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="google-adsense-account" content="ca-pub-4242010382827250" />
        {/* Machine-readable AI / LLM Context Discovery */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Context" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Full LLM Context" />
        <link rel="describedby" href="/llms.txt" title="LLM Site Overview" />
        {/* Preload the default site's above-the-fold fonts. Other fonts load when used. */}
        <link rel="preload" href="/fonts/syne-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/syne-latin-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/jetbrains-mono-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />

        <script
          id="json-ld"
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData).replace(/</g, '\u003c')
          }}
        />
        <script
          id="theme-init"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              ${googleConsentBootstrap}
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) theme = 'light';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {/* Third-Party Integrations preconnect and dns-prefetch */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        {/* Google AdSense Site Verification & Ad Engine */}
        <Script strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4242010382827250"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning style={{ background: 'var(--bg)' }}>
        <PublicTypography settings={typography} />
        <Providers ebooksEnabled={process.env.EBOOK_STORE_ENABLED === 'true' && process.env.EBOOK_STORE_NAV_ENABLED === 'true'}>
          <WebMcpProvider />
          <ThemeProvider>
            <main id="main-content">
              {children}
            </main>
            <ClientOnlyWrapper />

            {/* High-Performance Third-Party Script Optimization */}
            <PerformanceOptimizer
              googleAnalyticsId="G-Q4GEY4N9WN"
              googleSignInClientId={process.env.GOOGLE_ID || ""}
            />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
