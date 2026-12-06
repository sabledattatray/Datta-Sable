import LogoIcon from '@/components/LogoIcon';
import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // Dynamic parameters (sanitized & bounded to prevent layout overflow)
    const rawTitle = (searchParams.get('title') || 'Datta Sable | BI & Data Expert').trim();
    const title = rawTitle.length > 140 ? `${rawTitle.slice(0, 137)}...` : rawTitle;
    const category = (searchParams.get('category') || 'Technical Insights').trim().slice(0, 40);
    const date = (searchParams.get('date') || '').trim().slice(0, 30);
    const titleFontSize = title.length > 65 ? '48px' : title.length > 42 ? '58px' : '68px';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            backgroundColor: '#000',
            backgroundImage: 'radial-gradient(circle at 25% 25%, #111 0%, #000 100%)',
            padding: '80px',
            position: 'relative',
          }}
        >
          {/* Decorative Grid Background */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              opacity: 0.1,
              backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Accents */}
          <div style={{ position: 'absolute', top: 40, left: 40, width: 2, height: 100, backgroundColor: 'var(--accent)', display: 'flex' }} />
          <div style={{ position: 'absolute', top: 40, left: 40, width: 100, height: 2, backgroundColor: 'var(--accent)', display: 'flex' }} />

          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
            <div
              style={{
                display: 'flex',
                backgroundColor: 'var(--accent)',
                color: '#000',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
              }}
            >
              {category}
            </div>
            {date ? (
              <div style={{ display: 'flex', color: '#888', marginLeft: '20px', fontSize: '18px', fontWeight: 700 }}>
                {date}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: titleFontSize,
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.15,
              marginBottom: '40px',
              maxWidth: '960px',
            }}
          >
            {title}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginTop: 'auto' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 900,
                letterSpacing: '0.05em',
              }}
            >
              <LogoIcon size={60} className="" inkColor="#ffffff" color="#5ed9cb" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '20px' }}>
              <div style={{ display: 'flex', color: '#fff', fontSize: '24px', fontWeight: 700 }}>Datta Sable</div>
              <div style={{ display: 'flex', color: 'var(--accent)', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                BI &amp; Data Engineering Architect
              </div>
            </div>
          </div>

          {/* Branding Logo Corner */}
          <div
            style={{
              position: 'absolute',
              bottom: 40,
              right: 40,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', color: '#fff', fontSize: '20px', fontWeight: 700, letterSpacing: '0.05em' }}>
              DATTASABLE<span style={{ color: 'var(--accent)' }}>.COM</span>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
        },
      }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    console.error('OG image generation failed:', message);
    return new Response('Failed to generate the image', {
      status: 500,
    });
  }
}
