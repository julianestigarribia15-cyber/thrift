/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Extras de Thrift: precio por kg/litro, alertas, escáner, reportes de precio, metas semanales, compartir y cuentas (Firebase).
Object.assign(D.es, {
  porKg: 'por kg', porL: 'por litro', porU: 'por unidad',
  alertaOn: '🔔 Avisarme si cambia el precio', alertaOff: '🔕 Quitar alerta de precio', alertaCreada: 'Listo: te avisamos si baja o sube el precio', alertaQuitada: 'Alerta quitada',
  alertaBajo: (n, a, b) => `📉 Bajó ${n}: ahora ${a} (antes ${b})`, alertaSubio: (n, a, b) => `📈 Subió ${n}: ahora ${a} (antes ${b})`,
  misAlertas: '🔔 Mis alertas', alertasNota: 'Te avisamos cuando abrís la app y el precio cambió ±5%. Los avisos con la app cerrada llegan con las cuentas.', ref: 'Precio al crearla', hoyP: 'Hoy',
  repT: 'Reportar error de precio', repH: '🚩 Reportar un problema', repQue: '¿Qué está mal?', rep1: 'El precio no coincide con el de la góndola', rep2: 'Es otro producto', rep3: 'El producto ya no se vende', rep4: 'Otro problema', repReal: 'Precio real (opcional)', repNota: 'Detalle (opcional)', repEnviar: 'Enviar reporte', repGracias: '¡Gracias! Revisamos tu reporte.', repErr: 'No pude enviar el reporte. Probá de nuevo.', m_rep: 'Reporte enviado',
  scanT: 'Escaneá el código de barras', scanManual: 'O escribí el código', scanBuscar: 'Buscar', scanNo: 'Ese producto todavía no está en nuestra base.', scanFuera: 'Ese producto no tiene precios en tu zona.', scanCam: 'No pude usar la cámara. Escribí el código.', scanCerrar: 'Cerrar',
  metasT: '🎯 Tu semana', metaAhorro: 'Ahorraste esta semana', metaMes: 'Ahorraste este mes', meta1: 'Comparar tu lista en 2 días distintos', meta2: 'Registrar una compra', meta3: 'Sumar una foto de producto', metaBonus: '¡Cumpliste las metas de la semana! 🎉', m_meta: 'Metas de la semana cumplidas',
  compT: '📤 Compartir mi ahorro', compTit: 'Este mes ahorré', compCon: 'con Thrift', compPriv: 'Permitir compartir mi ahorro', compPrivD: 'No se comparte nada automáticamente. Si lo apagás, se oculta el botón.', compOff: 'Compartir está desactivado en Ajustes.', compMsg: m => `Este mes ahorré ${m} con Thrift 🛒💚`, compOk: 'Imagen lista',
  cuentaInv: 'Invitado', cuentaDesc: 'Iniciá sesión para guardar tus puntos y fotos en todos tus dispositivos.', cuentaPronto: 'Las cuentas se activan en la próxima versión.', loginG: 'Entrar con Google', loginE: 'Entrar', crear: 'Crear cuenta', emailPh: 'Tu email', passPh: 'Contraseña (mín. 6)', salir: 'Salir', hola: n => `Hola, ${n}`, admin: '🛠️ Panel de administrador', errLogin: 'No pude iniciar sesión. Revisá los datos.', ok: 'Listo'
});
Object.assign(D.en, {
  porKg: 'per kg', porL: 'per liter', porU: 'per unit',
  alertaOn: '🔔 Alert me if the price changes', alertaOff: '🔕 Remove price alert', alertaCreada: 'Done: we will tell you if the price drops or rises', alertaQuitada: 'Alert removed',
  alertaBajo: (n, a, b) => `📉 ${n} dropped: now ${a} (was ${b})`, alertaSubio: (n, a, b) => `📈 ${n} went up: now ${a} (was ${b})`,
  misAlertas: '🔔 My alerts', alertasNota: 'We notify you when you open the app and a price moved ±5%. Alerts with the app closed arrive with accounts.', ref: 'Price when created', hoyP: 'Today',
  repT: 'Report a price error', repH: '🚩 Report a problem', repQue: "What's wrong?", rep1: "The price doesn't match the shelf", rep2: "It's a different product", rep3: 'The product is no longer sold', rep4: 'Other problem', repReal: 'Real price (optional)', repNota: 'Details (optional)', repEnviar: 'Send report', repGracias: 'Thanks! We will review your report.', repErr: 'Could not send the report. Try again.', m_rep: 'Report sent',
  scanT: 'Scan the barcode', scanManual: 'Or type the code', scanBuscar: 'Search', scanNo: 'That product is not in our database yet.', scanFuera: 'That product has no prices in your area.', scanCam: 'Could not use the camera. Type the code.', scanCerrar: 'Close',
  metasT: '🎯 Your week', metaAhorro: 'Saved this week', metaMes: 'Saved this month', meta1: 'Compare your list on 2 different days', meta2: 'Log a purchase', meta3: 'Add a product photo', metaBonus: 'You hit this week’s goals! 🎉', m_meta: 'Weekly goals completed',
  compT: '📤 Share my savings', compTit: 'This month I saved', compCon: 'with Thrift', compPriv: 'Allow sharing my savings', compPrivD: 'Nothing is shared automatically. If you turn it off the button is hidden.', compOff: 'Sharing is turned off in Settings.', compMsg: m => `This month I saved ${m} with Thrift 🛒💚`, compOk: 'Image ready',
  cuentaInv: 'Guest', cuentaDesc: 'Sign in to keep your points and photos on all your devices.', cuentaPronto: 'Accounts arrive in the next version.', loginG: 'Sign in with Google', loginE: 'Sign in', crear: 'Create account', emailPh: 'Your email', passPh: 'Password (min. 6)', salir: 'Sign out', hola: n => `Hi, ${n}`, admin: '🛠️ Admin panel', errLogin: 'Could not sign in. Check your details.', ok: 'Done'
});

// ---------- precio por kg / litro / unidad ----------
function unitTxt(pi, precio, largo) {
  const b = P[pi] && P[pi][6]; if (!b || !b[1]) return '';
  if (b[0] == 'u' && b[1] <= 1) return '';
  const v = precio / b[1], lbl = b[0] == 'kg' ? t('porKg') : b[0] == 'l' ? t('porL') : t('porU');
  return largo ? `${pe(v)} ${lbl}` : ` · ${pe(v)}/${b[0] == 'kg' ? 'kg' : b[0] == 'l' ? 'l' : 'u'}`;
}

// ---------- alertas de precio ----------
let AL = LS('th_alertas', []);
const guardarAL = () => SV('th_alertas', AL);
function alertaBtn(pi) { const on = AL.some(a => a.pi == pi); return `<button class="btn sec" style="margin-top:8px" onclick="toggleAlerta(${pi})">${on ? t('alertaOff') : t('alertaOn')}</button>`; }
function toggleAlerta(pi) {
  const i = AL.findIndex(a => a.pi == pi);
  if (i >= 0) { AL.splice(i, 1); toast(t('alertaQuitada')); }
  else { const o = ofertasCache.find(x => x.pi == pi); if (!o) return; AL.push({ pi, ref: o.best.precio, ts: Date.now() }); toast(t('alertaCreada')); try { if ('Notification' in window && Notification.permission == 'default') Notification.requestPermission(); } catch (e) { /* */ } }
  guardarAL(); verProducto(pi);
}
function avisar(msg) { toast(msg); try { if ('Notification' in window && Notification.permission == 'granted') new Notification('Thrift', { body: msg, icon: 'logo.svg' }); } catch (e) { /* */ } }
function chequearAlertas() {
  let cambio = false;
  AL.forEach(a => {
    const o = ofertasCache.find(x => x.pi == a.pi); if (!o) return;
    const now = o.best.precio, antes = a.ref, n = nom(P[a.pi][1]);
    if (now <= a.ref * 0.95) { setTimeout(() => avisar(t('alertaBajo', n, pe(now), pe(antes))), 1200); a.ref = now; cambio = true; }
    else if (now >= a.ref * 1.05) { setTimeout(() => avisar(t('alertaSubio', n, pe(now), pe(antes))), 1200); a.ref = now; cambio = true; }
  });
  if (cambio) guardarAL();
}
function renderAlertas() {
  const el = $('#xAlertas'); if (!el) return;
  el.innerHTML = AL.length ? `<h2>${t('misAlertas')}</h2>` + AL.map(a => { const o = ofertasCache.find(x => x.pi == a.pi); return `<div class="prod" onclick="verProducto(${a.pi})">${foto(P[a.pi])}<div class="pinfo"><div class="pname">${nom(P[a.pi][1])}</div><div class="pmeta">${t('ref')}: ${pe(a.ref)}</div></div><div class="pprice"><span class="price">${o ? pe(o.best.precio) : '—'}</span></div></div>`; }).join('') + `<p class="muted">${t('alertasNota')}</p>` : '';
}
const _pl = pintarLista; pintarLista = function () { _pl(); renderAlertas(); };
let _primera = true;
function onDatos() { if (_primera && ofertasCache.length) { _primera = false; chequearAlertas(); } }

// ---------- reportar error de precio ----------
function reportar(pi, si, precio) {
  window._rep = { pi, si, precio };
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><h2 style="margin-top:0">${t('repH')}</h2><div class="muted">${nom(P[pi][1])} · ${cadena(S[si][0])} · ${pe(precio)}</div>
  <p><b>${t('repQue')}</b></p>${['precio', 'otro', 'baja', 'otro_problema'].map((k, i) => `<label class="opt"><input type="radio" name="rt" value="${k}" ${i == 0 ? 'checked' : ''}> ${t('rep' + (i + 1))}</label>`).join('')}
  <input id="repReal" type="number" inputmode="numeric" placeholder="${t('repReal')}"><input id="repNota" maxlength="200" placeholder="${t('repNota')}" style="width:100%;padding:13px;border:1px solid var(--line);border-radius:12px;font-size:16px;margin:8px 0;background:var(--card);color:var(--tx)">
  <button class="btn" onclick="enviarReporte()">${t('repEnviar')}</button></div>`;
  abrir();
}
async function enviarReporte() {
  const r = window._rep, s = S[r.si];
  const body = { ean: P[r.pi][0], tienda: cadena(s[0]) + ' · ' + s[3] + ', ' + s[6], precio: r.precio, real: +($('#repReal').value) || null, tipo: document.querySelector('input[name=rt]:checked').value, nota: $('#repNota').value.slice(0, 200), fecha: META.fecha };
  try { const x = await fetch('/api/reporte', { method: 'POST', headers: await authHeaders(), body: JSON.stringify(body) }); if (!x.ok) throw 0; $('#detalle').classList.remove('on'); pts(5, t('m_rep'), false); toast(t('repGracias')); }
  catch (e) { toast(t('repErr')); }
}

// ---------- escáner de código de barras ----------
let _stream = null, _scanTimer = null;
function cerrarScan() { clearInterval(_scanTimer); if (_stream) _stream.getTracks().forEach(x => x.stop()); _stream = null; $('#detalle').classList.remove('on'); }
async function escanear() {
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><h2 style="margin-top:0">${t('scanT')}</h2><video id="scanV" playsinline muted style="width:100%;border-radius:16px;background:#000;max-height:46vh"></video>
  <p class="muted" style="text-align:center">${t('scanManual')}</p><div class="row"><input id="scanM" inputmode="numeric" placeholder="7790…" style="flex:1;padding:12px;border:1px solid var(--line);border-radius:12px;font-size:16px;background:var(--card);color:var(--tx)"><button class="btn" style="width:auto" onclick="codigoEscaneado($('#scanM').value)">${t('scanBuscar')}</button></div>
  <button class="btn sec" style="margin-top:10px" onclick="cerrarScan()">${t('scanCerrar')}</button></div>`;
  abrir(); $('#detalle').onclick = cerrarScan;
  try {
    _stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    const v = $('#scanV'); v.srcObject = _stream; await v.play();
    if ('BarcodeDetector' in window) {
      const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
      _scanTimer = setInterval(async () => { try { const r = await det.detect(v); if (r.length) codigoEscaneado(r[0].rawValue); } catch (e) { /* */ } }, 300);
    } else {
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      const rd = new ZXing.BrowserMultiFormatReader(); _scanTimer = setInterval(async () => { try { const r = await rd.decodeFromVideoElement(v); if (r) codigoEscaneado(r.getText()); } catch (e) { /* */ } }, 400);
    }
  } catch (e) { toast(t('scanCam')); }
}
function codigoEscaneado(c) {
  c = (c || '').replace(/\D/g, ''); if (c.length < 8) return;
  const cand = [c, c.padStart(13, '0'), c.replace(/^0+/, '')];
  const pi = P.findIndex(p => cand.includes(p[0]) || cand.includes(p[0].replace(/^0+/, '')));
  cerrarScan(); $('#detalle').onclick = () => $('#detalle').classList.remove('on');
  if (pi < 0) return toast(t('scanNo'));
  if (!ofertasCache.find(o => o.pi == pi)) return toast(t('scanFuera'));
  verProducto(pi);
}

// ---------- metas semanales y ahorro mensual ----------
const semKey = () => { const d = new Date(), j = new Date(d.getFullYear(), 0, 1); return d.getFullYear() + '-W' + Math.ceil(((d - j) / 864e5 + j.getDay() + 1) / 7); };
const mesKey = () => hoy().slice(0, 7);
function asegurarMetas() { if (!G.sem || G.sem.k != semKey()) G.sem = { k: semKey(), ahorro: 0, comparar: 0, compra: 0, foto: 0, bonus: false }; if (!G.mes || G.mes.k != mesKey()) G.mes = { k: mesKey(), ahorro: 0 }; }
function metaEvento(tipo, valor, unaPorDia) {
  asegurarMetas();
  if (unaPorDia) { const k = 'ev' + tipo + hoy(); if (G.log.includes(k)) return; G.log.push(k); }
  G.sem[tipo] = (G.sem[tipo] || 0) + 1;
  if (tipo == 'compra') { G.sem.ahorro += valor; G.mes.ahorro += valor; }
  SV('th_game', G);
  if (!G.sem.bonus && G.sem.comparar >= 2 && G.sem.compra >= 1 && G.sem.foto >= 1) { G.sem.bonus = true; SV('th_game', G); setTimeout(() => pts(50, t('m_meta'), false), 600); }
}
let compartirOk = LS('th_compartir', true);
function setCompartir() { compartirOk = !compartirOk; SV('th_compartir', compartirOk); pintarPerfil(); }
function metaFila(txt, a, b) { return `<div class="row" style="margin-top:8px"><span style="font-size:13px">${a >= b ? '✅' : '⬜'} ${txt}</span><span class="muted">${Math.min(a, b)}/${b}</span></div><div class="bar" style="margin:4px 0 0"><i style="width:${Math.min(100, a / b * 100)}%"></i></div>`; }
async function compartirAhorro() {
  asegurarMetas(); const m = pe(G.mes.ahorro);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#047857'); g.addColorStop(1, '#10b981'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = '#ffffff22'; x.beginPath(); x.arc(900, 220, 260, 0, 7); x.fill();
  try { const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'logo.svg'; }); x.drawImage(im, 440, 150, 200, 200); } catch (e) { /* */ }
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 64px system-ui,sans-serif'; x.fillText(t('compTit'), 540, 560);
  x.font = '800 190px system-ui,sans-serif'; x.fillText(m, 540, 790);
  x.font = '600 64px system-ui,sans-serif'; x.fillText(t('compCon') + ' 💚', 540, 900);
  x.font = '800 90px system-ui,sans-serif'; x.fillText('thrift', 540, 1180);
  const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], 'mi-ahorro-thrift.png', { type: 'image/png' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: t('compMsg', m) }); return; } } catch (e) { return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mi-ahorro-thrift.png'; a.click(); toast(t('compOk'));
}
function extrasPerfil() {
  asegurarMetas();
  const s = G.sem;
  $('#xMetas').innerHTML = `<div class="card"><b>${t('metasT')}</b><div class="row" style="margin-top:8px"><div><div class="muted">${t('metaAhorro')}</div><div class="big" style="font-size:24px">${pe(s.ahorro)}</div></div><div style="text-align:right"><div class="muted">${t('metaMes')}</div><div class="big" style="font-size:24px">${pe(G.mes.ahorro)}</div></div></div>
  ${metaFila(t('meta1'), s.comparar, 2)}${metaFila(t('meta2'), s.compra, 1)}${metaFila(t('meta3'), s.foto, 1)}${s.bonus ? `<div class="tag g" style="margin:10px 0 0">${t('metaBonus')}</div>` : ''}
  ${compartirOk ? `<button class="btn sec" style="margin-top:12px" onclick="compartirAhorro()">${t('compT')}</button>` : `<p class="muted" style="margin:10px 0 0">${t('compOff')}</p>`}</div>`;
  const ajustes = $('#v-perfil .card .set:last-child'); // fila de privacidad dentro de Ajustes
  if (ajustes && !$('#xPriv')) ajustes.insertAdjacentHTML('afterend', `<div class="set" id="xPriv" style="margin:14px 0 0"><div class="row" onclick="setCompartir()"><div><b style="margin:0">${t('compPriv')}</b><div class="muted">${t('compPrivD')}</div></div><span class="tag ${compartirOk ? 'g' : ''}">${compartirOk ? t('act') : t('activar')}</span></div></div>`);
  pintarCuenta(); pintarInstalar(); pieLegal();
}

// ---------- cuentas (Firebase Auth) ----------
let USER = null, ROL = null, fbAuth = null;
window.ES_ADMIN = !!LS('th_admin', false);  // la cuenta administradora tiene todos los niveles, colores e insignias desbloqueados
async function cargarFirebase() {
  if (!window.FIREBASE_CONFIG || fbAuth) return;
  const js = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  await js('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js'); await js('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
  firebase.initializeApp(window.FIREBASE_CONFIG); fbAuth = firebase.auth();
  fbAuth.onAuthStateChanged(async u => {
    USER = u; ROL = null; let ok = !u;                       // sin sesión: se sabe que no es admin
    if (u) { try { const r = await fetch('/api/yo', { method: 'POST', headers: await authHeaders() }); if (r.ok) { ROL = (await r.json()).rol; ok = true; } } catch (e) { /* sin internet: se deja como estaba */ } }
    if (ok) { const adm = ROL == 'admin'; if (adm != window.ES_ADMIN) { window.ES_ADMIN = adm; SV('th_admin', adm); aplicarPerfil(); pintarPerfil(); } }
    pintarCuenta();
  });
}
async function authHeaders() { const h = { 'content-type': 'application/json' }; try { if (USER) h.authorization = 'Bearer ' + await USER.getIdToken(); } catch (e) { /* */ } return h; }
function pintarCuenta() {
  const el = $('#xCuenta'); if (!el) return;
  if (!window.FIREBASE_CONFIG) { el.innerHTML = `<div class="card row"><div style="display:flex;gap:12px;align-items:center"><div class="avatar">👤</div><div><b>${t('cuentaInv')}</b><div class="muted">${t('cuentaPronto')}</div></div></div></div>`; return; }
  if (USER) { el.innerHTML = `<div class="card"><div class="row"><div style="display:flex;gap:12px;align-items:center"><div class="avatar">${(USER.displayName || USER.email || '?')[0].toUpperCase()}</div><div><b>${t('hola', USER.displayName || USER.email)}</b><div class="muted">${USER.email || ''}</div></div></div><button class="mini" onclick="fbAuth.signOut()">${t('salir')}</button></div>${ROL == 'admin' ? `<a class="btn sec" style="display:block;text-align:center;margin-top:10px;text-decoration:none" href="admin.html">${t('admin')}</a>` : ''}</div>`; return; }
  el.innerHTML = `<div class="card"><div class="row" style="margin-bottom:10px"><div style="display:flex;gap:12px;align-items:center"><div class="avatar">👤</div><div><b>${t('cuentaInv')}</b><div class="muted">${t('cuentaDesc')}</div></div></div></div>
  <button class="btn" onclick="loginGoogle()">${t('loginG')}</button>
  <input id="lgE" type="email" placeholder="${t('emailPh')}" style="width:100%;padding:12px;border:1px solid var(--line);border-radius:12px;margin-top:10px;font-size:16px;background:var(--card);color:var(--tx)"><input id="lgP" type="password" placeholder="${t('passPh')}" style="width:100%;padding:12px;border:1px solid var(--line);border-radius:12px;margin-top:8px;font-size:16px;background:var(--card);color:var(--tx)">
  <div class="row" style="margin-top:8px;gap:8px"><button class="btn sec" onclick="loginMail(false)">${t('loginE')}</button><button class="btn sec" onclick="loginMail(true)">${t('crear')}</button></div></div>`;
}
async function loginGoogle() {
  try { await cargarFirebase(); const pr = new firebase.auth.GoogleAuthProvider(); try { await fbAuth.signInWithPopup(pr); } catch (e) { if (/popup|operation-not-supported|web-storage/.test(e.code || '')) await fbAuth.signInWithRedirect(pr); else throw e; } }
  catch (e) { toast(t('errLogin') + ' (' + (e.code || e.message || '?') + ')'); }
}
async function loginMail(nueva) { try { await cargarFirebase(); const e = $('#lgE').value.trim(), p = $('#lgP').value; await (nueva ? fbAuth.createUserWithEmailAndPassword(e, p) : fbAuth.signInWithEmailAndPassword(e, p)); } catch (e) { toast(t('errLogin')); } }
cargarFirebase().catch(() => {});

// visita anónima del día (estadística para el panel admin)
try { const dk = 'th_vis' + hoy(); if (!localStorage.getItem(dk)) { localStorage.setItem(dk, 1); fetch('/api/visita', { method: 'POST', body: '{}' }).catch(() => {}); } } catch (e) { /* */ }

// ---------- modo sin internet + app instalable ----------
Object.assign(D.es, { offline: '📴 Sin conexión: te mostramos los últimos precios guardados', instalar: '📲 Instalar Thrift', online: 'Volviste a estar conectado' });
Object.assign(D.en, { offline: '📴 Offline: showing the last saved prices', instalar: '📲 Install Thrift', online: 'You are back online' });
function estadoRed() {
  let b = document.getElementById('offBar');
  if (!navigator.onLine) { if (!b) { b = document.createElement('div'); b.id = 'offBar'; document.body.appendChild(b); } b.textContent = t('offline'); b.style.display = 'block'; }
  else if (b && b.style.display != 'none') { b.style.display = 'none'; toast(t('online')); }
}
addEventListener('online', estadoRed); addEventListener('offline', estadoRed); estadoRed();
let _instalar = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); _instalar = e; const el = $('#xInstalar'); if (el) pintarInstalar(); });
function pintarInstalar() { const el = $('#xInstalar'); if (!el) return; el.innerHTML = _instalar ? `<button class="btn sec" style="margin-bottom:12px" onclick="_instalar.prompt();_instalar=null;pintarInstalar()">${t('instalar')}</button>` : ''; }
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/^(localhost|127\.)/.test(location.hostname)) { const hab = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('/sw.js').then(r => r.update()).catch(() => {}); navigator.serviceWorker.addEventListener('controllerchange', () => { if (hab && !window._recarga) { window._recarga = 1; location.reload(); } }); }
// atajos de la app (manifest)
{ const q = new URLSearchParams(location.search); if (q.get('v') == 'lista') setTimeout(() => irA('lista'), 2200); if (q.get('escanear')) setTimeout(() => escanear(), 2200); }

// ---------- historial de precios ----------
Object.assign(D.es, { histT: '📈 Historial de precio', histNac: 'Precio mediano en todo el país', histJunt: 'Estamos juntando el historial: desde hoy guardamos el precio de cada día. Volvé en unos días.', histBaja: p => `📉 Hoy está ${p}% más barato que el promedio de los días anteriores`, histSube: p => `📈 Hoy está ${p}% más caro que el promedio de los días anteriores`, histEst: '➡️ El precio viene estable', histDias: n => `${n} días de datos`, histMin: 'mínimo', histMax: 'máximo' });
Object.assign(D.en, { histT: '📈 Price history', histNac: 'Median price nationwide', histJunt: 'We are building the history: from today we save each day’s price. Check back in a few days.', histBaja: p => `📉 Today it is ${p}% cheaper than the average of previous days`, histSube: p => `📈 Today it is ${p}% pricier than the average of previous days`, histEst: '➡️ The price has been steady', histDias: n => `${n} days of data`, histMin: 'min', histMax: 'max' });
let _hist = null;
async function cargarHistorial() {
  if (_hist) return _hist;
  try { const r = await fetch(DATA + 'history.json'); if (!r.ok) throw 0; _hist = await r.json(); } catch (e) { _hist = { fechas: [], e: {} }; }
  return _hist;
}
function dibujarHist(h, ean) {
  const a = h.e[ean]; if (!a) return `<div class="muted">${t('histJunt')}</div>`;
  const med = a[0], f = h.fechas, idx = med.map((v, i) => v ? i : -1).filter(i => i >= 0);
  if (idx.length < 2) return `<div class="muted">${t('histJunt')}</div>`;
  const vals = idx.map(i => med[i]), mn = Math.min(...vals), mx = Math.max(...vals), W = 300, H = 70, rg = (mx - mn) || 1;
  const pts = idx.map((ix, k) => [k / (idx.length - 1) * W, H - 6 - (med[ix] - mn) / rg * (H - 16)]);
  const lineas = pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const hoyV = vals[vals.length - 1], prev = vals.slice(0, -1), prom = prev.reduce((s, v) => s + v, 0) / prev.length, pct = Math.round((hoyV - prom) / prom * 100);
  const veredicto = pct <= -5 ? t('histBaja', Math.abs(pct)) : pct >= 5 ? t('histSube', pct) : t('histEst');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:80px"><polygon points="0,${H} ${lineas} ${W},${H}" fill="var(--g)" opacity=".15"/><polyline points="${lineas}" fill="none" stroke="var(--g)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="4" fill="var(--g)"/></svg>
  <div class="row muted" style="font-size:12px"><span>${f[idx[0]].slice(5)}</span><span>${t('histDias', idx.length)} · ${t('histMin')} ${pe(mn)} · ${t('histMax')} ${pe(mx)}</span><span>${f[idx[idx.length - 1]].slice(5)}</span></div>
  <div style="margin-top:8px;font-weight:600">${veredicto}</div><div class="muted" style="font-size:11px">${t('histNac')}</div>`;
}
const _vp = verProducto;
verProducto = function (pi) {
  _vp(pi);
  const h2 = document.querySelector('#detalle .panel h2'); if (!h2) return;
  h2.insertAdjacentHTML('beforebegin', `<div class="card" id="xHist" style="margin-top:12px"><b>${t('histT')}</b><div id="xHistB" class="muted">…</div></div>`);
  cargarHistorial().then(h => { const el = document.getElementById('xHistB'); if (el) el.innerHTML = dibujarHist(h, P[pi][0]); });
};

// ---------- privacidad: eliminar cuenta, borrar datos locales, enlaces legales ----------
Object.assign(D.es, { legal: 'Privacidad', terminos: 'Términos', delCuenta: '🗑️ Eliminar mi cuenta', delConf: '¿Eliminar tu cuenta y tus datos? No se puede deshacer.', delOk: 'Cuenta eliminada', delErr: 'Por seguridad, cerrá sesión, volvé a entrar y probá de nuevo.', delLocal: 'Borrar mis datos de este dispositivo', delLocalConf: '¿Borrar puntos, lista, alertas y ajustes de este dispositivo?' });
Object.assign(D.en, { legal: 'Privacy', terminos: 'Terms', delCuenta: '🗑️ Delete my account', delConf: 'Delete your account and data? This cannot be undone.', delOk: 'Account deleted', delErr: 'For security, sign out, sign in again and retry.', delLocal: 'Erase my data on this device', delLocalConf: 'Erase points, list, alerts and settings on this device?' });
async function eliminarCuenta() {
  if (!USER || !confirm(t('delConf'))) return;
  try { const h = await authHeaders(); const r = await fetch('/api/borrar', { method: 'POST', headers: h, body: '{}' }); if (!r.ok) throw 0; await USER.delete(); toast(t('delOk')); }
  catch (e) { toast(t('delErr')); }
}
function borrarLocal() { if (!confirm(t('delLocalConf'))) return; Object.keys(localStorage).filter(k => k.startsWith('th_')).forEach(k => localStorage.removeItem(k)); location.reload(); }
function pieLegal() { const el = $('#xLegal'); if (el) el.innerHTML = `<div class="card" style="margin-top:14px">${USER ? `<button class="btn sec" style="margin-bottom:8px" onclick="eliminarCuenta()">${t('delCuenta')}</button>` : ''}<button class="btn sec" onclick="borrarLocal()">${t('delLocal')}</button><p class="muted" style="text-align:center;margin:12px 0 0"><a href="privacidad.html" target="_blank">${t('legal')}</a> · <a href="terminos.html" target="_blank">${t('terminos')}</a></p></div>`; }

// ---------- orden de resultados (precio / por kg-litro / descuento) ----------
Object.assign(D.es, { ordPrecio: 'Menor precio', ordUnidad: 'Menor precio por kg/l', ordDesc: 'Mayor descuento' });
Object.assign(D.en, { ordPrecio: 'Lowest price', ordUnidad: 'Lowest price per kg/l', ordDesc: 'Biggest discount' });
let ORDEN = LS('th_orden', 'precio');
const precioU = o => { const b = P[o.pi][6]; return b && b[1] && b[0] != 'u' ? o.best.precio / b[1] : Infinity; };
function ordenarRes(a) {
  const f = ORDEN == 'unidad' ? (x, y) => precioU(x) - precioU(y) : ORDEN == 'desc' ? (x, y) => y.ahorro - x.ahorro : (x, y) => x.best.precio - y.best.precio;
  return a.sort(f);
}
function ordenChips() { return `<div class="chips scroll" style="margin:6px 0 10px">${[['precio', 'ordPrecio'], ['unidad', 'ordUnidad'], ['desc', 'ordDesc']].map(([k, tx]) => `<button class="chip ${ORDEN == k ? 'on' : ''}" onclick="setOrden('${k}')">${t(tx)}</button>`).join('')}</div>`; }
function setOrden(k) { ORDEN = k; SV('th_orden', k); buscar(); }

// ---------- compartir mi lista (WhatsApp / cualquier app) y abrir una lista compartida ----------
Object.assign(D.es, { compLista: '📤 Compartir mi lista', listaTit: 'Mi lista de compras en Thrift', listaImp: n => `Te compartieron una lista con ${n} productos. Ya la cargué en tu lista.`, listaSin: 'Esa lista tiene productos que no están en la base.' });
Object.assign(D.en, { compLista: '📤 Share my list', listaTit: 'My shopping list on Thrift', listaImp: n => `Someone shared a list with ${n} products. It was added to your list.`, listaSin: 'That list has products that are not in the database.' });
function urlLista() { return location.origin + '/?lista=' + lista.map(pi => P[pi][0]).join(','); }
async function compartirLista() {
  if (!lista.length) return toast(t('listaVacia'));
  const txt = t('listaTit') + ':\n' + lista.map(pi => '• ' + nom(P[pi][1])).join('\n') + '\n' + urlLista();
  try { if (navigator.share) { await navigator.share({ title: 'Thrift', text: txt }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(txt); toast(t('compOk')); } catch (e) { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); }
}
{ const _rl = renderAlertas; renderAlertas = function () { _rl(); const el = $('#listaItems'); if (el && lista.length && !$('#xCompLista')) el.insertAdjacentHTML('afterend', `<button id="xCompLista" class="btn sec" style="margin:8px 0" onclick="compartirLista()">${t('compLista')}</button>`); if (!lista.length) { const b = $('#xCompLista'); if (b) b.remove(); } }; }
function cargarListaCompartida() {
  const q = new URLSearchParams(location.search).get('lista'); if (!q) return;
  const eans = q.split(',').filter(e => /^\d{8,14}$/.test(e)).slice(0, 60), idx = eans.map(e => P.findIndex(p => p[0] == e)).filter(i => i >= 0);
  history.replaceState(null, '', location.pathname);
  idx.forEach(pi => { if (!lista.includes(pi)) lista.push(pi); }); SV('th_lista', lista);
  if (idx.length) { toast(t('listaImp', idx.length)); irA('lista'); } else toast(t('listaSin'));
}
{ const _od = onDatos; let _l = true; onDatos = function () { _od(); if (_l && P.length) { _l = false; cargarListaCompartida(); } }; }
