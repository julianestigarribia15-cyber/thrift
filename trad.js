/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Traducción aproximada de nombres de productos del español al inglés (para quien usa la app en inglés).
// Se traducen las palabras comunes; las marcas y palabras que no están en la tabla quedan como vienen.
const TRAD = {
  // frases (se aplican antes que las palabras sueltas)
  'leche entera': 'whole milk', 'leche descremada': 'skim milk', 'leche parcialmente descremada': 'semi-skimmed milk', 'leche larga vida': 'UHT milk', 'leche en polvo': 'powdered milk', 'leche de': 'milk of',
  'leche fermentada': 'fermented milk', 'dulce de leche': 'dulce de leche', 'queso cremoso': 'creamy cheese', 'queso rallado': 'grated cheese', 'queso untable': 'cream cheese', 'queso crema': 'cream cheese',
  'pan lactal': 'sliced bread', 'pan rallado': 'breadcrumbs', 'papas fritas': 'potato chips', 'carne picada': 'minced beef', 'aceite de girasol': 'sunflower oil', 'aceite de oliva': 'olive oil',
  'aceite de maiz': 'corn oil', 'salsa de tomate': 'tomato sauce', 'pure de tomate': 'tomato purée', 'tomate triturado': 'crushed tomato', 'tomate perita': 'plum tomato', 'agua mineral': 'mineral water',
  'sin gas': 'still', 'con gas': 'sparkling', 'agua saborizada': 'flavored water', 'jugo en polvo': 'powdered juice', 'yerba mate': 'yerba mate', 'mate cocido': 'mate tea', 'papel higienico': 'toilet paper',
  'pasta dental': 'toothpaste', 'crema dental': 'toothpaste', 'jabon liquido': 'liquid soap', 'jabon en polvo': 'laundry powder', 'jabon de tocador': 'bar soap', 'jabon en barra': 'bar soap',
  'crema de enjuague': 'conditioner', 'crema enjuague': 'conditioner', 'crema de leche': 'cream', 'arroz largo fino': 'long grain rice', 'arroz parboil': 'parboiled rice', 'arroz integral': 'brown rice',
  'harina de trigo': 'wheat flour', 'harina de maiz': 'cornmeal', 'azucar impalpable': 'icing sugar', 'sal fina': 'fine salt', 'sal gruesa': 'coarse salt', 'cuidado personal': 'personal care',
  'rollo de cocina': 'kitchen roll', 'rollos de cocina': 'kitchen rolls', 'estacion de servicio': 'gas station', 'medias lunas': 'croissants', 'galletitas de agua': 'crackers', 'galletitas dulces': 'sweet cookies',
  'alimento para': 'food for', 'alim para': 'food for', 'comida para': 'food for', 'maq de afeitar': 'razor', 'maquina de afeitar': 'razor', 'hojas de afeitar': 'razor blades', 'por men': 'for men',
  // envases y unidades
  paquete: 'pack', botella: 'bottle', bot: 'bottle', sachet: 'sachet', lata: 'can', caja: 'box', cja: 'box', bolsa: 'bag', bsa: 'bag', frasco: 'jar', pote: 'tub', tarro: 'jar', barra: 'bar', sobre: 'sachet',
  bandeja: 'tray', bdja: 'tray', rollo: 'roll', rollos: 'rolls', rol: 'roll-on', bli: 'blister', blister: 'blister', estuche: 'case', display: 'display', pouch: 'pouch', doypack: 'pouch', tubo: 'tube', pomo: 'tube',
  grm: 'g', gr: 'g', lt: 'l', litro: 'liter', litros: 'liters', unidad: 'unit', unidades: 'units', docena: 'dozen', pack: 'pack', pet: 'PET', vidrio: 'glass', descartable: 'disposable',
  // lácteos y huevos
  leche: 'milk', yogur: 'yogurt', yogurt: 'yogurt', queso: 'cheese', cremoso: 'creamy', rallado: 'grated', fresco: 'fresh', crema: 'cream', manteca: 'butter', margarina: 'margarine', huevo: 'egg', huevos: 'eggs',
  ricota: 'ricotta', muzzarella: 'mozzarella', mozzarella: 'mozzarella', entera: 'whole', descremado: 'skim', descremada: 'skim', semidescremado: 'semi-skimmed', light: 'light', bebible: 'drinkable', postre: 'dessert', flan: 'flan',
  // almacén
  arroz: 'rice', fideos: 'pasta', fideo: 'pasta', tallarin: 'noodles', tallarines: 'noodles', espagueti: 'spaghetti', mostachol: 'pasta', mostacholes: 'pasta', tirabuzon: 'pasta', tirabuzones: 'pasta', moñito: 'pasta', ravioles: 'ravioli', noquis: 'gnocchi', sorrentinos: 'sorrentinos',
  harina: 'flour', polenta: 'polenta', azucar: 'sugar', sal: 'salt', aceite: 'oil', girasol: 'sunflower', oliva: 'olive', maiz: 'corn', mezcla: 'mix', premezcla: 'premix', vinagre: 'vinegar', mayonesa: 'mayonnaise', mostaza: 'mustard',
  salsa: 'sauce', tomate: 'tomato', tomates: 'tomatoes', triturado: 'crushed', pure: 'purée', pulpa: 'pulp', extracto: 'extract', conserva: 'canned', atun: 'tuna', caballa: 'mackerel', sardinas: 'sardines', jurel: 'jack mackerel',
  lomitos: 'loins', pan: 'bread', lactal: 'sliced', tostadas: 'toasts', tostada: 'toast', galletitas: 'cookies', galletas: 'cookies', bizcochos: 'biscuits', facturas: 'pastries', bizcochuelo: 'sponge cake', budin: 'loaf cake',
  avena: 'oats', cereal: 'cereal', cereales: 'cereals', granola: 'granola', mani: 'peanuts', nueces: 'walnuts', almendras: 'almonds', pasas: 'raisins', semillas: 'seeds', lentejas: 'lentils', garbanzos: 'chickpeas', porotos: 'beans', arvejas: 'peas', choclo: 'corn', cereales: 'cereals',
  dulce: 'sweet', batata: 'sweet potato', membrillo: 'quince', mermelada: 'jam', miel: 'honey', gelatina: 'jelly', caramelos: 'candies', chicles: 'gum', golosinas: 'sweets', chocolate: 'chocolate', cacao: 'cocoa', oblea: 'wafer', alfajor: 'alfajor', alfajores: 'alfajores', turron: 'nougat',
  // bebidas
  agua: 'water', gaseosa: 'soda', jugo: 'juice', polvo: 'powder', naranja: 'orange', manzana: 'apple', pera: 'pear', durazno: 'peach', anana: 'pineapple', 'ananá': 'pineapple', limon: 'lemon', limonada: 'lemonade', pomelo: 'grapefruit', frutilla: 'strawberry',
  banana: 'banana', uva: 'grape', frutas: 'fruit', cafe: 'coffee', torrado: 'roasted', molido: 'ground', instantaneo: 'instant', te: 'tea', yerba: 'yerba mate', cerveza: 'beer', vino: 'wine', tinto: 'red', blanco: 'white', rosado: 'pink', espumante: 'sparkling wine',
  fernet: 'fernet', aperitivo: 'aperitif', licor: 'liqueur', energizante: 'energy drink', isotonica: 'sports drink', saborizada: 'flavored', mineral: 'mineral', natural: 'natural', cola: 'cola',
  // carnes y congelados
  carne: 'meat', vacuna: 'beef', pollo: 'chicken', cerdo: 'pork', picada: 'minced', hamburguesas: 'burgers', hamburguesa: 'burger', salchichas: 'sausages', salchicha: 'sausage', jamon: 'ham', cocido: 'cooked', paleta: 'shoulder ham', salame: 'salami',
  mortadela: 'mortadella', fiambre: 'cold cut', milanesa: 'breaded cutlet', milanesas: 'breaded cutlets', nuggets: 'nuggets', rebozado: 'breaded', pescado: 'fish', merluza: 'hake', congelado: 'frozen', congelados: 'frozen', helado: 'ice cream', pizza: 'pizza', empanadas: 'empanadas', tapas: 'dough rounds',
  papas: 'potatoes', verduras: 'vegetables', verdura: 'vegetable', snack: 'snack', snacks: 'snacks',
  // limpieza e higiene
  jabon: 'soap', liquido: 'liquid', lavandina: 'bleach', detergente: 'dish soap', suavizante: 'fabric softener', limpiador: 'cleaner', limpiadores: 'cleaners', desinfectante: 'disinfectant', desodorante: 'deodorant', ambiente: 'room', amb: 'room',
  antitranspirante: 'antiperspirant', shampoo: 'shampoo', champu: 'shampoo', acondicionador: 'conditioner', acondicion: 'conditioner', enjuague: 'rinse', dental: 'dental', cepillo: 'brush', hilo: 'floss', higienico: 'toilet', servilletas: 'napkins', servilleta: 'napkin',
  toallas: 'towels', toalla: 'towel', toallitas: 'wipes', femenina: 'feminine', femeninas: 'feminine', protectores: 'liners', protector: 'protector', apositos: 'pads', panales: 'diapers', talle: 'size', afeitar: 'shaving', maquina: 'machine', hojas: 'blades',
  espuma: 'foam', alcohol: 'alcohol', gel: 'gel', glicerina: 'glycerin', algodon: 'cotton', jeringa: 'syringe', curitas: 'plasters', bebe: 'baby', ninos: 'kids', adultos: 'adults', perfume: 'perfume', perfumado: 'scented', talco: 'talc', crema: 'cream', locion: 'lotion', hidratante: 'moisturizing',
  protector_solar: 'sunscreen', solar: 'sun', repelente: 'repellent', insecticida: 'insecticide', trapo: 'cloth', esponja: 'sponge', bolsas: 'bags', residuos: 'trash', pilas: 'batteries', lamparas: 'bulbs', velas: 'candles', fosforos: 'matches',
  lavavajillas: 'dish soap', vajilla: 'dishes', ropa: 'clothes', baño: 'bathroom', cocina: 'kitchen', pisos: 'floors', vidrios: 'glass', multiuso: 'multi-purpose', aerosol: 'aerosol', original: 'original', extra: 'extra', suave: 'soft', fuerte: 'strong',
  // medicamentos / farmacia
  comprimidos: 'tablets', comprimido: 'tablet', capsulas: 'capsules', jarabe: 'syrup', gotas: 'drops', ungüento: 'ointment', pomada: 'ointment', vitaminas: 'vitamins', analgesico: 'painkiller',
  // más frases y palabras frecuentes
  'leche condensada': 'condensed milk', 'leche chocolatada': 'chocolate milk', chocolatada: 'chocolate milk', condensada: 'condensed', 'yogur entero': 'whole yogurt', 'yogurt entero': 'whole yogurt', 'yogur descremado': 'skim yogurt', 'yogurt descremado': 'skim yogurt',
  'yog beb': 'drinkable yogurt', yog: 'yogurt', beb: 'drinkable', descr: 'skim', entero: 'whole', 'copos de maiz': 'corn flakes', copos: 'flakes', 'dulce de lech': 'dulce de leche', lech: 'milk', ferm: 'fermented', prob: 'probiotic',
  frances: 'French', elegida: 'select', elegido: 'select', tipo: 'type', clasico: 'classic', clasica: 'classic', organica: 'organic', organico: 'organic', integral: 'whole grain', 'sin azucar': 'sugar-free', 'sin tacc': 'gluten-free',
  'sin sal': 'unsalted', 'sin lactosa': 'lactose-free', 'bajo en sodio': 'low sodium', zero: 'zero', diet: 'diet', premium: 'premium', familiar: 'family size', chico: 'small', chica: 'small', grande: 'large', mediano: 'medium',
  zanahoria: 'carrot', zanahorias: 'carrots', cebolla: 'onion', papa: 'potato', lechuga: 'lettuce', zapallo: 'squash', zapallito: 'zucchini', brocoli: 'broccoli', espinaca: 'spinach', acelga: 'chard', repollo: 'cabbage', remolacha: 'beet',
  pepino: 'cucumber', berenjena: 'eggplant', morron: 'bell pepper', ajo: 'garlic', perejil: 'parsley', kiwi: 'kiwi', palta: 'avocado', mandarina: 'mandarin', ananá: 'pineapple', sandia: 'watermelon', melon: 'melon', ciruela: 'plum', ciruelas: 'prunes',
  vainilla: 'vanilla', frutal: 'fruit', frutales: 'fruit', frutas: 'fruit', surtido: 'assorted', surtidas: 'assorted', mixto: 'mixed', mixta: 'mixed', rallada: 'grated', picante: 'spicy', ahumado: 'smoked', horneado: 'baked', frito: 'fried', casero: 'homemade',
  kilo: 'kg', medio: 'half', elab: 'made', 'x kg': 'per kg',
  // conectores
  con: 'with', sin: 'without', para: 'for', por: 'per', del: 'of the', los: 'the', las: 'the', y: 'and', en: 'in', de: 'of',
  // tipos de comercio
  supermercado: 'Supermarket', autoservicio: 'Convenience store', farmacia: 'Pharmacy', mayorista: 'Wholesale', hipermercado: 'Hypermarket', almacen: 'Grocery', cercania: 'Neighborhood store', estacion: 'Gas station', express: 'Express', super: 'Super'
};
const _TRK = Object.keys(TRAD).map(k => [k, k.split(' ')]).filter(x => x[1].length > 1).sort((a, b) => b[1].length - a[1].length);
const _tc = new Map();
function tradProd(s) {
  if (!s) return '';
  if (_tc.has(s)) return _tc.get(s);
  const sn = x => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
  const w = s.split(/\s+/), n = w.map(sn), out = [];
  for (let i = 0; i < w.length; i++) {
    let done = false;
    for (const [k, parts] of _TRK) {
      const L = parts.length; if (i + L > w.length) continue;
      if (parts.every((p, j) => n[i + j] == p)) { const r = TRAD[k]; out.push(/^[A-ZÁÉÍÓÚÑ]/.test(w[i]) ? r.charAt(0).toUpperCase() + r.slice(1) : r); i += L - 1; done = true; break; }
    }
    if (done) continue;
    const m = /^sabor$/.test(n[i]) && w[i + 1];                      // "Sabor Naranja" → "Orange flavor"
    if (m) { const nx = TRAD[n[i + 1]] || w[i + 1]; out.push(nx.charAt(0).toUpperCase() + nx.slice(1) + ' flavor'); i++; continue; }
    const r = n[i].length > 1 || ['y'].includes(n[i]) ? TRAD[n[i]] : null;
    out.push(r ? (/^[A-ZÁÉÍÓÚÑ]/.test(w[i]) ? r.charAt(0).toUpperCase() + r.slice(1) : r) : w[i]);
  }
  const res = out.join(' ');
  _tc.set(s, res); return res;
}
