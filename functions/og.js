import { ImageResponse, loadGoogleFont } from 'workers-og';

let queue = Promise.resolve();
let fontPromise = null;

async function generate(name) {
  if (!fontPromise) fontPromise = loadGoogleFont({ family: 'Inter', weight: 800 });
  const font = await fontPromise;
  const size = name.length <= 12 ? 110 : name.length <= 20 ? 88 : name.length <= 30 ? 68 : 54;
  const html = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:1200px;height:630px;background-image:url(https://christmas.proviqtech.com/assets/og-bg.jpg);background-size:1200px 630px;font-family:Inter;padding-bottom:110px;">
    <div style="display:flex;font-size:${size}px;font-weight:800;color:#ffe082;text-align:center;">${name}</div>
    <div style="display:flex;margin-top:24px;font-size:52px;font-weight:800;color:#ffffff;text-align:center;">sent you a Christmas gift</div>
  </div>`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = new ImageResponse(html, { width: 1200, height: 630, fonts: [{ name: 'Inter', data: font, weight: 800, style: 'normal' }] });
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 5000) return buf;
    } catch (e) { /* retry: wasm init race on warm isolate */ }
    await new Promise(r => setTimeout(r, 300));
  }
  return null;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = (url.searchParams.get('from') || 'PROVIQ Technologies').slice(0, 40).replace(/[<>"&]/g, '');
  const name = raw.trim() || 'PROVIQ Technologies';
  const cache = caches.default;
  const cacheKey = new Request(url.toString());
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  let buf;
  queue = queue.then(async () => { buf = await generate(name); }).catch(() => {});
  await queue;
  if (!buf) {
    // Fallback: static background so sharing never breaks
    return fetch('https://christmas.proviqtech.com/assets/og-bg.jpg');
  }
  const res = new Response(buf, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
  context.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}
