const apiHandler = require('./api/index.js');

function makeRes(onDone) {
  let status = 200;
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  return {
    status(code) { status = code; return this; },
    setHeader(k, v) { headers[k] = v; },
    json(obj) { onDone(new Response(JSON.stringify(obj), { status, headers })); },
    end(body = '') { onDone(new Response(body, { status, headers })); },
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Sync env for CommonJS api/index.js on Workers
    globalThis.process = globalThis.process || { env: {} };
    Object.assign(process.env, env);

    if (url.pathname === '/api') {
      const rawBody = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.text();
      const req = {
        method: request.method,
        headers: Object.fromEntries(request.headers.entries()),
        body: rawBody,
      };
      return new Promise((resolve, reject) => {
        const res = makeRes(resolve);
        Promise.resolve(apiHandler(req, res)).catch(reject);
      });
    }

    return env.ASSETS.fetch(request);
  },
};
