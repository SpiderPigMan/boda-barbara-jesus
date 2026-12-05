import { ImageResponse } from 'next/og';

export const alt = 'Bárbara & Jesús — 06 de Marzo · Finca Jardín de Acadi';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FAF8F2',
          padding: '44px',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Marco exterior verde oliva y ribete dorado */}
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid #C5A059',
            borderRadius: '24px',
            backgroundColor: '#F4EFE4',
            padding: '40px',
            position: 'relative',
          }}
        >
          {/* Emblema superior verde oliva */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '76px',
              height: '76px',
              borderRadius: '9999px',
              backgroundColor: '#586E26',
              border: '3px solid #C5A059',
              color: '#FAF8F2',
              fontSize: '26px',
              fontWeight: 700,
              marginBottom: '22px',
            }}
          >
            B&amp;J
          </div>

          <p
            style={{
              fontSize: '22px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#3F501A',
              margin: '0 0 14px 0',
            }}
          >
            ¡Nos casamos!
          </p>

          <h1
            style={{
              fontSize: '82px',
              fontWeight: 700,
              color: '#586E26',
              margin: '0 0 18px 0',
              lineHeight: 1.05,
            }}
          >
            Bárbara &amp; Jesús
          </h1>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              fontSize: '30px',
              color: '#3A3D32',
              marginTop: '8px',
            }}
          >
            <span>Sábado 06 de Marzo</span>
            <span style={{ color: '#C5A059' }}>•</span>
            <span>13:00 H</span>
          </div>

          <p
            style={{
              fontSize: '24px',
              color: '#626658',
              marginTop: '18px',
            }}
          >
            Finca Jardín de Acadi · Cubas de la Sagra, Madrid
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}