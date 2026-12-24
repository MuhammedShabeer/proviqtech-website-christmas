import { ImageResponse } from 'workers-og';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = (url.searchParams.get('from') || 'PROVIQ Technologies').slice(0, 40).replace(/[<>"&]/g, '');
  const name = raw.trim() || 'PROVIQ Technologies';
  const size = name.length <= 12 ? 110 : name.length <= 20 ? 88 : name.length <= 30 ? 68 : 54;
  const font = await fetch('https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiA.ttf').then(r => r.arrayBuffer());
  const html = `
  <div style="display:flex;position:relative;width:1200px;height:630px;font-family:Inter;">
    <img src="https://christmas.proviqtech.com/assets/og-bg.jpg" width="1200" height="630" style="position:absolute;top:0;left:0;" />
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:1200px;height:520px;padding:40px 70px;">
      <div style="display:flex;font-size:${size}px;font-weight:800;color:#ffe082;text-align:center;line-height:1.05;text-shadow:4px 5px 0 #6e000a;">${name}</div>
      <div style="display:flex;margin-top:26px;font-size:52px;font-weight:700;color:#ffffff;text-align:center;">sent you a Christmas gift</div>
    </div>
  </div>`;
  return new ImageResponse(html, {
    width: 1200, height: 630,
    fonts: [{ name: 'Inter', data: font, weight: 700, style: 'normal' }],
    headers: { 'cache-control': 'public, max-age=86400' }
  });
}
