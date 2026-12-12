/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Recetas parte 5: más platos argentinos (tag ar) e internacionales (tag int), baratos y variados.

R('a1', 'd', 'ar veg rapido', 8, 'leche:200 pan:60 dulceleche:30', 'Tostadas con dulce de leche y leche', 'Toast with dulce de leche and milk',
  'Calentá la leche. | Tostá el pan. | Untalo con el dulce de leche y tomalo con la leche.',
  'Warm the milk. | Toast the bread. | Spread it with dulce de leche and have it with the milk.',
  null, null);
R('a2', 'd', 'ar veg', 30, 'harina:100 aceite:15 azucar:5', 'Tortas fritas', 'Argentine fried dough (tortas fritas)',
  'Mezclá la harina con una pizca de sal y agua tibia hasta formar una masa blanda; dejala descansar 15 minutos. | Estirala y cortá círculos con un agujerito en el centro. | Freílos en aceite caliente hasta que se doren de los dos lados y espolvoreá con azúcar.',
  'Mix the flour with a pinch of salt and warm water into a soft dough; rest 15 minutes. | Roll it out and cut circles with a small hole in the middle. | Fry in hot oil until golden on both sides and sprinkle with sugar.',
  'Clásicas de los días de lluvia, con mate.', 'A classic for rainy days, with mate.');
R('a3', 'd', 'ar veg rapido', 5, 'pan:60 queso:40 mermelada:25', 'Pan con queso y dulce (estilo vigilante)', 'Bread with cheese and fruit paste (vigilante style)',
  'Cortá el pan. | Poné una feta de queso. | Sumá el dulce de batata, membrillo o la mermelada y cerrá.',
  'Slice the bread. | Add a slice of cheese. | Add sweet-potato or quince paste, or jam, and close.',
  null, null);
R('a4', 'd', 'ar veg', 20, 'harina:50 huevo:50 leche:100 dulceleche:30 aceite:5', 'Panqueques con dulce de leche', 'Crepes with dulce de leche',
  'Batí la harina con el huevo y la leche hasta que no queden grumos. | Cociná en sartén aceitada una capa finita por lado. | Rellenalos con dulce de leche y enrollalos.',
  'Whisk the flour with the egg and milk until smooth. | Cook a thin layer per side in an oiled pan. | Fill with dulce de leche and roll up.',
  null, null);
R('a5', 'd', 'ar veg blando', 45, 'arroz:40 leche:250 azucar:20 limon:5', 'Arroz con leche', 'Rice pudding',
  'Herví el arroz 10 minutos en agua y escurrilo. | Cocinalo con la leche, el azúcar y cáscara de limón a fuego bajo 25 minutos, revolviendo. | Servilo tibio o frío con canela.',
  'Boil the rice 10 minutes in water and drain. | Cook it with the milk, sugar and lemon peel over low heat for 25 minutes, stirring. | Serve warm or cold with cinnamon.',
  'Rinde y es muy barato.', 'Goes a long way and is very cheap.');
R('a6', 'd', 'ar veg blando', 45, 'pan:80 leche:200 huevo:50 azucar:25', 'Budín de pan', 'Bread pudding',
  'Remojá el pan en la leche tibia. | Mezclá con el huevo y el azúcar. | Horneá en molde acaramelado a 180 °C unos 35 minutos.',
  'Soak the bread in warm milk. | Mix with the egg and sugar. | Bake in a caramelised mold at 180 °C (350 °F) about 35 minutes.',
  'Ideal para aprovechar pan viejo.', 'Great for using up stale bread.');
R('a7', 'd', 'ar veg blando', 50, 'huevo:100 leche:200 azucar:40', 'Flan casero', 'Homemade flan',
  'Hacé un caramelo con parte del azúcar y cubrí el molde. | Batí los huevos con la leche y el resto del azúcar y volcá en el molde. | Cociná a baño María en el horno 40 minutos y dejá enfriar.',
  'Make a caramel with part of the sugar and coat the mold. | Beat the eggs with the milk and remaining sugar and pour in. | Bake in a water bath 40 minutes and let cool.',
  null, null);
R('a8', 'd', 'int veg rapido', 10, 'pan:60 palta:70 huevo:50', 'Tostadas con palta y huevo', 'Avocado and egg toast',
  'Tostá el pan. | Pisá la palta con unas gotas de limón y sal y untala. | Sumá el huevo cocido o frito arriba.',
  'Toast the bread. | Mash the avocado with a few drops of lemon and salt and spread it. | Top with a boiled or fried egg.',
  null, null);
R('a9', 'd', 'int veg rapido', 15, 'pan:80 huevo:50 leche:60 azucar:10 manteca:5', 'Tostadas francesas', 'French toast',
  'Batí el huevo con la leche y el azúcar. | Pasá las rodajas de pan por la mezcla. | Doralas en sartén con manteca 2 minutos por lado.',
  'Beat the egg with the milk and sugar. | Dip the bread slices in the mixture. | Brown in a buttered pan 2 minutes per side.',
  null, null);
R('a10', 'p', 'ar', 50, 'carne:150 pan:25 huevo:25 jamon:20 queso:40 tomatetriturado:40 papa:200 aceite:10', 'Milanesa a la napolitana con papas al horno', 'Neapolitan-style beef milanesa with oven potatoes',
  'Pasá la carne por huevo batido y pan rallado y horneala 20 minutos a 200 °C. | Cubrí cada milanesa con salsa de tomate, jamón y queso y gratiná 8 minutos. | Acompañá con papas en bastones horneadas con aceite.',
  'Dip the beef in beaten egg and breadcrumbs and bake 20 minutes at 200 °C (390 °F). | Top each with tomato sauce, ham and cheese and broil 8 minutes. | Serve with oven-baked potato wedges.',
  'El horno ahorra mucho aceite.', 'The oven saves a lot of oil.');
R('a11', 'p', 'ar', 45, 'carne:150 pan:25 huevo:25 papa:200 leche:40 manteca:5 aceite:8', 'Milanesas de carne con puré', 'Beef milanesas with mashed potatoes',
  'Pasá la carne por huevo y pan rallado. | Horneala o freíla hasta que dore. | Hacé el puré con las papas hervidas, la leche y la manteca.',
  'Dip the beef in egg and breadcrumbs. | Bake or fry until golden. | Make mash with boiled potatoes, milk and butter.',
  null, null);
R('a12', 'p', 'ar', 45, 'carne:150 tomate:100 morron:40 cebolla:40 papa:200 aceite:8', 'Bife a la criolla con papas', 'Criolla-style beef with potatoes',
  'Sellá los bifes en una sartén caliente y reservá. | En la misma sartén rehogá la cebolla, el morrón y el tomate 10 minutos. | Volvé la carne a la salsa 5 minutos y servila con papas hervidas.',
  'Sear the steaks in a hot pan and set aside. | In the same pan sauté onion, pepper and tomato 10 minutes. | Return the beef to the sauce 5 minutes and serve with boiled potatoes.',
  null, null);
R('a13', 'p', 'ar', 60, 'carne:250 lechuga:60 tomate:80 cebolla:20 aceite:5', 'Asadito con ensalada mixta', 'Argentine barbecue with mixed salad',
  'Salá la carne y cocinala a la parrilla a fuego medio hasta el punto que te guste. | Dejala descansar 5 minutos antes de cortar. | Armá la ensalada con lechuga, tomate y cebolla.',
  'Salt the meat and grill over medium heat to your liking. | Rest it 5 minutes before cutting. | Make a salad with lettuce, tomato and onion.',
  'Si es el plato del domingo, compartilo: rinde para varios.', 'A Sunday dish: share it, it feeds several.');
R('a14', 'p', 'ar', 60, 'pollo:200 lechuga:60 tomate:80 limon:10', 'Pollo a la parrilla con ensalada mixta', 'Grilled chicken with mixed salad',
  'Condimentá el pollo con sal, limón y orégano. | Cocinalo a la parrilla o al horno hasta que no quede rosado. | Servilo con la ensalada de lechuga y tomate.',
  'Season the chicken with salt, lemon and oregano. | Grill or bake until no pink remains. | Serve with a lettuce and tomato salad.',
  null, null);
R('a15', 'p', 'ar', 70, 'cerdo:200 papa:150 batata:100', 'Pechito de cerdo al horno con papas y batatas', 'Roast pork ribs with potatoes and sweet potatoes',
  'Condimentá el cerdo con sal, ajo y pimentón. | Ponelo en una fuente con las papas y batatas en trozos. | Horneá a 180 °C 1 hora, dándolo vuelta a mitad de cocción.',
  'Season the pork with salt, garlic and paprika. | Place in a dish with chunks of potato and sweet potato. | Bake at 180 °C (350 °F) for 1 hour, turning halfway.',
  null, null);
R('a16', 'p', 'ar', 45, 'arroz:60 carne:100 zanahoria:40 tomatetriturado:50 morron:30 cebolla:30 aceite:8', 'Guiso de arroz con carne', 'Rice and beef stew',
  'Rehogá la cebolla, el morrón y la carne en cubos. | Sumá la zanahoria, el tomate y agua. | Cuando hierva agregá el arroz y cociná 20 minutos.',
  'Sauté the onion, pepper and diced beef. | Add the carrot, tomato and water. | When it boils add the rice and cook 20 minutes.',
  'Un plato de olla que rinde mucho.', 'A one-pot dish that goes a long way.');
R('a17', 'p', 'ar', 50, 'tapas:90 pollo:80 cebolla:30 morron:20 huevo:25 aceite:5', 'Empanadas de pollo al horno', 'Baked chicken empanadas',
  'Herví el pollo, desmenuzalo y mezclalo con cebolla y morrón rehogados y el huevo duro picado. | Rellená las tapas y cerralas con el repulgue. | Horneá a 200 °C 20 minutos.',
  'Boil the chicken, shred it and mix with sautéed onion and pepper and chopped hard-boiled egg. | Fill the dough discs and seal them. | Bake at 200 °C (390 °F) 20 minutes.',
  'Al horno rinden igual y gastás menos aceite.', 'Baked they are just as good and use less oil.');
R('a18', 'p', 'ar veg', 45, 'tapas:90 choclo:80 cebolla:30 queso:30 leche:30', 'Empanadas de humita', 'Humita (sweetcorn) empanadas',
  'Rehogá la cebolla, sumá el choclo y la leche y cociná hasta espesar. | Agregá el queso y dejá enfriar. | Rellená las tapas, cerralas y horneá 20 minutos a 200 °C.',
  'Sauté the onion, add the corn and milk and cook until thick. | Add the cheese and let cool. | Fill the dough discs, seal and bake 20 minutes at 200 °C (390 °F).',
  null, null);
R('a19', 'p', 'ar veg', 45, 'tapas:90 acelga:80 queso:30 cebolla:20', 'Empanadas de verdura y queso', 'Spinach-chard and cheese empanadas',
  'Herví la acelga, escurrila bien y picala. | Mezclala con la cebolla rehogada y el queso. | Rellená las tapas, cerralas y horneá 20 minutos a 200 °C.',
  'Boil the chard, drain well and chop. | Mix with sautéed onion and the cheese. | Fill the dough discs, seal and bake 20 minutes at 200 °C (390 °F).',
  null, null);
R('a20', 'p', 'ar veg', 45, 'tapas:90 queso:60 cebolla:30', 'Empanadas de queso y cebolla', 'Cheese and onion empanadas',
  'Rehogá la cebolla bien picada. | Mezclala con el queso en cubitos. | Rellená las tapas, cerralas y horneá 20 minutos a 200 °C.',
  'Sauté the finely chopped onion. | Mix with diced cheese. | Fill the dough discs, seal and bake 20 minutes at 200 °C (390 °F).',
  null, null);
R('a21', 'p', 'ar veg', 60, 'harina:120 levadura:4 cebolla:100 queso:100 aceite:10', 'Pizza fugazzeta', 'Fugazzeta (onion and cheese pizza)',
  'Amasá la harina con levadura, agua tibia y sal; dejá levar 45 minutos. | Estirala en una asadera aceitada y cubrila con mucha cebolla en rodajas finas. | Agregá el queso y horneá a 220 °C 20 minutos.',
  'Knead the flour with yeast, warm water and salt; let rise 45 minutes. | Stretch it in an oiled tray and top with lots of thinly sliced onion. | Add the cheese and bake at 220 °C (430 °F) 20 minutes.',
  'Una de las más baratas: casi todo es harina y cebolla.', 'One of the cheapest: it is mostly flour and onion.');
R('a22', 'p', 'ar', 50, 'tapas:80 jamon:40 queso:60 huevo:50 leche:50', 'Tarta de jamón y queso', 'Ham and cheese pie',
  'Forrá una tartera con una tapa. | Mezclá el jamón picado, el queso, el huevo y la leche. | Volcá el relleno, tapá con la otra tapa y horneá 30 minutos a 190 °C.',
  'Line a pie dish with one dough sheet. | Mix chopped ham, cheese, egg and milk. | Pour in, cover with the other sheet and bake 30 minutes at 190 °C (375 °F).',
  null, null);
R('a23', 'p', 'ar veg', 55, 'polenta:80 queso:60 huevo:50 leche:100 cebolla:40 manteca:10', 'Sopa paraguaya', 'Sopa paraguaya (cornbread)',
  'Rehogá la cebolla en la manteca. | Mezclala con la polenta, el queso, el huevo y la leche hasta formar una masa. | Horneá en molde 40 minutos a 180 °C.',
  'Sauté the onion in the butter. | Mix with the cornmeal, cheese, egg and milk into a batter. | Bake in a pan 40 minutes at 180 °C (350 °F).',
  'Pese al nombre es un pan de maíz, se come sólido.', 'Despite the name, it is a solid cornbread.');
R('a24', 'p', 'ar blando', 40, 'pollo:100 fideos:40 zanahoria:40 papa:80 cebolla:20', 'Caldo de pollo con fideos', 'Chicken noodle soup',
  'Herví el pollo con la cebolla y la zanahoria 20 minutos. | Sacá el pollo, desmenuzalo y volvelo al caldo. | Sumá la papa en cubos y los fideos y cociná 10 minutos.',
  'Boil the chicken with the onion and carrot 20 minutes. | Remove the chicken, shred it and return it to the broth. | Add diced potato and noodles and cook 10 minutes.',
  'Ideal cuando estás resfriado.', 'Ideal when you have a cold.');
R('a25', 'p', 'ar', 75, 'carne:180 papa:200 cebolla:30 zanahoria:40', 'Peceto al horno con papas', 'Roast beef with potatoes',
  'Condimentá el peceto con sal, ajo y orégano. | Ponelo en una fuente con las papas, la cebolla y la zanahoria. | Horneá a 180 °C 1 hora y cortalo en rodajas finas.',
  'Season the beef with salt, garlic and oregano. | Place in a dish with potatoes, onion and carrot. | Bake at 180 °C (350 °F) for 1 hour and slice thinly.',
  null, null);
R('a26', 'p', 'ar', 45, 'pollo:150 cebolla:50 crema:30 arroz:60', 'Pollo al verdeo con arroz', 'Chicken with spring onion cream sauce and rice',
  'Dorá el pollo en trozos. | Sumá la cebolla de verdeo en rodajas y cociná 15 minutos tapado. | Terminá con la crema y servilo con arroz blanco.',
  'Brown the chicken pieces. | Add sliced spring onion and cook covered 15 minutes. | Finish with cream and serve with white rice.',
  null, null);
R('a27', 'p', 'ar', 50, 'pollo:150 pan:25 huevo:25 jamon:20 queso:40 tomatetriturado:40 papa:150', 'Milanesa de pollo a la napolitana', 'Neapolitan-style chicken milanesa',
  'Empaná la suprema con huevo y pan rallado y horneala 20 minutos. | Cubrila con salsa de tomate, jamón y queso. | Gratiná 8 minutos y servila con papas al horno.',
  'Bread the chicken breast with egg and breadcrumbs and bake 20 minutes. | Top with tomato sauce, ham and cheese. | Broil 8 minutes and serve with oven potatoes.',
  null, null);
R('a28', 'p', 'ar rapido', 20, 'carne:100 pan:80 lechuga:20 tomate:30 huevo:50 queso:20 jamon:15', 'Lomito completo casero', 'Homemade steak sandwich (lomito completo)',
  'Cociná la carne en lonjas finas en la plancha. | Hacé un huevo frito. | Armá el pan con carne, jamón, queso, huevo, lechuga y tomate.',
  'Cook the beef in thin slices on a griddle. | Fry an egg. | Build the sandwich with beef, ham, cheese, egg, lettuce and tomato.',
  null, null);
R('i1', 'p', 'int rapido', 20, 'fideos:90 huevo:50 jamon:40 queso:30', 'Pasta a la carbonara casera', 'Homemade pasta carbonara',
  'Herví los fideos. | Dorá el jamón en cubitos. | Mezclá fuera del fuego los fideos con el huevo batido, el queso y el jamón; el calor cocina el huevo.',
  'Boil the pasta. | Brown the diced ham. | Off the heat, mix the pasta with beaten egg, cheese and ham; the heat cooks the egg.',
  'Sin crema: queda cremosa por el huevo.', 'No cream needed: the egg makes it creamy.');
R('i2', 'p', 'int', 50, 'carne:100 porotos:50 tomatetriturado:60 morron:40 cebolla:30 arroz:60', 'Chili con carne y arroz', 'Chili con carne with rice',
  'Rehogá la cebolla, el morrón y la carne picada. | Sumá el tomate, los porotos cocidos, pimentón y ají molido. | Cociná 25 minutos y servilo con arroz.',
  'Sauté the onion, pepper and minced beef. | Add the tomato, cooked beans, paprika and chili flakes. | Cook 25 minutes and serve with rice.',
  null, null);
R('i3', 'p', 'int', 25, 'arroz:80 huevo:50 zanahoria:40 arvejas:30 pollo:60 aceite:8', 'Arroz frito estilo chino', 'Chinese-style fried rice',
  'Usá arroz cocido del día anterior. | Salteá el pollo, la zanahoria rallada y las arvejas en el aceite. | Sumá el arroz y el huevo revuelto y condimentá con salsa de soja.',
  'Use rice cooked the day before. | Stir-fry the chicken, grated carrot and peas in the oil. | Add the rice and scrambled egg and season with soy sauce.',
  'El arroz frío del día anterior queda mucho mejor.', 'Cold leftover rice works much better.');
R('i4', 'p', 'int veg', 35, 'garbanzos:80 tomatetriturado:60 cebolla:30 arroz:60', 'Curry de garbanzos con arroz', 'Chickpea curry with rice',
  'Rehogá la cebolla con curry en polvo. | Sumá el tomate y los garbanzos cocidos y cociná 15 minutos. | Servilo sobre arroz.',
  'Sauté the onion with curry powder. | Add the tomato and cooked chickpeas and cook 15 minutes. | Serve over rice.',
  'Plato completo y muy barato.', 'A complete and very cheap dish.');
R('i5', 'p', 'int veg blando', 40, 'lentejas:70 tomate:60 cebolla:30 arroz:50', 'Dal de lentejas con arroz', 'Lentil dal with rice',
  'Cociná las lentejas hasta que estén bien blandas. | Rehogá cebolla y tomate con comino y cúrcuma y mezclalos con las lentejas. | Servilo con arroz.',
  'Cook the lentils until very soft. | Sauté onion and tomato with cumin and turmeric and mix into the lentils. | Serve with rice.',
  null, null);
R('i6', 'p', 'int veg rapido', 25, 'huevo:100 tomate:150 morron:50 pan:50', 'Shakshuka (huevos en salsa de tomate)', 'Shakshuka (eggs in tomato sauce)',
  'Rehogá la cebolla y el morrón y sumá el tomate picado; cociná 10 minutos. | Hacé huecos en la salsa y poné los huevos. | Tapá 5 minutos y servilo con pan.',
  'Sauté the onion and pepper and add the chopped tomato; cook 10 minutes. | Make wells in the sauce and add the eggs. | Cover 5 minutes and serve with bread.',
  null, null);
R('i7', 'p', 'int', 60, 'berenjena:150 papa:100 carne:80 tomatetriturado:50 queso:30', 'Moussaka sencilla', 'Easy moussaka',
  'Cortá la berenjena y la papa en rodajas y doralas al horno. | Hacé una salsa con la carne picada y el tomate. | Armá capas, cubrí con queso y gratiná 20 minutos.',
  'Slice the eggplant and potato and brown in the oven. | Make a sauce with the minced beef and tomato. | Layer, top with cheese and bake 20 minutes.',
  null, null);
R('i8', 'p', 'int veg', 40, 'berenjena:100 zapallito:100 tomate:100 morron:40 huevo:50', 'Ratatouille con huevo', 'Ratatouille with egg',
  'Cortá todas las verduras en cubos. | Cocinalas en una olla con aceite y ajo 25 minutos. | Servilo con un huevo poché o frito.',
  'Dice all the vegetables. | Cook in a pot with oil and garlic 25 minutes. | Serve with a poached or fried egg.',
  null, null);
R('i9', 'p', 'int', 55, 'fideos:80 carne:80 tomatetriturado:60 queso:50', 'Fideos gratinados al horno con carne', 'Baked pasta with beef',
  'Herví los fideos a medio punto. | Mezclalos con una salsa de carne picada y tomate. | Cubrí con queso y gratiná 20 minutos en el horno.',
  'Boil the pasta until half done. | Mix with a minced-beef tomato sauce. | Top with cheese and bake 20 minutes.',
  'Alternativa barata a la lasaña.', 'A cheap alternative to lasagna.');
R('i10', 'p', 'int', 45, 'arroz:80 pollo:80 morron:30 arvejas:30 tomatetriturado:40 cebolla:20', 'Paella sencilla de pollo', 'Simple chicken paella',
  'Dorá el pollo en trozos con cebolla y morrón. | Sumá el tomate, el arroz y las arvejas. | Cubrí con caldo o agua y cociná 20 minutos sin revolver.',
  'Brown the chicken with onion and pepper. | Add the tomato, rice and peas. | Cover with stock or water and cook 20 minutes without stirring.',
  null, null);
R('i11', 'p', 'int', 60, 'carne:120 papa:150 morron:50 cebolla:40 tomatetriturado:30', 'Goulash de carne con papas', 'Beef goulash with potatoes',
  'Rehogá la cebolla con mucho pimentón. | Sumá la carne en cubos, el morrón y el tomate. | Agregá agua y las papas y cociná a fuego bajo 45 minutos.',
  'Sauté the onion with plenty of paprika. | Add the diced beef, pepper and tomato. | Add water and the potatoes and simmer 45 minutes.',
  null, null);
R('i12', 'p', 'int veg blando', 40, 'fideos:30 porotos:40 zanahoria:40 papa:60 zapallito:50 tomatetriturado:40', 'Minestrone de verduras', 'Vegetable minestrone',
  'Rehogá las verduras en cubos. | Sumá el tomate, los porotos cocidos y agua; cociná 25 minutos. | Agregá los fideos los últimos 8 minutos.',
  'Sauté the diced vegetables. | Add the tomato, cooked beans and water; cook 25 minutes. | Add the pasta for the last 8 minutes.',
  null, null);
R('i13', 'p', 'int', 40, 'pollo:150 cebolla:30 tomatetriturado:40 yogur:50 arroz:60', 'Pollo al curry con arroz', 'Chicken curry with rice',
  'Rehogá la cebolla con curry. | Sumá el pollo en cubos y el tomate y cociná 20 minutos. | Terminá con el yogur y servilo con arroz.',
  'Sauté the onion with curry powder. | Add the diced chicken and tomato and cook 20 minutes. | Finish with yogurt and serve with rice.',
  null, null);
R('i14', 'p', 'int', 25, 'fideos:90 pollo:70 zanahoria:40 repollo:50 cebolla:20 aceite:8', 'Fideos salteados estilo oriental', 'Stir-fried noodles, Asian style',
  'Herví los fideos y escurrilos. | Salteá el pollo con las verduras en tiras en el aceite bien caliente. | Sumá los fideos y salsa de soja y salteá 2 minutos.',
  'Boil the noodles and drain. | Stir-fry the chicken with the sliced vegetables in very hot oil. | Add the noodles and soy sauce and stir-fry 2 minutes.',
  null, null);
R('i15', 'p', 'int rapido', 20, 'tapas:70 pollo:80 queso:50 morron:30', 'Quesadillas de pollo y queso', 'Chicken and cheese quesadillas',
  'Cociná el pollo en tiras con el morrón. | Rellená las tapas con el pollo y el queso. | Doralas en sartén seca 2 minutos de cada lado.',
  'Cook the chicken strips with the pepper. | Fill the dough discs with chicken and cheese. | Brown in a dry pan 2 minutes per side.',
  null, null);
R('i16', 'p', 'int veg', 40, 'garbanzos:80 harina:15 cebolla:20 pepino:60 tomate:60 yogur:30', 'Falafel al horno con ensalada', 'Baked falafel with salad',
  'Procesá los garbanzos cocidos con cebolla, ajo, comino y la harina. | Formá bolitas y horneá 25 minutos a 200 °C. | Servilos con pepino, tomate y yogur.',
  'Process the cooked chickpeas with onion, garlic, cumin and flour. | Shape into balls and bake 25 minutes at 200 °C (390 °F). | Serve with cucumber, tomato and yogurt.',
  null, null);
R('i17', 'p', 'int rapido', 25, 'fideos:90 atun:50 tomatetriturado:60 aceitunas:15', 'Pasta puttanesca con atún', 'Tuna puttanesca pasta',
  'Rehogá ajo y tomate 10 minutos. | Sumá el atún y las aceitunas picadas. | Mezclá con los fideos hervidos.',
  'Sauté garlic and tomato 10 minutes. | Add the tuna and chopped olives. | Toss with the boiled pasta.',
  null, null);
R('i18', 'p', 'int rapido', 20, 'lechuga:100 pollo:80 pan:30 queso:20 limon:10', 'Ensalada César con pollo', 'Chicken Caesar salad',
  'Cociná el pollo a la plancha y cortalo en tiras. | Hacé cubitos de pan tostado en el horno. | Mezclá con la lechuga, el queso rallado y un aderezo de limón y aceite.',
  'Grill the chicken and slice it. | Toast bread cubes in the oven. | Toss with lettuce, grated cheese and a lemon-oil dressing.',
  null, null);
R('i19', 'p', 'int veg', 40, 'cebolla:150 pan:40 queso:40 manteca:10', 'Sopa de cebolla gratinada', 'French onion soup',
  'Cociná la cebolla en rodajas con la manteca a fuego bajo 20 minutos hasta que dore. | Sumá agua o caldo y hervilo 10 minutos. | Serví con pan tostado y queso gratinado arriba.',
  'Cook the sliced onion with the butter over low heat 20 minutes until golden. | Add water or stock and boil 10 minutes. | Serve with toasted bread and melted cheese on top.',
  'Casi gratis: la cebolla es lo más barato del súper.', 'Almost free: onion is the cheapest item.');
