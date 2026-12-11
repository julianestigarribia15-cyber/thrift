"""Lector mínimo de planillas Excel antiguas (BIFF2) como las del Mercado Central. Devuelve filas como listas."""
import struct


def leer(data):
    pos, cel, cp = 0, {}, 'cp1252'
    while pos + 4 <= len(data):
        t, n = struct.unpack_from('<HH', data, pos)
        d = data[pos + 4:pos + 4 + n]
        pos += 4 + n
        try:
            if t == 0x0004 and n >= 8:       # LABEL
                r, c = struct.unpack_from('<HH', d, 0); ln = d[7]
                cel[(r, c)] = d[8:8 + ln].decode(cp, 'replace').strip()
            elif t == 0x0003 and n >= 15:    # NUMBER
                r, c = struct.unpack_from('<HH', d, 0); cel[(r, c)] = struct.unpack_from('<d', d, 7)[0]
            elif t == 0x0002 and n >= 9:     # INTEGER
                r, c = struct.unpack_from('<HH', d, 0); cel[(r, c)] = struct.unpack_from('<H', d, 7)[0]
        except Exception:
            continue
    if not cel:
        return []
    R = max(r for r, _ in cel) + 1; C = max(c for _, c in cel) + 1
    return [[cel.get((r, c)) for c in range(C)] for r in range(R)]
