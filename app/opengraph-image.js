import { ImageResponse } from 'next/og';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sofia AI Consulting';
export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#05060a', color: '#f4f5ff' }}>
      <div style={{ fontSize: 40, color: '#22d3ee' }}>SOFIA AI CONSULTING</div>
      <div style={{ fontSize: 76, marginTop: 24 }}>Smarter tools. More clients. Less busywork.</div>
    </div>, size);
}
