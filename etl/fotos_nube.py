"""Fotos de productos para la actualización diaria (GitHub Actions).
Busca la foto frontal de cada producto por código de barras (EAN) en bases ABIERTAS: Open Food Facts, Open Beauty Facts y
Open Products Facts (licencia CC BY-SA: la app da el crédito). No usa Google Imágenes.
Es INCREMENTAL: reutiliza lo ya encontrado (fotos.json publicado ayer) y solo consulta los EAN nuevos o los que no tenían foto hace
más de REINTENTO_DIAS, con un límite de tiempo por corrida. Así converge en pocos días sin frenar la actualización de precios.
Guarda en la fila del producto (índice 5) la URL de la foto chica (~200 px) y publica fotos.json para la próxima corrida.
"""
import json, time, datetime, urllib.request, urllib.error

HOSTS = ['world.openfoodfacts.org', 'world.openbeautyfacts.org', 'world.openproductsfacts.org']
UA = {'User-Agent': 'ThriftApp/0.2 (app de ahorro, Argentina)'}
REINTENTO_DIAS = 14
PAUSA = 0.65  # las bases piden ~100 pedidos por minuto como máximo


def pedir(host, ean):
    """-> url | '' (no existe en esa base) | None (error temporal: no cuenta como 'sin foto')"""
    for intento in range(3):
        try:
            req = urllib.request.Request(f'https://{host}/api/v2/product/{ean}.json?fields=image_front_small_url,image_front_url', headers=UA)
            p = json.load(urllib.request.urlopen(req, timeout=20)).get('product') or {}
            return p.get('image_front_small_url') or p.get('image_front_url') or ''
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return ''
            time.sleep(30 if e.code == 429 else 4)
        except Exception:
            time.sleep(4)
    return None


def completar(filas, previo, presupuesto_seg=2400, hoy=None):
    """filas: lista de productos [ean, desc, marca, cant, uni, foto, base]. previo: {ean: {'u': url, 'd': 'AAAA-MM-DD'}}.
    Modifica filas[i][5] y devuelve (fotos_actualizado, estadisticas)."""
    hoy = hoy or datetime.date.today()
    fotos = dict(previo or {})
    t0 = time.time(); consultados = encontrados = 0

    def vigente(r):
        if r.get('u'):
            return True
        try:
            return (hoy - datetime.date.fromisoformat(r.get('d', '2000-01-01'))).days < REINTENTO_DIAS
        except ValueError:
            return False

    pendientes = [f[0] for f in filas if f[0] not in fotos or not vigente(fotos[f[0]])]
    print('Fotos: %d productos, %d para consultar (hay presupuesto de %d s)' % (len(filas), len(pendientes), presupuesto_seg), flush=True)
    for ean in pendientes:
        if time.time() - t0 > presupuesto_seg:
            print('Fotos: se acabó el tiempo de esta corrida; sigo mañana', flush=True)
            break
        url, temporal = '', False
        for h in HOSTS:
            r = pedir(h, ean)
            time.sleep(PAUSA)
            if r is None:
                temporal = True
                continue
            if r:
                url = r
                break
        if url:
            fotos[ean] = {'u': url.replace('http://', 'https://'), 'd': hoy.isoformat()}
            encontrados += 1
        elif not temporal:
            fotos[ean] = {'u': '', 'd': hoy.isoformat()}
        consultados += 1
        if consultados % 200 == 0:
            print('Fotos: %d consultados, %d con foto' % (consultados, encontrados), flush=True)
    con = 0
    for f in filas:
        u = (fotos.get(f[0]) or {}).get('u', '')
        if u and not f[5]:
            f[5] = u
        if f[5]:
            con += 1
    return fotos, {'consultados': consultados, 'nuevas': encontrados, 'con_foto': con, 'total': len(filas)}
