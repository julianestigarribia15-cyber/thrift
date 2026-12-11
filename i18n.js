/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Traducciones ES / EN. t('clave', ...args). Los nombres de productos y comercios no se traducen (vienen de SEPA).
let lang = (() => { try { const s = JSON.parse(localStorage.getItem('th_lang')); if (s) return s; } catch (e) { /* */ } return (navigator.language || 'es').slice(0, 2) == 'en' ? 'en' : 'es'; })();
if (!['es', 'en'].includes(lang)) lang = 'es';
const D = {
  es: {
    splash: 'Comprá inteligente. Ahorrá de verdad.', hero: 'Comprá inteligente.<br>Ahorrá de verdad.', buscar: 'Buscar leche, shampoo, yerba…',
    cerca: 'Cerca tuyo', ofertas: '🔥 Mejores ofertas hoy', milista: 'Mi lista', finanzas: 'Finanzas fáciles', plan: 'Tu plan del mes', plan2: 'Regla 50/30/20: necesidades, gustos y ahorro.',
    ingreso: 'Tu ingreso mensual ($)', cuanto: '¿Cuánto podés ahorrar?', cuanto2: 'Tu gasto mensual en compras:', gasto: 'Ej: 300000', quiz: '🧠 Respondé y sumá puntos',
    n_inicio: 'Inicio', n_mapa: 'Mapa', n_lista: 'Lista', n_aprender: 'Aprender', n_perfil: 'Perfil',
    r_todo: 'Todo', r_super: 'Súper', r_mayorista: 'Mayorista', r_proximidad: 'Cercanía', r_farmacia: 'Farmacia', r_estacion: 'Estaciones',
    rt_super: 'Supermercado', rt_hiper: 'Hipermercado', rt_mayorista: 'Mayorista', rt_proximidad: 'Autoservicio', rt_farmacia: 'Farmacia', rt_estacion: 'Estación de servicio',
    stat: (n, r, p, f) => `${n} comercios en ${r} km · ${p} productos · precios SEPA del ${f}`, cargando: 'Cargando precios de tu zona…', errDatos: 'No pude cargar los datos. Revisá tu conexión.',
    sinComercios: 'No hay comercios en este radio. Probá ampliarlo o cambiar de ciudad.', sinOfertas: 'Sin ofertas con estos filtros.', resultados: n => `${n} resultado${n == 1 ? '' : 's'}`, nada: 'Nada con ese nombre cerca tuyo.',
    ampliamos: r => `Ampliamos a ${r} km para encontrar más comercios`, aKm: d => `a ${d} km`, promo: 'PROMO', mejorPrecio: 'Mejor precio cerca', hasta: p => `Hasta ${p} en otros`, ahorras: p => `Ahorrás ${p}`,
    agregarLista: '🛒 Agregar a mi lista', sumaFoto: '📷 Sumá la foto de este producto (+15 pts)', dondeComprar: n => `Dónde comprarlo (${n})`, comoLlegar: 'Cómo llegar', cod: 'Cód.',
    avisoPrecios: 'Precios informados por los comercios al Estado (SEPA). Pueden variar en góndola.', fotoCred: ' Foto: Open Food Facts (CC-BY-SA).', masBarata: 'Productos donde es la más barata', ninguno: 'Ninguno destacado.',
    listaVacia: 'Tu lista está vacía. Buscá un producto y tocá “Agregar a mi lista”.', siCompras: 'Si comprás cada cosa en su mejor lugar', ahorrasVs: p => `Ahorrás ${p} vs. los más caros`, yaCompre: '✅ Ya hice esta compra (+25 pts)', mejorComercio: 'Mejor comercio para toda la lista', tiene: (a, b) => `tiene ${a}/${b}`,
    tocaComercio: 'Tocá un comercio para ver el detalle.', ver: 'Ver',
    ayudaT: '📷 Ayudá a la comunidad', ayudaD: n => `${n} productos de tu zona no tienen foto. ¡Sacá una y sumá puntos!`, ayudaH: 'Ayudá con las fotos', ayudaSub: 'Estos productos todavía no tienen foto. Si lo tenés a mano, sacale una de frente, con fondo blanco y bien enfocada. Cada foto aprobada ayuda a todos y suma +15 puntos.',
    ayudaProg: (a, b) => `${a} de ${b} productos de tu zona ya tienen foto`, sacarFoto: '📷 Sacar foto', volver: '← Volver', ayudaTips: '💡 Tips: producto de frente, sobre una superficie blanca, con buena luz y sin manos ni personas.', ayudaVacio: '¡Todos los productos de tu zona ya tienen foto! 🎉',
    armarRuta: '🧭 Armar mi recorrido de compra', rutaT: 'Tu recorrido', rutaParadas: n => `${n} parada${n > 1 ? 's' : ''}`, rutaTotal: 'Total de la compra', rutaAhorro: a => `Ahorrás ${a} comprando así`, rutaKm: k => `${k} km de recorrido`, rutaVerMapa: '🗺️ Ver ruta en el mapa', rutaNavegar: '🧭 Navegar con Google Maps', rutaParada: n => `Parada ${n}`, rutaSinStock: 'No encontramos en tu zona:', rutaCoche: '🚗 Auto', rutaPie: '🚶 A pie', rutaNota: 'Elegimos las paradas donde más ahorrás, sin que el viaje te cueste más de lo que ahorrás.', rutaLimpiar: 'Cerrar ruta', rutaVacia: 'Agregá productos a tu lista para armar el recorrido.',
    donde: '¿Dónde comprás?', usarUbic: '📍 Usar la ubicación de mi celular', obuscar: 'o buscá tu ciudad', ciudadPh: 'Ej: Rosario, Formosa, Salta…', comercios: n => `${n} comercios`, noCiudad: 'No encontré esa ciudad. SEPA solo incluye ciudades con comercios adheridos.', mostrando: c => `Mostrando ${c}`,
    ubicOk: 'Ubicación actualizada', ubicNo: 'No pude obtener tu ubicación. Elegí tu ciudad.', ubicAct: 'Activaste tu ubicación',
    p_plus: (n, m) => `+${n} puntos · ${m}`, p_lvl: n => `🎉 ¡Subiste a ${n}!`, p_badge: '🏆 ¡Nueva insignia!', m_racha: n => `Racha de ${n} día${n > 1 ? 's' : ''}`, m_lista: 'Producto a tu lista', m_comp: 'Comparaste tu lista', m_compra: a => `Compra registrada · ahorraste ${a}`, m_foto: 'Sumaste una foto', m_ok: 'Respuesta correcta',
    fotoProc: 'Procesando foto…', fotoGracias: '¡Gracias! La foto se publica cuando la revisemos.', fotoErr: 'No pude subir la foto. Probá de nuevo.',
    // perfil
    perfil: 'Mi perfil', cuenta: 'Cuenta', cuentaInv: 'Invitado', cuentaDesc: 'Iniciá sesión para guardar tus puntos y fotos en todos tus dispositivos.', login: 'Iniciar sesión (pronto)',
    nivel: 'Nivel', puntos: 'Puntos', faltan: (n, s) => `Te faltan ${n} puntos para ${s}`, maxNivel: '¡Nivel máximo!', dias: '🔥 días seguidos', ahorrado: '💰 ahorrado', compras: '🛍️ compras',
    insignias: 'Insignias', colores: 'Colores de tu app', coloresD: 'Cada nivel desbloquea un color nuevo.', desbloqueaEn: n => `Se desbloquea en el nivel ${n}`,
    ajustes: 'Ajustes', idioma: 'Idioma', tema: 'Tema', t_auto: 'Automático', t_claro: 'Claro', t_oscuro: 'Oscuro', grande: '🔠 Letra y botones grandes', grandeD: 'Más fácil de leer y de tocar. Ideal para adultos mayores.', act: 'Activado', activar: 'Activar',
    comoSumo: '¿Cómo sumo puntos?', comoSumoT: '📅 Entrá cada día (+10 y más por racha)<br>🛒 Armá tu lista y compará (+5)<br>✅ Registrá tu compra (+25 y se suma lo ahorrado)<br>🎓 Respondé las preguntas de Aprender (+10)<br>📷 Sumá fotos de productos (+15)',
    // aprender
    sim: m => `Comparando precios se puede bajar ~12% el gasto:`, porMes: 'por mes', porAnio: 'por año', necesidades: 'Necesidades', gustos: 'Gustos', ahorro: 'Ahorro', casi: '❌ Casi. Probá de nuevo.',
    creditoApp: 'Thrift · Creada por Julián Estigarribia<br>© 2026 · Todos los derechos reservados',
    creditos: 'Precios: SEPA – Secretaría de Comercio (datos abiertos). Fotos: Open Food Facts, Open Beauty Facts y Open Products Facts (CC-BY-SA). Mapa © OpenStreetMap.',
    niveles: ['Ahorrista', 'Cazaofertas', 'Experto', 'Maestro', 'Leyenda'], temas: ['Verde', 'Azul', 'Naranja', 'Violeta', 'Dorado'],
    ins: ['Primera comparación', '3 días seguidos', '7 días seguidos', '$10.000 ahorrados', '3 lecciones', '3 compras registradas'],
    Q: [['¿Qué conviene comparar entre dos envases distintos?', ['El precio por kilo o litro', 'El tamaño del envase', 'La marca'], 0, 'El precio por unidad (kg/litro) muestra cuál rinde más.'],
      ['¿Qué es un fondo de emergencia?', ['Plata para vacaciones', 'Ahorro de 3 a 6 meses de gastos básicos', 'Una inversión en dólares'], 1, 'Es tu colchón ante imprevistos, antes de invertir.'],
      ['La regla 50/30/20 sugiere destinar al ahorro…', ['50%', '30%', '20%'], 2, '50% necesidades, 30% gustos, 20% ahorro.'],
      ['¿Qué ayuda más a evitar compras impulsivas?', ['Ir con hambre', 'Ir con una lista', 'Ir sin plan'], 1, 'La lista corta el gasto impulsivo, ~20% del ticket.'],
      ['Si la inflación es alta y dejás la plata quieta…', ['Gana valor', 'Pierde poder de compra', 'No cambia'], 1, 'Por eso conviene conocer opciones que ajusten o rindan.']]
  },
  en: {
    splash: 'Shop smart. Really save.', hero: 'Shop smart.<br>Really save.', buscar: 'Search milk, shampoo, yerba…',
    cerca: 'Near you', ofertas: '🔥 Best deals today', milista: 'My list', finanzas: 'Easy finance', plan: 'Your monthly plan', plan2: '50/30/20 rule: needs, wants and savings.',
    ingreso: 'Your monthly income ($)', cuanto: 'How much could you save?', cuanto2: 'Your monthly shopping spend:', gasto: 'E.g. 300000', quiz: '🧠 Answer and earn points',
    n_inicio: 'Home', n_mapa: 'Map', n_lista: 'List', n_aprender: 'Learn', n_perfil: 'Profile',
    r_todo: 'All', r_super: 'Super', r_mayorista: 'Wholesale', r_proximidad: 'Local', r_farmacia: 'Pharmacy', r_estacion: 'Fuel stops',
    rt_super: 'Supermarket', rt_hiper: 'Hypermarket', rt_mayorista: 'Wholesale', rt_proximidad: 'Convenience', rt_farmacia: 'Pharmacy', rt_estacion: 'Fuel station',
    stat: (n, r, p, f) => `${n} stores within ${r} km · ${p} products · SEPA prices of ${f}`, cargando: 'Loading prices for your area…', errDatos: 'Could not load data. Check your connection.',
    sinComercios: 'No stores in this radius. Try widening it or changing city.', sinOfertas: 'No deals with these filters.', resultados: n => `${n} result${n == 1 ? '' : 's'}`, nada: 'Nothing with that name near you.',
    ampliamos: r => `Widened to ${r} km to find more stores`, aKm: d => `${d} km away`, promo: 'DEAL', mejorPrecio: 'Best price nearby', hasta: p => `Up to ${p} elsewhere`, ahorras: p => `You save ${p}`,
    agregarLista: '🛒 Add to my list', sumaFoto: '📷 Add a photo of this product (+15 pts)', dondeComprar: n => `Where to buy (${n})`, comoLlegar: 'Directions', cod: 'Code',
    avisoPrecios: 'Prices reported by stores to the Argentine government (SEPA). They may differ on the shelf.', fotoCred: ' Photo: Open Food Facts (CC-BY-SA).', masBarata: 'Products where it is cheapest', ninguno: 'None highlighted.',
    listaVacia: 'Your list is empty. Find a product and tap “Add to my list”.', siCompras: 'If you buy each item at its best place', ahorrasVs: p => `You save ${p} vs. the priciest`, yaCompre: '✅ I bought this list (+25 pts)', mejorComercio: 'Best store for the whole list', tiene: (a, b) => `has ${a}/${b}`,
    tocaComercio: 'Tap a store to see details.', ver: 'View',
    ayudaT: '📷 Help the community', ayudaD: n => `${n} products in your area have no photo. Take one and earn points!`, ayudaH: 'Help with photos', ayudaSub: 'These products still have no photo. If you have one at hand, take a front-facing shot on a white background, in focus. Each approved photo helps everyone and earns +15 points.',
    ayudaProg: (a, b) => `${a} of ${b} products in your area have a photo`, sacarFoto: '📷 Take photo', volver: '← Back', ayudaTips: '💡 Tips: front of the product, on a white surface, good light, no hands or people.', ayudaVacio: 'All products in your area have a photo! 🎉',
    armarRuta: '🧭 Plan my shopping route', rutaT: 'Your route', rutaParadas: n => `${n} stop${n > 1 ? 's' : ''}`, rutaTotal: 'Shopping total', rutaAhorro: a => `You save ${a} shopping this way`, rutaKm: k => `${k} km route`, rutaVerMapa: '🗺️ See route on map', rutaNavegar: '🧭 Navigate with Google Maps', rutaParada: n => `Stop ${n}`, rutaSinStock: 'Not found in your area:', rutaCoche: '🚗 Car', rutaPie: '🚶 Walking', rutaNota: 'We pick the stops where you save most, without the trip costing more than you save.', rutaLimpiar: 'Close route', rutaVacia: 'Add products to your list to plan the route.',
    donde: 'Where do you shop?', usarUbic: '📍 Use my phone location', obuscar: 'or search your city', ciudadPh: 'E.g. Rosario, Salta…', comercios: n => `${n} stores`, noCiudad: 'City not found. SEPA only covers cities with participating stores.', mostrando: c => `Showing ${c}`,
    ubicOk: 'Location updated', ubicNo: 'Could not get your location. Pick your city.', ubicAct: 'You turned on location',
    p_plus: (n, m) => `+${n} points · ${m}`, p_lvl: n => `🎉 You reached ${n}!`, p_badge: '🏆 New badge!', m_racha: n => `${n}-day streak`, m_lista: 'Product added to list', m_comp: 'You compared your list', m_compra: a => `Purchase logged · you saved ${a}`, m_foto: 'You added a photo', m_ok: 'Correct answer',
    fotoProc: 'Processing photo…', fotoGracias: 'Thanks! Your photo goes live after review.', fotoErr: 'Could not upload the photo. Try again.',
    perfil: 'My profile', cuenta: 'Account', cuentaInv: 'Guest', cuentaDesc: 'Sign in to keep your points and photos on all your devices.', login: 'Sign in (soon)',
    nivel: 'Level', puntos: 'Points', faltan: (n, s) => `${n} points to reach ${s}`, maxNivel: 'Max level!', dias: '🔥 day streak', ahorrado: '💰 saved', compras: '🛍️ purchases',
    insignias: 'Badges', colores: 'App colors', coloresD: 'Every level unlocks a new color.', desbloqueaEn: n => `Unlocks at level ${n}`,
    ajustes: 'Settings', idioma: 'Language', tema: 'Theme', t_auto: 'Auto', t_claro: 'Light', t_oscuro: 'Dark', grande: '🔠 Large text and buttons', grandeD: 'Easier to read and tap. Great for older adults.', act: 'On', activar: 'Turn on',
    comoSumo: 'How do I earn points?', comoSumoT: '📅 Open the app daily (+10 and streak bonus)<br>🛒 Build your list and compare (+5)<br>✅ Log your purchase (+25 and savings add up)<br>🎓 Answer the Learn questions (+10)<br>📷 Add product photos (+15)',
    sim: m => `By comparing prices you can cut spending by ~12%:`, porMes: 'per month', porAnio: 'per year', necesidades: 'Needs', gustos: 'Wants', ahorro: 'Savings', casi: '❌ Almost. Try again.',
    creditoApp: 'Thrift · Created by Julián Estigarribia<br>© 2026 · All rights reserved',
    creditos: 'Prices: SEPA – Argentine Secretariat of Commerce (open data). Photos: Open Food Facts, Open Beauty Facts and Open Products Facts (CC-BY-SA). Map © OpenStreetMap.',
    niveles: ['Saver', 'Deal hunter', 'Expert', 'Master', 'Legend'], temas: ['Green', 'Blue', 'Orange', 'Violet', 'Gold'],
    ins: ['First comparison', '3-day streak', '7-day streak', '$10,000 saved', '3 lessons', '3 purchases logged'],
    Q: [['What should you compare between two different packages?', ['Price per kilo or liter', 'Package size', 'The brand'], 0, 'Unit price (kg/liter) shows which one goes further.'],
      ['What is an emergency fund?', ['Vacation money', '3 to 6 months of basic expenses saved', 'A dollar investment'], 1, 'It is your cushion for surprises, before investing.'],
      ['The 50/30/20 rule suggests saving…', ['50%', '30%', '20%'], 2, '50% needs, 30% wants, 20% savings.'],
      ['What best prevents impulse buys?', ['Shopping hungry', 'Shopping with a list', 'Shopping with no plan'], 1, 'A list cuts impulse spending, ~20% of the bill.'],
      ['If inflation is high and your cash sits idle…', ['It gains value', 'It loses purchasing power', 'Nothing changes'], 1, 'That is why it pays to know options that adjust or earn returns.']]
  }
};
const t = (k, ...a) => { const v = D[lang][k] ?? D.es[k] ?? k; return typeof v == 'function' ? v(...a) : v; };
function applyI18n() {
  document.documentElement.lang = lang == 'en' ? 'en' : 'es-AR';
  document.querySelectorAll('[data-t]').forEach(e => { e.innerHTML = t(e.dataset.t); });
  document.querySelectorAll('[data-tp]').forEach(e => { e.placeholder = t(e.dataset.tp); });
}
