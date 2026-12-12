// POST /api/contact — one plain-text message, always to Chris.
const MAX_BYTES = 24 * 1024; // Enough for 4,000 JSON-escaped characters.
const attempts = new Map();
let minute;

// Best-effort burst protection within a warm function instance.
function rateLimited(req) {
  const now = Math.floor(Date.now() / 60000);
  if (minute !== now) {
    minute = now;
    attempts.clear();
  }
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress;
  const count = attempts.get(ip) || 0;
  if (count >= 3 || (!count && attempts.size >= 100)) return true;
  attempts.set(ip, count + 1);
  return false;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405);
  }

  const { origin, host } = req.headers;
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  if (origin && origin !== `${protocol}://${host}`) return fail(403);
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return fail(415);
  }
  if (Number(req.headers['content-length']) > MAX_BYTES) return fail(413);

  let body;
  try {
    // Vercel parses JSON lazily when the body is first read.
    body = req.body;
  } catch {
    return fail(400);
  }
  if (typeof body?.message !== 'string' ||
      Object.keys(body).some(key => key !== 'message' && key !== 'website') ||
      (body.website !== undefined && body.website !== '')) return fail(400);
  if (Buffer.byteLength(body.message) > MAX_BYTES) return fail(413);
  const message = body.message.trim();
  if (!message || message.length > 4000) return fail(400);

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!key || !from) return fail(503);
  if (rateLimited(req)) {
    res.setHeader('Retry-After', '60');
    return fail(429);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(6500),
      body: JSON.stringify({
        from,
        to: ['chris@chrishall.co'],
        subject: 'New website inquiry',
        text: message
      })
    });
    if (!response.ok) return fail(502);
    const result = await response.json();
    if (typeof result?.id !== 'string' || !result.id.trim()) return fail(502);
  } catch {
    // Transport errors may contain private text. Keep them out of logs and responses.
    return fail(502);
  }
  return res.status(200).json({ ok: true });
};
