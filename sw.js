/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Service worker de Thrift: la app abre y funciona sin internet con los últimos datos vistos.
const V = 'thrift-v12';
const SHELL = ['./', 'index.html', 'app.js', 'extras.js', 'trad.js', 'recetas.js', 'recetas2.js', 'recetas3.js', 'recetas4.js', 'recetas5.js', 'recetas6.js', 'recetas_en.js', 'menu.js', 'privacidad.html', 'terminos.html', 'i18n.js', 'firebase-config.js', 'style.css', 'logo.svg', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const MAX_MAPA = 500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V + '-shell').then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !k.startsWith(V)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function recortar(nombre, max) {
  const c = await caches.open(nombre), ks = await c.keys();
  for (let i = 0; i < ks.length - max; i++) await c.delete(ks[i]);
}
const guardar = async (nombre, req, res) => { if (res && res.ok) { const c = await caches.open(nombre); await c.put(req, res.clone()); } return res; };

self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (u.pathname.startsWith('/api/') || u.hostname.includes('osrm') || u.hostname.includes('googleapis') || u.hostname.includes('gstatic')) return; // siempre en vivo

  // Páginas: red primero, si no hay internet la copia guardada
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => guardar(V + '-shell', 'index.html', r)).catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  // Datos de precios: red primero (fresco), copia guardada si no hay señal
  if (u.pathname.includes('/data/')) {
    e.respondWith(fetch(req).then(r => guardar(V + '-data', req, r)).catch(() => caches.match(req).then(r => r || new Response('', { status: 504 }))));
    return;
  }
  // Mapa (OpenStreetMap): copia primero, se guarda lo que ya viste
  if (u.hostname.endsWith('tile.openstreetmap.org')) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { guardar(V + '-mapa', req, res); recortar(V + '-mapa', MAX_MAPA); return res; }).catch(() => new Response('', { status: 504 }))));
    return;
  }
  // Código de la app: red primero (siempre la versión nueva); sin internet, la copia guardada
  if (u.origin === location.origin) {
    e.respondWith(fetch(req).then(res => guardar(V + '-shell', req, res)).catch(() => caches.match(req).then(r => r || new Response('', { status: 504 }))));
    return;
  }
  // Librerías externas (mapa, escáner): copia primero y se actualiza por detrás
  if (u.hostname === 'unpkg.com') {
    e.respondWith(caches.match(req).then(r => { const red = fetch(req).then(res => guardar(V + '-shell', req, res)).catch(() => r); return r || red; }));
  }
});
