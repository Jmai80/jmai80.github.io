# Gör spelets egna pixelbokstäver till ett webbtypsnitt: morris.woff2. En pixel = 100 enheter, 10 pixlar = 1 em.
import json, sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import box, Polygon
from shapely.ops import unary_union
R = json.load(open('/tmp/bokstaver.json')); P = 100
R['×'] = R.pop('*'); R['→'] = R.pop('>'); R['←'] = R.pop('<')
R['–'] = R['-']; R['’'] = R["'"]; R['*'] = R['×']; R['>'] = R['→']; R['<'] = R['←']; R['_'] = ['....']*8 + ['####']; R['#'] = ['.....']*2 + ['.#.#.', '.#.#.', '#####', '.#.#.', '#####', '.#.#.', '.#.#.']; R['^'] = ['...']*2 + ['.#.', '#.#'] + ['...']*5
R['@'] = ['.....']*2 + ['.###.', '#...#', '#.###', '#.#.#', '#.###', '#....', '.###.']; R[';'] = ['..']*2 + ['..', '..', '.#', '..', '..', '.#', '#.']; R['Ü'] = ['#..#', '....'] + R['U'][2:]; R['Æ'] = ['.....']*2 + ['.####', '#.#..', '#.#..', '#####', '#.#..', '#.#..', '#.###']; R['Ø'] = ['.....']*2 + ['.###.', '#..##', '#..##', '#.#.#', '##..#', '##..#', '.###.']
# accenter för namn: basbokstaven med en accent på de två översta raderna, och tre punkter
R['…'] = ['.....']*8 + ['#.#.#']
for t, bas, acc in [('È','E','\\'),('Á','A','/'),('À','A','\\'),('Í','I','/'),('Ó','O','/'),('Ú','U','/'),('Ë','E','..'),('Ï','I','..'),('Ê','E','^'),('Î','I','^'),('Û','U','^'),('Ć','C','/'),('Ń','N','/'),('Ś','S','/'),('Ź','Z','/'),('Ý','Y','/'),('Š','S','v'),('Č','C','v'),('Ž','Z','v'),('Ô','O','^'),('Â','A','^'),('Ñ','N','~'),('Ã','A','~'),('Õ','O','~'),('Ş','S',','),('Ç','C',',')]:
    b = R[bas]; w = len(b[2]); m = w//2; r = lambda *p: ''.join('#' if i in p else '.' for i in range(w))
    topp = {'/': [r(m+1 if w > 2 else m), r(m)], '\\': [r(max(0, m-1)), r(m)], '..': [r(0, w-1), r()], '^': [r(m), r(max(0, m-1), min(w-1, m+1))], 'v': [r(max(0, m-1), min(w-1, m+1)), r(m)], '~': [r(m, w-1), r(0, m-1 if m > 1 else 0)], ',': [r(), r()]}[acc]
    R[t] = topp + list(b[2:]) + ([r(m), r(m-1)] if acc == ',' else [])
# i spelet är < och > pilar och * ett gångertecken, men i namn ska de se ut som vanligt
R['<'] = ['...']*3 + ['..#', '.#.', '#..', '.#.', '..#', '...']; R['>'] = [s[::-1] for s in R['<']]; R['*'] = ['.....']*3 + ['..#..', '#.#.#', '.###.', '#.#.#', '..#..', '.....']
def glyf(rader):
    pen = TTGlyphPen(None); rutor = [box(i*P, (8-j)*P, (i+1)*P, (9-j)*P) for j, s in enumerate(rader) for i, t in enumerate(s) if t == '#']
    if rutor:
        u = unary_union(rutor); 
        for g in (u.geoms if hasattr(u, 'geoms') else [u]):
            g = g.simplify(0)
            for ring, medsols in [(g.exterior, True)] + [(r, False) for r in g.interiors]:
                k = list(ring.coords)[:-1]; yta = sum(k[i][0]*k[(i+1)%len(k)][1] - k[(i+1)%len(k)][0]*k[i][1] for i in range(len(k)))
                if (yta < 0) != medsols: k.reverse()
                pen.moveTo((int(k[0][0]), int(k[0][1]))); [pen.lineTo((int(x), int(y))) for x, y in k[1:]]; pen.closePath()
    return pen.glyph()
namn, cmap, glyfer, bredd = ['.notdef'], {}, {'.notdef': glyf(R['?'])}, {'.notdef': (500, 0)}
for t, r in R.items():
    n = 'u%04X' % ord(t); namn.append(n); glyfer[n] = glyf(r); bredd[n] = ((len(r[2]) + 1)*P, 0); cmap[ord(t)] = n
    if t.lower() != t and len(t.lower()) == 1: cmap[ord(t.lower())] = n
cmap[0xA0] = cmap[0x20]
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(namn); fb.setupCharacterMap(cmap); fb.setupGlyf(glyfer); fb.setupHorizontalMetrics({n: (b[0], 0) for n, b in bredd.items()})
fb.setupHorizontalHeader(ascent=900, descent=-200); fb.setupNameTable({'familyName': 'Morris', 'styleName': 'Regular'}); fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=900, usWinDescent=200, sCapHeight=700, sxHeight=700); fb.setupPost(); fb.font.flavor = 'woff2'; fb.save(sys.argv[1]); print(len(namn), 'glyfer')
