"""Filtro de calidad de fotos. Baja cada foto candidata (version 400 px si existe) y SOLO la deja si:
 - mide al menos 300 px de lado mayor,
 - tiene fondo claro/blanco (los bordes son casi blancos),
 - esta nitida (varianza del laplaciano),
 - el producto ocupa buena parte del cuadro.
Guarda la imagen en <carpeta>/img/<ean>.jpg (cuadrada 400x400, fondo blanco) y escribe fotos_ok.json {ean: 'img/<ean>.jpg'}.
Uso: python calidad.py <fotos.json> <carpeta_salida>      (reanudable)
"""
import json, sys, os, io, time, urllib.request
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out + '/img', exist_ok=True)
fotos = json.load(open(src))
okp = out + '/fotos_ok.json'
ok = json.load(open(okp)) if os.path.exists(okp) else {}
bad = json.load(open(out + '/fotos_descartadas.json')) if os.path.exists(out + '/fotos_descartadas.json') else {}
UA = {'User-Agent': 'ThriftApp/0.1 (app de ahorro, Argentina)'}

def bajar(url):
    for u in (url.replace('.200.jpg', '.400.jpg'), url):
        try:
            return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25).read())).convert('RGB')
        except Exception:
            time.sleep(0.5)
    return None

def laplaciano(g):
    return float((g[1:-1, 1:-1] * 4 - g[:-2, 1:-1] - g[2:, 1:-1] - g[1:-1, :-2] - g[1:-1, 2:]).var())

def evaluar(im):
    w, h = im.size
    if max(w, h) < 300:
        return 'chica'
    a = np.asarray(im, dtype=np.float32)
    g = a.mean(axis=2)
    borde = np.concatenate([g[:6].ravel(), g[-6:].ravel(), g[:, :6].ravel(), g[:, -6:].ravel()])
    if borde.mean() < 232 or np.percentile(borde, 10) < 205:
        return 'fondo no blanco'
    if laplaciano(g) < 60:
        return 'borrosa'
    ys, xs = np.where(g < 235)
    if len(xs) == 0 or (xs.max() - xs.min()) * (ys.max() - ys.min()) < 0.18 * w * h:
        return 'producto muy chico'
    return None

def cuadrada(im, n=400):
    w, h = im.size; k = n / max(w, h)
    im = im.resize((max(1, int(w * k)), max(1, int(h * k))), Image.LANCZOS)
    lienzo = Image.new('RGB', (n, n), (255, 255, 255)); lienzo.paste(im, ((n - im.size[0]) // 2, (n - im.size[1]) // 2))
    return lienzo

i = 0
for ean, url in fotos.items():
    if not url or ean in ok or ean in bad:
        continue
    im = bajar(url)
    motivo = 'sin descarga' if im is None else evaluar(im)
    if motivo:
        bad[ean] = motivo
    else:
        cuadrada(im).save(f'{out}/img/{ean}.jpg', quality=82, optimize=True)
        ok[ean] = f'img/{ean}.jpg'
    i += 1
    if i % 20 == 0:
        json.dump(ok, open(okp, 'w')); json.dump(bad, open(out + '/fotos_descartadas.json', 'w'))
        print(len(ok), 'ok', len(bad), 'descartadas', flush=True)
json.dump(ok, open(okp, 'w')); json.dump(bad, open(out + '/fotos_descartadas.json', 'w'))
import collections
print('listo', len(ok), 'ok', dict(collections.Counter(bad.values())))
