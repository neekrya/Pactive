import { ImageResponse } from 'next/og';

export const alt = 'Pactive: where consistency gets rewarded';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Og() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0d0d0c', color: '#fff' }}>
        <div style={{ display: 'flex', fontSize: 34 }}>Pactive</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 104, lineHeight: 1.05, letterSpacing: -4 }}><span>Where Consistency</span><span>Gets Rewarded</span></div>
        <div style={{ display: 'flex', gap: 8 }}>{Array.from({ length: 15 }, (_, i) => <div key={i} style={{ flex: 1, height: 26, background: '#fff' }} />)}</div>
      </div>
    ),
    size,
  );
}
