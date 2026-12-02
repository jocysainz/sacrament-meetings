import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Oak Ridge Ward Sacrament Meeting Planner';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '64px',
          background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#bfdbfe',
            marginBottom: 16,
          }}
        >
          Oak Ridge Ward
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: 24,
          }}
        >
          Sacrament Meeting Planner
        </div>
        <div
          style={{
            fontSize: 30,
            color: '#dbeafe',
            maxWidth: 900,
          }}
        >
          Weekly agendas, hymns, speakers, ward business, and printable Sunday
          programs.
        </div>
      </div>
    ),
    { ...size }
  );
}