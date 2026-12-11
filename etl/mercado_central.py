"""Precios mayoristas de frutas y hortalizas del Mercado Central de Buenos Aires (fuente oficial, planillas diarias).
SEPA casi no trae frescos (no tienen código de barras): esto completa lo que le falta.
Uso: python mercado_central.py <salida.json>
Salida: {"fecha": "2026-12-11", "fuente": "...", "kg": {"TOMATE": 1169, ...}}  ($ por kg, precio modal mayorista)
"""
import io, json, re, sys, urllib.request, zipfile, datetime, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import biff2

PAG = 'https://www.mercadocentral.gob.ar/informaci%C3%B3n/precios-mayoristas'
UA = {'User-Agent': 'Mozilla/5.0 (Thrift data update)'}
MESES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE']


def bajar(u):
    return urllib.request.urlopen(urllib.request.Request(u.replace(' ', '%20'), headers=UA), timeout=90).read()


def links():
    h = bajar(PAG).decode('utf-8', 'replace')
    return re.findall(r'href="([^"]+precios_mayoristas/[^"]+\.zip)"', h)


def mes_zip(ls, tipo, mes):  # tipo: 'FRUTA' u 'HORTALIZA'
    c = [u for u in ls if tipo in u.upper().split('/')[-1] and MESES[mes - 1] in u.upper().split('/')[-1]]
    return c[0] if c else None


def precios_zip(url, tipo_prefijo):
    z = zipfile.ZipFile(io.BytesIO(bajar(url)))
    arch = []
    for n in z.namelist():
        m = re.match(r'^' + tipo_prefijo + r'(\d{2})(\d{2})(\d{2})\.XLS$', n.upper())
        if m:
            arch.append((datetime.date(2000 + int(m.group(3)), int(m.group(2)), int(m.group(1))), n))
    arch.sort(reverse=True)
    out, fecha = {}, None
    for f, n in arch[:6]:      # del día más nuevo hacia atrás; cada especie queda con su dato más reciente
        rows = biff2.leer(z.read(n))
        for r in rows[1:]:
            if len(r) > 12 and r[1] == 'Prom.Esp.' and isinstance(r[12], (int, float)) and r[12] > 0 and r[0] not in out:
                out[r[0]] = round(r[12])
                fecha = fecha or f
    return out, fecha


def main(dst):
    ls = links()
    hoy = datetime.date.today()
    kg, fecha = {}, None
    for tipo, pref in (('FRUTA', 'RF'), ('HORTALIZA', 'RH')):
        for dm in (0, 1):
            m = (hoy.month - 1 - dm) % 12 + 1
            u = mes_zip(ls, tipo, m)
            if not u:
                continue
            try:
                d, f = precios_zip(u, pref)
            except Exception as e:
                print('Mercado Central: falló', u, e); continue
            if d:
                for k, v in d.items(): kg.setdefault(k, v)
                fecha = max(fecha, f) if fecha else f
                break
    if not kg:
        raise SystemExit('Sin datos del Mercado Central')
    json.dump({'fecha': fecha.isoformat(), 'fuente': 'Mercado Central de Buenos Aires (precios mayoristas)', 'kg': kg}, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('Mercado Central:', len(kg), 'productos al', fecha)


if __name__ == '__main__':
    main(sys.argv[1])
