// API de fotos de usuarios (Netlify Functions + Blobs).
//  POST /api/foto        {ean, img:"data:image/jpeg;base64,..."} -> guarda como PENDIENTE de revisión
//  GET  /api/fotos       -> lista de EAN con foto aprobada
//  GET  /api/f/:ean      -> imagen aprobada
//  GET  /api/admin?key=  -> pendientes (solo con ADMIN_KEY)
//  POST /api/admin       {key, accion:"aprobar"|"rechazar", id}
import { getStore } from '@netlify/blobs';
import { usuario, esAdmin } from './lib/auth.mjs';

const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', ...h } });
const eanOk = e => /^\d{8,14}$/.test(e || '');
const MAX_B64 = 160_000; // ~120 KB

export default async (req) => {
  const url = new URL(req.url), ruta = url.pathname.replace(/^\/api\//, '');
  const aprob = getStore('aprobadas'), pend = getStore('pendientes');

  if (req.method === 'GET' && ruta === 'fotos') {
    const { blobs } = await aprob.list();
    return json(blobs.map(b => b.key), 200, { 'cache-control': 'public, max-age=300' });
  }
  if (req.method === 'GET' && ruta.startsWith('f/')) {
    const ean = ruta.slice(2);
    if (!eanOk(ean)) return new Response('no', { status: 400 });
    const buf = await aprob.get(ean, { type: 'arrayBuffer' });
    if (!buf) return new Response('no', { status: 404 });
    return new Response(buf, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400' } });
  }
  if (req.method === 'POST' && ruta === 'foto') {
    let b; try { b = await req.json(); } catch { return json({ error: 'json' }, 400); }
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(b.img || '');
    if (!eanOk(b.ean) || !m || m[1].length > MAX_B64) return json({ error: 'datos inválidos' }, 400);
    if (await aprob.get(b.ean)) return json({ ok: true, ya: true });
    const { blobs } = await pend.list({ prefix: b.ean + '/' });
    if (blobs.length >= 3) return json({ ok: true, ya: true }); // ya hay suficientes para revisar
    const u = await usuario(req);
    await pend.set(`${b.ean}/${Date.now()}`, m[1], { metadata: { por: u?.email || 'anónimo' } });
    return json({ ok: true });
  }
  if (ruta === 'admin') {
    let body = {}; if (req.method === 'POST') { try { body = await req.json(); } catch { /* */ } }
    if (!(await esAdmin(req, url, body))) return json({ error: 'no autorizado' }, 401);
    if (req.method === 'GET') {
      const { blobs } = await pend.list();
      const out = []; for (const x of blobs.slice(0, 40)) { const md = await pend.getMetadata(x.key); out.push({ id: x.key, ean: x.key.split('/')[0], por: md?.metadata?.por || 'anónimo', img: 'data:image/jpeg;base64,' + await pend.get(x.key) }); }
      return json(out, 200, { 'cache-control': 'no-store' });
    }
    const [ean] = (body.id || '').split('/'); if (!eanOk(ean)) return json({ error: 'id' }, 400);
    if (body.accion === 'aprobar') {
      const b64 = await pend.get(body.id); if (!b64) return json({ error: 'no existe' }, 404);
      await aprob.set(ean, Uint8Array.from(atob(b64), c => c.charCodeAt(0)));
      const { blobs } = await pend.list({ prefix: ean + '/' }); for (const x of blobs) await pend.delete(x.key);
    } else await pend.delete(body.id);
    return json({ ok: true });
  }
  return new Response('not found', { status: 404 });
};

export const config = { path: ['/api/fotos', '/api/foto', '/api/f/*', '/api/admin'] };
