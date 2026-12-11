// API de Thrift: usuarios, reportes de precio, estadísticas y panel admin.
//  POST /api/yo        (Bearer) -> registra/actualiza al usuario, devuelve {rol}
//  POST /api/reporte   {ean,tienda,precio,real,tipo,nota,fecha} -> guarda reporte
//  POST /api/visita    {} -> suma una visita del día (estadística anónima)
//  GET  /api/stats     (admin) -> usuarios, visitas, reportes, fotos pendientes
//  GET  /api/reportes  (admin) / POST /api/reportes {id,accion:"resolver"}
import { getStore } from '@netlify/blobs';
import { usuario, esAdmin } from './lib/auth.mjs';

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const TIPOS = ['precio', 'otro', 'baja', 'otro_problema'];

export default async (req) => {
  const url = new URL(req.url), ruta = url.pathname.replace(/^\/api\//, '');
  const usuarios = getStore('usuarios'), reportes = getStore('reportes'), visitas = getStore('visitas');
  let body = {}; if (req.method === 'POST') { try { body = await req.json(); } catch { /* vacío */ } }

  if (req.method === 'POST' && ruta === 'yo') {
    const u = await usuario(req); if (!u) return json({ error: 'no autenticado' }, 401);
    const prev = await usuarios.get(u.uid, { type: 'json' });
    await usuarios.setJSON(u.uid, { email: u.email, nombre: u.nombre, alta: prev?.alta || new Date().toISOString(), ultimo: new Date().toISOString() });
    return json({ rol: u.admin ? 'admin' : 'usuario' });
  }

  if (req.method === 'POST' && ruta === 'borrar') {          // derecho de supresión: borra al usuario y lo suyo pendiente
    const u = await usuario(req); if (!u) return json({ error: 'no autenticado' }, 401);
    await usuarios.delete(u.uid);
    for (const b of (await reportes.list()).blobs) { const r = await reportes.get(b.key, { type: 'json' }); if (r?.por === u.email) await reportes.delete(b.key); }
    const pend = getStore('pendientes');
    for (const b of (await pend.list()).blobs) { const md = await pend.getMetadata(b.key); if (md?.metadata?.por === u.email) await pend.delete(b.key); }
    return json({ ok: true });
  }

  if (req.method === 'POST' && ruta === 'visita') {
    const dia = new Date().toISOString().slice(0, 10), n = (await visitas.get(dia, { type: 'json' })) || 0;
    await visitas.setJSON(dia, n + 1);
    return json({ ok: true });
  }

  if (req.method === 'POST' && ruta === 'reporte') {
    const ean = String(body.ean || ''), precio = Number(body.precio);
    if (!/^\d{8,14}$/.test(ean) || !(precio > 0) || !TIPOS.includes(body.tipo)) return json({ error: 'datos inválidos' }, 400);
    const u = await usuario(req);
    const id = `${ean}/${Date.now()}`;
    await reportes.setJSON(id, { ean, tienda: String(body.tienda || '').slice(0, 120), precio, real: Number(body.real) || null, tipo: body.tipo, nota: String(body.nota || '').slice(0, 200), fecha: String(body.fecha || '').slice(0, 10), por: u?.email || 'anónimo', ts: new Date().toISOString(), estado: 'nuevo' });
    return json({ ok: true });
  }

  if (ruta === 'stats' || ruta === 'reportes') {
    if (!(await esAdmin(req, url, body))) return json({ error: 'no autorizado' }, 401);
    if (ruta === 'stats') {
      const us = await usuarios.list(), rp = await reportes.list(), pf = await getStore('pendientes').list(), ap = await getStore('aprobadas').list(), vs = await visitas.list();
      const dias = []; for (const b of vs.blobs.slice(-14)) dias.push({ dia: b.key, n: await visitas.get(b.key, { type: 'json' }) });
      return json({ usuarios: us.blobs.length, reportes: rp.blobs.length, fotosPendientes: pf.blobs.length, fotosAprobadas: ap.blobs.length, visitas: dias });
    }
    if (req.method === 'GET') {
      const { blobs } = await reportes.list(), out = [];
      for (const b of blobs.slice(-60).reverse()) out.push({ id: b.key, ...(await reportes.get(b.key, { type: 'json' })) });
      return json(out);
    }
    if (body.accion === 'resolver' && body.id) { await reportes.delete(body.id); return json({ ok: true }); }
    return json({ error: 'acción' }, 400);
  }
  return new Response('not found', { status: 404 });
};

export const config = { path: ['/api/borrar', '/api/yo', '/api/visita', '/api/reporte', '/api/reportes', '/api/stats'] };
