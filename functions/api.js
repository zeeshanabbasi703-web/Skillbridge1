// Cloudflare Pages Function: serves POST /api
// Reuses the same backend code as Vercel (api/index.js at the repo root).
import handler from '../api/index.js';

export async function onRequest({ request }) {
  const req = {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    body: request.method === 'POST' ? await request.text() : '',
  };
  let status = 200;
  let out = { error: 'Server error' };
  const res = {
    status(c) { status = c; return this; },
    json(o) { out = o; return this; },
  };
  await handler(req, res);
  return new Response(JSON.stringify(out), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
