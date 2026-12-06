import { ImageResponse } from 'next/og';

export const alt = 'Datta Sable — Professional Links, Projects & Community';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0d0d12',
          color: '#f5f7fa',
          padding: 68,
          borderBottom: '12px solid #5ed9cb',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', color: '#5ed9cb', fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>
            DATTA SABLE · DATA | DESIGNING | ENGINEERING
          </div>
          <div style={{ display: 'flex', color: '#9aa4b2', fontSize: 22 }}>
            dattasable.com/links
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, letterSpacing: -2, lineHeight: 1.08 }}>
            Datta Sable
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: '#5ed9cb', fontWeight: 600 }}>
            Independent BI &amp; Automation Consultant · Microsoft Fabric Community Author
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 23, color: '#b9bec8' }}>
          Power BI · Microsoft Fabric · SQL · Python · Open-Source Platforms · Consulting
        </div>
      </div>
    ),
    size
  );
}
