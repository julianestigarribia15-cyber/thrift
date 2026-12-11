/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Más ingredientes y recetas (parte 1: desayunos, meriendas, arroz, pastas, legumbres, tartas).
// R(id, tipo, tags, minutos, 'ingrediente:gramos_por_persona ...', nombre ES, nombre EN, 'paso | paso', 'step | step', tip ES, tip EN)
// tipo: d = desayuno/merienda, p = plato principal. tags: blando, veg (sin carne ni pescado), rapido.
Object.assign(ING, {
  // ---- envasados / de supermercado
  harina: { n: 'Harina de trigo', ne: 'Wheat flour', re: /\bharina\b/, ex: /maiz|mandioca|garbanzo|almendra|coco|arroz|polenta/, v: [364, 10, 76, 1, 2.7, 15, 1.2, 0, 0, 0] },
  azucar: { n: 'Azúcar', ne: 'Sugar', re: /\bazucar\b/, ex: /impalpable|light|edulcor/, v: [387, 0, 100, 0, 0, 1, 0, 0, 0, 0] },
  levadura: { n: 'Levadura', ne: 'Yeast', re: /levadura/, v: [325, 40, 41, 7, 27, 30, 2, 0, 2.5, 0] },
  tapas: { n: 'Tapas de empanadas / tartas', ne: 'Empanada / pie dough', re: /tapas? (de |para )?(empanadas?|tartas?|pascualina)|masa (de |para )?(tarta|empanada|pascualina)/, v: [330, 8, 50, 11, 2, 20, 2, 0, 0, 0] },
  chorizo: { n: 'Chorizo', ne: 'Chorizo sausage', re: /chorizo/, ex: /colorado|bombon|queso/, v: [455, 24, 2, 38, 0, 20, 1.6, 0.4, 1.5, 0] },
  salchichas: { n: 'Salchichas', ne: 'Sausages (frankfurters)', re: /salchicha|vienesa|pancho/, v: [290, 11, 2, 26, 0, 15, 1, 0.4, 1, 0] },
  hamburguesa: { n: 'Hamburguesas', ne: 'Beef patties', re: /hamburguesa/, ex: /pan|soja|vegetal|lentej/, v: [250, 17, 5, 18, 0, 15, 2.1, 0.1, 2, 0] },
  merluza: { n: 'Merluza / pescado blanco', ne: 'Hake / white fish', re: /merluza|filet(e)? de (merluza|pescado)|pescado|abadejo|medallon(es)? de (merluza|pescado)/, v: [82, 18, 0, 0.7, 0, 40, 0.5, 2, 1.2, 0] },
  higado: { n: 'Hígado vacuno', ne: 'Beef liver', re: /higado/, lug: 'carn', fresco: true, v: [135, 20, 4, 3.6, 0, 5, 6.5, 1.2, 60, 1.3] },
  aceitunas: { n: 'Aceitunas', ne: 'Olives', re: /aceituna/, v: [145, 1, 4, 15, 3, 88, 3.3, 0, 0, 1] },
  lechepolvo: { n: 'Leche en polvo', ne: 'Powdered milk', re: /leche (descremada |entera )?en polvo|leche en polvo/, v: [496, 26, 38, 27, 0, 912, 0.5, 3, 2.4, 6] },
  dulceleche: { n: 'Dulce de leche', ne: 'Dulce de leche', re: /dulce de leche/, v: [320, 7, 55, 8, 0, 250, 0.1, 0, 0.3, 1] },
  mermelada: { n: 'Mermelada / dulce', ne: 'Jam', re: /mermelada|dulce de (membrillo|batata|zapallo)/, v: [250, 0.4, 62, 0, 1, 10, 0.2, 0, 0, 5] },
  mani: { n: 'Maní', ne: 'Peanuts', re: /\bmani\b|manies/, ex: /pasta|crema/, v: [567, 26, 16, 49, 8.5, 92, 4.6, 0, 0, 0] },
  crema: { n: 'Crema de leche', ne: 'Cream', re: /crema de leche|crema doble|crema para/, v: [195, 2.1, 3.4, 19, 0, 65, 0, 0.5, 0.2, 0.6] },
  // ---- frescos (verdulería / carnicería): en SEPA casi no figuran; se toma el precio mayorista del Mercado Central
  repollo: { n: 'Repollo', ne: 'Cabbage', fresco: true, mc: 'REPOLLO', v: [25, 1.3, 5.8, 0.1, 2.5, 40, 0.5, 0, 0, 36] },
  remolacha: { n: 'Remolacha', ne: 'Beetroot', fresco: true, mc: 'REMOLACHA', v: [43, 1.6, 9.6, 0.2, 2.8, 16, 0.8, 0, 0, 5] },
  berenjena: { n: 'Berenjena', ne: 'Eggplant', fresco: true, mc: 'BERENJENA', v: [25, 1, 6, 0.2, 3, 9, 0.2, 0, 0, 2] },
  acelga: { n: 'Acelga', ne: 'Swiss chard', fresco: true, mc: 'ACELGA', v: [19, 1.8, 3.7, 0.2, 1.6, 51, 1.8, 0, 0, 30] },
  coliflor: { n: 'Coliflor', ne: 'Cauliflower', fresco: true, mc: 'COLIFLOR', v: [25, 1.9, 5, 0.3, 2, 22, 0.4, 0, 0, 48] },
  pepino: { n: 'Pepino', ne: 'Cucumber', fresco: true, mc: 'PEPINO', v: [15, 0.7, 3.6, 0.1, 0.5, 16, 0.3, 0, 0, 3] },
  choclofresco: { n: 'Choclo fresco', ne: 'Fresh corn', fresco: true, mc: 'CHOCLO', v: [86, 3.3, 19, 1.4, 2, 2, 0.5, 0, 0, 7] },
  mandioca: { n: 'Mandioca', ne: 'Cassava (yuca)', fresco: true, mc: 'MANDIOCA', v: [160, 1.4, 38, 0.3, 1.8, 16, 0.3, 0, 0, 21] },
  puerro: { n: 'Puerro', ne: 'Leek', fresco: true, mc: 'PUERRO', v: [61, 1.5, 14, 0.3, 1.8, 59, 2.1, 0, 0, 12] },
  chauchas: { n: 'Chauchas', ne: 'Green beans', fresco: true, mc: 'CHAUCHA', v: [31, 1.8, 7, 0.2, 2.7, 37, 1, 0, 0, 12] },
  naranja: { n: 'Naranja', ne: 'Orange', fresco: true, mc: 'NARANJA', v: [47, 0.9, 12, 0.1, 2.4, 40, 0.1, 0, 0, 53] },
  limon: { n: 'Limón', ne: 'Lemon', fresco: true, mc: 'LIMON', v: [29, 1.1, 9, 0.3, 2.8, 26, 0.6, 0, 0, 53] },
  pera: { n: 'Pera', ne: 'Pear', fresco: true, mc: 'PERA', v: [57, 0.4, 15, 0.1, 3.1, 9, 0.2, 0, 0, 4] },
  mandarina: { n: 'Mandarina', ne: 'Mandarin', fresco: true, mc: 'MANDARINA', v: [53, 0.8, 13, 0.3, 1.8, 37, 0.2, 0, 0, 27] },
  durazno: { n: 'Durazno', ne: 'Peach', fresco: true, mc: 'DURAZNO', v: [39, 0.9, 10, 0.3, 1.5, 6, 0.3, 0, 0, 7] },
  frutilla: { n: 'Frutillas', ne: 'Strawberries', fresco: true, mc: 'FRUTILLA', v: [32, 0.7, 7.7, 0.3, 2, 16, 0.4, 0, 0, 59] },
  palta: { n: 'Palta', ne: 'Avocado', fresco: true, mc: 'PALTA', v: [160, 2, 9, 15, 7, 12, 0.6, 0, 0, 10] }
});
// que "pollo", "carne" y "leche" no se confundan con salchichas, hamburguesas ni crema de leche
ING.pollo.ex = /salchicha|vienesa|hamburguesa|nugget|milanesa|chorizo|pate/;
ING.carne.ex = /salchicha|hamburguesa|chorizo|pate|gato|perro/;
ING.leche.ex = /dulce de leche|chocolat|condensad|en polvo|crema de leche|\bpolvo\b/;
// precios mayoristas de referencia para los frescos que ya existían
Object.assign(ING.tomate, { mc: 'TOMATE' }); Object.assign(ING.papa, { mc: 'PAPA' }); Object.assign(ING.batata, { mc: 'BATATA' });
Object.assign(ING.zanahoria, { mc: 'ZANAHORIA' }); Object.assign(ING.zapallo, { mc: 'ZAPALLO' }); Object.assign(ING.zapallito, { mc: 'ZAPALLITO' });
Object.assign(ING.espinaca, { mc: 'ESPINACA' }); Object.assign(ING.brocoli, { mc: 'BROCOLI' }); Object.assign(ING.lechuga, { mc: 'LECHUGA' });
Object.assign(ING.morron, { mc: 'PIMIENTO' }); Object.assign(ING.manzana, { mc: 'MANZANA' }); Object.assign(ING.banana, { mc: 'BANANA' });
Object.assign(ING.cebolla, { mc: 'CEBOLLA' }); Object.assign(ING.ajo, { mc: 'AJO' });

const R = (id, t, tag, min, ing, n, ne, pa, pe, tip, tipe) => RECETAS.push({
  id, t, tag: tag ? tag.split(' ') : [], min, n, ne,
  ing: ing.split(' ').map(x => { const [k, g] = x.split(':'); return [k, +g]; }),
  pasos: pa.split(' | '), pasosEn: pe.split(' | '), tip, tipEn: tipe
});

// ================= DESAYUNOS Y MERIENDAS =================
R('d8', 'd', 'blando veg rapido', 15, 'banana:100 huevo:50 avena:30', 'Panqueques de banana y avena', 'Banana oat pancakes',
  'Pisá la banana con un tenedor y mezclala con el huevo y la avena. | Calentá una sartén con unas gotas de aceite o manteca. | Cociná cucharadas de mezcla 2 minutos de cada lado, hasta que se doren.',
  'Mash the banana with a fork and mix it with the egg and oats. | Heat a pan with a few drops of oil or butter. | Cook spoonfuls of batter for 2 minutes per side until golden.',
  'Sin harina ni azúcar agregada: la banana madura ya endulza.', 'No flour or added sugar: a ripe banana sweetens it.');
R('d9', 'd', 'veg rapido', 10, 'pan:60 palta:50 huevo:50', 'Tostadas con palta y huevo', 'Avocado and egg toast',
  'Tostá el pan. | Pisá la palta con sal y unas gotas de limón y untala. | Poné arriba el huevo cocido (duro o frito).',
  'Toast the bread. | Mash the avocado with salt and a few drops of lemon and spread it. | Top with the cooked egg (hard-boiled or fried).',
  'La palta aporta grasas buenas y fibra.', 'Avocado gives healthy fats and fiber.');
R('d10', 'd', 'blando veg', 40, 'arroz:40 leche:250 azucar:15', 'Arroz con leche', 'Rice pudding',
  'Herví el arroz en agua 10 minutos y escurrilo. | Volvelo a la olla con la leche y el azúcar y cociná a fuego muy bajo 25 minutos, revolviendo seguido. | Cuando esté cremoso, apagá y servilo tibio o frío.',
  'Boil the rice in water for 10 minutes and drain it. | Return it to the pot with the milk and sugar and cook on very low heat for 25 minutes, stirring often. | When creamy, turn off the heat and serve warm or cold.',
  'Una merienda muy rendidora y barata.', 'A very filling and cheap snack.');
R('d11', 'd', 'veg rapido', 15, 'pan:80 huevo:50 leche:60 azucar:8 manteca:5', 'Tostadas francesas', 'French toast',
  'Batí el huevo con la leche y el azúcar. | Mojá las rebanadas de pan de los dos lados. | Doralas en la sartén con la manteca 2 minutos por lado.',
  'Beat the egg with the milk and sugar. | Dip the bread slices on both sides. | Brown them in the pan with the butter for 2 minutes per side.',
  'Ideal para aprovechar el pan del día anterior.', 'Great for using up yesterday’s bread.');
R('d12', 'd', 'blando veg rapido', 5, 'yogur:200 frutilla:100', 'Licuado de frutilla y yogur', 'Strawberry yogurt smoothie',
  'Lavá las frutillas y sacales el cabito. | Licuá con el yogur hasta que quede parejo. | Serví frío.',
  'Wash the strawberries and remove the stems. | Blend with the yogurt until smooth. | Serve cold.',
  'Si no es temporada, usá otra fruta de estación.', 'If strawberries are out of season, use any fruit in season.');
R('d13', 'd', 'blando veg rapido', 10, 'manzana:80 naranja:100 banana:60 yogur:100', 'Ensalada de frutas con yogur', 'Fruit salad with yogurt',
  'Pelá y cortá la fruta en cubitos. | Mezclala con el jugo de la naranja. | Serví con el yogur arriba.',
  'Peel and dice the fruit. | Mix it with the orange juice. | Serve with the yogurt on top.',
  'Una buena fuente de vitamina C.', 'A good source of vitamin C.');
R('d14', 'd', 'veg rapido', 5, 'pan:70 manteca:8 mermelada:25', 'Tostadas con manteca y mermelada', 'Toast with butter and jam',
  'Tostá el pan. | Untalo con la manteca mientras está caliente. | Agregá la mermelada.',
  'Toast the bread. | Spread the butter while it is hot. | Add the jam.',
  null, null);
R('d15', 'd', 'veg rapido', 5, 'pan:60 dulceleche:25 banana:60', 'Tostadas con dulce de leche y banana', 'Toast with dulce de leche and banana',
  'Tostá el pan. | Untalo con dulce de leche. | Poné rodajas de banana arriba.',
  'Toast the bread. | Spread it with dulce de leche. | Top with banana slices.',
  null, null);
R('d16', 'd', 'blando veg', 30, 'manzana:150 avena:25 manteca:5', 'Manzana al horno con avena', 'Baked apple with oats',
  'Sacale el centro a la manzana y ponela en una fuente. | Rellenala con la avena mezclada con la manteca. | Horneá a 180 °C unos 25 minutos hasta que esté blandita.',
  'Core the apple and place it in a dish. | Fill it with the oats mixed with the butter. | Bake at 180 °C (350 °F) for about 25 minutes until soft.',
  'Muy fácil de masticar y rica en fibra.', 'Very easy to chew and rich in fiber.');
R('d17', 'd', 'veg rapido blando', 8, 'leche:200 pan:60 quesocremoso:30', 'Leche con tostadas y queso untable', 'Milk with toast and cream cheese',
  'Calentá la leche (sola o con té o mate cocido). | Tostá el pan. | Untalo con el queso cremoso.',
  'Warm the milk (plain or with tea or mate cocido). | Toast the bread. | Spread it with cream cheese.',
  null, null);
R('d18', 'd', 'rapido', 10, 'pan:70 jamon:40 queso:30', 'Tostado de jamón y queso', 'Ham and cheese toastie',
  'Armá el sándwich con el jamón y el queso. | Apretalo en una sartén o tostadora. | Dalo vuelta hasta que el queso se derrita.',
  'Build the sandwich with the ham and cheese. | Press it in a pan or sandwich toaster. | Flip it until the cheese melts.',
  null, null);
R('d19', 'd', 'blando veg', 50, 'pan:60 leche:150 huevo:50 azucar:20', 'Budín de pan casero', 'Homemade bread pudding',
  'Remojá el pan duro en la leche tibia 10 minutos. | Mezclalo con el huevo y el azúcar hasta que quede una pasta. | Volcalo en un molde y horneá a 180 °C unos 35 minutos.',
  'Soak the stale bread in warm milk for 10 minutes. | Mix with the egg and sugar into a paste. | Pour into a mold and bake at 180 °C (350 °F) for about 35 minutes.',
  'No se tira nada: aprovecha el pan viejo.', 'Nothing is wasted: it uses up old bread.');
R('d20', 'd', 'blando veg', 60, 'huevo:100 leche:200 azucar:30', 'Flan casero', 'Homemade flan',
  'Hacé un caramelo con 10 g de azúcar y cubrí el fondo de un molde. | Batí los huevos con la leche y el resto del azúcar. | Volcá en el molde y cociná al baño María en el horno 45 minutos. Dejá enfriar antes de desmoldar.',
  'Make a caramel with 10 g of the sugar and coat the bottom of a mold. | Beat the eggs with the milk and the rest of the sugar. | Pour into the mold and bake in a water bath for 45 minutes. Let it cool before unmolding.',
  'Aporta proteínas y calcio.', 'Provides protein and calcium.');
R('d21', 'd', 'blando veg rapido', 5, 'yogur:200 mandarina:100 nueces:10', 'Yogur con mandarina y nueces', 'Yogurt with mandarin and walnuts',
  'Pelá la mandarina y separá los gajos. | Ponelos sobre el yogur. | Terminá con las nueces picadas.',
  'Peel the mandarin and separate the segments. | Put them over the yogurt. | Finish with chopped walnuts.',
  null, null);
R('d22', 'd', 'veg', 25, 'harina:40 huevo:50 leche:120 dulceleche:30 manteca:5', 'Panqueques con dulce de leche', 'Crêpes with dulce de leche',
  'Batí la harina con el huevo y la leche hasta que no queden grumos. | Cociná una capa finita en sartén con manteca, 1 minuto por lado. | Rellená con dulce de leche y enrollá.',
  'Whisk the flour with the egg and milk until lump-free. | Cook a thin layer in a buttered pan, 1 minute per side. | Fill with dulce de leche and roll up.',
  null, null);
R('d23', 'd', 'veg', 50, 'harina:40 huevo:25 azucar:25 manzana:100 leche:30 aceite:10', 'Torta de manzana sencilla', 'Simple apple cake',
  'Mezclá el huevo con el azúcar, el aceite y la leche. | Sumá la harina y la manzana en cubitos. | Horneá a 180 °C unos 40 minutos.',
  'Mix the egg with the sugar, oil and milk. | Add the flour and the diced apple. | Bake at 180 °C (350 °F) for about 40 minutes.',
  null, null);
R('d24', 'd', 'blando veg rapido', 20, 'avena:50 banana:80 nueces:10', 'Galletas de avena y banana', 'Oat and banana cookies',
  'Pisá la banana y mezclala con la avena y las nueces picadas. | Armá bolitas y aplastalas sobre una placa. | Horneá a 180 °C unos 15 minutos.',
  'Mash the banana and mix it with the oats and chopped walnuts. | Shape into balls and flatten them on a tray. | Bake at 180 °C (350 °F) for about 15 minutes.',
  'Sin azúcar agregada.', 'No added sugar.');
R('d25', 'd', 'veg rapido', 15, 'avena:40 huevo:50 leche:50', 'Tortitas de avena y huevo', 'Oat and egg pancakes',
  'Mezclá la avena con el huevo y la leche y dejá reposar 5 minutos. | Cociná cucharadas en sartén con unas gotas de aceite. | Dalas vuelta cuando se doren.',
  'Mix the oats with the egg and milk and rest for 5 minutes. | Cook spoonfuls in a pan with a few drops of oil. | Flip when golden.',
  null, null);
R('d26', 'd', 'blando veg rapido', 15, 'polenta:40 leche:250 azucar:10', 'Polenta cremosa dulce con leche', 'Sweet creamy polenta with milk',
  'Calentá la leche con el azúcar. | Agregá la polenta en lluvia revolviendo. | Cociná 5 minutos hasta que espese.',
  'Heat the milk with the sugar. | Add the polenta in a thin stream, stirring. | Cook 5 minutes until thick.',
  'Entra en calor y rinde mucho.', 'Warming and very filling.');
R('d27', 'd', 'veg rapido blando', 5, 'pan:60 ricota:50 mermelada:20', 'Tostadas con ricota y mermelada', 'Toast with ricotta and jam',
  'Tostá el pan. | Untalo con la ricota. | Agregá la mermelada arriba.',
  'Toast the bread. | Spread with ricotta. | Top with the jam.',
  null, null);
R('d28', 'd', 'veg rapido', 15, 'huevo:100 pan:50 tomate:50', 'Huevos duros con pan y tomate', 'Hard-boiled eggs with bread and tomato',
  'Herví los huevos 10 minutos, enfrialos y pelalos. | Cortá el tomate en rodajas con sal. | Servilos con el pan.',
  'Boil the eggs for 10 minutes, cool and peel them. | Slice the tomato with a pinch of salt. | Serve with the bread.',
  null, null);
R('d29', 'd', 'blando veg rapido', 5, 'lechepolvo:30 banana:80 avena:20', 'Licuado económico con leche en polvo', 'Budget smoothie with powdered milk',
  'Disolvé la leche en polvo en 200 ml de agua fría. | Licuala con la banana y la avena. | Serví enseguida.',
  'Dissolve the powdered milk in 200 ml of cold water. | Blend with the banana and oats. | Serve right away.',
  'La leche en polvo rinde más y no necesita heladera.', 'Powdered milk goes further and needs no fridge.');
R('d30', 'd', 'veg rapido', 10, 'pan:50 queso:30 tomate:60', 'Tostada de queso y tomate', 'Cheese and tomato toast',
  'Poné el queso en rodajas sobre el pan. | Agregá el tomate cortado fino. | Gratiná en horno o sartén tapada hasta que se derrita.',
  'Place sliced cheese on the bread. | Add thinly sliced tomato. | Melt it in the oven or in a covered pan.',
  null, null);

// ================= ARROZ Y PASTAS =================
R('p27', 'p', 'veg rapido', 20, 'arroz:70 huevo:100 tomate:80 aceite:10', 'Arroz con huevo frito y tomate', 'Rice with fried egg and tomato',
  'Herví el arroz en agua con sal 15 minutos y escurrilo. | Freí los huevos en el aceite hasta que la clara esté firme. | Serví el arroz con el huevo encima y el tomate en rodajas.',
  'Boil the rice in salted water for 15 minutes and drain. | Fry the eggs in the oil until the whites are set. | Serve the rice topped with the egg and sliced tomato.',
  'Un plato completo y muy económico.', 'A complete and very cheap meal.');
R('p28', 'p', 'rapido', 25, 'arroz:70 atun:60 tomate:60 cebolla:20 aceite:5', 'Arroz con atún', 'Tuna rice',
  'Herví el arroz y escurrilo. | Rehogá la cebolla picada en el aceite y sumá el tomate en cubos 5 minutos. | Mezclá con el arroz y el atún escurrido.',
  'Boil the rice and drain. | Sauté the chopped onion in the oil and add the diced tomato for 5 minutes. | Mix with the rice and the drained tuna.',
  null, null);
R('p29', 'p', 'veg blando', 40, 'arroz:40 lentejas:40 cebolla:30 zanahoria:40 aceite:8', 'Arroz con lentejas', 'Rice with lentils',
  'Rehogá la cebolla y la zanahoria rallada en el aceite. | Agregá las lentejas (remojadas o de lata) y el arroz con 2 tazas de agua. | Cociná tapado 25 minutos hasta que esté seco y blando.',
  'Sauté the onion and grated carrot in the oil. | Add the lentils (soaked or canned) and the rice with 2 cups of water. | Cook covered 25 minutes until dry and soft.',
  'Arroz + legumbres: proteínas completas y baratas.', 'Rice + legumes: complete protein, very cheap.');
R('p30', 'p', 'veg', 30, 'arroz:70 zanahoria:50 zapallito:80 morron:40 aceite:10 queso:15', 'Arroz con verduras salteadas', 'Rice with sautéed vegetables',
  'Herví el arroz y escurrilo. | Cortá las verduras en cubitos y salteálas en el aceite 8 minutos. | Mezclá con el arroz y terminá con el queso rallado.',
  'Boil the rice and drain. | Dice the vegetables and sauté in the oil for 8 minutes. | Mix with the rice and finish with grated cheese.',
  null, null);
R('p31', 'p', 'veg blando', 40, 'arroz:70 zapallo:150 cebolla:30 queso:20 manteca:8', 'Risotto sencillo de zapallo', 'Simple pumpkin risotto',
  'Rehogá la cebolla en la manteca y sumá el zapallo en cubos chicos. | Agregá el arroz y caldo o agua caliente de a poco, revolviendo, 20 minutos. | Terminá con el queso rallado.',
  'Sauté the onion in butter and add small cubes of pumpkin. | Add the rice and hot stock or water a little at a time, stirring, for 20 minutes. | Finish with grated cheese.',
  null, null);
R('p32', 'p', 'rapido', 30, 'arroz:60 salchichas:80 arvejas:50 cebolla:20', 'Arroz con salchichas y arvejas', 'Rice with sausages and peas',
  'Herví el arroz y escurrilo. | Cortá las salchichas en rodajas y salteálas con la cebolla. | Sumá las arvejas y el arroz y mezclá 2 minutos.',
  'Boil the rice and drain. | Slice the sausages and sauté with the onion. | Add the peas and the rice and mix for 2 minutes.',
  null, null);
R('p33', 'p', 'veg', 60, 'papa:250 harina:70 tomatetriturado:100 queso:15 cebolla:20 aceite:8', 'Ñoquis de papa con tuco', 'Potato gnocchi with tomato sauce',
  'Herví las papas con cáscara, pelalas y hacelas puré. | Mezclá con la harina y sal hasta formar una masa; hacé rollitos y cortalos. | Herví los ñoquis hasta que floten y servilos con tuco de tomate, cebolla y queso.',
  'Boil the potatoes in their skins, peel and mash them. | Mix with the flour and salt into a dough; roll into ropes and cut. | Boil the gnocchi until they float and serve with tomato, onion sauce and cheese.',
  'El 29 de cada mes es tradición comerlos… ¡y rinden mucho!', 'Eating them on the 29th of the month is a tradition—and they go a long way!');
R('p34', 'p', 'veg rapido blando', 15, 'fideos:90 manteca:10 queso:25', 'Fideos con manteca y queso', 'Pasta with butter and cheese',
  'Herví los fideos en agua con sal. | Escurrilos y volvelos a la olla. | Mezclá con la manteca y el queso rallado.',
  'Boil the pasta in salted water. | Drain and return to the pot. | Mix with the butter and grated cheese.',
  null, null);
R('p35', 'p', '', 35, 'fideos:90 carne:70 tomatetriturado:100 cebolla:30 aceite:8', 'Fideos con tuco de carne', 'Pasta with meat sauce',
  'Rehogá la cebolla en el aceite y agregá la carne picada hasta que se dore. | Sumá el tomate y cociná 20 minutos. | Herví los fideos y serví con la salsa.',
  'Sauté the onion in the oil and add the minced beef until browned. | Add the tomato and simmer 20 minutes. | Boil the pasta and serve with the sauce.',
  null, null);
R('p36', 'p', 'rapido', 20, 'fideos:90 crema:40 jamon:40 queso:15', 'Fideos con crema y jamón', 'Pasta with cream and ham',
  'Herví los fideos. | Calentá la crema con el jamón picado 3 minutos. | Mezclá con los fideos y el queso rallado.',
  'Boil the pasta. | Warm the cream with the chopped ham for 3 minutes. | Mix with the pasta and grated cheese.',
  null, null);
R('p37', 'p', 'veg rapido', 15, 'fideos:90 aceite:15 ajo:5', 'Fideos con ajo y aceite', 'Pasta with garlic and oil',
  'Herví los fideos y reservá un poco del agua. | Dorá el ajo laminado en el aceite sin que se queme. | Mezclá con los fideos y un chorrito del agua de cocción.',
  'Boil the pasta and keep a little of its water. | Brown the sliced garlic in the oil without burning. | Toss with the pasta and a splash of cooking water.',
  null, null);
R('p38', 'p', 'veg', 35, 'fideos:70 papa:100 zanahoria:50 tomatetriturado:60 cebolla:30 aceite:8', 'Guiso de fideos con verduras', 'Pasta and vegetable stew',
  'Rehogá la cebolla y sumá la papa y la zanahoria en cubitos. | Agregá el tomate y agua que los cubra; cociná 15 minutos. | Sumá los fideos y cociná 8 minutos más.',
  'Sauté the onion and add the diced potato and carrot. | Add the tomato and enough water to cover; simmer 15 minutes. | Add the pasta and cook 8 minutes more.',
  null, null);
R('p39', 'p', 'veg', 60, 'harina:40 huevo:50 leche:100 ricota:80 espinaca:100 tomatetriturado:80 queso:20', 'Canelones de verdura y ricota', 'Spinach and ricotta cannelloni',
  'Hacé panqueques finos con la harina, el huevo y la leche. | Rellenalos con espinaca cocida y picada mezclada con la ricota. | Enrollá, cubrí con el tomate y el queso y gratiná 15 minutos.',
  'Make thin crêpes with the flour, egg and milk. | Fill with cooked chopped spinach mixed with ricotta. | Roll up, cover with tomato and cheese and bake 15 minutes.',
  'Mucho calcio y hierro.', 'Lots of calcium and iron.');
R('p40', 'p', 'veg', 70, 'harina:120 queso:70 tomatetriturado:60 aceite:10 levadura:4', 'Pizza casera de muzzarella', 'Homemade cheese pizza',
  'Mezclá la harina con la levadura, sal, el aceite y agua tibia; amasá y dejá levar 40 minutos. | Estirá la masa en una placa y cubrila con el tomate. | Agregá el queso en rodajas y horneá a 220 °C unos 15 minutos.',
  'Mix the flour with the yeast, salt, oil and warm water; knead and let rise 40 minutes. | Stretch the dough on a tray and cover with tomato. | Add sliced cheese and bake at 220 °C (430 °F) for about 15 minutes.',
  'Sale mucho más barata que una pizza comprada.', 'Much cheaper than a bought pizza.');
R('p41', 'p', '', 50, 'tapas:100 carne:60 cebolla:50 huevo:25 aceitunas:10 aceite:5', 'Empanadas de carne al horno', 'Baked beef empanadas',
  'Rehogá la cebolla en el aceite, agregá la carne picada y cociná 8 minutos con sal, pimentón y comino. | Sumá el huevo duro picado y las aceitunas. | Rellená las tapas, cerrá y horneá a 200 °C unos 20 minutos.',
  'Sauté the onion in the oil, add the minced beef and cook 8 minutes with salt, paprika and cumin. | Add the chopped hard-boiled egg and olives. | Fill the dough rounds, seal and bake at 200 °C (390 °F) for about 20 minutes.',
  null, null);
R('p42', 'p', 'rapido', 30, 'tapas:100 jamon:40 queso:50', 'Empanadas de jamón y queso', 'Ham and cheese empanadas',
  'Cortá el jamón y el queso en cubitos. | Rellená las tapas y cerrá con un repulgue. | Horneá a 200 °C 15 minutos hasta dorar.',
  'Dice the ham and cheese. | Fill the dough rounds and seal the edges. | Bake at 200 °C (390 °F) for 15 minutes until golden.',
  null, null);
R('p43', 'p', 'veg', 50, 'tapas:80 zapallito:150 huevo:50 queso:40 cebolla:30', 'Tarta de zapallitos y queso', 'Zucchini and cheese tart',
  'Rehogá la cebolla y los zapallitos en rodajas 8 minutos. | Mezclalos con el huevo batido y el queso. | Volcá sobre la tapa en un molde y horneá a 190 °C unos 30 minutos.',
  'Sauté the onion and sliced zucchini 8 minutes. | Mix with the beaten egg and cheese. | Pour onto the dough in a pan and bake at 190 °C (375 °F) for about 30 minutes.',
  null, null);
R('p44', 'p', '', 45, 'tapas:80 atun:60 huevo:50 tomate:80 cebolla:30', 'Tarta de atún y tomate', 'Tuna and tomato tart',
  'Rehogá la cebolla y el tomate en cubos 5 minutos. | Mezclá con el atún escurrido y el huevo batido. | Rellená la tarta y horneá a 190 °C 30 minutos.',
  'Sauté the onion and diced tomato 5 minutes. | Mix with the drained tuna and beaten egg. | Fill the tart and bake at 190 °C (375 °F) for 30 minutes.',
  null, null);
R('p45', 'p', 'veg', 60, 'tapas:100 acelga:150 huevo:50 ricota:50 cebolla:30', 'Pascualina de acelga', 'Swiss chard pie (pascualina)',
  'Herví la acelga, escurrila bien y picala. | Mezclala con la ricota, la cebolla rehogada y la mitad del huevo. | Rellená la tapa, hacé huecos para poner el resto del huevo, tapá y horneá a 190 °C 35 minutos.',
  'Boil the chard, drain well and chop. | Mix with the ricotta, sautéed onion and half the egg. | Fill the dough, make wells for the remaining egg, cover and bake at 190 °C (375 °F) for 35 minutes.',
  'Rica en hierro y calcio.', 'Rich in iron and calcium.');
R('p46', 'p', 'veg', 45, 'tapas:80 choclo:100 huevo:50 queso:40 cebolla:20', 'Tarta de choclo y queso', 'Corn and cheese tart',
  'Rehogá la cebolla. | Mezclala con el choclo, el huevo y el queso. | Volcá sobre la tapa y horneá a 190 °C 30 minutos.',
  'Sauté the onion. | Mix with the corn, egg and cheese. | Pour onto the dough and bake at 190 °C (375 °F) for 30 minutes.',
  null, null);

// ================= LEGUMBRES =================
R('p47', 'p', '', 55, 'lentejas:70 chorizo:50 papa:100 zanahoria:40 cebolla:30 tomatetriturado:50', 'Lentejas con chorizo', 'Lentil stew with chorizo',
  'Rehogá la cebolla con el chorizo en rodajas. | Sumá las lentejas, la papa y la zanahoria en cubos y el tomate; cubrí con agua. | Cociná 35 minutos a fuego bajo.',
  'Sauté the onion with the sliced chorizo. | Add the lentils, diced potato and carrot and the tomato; cover with water. | Simmer 35 minutes on low heat.',
  null, null);
R('p48', 'p', 'veg blando', 45, 'lentejas:60 zanahoria:50 papa:80 cebolla:30 aceite:5', 'Sopa de lentejas', 'Lentil soup',
  'Rehogá la cebolla y la zanahoria. | Sumá las lentejas, la papa en cubos y 1 litro de agua. | Cociná 30 minutos y, si querés, procesá un poco.',
  'Sauté the onion and carrot. | Add the lentils, diced potato and 1 liter of water. | Cook 30 minutes and blend a little if you like.',
  'Excelente fuente de hierro y fibra.', 'Excellent source of iron and fiber.');
R('p49', 'p', 'veg', 50, 'garbanzos:70 papa:120 tomatetriturado:80 cebolla:30 morron:30 aceite:8', 'Guiso de garbanzos con papas', 'Chickpea and potato stew',
  'Rehogá la cebolla y el morrón en el aceite. | Sumá la papa en cubos, el tomate y los garbanzos (remojados o de lata). | Cociná tapado 30 minutos.',
  'Sauté the onion and pepper in the oil. | Add the diced potato, tomato and chickpeas (soaked or canned). | Cook covered for 30 minutes.',
  null, null);
R('p50', 'p', 'veg rapido', 15, 'garbanzos:60 aceite:15 limon:20 ajo:3 pan:50 zanahoria:60', 'Hummus casero con pan y zanahoria', 'Homemade hummus with bread and carrot',
  'Procesá o pisá los garbanzos cocidos con el aceite, el jugo de limón, el ajo y sal. | Cortá la zanahoria en bastones. | Servilo con el pan.',
  'Blend or mash the cooked chickpeas with the oil, lemon juice, garlic and salt. | Cut the carrot into sticks. | Serve with the bread.',
  null, null);
R('p51', 'p', '', 60, 'porotos:70 chorizo:50 papa:100 zanahoria:40 tomatetriturado:50 cebolla:30', 'Guiso de porotos con chorizo', 'Bean and chorizo stew',
  'Rehogá la cebolla con el chorizo. | Sumá los porotos (remojados o de lata), la papa, la zanahoria y el tomate. | Cociná a fuego bajo 40 minutos.',
  'Sauté the onion with the chorizo. | Add the beans (soaked or canned), potato, carrot and tomato. | Simmer 40 minutes on low heat.',
  null, null);
R('p52', 'p', '', 90, 'porotos:50 zapallo:150 carne:60 cebolla:30 choclo:40', 'Locro económico', 'Budget locro (hearty stew)',
  'Dorá la carne en cubos con la cebolla. | Sumá los porotos remojados, el zapallo y el choclo con agua. | Cociná tapado 1 hora hasta que se deshaga el zapallo.',
  'Brown the diced beef with the onion. | Add the soaked beans, pumpkin and corn with water. | Cook covered 1 hour until the pumpkin breaks down.',
  null, null);
R('p53', 'p', 'veg', 40, 'lentejas:60 avena:20 huevo:25 zanahoria:30 pan:60 lechuga:20', 'Hamburguesas de lentejas', 'Lentil burgers',
  'Herví las lentejas y pisalas con la zanahoria rallada, la avena y el huevo. | Armá medallones y cocinalos en sartén o al horno. | Servilos en el pan con lechuga.',
  'Cook the lentils and mash them with the grated carrot, oats and egg. | Shape patties and cook in a pan or in the oven. | Serve in the bread with lettuce.',
  'Reemplazan la carne a muy bajo costo.', 'They replace meat at very low cost.');
R('p54', 'p', 'veg rapido', 15, 'garbanzos:80 tomate:100 pepino:60 aceite:10 limon:10', 'Ensalada de garbanzos, tomate y pepino', 'Chickpea, tomato and cucumber salad',
  'Escurrí los garbanzos cocidos. | Cortá el tomate y el pepino en cubos. | Mezclá todo con el aceite, el limón y sal.',
  'Drain the cooked chickpeas. | Dice the tomato and cucumber. | Mix everything with the oil, lemon and salt.',
  null, null);
R('p55', 'p', 'veg blando', 35, 'arvejas:100 papa:120 zanahoria:40 cebolla:30 tomatetriturado:50', 'Guiso de arvejas con papas', 'Pea and potato stew',
  'Rehogá la cebolla y la zanahoria. | Agregá la papa en cubos, el tomate y las arvejas. | Cubrí con agua y cociná 20 minutos.',
  'Sauté the onion and carrot. | Add the diced potato, tomato and peas. | Cover with water and cook 20 minutes.',
  null, null);

// ================= POLENTA, HUEVO, PAPA =================
R('p56', 'p', 'veg blando rapido', 20, 'polenta:70 huevo:50 queso:30 aceite:5', 'Polenta con huevo y queso', 'Polenta with egg and cheese',
  'Cociná la polenta en agua con sal 5 minutos hasta que espese. | Agregá el queso y mezclá. | Servila con el huevo frito encima.',
  'Cook the polenta in salted water for 5 minutes until thick. | Stir in the cheese. | Serve topped with a fried egg.',
  null, null);
R('p57', 'p', '', 40, 'polenta:70 carne:80 tomatetriturado:80 cebolla:30 queso:20', 'Polenta con tuco de carne', 'Polenta with meat sauce',
  'Hacé el tuco con la cebolla, la carne picada y el tomate 20 minutos. | Cociná la polenta en agua con sal. | Serví la polenta con el tuco y el queso.',
  'Make a sauce with the onion, minced beef and tomato for 20 minutes. | Cook the polenta in salted water. | Serve with the sauce and cheese.',
  null, null);
R('p58', 'p', 'veg rapido', 20, 'fideos:70 huevo:100 queso:25', 'Tortilla de fideos y queso', 'Pasta and cheese omelette',
  'Mezclá los fideos cocidos (sobras) con los huevos batidos y el queso. | Volcá en sartén con aceite. | Cociná 4 minutos por lado.',
  'Mix leftover cooked pasta with the beaten eggs and cheese. | Pour into an oiled pan. | Cook 4 minutes per side.',
  'Ideal para aprovechar fideos de ayer.', 'Great for using yesterday’s pasta.');
R('p59', 'p', 'rapido', 25, 'papa:200 jamon:50 huevo:100 aceite:15 cebolla:20', 'Revuelto gramajo', 'Argentine ham, potato and egg scramble',
  'Cortá la papa en bastones finos y freílos hasta que estén crocantes. | Sumá la cebolla y el jamón en tiras. | Agregá los huevos batidos y revolvé hasta que cuajen.',
  'Cut the potato into thin sticks and fry until crisp. | Add the onion and ham strips. | Add the beaten eggs and stir until set.',
  null, null);
