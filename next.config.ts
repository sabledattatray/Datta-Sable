import type { NextConfig } from 'next';

// Local Windows verification can use next start without creating deployment symlinks.
// Linux deployment and CI retain the default standalone package.
const buildOutput = process.env.NEXT_BUILD_OUTPUT;
if (buildOutput && !['standalone', 'server'].includes(buildOutput)) {
  throw new Error('NEXT_BUILD_OUTPUT must be standalone or server.');
}

const nextConfig: NextConfig = {
  output: buildOutput === 'server' ? undefined : 'standalone',
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  // Keep development bundles separate from previously cached public asset URLs.
  ...(process.env.NODE_ENV === 'development' ? { assetPrefix: '/__dev-assets' } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
    minimumCacheTTL: 31536000,
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
    ],
  },
  experimental: {
    // Keep prerender workers within the hosted database's connection budget during production builds only.
    ...(process.env.NODE_ENV === 'production'
      ? {
          cpus: 1,
          staticGenerationMaxConcurrency: 1,
        }
      : {}),
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@mui/material',
      '@mui/x-data-grid',
      '@iconify/react',
      'dayjs',
      'echarts',
      'echarts-for-react',
    ],
  },
  transpilePackages: ['html-encoding-sniffer', '@exodus/bytes'],
  outputFileTracingIncludes: {
    '/Dattatray_Sable_Resume.pdf': ['./public/resume/master.pdf'],
    '/api/ebooks/:path*': ['./storage/ebooks/imports/*'],
  },
  outputFileTracingExcludes: {
    '/**': ['./output/**', './.pnpm-store/**', './storage/resumes/**', './resume-system/output/**', './resume-system/source/**', './resume-system/previews/**'],
  },
  async redirects() {
    return [
      {"source":"/blog/azure-data-factory-vs-microsoft-fabric-data-factory-2026-deep-dive","destination":"/blog/microsoft-fabric-data-factory-vs-azure-data-factory-feature-parity-cost-migration-strategy-in-2026","permanent":true},
      {"source":"/blog/power-bi-calculation-groups-enterprise-dax-architecture-performance-guide-2026","destination":"/blog/power-bi-calculation-groups-in-2026-enterprise-dax-architecture-dynamic-formatting-model-optimization","permanent":true},
      {"source":"/blog/microsoft-fabric-architecture-explained-complete-2026-guide","destination":"/blog/microsoft-fabric-architecture-explained-2026","permanent":true},
      {"source":"/blog/dp-600-study-guide-2026-fabric-analytics-engineer","destination":"/blog/dp-600-study-guide-2026","permanent":true},
      {"source":"/blog/microsoft-fabric-capacity-sizing-2026","destination":"/blog/microsoft-fabric-capacity-sizing-guide-2026","permanent":true},
      {"source":"/blog/microsoft-fabric-governance-guide","destination":"/blog/microsoft-fabric-governance-purview-guide-2026","permanent":true},
      {"source":"/blog/case-study-surgical-prompt-architecture-consistency","destination":"/blog/case-study-precision-prompt-architecture-consistency","permanent":true},
      {"source":"/blog/surgical-prompt-architecture-framework","destination":"/blog/precision-prompt-architecture-framework","permanent":true},
      {"source":"/blog/video-fabric-end-to-end","destination":"/blog/microsoft-fabric-architecture-explained-2026","permanent":true},
      {"source":"/blog/video-sql-tuning-live","destination":"/blog/sql-query-optimization-guide","permanent":true},
      {"source":"/blog/data-mesh-adoption-trends-2026","destination":"/blog/microsoft-fabric-medallion-architecture-guide","permanent":true},
      {"source":"/blog/global-data-privacy-regulations-2026","destination":"/blog/microsoft-fabric-governance-purview-guide-2026","permanent":true},
      {"source":"/blog/cdo-playbook-2026-strategy","destination":"/blog/strategic-bi-guide-india-2026","permanent":true},
      {"source":"/blog/self-healing-etl-pipelines","destination":"/blog/building-modular-ai-workflow-systems","permanent":true},
      {"source":"/blog/video-building-c-suite-dashboard","destination":"/blog/the-surgical-cockpit-bi-ux-design","permanent":true},
      {"source":"/blog/gartner-magic-quadrant-2026-bi","destination":"/blog/modern-bi-stack-2026","permanent":true},
      {
        source: '/certifications',
        destination: '/certification',
        permanent: true,
      },
      {
        source: '/tools/fabric-capacity-calculator',
        destination: '/blog/microsoft-fabric-capacity-sizing-guide-2026',
        permanent: true,
      },
      {
        source: '/blog/ai',
        destination: '/category/ai',
        permanent: true,
      },
      {
        source: '/fabric-roadmap',
        destination: '/blog/microsoft-fabric-career-roadmap-2026',
        permanent: true,
      },
      {
        source: '/fabric2026',
        destination: '/blog/free-microsoft-certifications-fabric-data-days-2026',
        permanent: true,
      },
      {
        source: '/blog/python-engineering-2026',
        destination: '/blog/scaling-the-forge-python-data-engineering',
        permanent: true,
      },
      {
        source: '/what-is-seo-in-digital-marketing-and-how-does-it-work-for-beginners',
        destination: '/blog/what-is-seo-digital-marketing-guide',
        permanent: true,
      },
      {
        source: '/7-best-seo-tools-in-2025',
        destination: '/blog/7-best-seo-tools-2025',
        permanent: true,
      },
      {
        source: '/top-5-free-tools-every-content-creator-should-be-using-in-2025',
        destination: '/blog/top-5-free-content-creator-tools-2025',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog-post',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/portfolio-item',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/live-dashboard',
        destination: '/analytics-live',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: '</llms.txt>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby", </llms-full.txt>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
      ...(process.env.NODE_ENV === 'production' ? [{
        // Framework scripts have their own cache policy; never cache dev chunks here.
        source: '/((?!_next(?:/|$)|api(?:/|$)|admin(?:/|$)|account(?:/|$)|checkout(?:/|$)|sign-in(?:/|$)|sign-up(?:/|$)|ebooks/(?:library|access|download|order|checkout)(?:/|$)).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
          },
          {
            key: 'X-LiteSpeed-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      }] : []),
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/fonts/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        // ads.txt must be accessible to Google AdSense crawlers at all times.
        // Short cache so updates (new ad networks) propagate within 24h.
        source: '/ads.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
      {
        source: '/(.*\.webp|.*\.avif|.*\.svg)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
