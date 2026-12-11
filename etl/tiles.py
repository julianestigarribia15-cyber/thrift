"""Corta los precios SEPA en celdas geograficas (archivos estaticos) + indice de ciudades.
Uso: python tiles.py <out_del_etl> <destino> [fotos.json]
Salida: products.json, meta.json, cities.json, t/<cx>_<cy>.json
Tienda en tile: [cadena,nombre,tipo,dir,lat,lng,localidad,provincia,rubro]
"""
import json, sys, os, math, collections, datetime
src, dst = sys.argv[1], sys.argv[2]
fotos = json.load(open(sys.argv[3])) if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else {}
CELL = 0.04
import re
from limpieza import limpiar_nombre, titulo as tit, base, base_nombre
def fx(x):  # algunos comercios informan con acentos ya rotos (U+FFFD): reparar los casos obvios
    if '\ufffd' not in x: return x
    x = re.sub('(?<=[A-Z])\ufffdN\\b', '\u00d3N', x); x = re.sub('(?<=[a-z])\ufffdn\\b', '\u00f3n', x)
    x = re.sub('(?<=[A-Z])\ufffdA\\b', '\u00cdA', x); x = re.sub('(?<=[a-z])\ufffda\\b', '\u00eda', x)
    return x
os.makedirs(dst + '/t', exist_ok=True)
for f in os.listdir(dst + '/t'):
    os.remove(f'{dst}/t/{f}')
S = json.load(open(src + '/stores.json', encoding='utf-8'))
for s in S:
    s[1], s[3], s[6] = fx(s[1]), fx(s[3]), fx(s[6])
P = json.load(open(src + '/products.json', encoding='utf-8'))
for p in P:
    p[1], p[2] = tit(limpiar_nombre(fx(p[1]))), tit(limpiar_nombre(fx(p[2])))
    p.append(base_nombre(p[1]) or base(p[3], p[4]))
PR = json.load(open(src + '/prices.json', encoding='utf-8'))

cell = lambda lat, lng: (math.floor(lat / CELL), math.floor(lng / CELL))
tiles = collections.defaultdict(lambda: {'s': [], 'p': {}, 'm': {}, 'l': ['']})
for i, s in enumerate(S):
    t = tiles[cell(s[4], s[5])]
    t['m'][i] = len(t['s'])
    t['s'].append(s)
for pi, d in PR.items():
    for si, (l, p, ley) in d.items():
        si = int(si)
        t = tiles[cell(S[si][4], S[si][5])]
        ley = ley[:40]
        if ley not in t['l']: t['l'].append(ley)
        t['p'].setdefault(pi, []).append([t['m'][si], round(l), round(p) if p else 0, t['l'].index(ley)])
tot = 0
for (cx, cy), t in tiles.items():
    b = json.dumps({'s': t['s'], 'p': t['p'], 'l': t['l']}, ensure_ascii=False, separators=(',', ':'))
    open(f'{dst}/t/{cx}_{cy}.json', 'w', encoding='utf-8').write(b)
    tot += len(b)

# productos: [ean, desc, marca, cant, unidad, foto]
json.dump([p[:5] + [fotos.get(p[0], ''), p[5]] for p in P], open(dst + '/products.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# ciudades: [localidad, provincia, lat, lng, nTiendas]
import unicodedata
PROVN = {'AR-C': 'caba', 'AR-B': 'buenos aires', 'AR-A': 'salta', 'AR-D': 'san luis', 'AR-E': 'entre rios', 'AR-F': 'la rioja', 'AR-G': 'santiago del estero', 'AR-H': 'chaco', 'AR-J': 'san juan', 'AR-K': 'catamarca', 'AR-L': 'la pampa', 'AR-M': 'mendoza', 'AR-N': 'misiones', 'AR-P': 'formosa', 'AR-Q': 'neuquen', 'AR-R': 'rio negro', 'AR-S': 'santa fe', 'AR-T': 'tucuman', 'AR-U': 'chubut', 'AR-V': 'tierra del fuego', 'AR-W': 'corrientes', 'AR-X': 'cordoba', 'AR-Y': 'jujuy', 'AR-Z': 'santa cruz'}
sin = lambda x: ''.join(ch for ch in unicodedata.normalize('NFD', x) if unicodedata.category(ch) != 'Mn').lower().strip()
c = collections.defaultdict(lambda: [0, 0, 0, ''])
for s in S:
    nombre = s[6].strip()
    n = sin(nombre)
    if not n or n == PROVN.get(s[7]) and s[7] != 'AR-C':
        continue
    if s[7] == 'AR-C' or n in ('capital federal', 'ciudad autonoma de buenos aires', 'caba', 'ciudad de buenos aires'):
        nombre, k = 'Ciudad de Buenos Aires', ('caba', 'AR-C')
        s = list(s); s[4], s[5] = -34.6037, -58.4000
    else:
        k = (n, s[7])
    c[k][0] += s[4]; c[k][1] += s[5]; c[k][2] += 1
    if not c[k][3] or nombre.title() == nombre or c[k][3].isupper():
        c[k][3] = nombre.title() if nombre.isupper() else nombre
cities = sorted([[v[3].title() if v[3].isupper() else v[3], k[1], round(v[0] / v[2], 4), round(v[1] / v[2], 4), v[2]] for k, v in c.items()], key=lambda x: -x[4])
json.dump(cities, open(dst + '/cities.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump({'cell': CELL, 'fecha': datetime.date.today().isoformat(), 'tiles': len(tiles)}, open(dst + '/meta.json', 'w'))
print('tiles', len(tiles), 'MB', round(tot / 1e6, 1), 'max KB', max(os.path.getsize(f'{dst}/t/{f}') for f in os.listdir(dst + '/t')) // 1024, 'ciudades', len(cities))
