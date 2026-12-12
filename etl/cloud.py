"""Actualización diaria EN LA NUBE (GitHub Actions). No depende de tu PC.
Uso: python etl/cloud.py <carpeta_de_trabajo> <carpeta_salida_sitio> <url_publica_actual>
1) CKAN: baja el ZIP SEPA más reciente  2) sepa_etl  3) tiles  4) historial de precios  5) deja el sitio de datos en <salida>
Si algo falla, sale con error y NO se publica nada (el sitio sigue con los datos de ayer).
"""
import json, os, shutil, subprocess, sys, time, urllib.request, datetime

AQUI = os.path.dirname(os.path.abspath(__file__))
work, site, base_url = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else '')
DATASET = '6f47ec76-d1ce-4e34-a7e1-621fe9b1d0b5'
UA = {'User-Agent': 'Mozilla/5.0 (Thrift data update)'}


def get(url, tries=4):
    for i in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180)
        except Exception as e:
            print('reintento', i + 1, url, e, flush=True)
            time.sleep(10 * (i + 1))
    raise SystemExit('No pude acceder a ' + url)


def run(cmd):
    print('>', ' '.join(cmd), flush=True)
    subprocess.run(cmd, check=True)


os.makedirs(work, exist_ok=True)
pk = json.load(get(f'https://datos.produccion.gob.ar/api/3/action/package_show?id={DATASET}'))['result']
zips = sorted([r for r in pk['resources'] if (r.get('url') or '').lower().endswith('.zip')], key=lambda r: r.get('last_modified') or '', reverse=True)
r = zips[0]
print('Más nuevo:', r['url'], r.get('last_modified'))
fecha = (r.get('last_modified') or datetime.date.today().isoformat())[:10]
z = work + '/sepa.zip'
with get(r['url']) as f, open(z, 'wb') as o:
    shutil.copyfileobj(f, o, 1 << 20)
print('Descargado', round(os.path.getsize(z) / 1e6), 'MB')

out = work + '/out'
os.makedirs(out, exist_ok=True)
run([sys.executable, AQUI + '/sepa_etl.py', z, out, '7000', '900'])
os.remove(z)
os.makedirs(site + '/data', exist_ok=True)
run([sys.executable, AQUI + '/tiles.py', out, site + '/data'])

# metadatos con la fecha real de los datos
m = json.load(open(site + '/data/meta.json'))
m['fecha'] = fecha
json.dump(m, open(site + '/data/meta.json', 'w'))

# historial: bajar el de ayer del sitio publicado (si existe), sumar hoy
sys.path.insert(0, AQUI)
import historial
prev = None
for u in ([base_url.rstrip('/') + '/data/history.json'] if base_url else []):
    try:
        prev = json.load(get(u, tries=1))
        print('Historial previo:', len(prev['fechas']), 'días')
    except SystemExit:
        print('Sin historial previo en la nube')
if prev is None and os.path.exists(AQUI + '/history_seed.json'):
    prev = json.load(open(AQUI + '/history_seed.json'))
hist = historial.actualizar(prev, historial.precios_del_dia(out), fecha)
json.dump(hist, open(site + '/data/history.json', 'w'), separators=(',', ':'))
print('Historial:', len(hist['fechas']), 'días,', len(hist['e']), 'productos')

# frescos (frutas y verduras): SEPA casi no los trae, se completan con el Mercado Central (fuente oficial). Si falla, no frena el resto.
try:
    import mercado_central
    mercado_central.main(site + '/data/frescos.json')
except BaseException as e:
    print('Mercado Central no disponible hoy:', e)
    try:
        u = base_url.rstrip('/') + '/data/frescos.json'
        open(site + '/data/frescos.json', 'wb').write(get(u, tries=1).read())
        print('Uso los frescos de ayer')
    except BaseException:
        pass

# fotos de productos (bases abiertas, incremental). Si falla o se acaba el tiempo, igual se publica todo lo demás.
try:
    import fotos_nube
    pj = site + '/data/products.json'
    filas = json.load(open(pj, encoding='utf-8'))
    previo = None
    try:
        previo = json.load(get(base_url.rstrip('/') + '/data/fotos.json', tries=1)) if base_url else None
        print('Fotos previas:', len(previo))
    except BaseException:
        print('Sin fotos previas en la nube')
    fotos, est = fotos_nube.completar(filas, previo, presupuesto_seg=4200)
    json.dump(filas, open(pj, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(fotos, open(site + '/data/fotos.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('Fotos:', est)
except BaseException as e:
    print('Fotos no disponibles hoy:', e)

# Páginas necesita un index (evita 404 en la raíz)
open(site + '/index.html', 'w').write('Thrift data ' + fecha)
shutil.rmtree(out, ignore_errors=True)
print('LISTO', fecha)
