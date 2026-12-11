"""Actualización diaria de precios SEPA (todo en D:).
Uso:  python actualizar.py            -> baja el ZIP más nuevo, procesa y arma D:\\thrift-data\\deploy
      python actualizar.py --deploy   -> además sube a Netlify (necesita NETLIFY_AUTH_TOKEN en el entorno)
Pasos: 1) CKAN: busca el recurso (día de la semana) más recientemente modificado  2) descarga  3) sepa_etl.py  4) tiles.py  5) arma deploy/
"""
import json, os, shutil, subprocess, sys, urllib.request, datetime

AQUI = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(AQUI)
D = 'D:/thrift-data'; RAW = D + '/raw'; OUT = D + '/out_diario'; DATA = D + '/app-data-diario'; DEP = D + '/deploy'
DATASET = '6f47ec76-d1ce-4e34-a7e1-621fe9b1d0b5'
UA = {'User-Agent': 'Mozilla/5.0 (Thrift ETL)'}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120)

def run(cmd, **kw):
    print('>', ' '.join(cmd), flush=True); subprocess.run(cmd, check=True, **kw)

def main():
    for d in (RAW, OUT, DATA): os.makedirs(d, exist_ok=True)
    pk = json.load(get(f'https://datos.produccion.gob.ar/api/3/action/package_show?id={DATASET}'))['result']
    zips = [r for r in pk['resources'] if (r.get('url') or '').lower().endswith('.zip')]
    zips.sort(key=lambda r: r.get('last_modified') or r.get('created') or '', reverse=True)
    r = zips[0]; print('Más nuevo:', r['url'], r.get('last_modified'))
    dst = RAW + '/sepa_ultimo.zip'
    with get(r['url']) as f, open(dst, 'wb') as o: shutil.copyfileobj(f, o, 1 << 20)
    print('Descargado', round(os.path.getsize(dst) / 1e6), 'MB')
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
    run([sys.executable, AQUI + '/sepa_etl.py', dst, OUT, '3500', '700'])
    run([sys.executable, AQUI + '/tiles.py', OUT, DATA])
    # carpeta lista para publicar
    shutil.rmtree(DEP, ignore_errors=True); os.makedirs(DEP)
    for f in ('index.html', 'app.js', 'extras.js', 'firebase-config.js', 'i18n.js', 'style.css', 'logo.svg', 'manifest.json', 'admin.html', 'package.json', 'netlify.toml'):
        shutil.copy(f'{APP}/{f}', DEP)
    shutil.copytree(APP + '/netlify', DEP + '/netlify'); shutil.copytree(DATA, DEP + '/data')
    os.remove(RAW + '/sepa_ultimo.zip')  # liberar ~340 MB
    print('Listo:', DEP, datetime.date.today())
    if '--deploy' in sys.argv:
        if not os.environ.get('NETLIFY_AUTH_TOKEN'): sys.exit('Falta NETLIFY_AUTH_TOKEN')
        run(['npx', '-y', 'netlify-cli', 'deploy', '--prod', '--dir', '.', '--functions', 'netlify/functions', '--site', '976e5e72-0869-404c-a87a-43ed2ab51dd0'], cwd=DEP, shell=(os.name == 'nt'))

if __name__ == '__main__':
    main()
