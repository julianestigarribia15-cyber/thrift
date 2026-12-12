/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Platos y menú semanal a partir de tu lista de compras (reglas propias, sin IA ni servidores).
Object.assign(D.es, {
  mTit: '🍽️ Platos y menú', mCard: 'Platos y menú de la semana', mCardD: 'Armamos platos con lo que ponés en tu lista, con su receta y sus nutrientes.',
  mBtn: '🍽️ Armar platos y menú semanal', mVol: '‹ Volver', mPers: 'Personas', mPerfil: 'Para quién',
  mGen: 'Todos', mMay: 'Adultos mayores', mVeg: 'Vegetariano', mSolo: 'Solo con lo que tengo en mi lista', mTabP: 'Platos con tu lista', mTabS: 'Menú de la semana',
  mVacio: 'Tu lista está vacía. Agregá productos (arroz, pollo, huevos, fideos, leche…) y te armo platos con eso. Mientras tanto, mirá estas ideas:',
  mYaPodes: 'Lo podés cocinar ya', mUsas: n => `Usás ${n} de tu lista`, mFalta: 'Te falta', mNada: 'No hay platos que cumplan ese filtro. Probá desactivarlo.', mTodo: 'Tenés todo',
  mMin: n => `${n} min`, mBlando: 'Blando', mVegT: 'Vegetariano', mRapido: 'Rápido',
  mIng: 'Ingredientes', mPasos: 'Cómo se cocina', mNut: 'Nutrientes por persona', mTip: 'Dato útil', mAgregarFalta: 'Agregar lo que falta a mi lista', mAgr: n => `Agregué ${n} productos a tu lista`, mNadaAgr: 'No encontré productos para agregar (los frescos se compran en la verdulería).',
  mOtro: '🔄 Otro menú', mDes: 'Desayuno', mAlm: 'Almuerzo', mCena: 'Cena', mDias: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  mSemT: 'Promedio diario de la semana', mObj: 'objetivo', mCompra: 'Para cocinar todo el menú necesitás', mCompraBas: 'Básicos de casa: aceite, cebolla, ajo y sal.', mVerd: 'verdulería', mEnLista: 'ya en tu lista', mAgregarTodo: 'Agregar a mi lista todo lo que se compra en el súper',
  mCarn: 'carnicería', mEco: 'Priorizar los platos más baratos', mOrdL: 'Mejor para mi lista', mOrdP: 'Más baratos primero', mOrd: 'Ordenar',
  mPP: (v, ok, n) => `${ok ? '≈' : 'desde'} ${v} de compras${n > 1 ? ` (${n} personas)` : ''}`, mCompraPlato: 'Qué tenés que comprar y cuánto sale', mPaqNota: 'Precio del paquete entero: en el súper no se vende la porción justa. Lo que sobra te sirve para otros platos.', mPorPers: 'por persona', mCostoSem: 'Costo estimado de la compra para la semana', mCostoNota: f => `Estimación con paquetes enteros del producto más barato de tu zona (SEPA). Frutas y verduras: precio mayorista de referencia del Mercado Central${f ? ' del ' + f : ''}; en la verdulería suelen costar más. No incluye aceite, cebolla, ajo ni condimentos.`, mTotalR: 'Total a comprar',
  mAviso: 'Información orientativa con valores aproximados. No reemplaza la consulta con un médico o nutricionista, sobre todo si tenés diabetes, hipertensión, enfermedad renal, alergias o tomás medicación.',
  mTipsT: '💡 Tips para adultos mayores',
  nk: { kcal: 'Calorías', prot: 'Proteínas', carb: 'Carbohidratos', grasa: 'Grasas', fibra: 'Fibra', ca: 'Calcio', fe: 'Hierro', vd: 'Vitamina D', b12: 'Vitamina B12', vc: 'Vitamina C' }
});
Object.assign(D.en, {
  mTit: '🍽️ Meals & menu', mCard: 'Meals and weekly menu', mCardD: 'We build meals from your shopping list, with recipes and nutrients.',
  mBtn: '🍽️ Build meals & weekly menu', mVol: '‹ Back', mPers: 'People', mPerfil: 'For whom',
  mGen: 'Everyone', mMay: 'Older adults', mVeg: 'Vegetarian', mSolo: 'Only with what is on my list', mTabP: 'Meals from your list', mTabS: 'Weekly menu',
  mVacio: 'Your list is empty. Add products (rice, chicken, eggs, pasta, milk…) and I will build meals with them. Meanwhile, here are some ideas:',
  mYaPodes: 'You can cook it now', mUsas: n => `Uses ${n} from your list`, mFalta: 'Missing', mNada: 'No meals match that filter. Try turning it off.', mTodo: 'You have everything',
  mMin: n => `${n} min`, mBlando: 'Soft', mVegT: 'Vegetarian', mRapido: 'Quick',
  mIng: 'Ingredients', mPasos: 'How to cook', mNut: 'Nutrients per person', mTip: 'Useful tip', mAgregarFalta: 'Add missing items to my list', mAgr: n => `Added ${n} products to your list`, mNadaAgr: 'No products to add (fresh produce is bought at the greengrocer).',
  mOtro: '🔄 Another menu', mDes: 'Breakfast', mAlm: 'Lunch', mCena: 'Dinner', mDias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  mSemT: 'Daily average this week', mObj: 'target', mCompra: 'To cook the whole menu you need', mCompraBas: 'Pantry basics: oil, onion, garlic and salt.', mVerd: 'greengrocer', mEnLista: 'already on your list', mAgregarTodo: 'Add everything sold at the supermarket to my list',
  mCarn: 'butcher', mEco: 'Prefer the cheapest meals', mOrdL: 'Best for my list', mOrdP: 'Cheapest first', mOrd: 'Sort',
  mPP: (v, ok, n) => `${ok ? '≈' : 'from'} ${v} of groceries${n > 1 ? ` (${n} people)` : ''}`, mCompraPlato: 'What to buy and what it costs', mPaqNota: 'Price of the whole package: supermarkets do not sell the exact portion. Leftovers work for other dishes.', mPorPers: 'per person', mCostoSem: 'Estimated shopping cost for the week', mCostoNota: f => `Estimate using whole packages of the cheapest product in your area (SEPA). Fruit and vegetables: wholesale reference price from Mercado Central${f ? ' as of ' + f : ''}; at the greengrocer they usually cost more. Excludes oil, onion, garlic and seasonings.`, mTotalR: 'Total to buy',
  mAviso: 'Approximate, informational values. It does not replace advice from a doctor or nutritionist, especially with diabetes, hypertension, kidney disease, allergies or medication.',
  mTipsT: '💡 Tips for older adults',
  nk: { kcal: 'Calories', prot: 'Protein', carb: 'Carbs', grasa: 'Fat', fibra: 'Fiber', ca: 'Calcium', fe: 'Iron', vd: 'Vitamin D', b12: 'Vitamin B12', vc: 'Vitamin C' }
});

// ---------- cálculo ----------
const OBJ = {
  general: { kcal: 2000, prot: 60, ca: 1000, fe: 12, fibra: 25, vd: 15, b12: 2.4, vc: 80 },
  mayor: { kcal: 1800, prot: 75, ca: 1200, fe: 8, fibra: 25, vd: 20, b12: 2.4, vc: 85 },
  veg: { kcal: 2000, prot: 55, ca: 1000, fe: 14, fibra: 25, vd: 15, b12: 2.4, vc: 80 }
};
const UNI = { kcal: 'kcal', prot: 'g', carb: 'g', grasa: 'g', fibra: 'g', ca: 'mg', fe: 'mg', vd: 'µg', b12: 'µg', vc: 'mg' };
const TIPS_MAYOR = {
  es: [
    'Proteína en cada comida (huevo, pollo, pescado, lácteos, legumbres): ayuda a conservar los músculos.',
    'Calcio: lácteos, sardinas con espinas y verdes oscuros cuidan los huesos. Priorizá 3 porciones de lácteos por día.',
    'Vitamina D: casi no se logra solo con comida. Tomá algo de sol (con protección) y consultá con tu médico si necesitás suplemento.',
    'Vitamina B12: cuesta más absorberla con los años. Huevos, lácteos, carnes y pescado la aportan; consultá si hay que controlarla.',
    'Tomá líquidos aunque no tengas sed (agua, caldos, infusiones) y comé poca sal.',
    'Si te cuesta masticar, elegí los platos marcados como “Blando”.'],
  en: [
    'Protein at every meal (eggs, chicken, fish, dairy, legumes) helps preserve muscle.',
    'Calcium: dairy, sardines with bones and dark leafy greens protect bones. Aim for 3 servings of dairy a day.',
    'Vitamin D: hard to get from food alone. Get some sun (with protection) and ask your doctor if you need a supplement.',
    'Vitamin B12: harder to absorb with age. Eggs, dairy, meat and fish provide it; ask whether it should be checked.',
    'Drink fluids even if you are not thirsty (water, broth, tea) and go easy on salt.',
    'If chewing is hard, choose the dishes marked “Soft”.']
};
const EN = () => lang == 'en';
const RN = r => (EN() && r.ne) || r.n, RP = r => (EN() && r.pasosEn) || r.pasos, RT = r => (EN() && r.tipEn) || r.tip, IN = k => (EN() && ING[k].ne) || ING[k].n;
const lugar = k => ING[k].lug == 'carn' ? t('mCarn') : t('mVerd');
const peso = n => '$' + Math.round(n).toLocaleString(EN() ? 'en-US' : 'es-AR');
let MCFG = Object.assign({ pers: 1, perfil: 'general', solo: false, eco: false, ord: 'lista', tab: 'platos', seed: 1 }, LS('th_menu', {}));

// ---------- costos aproximados ----------
// Envasados: el producto más barato (por kg/l/unidad) entre las ofertas de tu zona (SEPA).
// Frutas y verduras: precio mayorista de referencia del Mercado Central (fuente oficial), porque SEPA casi no los trae.
let FRESCOS = null, _frTry = false;
const fechaFrescos = () => { const f = FRESCOS && FRESCOS.fecha; return /^\d{4}-\d{2}-\d{2}/.test(f || '') ? f.slice(8, 10) + '/' + f.slice(5, 7) + '/' + f.slice(0, 4) : ''; };
function cargarFrescos() {
  if (_frTry) return; _frTry = true;
  fetch(DATA + 'frescos.json').then(r => r.ok ? r.json() : null).then(j => { FRESCOS = j; if ($('#v-menu') && $('#v-menu').classList.contains('on')) pintarMenu(); }).catch(() => {});
}
const _pg = {};
function precioG(k) { // $ por gramo (o ml) del ingrediente, o null si no hay dato
  const x = ING[k]; if (x.basico) return null;
  const key = k + '|' + ofertasCache.length + (FRESCOS ? 'f' : ''); if (key in _pg) return _pg[key];
  let r = null;
  if (x.mc && FRESCOS && FRESCOS.kg && FRESCOS.kg[x.mc]) r = FRESCOS.kg[x.mc] / 1000;
  else if (!x.fresco && x.re) {
    let best = Infinity;
    for (const o of ofertasCache) {
      if (claveDe(o.pi) != k) continue;
      const b = P[o.pi][6]; let g = null;
      if (b && b[1] && b[0] != 'u') g = o.best.precio / (b[1] * 1000);
      else if (b && b[1] && x.pz) g = o.best.precio / b[1] / x.pz.g;
      if (g != null && g < best) best = g;
    }
    if (best < Infinity) r = best;
  }
  return (_pg[key] = r);
}
function compra(k, g) { // lo que realmente hay que comprar para g gramos: paquetes enteros ({costo, n, tam, suelto}) o null si no hay dato
  const x = ING[k]; if (x.basico) return null;
  if (x.mc && FRESCOS && FRESCOS.kg && FRESCOS.kg[x.mc]) return { costo: FRESCOS.kg[x.mc] / 1000 * g, suelto: true };
  if (x.fresco || !x.re) return null;
  const key = k + '|' + ofertasCache.length + '|' + Math.round(g); _cp = _cp || {}; if (key in _cp) return _cp[key];
  let best = null;
  for (const o of ofertasCache) {
    if (claveDe(o.pi) != k) continue;
    const b = P[o.pi][6]; let tam = null;
    if (b && b[1] && b[0] != 'u') tam = b[1] * 1000; else if (b && b[1] && x.pz) tam = b[1] * x.pz.g;
    if (!tam) continue;
    const n = Math.max(1, Math.ceil(g / tam - 1e-9)), costo = n * o.best.precio;
    if (!best || costo < best.costo || (costo == best.costo && tam < best.tam)) best = { costo, n, tam, unidad: b[0] == 'u' ? 'u' : (b[0] == 'l' ? 'ml' : 'g') };
  }
  return (_cp[key] = best);
}
let _cp = null;
function txtPaq(c) { // "1 × 500 g" / "1 × 1 l" / "por peso"
  if (c.suelto) return EN() ? 'sold by weight' : 'se compra por peso';
  const t_ = c.tam >= 1000 ? (Math.round(c.tam / 100) / 10) + (c.unidad == 'ml' ? ' l' : ' kg') : Math.round(c.tam) + (c.unidad == 'ml' ? ' ml' : ' g');
  return `${c.n} × ${t_}`;
}
function costoPP(r, n = MCFG.pers) { // total a comprar para n personas (paquetes enteros) de los ingredientes que no son básicos de casa; {v, ok}
  let v = 0, ok = true;
  r.ing.forEach(([k, g]) => { if (ING[k].basico) return; const c = compra(k, g * n); if (c == null) ok = false; else v += c.costo; });
  return { v, ok };
}
const guardarM = () => SV('th_menu', MCFG);
const objetivo = () => OBJ[MCFG.perfil == 'mayor' ? 'mayor' : MCFG.perfil == 'veg' ? 'veg' : 'general'];

const _nutCache = {};
function nutR(r) { // nutrientes por persona
  if (_nutCache[r.id]) return _nutCache[r.id];
  const o = Object.fromEntries(NUT.map(k => [k, 0]));
  r.ing.forEach(([k, g]) => ING[k].v.forEach((x, i) => { o[NUT[i]] += x * g / 100; }));
  NUT.forEach(k => { o[k] = Math.round(o[k] * 10) / 10; });
  return (_nutCache[r.id] = o);
}
const normP = pi => sinTilde(P[pi][1]);
const NO_COMIDA = /\bsopas?\b|caldos?\b|cubitos?|aderezo|saborizad|\b(gatos?|perros?|mascotas?|cachorros?)\b|cat chow|dog chow|pedigree|whiskas|alim(ento)? para|shampoo|jabon|suavizante|detergente|ferm\b|fermentad|probiot|actimel|chocolat|alfajor|galletit|golosina|helado|snack|papas fritas|sabor(izad)?/;
const _cl = new Map();
function claveDe(pi) {
  if (_cl.has(pi)) return _cl.get(pi);
  const n = normP(pi); let r = null;
  if (!NO_COMIDA.test(n)) for (const k in ING) { const g = ING[k]; if (g.re && g.re.test(n) && !(g.ex && g.ex.test(n))) { r = k; break; } }
  _cl.set(pi, r); return r;
}
function disponibles() { const s = new Set(); lista.forEach(pi => { const k = claveDe(pi); if (k) s.add(k); }); return s; }
const claves = r => r.ing.map(x => x[0]).filter(k => !ING[k].basico);
function cobertura(r, disp) { const c = claves(r), ok = c.filter(k => disp.has(k)); return { ok, falta: c.filter(k => !disp.has(k)), f: c.length ? ok.length / c.length : 1 }; }
function qty(k, g) {
  const x = ING[k]; g = g * MCFG.pers;
  if (x.pz) { const n = Math.round(g / x.pz.g * 2) / 2; return n + ' ' + (n == 1 ? x.pz.s : x.pz.p); }
  if (g >= 1000) return (Math.round(g / 100) / 10).toString().replace('.', ',') + (x.liq ? ' l' : ' kg');
  return Math.round(g) + (x.liq ? ' ml' : ' g');
}
const aceptaPerfil = r => MCFG.perfil != 'veg' || r.tag.includes('veg');
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const proteinaPrincipal = r => ['pollo', 'carne', 'cerdo', 'atun', 'sardinas', 'huevo'].find(k => r.ing.some(x => x[0] == k)) || 'veg';

// Origen del plato: 'ar' = criollo/argentino, 'int' = internacional. Los platos nuevos traen el tag; los viejos se reconocen por el nombre.
const AR_RE = /empanada|milanesa|locro|puchero|carbonada|choripán|gramajo|guiso|tuco|ñoquis|canelones|pastel de (papa|choclo)|humita|pascualina|tarta|bondiola|bife|asado|polenta|carrero|hígado|ensalada rusa|albóndigas|zapallitos rellenos|fideos con (manteca|crema|salsa fileto)/i;
const esAr = r => r.tag.includes('ar') || (!r.tag.includes('int') && AR_RE.test(r.n));
function armarSemana() {
  const rnd = mulberry(MCFG.seed * 7919 + 13), disp = disponibles(), obj = objetivo(), usados = {}, dias = [];
  let prev = null, nAr = 0, nInt = 0; const prc = {};
  const mediana = {};
  if (MCFG.eco) ['d', 'p'].forEach(tp => { const v = RECETAS.filter(r => r.t == tp).map(r => costoPP(r).v).filter(x => x > 0).sort((a, b) => a - b); mediana[tp] = v.length ? v[v.length >> 1] : 1; });
  const elegir = (tipo, dia) => {
    let c = RECETAS.filter(r => r.t == tipo && aceptaPerfil(r) && (usados[r.id] || 0) < 2);
    if (MCFG.solo) { const sin = c.filter(r => cobertura(r, disp).falta.length == 0); const med = c.filter(r => cobertura(r, disp).f >= 0.6); c = sin.length >= 2 ? sin : med.length >= 2 ? med : c; }
    if (!c.length) c = RECETAS.filter(r => r.t == tipo && aceptaPerfil(r));
    const prot = dia.reduce((a, s) => a + nutR(s).prot, 0);
    const sc = c.map(r => {
      const cb = cobertura(r, disp), n = nutR(r); let s = cb.f * 3 + rnd() * 0.6;
      if (MCFG.perfil == 'mayor') { if (r.tag.includes('blando')) s += 0.9; if (n.prot >= 28) s += 0.4; if (n.ca >= 150) s += 0.3; }
      if (MCFG.eco) { const c = costoPP(r); if (c.v > 0) s += (mediana[tipo] - c.v) / mediana[tipo] * 2; }
      if (usados[r.id]) s -= 2.2;
      if (tipo == 'p') { // variedad: criollo primero, algo internacional, y no abusar de un mismo ingrediente principal (ej. huevo)
        const pr = proteinaPrincipal(r);
        if (esAr(r)) s += nAr >= 9 ? 0.1 : 0.8; else if (r.tag.includes('int')) s += nInt >= 3 ? -0.6 : 0.45;
        s -= 0.6 * (prc[pr] || 0); if (pr == 'huevo' && (prc.huevo || 0) >= 1) s -= 1;
      }
      if (tipo == 'p' && prev && proteinaPrincipal(r) == prev) s -= 0.9;
      if (tipo == 'p' && prot + n.prot < obj.prot * 0.85) s += Math.min(0.8, n.prot / 50);
      return { r, s };
    }).sort((a, b) => b.s - a.s);
    return sc[0].r;
  };
  for (let d = 0; d < 7; d++) {
    const dia = []; prev = null;
    for (const tipo of ['d', 'p', 'p']) { const r = elegir(tipo, dia); usados[r.id] = (usados[r.id] || 0) + 1; if (tipo == 'p') { prev = proteinaPrincipal(r); prc[prev] = (prc[prev] || 0) + 1; if (esAr(r)) nAr++; else if (r.tag.includes('int')) nInt++; } dia.push(r); }
    dias.push(dia);
  }
  return dias;
}
function totalDia(dia) { const o = Object.fromEntries(NUT.map(k => [k, 0])); dia.forEach(r => NUT.forEach(k => { o[k] += nutR(r)[k]; })); return o; }

// ---------- productos del súper para un ingrediente ----------
function productoPara(k) {
  const g = ING[k]; if (!g.re) return null;
  let c = ofertasCache.filter(o => { const n = normP(o.pi); return g.re.test(n) && !(g.ex && g.ex.test(n)) && claveDe(o.pi) == k; });
  if (!c.length) return null;
  const chico = c.filter(o => { const b = P[o.pi][6]; return !b || !b[1] || b[1] <= 1.5; });
  if (chico.length) c = chico;
  c.sort((a, b) => (precioU(a) == Infinity || precioU(b) == Infinity) ? a.best.precio - b.best.precio : precioU(a) - precioU(b));
  return c[0].pi;
}
function agregarFaltantes(keys) {
  let n = 0;
  [...new Set(keys)].forEach(k => { if (ING[k].fresco || ING[k].basico || disponibles().has(k)) return; const pi = productoPara(k); if (pi != null && !lista.includes(pi)) { lista.push(pi); n++; } });
  SV('th_lista', lista); $('#cnt').textContent = lista.length || '';
  toast(n ? t('mAgr', n) : t('mNadaAgr')); if (n) { pts(2 * n, t('mTit'), false); }
  return n;
}

// ---------- pantallas ----------
const tagsHtml = r => [r.tag.includes('blando') ? t('mBlando') : '', r.tag.includes('veg') ? t('mVegT') : '', r.tag.includes('rapido') ? t('mRapido') : ''].filter(Boolean).map(x => `<span class="tag">${x}</span>`).join(' ');
const nombresIng = ks => ks.map(k => IN(k).split(' / ')[0].toLowerCase()).join(', ');
function cardReceta(r, disp) {
  const cb = cobertura(r, disp), n = nutR(r), c = costoPP(r);
  return `<div class="card" style="cursor:pointer" onclick="verReceta('${r.id}')"><div class="row"><b>${RN(r)}</b><span class="muted">${t('mMin', r.min)}</span></div>
  <div class="muted" style="margin:4px 0">${Math.round(n.kcal)} kcal · ${Math.round(n.prot)} g ${t('nk').prot.toLowerCase()} · ${Math.round(n.ca)} mg ${t('nk').ca.toLowerCase()}</div>
  <div>${cb.falta.length ? `<span class="tag">${t('mFalta')}: ${nombresIng(cb.falta)}</span>` : `<span class="tag g">✅ ${t('mYaPodes')}</span>`} ${cb.ok.length ? `<span class="tag g">${t('mUsas', cb.ok.length)}</span>` : ''} ${tagsHtml(r)} ${c.v > 0 ? `<span class="tag">💲 ${t('mPP', peso(c.v), c.ok, MCFG.pers)}</span>` : ''}</div></div>`;
}
function chipsM(opts, actual, fn) { return `<div class="chips scroll" style="margin:6px 0">${opts.map(([k, tx]) => `<button class="chip ${actual == k ? 'on' : ''}" onclick="${fn}('${k}')">${tx}</button>`).join('')}</div>`; }
function setM(k, v) { MCFG[k] = v; guardarM(); pintarMenu(); }

function pintarMenu() {
  const el = $('#v-menu'); if (!el) return;
  cargarFrescos();
  const disp = disponibles(), obj = objetivo();
  const ctl = `<button class="mini" onclick="irA('lista')" style="margin-top:10px">${t('mVol')}</button><h2 style="margin-top:12px">${t('mTit')}</h2>
  <div class="card"><div class="muted">${t('mPers')}</div>${chipsM([[1, '1'], [2, '2'], [3, '3'], [4, '4']], MCFG.pers, "setPers")}
  <div class="muted">${t('mPerfil')}</div>${chipsM([['general', t('mGen')], ['mayor', t('mMay')], ['veg', t('mVeg')]], MCFG.perfil, "setPerfil")}
  <label class="opt"><input type="checkbox" ${MCFG.solo ? 'checked' : ''} onchange="setM('solo',this.checked)"> ${t('mSolo')}</label>
  <label class="opt"><input type="checkbox" ${MCFG.eco ? 'checked' : ''} onchange="setM('eco',this.checked)"> ${t('mEco')}</label></div>
  ${chipsM([['platos', t('mTabP')], ['semana', t('mTabS')]], MCFG.tab, "setTab")}${MCFG.tab == 'platos' ? chipsM([['lista', t('mOrdL')], ['precio', t('mOrdP')]], MCFG.ord, "setOrd") : ''}`;
  let cuerpo = '';
  if (MCFG.tab == 'platos') {
    let rs = RECETAS.filter(aceptaPerfil).map(r => ({ r, c: cobertura(r, disp), n: nutR(r) }));
    if (MCFG.solo) rs = rs.filter(x => x.c.falta.length == 0);
    if (MCFG.ord == 'precio') rs.forEach(x => { const c = costoPP(x.r); x.p = c.v > 0 ? c.v + (c.ok ? 0 : 1e6) : 1e9; });
    rs.sort((a, b) => (MCFG.ord == 'precio' ? a.p - b.p : 0) || (a.c.falta.length - b.c.falta.length) || (b.c.ok.length - a.c.ok.length) || (MCFG.perfil == 'mayor' ? (b.r.tag.includes('blando') - a.r.tag.includes('blando')) : 0) || b.n.prot - a.n.prot);
    if (!disp.size) { rs = rs.slice(0, 10); cuerpo += `<div class="card muted">${t('mVacio')}</div>`; }
    else rs = rs.filter(x => x.c.ok.length > 0 || !MCFG.solo).slice(0, 24);
    cuerpo += rs.map(x => cardReceta(x.r, disp)).join('') || `<div class="card muted">${t('mNada')}</div>`;
  } else cuerpo = htmlSemana(disp, obj);
  el.innerHTML = ctl + cuerpo + `<p class="muted" style="margin:16px 2px">${t('mAviso')}</p>`;
}
const setOrd = v => setM('ord', v), setPers = v => setM('pers', +v), setPerfil = v => setM('perfil', v), setTab = v => setM('tab', v);

function barra(k, val, obj) {
  const p = Math.round(val / obj[k] * 100), col = p >= 80 ? '#059669' : p >= 50 ? '#d97706' : '#dc2626';
  return `<div style="margin:5px 0"><div class="row" style="font-size:12px"><span>${t('nk')[k]}</span><span class="muted">${Math.round(val * 10) / 10} / ${obj[k]} ${UNI[k]}</span></div><div class="bar"><i style="width:${Math.min(100, p)}%;background:${col}"></i></div></div>`;
}
function htmlSemana(disp, obj) {
  const dias = armarSemana(); window._semana = dias;
  const tot = Object.fromEntries(NUT.map(k => [k, 0])); dias.forEach(d => { const x = totalDia(d); NUT.forEach(k => { tot[k] += x[k] / 7; }); });
  const items = {}; dias.flat().forEach(r => r.ing.forEach(([k, g]) => { items[k] = (items[k] || 0) + g; }));
  const faltan = Object.keys(items).filter(k => !ING[k].basico && !disp.has(k));
  const sup = faltan.filter(k => !ING[k].fresco), verd = faltan.filter(k => ING[k].fresco);
  let costo = 0, completo = true;
  Object.keys(items).forEach(k => { if (ING[k].basico || disp.has(k)) return; const c = compra(k, items[k] * MCFG.pers); if (c == null) completo = false; else costo += c.costo; });
  let h = `<button class="btn sec" style="margin:6px 0 10px" onclick="setM('seed',MCFG.seed+1)">${t('mOtro')}</button>
  <div class="card"><b>${t('mSemT')}</b>${['prot', 'ca', 'fe', 'fibra', 'vc', 'b12', 'vd'].map(k => barra(k, tot[k], obj)).join('')}<div class="muted" style="margin-top:6px">${Math.round(tot.kcal)} / ${obj.kcal} kcal</div></div>
  <div class="card"><b>${t('mCostoSem')}</b><div style="font-size:22px;margin:4px 0">${completo ? '≈' : '≥'} ${peso(costo)}</div><div class="muted" style="font-size:12px">${t('mPers')}: ${MCFG.pers}. ${t('mCostoNota', fechaFrescos())}</div></div>`;
  h += dias.map((d, i) => { const x = totalDia(d); return `<div class="card"><b>${t('mDias')[i]}</b>
    ${d.map((r, j) => `<div class="row" style="margin-top:8px;cursor:pointer" onclick="verReceta('${r.id}')"><div><div class="muted" style="font-size:12px">${[t('mDes'), t('mAlm'), t('mCena')][j]}</div><div>${RN(r)}</div></div><span class="muted">${Math.round(nutR(r).kcal)} kcal ›</span></div>`).join('')}
    <div style="margin-top:8px;font-size:12px" class="muted">${Math.round(x.kcal)} kcal · ${Math.round(x.prot)} g ${t('nk').prot.toLowerCase()} · ${Math.round(x.ca)} mg ${t('nk').ca.toLowerCase()}</div></div>`; }).join('');
  h += `<div class="card"><b>${t('mCompra')}</b>
    ${Object.keys(items).filter(k => !ING[k].basico).map(k => `<div class="row" style="margin-top:6px;font-size:14px"><span>${IN(k)}${disp.has(k) ? ` <span class="tag g">✓ ${t('mEnLista')}</span>` : ING[k].fresco ? ` <span class="tag">${lugar(k)}</span>` : ''}</span><b>${qty(k, items[k])}</b></div>`).join('')}
    <p class="muted" style="font-size:12px">${t('mCompraBas')}</p>
    ${sup.length ? `<button class="btn" onclick="agregarFaltantes(${JSON.stringify(sup).replace(/"/g, '&quot;')})">${t('mAgregarTodo')}</button>` : ''}</div>`;
  if (MCFG.perfil == 'mayor') h += `<div class="card"><b>${t('mTipsT')}</b>${TIPS_MAYOR[EN() ? 'en' : 'es'].map(x => `<p style="margin:8px 0">• ${x}</p>`).join('')}</div>`;
  return h;
}

function verReceta(id) {
  const r = RECETAS.find(x => x.id == id), disp = disponibles(), cb = cobertura(r, disp), n = nutR(r), obj = objetivo();
  $('#detalle').innerHTML = `<div class="panel" onclick="event.stopPropagation()"><h2 style="margin-top:0">${RN(r)}</h2><div class="muted">${t('mMin', r.min)} · ${t('mPers')}: ${MCFG.pers}</div><div style="margin:8px 0">${tagsHtml(r)}</div>
  <b>${t('mCompraPlato')}</b>${r.ing.map(([k, g]) => `<div class="row" style="margin-top:6px;font-size:14px"><span>${disp.has(k) ? '✅' : ING[k].basico ? '🏠' : ING[k].fresco ? '🥬' : '🛒'} ${IN(k)}</span><b>${qty(k, g)}${(c => c ? ` <span class="muted" style="font-weight:400">· ${txtPaq(c)} · ${peso(c.costo)}</span>` : '')(compra(k, g * MCFG.pers))}</b></div>`).join('')}
  ${(c => c.v > 0 ? `<div class="row" style="margin-top:8px"><b>${t('mTotalR')} (${MCFG.pers})</b><b>${c.ok ? '≈' : '≥'} ${peso(c.v)}</b></div><div class="muted" style="font-size:13px">${t('mPaqNota')}</div><div class="muted" style="font-size:12px">${t('mCostoNota', fechaFrescos())}</div>` : '')(costoPP(r))}
  <h3 style="margin:16px 0 6px">${t('mPasos')}</h3>${RP(r).map((p, i) => `<p style="margin:6px 0"><b>${i + 1}.</b> ${p}</p>`).join('')}
  ${RT(r) ? `<div class="card" style="margin-top:12px"><b>${t('mTip')}</b><p style="margin:4px 0 0">${RT(r)}</p></div>` : ''}
  <h3 style="margin:16px 0 6px">${t('mNut')}</h3><div class="card">${['kcal', 'prot', 'carb', 'grasa', 'fibra', 'ca', 'fe', 'vd', 'b12', 'vc'].map(k => `<div class="row" style="margin:3px 0;font-size:14px"><span>${t('nk')[k]}</span><span><b>${k == 'kcal' ? Math.round(n[k]) : Math.round(n[k] * 10) / 10} ${UNI[k]}</b>${obj[k] ? ` <span class="muted">(${Math.round(n[k] / obj[k] * 100)}%)</span>` : ''}</span></div>`).join('')}</div>
  ${cb.falta.some(k => !ING[k].fresco) ? `<button class="btn" style="margin-top:12px" onclick="agregarFaltantes(${JSON.stringify(cb.falta).replace(/"/g, '&quot;')})">${t('mAgregarFalta')}</button>` : ''}
  <p class="muted" style="margin-top:12px;font-size:12px">${t('mAviso')}</p></div>`;
  abrir();
}

// ---------- puertas de entrada ----------
{
  const _ir = irA; irA = function (v) { _ir(v); if (v == 'menu') pintarMenu(); };
  const card = $('#ayudaCard'); if (card) card.insertAdjacentHTML('beforebegin', `<div id="menuCard"><div class="card" style="cursor:pointer;display:flex;gap:12px;align-items:center;margin-top:14px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff" onclick="irA('menu')"><div style="font-size:34px">🍽️</div><div style="flex:1"><b>${t('mCard')}</b><div style="opacity:.92;font-size:13px">${t('mCardD')}</div></div><span>›</span></div></div>`);
  const _rl2 = renderAlertas; renderAlertas = function () { _rl2(); const el = $('#listaItems'); if (!el) return; const b = $('#xMenuBtn'); if (lista.length && !b) el.insertAdjacentHTML('afterend', `<button id="xMenuBtn" class="btn" style="margin:8px 0" onclick="irA('menu')">${t('mBtn')}</button>`); else if (!lista.length && b) b.remove(); };
}
// al cambiar de idioma, repintar lo que arma este archivo
{
  const _sl = setLang;
  setLang = function (l) {
    _sl(l);
    document.title = l == 'en' ? 'Thrift — Save on your shopping' : 'Thrift — Ahorrá en tus compras';
    const c = $('#menuCard'); if (c) c.querySelector('b').textContent = t('mCard'), c.querySelector('b').nextElementSibling.textContent = t('mCardD');
    if ($('#v-menu.on')) pintarMenu();
    if (typeof renderAlertas == 'function') renderAlertas();
    if ($('#v-ayudar.on') && typeof pintarAyudar == 'function') pintarAyudar();
    if ($('#v-lista.on') && typeof pintarLista == 'function') pintarLista();
  };
}
if (lang == 'en') document.title = 'Thrift — Save on your shopping';
