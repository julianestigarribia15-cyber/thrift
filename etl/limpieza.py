"""Limpieza de nombres de producto (SEPA los trae abreviados) y unidades para precio por kg / litro / unidad."""
import re

PALABRAS = {
    'grm': 'g', 'gr': 'g', 'grs': 'g', 'gms': 'g', 'kgm': 'kg', 'kgs': 'kg', 'cmq': 'cm³', 'ltr': 'l', 'lt': 'l', 'lts': 'l', 'litro': 'l', 'mls': 'ml',
    'un': 'u', 'unid': 'u', 'uni': 'u', 'unds': 'u', 'paq': 'paquete', 'bot': 'botella', 'ttb': 'tetra', 'tbr': 'tetra', 'lat': 'lata', 'sch': 'sachet',
    'est': 'estuche', 'pot': 'pote', 'bols': 'bolsa', 'sob': 'sobre', 'frasc': 'frasco', 'env': 'envase', 'pet': 'pet', 'bdj': 'bandeja', 'caj': 'caja',
    'galetitas': 'galletitas', 'galetita': 'galletita', 'galleta': 'galleta', 'choc': 'chocolate', 'desc': 'descremada', 'ent': 'entera', 'aer': 'aerosol',
    'sab': 'sabor', 'acond': 'acondicionador', 'desodor': 'desodorante', 'antitransp': 'antitranspirante', 'liq': 'líquido', 'dil': 'diluir',
    'jabon': 'jabón', 'cafe': 'café', 'azucar': 'azúcar', 'limon': 'limón', 'mani': 'maní', 'pure': 'puré', 'te': 'té', 'mayonesa': 'mayonesa',
    'pañal': 'pañal', 'panal': 'pañal', 'panales': 'pañales', 'pañales': 'pañales', 'hipoalerg': 'hipoalergénico', 'hipoalergenicos': 'hipoalergénicos', 'hipoalergenicas': 'hipoalergénicas', 'hipoalergenico': 'hipoalergénico',
    'nutricion': 'nutrición', 'regeneracion': 'regeneración', 'reconstruccion': 'reconstrucción', 'proteccion': 'protección', 'hidratacion': 'hidratación',
    'cerveza': 'cerveza', 'gaseosa': 'gaseosa', 'aceite': 'aceite', 'oleo': 'óleo', 'crema': 'crema', 'fem': 'femenina', 'tamp': 'tampones', 'toall': 'toallitas',
    'toalla': 'toalla', 'toallas': 'toallas', 'verdu': 'verdura', 'cer': 'cero', 'sod': 'sodio', 'deshidr': 'deshidratado', 'p/dil': 'para diluir', 'p/diluir': 'para diluir',
    'rell': 'rellena', 'rellena': 'rellena', 'larg': 'largos', 'esp': 'especial', 'suav': 'suave', 'cond': 'condimento', 'saz': 'sazonador', 'aj': 'ajo',
}
PREF = {'c': 'con', 's': 'sin', 'p': 'para', 'd': 'de', 'e': 'en'}
UNIDADES = {'g', 'kg', 'ml', 'l', 'cm³', 'cc', 'u'}
MENORES = {'de', 'con', 'sin', 'para', 'en', 'y', 'a', 'al', 'del', 'la', 'el', 'los', 'las', 'por', 'o', 'e'}


def limpiar_nombre(d):
    d = (d or '').strip().lower()
    d = re.sub(r'(?<=[a-zñáéíóú])\.(?=[a-zñáéíóú])', ' ', d)   # "sab.queso" -> "sab queso"
    d = re.sub(r'\s+', ' ', d)
    out = []
    for w in d.split(' '):
        m = re.match(r'^([cspde])/(.+)$', w)
        if m:
            out.append(PREF[m.group(1)])
            w = m.group(2)
        w = w.rstrip('.')
        out.append(PALABRAS.get(w, w))
    s = ' '.join(out)
    # "200 g" / "1.5 l": pegar numero y unidad
    s = re.sub(r'(\d)\s+(g|kg|ml|l|cm³|cc|u)\b', r'\1 \2', s)
    return s.strip()


def titulo(s):
    ws = s.split(' ')
    return ' '.join((w if ((i and w in MENORES) or w in UNIDADES) else (w[:1].upper() + w[1:])) for i, w in enumerate(ws))


def base(cant, uni):
    """-> ['kg'|'l'|'u', cantidad_en_base] para precio por kg / litro / unidad; 0 si no se puede."""
    try:
        q = float(str(cant).replace(',', '.'))
    except Exception:
        return 0
    if q <= 0:
        return 0
    u = (uni or '').strip().lower()
    if u in ('grm', 'gr', 'g', 'grs', 'gms'): return ['kg', round(q / 1000, 4)]
    if u in ('kgm', 'kg', 'kgs'): return ['kg', round(q, 4)]
    if u in ('ml', 'cmq', 'cm3', 'cc', 'mls'): return ['l', round(q / 1000, 4)]
    if u in ('ltr', 'lt', 'l', 'lts'): return ['l', round(q, 4)]
    if u in ('un', 'u', 'unid', 'uni', 'unidades', 'unds'): return ['u', round(q, 4)]
    return 0


_RX = re.compile(r'(?<![\d.,])(\d+(?:[.,]\d+)?)\s*(kg|g|l|lt|lts|ml|cc|cm3)\b', re.I)


def base_nombre(nombre):
    """Cantidad escrita en el nombre ("28 g", "1,5 l"): suele ser más confiable que el campo cantidad de SEPA."""
    m = None
    for m in _RX.finditer(nombre or ''):
        pass
    if not m:
        return 0
    mult = 1
    k = re.search(r'(\d+)\s*x\s*$', (nombre or '')[:m.start()], re.I)   # "3 x 118 g" = 354 g
    if k and 1 < int(k.group(1)) <= 48:
        mult = int(k.group(1))
    r = _base1(m, mult)
    return r


def _base1(m, mult):
    r = base(m.group(1), {'kg': 'kg', 'g': 'g', 'l': 'l', 'lt': 'l', 'lts': 'l', 'ml': 'ml', 'cc': 'ml', 'cm3': 'ml'}[m.group(2).lower()])
    if r:
        r[1] = round(r[1] * mult, 4)
    return r
