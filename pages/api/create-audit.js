import { createAudit } from '../../lib/store';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  // Fetch website HTML via allorigins proxy
  let htmlSnapshot = '';
  try {
    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
    const fetchRes = await fetch(proxyUrl, {
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SiteScope/1.0)' },
    });
    if (!fetchRes.ok) {
      throw new Error(`allorigins returned HTTP ${fetchRes.status}`);
    }
    const rawHtml = await fetchRes.text();
    htmlSnapshot = rawHtml.substring(0, 8000);
    console.log(`[create-audit] HTML snapshot captured: ${htmlSnapshot.length} chars for ${url}`);
  } catch (err) {
    console.error('[create-audit] Failed to fetch HTML:', err.message);
    htmlSnapshot = '';
  }

  const audit = createAudit({ url, html_snapshot: htmlSnapshot });

  // Trigger run-audit in background (non-blocking)
  const baseUrl = `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}`;
  fetch(`${baseUrl}/api/run-audit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: audit.id }),
  }).catch((err) => console.error('Background audit trigger error:', err));

  return res.status(200).json({ id: audit.id });
}
