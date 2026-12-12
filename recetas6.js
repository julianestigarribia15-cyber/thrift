/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Recetas parte 6: platos veganos (sin carne, pescado, huevo ni lácteos) y sin gluten/lácteos para dietas y alergias.
Object.assign(ING, { lechevegetal: { n: 'Leche vegetal (soja, almendras, avena)', ne: 'Plant-based milk (soy, almond, oat)', re: /(leche|bebida) (vegetal |de )?(soja|almendras?|avena|coco|arroz)/, v: [40, 1.5, 5, 1.5, 0.5, 120, 0.3, 1, 0.4, 0], liq: true } });

R('v1', 'd', 'veg rapido', 8, 'avena:40 lechevegetal:200 banana:60 nueces:10', 'Avena con banana y leche vegetal', 'Oats with banana and plant milk',
  'Calentá la leche vegetal con la avena 5 minutos, revolviendo. | Serví con la banana en rodajas y las nueces picadas.',
  'Warm the plant milk with the oats for 5 minutes, stirring. | Serve with sliced banana and chopped walnuts.',
  null, null);
R('v2', 'd', 'veg rapido', 5, 'pan:60 palta:70 tomate:60', 'Tostadas con palta y tomate', 'Avocado and tomato toast',
  'Tostá el pan. | Pisá la palta con limón y sal y untala. | Sumá rodajas de tomate.',
  'Toast the bread. | Mash the avocado with lemon and salt and spread it. | Top with tomato slices.',
  null, null);
R('v3', 'd', 'veg rapido', 5, 'pan:60 mani:20 banana:60', 'Tostadas con maní y banana', 'Peanut and banana toast',
  'Tostá el pan. | Procesá o picá fino el maní y untalo. | Cubrí con la banana en rodajas.',
  'Toast the bread. | Process or finely chop the peanuts and spread. | Top with sliced banana.',
  null, null);
R('v4', 'd', 'veg blando rapido', 5, 'lechevegetal:250 banana:100 avena:20', 'Licuado de banana y leche vegetal', 'Banana and plant-milk smoothie',
  'Licuá todo hasta que quede parejo. | Tomalo enseguida.',
  'Blend everything until smooth. | Drink right away.',
  null, null);
R('v5', 'd', 'veg rapido', 10, 'manzana:100 banana:60 naranja:80 avena:25 nueces:10', 'Ensalada de frutas con avena', 'Fruit salad with oats',
  'Cortá las frutas en cubos. | Mezclalas con el jugo de la naranja. | Sumá la avena y las nueces.',
  'Dice the fruit. | Mix with the orange juice. | Add the oats and walnuts.',
  null, null);
R('v6', 'd', 'veg blando rapido', 10, 'avena:50 manzana:100', 'Avena cocida con manzana y canela', 'Oatmeal with apple and cinnamon',
  'Cociná la avena en agua 5 minutos. | Agregá la manzana rallada y canela. | Serví tibia.',
  'Cook the oats in water 5 minutes. | Add grated apple and cinnamon. | Serve warm.',
  null, null);
R('v7', 'd', 'veg blando', 15, 'banana:100 avena:50 lechevegetal:80', 'Panqueques veganos de banana y avena', 'Vegan banana oat pancakes',
  'Pisá la banana y mezclala con la avena y la leche vegetal. | Cociná cucharadas en sartén antiadherente 2 minutos por lado.',
  'Mash the banana and mix with the oats and plant milk. | Cook spoonfuls in a non-stick pan 2 minutes per side.',
  null, null);
R('v8', 'd', 'veg rapido', 5, 'pan:60 mermelada:25 banana:60', 'Pan con mermelada y banana', 'Bread with jam and banana',
  'Tostá el pan. | Untalo con la mermelada. | Sumá la banana en rodajas.',
  'Toast the bread. | Spread with jam. | Top with sliced banana.',
  null, null);
R('v9', 'p', 'veg', 30, 'arroz:80 zanahoria:40 arvejas:30 repollo:40 aceite:8', 'Arroz salteado de verduras', 'Stir-fried vegetable rice',
  'Cociná el arroz y dejalo enfriar un poco. | Salteá la zanahoria rallada, el repollo y las arvejas en el aceite. | Sumá el arroz y salteá 3 minutos con salsa de soja.',
  'Cook the rice and let it cool a little. | Stir-fry the grated carrot, cabbage and peas in the oil. | Add the rice and stir-fry 3 minutes with soy sauce.',
  null, null);
R('v10', 'p', 'veg', 50, 'berenjena:150 tomatetriturado:60 arroz:60 cebolla:30', 'Berenjenas al horno con tomate y arroz', 'Baked eggplant with tomato and rice',
  'Cortá las berenjenas en rodajas y horneálas 20 minutos. | Cociná una salsa de tomate con cebolla. | Servilas con la salsa sobre arroz.',
  'Slice the eggplant and bake 20 minutes. | Cook a tomato sauce with onion. | Serve with the sauce over rice.',
  null, null);
R('v11', 'p', 'veg', 40, 'polenta:80 tomatetriturado:60 zapallito:60 morron:30 cebolla:30', 'Polenta con salsa de verduras', 'Polenta with vegetable sauce',
  'Preparé la polenta con agua y sal hasta que espese. | Rehogá las verduras con el tomate 15 minutos. | Serví la salsa sobre la polenta.',
  'Cook the polenta with water and salt until thick. | Sauté the vegetables with the tomato 15 minutes. | Serve the sauce over the polenta.',
  null, null);
R('v12', 'p', 'veg', 35, 'fideos:90 lentejas:50 tomatetriturado:60 zanahoria:30', 'Fideos con salsa de lentejas', 'Pasta with lentil bolognese',
  'Rehogá la zanahoria rallada y el tomate. | Sumá las lentejas cocidas y cociná 10 minutos. | Mezclá con los fideos hervidos.',
  'Sauté the grated carrot and tomato. | Add the cooked lentils and cook 10 minutes. | Toss with the boiled pasta.',
  'Parecida a la boloñesa pero mucho más barata.', 'Like bolognese but much cheaper.');
R('v13', 'p', 'veg', 45, 'porotos:70 zapallo:100 papa:80 tomatetriturado:40', 'Guiso de porotos y zapallo', 'Bean and pumpkin stew',
  'Rehogá la cebolla y sumá el tomate. | Agregá el zapallo y la papa en cubos y agua; cociná 20 minutos. | Sumá los porotos cocidos y cociná 10 más.',
  'Sauté the onion and add the tomato. | Add the diced pumpkin and potato and water; cook 20 minutes. | Add the cooked beans and cook 10 more.',
  null, null);
R('v14', 'p', 'veg', 45, 'papa:200 garbanzos:60 brocoli:80', 'Papas al horno con garbanzos y brócoli', 'Oven potatoes with chickpeas and broccoli',
  'Cortá las papas y horneálas con aceite 30 minutos. | Sumá los garbanzos cocidos y el brócoli y horneá 15 minutos más.',
  'Cut the potatoes and bake with oil 30 minutes. | Add the cooked chickpeas and broccoli and bake 15 more minutes.',
  null, null);
R('v15', 'p', 'veg', 30, 'arroz:70 zanahoria:40 repollo:50 brocoli:50 mani:15 aceite:8', 'Wok de verduras con arroz y maní', 'Vegetable wok with rice and peanuts',
  'Cociná el arroz. | Salteá las verduras en tiras en el aceite bien caliente. | Servilas sobre el arroz con el maní picado y salsa de soja.',
  'Cook the rice. | Stir-fry the sliced vegetables in very hot oil. | Serve over the rice with chopped peanuts and soy sauce.',
  null, null);
R('v16', 'p', 'veg', 45, 'morron:150 arroz:40 lentejas:40 tomatetriturado:40', 'Morrones rellenos de arroz y lentejas', 'Peppers stuffed with rice and lentils',
  'Mezclá el arroz y las lentejas cocidos con la salsa de tomate. | Rellená los morrones. | Horneá tapados 30 minutos.',
  'Mix the cooked rice and lentils with the tomato sauce. | Stuff the peppers. | Bake covered 30 minutes.',
  null, null);
R('v17', 'p', 'veg', 45, 'zapallo:200 garbanzos:70 cebolla:30', 'Zapallo al horno con garbanzos', 'Roast pumpkin with chickpeas',
  'Cortá el zapallo en gajos y horneálo con aceite 30 minutos. | Sumá los garbanzos cocidos con cebolla y horneá 10 minutos más.',
  'Cut the pumpkin into wedges and roast with oil 30 minutes. | Add the cooked chickpeas with onion and roast 10 more minutes.',
  null, null);
R('v18', 'p', 'veg blando', 35, 'zapallo:150 zanahoria:50 papa:50', 'Sopa crema de zapallo sin lácteos', 'Dairy-free pumpkin cream soup',
  'Herví el zapallo, la zanahoria y la papa hasta que estén blandos. | Procesá con parte del caldo. | Condimentá con sal, nuez moscada y un chorrito de aceite.',
  'Boil the pumpkin, carrot and potato until soft. | Blend with some of the broth. | Season with salt, nutmeg and a drizzle of oil.',
  null, null);
R('v19', 'p', 'veg', 30, 'arroz:70 porotos:60 tomate:80 morron:30', 'Arroz con porotos y tomate', 'Rice with beans and tomato',
  'Cociná el arroz. | Rehogá el morrón y el tomate y sumá los porotos cocidos. | Mezclá todo y servilo caliente.',
  'Cook the rice. | Sauté the pepper and tomato and add the cooked beans. | Mix and serve hot.',
  null, null);
R('v20', 'p', 'veg', 40, 'lentejas:70 papa:150 zanahoria:40 zapallo:60', 'Estofado de lentejas con papas', 'Lentil and potato stew',
  'Rehogá la cebolla y sumá la zanahoria, el zapallo y la papa en cubos. | Agregá las lentejas cocidas y agua. | Cociná 20 minutos hasta que espese.',
  'Sauté the onion and add the diced carrot, pumpkin and potato. | Add the cooked lentils and water. | Cook 20 minutes until thick.',
  null, null);
