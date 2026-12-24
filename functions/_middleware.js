export async function onRequest(context) {
  const url = new URL(context.request.url);
  const response = await context.next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const raw = (url.searchParams.get('from') || 'PROVIQ Technologies').slice(0, 40).replace(/[<>"&]/g, '');
  const name = raw.trim() || 'PROVIQ Technologies';
  const title = `${name} sent you a Christmas gift 🎄`;
  const desc = 'A Christmas carol is coming to your door. Open it with your sound on 🔊';
  const img = 'https://christmas.proviqtech.com/og?from=' + encodeURIComponent(name);
  return new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(title); } })
    .on('meta[property="og:title"]', { element(e) { e.setAttribute('content', title); } })
    .on('meta[property="og:description"]', { element(e) { e.setAttribute('content', desc); } })
    .on('meta[name="description"]', { element(e) { e.setAttribute('content', desc); } })
    .on('meta[property="og:image"]', { element(e) { e.setAttribute('content', img); } })
    .on('meta[name="twitter:title"]', { element(e) { e.setAttribute('content', title); } })
    .on('meta[name="twitter:description"]', { element(e) { e.setAttribute('content', desc); } })
    .on('meta[name="twitter:image"]', { element(e) { e.setAttribute('content', img); } })
    .transform(response);
}
