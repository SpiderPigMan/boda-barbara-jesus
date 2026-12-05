import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '9999px',
          backgroundColor: '#586E26',
          border: '4px solid #C5A059',
          color: '#FAF8F2',
          fontSize: '24px',
          fontWeight: 700,
          fontFamily: 'Georgia, serif',
        }}
      >
        B&amp;J
      </div>
    ),
    {
      ...size,
    }
  );
}