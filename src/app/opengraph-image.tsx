import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name} - Insulation Mats, Rubber Sheets & Gland Packing, Vadodara`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: 80, background: '#0f2a3f', color: '#fff',
          borderBottom: '16px solid #f2a30f',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: '#f2a30f', textTransform: 'uppercase' }}>
          Industrial Supplier · Vadodara, Gujarat
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>{SITE.name}</div>
        <div style={{ fontSize: 40, marginTop: 28, color: 'rgba(255,255,255,0.8)' }}>
          Electrical insulation mats · Rubber sheets · Gland packing · Rubber hoses
        </div>
      </div>
    ),
    size,
  );
}
