/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Traducción al inglés de los ingredientes y las 33 recetas originales (las recetas nuevas ya traen su inglés).
const ING_EN = {
  arroz: 'Rice', fideos: 'Pasta / noodles', polenta: 'Polenta (cornmeal)', pan: 'Bread / toast', avena: 'Oats', lentejas: 'Lentils', garbanzos: 'Chickpeas', porotos: 'Beans', arvejas: 'Peas',
  atun: 'Canned tuna', sardinas: 'Canned sardines / mackerel', pollo: 'Chicken', carne: 'Beef (minced or lean)', cerdo: 'Pork (shoulder / loin)', huevo: 'Eggs', leche: 'Milk', yogur: 'Yogurt',
  queso: 'Cheese (table or grated)', quesocremoso: 'Cream cheese / spread', ricota: 'Ricotta', manteca: 'Butter', jamon: 'Cooked ham', nueces: 'Walnuts', tomatetriturado: 'Crushed tomato / tomato purée',
  choclo: 'Sweetcorn (canned)', tomate: 'Tomato', papa: 'Potato', batata: 'Sweet potato', zanahoria: 'Carrot', zapallo: 'Pumpkin / squash', zapallito: 'Zucchini (round)', espinaca: 'Spinach',
  brocoli: 'Broccoli', lechuga: 'Lettuce', morron: 'Bell pepper', manzana: 'Apple', banana: 'Banana', aceite: 'Oil', cebolla: 'Onion', ajo: 'Garlic'
};
Object.entries(ING_EN).forEach(([k, v]) => { if (ING[k]) ING[k].ne = v; });

// id: [nombre, 'paso | paso', consejo]
const REC_EN = {
  d1: ['Creamy oats with banana and walnuts', 'Put the milk and oats in a small pot over low heat. | Stir for 5 minutes until thick and creamy. | Serve topped with sliced banana and chopped walnuts.'],
  d2: ['Toast with scrambled eggs', 'Toast the bread. | Melt the butter in a pan over medium-low heat and add the eggs beaten with a pinch of salt. | Stir gently until set but still moist. Serve on the toast.'],
  d3: ['Yogurt with oats and apple', 'Dice the apple (or grate it if that is easier to chew). | Mix it with the yogurt and oats. | Let it rest 5 minutes so the oats soften.'],
  d4: ['Toast with cream cheese and tomato', 'Toast the bread. | Spread with the cream cheese. | Add tomato slices and a drizzle of olive oil or a pinch of oregano.'],
  d5: ['Banana milk smoothie', 'Peel the banana and cut it into chunks. | Blend with the cold milk and oats until smooth. | Drink right away.'],
  d6: ['Toast with ricotta and apple', 'Toast the bread. | Spread with ricotta. | Top with thin apple slices.'],
  d7: ['Milk with ham and cheese toastie', 'Warm the milk. | Make a toastie with the bread, ham and cheese and press it in a pan or toaster until the cheese melts. | Serve together.'],
  p1: ['Lentil stew', 'Soak the lentils 1–2 hours if you can (they cook faster and digest better) and rinse them. | In a pot, sauté the chopped onion and garlic in the oil. | Add the diced carrot and potato, the tomato and the lentils. Cover with water. | Cook covered on low heat 30–40 minutes until tender. Add water if needed and salt at the end.',
    'Lentils provide iron. Pair them with some vitamin C (a citrus fruit or tomato) to absorb it better.'],
  p2: ['Chicken and rice', 'Cut the chicken into pieces and brown in the oil. Remove. | In the same pot, sauté the chopped onion and pepper. Add the tomato. | Add the rice, stir 1 minute and return the chicken. | Cover with hot water (twice the volume of rice), add salt and cook covered on low heat 20 minutes. Halfway through, add the peas. | The chicken must be fully cooked inside, with no pink parts.'],
  p3: ['Noodles with tomato sauce and cheese', 'Boil the pasta in plenty of salted water for the time on the package. | Meanwhile, sauté the chopped onion in the oil and add the tomato. Cook 10 minutes. | Drain the pasta, mix with the sauce and finish with the cheese.'],
  p4: ['Spanish potato omelette', 'Cut the potatoes into thin slices and the onion into strips. | Cook slowly in the oil, covered, until tender (15 minutes). | Drain the excess oil and mix with the beaten eggs and salt. | Pour into the pan and cook on low heat 4–5 minutes per side, flipping with a plate.'],
  p5: ['Baked chicken cutlets with mash', 'Flatten the chicken into thin fillets. Dip in beaten egg with salt, then in breadcrumbs. | Place on a tray with a little oil, hot oven for 25 minutes, flipping halfway. | Boil the peeled, cut potatoes until tender and mash with the warm milk and butter.'],
  p6: ['Shepherd’s pie (pastel de papa)', 'Boil the potatoes, mash with the milk and butter and add salt. | Sauté the onion in the oil, add the minced beef and cook until well done. Season. | Put the meat in a dish and cover with the mash. | Broil in a hot oven 15 minutes until golden.'],
  p7: ['Polenta with sauce and cheese', 'Boil 3 cups of water with salt and pour in the polenta in a thin stream, stirring to avoid lumps. | Cook on low heat 5–10 minutes (or as the package says), stirring. | Separately sauté the onion, add the tomato and cook 10 minutes. | Serve the polenta with the sauce and cheese.'],
  p8: ['Tuna, egg and potato salad', 'Boil the potatoes in their skins until tender and the eggs for 10 minutes. Peel and cut them. | Build the salad with the lettuce and tomato. | Add the potatoes, eggs and drained tuna. Dress with oil, lemon and salt.'],
  p9: ['Cream of pumpkin soup', 'Sauté the onion in the butter. | Add the diced pumpkin and potato and cover with water. Cook 20 minutes until soft. | Blend or mash until creamy, add the milk and heat without boiling hard. Salt to taste.'],
  p10: ['Spinach and cheese omelette', 'Wash the spinach and boil 3 minutes. Drain well and chop. | Sauté the onion in the pan with the oil. | Mix the spinach with the beaten eggs, diced cheese and salt. Pour into the pan. | Cook on low heat, covered, about 5 minutes per side.'],
  p11: ['Pasta with tuna and tomato', 'Boil the pasta in salted water. | Sauté the onion, add the tomato and cook 8 minutes. | Add the drained tuna and heat 2 minutes. | Toss with the drained pasta.'],
  p12: ['Beef stew with potatoes and carrots', 'Cut the beef into cubes and sear in the hot oil. | Add the chopped onion and the tomato, and cover with water. | Cook covered on low heat 40 minutes. | Add the diced potato and carrot and cook 20 more minutes, until the beef is tender.',
    'Slow cooking makes the beef very tender, ideal if chewing is difficult.'],
  p13: ['Chickpeas with spinach', 'Soak the chickpeas overnight and boil 1 hour until tender (with canned chickpeas, use about 200 g drained). | Sauté the onion and garlic, add the tomato. | Add the chickpeas and washed spinach and cook 10 minutes until the spinach softens.'],
  p14: ['Roast chicken with sweet potatoes', 'Cut the sweet potatoes into wedges and the onion into strips. Place in a roasting pan with the oil and salt. | Add the seasoned chicken. | Medium-hot oven 40–45 minutes, turning halfway. The chicken must be fully cooked, with no pink parts.'],
  p15: ['Stuffed zucchini', 'Boil the whole zucchini 8 minutes, halve them and scoop out the middle with a spoon. | Sauté the onion, minced beef and zucchini pulp. Add the tomato and season. | Fill the zucchini, top with cheese and broil 15 minutes.'],
  p16: ['Sardines with mash and salad', 'Boil the peeled potatoes until soft and mash with the warm milk and butter. | Make a lettuce and tomato salad. | Serve the drained sardines next to the mash. A squeeze of lemon goes very well.',
    'Sardines (with soft bones) provide calcium, vitamin D and B12: great for bones.'],
  p17: ['Ham and cheese omelette with salad', 'Beat the eggs with a pinch of salt. | Pour into an oiled pan over medium-low heat. | When it starts to set, add the ham and cheese, fold and leave 1 more minute. | Serve with lettuce and tomato salad.'],
  p18: ['Creamy rice with spinach and cheese', 'Sauté the onion in the oil, add the rice and stir 1 minute. | Cover with hot water and cook 15 minutes on low heat. | Add the washed, chopped spinach, the milk and the cheese. Cook 5 more minutes, stirring until creamy.'],
  p19: ['Pork with sweet potatoes and peppers', 'Cut the pork into thick steaks and season. | Cut the sweet potato and pepper into chunks and put in a roasting pan with the oil. | Medium-hot oven 35 minutes, adding the meat for the last 20. The pork must be fully cooked inside.'],
  p20: ['Beans with rice', 'Soak the beans overnight and boil 45 minutes until tender. | Sauté the onion and pepper, add the tomato. | Add the beans with a little of their broth and the rice. Cook covered 18 minutes until the rice is done.'],
  p21: ['Pasta with broccoli and cheese', 'Boil the broccoli florets 5 minutes in the same water you will use for the pasta, and remove. | Cook the pasta in that water. | Sauté the garlic in the oil, add the broccoli mashed with a fork and mix with the pasta and cheese.'],
  p22: ['Meatballs with rice', 'Mix the beef with the egg, breadcrumbs, grated onion and salt. Roll into balls. | Sauté a little onion in the oil, add the tomato and the meatballs. | Cook covered on low heat 25 minutes. | Boil the rice separately and serve with the meatballs in their sauce.'],
  p23: ['Warm lentil and egg salad', 'Boil the lentils 25 minutes until tender but whole. Drain. | Grate the carrot and chop the tomato and onion. | Mix everything with the warm lentils, the chopped hard-boiled egg, oil, lemon and salt.'],
  p24: ['Scrambled zucchini and eggs', 'Dice the zucchini and slice the onion thin. | Sauté both in the oil until tender (8 minutes). | Add the beaten eggs and cheese and stir until set.'],
  p25: ['Vegetable soup with noodles', 'Cut all the vegetables into small cubes and sauté the onion in the oil. | Add the rest of the vegetables and cover with water. Cook 20 minutes. | Add the pasta and cook 8 more minutes. Serve with a little grated cheese.'],
  p26: ['Chicken with rice and steamed broccoli', 'Cook the chicken fillets on a grill pan with the oil, well done on both sides. | Boil the rice. | Steam the broccoli 6 minutes until tender. | Serve together with a squeeze of lemon.']
};
RECETAS.forEach(r => { const e = REC_EN[r.id]; if (e) { r.ne = e[0]; r.pasosEn = e[1].split(' | '); r.tipEn = e[2] || null; } });

// Platos livianos: se suma pan para que alcancen como comida principal (si no, quedarían con muy pocas calorías).
{ const g = { p9: 50, p55: 50, p60: 50, p61: 40, p62: 50, p63: 50, p64: 60, p65: 40, p68: 40, p69: 50, p82: 50, p116: 50, p126: 40 };
  RECETAS.forEach(r => { if (g[r.id]) { r.ing.push(['pan', g[r.id]]); r.pasos.push('Acompañá con pan.'); r.pasosEn.push('Serve with bread.'); } }); }
