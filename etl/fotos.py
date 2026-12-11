"""Busca la foto frontal de cada producto por codigo de barras (EAN) en bases abiertas:
Open Food Facts, Open Beauty Facts y Open Products Facts (licencia CC-BY-SA, requieren atribucion).
Respeta el limite de las APIs (1 pedido cada ~1 s) y SOLO marca 'sin foto' si la base responde 404.
Uso: python fotos.py <products.json> <fotos.json>   (reanudable)
"""
import json, sys, os, time, urllib.request, urllib.error

prods = json.load(open(sys.argv[1], encoding='utf-8'))
out = sys.argv[2]
fotos = json.load(open(out)) if os.path.exists(out) else {}
HOSTS = ['world.openfoodfacts.org', 'world.openbeautyfacts.org', 'world.openproductsfacts.org']
UA = {'User-Agent': 'ThriftApp/0.1 (app de ahorro, Argentina)'}

def pedir(h, ean):
    """-> url | '' (no existe en esa base) ; reintenta ante 429/5xx"""
    for intento in range(8):
        try:
            req = urllib.request.Request(f'https://{h}/api/v2/product/{ean}.json?fields=image_front_small_url,image_front_url', headers=UA)
            p = json.load(urllib.request.urlopen(req, timeout=25)).get('product') or {}
            return p.get('image_front_small_url') or p.get('image_front_url') or ''
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return ''
            time.sleep(30 if e.code == 429 else 5)
        except Exception:
            time.sleep(5)
    raise RuntimeError('sin respuesta')

n = 0
for p in prods:
    ean = p[0]
    if ean in fotos:
        continue
    url = ''
    for h in HOSTS:
        url = pedir(h, ean)
        time.sleep(1.0)
        if url:
            break
    fotos[ean] = url
    n += 1
    if n % 25 == 0:
        json.dump(fotos, open(out, 'w'))
        print(len(fotos), sum(1 for v in fotos.values() if v), flush=True)
json.dump(fotos, open(out, 'w'))
print('listo', len(fotos), 'con foto:', sum(1 for v in fotos.values() if v))
