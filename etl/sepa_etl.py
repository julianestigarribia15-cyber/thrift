"""ETL SEPA -> JSON compacto para Thrift.
Uso: python sepa_etl.py <sepa_dia.zip> <carpeta_salida> [N_productos]
Lee el ZIP diario de datos.produccion.gob.ar (zip de zips), sin descomprimir a disco.
Pasada 1: sucursales + conteo de tiendas por EAN. Pasada 2: precios de los N EAN mas comunes.
"""
import sys, io, csv, json, zipfile, re, collections, os

csv.field_size_limit(10**7)
src, out = sys.argv[1], sys.argv[2]
N = int(sys.argv[3]) if len(sys.argv) > 3 else 2500
os.makedirs(out, exist_ok=True)

def rows(zf, name):
    def dec(f):  # los archivos mezclan utf-8 y cp1252 segun el comercio: decodificar linea por linea
        first = True
        for raw in f:
            try:
                s = raw.decode('utf-8')
            except UnicodeDecodeError:
                s = raw.decode('cp1252', errors='replace')
            if first:
                s = s.lstrip('﻿'); first = False
            yield s
    with zf.open(name) as f:
        for r in csv.DictReader(dec(f), delimiter='|'):
            yield {k: (v or '') for k, v in r.items() if k is not None}

def num(x):
    try:
        v = float(str(x).replace(',', '.'))
        return v if v > 0 else None
    except Exception:
        return None

outer = zipfile.ZipFile(src)
inners = [n for n in outer.namelist() if n.endswith('.zip')]
def rubro(chain, tipo):
    c = chain.lower()
    if 'farmacity' in c or 'farmacia' in c: return 'farmacia'
    if 'axion' in c or 'estacion' in c or 'ypf' in c: return 'estacion'
    if c in ('maxi', 'mariano max') or 'mayorista' in c or 'makro' in c or 'vital' in c or 'diarco' in c: return 'mayorista'
    t = (tipo or '').lower()
    if 'hiper' in t: return 'hiper'
    if 'autoservicio' in t: return 'proximidad'
    return 'super'

stores, store_idx, chains = [], {}, {}
ean_count = collections.Counter()
ean_count_f = collections.Counter()
ean_info = {}

# ---- pasada 1
for n in inners:
    z = zipfile.ZipFile(io.BytesIO(outer.read(n)))
    names = z.namelist()
    for r in rows(z, 'comercio.csv'):
        chains[(r['id_comercio'], r['id_bandera'])] = r['comercio_bandera_nombre'].strip()
    for r in rows(z, 'sucursales.csv'):
        try:
            lat, lng = float(r['sucursales_latitud']), float(r['sucursales_longitud'])
        except Exception:
            continue
        if not (-56 < lat < -21 and -74 < lng < -53):
            continue
        k = (r['id_comercio'], r['id_bandera'], r['id_sucursal'])
        store_idx[k] = len(stores)
        stores.append([chains.get((k[0], k[1]), '?'), r['sucursales_nombre'].strip(), r['sucursales_tipo'].strip(),
                       (r['sucursales_calle'].strip() + ' ' + r['sucursales_numero'].strip()).strip(),
                       round(lat, 5), round(lng, 5), r['sucursales_localidad'].strip(), r['sucursales_provincia'].strip(),
                       rubro(stores_chain := chains.get((k[0], k[1]), '?'), r['sucursales_tipo'])])
    seen = collections.defaultdict(set)
    for r in rows(z, 'productos.csv'):
        e = r['id_producto'].strip()
        if len(e) < 8 or not e.isdigit() or e.startswith('0000'):
            continue
        k = (r['id_comercio'], r['id_bandera'], r['id_sucursal'])
        if k not in store_idx:
            continue
        seen[e].add(k)
        if e not in ean_info:
            ean_info[e] = [r['productos_descripcion'].strip(), r['productos_marca'].strip(),
                           r['productos_cantidad_presentacion'].strip(), r['productos_unidad_medida_presentacion'].strip()]
    for e, s in seen.items():
        f = sum(1 for k in s if stores[store_idx[k]][8] in ('farmacia', 'estacion'))
        ean_count_f[e] += f
        ean_count[e] += len(s) - f
    print('pasada1', n, len(stores), len(ean_count), flush=True)

NF = int(sys.argv[4]) if len(sys.argv) > 4 else 600
top = [e for e, _ in ean_count.most_common(N)]
top += [e for e, c in ean_count_f.most_common(NF * 2) if e not in set(top) and c >= 5][:NF]
topset = set(top)
pidx = {e: i for i, e in enumerate(top)}

# ---- pasada 2: precios {ean_idx: {store_idx: [lista, promo, leyenda]}}
prices = collections.defaultdict(dict)
for n in inners:
    z = zipfile.ZipFile(io.BytesIO(outer.read(n)))
    for r in rows(z, 'productos.csv'):
        e = r['id_producto'].strip()
        if e not in topset:
            continue
        k = (r['id_comercio'], r['id_bandera'], r['id_sucursal'])
        s = store_idx.get(k)
        if s is None:
            continue
        lista = num(r['productos_precio_lista'])
        if lista is None:
            continue
        promo = num(r['productos_precio_unitario_promo1'])
        ley = r['productos_leyenda_promo1'].strip()
        if promo is None or promo >= lista:
            promo, ley = None, ''
        prices[pidx[e]][s] = [round(lista, 2), promo and round(promo, 2), ley[:60]]
    print('pasada2', n, flush=True)

# ---- salida: stores.json, products.json, precios por provincia
json.dump(stores, open(f'{out}/stores.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump([[e] + ean_info[e] for e in top], open(f'{out}/products.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump({str(i): {str(s): v for s, v in d.items()} for i, d in prices.items()},
          open(f'{out}/prices.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('listo', len(stores), 'sucursales', len(top), 'productos', sum(len(d) for d in prices.values()), 'precios')
