"""Busca una foto por producto con la API OFICIAL de Google (Programmable Search, searchType=image).
Requiere dos variables de entorno (las crea el dueño de la app en Google Cloud):
  GOOGLE_API_KEY  y  GOOGLE_CX  (id del buscador con 'Buscar en toda la web' + 'Búsqueda de imágenes' activadas)
Cuota gratis: 100 consultas por día; luego USD 5 cada 1000. Es reanudable: respeta lo ya guardado.
Uso: python google_fotos.py <products.json> <fotos.json (las ya halladas)> <salida fotos_google.json> [max_consultas_por_corrida]
"""
import json, sys, os, time, urllib.request, urllib.parse

key, cx = os.environ.get('GOOGLE_API_KEY'), os.environ.get('GOOGLE_CX')
if not key or not cx:
    sys.exit('Faltan GOOGLE_API_KEY y/o GOOGLE_CX')
prods = json.load(open(sys.argv[1], encoding='utf-8'))
base = json.load(open(sys.argv[2])) if os.path.exists(sys.argv[2]) else {}
outp = sys.argv[3]
out = json.load(open(outp)) if os.path.exists(outp) else {}
tope = int(sys.argv[4]) if len(sys.argv) > 4 else 100
n = 0
for p in prods:
    ean, desc, marca = p[0], p[1], p[2]
    if base.get(ean) or ean in out:
        continue
    if n >= tope:
        break
    q = f'{desc} {marca} {ean}'.strip()
    u = 'https://www.googleapis.com/customsearch/v1?' + urllib.parse.urlencode(
        {'key': key, 'cx': cx, 'q': q, 'searchType': 'image', 'imgSize': 'large', 'imgType': 'photo', 'num': 3, 'safe': 'active', 'gl': 'ar', 'lr': 'lang_es'})
    try:
        d = json.load(urllib.request.urlopen(u, timeout=25))
        items = d.get('items') or []
        out[ean] = [{'img': i['link'], 'pagina': i['image'].get('contextLink'), 'w': i['image'].get('width'), 'h': i['image'].get('height')} for i in items]
    except Exception as e:
        print('error', ean, str(e)[:80]); break
    n += 1
    time.sleep(0.3)
json.dump(out, open(outp, 'w'), ensure_ascii=False)
print('consultas', n, 'total con candidatos', sum(1 for v in out.values() if v))
