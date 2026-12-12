/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Thrift — precios reales SEPA. stores: [cadena,nombre,tipo,dir,lat,lng,loc,prov,rubro]; products: [ean,desc,marca,cant,uni,foto]
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const LOC = () => lang == 'en' ? 'en-US' : 'es-AR';
const pe = n => '$' + Math.round(n).toLocaleString(LOC());
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, SV = (k, v) => localStorage.setItem(k, JSON.stringify(v));
let S = [], P = [], PR = {}, CITIES = [];
let pos = LS('th_pos', null), radio = LS('th_radio', 5), rubroSel = LS('th_rubro', 'todos'), lista = LS('th_lista', []);
let near = [], map, layer, ofertasCache = [];
const PROV = { 'AR-C': 'CABA', 'AR-B': 'Buenos Aires', 'AR-A': 'Salta', 'AR-D': 'San Luis', 'AR-E': 'Entre Ríos', 'AR-F': 'La Rioja', 'AR-G': 'Santiago del Estero', 'AR-H': 'Chaco', 'AR-J': 'San Juan', 'AR-K': 'Catamarca', 'AR-L': 'La Pampa', 'AR-M': 'Mendoza', 'AR-N': 'Misiones', 'AR-P': 'Formosa', 'AR-Q': 'Neuquén', 'AR-R': 'Río Negro', 'AR-S': 'Santa Fe', 'AR-T': 'Tucumán', 'AR-U': 'Chubut', 'AR-V': 'Tierra del Fuego', 'AR-W': 'Corrientes', 'AR-X': 'Córdoba', 'AR-Y': 'Jujuy', 'AR-Z': 'Santa Cruz' };
const RUBROS = [['todos', '🛍️'], ['super', '🛒'], ['mayorista', '📦'], ['proximidad', '🏪'], ['farmacia', '💊'], ['estacion', '⛽']];
const RUBRO_DE = { super: ['super', 'hiper'], mayorista: ['mayorista'], proximidad: ['proximidad'], farmacia: ['farmacia'], estacion: ['estacion'] };
const rtxt = r => t('rt_' + r);

const COLORS = ['#059669', '#2563eb', '#d97706', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#4d7c0f'];
const colorDe = n => COLORS[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
const cadena = n => n.replace(/\s*(S\.?A\.?|CICSA|S\.A\.I\.C\.F\. e I\.)\s*$/i, '').replace('Cooperativa Obrera Limitada de Consumo y Vivienda', 'La Coope').replace('Supermercados DIA', 'DIA').trim();
const logo = n => `<div class="logo" style="background:${colorDe(n)}">${cadena(n)[0] || '?'}</div>`;
const emojiDe = d => { d = d.toLowerCase(); const m = [['leche','🥛'],['yerba','🧉'],['aceite','🫒'],['arroz','🍚'],['fideo','🍝'],['galleta','🍪'],['gaseosa','🥤'],['cola','🥤'],['agua','💧'],['cerveza','🍺'],['vino','🍷'],['pan ','🍞'],['huevo','🥚'],['queso','🧀'],['azucar','🍬'],['azúcar','🍬'],['cafe','☕'],['café','☕'],['detergente','🧴'],['jabon','🧼'],['jabón','🧼'],['papel','🧻'],['shampoo','🧴'],['acond','🧴'],['desodor','🧴'],['harina','🌾'],['atun','🐟'],['carne','🥩'],['pollo','🍗'],['jugo','🧃'],['toalla','🩹'],['protector','🩹'],['pasta dental','🪥'],['cepillo','🪥'],['pañal','👶'],['crema','🧴'],['vitamina','💊'],['ibupro','💊'],['paracetamol','💊']]; for (const [k, v] of m) if (d.includes(k)) return v; return '🛒'; };
let FU = new Set(), LF = LS('th_fotos', {}); // FU: fotos de usuarios aprobadas; LF: vista previa local de las que subí yo
const fotoUrl = p => p[5] || (FU.has(p[0]) ? `/api/f/${p[0]}` : LF[p[0]] || '');
const foto = (p, cls = '') => { const u = fotoUrl(p); return u ? `<div class="pimg ${cls}"><img src="${u}" alt="" loading="lazy" onerror="this.parentNode.textContent='${emojiDe(p[1])}'"></div>` : `<div class="pimg ${cls}">${emojiDe(p[1])}</div>`; };
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); setTimeout(() => e.classList.remove('on'), 2200); };
const km = (a, b, c, d) => { const R = 6371, r = x => x * Math.PI / 180, dl = r(c - a), dg = r(d - b); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const titulo = s => (s || '').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());
const nom = s => lang == 'en' ? tradProd(s) : (s || '');
const sinTilde = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

async function subirFoto(pi, input) {
  const f = input.files[0]; if (!f) return; const p = P[pi];
  toast(t('fotoProc'));
  const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(f); });
  const k = Math.min(1, 420 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  const data = c.toDataURL('image/jpeg', 0.72);
  try {
    const r = await fetch('/api/foto', { method: 'POST', headers: await authHeaders(), body: JSON.stringify({ ean: p[0], img: data }) });
    if (!r.ok) throw 0;
    LF[p[0]] = data; if (Object.keys(LF).length > 15) delete LF[Object.keys(LF)[0]]; SV('th_fotos', LF);
    pts(15, t('m_foto'), false); metaEvento('foto'); toast(t('fotoGracias'));
    if ($('#v-ayudar.on')) pintarAyudar(); else verProducto(pi);
  } catch (e) { toast(t('fotoErr')); }
}

// ============ AJUSTES: tema, idioma, accesibilidad ============
let modo = LS('th_modo', 'auto'), tema = LS('th_tema', 0), grande = LS('th_grande', false);
const modoReal = () => modo == 'auto' ? (matchMedia('(prefers-color-scheme:dark)').matches ? 'oscuro' : 'claro') : modo;
const TEMAS = ['#059669', '#2563eb', '#d97706', '#7c3aed', '#b45309'];
function aplicarPerfil() {
  document.documentElement.dataset.modo = modoReal();
  document.documentElement.style.setProperty('--g', TEMAS[Math.min(tema, nivel())]);
  document.body.classList.toggle('grande', !!grande);
  document.querySelector('meta[name=theme-color]').content = modoReal() == 'oscuro' ? '#0b1210' : '#059669';
}
function setModo(m) { modo = m; SV('th_modo', m); aplicarPerfil(); pintarPerfil(); }
function setLang(l) { lang = l; SV('th_lang', l); applyI18n(); pintarRubros(); pintarPerfil(); if (ofertasCache.length) { pintarInicio(); statHero(); } if ($('#v-aprender.on')) pintarQuiz(); }
function setTema(i) { if (i > nivel()) return toast(t('desbloqueaEn', t('niveles')[i])); tema = i; SV('th_tema', i); aplicarPerfil(); pintarPerfil(); }
function setGrande() { grande = !grande; SV('th_grande', grande); aplicarPerfil(); pintarPerfil(); }

// ============ GAMIFICACIÓN (local en el celular) ============
const NIV = [0, 100, 300, 700, 1500], NIV_IC = ['🌱', '🎯', '🧠', '🏅', '👑'];
const INSIGNIAS = [['🔎', g => g.log.includes('lista_ok')], ['🔥', g => g.racha >= 3], ['⚡', g => g.racha >= 7], ['💰', g => g.ahorro >= 10000], ['🎓', g => g.lecc.length >= 3], ['🛍️', g => g.compras >= 3]];
let G = LS('th_game', { pts: 0, racha: 0, ult: '', ahorro: 0, compras: 0, lecc: [], log: [], dia: {} });
const hoy = () => new Date().toISOString().slice(0, 10);
function nivel() { if (window.ES_ADMIN) return NIV.length - 1; let n = 0; NIV.forEach((x, i) => { if (G.pts >= x) n = i; }); return n; }
function pts(n, motivo, unaVezPorDia) {
  if (unaVezPorDia) { const k = motivo + hoy(); if (G.log.includes(k)) return; G.log.push(k); }
  const antes = nivel(), insA = INSIGNIAS.filter(i => i[1](G)).length;
  G.pts += n; SV('th_game', G); pintarPuntosTop(); aplicarPerfil();
  toast(t('p_plus', n, motivo));
  if (nivel() > antes) setTimeout(() => toast(t('p_lvl', t('niveles')[nivel()])), 2300);
  if (INSIGNIAS.filter(i => i[1](G)).length > insA) setTimeout(() => toast(t('p_badge')), 4400);
}
function checkin() {
  const h = hoy(); if (G.ult == h) return;
  const ayer = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  G.racha = G.ult == ayer ? G.racha + 1 : 1; G.ult = h;
  pts(10 + Math.min(G.racha, 7) * 2, t('m_racha', G.racha));
}
function pintarPuntosTop() { $('#ptsTop').textContent = `⭐ ${G.pts}`; }
function pintarPerfil() {
  const n = nivel(), sig = NIV[n + 1], prog = sig ? (G.pts - NIV[n]) / (sig - NIV[n]) : 1, N = t('niveles');
  $('#v-perfil').innerHTML = `<h2>${t('perfil')}</h2>
  <div id="xInstalar"></div><div id="xCuenta"></div><div id="xMetas"></div>
  <div class="card lvl"><div class="row"><div><div class="muted">${t('nivel')}</div><div class="big">${NIV_IC[n]} ${N[n]}</div></div><div style="text-align:right"><div class="muted">${t('puntos')}</div><div class="big">${G.pts}</div></div></div>
  <div class="bar"><i style="width:${Math.round(prog * 100)}%"></i></div><div class="muted">${sig ? t('faltan', sig - G.pts, N[n + 1]) : t('maxNivel')}</div></div>
  <div class="grid3"><div class="card mini-stat"><b>${G.racha}</b><span>${t('dias')}</span></div><div class="card mini-stat"><b>${pe(G.ahorro)}</b><span>${t('ahorrado')}</span></div><div class="card mini-stat"><b>${G.compras}</b><span>${t('compras')}</span></div></div>
  <h2>${t('ajustes')}</h2>
  <div class="card"><div class="set"><b>🌐 ${t('idioma')}</b><div class="seg"><button class="${lang == 'es' ? 'on' : ''}" onclick="setLang('es')">Español</button><button class="${lang == 'en' ? 'on' : ''}" onclick="setLang('en')">English</button></div></div>
  <div class="set"><b>🌗 ${t('tema')}</b><div class="seg">${['auto', 'claro', 'oscuro'].map(m => `<button class="${modo == m ? 'on' : ''}" onclick="setModo('${m}')">${t('t_' + m)}</button>`).join('')}</div></div>
  <div class="set" style="margin:0"><div class="row" onclick="setGrande()"><div><b style="margin:0">${t('grande')}</b><div class="muted">${t('grandeD')}</div></div><span class="tag ${grande ? 'g' : ''}">${grande ? t('act') : t('activar')}</span></div></div></div>
  <h2>${t('colores')}</h2><div class="muted" style="margin:-4px 2px 8px">${t('coloresD')}</div>
  <div class="temas">${TEMAS.map((c, i) => `<button class="tema ${i == Math.min(tema, n) ? 'sel' : ''} ${i > n ? 'lock' : ''}" style="background:${c}" onclick="setTema(${i})">${i > n ? '🔒' : ''}<span>${t('temas')[i]}</span></button>`).join('')}</div>
  <h2>${t('insignias')}</h2><div class="grid3">${INSIGNIAS.map((i, k) => `<div class="card badge ${i[1](G) || window.ES_ADMIN ? 'on' : ''}"><i>${i[0]}</i><span>${t('ins')[k]}</span></div>`).join('')}</div>
  <h2>${t('comoSumo')}</h2><div class="card muted">${t('comoSumoT')}</div>
  <div id="xLegal"></div><p class="muted" style="margin:18px 2px">${t('creditos')}</p><p class="muted" style="text-align:center;font-size:12px;margin:14px 0 4px">${t('creditoApp')}</p><p class="muted" style="margin:4px 2px;font-size:11px;text-align:center">v6 · 2026-12-11</p>`;
  extrasPerfil();
}

// ============ CARGA POR CELDAS ============
// Los datos se actualizan solos cada día desde la nube (DATA_BASE, ver firebase-config.js); si no responde, se usa la copia del sitio.
let DATA = 'data/'; const tilesOk = new Set(); let CELL = 0.04, corrida = 0;
const bajarDatos = async base => Promise.all(['meta', 'products', 'cities'].map(f => fetch(`${base}${f}.json`).then(r => { if (!r.ok) throw 0; return r.json(); })));
async function cargar() {
  $('#ofertas').innerHTML = '<div class="skeleton"></div>'.repeat(4);
  try {
    let r3, base = window.DATA_BASE && !/^(localhost|127.0.0.1)$/.test(location.hostname) ? window.DATA_BASE.replace(/\/?$/, '/') + 'data/' : null;
    if (base) { try { r3 = await bajarDatos(base); DATA = base; } catch (e) { r3 = null; } }
    if (!r3) { r3 = await bajarDatos('data/'); DATA = 'data/'; }
    const [m, p, c] = r3;
    CELL = m.cell; P = p; CITIES = c; window.META = m;
  } catch (e) { $('#heroStat').textContent = t('errDatos'); quitarSplash(); return; }
  fetch('/api/fotos').then(r => r.ok ? r.json() : []).then(j => { FU = new Set(j); }).catch(() => {});
  aplicarPerfil(); pintarRubros(); pintarPuntosTop(); checkin();
  if (!pos) { pos = { lat: -34.6037, lng: -58.3816, label: 'Buenos Aires' }; ubicarAuto(true); }
  await recalcular();
  quitarSplash();
}
const T0 = Date.now();
function quitarSplash() { setTimeout(() => $('#splash').classList.add('out'), Math.max(0, 2700 - (Date.now() - T0))); }
const rubroOk = s => rubroSel == 'todos' || (RUBRO_DE[rubroSel] || []).includes(s[8]);
function calcNear() {
  near = [];
  S.forEach((s, i) => { if (!rubroOk(s)) return; const d = km(pos.lat, pos.lng, s[4], s[5]); if (d <= radio) near.push({ i, d }); });
  near.sort((a, b) => a.d - b.d);
}
async function cargarTile(k) {
  if (tilesOk.has(k)) return;
  for (let tt = 0; tt < 3; tt++) {
    try {
      const r = await fetch(`${DATA}t/${k}.json`);
      if (r.status == 404) { tilesOk.add(k); return; }
      const d = await r.json(), base = S.length;
      d.s.forEach(s => S.push(s));
      for (const pi in d.p) { PR[pi] ||= {}; for (const [ls, l, p, ley] of d.p[pi]) PR[pi][base + ls] = [l, p || null, (d.l && d.l[ley]) || '']; }
      tilesOk.add(k); return;
    } catch (e) { console.warn('reintento tile', k); }
  }
}
async function recalcular(auto) {
  const mi = ++corrida;
  const dlat = radio / 111, dlng = radio / (111 * Math.cos(pos.lat * Math.PI / 180));
  const x0 = Math.floor((pos.lat - dlat) / CELL), x1 = Math.floor((pos.lat + dlat) / CELL), y0 = Math.floor((pos.lng - dlng) / CELL), y1 = Math.floor((pos.lng + dlng) / CELL);
  const ks = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) ks.push([x, y]);
  const c = [Math.floor(pos.lat / CELL), Math.floor(pos.lng / CELL)];
  ks.sort((a, b) => Math.hypot(a[0] - c[0], a[1] - c[1]) - Math.hypot(b[0] - c[0], b[1] - c[1]));
  const falta = ks.map(k => k.join('_')).filter(k => !tilesOk.has(k));
  calcNear(); calcOfertas();
  if (falta.length) $('#heroStat').textContent = t('cargando');
  for (let i = 0; i < falta.length; i += 4) {
    await Promise.all(falta.slice(i, i + 4).map(cargarTile));
    if (mi != corrida) return;
    calcNear(); calcOfertas();
  }
  onDatos();
  if (!auto && near.length < 4 && radio < 50) { const r = [2, 5, 10, 20, 50].find(x => x > radio); radio = r; SV('th_radio', r); toast(t('ampliamos', r)); return recalcular(true); }
}
function statHero() { const f = META.fecha.split('-').reverse().join('/'); $('#heroStat').textContent = t('stat', near.length, radio, ofertasCache.length.toLocaleString(LOC()), f); }
function calcOfertas() {
  const set = new Set(near.map(x => x.i)), dist = Object.fromEntries(near.map(x => [x.i, x.d]));
  near.set = set; near.dist = dist;
  ofertasCache = [];
  for (const pi in PR) {
    const ofs = []; for (const si in PR[pi]) if (set.has(+si)) { const [l, p, ley] = PR[pi][si]; ofs.push({ si: +si, precio: p || l, lista: l, promo: p, ley }); }
    if (!ofs.length) continue;
    ofs.sort((a, b) => a.precio - b.precio || dist[a.si] - dist[b.si]);
    const med = ofs[Math.floor(ofs.length / 2)].lista;
    const ok = ofs.filter(o => o.precio >= med * .45 && o.lista <= med * 2.2);
    if (!ok.length) continue;
    const best = ok[0], ahorro = ok.length > 1 ? Math.max(0, 1 - best.precio / med) : 0;
    ofertasCache.push({ pi: +pi, best, n: ok.length, ahorro, ofs: ok, med });
  }
  pintarInicio();
  if (($('#q').value || '').trim().length >= 2) buscar();
  $('#locTxt').textContent = pos.label; statHero();
  $('#cnt').textContent = lista.length || '';
  if (map) pintarMapa();
}

// ============ INICIO ============
function pintarRubros() { $('#rubros').innerHTML = RUBROS.map(r => `<button class="chip ${r[0] == rubroSel ? 'on' : ''}" onclick="setRubro('${r[0]}')">${r[1]} ${t('r_' + (r[0] == 'todos' ? 'todo' : r[0]))}</button>`).join(''); }
function setRubro(r) { rubroSel = r; SV('th_rubro', r); pintarRubros(); recalcular(true); }
function setRadio(r) { radio = r; SV('th_radio', r); recalcular(true); }
function pintarInicio() {
  $('#radioChips').innerHTML = [2, 5, 10, 20, 50].map(r => `<button class="chip ${r == radio ? 'on' : ''}" onclick="setRadio(${r})">${r} km</button>`).join('');
  $('#tiendasCerca').innerHTML = near.slice(0, 15).map(x => { const s = S[x.i]; return `<div class="store" onclick="verTienda(${x.i})">${logo(s[0])}<b>${cadena(s[0])}</b><span>${rtxt(s[8])}</span><br><span>${titulo(s[3]).slice(0, 24)}</span><br><span>${t('aKm', x.d.toFixed(1))}</span></div>`; }).join('') || `<p class="muted">${t('sinComercios')}</p>`;
  const top = ofertasCache.filter(o => o.n >= 2 && o.ahorro < .9).sort((a, b) => b.ahorro - a.ahorro).slice(0, 30);
  $('#ofertas').innerHTML = top.map(card).join('') || `<p class="muted">${t('sinOfertas')}</p>`;
  const sf = ofertasCache.filter(o => !fotoUrl(P[o.pi])).length;
  $('#ayudaCard').innerHTML = sf ? `<div class="card ayuda" onclick="irA('ayudar')"><div class="pimg" style="border:0;background:#fff3">📷</div><div class="pinfo"><b>${t('ayudaT')}</b><div class="muted" style="color:inherit;opacity:.9">${t('ayudaD', sf.toLocaleString(LOC()))}</div></div><span>›</span></div>` : '';
}

// ============ AYUDAR: fotos de productos ============
function pintarAyudar() {
  const tot = ofertasCache.length, con = ofertasCache.filter(o => fotoUrl(P[o.pi])).length;
  const sin = ofertasCache.filter(o => !fotoUrl(P[o.pi])).sort((a, b) => b.n - a.n).slice(0, 40);
  $('#v-ayudar').innerHTML = `<button class="mini" onclick="irA('inicio')" style="margin-top:10px">${t('volver')}</button><h2 style="margin-top:12px">${t('ayudaH')}</h2>
  <div class="card"><div class="muted">${t('ayudaSub')}</div><div class="bar" style="margin-top:12px"><i style="width:${tot ? Math.round(con / tot * 100) : 0}%"></i></div><div class="muted">${t('ayudaProg', con, tot)}</div><div class="muted" style="margin-top:8px">${t('ayudaTips')}</div></div>
  ${sin.map(o => `<div class="prod" style="cursor:default">${foto(P[o.pi])}<div class="pinfo"><div class="pname">${nom(P[o.pi][1])}</div><div class="pmeta">${nom(P[o.pi][2])} ${P[o.pi][3] ? '· ' + P[o.pi][3] + ' ' + P[o.pi][4] : ''}</div></div><label class="mini" style="cursor:pointer">${t('sacarFoto')}<input type="file" accept="image/*" capture="environment" hidden onchange="subirFoto(${o.pi},this)"></label></div>`).join('') || `<div class="card">${t('ayudaVacio')}</div>`}`;
}
function card(o) {
  const p = P[o.pi], s = S[o.best.si], pct = Math.round(o.ahorro * 100);
  return `<div class="prod" onclick="verProducto(${o.pi})">${foto(p)}
  <div class="pinfo"><div class="pname">${nom(p[1])}</div><div class="pmeta">${cadena(s[0])} · ${near.dist[o.best.si].toFixed(1)} km${unitTxt(o.pi, o.best.precio)}${o.best.promo ? `<span class="tag">${t('promo')}</span>` : ''}</div></div>
  <div class="pprice"><span class="price">${pe(o.best.precio)}</span>${pct >= 3 ? `<span class="tag g">-${pct}%</span>` : ''}</div></div>`;
}
function buscar() {
  const q = sinTilde($('#q').value.trim()), cont = $('#inicioContenido'), r = $('#resBusqueda');
  if (q.length < 2) { r.innerHTML = ''; cont.style.display = ''; return; }
  cont.style.display = 'none';
  const ws = q.split(/\s+/);
  let res = ofertasCache.filter(o => { const d = sinTilde(P[o.pi][1] + ' ' + P[o.pi][2] + (lang == 'en' ? ' ' + tradProd(P[o.pi][1]) : '')); return ws.every(w => d.includes(w)); });
  res = ordenarRes(res).slice(0, 50);
  r.innerHTML = `<h2>${t('resultados', res.length)}</h2>` + ordenChips() + (res.map(card).join('') || `<p class="muted">${t('nada')}</p>`);
}

// ============ DETALLE ============
function verProducto(pi) {
  const o = ofertasCache.find(x => x.pi == pi); if (!o) return; const p = P[pi];
  const max = Math.max(...o.ofs.map(x => x.precio)), min = o.ofs[0].precio;
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><div class="row">${foto(p, 'xl')}<div class="pinfo" style="margin-left:12px"><b>${nom(p[1])}</b><div class="muted">${nom(p[2])} ${p[3] ? '· ' + p[3] + ' ' + p[4] : ''}</div><div class="muted" style="font-size:11px">${t('cod')} ${p[0]}</div></div></div>
  <div class="card" style="margin-top:12px"><div class="row"><div><div class="muted">${t('mejorPrecio')}</div><div class="big">${pe(min)}</div><div class="muted">${unitTxt(pi, min, true)}</div></div><div style="text-align:right"><div class="muted">${t('hasta', pe(max))}</div><div class="tag g">${t('ahorras', pe(max - min))}</div></div></div></div>
  <button class="btn" onclick="agregar(${pi})">${t('agregarLista')}</button>
  ${alertaBtn(pi)}
  ${fotoUrl(p) ? '' : `<label class="btn sec fotobtn">${t('sumaFoto')}<input type="file" accept="image/*" capture="environment" hidden onchange="subirFoto(${pi},this)"></label>`}
  <h2 style="margin-top:16px">${t('dondeComprar', o.ofs.length)}</h2>
  ${o.ofs.slice(0, 25).map((f, j) => { const s = S[f.si]; return `<div class="offer ${j == 0 ? 'best' : ''}">${logo(s[0])}<div class="pinfo"><b style="font-size:14px">${cadena(s[0])}</b><div class="pmeta">${titulo(s[3])} · ${near.dist[f.si].toFixed(1)} km</div>${f.promo ? `<div class="pmeta" style="color:#b45309">🏷️ ${f.ley || t('promo')}</div>` : ''}</div>
  <div class="pprice"><span class="price">${pe(f.precio)}</span>${f.promo ? `<span class="old">${pe(f.lista)}</span>` : ''}<button class="mini" onclick="ir(${f.si})">${t('comoLlegar')}</button> <button class="mini" title="${t('repT')}" onclick="reportar(${pi},${f.si},${f.precio})">🚩</button></div></div>`; }).join('')}
  <p class="muted" style="margin-top:14px">${t('avisoPrecios')}${p[5] ? t('fotoCred') : ''}</p></div>`;
  abrir();
}
function verTienda(si) {
  const s = S[si]; const items = ofertasCache.filter(o => o.best.si == si).sort((a, b) => b.ahorro - a.ahorro).slice(0, 12);
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><div class="row">${logo(s[0])}<div class="pinfo" style="margin-left:12px"><b>${s[0]}</b><div class="muted">${titulo(s[1])} · ${rtxt(s[8])}</div><div class="muted">${titulo(s[3])}, ${titulo(s[6])}</div></div></div>
  <button class="btn" style="margin:12px 0" onclick="ir(${si})">📍 ${t('comoLlegar')} (${near.dist[si] != null ? near.dist[si].toFixed(1) : '—'} km)</button>
  <b>${t('masBarata')}</b>${items.map(card).join('') || `<p class="muted">${t('ninguno')}</p>`}</div>`;
  abrir();
}
const abrir = () => { const d = $('#detalle'), p = d.querySelector('.panel'); if (p && !p.querySelector('.xcerrar')) p.insertAdjacentHTML('afterbegin', `<button class="xcerrar" aria-label="${lang == 'en' ? 'Close' : 'Cerrar'}" onclick="event.stopPropagation();$('#detalle').onclick()">✕</button>`); d.classList.add('on'); }; $('#detalle').onclick = () => $('#detalle').classList.remove('on');
function ir(si) { const s = S[si]; window.open(`https://www.google.com/maps/dir/?api=1&destination=${s[4]},${s[5]}`, '_blank'); }

// ============ LISTA ============
function agregar(pi) { if (!lista.includes(pi)) { lista.push(pi); SV('th_lista', lista); pts(2, t('m_lista'), false); } $('#cnt').textContent = lista.length || ''; $('#detalle').classList.remove('on'); }
function quitar(pi) { lista = lista.filter(x => x != pi); SV('th_lista', lista); $('#cnt').textContent = lista.length || ''; pintarLista(); }
let ultimoAhorro = 0;
function pintarLista() {
  $('#listaItems').innerHTML = lista.map(pi => `<div class="prod">${foto(P[pi])}<div class="pinfo"><div class="pname">${nom(P[pi][1])}</div></div><button class="mini" onclick="quitar(${pi})">✕</button></div>`).join('') || `<div class="card muted">${t('listaVacia')}</div>`;
  const items = lista.map(pi => ofertasCache.find(o => o.pi == pi)).filter(Boolean);
  if (!items.length) { $('#listaResultado').innerHTML = ''; return; }
  const por = {};
  items.forEach(o => o.ofs.forEach(f => { (por[f.si] ||= { si: f.si, t: 0, n: 0 }); por[f.si].t += f.precio; por[f.si].n++; }));
  const rank = Object.values(por).sort((a, b) => b.n - a.n || a.t - b.t).slice(0, 5);
  const optimo = items.reduce((a, o) => a + o.ofs[0].precio, 0), caro = items.reduce((a, o) => a + Math.max(...o.ofs.map(f => f.precio)), 0);
  ultimoAhorro = caro - optimo;
  if (!G.log.includes('lista_ok')) { G.log.push('lista_ok'); SV('th_game', G); }
  pts(5, t('m_comp'), true); metaEvento('comparar', 0, true);
  $('#listaResultado').innerHTML = `<div class="card"><div class="muted">${t('siCompras')}</div><div class="big">${pe(optimo)}</div><div class="tag g">${t('ahorrasVs', pe(caro - optimo))}</div></div>
  <button class="btn" style="margin-bottom:8px" onclick="armarRuta()">${t('armarRuta')}</button>
  <button class="btn sec" onclick="compre()">${t('yaCompre')}</button>
  <h2>${t('mejorComercio')}</h2>${rank.map((r, j) => { const s = S[r.si]; return `<div class="offer ${j == 0 ? 'best' : ''}" onclick="verTienda(${r.si})">${logo(s[0])}<div class="pinfo"><b style="font-size:14px">${cadena(s[0])}</b><div class="pmeta">${titulo(s[3])} · ${near.dist[r.si].toFixed(1)} km · ${t('tiene', r.n, items.length)}</div></div><span class="price">${pe(r.t)}</span></div>`; }).join('')}`;
}
function compre() { G.ahorro += Math.round(ultimoAhorro); G.compras++; metaEvento('compra', Math.round(ultimoAhorro)); lista = []; SV('th_lista', lista); $('#cnt').textContent = ''; pts(25, t('m_compra', pe(ultimoAhorro)), false); pintarLista(); }

// ============ RECORRIDO DE COMPRA (tipo Google Maps) ============
let RUTA = null, viaje = LS('th_viaje', 'auto'), rutaLayer;
const COSTO_KM = { auto: 250, pie: 150 }; // $ por km: combustible/tiempo; evita paradas que no compensan
const dRuta = (a, b) => km(a[0], a[1], b[0], b[1]) * 1.3; // aproximación por calles
function ordenarParadas(ids) {
  let cur = [pos.lat, pos.lng], rest = [...ids], orden = [], total = 0;
  while (rest.length) { let bi = 0, bd = 1e9; rest.forEach((s, i) => { const d = dRuta(cur, [S[s][4], S[s][5]]); if (d < bd) { bd = d; bi = i; } }); total += bd; cur = [S[rest[bi]][4], S[rest[bi]][5]]; orden.push(rest[bi]); rest.splice(bi, 1); }
  return { orden, km: total + dRuta(cur, [pos.lat, pos.lng]) }; // ida y vuelta
}
function planRuta() {
  const items = lista.map(pi => ofertasCache.find(o => o.pi == pi)).filter(Boolean);
  if (!items.length) return null;
  const sc = {}; items.forEach(o => { const mx = Math.max(...o.ofs.map(f => f.precio)); o.ofs.forEach(f => { sc[f.si] = (sc[f.si] || 0) + (mx - f.precio) + 1; }); });
  const cand = Object.keys(sc).map(Number).sort((a, b) => sc[b] - sc[a]).slice(0, 11);
  const combos = []; cand.forEach((a, i) => { combos.push([a]); cand.slice(i + 1).forEach((b, j) => { combos.push([a, b]); cand.slice(i + j + 2).forEach(c => combos.push([a, b, c])); }); });
  let mejor = null;
  for (const cb of combos) {
    let sum = 0, sinS = 0; const asg = {};
    for (const o of items) { const f = o.ofs.filter(x => cb.includes(x.si)).sort((a, b) => a.precio - b.precio)[0]; if (!f) { sinS++; continue; } sum += f.precio; (asg[f.si] ||= []).push({ pi: o.pi, precio: f.precio, promo: f.promo }); }
    const stops = Object.keys(asg).map(Number); if (!stops.length) continue;
    const r = ordenarParadas(stops), costo = sum + r.km * COSTO_KM[viaje];
    if (!mejor || sinS < mejor.sinS || (sinS == mejor.sinS && costo < mejor.costo)) mejor = { sinS, costo, sum, r, asg, stops };
  }
  if (!mejor) return null;
  const caro = items.reduce((a, o) => a + Math.max(...o.ofs.map(f => f.precio)), 0);
  const cubiertos = new Set(Object.values(mejor.asg).flat().map(x => x.pi));
  return { stops: mejor.r.orden.map(si => ({ si, items: mejor.asg[si], sub: mejor.asg[si].reduce((a, x) => a + x.precio, 0) })), total: mejor.sum, km: mejor.r.km, ahorro: Math.max(0, caro - mejor.sum), sinStock: lista.filter(pi => !cubiertos.has(pi)) };
}
function armarRuta() {
  if (!lista.length) return toast(t('rutaVacia'));
  RUTA = planRuta(); if (!RUTA) return toast(t('rutaVacia'));
  mostrarRuta();
}
function setViaje(v) { viaje = v; SV('th_viaje', v); RUTA = planRuta(); mostrarRuta(); }
function urlNavegar() {
  const c = RUTA.stops.map(s => `${S[s.si][4]},${S[s.si][5]}`), dest = c[c.length - 1], wp = c.slice(0, -1).join('|');
  return `https://www.google.com/maps/dir/?api=1&origin=${pos.lat},${pos.lng}&destination=${dest}${wp ? '&waypoints=' + encodeURIComponent(wp) : ''}&travelmode=${viaje == 'pie' ? 'walking' : 'driving'}`;
}
function mostrarRuta() {
  const R = RUTA;
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><h2 style="margin-top:0">${t('rutaT')}</h2>
  <div class="seg" style="margin-bottom:10px"><button class="${viaje == 'auto' ? 'on' : ''}" onclick="setViaje('auto')">${t('rutaCoche')}</button><button class="${viaje == 'pie' ? 'on' : ''}" onclick="setViaje('pie')">${t('rutaPie')}</button></div>
  <div class="card"><div class="row"><div><div class="muted">${t('rutaTotal')}</div><div class="big">${pe(R.total)}</div></div><div style="text-align:right"><span class="tag g">${t('rutaParadas', R.stops.length)}</span><div class="muted">${t('rutaKm', R.km.toFixed(1))}</div></div></div><div class="tag g" style="margin:6px 0 0">${t('rutaAhorro', pe(R.ahorro))}</div></div>
  ${R.stops.map((s, i) => { const st = S[s.si]; return `<div class="card"><div class="row"><div style="display:flex;gap:10px;align-items:center"><div class="num" style="position:static">${i + 1}</div><div><b>${cadena(st[0])}</b><div class="muted">${titulo(st[3])}</div></div></div><span class="price">${pe(s.sub)}</span></div>
  ${s.items.map(x => `<div class="row muted" style="margin-top:6px"><span>${s.items.length ? emojiDe(P[x.pi][1]) : ''} ${nom(P[x.pi][1])}${x.promo ? ' <span class="tag">' + t('promo') + '</span>' : ''}</span><b>${pe(x.precio)}</b></div>`).join('')}</div>`; }).join('')}
  ${R.sinStock.length ? `<div class="card muted">${t('rutaSinStock')} ${R.sinStock.map(pi => nom(P[pi][1])).join(', ')}</div>` : ''}
  <button class="btn" onclick="verRutaMapa()">${t('rutaVerMapa')}</button>
  <button class="btn sec" style="margin-top:8px" onclick="window.open(urlNavegar(),'_blank')">${t('rutaNavegar')}</button>
  <p class="muted" style="margin-top:10px">${t('rutaNota')}</p></div>`;
  abrir();
}
function verRutaMapa() { $('#detalle').classList.remove('on'); irA('mapa'); }
function cerrarRuta() { RUTA = null; $('#mapInfo').innerHTML = ''; pintarMapa(); }
async function dibujarRuta() {
  const R = RUTA; if (rutaLayer) rutaLayer.remove(); rutaLayer = L.layerGroup().addTo(map);
  const pts = [[pos.lat, pos.lng], ...R.stops.map(s => [S[s.si][4], S[s.si][5]])];
  L.polyline(pts, { color: '#2563eb', weight: 4, dashArray: '6 8', opacity: .7 }).addTo(rutaLayer);
  R.stops.forEach((s, i) => L.marker([S[s.si][4], S[s.si][5]], { icon: L.divIcon({ className: '', html: `<div class="num">${i + 1}</div>`, iconSize: [32, 32], iconAnchor: [16, 16] }) }).addTo(rutaLayer).on('click', () => verTienda(s.si)));
  map.fitBounds(L.latLngBounds(pts).pad(0.25));
  $('#mapInfo').innerHTML = `<div class="row"><div><b>${t('rutaT')} · ${t('rutaParadas', R.stops.length)}</b><div class="muted">${pe(R.total)} · ${t('rutaKm', R.km.toFixed(1))}</div></div><button class="mini" onclick="mostrarRuta()">${t('ver')}</button></div>
  <div class="row" style="margin-top:8px;gap:6px"><button class="btn" style="padding:10px" onclick="window.open(urlNavegar(),'_blank')">${t('rutaNavegar')}</button><button class="btn sec" style="padding:10px;width:auto" onclick="cerrarRuta()">✕</button></div>`;
  try { // calles reales (OSRM público); si falla queda la línea punteada
    const co = pts.map(p => p[1] + ',' + p[0]).join(';'), perfil = viaje == 'pie' ? 'foot' : 'driving';
    const j = await fetch(`https://router.project-osrm.org/route/v1/${perfil}/${co}?overview=full&geometries=geojson`).then(r => r.json());
    if (j.routes?.[0] && RUTA === R) L.geoJSON(j.routes[0].geometry, { style: { color: '#2563eb', weight: 5 } }).addTo(rutaLayer);
  } catch (e) { /* sin red de calles: queda la línea recta */ }
}

// ============ MAPA ============
function pintarMapa() {
  if (!map) { map = L.map('map', { zoomControl: false }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map); layer = L.layerGroup().addTo(map); }
  layer.clearLayers();
  near.slice(0, 150).forEach(x => { const s = S[x.i]; L.circleMarker([s[4], s[5]], { radius: 9, color: '#fff', weight: 2, fillColor: colorDe(s[0]), fillOpacity: 1 }).addTo(layer).on('click', () => { $('#mapInfo').innerHTML = `<div class="row"><div><b>${cadena(s[0])}</b><div class="muted">${rtxt(s[8])} · ${titulo(s[3])} · ${x.d.toFixed(1)} km</div></div><button class="mini" onclick="verTienda(${x.i})">${t('ver')}</button></div>`; }); });
  L.circleMarker([pos.lat, pos.lng], { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(layer);
  if (RUTA) { dibujarRuta(); return; }
  map.setView([pos.lat, pos.lng], radio <= 2 ? 15 : radio <= 5 ? 14 : radio <= 10 ? 13 : radio <= 20 ? 12 : 11); setTimeout(() => map.invalidateSize(), 150);
  if (!$('#mapInfo').innerHTML) $('#mapInfo').innerHTML = `<span class="muted">${t('tocaComercio')}</span>`;
}

// ============ UBICACIÓN / CIUDAD ============
function ubicarAuto(silencioso) {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(p => {
    let mejor = null, md = 1e9; CITIES.forEach(c => { const d = km(p.coords.latitude, p.coords.longitude, c[2], c[3]); if (d < md) { md = d; mejor = c; } });
    pos = { lat: p.coords.latitude, lng: p.coords.longitude, label: mejor && md < 40 ? titulo(mejor[0]) : '📍' };
    SV('th_pos', pos); $('#detalle').classList.remove('on'); recalcular(); if (!silencioso) toast(t('ubicOk'));
    pts(5, t('ubicAct'), true);
  }, () => { if (!silencioso) toast(t('ubicNo')); else abrirCiudad(); }, { timeout: 10000, maximumAge: 600000 });
}
function abrirCiudad() {
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><h2 style="margin-top:0">${t('donde')}</h2>
  <button class="btn" onclick="ubicarAuto(false)">${t('usarUbic')}</button>
  <p class="muted" style="text-align:center">${t('obuscar')}</p>
  <div class="search light"><span>🔎</span><input id="qc" placeholder="${t('ciudadPh')}" oninput="buscarCiudad()" autocomplete="off"></div>
  <div id="resCiudad"></div></div>`;
  abrir(); buscarCiudad();
}
function buscarCiudad() {
  const q = sinTilde(($('#qc')?.value || '').trim());
  const res = (q ? CITIES.filter(c => sinTilde(c[0] + ' ' + (PROV[c[1]] || '')).includes(q)) : CITIES).slice(0, 25);
  $('#resCiudad').innerHTML = res.map(c => `<div class="offer" onclick="elegirCiudad(${CITIES.indexOf(c)})"><div class="pinfo"><b>${c[0]}</b><div class="pmeta">${PROV[c[1]] || c[1] || ''} · ${t('comercios', c[4])}</div></div><span>›</span></div>`).join('') || `<p class="muted">${t('noCiudad')}</p>`;
}
function elegirCiudad(i) {
  const c = CITIES[i]; pos = { lat: c[2], lng: c[3], label: c[0] }; SV('th_pos', pos);
  radio = c[4] > 40 ? 5 : c[4] > 8 ? 10 : 20; SV('th_radio', radio);
  $('#detalle').classList.remove('on'); recalcular(); toast(t('mostrando', c[0]));
}

// ============ APRENDER ============
function regla() { const v = +$('#ing').value; $('#regla').innerHTML = v ? [['necesidades', .5], ['gustos', .3], ['ahorro', .2]].map(x => `<div class="row" style="margin-top:10px"><span>${t(x[0])}</span><b>${pe(v * x[1])}</b></div><div class="bar"><i style="width:${x[1] * 100}%"></i></div>`).join('') : ''; }
function simular() { const g = +$('#gasto').value; if (!g) { $('#sim').innerHTML = ''; return; } const m = g * .12; $('#sim').innerHTML = `<p class="muted" style="margin-top:10px">${t('sim')}</p><div class="big">${pe(m)} ${t('porMes')}</div><div class="muted">${pe(m * 12)} ${t('porAnio')}</div>`; }
function pintarQuiz() {
  $('#quiz').innerHTML = t('Q').map((q, i) => `<div class="card"><b>${G.lecc.includes(i) ? '✅ ' : ''}${q[0]}</b>${q[1].map((o, j) => `<button class="opt" ${G.lecc.includes(i) ? 'disabled' : ''} onclick="responder(${i},${j})">${o}</button>`).join('')}<div id="fb${i}" class="muted" style="margin-top:6px">${G.lecc.includes(i) ? q[3] : ''}</div></div>`).join('');
}
function responder(i, j) { const q = t('Q')[i]; if (j == q[2]) { G.lecc.push(i); SV('th_game', G); pts(10, t('m_ok'), false); pintarQuiz(); } else $('#fb' + i).textContent = t('casi'); }

// ============ NAV ============
function irA(v) { $$('nav button').forEach(x => x.classList.toggle('on', x.dataset.v == v)); $$('.view').forEach(x => x.classList.toggle('on', x.id == 'v-' + v)); if (v == 'mapa') pintarMapa(); if (v == 'lista') pintarLista(); if (v == 'perfil') pintarPerfil(); if (v == 'aprender') pintarQuiz(); if (v == 'ayudar') pintarAyudar(); window.scrollTo(0, 0); }
$$('nav button').forEach(b => b.onclick = () => irA(b.dataset.v));
applyI18n(); aplicarPerfil();
cargar();
