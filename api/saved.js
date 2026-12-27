// Shared counter. Needs an Upstash Redis store connected to the project in Vercel (Storage tab).
// GET: {on,total}. POST {n,v} adds a cancelled app, POST {n,undo:1} takes it back.
const crypto = require('crypto'), PRICES = require('../lib/prices.json');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error('store ' + r.status);
  return (await r.json()).result;
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !KEY) return res.status(200).json({ on: false });
  try {
    if (req.method === 'POST') {
      const { n, v, undo } = req.body || {}, m = Object.hasOwn(PRICES, n) ? PRICES[n] : 0;
      if (!m) return res.status(400).json({ error: 'unknown app' });
      // one visitor counts once for one app; the address is stored only as a hash
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
      const k = 'd:' + crypto.createHash('sha256').update(KEY + ip + n).digest('hex').slice(0, 32);
      if (undo) { const was = await redis('GETDEL', k); if (was) await redis('DECRBY', 'total', was); }
      else {
        const add = Math.round(Math.min(Math.max(0, Number(v) || 0), m * 1.5) * 12);
        if (add && await redis('SET', k, add, 'NX', 'EX', 2592000)) await redis('INCRBY', 'total', add);
      }
    }
    res.status(200).json({ on: true, total: Number(await redis('GET', 'total')) || 0 });
  } catch (e) { res.status(200).json({ on: false }); }
};
