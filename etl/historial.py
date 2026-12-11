"""Historial de precios por producto (mediana y mínimo nacional por día), últimos 60 días.
Formato history.json: {"fechas":["2026-12-11",...], "e": {ean: [[mediana...],[minimo...]]}}  (0 = sin dato ese día)
"""
import json, statistics

MAX_DIAS = 60


def precios_del_dia(out_dir):
    """-> {ean: (mediana, minimo)} a partir de los archivos del ETL (products.json + prices.json)."""
    P = json.load(open(out_dir + '/products.json', encoding='utf-8'))
    PR = json.load(open(out_dir + '/prices.json', encoding='utf-8'))
    r = {}
    for pi, d in PR.items():
        v = [(p or l) for (l, p, _) in d.values() if (p or l)]
        if v:
            r[P[int(pi)][0]] = (round(statistics.median(v)), round(min(v)))
    return r


def actualizar(prev, hoy_precios, fecha):
    h = prev if prev and 'fechas' in prev else {'fechas': [], 'e': {}}
    if h['fechas'] and h['fechas'][-1] == fecha:      # ya cargado hoy: reemplazar el último día
        for a in h['e'].values():
            a[0].pop(); a[1].pop()
        h['fechas'].pop()
    n = len(h['fechas'])
    h['fechas'].append(fecha)
    for ean, a in h['e'].items():                      # extender todos con 0 (sin dato)
        a[0].append(0); a[1].append(0)
    for ean, (med, mn) in hoy_precios.items():
        a = h['e'].get(ean)
        if a is None:
            a = h['e'][ean] = [[0] * (n + 1), [0] * (n + 1)]
        a[0][-1], a[1][-1] = med, mn
    # recortar a los últimos MAX_DIAS y borrar productos sin ningún dato
    if len(h['fechas']) > MAX_DIAS:
        k = len(h['fechas']) - MAX_DIAS
        h['fechas'] = h['fechas'][k:]
        for a in h['e'].values():
            a[0] = a[0][k:]; a[1] = a[1][k:]
    h['e'] = {e: a for e, a in h['e'].items() if any(a[0])}
    return h
