"""Västra Storgatan i Gnesta, 22 december, blå timmen. Husens mått kommer från EPA-Gnesta (OpenStreetMap)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hjalp import *
import hjalp
GF = '/home/claude/ty/'

class Vagg:
    """En vägg: a går längs väggen, d utåt mot gatan"""
    def __init__(s, o, langs, ut): s.o, s.l, s.u = o, langs, ut
    def p(s, a, d, z): return (s.o[0] + s.l[0] * a + s.u[0] * d, s.o[1] + s.l[1] * a + s.u[1] * d, z)
    def box(s, m, a0, a1, d0, d1, z0, z1):
        p, q = s.p(a0, d0, z0), s.p(a1, d1, z1); box(m, min(p[0], q[0]), max(p[0], q[0]), min(p[1], q[1]), max(p[1], q[1]), min(z0, z1), max(z0, z1))
    def quad(s, m, a0, a1, d, z0, z1): quad(m, s.p(a0, d, z0), s.p(a1, d, z0), s.p(a1, d, z1), s.p(a0, d, z1))
    def yta(s, m, L, z0, z1, hal, d=0, tj=.12):
        """Vägg med hål [a0, a1, z0, z1]"""
        X = sorted({0, L, *[h[0] for h in hal], *[h[1] for h in hal]}); Z = sorted({z0, z1, *[h[2] for h in hal], *[h[3] for h in hal]})
        for x0, x1 in zip(X, X[1:]):
            for a, b in zip(Z, Z[1:]):
                m0, m1 = (x0 + x1) / 2, (a + b) / 2
                if x0 >= 0 and x1 <= L and a >= z0 and b <= z1 and not any(h[0] < m0 < h[1] and h[2] < m1 < h[3] for h in hal): s.box(m, x0, x1, d - tj, d, a, b)
    def panel(s, m, L, z0, z1, hal, cc=.17, topp=None):
        """Stående lockläktpanel: brädor och lister"""
        n = int(L / cc)
        for i in range(n + 1):
            a = i * L / n; t = topp(a) if topp else z1
            for br, dj, x in ((cc * .5, .010, a), (.028, .026, a + L / n / 2)):
                delar = [(z0, t)]
                for h in hal:
                    if h[0] - .02 < x < h[1] + .02: delar = [q for p in delar for q in ((p[0], min(p[1], h[2])), (max(p[0], h[3]), p[1])) if q[1] - q[0] > .02]
                k = R.uniform(-.004, .004)
                for p, q in delar: s.box(m, max(0, x - br), min(L, x + br), 0, dj + (k if br > .03 else 0), p, q)

def rum(V, a0, a1, z0, z1, djup=2.4, tand=1.0, vit=None):
    """Ett litet rum bakom fönstret, med tak, väggar, möbler och lampa"""
    m = f'rum{R.randrange(5)}' if vit is None else vit; g = .5
    V.quad(m, a0 - g, a1 + g, -djup, z0 - .7, z1 + .35); quad(m, V.p(a0 - g, -djup, z0 - .7), V.p(a0 - g, -.13, z0 - .7), V.p(a0 - g, -.13, z1 + .35), V.p(a0 - g, -djup, z1 + .35)); quad(m, V.p(a1 + g, -djup, z0 - .7), V.p(a1 + g, -.13, z0 - .7), V.p(a1 + g, -.13, z1 + .35), V.p(a1 + g, -djup, z1 + .35))
    quad('vit', V.p(a0 - g, -djup, z1 + .35), V.p(a1 + g, -djup, z1 + .35), V.p(a1 + g, -.13, z1 + .35), V.p(a0 - g, -.13, z1 + .35)); quad('tra', V.p(a0 - g, -djup, z0 - .7), V.p(a1 + g, -djup, z0 - .7), V.p(a1 + g, -.13, z0 - .7), V.p(a0 - g, -.13, z0 - .7))
    if tand > .1: c = V.p((a0 + a1) / 2 + R.uniform(-.2, .2), -djup * .5, z1 + .1); klot('taklampa' if tand < .8 else 'rumslampa', c, .13 if tand > .8 else .1, 10); 
    x = R.uniform(a0, a1 - .3); V.box('varor', x, x + R.uniform(.3, .6), -djup + .02, -djup + .05, z0 + .5, z0 + R.uniform(.8, 1.1))   # tavla
    if R.random() < .6: V.box('korg', a0 - .2, a0 + .5, -djup + .05, -djup + .4, z0 - .7, z0 + 1.0)
def stake(V, a, z, d=-.22):
    """Adventsljusstake: trappa av trä med sju ljus"""
    V.box('vit', a - .24, a + .24, d - .03, d + .03, z, z + .03)
    for i in range(7):
        h = .10 + .045 * (3 - abs(i - 3)) ; x = a + (i - 3) * .068; V.box('vit', x - .008, x + .008, d - .008, d + .008, z, z + h); V.box('vit_grov', x - .009, x + .009, d - .009, d + .009, z + h, z + h + .05); klot('ljus_varm', V.p(x, d, z + h + .068), .013, 6, (1, 1, 1.7))
    for k in (-1, 1):
        for i in range(3): V.box('tra', a + k * .068 * i, a + k * .068 * (i + 1), d - .01, d + .01, z + .10 + .045 * (2 - i), z + .125 + .045 * (2 - i))
def stjarna(V, a, z, d=-.25, r=.24):
    """Pappersstjärna med sju uddar"""
    v, f = _st = HOG.setdefault('stjarna', ([], [])); c = V.p(a, d, z)
    for k in range(7):
        t = k / 7 * 6.2832 + .4; u = Vector((V.l[0], V.l[1], 0)); w = Vector((0, 0, 1)); n = Vector((V.u[0], V.u[1], 0)); C = Vector(c); spets = C + (u * math.cos(t) + w * math.sin(t)) * r * (1.15 if k % 2 else .95); i = len(v)
        b = [C + (u * math.cos(t + q) + w * math.sin(t + q)) * r * .3 + n * .07 * e for q, e in ((.45, 1), (.45, -1), (-.45, -1), (-.45, 1))]; v += [tuple(spets)] + [tuple(x) for x in b]; f += [(i, i + 1, i + 2), (i, i + 2, i + 3), (i, i + 3, i + 4), (i, i + 4, i + 1), (i + 1, i + 4, i + 3, i + 2)]
    ror('mork_ram', c, (c[0], c[1], z + .8), .004, n=4)
def gardin(V, a0, a1, z0, z1, d=-.3):
    """Veckad gardin på var sida och kappa upptill"""
    v, f = HOG.setdefault('gardin', ([], [])); w = (a1 - a0)
    for x0, x1, zz in ((a0 - .08, a0 + w * .2, z0 - .2), (a1 - w * .2, a1 + .08, z0 - .2), (a0 - .08, a1 + .08, z1 - .24)):
        n = int((x1 - x0) / .02); i = len(v)
        for k in range(n + 1): x = x0 + (x1 - x0) * k / n; dd = d - .03 * math.sin(x * 60 + 2 * math.sin(x * 13)); v += [V.p(x, dd, zz), V.p(x, dd, z1 + .05)]
        f += [(i + 2 * k, i + 2 * k + 2, i + 2 * k + 3, i + 2 * k + 1) for k in range(n)]
def fonster(V, a, z, w, h, rutor=(2, 2), ram='vit', foder='vit', pynt=None, tand=None, gard=True, djup=.10):
    a0, a1, z0, z1 = a - w / 2, a + w / 2, z, z + h; t = .055
    tand = tand if tand is not None else R.choice([1, 1, 1, .5, .5, 0])
    if foder: b = .11; V.box(foder, a0 - b, a0, 0, .045, z0 - .02, z1 + b); V.box(foder, a1, a1 + b, 0, .045, z0 - .02, z1 + b); V.box(foder, a0 - b - .03, a1 + b + .03, 0, .06, z1, z1 + b + .02); V.box(foder, a0 - b - .03, a1 + b + .03, 0, .085, z0 - .07, z0)
    for x0, x1 in ((a0, a0 + t), (a1 - t, a1)): V.box(ram, x0, x1, -djup, -djup + .05, z0, z1)
    for q0, q1 in ((z0, z0 + t), (z1 - t, z1)): V.box(ram, a0, a1, -djup, -djup + .05, q0, q1)
    for i in range(1, rutor[0]): x = a0 + w * i / rutor[0]; V.box(ram, x - .035, x + .035, -djup - .005, -djup + .055, z0, z1)
    for i in range(1, rutor[1]): q = z0 + h * (i / rutor[1] if rutor[1] > 2 else .66); V.box(ram, a0, a1, -djup + .005, -djup + .045, q - .018, q + .018)
    V.quad('glas', a0, a1, -djup + .02, z0, z1); rum(V, a0, a1, z0, z1, tand=tand)
    V.box('vit', a0, a1, -.42, -djup, z0 - .03, z0 + .01)
    if gard: gardin(V, a0, a1, z0, z1)
    pynt = pynt if pynt is not None else R.choice(['stake', 'stake', 'stjarna', 'stake', None])
    if pynt == 'stake': stake(V, a + R.uniform(-.05, .05), z0 + .01)
    if pynt == 'stjarna': stjarna(V, a, z0 + h * .55)
    return [a0, a1, z0, z1]
def skyltfonster(V, a0, a1, z0, z1, ram='mork_ram', delar=2, typ='varor'):
    t = .06
    for x0, x1 in ((a0, a0 + t), (a1 - t, a1)): V.box(ram, x0, x1, -.14, -.04, z0, z1)
    for q0, q1 in ((z0, z0 + t), (z1 - t, z1)): V.box(ram, a0, a1, -.14, -.04, q0, q1)
    for i in range(1, delar): x = a0 + (a1 - a0) * i / delar; V.box(ram, x - .03, x + .03, -.14, -.05, z0, z1)
    V.quad('glas', a0, a1, -.09, z0, z1); D = 4.5; m = R.choice(['rum0', 'rum3', 'vit']); g = .3; zt = z1 + .3
    V.quad(m, a0 - g, a1 + g, -D, 0.1, zt)
    for x in (a0 - g, a1 + g): quad(m, V.p(x, -D, .1), V.p(x, -.15, .1), V.p(x, -.15, zt), V.p(x, -D, zt))
    quad('vit', V.p(a0 - g, -D, zt), V.p(a1 + g, -D, zt), V.p(a1 + g, -.15, zt), V.p(a0 - g, -.15, zt)); quad('tra', V.p(a0 - g, -D, .1), V.p(a1 + g, -D, .1), V.p(a1 + g, -.15, .1), V.p(a0 - g, -.15, .1))
    for i in range(max(1, int((a1 - a0) / 1.6))):
        for d in (-1.3, -3.1): x = a0 + .8 + i * 1.6; quad('butik', V.p(x - .3, d - .3, zt - .02), V.p(x + .3, d - .3, zt - .02), V.p(x + .3, d + .3, zt - .02), V.p(x - .3, d + .3, zt - .02))
    V.box('vit_grov', a0, a1, -.75, -.16, z0 - .35, z0 - .02)
    for d, hyl in ((-.55, 0), (-2.3, 1), (-D + .3, 2)):    # varor på hyllor
        x = a0 + .1
        while x < a1 - .3:
            b = R.uniform(.14, .42); 
            if hyl == 0 and R.random() < .72:
                h = R.uniform(.12, .5); (V.box('varor', x, x + b, d - b / 2, d + b / 2, z0 - .02, z0 + h) if R.random() < .6 else klot('varor', V.p(x + b / 2, d, z0 + b / 2), b / 2, 12))
            if hyl: 
                for q in (.5, .95, 1.4, 1.85):
                    if R.random() < .85: V.box('varor', x, x + b * .9, d - .15, d + .1, q, q + R.uniform(.12, .36))
            x += b + R.uniform(.03, .2)
        if hyl:
            for q in (.45, .9, 1.35, 1.8): V.box('vit_grov', a0, a1, d - .2, d + .15, q, q + .035)
    # hyllor längs rummets sidor: det är dem man ser när man tittar snett in från gatan
    for sx, si in ((a0 - g, 1), (a1 + g, -1)):
        for q in (.35, .8, 1.25, 1.7, 2.15):
            V.box('tra', min(sx, sx + si * .3), max(sx, sx + si * .3), -D + .1, -.9, q, q + .03); d = -D + .15
            while d < -1.0:
                b = R.uniform(.05, .3); 
                if R.random() < .88: V.box('varor', min(sx + si * .03, sx + si * .24), max(sx + si * .03, sx + si * .24), d, d + b, q + .03, q + .03 + R.uniform(.12, .36))
                d += b + R.uniform(.005, .06)
    for i in range(max(1, int((a1 - a0) / 1.1))): stjarna(V, a0 + .5 + i * 1.1, z1 - .55 - .25 * (i % 2), -.45, R.uniform(.16, .27))
    for i in range(int((a1 - a0) / .16)): klot('ljus_led', V.p(a0 + .08 + i * .16, -.17, z1 - .1 - .05 * math.sin(i * .9) ** 2), .011, 6)   # slinga i fönstret
    return [a0, a1, z0, z1]
def dorr(V, a, z0=.12, w=1.0, h=2.15, m='tra', foder='vit', krans=True):
    V.box(m, a - w / 2, a + w / 2, -.1, -.05, z0, z0 + h)
    for q in range(3): V.box(m, a - w / 2 + .12, a + w / 2 - .12, -.05, -.03, z0 + .2 + q * .65, z0 + .7 + q * .65)
    for x in (a - w / 2 - .1, a + w / 2): V.box(foder, x, x + .1, -.02, .05, z0, z0 + h + .1)
    V.box(foder, a - w / 2 - .12, a + w / 2 + .12, -.02, .06, z0 + h, z0 + h + .12); V.box('sockel', a - w / 2 - .25, a + w / 2 + .25, 0, .5, 0, z0); ror('galv', V.p(a + w / 2 - .1, -.02, z0 + 1.0), V.p(a + w / 2 - .22, -.02, z0 + 1.0), .012)
    if krans: krans_(V, a, z0 + 1.6)
    return [a - w / 2, a + w / 2, z0, z0 + h]
def krans_(V, a, z, r=.19):
    for k in range(26): t = k / 26 * 6.2832; c = V.p(a + math.cos(t) * r, .02, z + math.sin(t) * r); barr(c, .075, 9)
    klot('rod_lack', V.p(a, .07, z - r), .035); 
def barr(c, r, n):
    """En tuss granbarr"""
    for _ in range(n): d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized() * r; ror('gran', c, tuple(Vector(c) + d), .006, .001, 3)
def girlang(p, q, hang, n, gr=True, bulb='ljus_led', r=.018, stjarn=False):
    """Hängande slinga med lampor och ev. gran"""
    f = None
    for i in range(n + 1):
        t = i / n; x = tuple(p[k] + (q[k] - p[k]) * t for k in range(3)); x = (x[0], x[1], x[2] - hang * 4 * t * (1 - t))
        if f: ror('mork_ram', f, x, .006, n=4)
        if gr:
            for k in range(3): u = R.random() / n; barr((x[0] + (q[0] - p[0]) * u, x[1] + (q[1] - p[1]) * u, x[2] + R.uniform(-.02, .02)), .12, 9)
        klot(bulb, (x[0], x[1], x[2] - .05), r, 6, (1, 1, 1.35)); f = x

def tak(m, x0, x1, y0, y1, z0, z1, langs='x', sno=.2, uts=.35, fro=1):
    """Sadeltak med tjockt snötäcke som rundar av över takfoten"""
    L = x1 - x0 + 2 * uts; B = (y1 - y0) / 2 + uts; k = (z1 - z0) / ((y1 - y0) / 2); yc = (y0 + y1) / 2
    for s in (-1, 1):
        a, b = (x0 - uts, yc, z1), (x1 + uts, yc, z1); c, d = (x1 + uts, yc + s * B, z1 - k * B), (x0 - uts, yc + s * B, z1 - k * B); quad(m, a, b, c, d); e = .16; quad('vit', *[(q[0], q[1], q[2] - e) for q in (a, b, c, d)]); quad('vit', d, c, (c[0], c[1], c[2] - e), (d[0], d[1], d[2] - e))
        for x in (x0 - uts, x1 + uts): quad('vit', (x, yc, z1 + .02), (x, yc + s * B, z1 - k * B + .02), (x, yc + s * B, z1 - k * B - .2), (x, yc, z1 - .2))
    st = .07 if L < 40 else .1; xs = np.arange(x0 - uts - .03, x1 + uts + .04, st); ys = np.arange(yc - B - .1, yc + B + .11, st); X, Y = np.meshgrid(xs, ys, indexing='ij'); g = z1 - np.abs(Y - yc) * k; kd = np.minimum.reduce([X - xs[0], xs[-1] - X, Y - ys[0], ys[-1] - Y]); q = np.clip(kd / .2, 0, 1); T = sno * np.sqrt(np.clip(1 - (1 - q) ** 2, 0, 1)) * (.75 + .5 * fbm(X * .8, Y * .8, 4, .5, fro)); T += .015 * fbm(X * 6, Y * 6, 3, .5, fro)
    hang = np.clip(1 - (np.minimum(Y - ys[0], ys[-1] - Y)) / .14, 0, 1); Z = g + T - hang * .07 * (fbm(X * 2.1, Y * 0, 3, .5, fro + 5)); rutnat('snotak', X, Y, Z, 'sno')
    for s, y in ((-1, yc - B - .04), (1, yc + B + .04)):    # istappar
        x = x0
        while x < x1:
            x += R.expovariate(3.2)
            if fbm(np.array([x * .5]), np.array([fro * 3.0 + s]), 2)[0] > .5: l = R.uniform(.05, .42) * R.random() ** .5; ror('is', (x, y, z1 - k * B - .06), (x + R.uniform(-.01, .01), y, z1 - k * B - .08 - l), .014 + l * .03, .001, 6)
def gavel(m, x, y0, y1, z0, z1, ut): v, f = HOG.setdefault(m, ([], [])); i = len(v); v += [(x, y0, z0), (x, y1, z0), (x, (y0 + y1) / 2, z1)]; f.append((i, i + 1, i + 2) if ut > 0 else (i, i + 2, i + 1))

# =============== HUSEN ===============
def kafe():
    """Röda längan med veranda (u -7 till 20 och 25 till 51), en våning"""
    for u0, u1, nam in ((-14, 20.4, 1), (24.8, 50.6, 0)):
        L = u1 - u0; V = Vagg((u0, 9.3), (1, 0), (0, -1)); H = 3.1; hal = []; i = 0; a = 1.4
        while a < L - 1:
            if nam and i in (5, 9): hal.append(dorr(V, a, w=.95, m='tra' if i == 5 else 'mork_ram'))
            else: hal.append(fonster(V, a, 1.0, 1.15, 1.35))
            a += 2.35; i += 1
        V.yta('faluror', L, .3, H, hal); V.panel('faluror', L, .3, H, hal); V.box('sockel', 0, L, -.1, .03, 0, .3); V.box('vit', -.02, .14, 0, .05, .3, H); V.box('vit', L - .14, L + .02, 0, .05, .3, H)
        box('faluror', u0, u1, 9.5, 21, .3, H) if False else None
        for x, ut in ((u0, -1), (u1, 1)):
            W = Vagg((x, 9.3), (0, 1), (ut, 0)); W.yta('faluror', 12.3, 0, H, []); W.panel('faluror', 12.3, .3, 6.0, [], topp=lambda q: H + 2.9 * (1 - abs(q - 6.15) / 6.15)); gavel('faluror', x, 9.3, 21.6, H, H + 2.9, ut)
        tak('tegel_tak', u0, u1, 9.3, 21.6, H, H + 2.9, fro=int(u0) + 40)
    # verandan
    for u0, u1, y in ((-14, 20.4, 6.0), (36, 66.5, 6.9)):
        zb, zf = 2.95, 2.55; n = int((u1 - u0) / 2.7); 
        for i in range(n + 1):
            x = u0 + (u1 - u0) * i / n; box('vit', x - .06, x + .06, y - .06, y + .06, 0, zf - .1)
            for s in (-1, 1): ror('vit', (x, y, zf - .55), (x + s * .42, y, zf - .12), .03, n=4)
        box('vit', u0, u1, y - .07, y + .07, zf - .16, zf + .02)
        for i in range(int((u1 - u0) / .7)): x = u0 + .35 + i * .7; v, f = HOG.setdefault('vit', ([], [])); k = len(v); v += [(x - .035, y - .3, zf - .02), (x + .035, y - .3, zf - .02), (x + .035, 9.3, zb), (x - .035, 9.3, zb), (x - .035, y - .3, zf + .08), (x + .035, y - .3, zf + .08), (x + .035, 9.3, zb + .1), (x - .035, 9.3, zb + .1)]; f += [(k, k + 1, k + 2, k + 3), (k + 4, k + 7, k + 6, k + 5), (k, k + 4, k + 5, k + 1), (k, k + 3, k + 7, k + 4), (k + 1, k + 5, k + 6, k + 2)]
        quad('plat_rod', (u0 - .2, y - .35, zf + .09), (u1 + .2, y - .35, zf + .09), (u1 + .2, 9.32, zb + .11), (u0 - .2, 9.32, zb + .11)); box('vit', u0 - .2, u1 + .2, y - .37, y - .34, zf - .04, zf + .1)
        xs, ys = np.arange(u0 - .25, u1 + .26, .05), np.arange(y - .46, 9.36, .05); X, Y = np.meshgrid(xs, ys, indexing='ij'); kd = np.minimum.reduce([X - xs[0], xs[-1] - X, Y - ys[0]]); q = np.clip(kd / .2, 0, 1); T = .23 * np.sqrt(1 - (1 - q) ** 2) * (.7 + .6 * fbm(X * .9, Y * .9, 4, .5, int(u0) + 60)); hang = np.clip(1 - (Y - ys[0]) / .16, 0, 1)
        rutnat('snoveranda', X, Y, zf + .1 + (Y - y + .35) / (9.3 - y + .35) * (zb - zf) + T - hang * .1 * fbm(X * 1.7, Y * 0, 4, .55, 8), 'sno')
        x = u0
        while x < u1:
            x += R.expovariate(4.5)
            if fbm(np.array([x * .6]), np.array([7.0]), 2)[0] > .46: l = R.uniform(.05, .5) * R.random() ** .7; ror('is', (x, y - .40, zf + .08), (x, y - .40, zf + .04 - l), .012 + l * .028, .001, 6)
        for i in range(n): x0, x1 = u0 + (u1 - u0) * i / n, u0 + (u1 - u0) * (i + 1) / n; girlang((x0, y - .1, zf - .14), (x1, y - .1, zf - .14), .22, 16)
        for i in range(0, n + 1, 1): barrkrans(u0 + (u1 - u0) * i / n, y, zf)
    # räcke, bord, stolar och utelyktor på uteserveringen
    for x0, x1 in ((-13.8, 6.2), (8.6, 20)):
        for z in (.42, .95): box('vit', x0, x1, 5.97, 6.03, z, z + .07)
        for i in range(int((x1 - x0) / 1.35) + 1): box('vit', x0 + i * 1.35 - .04, x0 + i * 1.35 + .04, 5.95, 6.05, 0, 1.0)
    for x in (2.2, 4.9, 11.2, 14.4, 17.3): bord(x, 7.5)
    for x in (6.4, 8.4): lykta(x, 5.6)
    T = Vagg((0, 5.6), (1, 0), (0, -1)); 
    for x, s in ((-1.4, 'KONDITORI'), (13.6, 'KAFÉ & BAGERI')):
        W = Vagg((x, 9.24), (1, 0), (0, -1))
    box('skylt_vit', 9.2, 13.4, 5.52, 5.6, 2.62, 3.12); box('mork_ram', 9.15, 13.45, 5.53, 5.62, 2.58, 2.62); text('Kafé & bageri', 11.3, 5.515, 2.86, .46, 'text_mork', 's', font=GF + 'lobsterR.ttf')
    skylttavla(7.5, 4.7)
def barrkrans(x, y, z): 
    for k in range(14): barr((x + R.uniform(-.09, .09), y - .05 + R.uniform(-.06, .06), z - .2 + R.uniform(-.1, .1)), .09, 8)
    klot('rod_lack', (x, y - .15, z - .22), .045)
def bord(x, y):
    ror('jarn', (x, y, 0), (x, y, .72), .03); ror('jarn', (x, y, .72), (x, y, .75), .36, n=20); ror('jarn', (x, y, 0), (x, y, .03), .22, n=16); klot('ljus_varm', (x, y, .86), .02, 6); ror('is', (x, y, .75), (x, y, .92), .05, .06, 10)
    for t in (.4, 2.4, 4.4):
        c, s = math.cos(t), math.sin(t); X, Y = x + c * .72, y + s * .72; M = Matrix.Translation((X, Y, 0)) @ Matrix.Rotation(t, 4, 'Z')
        for a in (-.18, .18):
            for b in (-.18, .18): ror('jarn', tuple(M @ Vector((a, b, 0))), tuple(M @ Vector((a, b, .45 if a < 0 else .88))), .012, n=6)
        box('jarn', -.2, .2, -.2, .2, .44, .465, M); 
        for q in (.6, .72, .84): box('jarn', .17, .19, -.2, .2, q, q + .05, M)
def lykta(x, y, h=.34):
    for a in (-.1, .1):
        for b in (-.1, .1): box('jarn', x + a - .01, x + a + .01, y + b - .01, y + b + .01, .22, .22 + h)
    box('jarn', x - .13, x + .13, y - .13, y + .13, .2, .23); box('jarn', x - .13, x + .13, y - .13, y + .13, .22 + h, .25 + h); ror('jarn', (x, y, .25 + h), (x, y, .36 + h), .1, .02, 4); ror('vit_grov', (x, y, .23), (x, y, .4), .035); klot('ljus_varm', (x, y, .44), .022, 8, (1, 1, 1.8))
def skylttavla(x, y):
    for s in (-1, 1): v = Matrix.Translation((x, y + s * .22, 0)) @ Matrix.Rotation(s * .22, 4, 'X'); box('tra', -.34, .34, -.02, .02, .18, 1.15, v); box('text_mork', -.29, .29, -.026 if s < 0 else .02, -.02 if s < 0 else .026, .26, 1.08, v)

def fargaren():
    """Rött tvåvåningshus med mörkt tak, u 50.6–66.6"""
    u0, L, H = 50.6, 16, 6.2; V = Vagg((u0, 10.1), (1, 0), (0, -1)); hal = [fonster(V, 1.7 + i * 2.5, z, 1.2, 1.45) for z in (1.0, 4.0) for i in range(6)]; V.yta('faluror', L, .3, H, hal); V.panel('faluror', L, .3, H, hal); V.box('sockel', 0, L, -.1, .03, 0, .3)
    W = Vagg((u0, 10.1), (0, 1), (-1, 0)); h2 = [fonster(W, 3 + i * 2.7, 4.0, 1.2, 1.45) for i in range(4)]; W.yta('faluror', 14, 3, H, h2); W.panel('faluror', 14, 3, H + 3.6, h2, topp=lambda q: H + 3.6 * (1 - abs(q - 7) / 7)); gavel('faluror', u0, 10.1, 24.1, H, H + 3.6, -1)
    E = Vagg((u0 + L, 10.1), (0, 1), (1, 0)); E.yta('faluror', 14, 0, H, []); gavel('faluror', u0 + L, 10.1, 24.1, H, H + 3.6, 1); tak('mork_ram', u0, u0 + L, 10.1, 24.1, H, H + 3.6, fro=9, uts=.5)
    for x in (u0, u0 + L): box('vit', x - .09, x + .09, 10.02, 10.18, .3, H)

def rodahuset():
    """Rödputsat trevåningshus med butiker, u 1–44"""
    u0, L, y = -9.0, 53.1, -8.3; V = Vagg((u0, y), (1, 0), (0, 1)); H0, H = 3.35, 9.1; hal = []; a = .9; k = 0
    monster = [('b', 3.4), ('d', 1.1), ('b', 3.0), ('b', 4.6), ('d', 1.1), ('b', 3.6), ('b', 2.4), ('d', 1.1), ('b', 4.2), ('b', 3.4), ('d', 1.1), ('b', 3.0), ('b', 3.0)]
    for t, w in monster * 2:
        if a + w > L - .6: break
        if t == 'b': hal.append(skyltfonster(V, a, a + w, .62, 2.62, delar=2 if w < 4 else 3))
        else: hal.append(butiksdorr(V, a + w / 2))
        a += w + .62
    V.yta('svart_sten', L, 0, H0, hal, d=.03, tj=.2); V.box('vit', 0, L, 0, .22, H0 - .02, H0 + .16)
    for x in np.arange(0, L, 1.2): V.box('mork_ram', x - .004, x + .004, .03, .034, 0, .6)
    h2 = [fonster(V, 1.6 + i * 2.62, z, 1.3, 1.5, foder=None, rutor=(2, 1), djup=.16) for z in (4.15, 7.05) for i in range(20)]; V.yta('puts_rod', L, H0 + .1, H, h2, tj=.25)
    for h in h2: V.box('galv', h[0] - .05, h[1] + .05, -.1, .07, h[2] - .035, h[2] - .01)
    V.box('vit', 0, L, 0, .3, H - .12, H + .1); 
    for x, ut in ((u0, -1), (u0 + L, 1)):
        W = Vagg((x, y), (0, -1), (ut, 0)); hg = [fonster(W, 2.4 + i * 3.4, z, 1.3, 1.5, foder=None, rutor=(2, 1), djup=.16) for z in (4.15, 7.05) for i in range(3)] if ut > 0 else []; W.yta('puts_rod', 12.7, 0, H, hg, tj=.25); gavel('puts_rod', x, y - 12.7, y, H, H + 3.4, ut)
    tak('tegel_tak', u0, u0 + L, y - 12.7, y, H, H + 3.4, fro=3, uts=.45)
    for x in (u0 + 6, u0 + 20, u0 + 38): ror('galv', (x, y + .1, .3), (x, y + .1, H), .05, n=10)   # stuprör
    # skyltar
    skylt(V, 14.0, 'SECOND HAND', 3.1, 5.0, GF + 'oswaldB.ttf'); skylt(V, 25.6, 'Bokhandel', 3.1, 3.6, GF + 'playfair-displayB.ttf'); skylt(V, 36.6, 'BLOMMOR', 3.1, 3.4, GF + 'josefin-sansB.ttf'); skylt(V, 45.8, 'Skor', 3.1, 2.6, GF + 'lobsterR.ttf')
    # randig markis över bokhandeln
    v0, v1 = 22.9, 28.4
    for i in range(int((v1 - v0) / .28)): x = v0 + i * .28; m = 'vit' if i % 2 else 'markis'; quad(m, V.p(x, .06, 2.9), V.p(x + .28, .06, 2.9), V.p(x + .28, 1.25, 2.42), V.p(x, 1.25, 2.42)); quad(m, V.p(x, 1.25, 2.42), V.p(x + .28, 1.25, 2.42), V.p(x + .28, 1.26, 2.24), V.p(x, 1.26, 2.24))
    for x, r in ((12.0, 0), (33.5, 1)): utskylt(V, x)
def butiksdorr(V, a, w=1.1, h=2.45):
    for x0, x1 in ((a - w / 2, a - w / 2 + .09), (a + w / 2 - .09, a + w / 2)): V.box('mork_ram', x0, x1, -.5, -.44, .1, h)
    V.box('mork_ram', a - w / 2, a + w / 2, -.5, -.44, h - .1, h); V.box('mork_ram', a - w / 2, a + w / 2, -.5, -.44, .1, .34); V.quad('glas', a - w / 2, a + w / 2, -.47, .3, h); rum(V, a - .5, a + .5, .8, h - .2, 3.5, 1, 'rum0'); V.box('sockel', a - w / 2, a + w / 2, -.5, .15, 0, .1)
    for x in (a - w / 2, a + w / 2): V.box('svart_sten', x - .01, x + .01, -.5, 0, 0, h)
    V.box('svart_sten', a - w / 2, a + w / 2, -.5, 0, h, h + .02); krans_(Vagg((V.p(0, -.45, 0)[0], V.p(0, -.45, 0)[1]), V.l, V.u), a, 1.6, .16); return [a - w / 2, a + w / 2, .1, h]
def skylt(V, a, t, z, b, font):
    V.box('skylt_vit', a - b / 2, a + b / 2, .04, .13, z - .24, z + .2); V.box('mork_ram', a - b / 2 - .02, a + b / 2 + .02, .03, .12, z - .27, z - .24); text(t, *V.p(a, .135, z - .02), .40, 'text_mork', 'n' if V.u[1] > 0 else 's', font=font)
    for i in range(int(b / 1.2)): c = V.p(a - b / 2 + .6 + i * 1.2, .42, z + .38); ror('jarn', V.p(a - b / 2 + .6 + i * 1.2, 0, z + .4), c, .012, n=6); ror('jarn', c, (c[0], c[1], c[2] - .07), .03, .09, 12); klot('ljus_varm', (c[0], c[1], c[2] - .06), .03, 8)
def utskylt(V, a): ror('jarn', V.p(a, 0, 3.0), V.p(a, .95, 3.0), .015); V.box('jarn', a - .03, a + .03, .25, .9, 2.35, 2.95); V.box('skylt_vit', a - .035, a + .035, .3, .85, 2.4, 2.9)

def elhuset():
    """Grått panelhus och det gula bredvid"""
    n = N('markis') if 'markis' not in MAT else None
    for u0, L, y, m, H in ((62.7, 35.5, -6.6, 'gra_panel', 9.0), (98.4, 30, -6.8, 'gul_panel', 9.0)):
        V = Vagg((u0, y), (1, 0), (0, 1)); hal = []
        for i in range(int(L / 4.6)): hal.append(skyltfonster(V, 1 + i * 4.6, 1 + i * 4.6 + 3.3, .7, 2.6))
        hal += [fonster(V, 1.6 + i * 2.6, z, 1.15, 1.45) for z in (3.9, 6.7) for i in range(int(L / 2.6))]; V.yta(m, L, 0, H, hal); V.panel(m, L, .3, H, hal, cc=.2); V.box('sockel', 0, L, -.1, .04, 0, .4)
        W = Vagg((u0, y), (0, -1), (-1, 0)); hg = [fonster(W, 2.2 + i * 3.3, z, 1.15, 1.45) for z in (1.0, 3.9, 6.7) for i in range(3)]; W.yta(m, 12, 0, H, hg); W.panel(m, 12, .3, H + 1.6, hg, cc=.2, topp=lambda q: H + 1.6 * (1 - abs(q - 6) / 6)); gavel(m, u0, y - 12, y, H, H + 1.6, -1); tak('galv', u0, u0 + L, y - 12, y, H, H + 1.6, fro=int(u0), uts=.4)
    V = Vagg((62.7, -6.6), (1, 0), (0, 1)); skylt(V, 8, 'VITVAROR', 3.15, 4.4, GF + 'oswaldB.ttf')
def fjarran():
    """Husen längre bort, stationen, höjden med granar"""
    def hus(x0, x1, y0, y1, H, takh, m, p=.5):
        box(m, x0, x1, y0, y1, 0, H); tak('mork_ram', x0, x1, y0, y1, H, H + takh, fro=int(x0), sno=.25)
        for z in np.arange(1.1, H - 1, 2.9):
            for y in np.arange(y0 + 1.2, y1 - 1, 2.4): t = R.random() < p; box('vit', x0 - .05, x0 + .02, y - .62, y + .62, z - .08, z + 1.45); box('taklampa' if t else 'bilglas', x0 - .06, x0 - .02, y - .52, y + .52, z, z + 1.35); box('vit', x0 - .08, x0 - .05, y - .03, y + .03, z, z + 1.35)
            for (yy, s) in ((y0, -1), (y1, 1)):
                for x in np.arange(x0 + 1.2, x1 - 1, 2.6): t = R.random() < p; box('vit', x - .62, x + .62, min(yy, yy + s * .05), max(yy, yy + s * .05), z - .08, z + 1.45); box('taklampa' if t else 'bilglas', x - .52, x + .52, min(yy + s * .02, yy + s * .06), max(yy + s * .02, yy + s * .06), z, z + 1.35)
    hus(134, 160, -28, -9.4, 5.4, 1.5, 'puts_ljus'); hus(165, 200, -40, -14, 5, 1.2, 'puts_ljus'); hus(212, 240, -26, -9, 8.8, 3, 'puts_gul'); hus(248, 280, -34, -12, 11.6, 3, 'puts_ljus'); hus(250, 262, 12, 30, 7, 3, 'puts_gul')
    # stationen i tegel med spira
    hus(183, 224, 11, 24, 6.2, 4.5, 'tegel', .8); ror('tegel', (190, 15, 6), (190, 15, 11), 2.4, n=8); ror('mork_ram', (190, 15, 11), (190, 15, 17), 2.7, .05, 8); box('tegel', 200, 208, 9.6, 12, 0, 9.5)
    # hus på gården mellan Röda huset och gråa huset
    hus(47, 58, -44, -33, 6, 3, 'puts_gul', .7); hus(-60, -40, -22, -9, 9, 3, 'puts_ljus'); hus(-60, -36, 12, 26, 6, 3, 'puts_gul')
def gran_mall():
    """En snötyngd gran med grenar i lager"""
    v, f, sv, sf = [], [], [], []; H = 9
    for z in np.arange(.9, H, .26):
        r = (1 - z / H) ** .85 * 2.1 + .1; n = int(5 + r * 6)
        for k in range(n):
            t = k / n * 6.2832 + z * 7 + R.uniform(-.2, .2); l = r * R.uniform(.75, 1.08); d = Vector((math.cos(t), math.sin(t), 0)); s = Vector((-d.y, d.x, 0)); a = Vector((0, 0, z)); m = a + d * l * .55 + Vector((0, 0, -l * .13)); e = a + d * l + Vector((0, 0, -l * .38)); w = .16 + l * .13
            for V_, F_, h, q in ((v, f, 0, 1), (sv, sf, .06, .72)):
                i = len(V_); V_ += [tuple(p + Vector((0, 0, h))) for p in (a, m + s * w * q, e - d * l * (.0 if q == 1 else .1), m - s * w * q, m + Vector((0, 0, .09 + h * .5)))]; F_ += [(i, i + 1, i + 4), (i + 1, i + 2, i + 4), (i + 2, i + 3, i + 4), (i + 3, i, i + 4)]
    a = natverk('granmall', v, f, 'gran'); b = natverk('granmall_s', sv, sf, 'sno', True); return a, b
def skog():
    a, b = gran_mall(); 
    for o in (a, b): o.location = (0, 0, -500)
    def satt(x, y, z, s):
        r = R.uniform(0, 6.28)
        for o in (a, b): c = bpy.data.objects.new('gran', o.data); bpy.context.collection.objects.link(c); c.location = (x, y, z); c.scale = (s, s, s * R.uniform(.95, 1.3)); c.rotation_euler = (0, 0, r)
    for i in range(650):
        x = R.uniform(255, 430); y = R.uniform(-160, 150); z = berg(x, y)
        if z > 3: satt(x, y, z - .3, R.uniform(.9, 1.7))
    for i in range(170): x = R.uniform(60, 250); y = R.uniform(62, 95); satt(x, y, -.5, R.uniform(.8, 1.5))
    for x, y, s in ((49, -30, 1.1), (62, -26, 1.2), (55.5, -31, .8), (-30, 14, 1), (-26, -14, 1.2)): satt(x, y, -.1, s)
def berg(x, y): return max(0, min(1, (x - 235) / 110)) ** 1.3 * 27 * (.7 + .5 * _vb(np.array([x / 60.0]), np.array([y / 60.0]))[0])
from hjalp import _vb

def julgran(x, y, H=5.2):
    """Stor julgran på vändplatsen, med ljus"""
    ror('bark', (x, y, 0), (x, y, H), .1, .02); snv, snf = HOG.setdefault('sno', ([], []))
    for z in np.arange(.5, H - .1, .13):
        r = (1 - z / H) ** .9 * 1.75 + .05; n = int(7 + r * 9)
        for k in range(n):
            t = k / n * 6.2832 + z * 9; l = r * R.uniform(.8, 1.06); d = Vector((math.cos(t), math.sin(t), 0)); p = Vector((x, y, z)); e = p + d * l + Vector((0, 0, -l * .30)); ror('bark', tuple(p), tuple(e), .012, .003, 4)
            for q in np.arange(.2, 1.01, .055 / max(.35, l)):
                c = p.lerp(e, q); w = .05 + .13 * (1 - abs(q - .4)); s = Vector((-d.y, d.x, 0))
                for g in (-1, 1): ror('gran', tuple(c), tuple(c + s * g * w + d * w * .7 + Vector((0, 0, R.uniform(-.03, .05)))), .011, .003, 3)
            if R.random() < .5: q = R.uniform(.5, .98); c = p.lerp(e, q); klot('ljus_led', (c.x, c.y, c.z + .03), .017, 6)
            if l > .35 and R.random() < .8: c = p.lerp(e, .78); klot('sno', (c.x, c.y, c.z + .035), .13, 8, (1.25, 1.25, .33))
    for k in range(5): t = k / 5 * 6.2832 + 1.5708; quad('ljus_varm', (x, y, H + .18), (x - .02, y + math.cos(t - .6) * .07, H + .18 + math.sin(t - .6) * .07), (x - .02, y + math.cos(t) * .22, H + .18 + math.sin(t) * .22), (x - .02, y + math.cos(t + .6) * .07, H + .18 + math.sin(t + .6) * .07))
def trad(x, y, H=8, fro=1):
    """Kalt lövträd med snö på grenarna"""
    q = random.Random(fro)
    def gren(p, d, l, r, n):
        s = 4; 
        for i in range(s):
            d2 = (d + Vector((q.gauss(0, .16), q.gauss(0, .16), q.gauss(.05, .1)))).normalized(); e = p + d2 * l / s; r2 = r * .86; ror('bark', tuple(p), tuple(e), r, r2, 7 if r > .04 else 4)
            if n > 0 and i > 0:
                for _ in range(2 if n > 1 else 3): v = Vector((q.gauss(0, 1), q.gauss(0, 1), q.uniform(.1, .9))).normalized(); gren(e, (d2 * .55 + v * .75).normalized(), l * q.uniform(.5, .72), r2 * q.uniform(.42, .6), n - 1)
            p, d, r = e, d2, r2
    gren(Vector((x, y, 0)), Vector((0, 0, 1)), H * .62, H * .018, 4)

def gatlykta(x, y, s):
    """Gammaldags gatlykta med varmt ljus"""
    ror('jarn', (x, y, 0), (x, y, .5), .11, .085, 10); ror('jarn', (x, y, .5), (x, y, 4.0), .05, .04, 10); 
    P = [(0, 4.0), (.1, 4.25), (.35, 4.45), (.65, 4.45), (.85, 4.3)]
    for a, b in zip(P, P[1:]): ror('jarn', (x, y + s * a[0], a[1]), (x, y + s * b[0], b[1]), .022, n=8)
    c = (x, y + s * .85); ror('jarn', (*c, 4.3), (*c, 4.17), .04, .2, 14); ror('jarn', (*c, 4.17), (*c, 4.12), .3, .31, 18); klot('lampa', (*c, 4.05), .085, 10); 
    for k in range(14): t = k / 14; barr((x + math.cos(t * 25) * .06, y + math.sin(t * 25) * .06, 2.3 + t * 1.5), .07, 10); klot('ljus_led', (x + math.cos(t * 25 + .5) * .1, y + math.sin(t * 25 + .5) * .1, 2.3 + t * 1.5), .013, 6)
def overgata(u):
    """Julbelysning tvärs över gatan: grangirlang och stjärna"""
    p, q = (u, 6.3 if u < 30 else 7.0, 5.2), (u, -8.3, 6.2)
    if u < 21 or 36 < u < 67: ror('jarn', (u, p[1], 0), p, .045, n=10)
    girlang(p, q, .75, 95, r=.02); m = (u, -1.0, 4.42); 
    for k in range(8): 
        t = k / 8 * 6.2832; l = .72 if k % 2 == 0 else .34; e = (u, m[1] + math.cos(t) * l, m[2] + math.sin(t) * l); ror('jarn', m, e, .012, n=5)
        for i in range(1, 9): z = i / 8; klot('ljusa_sma', (u, m[1] + math.cos(t) * l * z, m[2] + math.sin(t) * l * z), .014, 6)
    n = 40
    for i in range(n): t = i / n * 6.2832; r = .43 + .1 * math.cos(4 * t); klot('ljusa_sma', (u, m[1] + math.cos(t) * r, m[2] + math.sin(t) * r), .011, 6)

def bil(x, y, vand, lack, kombi=True):
    """Bil byggd av tvärsnitt längs med"""
    M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(vand, 4, 'Z'); L = 4.65; ob = []
    # (läge, nederkant, midjelinje, halvbredd vid midjan, takhöjd, halvbredd vid tak)
    S = [(-2.33, .42, .74, .70, .74, .66), (-2.28, .30, .80, .80, .82, .72), (-1.9, .24, .87, .87, .93, .78), (-1.25, .22, .93, .895, .985, .80), (-.92, .22, .95, .90, 1.02, .79), (-.25, .22, .96, .905, 1.40, .62), (.35, .22, .965, .905, 1.46, .62), (1.05, .22, .97, .90, 1.44, .61), (1.75, .23, .97, .885, 1.40 if kombi else 1.12, .58 if kombi else .7), (2.18, .28, .95, .85, 1.02, .70), (2.31, .36, .82, .78, .84, .72), (2.34, .46, .72, .70, .72, .66)]
    prof = lambda s: [(-s[3] * .86, s[1]), (-s[3] * .985, s[1] + .10), (-s[3] * 1.0, (s[1] + s[2]) / 2 + .06), (-s[3] * .975, s[2] - .03), (-s[3] * .95, s[2]), (-s[5] - .02, s[4] - .05), (-s[5] * .86, s[4]), (0, s[4] + .025), (s[5] * .86, s[4]), (s[5] + .02, s[4] - .05), (s[3] * .95, s[2]), (s[3] * .975, s[2] - .03), (s[3] * 1.0, (s[1] + s[2]) / 2 + .06), (s[3] * .985, s[1] + .10), (s[3] * .86, s[1])]
    v, f, mi = [], [], []; n = 15
    for s in S: v += [tuple(M @ Vector((s[0], q[0], q[1]))) for q in prof(s)]
    for a in range(len(S) - 1):
        for b in range(n - 1):
            f.append((a * n + b, a * n + b + 1, (a + 1) * n + b + 1, (a + 1) * n + b)); g = 0
            if 4 <= a <= 7 and b in (4, 9): g = 1        # sidorutor
            if a == 4 and 5 <= b <= 8: g = 1             # vindruta
            if a == 8 and 5 <= b <= 8 : g = 1             # bakruta
            mi.append(g)
    f += [tuple(range(n)), tuple((len(S) - 1) * n + k for k in reversed(range(n)))]; mi += [0, 0]
    me = bpy.data.meshes.new('bil'); me.from_pydata(v, [], f); o = bpy.data.objects.new('bil', me); bpy.context.collection.objects.link(o); me.materials.append(MAT[lack]); me.materials.append(MAT['bilglas']); me.polygons.foreach_set('material_index', mi); me.shade_smooth(); s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; ob.append(o)
    T = lambda *p: tuple(M @ Vector(p))
    for a in (-1.42, 1.38):
        for s in (-1, 1): ror('gummi', T(a, s * .70, .32), T(a, s * .905, .32), .325, n=28); ror('mork_ram', T(a, s * .86, .32), T(a, s * .908, .32), .37, n=28); ror('gummi', T(a, s * .87, .32), T(a, s * .915, .32), .325, n=28); ror('galv', T(a, s * .90, .32), T(a, s * .925, .32), .215, .2, 20); [ror('mork_ram', T(a + math.cos(k * 1.2566) * .13, s * .92, .32 + math.sin(k * 1.2566) * .13), T(a + math.cos(k * 1.2566) * .13, s * .928, .32 + math.sin(k * 1.2566) * .13), .04, n=8) for k in range(5)]
    for s in (-1, 1): box('roda', 2.27, 2.345, s * .66 - .1, s * .66 + .1, .74, .82, M) if False else box('rod_lack', 2.24, 2.335, s * .68 - .11, s * .68 + .09, .66, .84, M); [klot(mm, T(xx, s * .60, .66), .1, 14, sq) for mm, xx, sq in (('mork_ram', -2.24, (.8, 1.75, .85)), ('is', -2.262, (.8, 1.6, .72)))]; [box('mork_ram', -2.375, -2.28, -.34, .34, .49 + q * .035, .505 + q * .035, M) for q in range(4)]; box('mork_ram', -.75, -.6, s * .90, s * 1.04, .96, 1.08, M)
    box('mork_ram', -2.36, -2.28, -.36, .36, .46, .62, M); box('skylt_plat', -2.375, -2.36, -.26, .26, .34, .45, M); box('skylt_plat', 2.34, 2.36, -.26, .26, .52, .63, M)
    return ob
def sak():
    """Bänk, papperskorg, brevlåda, skottad hög, spark, cykel"""
    out = []
    for x in (24.2, 33.0): 
        for z, d in ((.45, 0), (.45, .14), (.45, .28), (.62, -.16), (.78, -.2)): box('tra', x - .8, x + .8, -7.55 + d - .06, -7.55 + d + .06, z, z + .035)
        for s in (-.6, .6): box('jarn', x + s - .03, x + s + .03, -7.75, -7.2, 0, .45); box('jarn', x + s - .03, x + s + .03, -7.8, -7.74, .4, .85)
    ror('jarn', (21.0, -7.4, 0), (21.0, -7.4, .85), .2, .23, 16); box('gul_lack', 9.0, 9.42, -7.95, -7.6, .75, 1.35); ror('jarn', (9.2, -7.8, 0), (9.2, -7.8, .76), .03)
    # spark mot räcket
    M = Matrix.Translation((9.6, 5.3, 0)) @ Matrix.Rotation(.25, 4, 'Z')
    for s in (-.18, .18): ror('jarn', tuple(M @ Vector((-.9, s, .09))), tuple(M @ Vector((.9, s, .09))), .012); ror('jarn', tuple(M @ Vector((.75, s, .09))), tuple(M @ Vector((.55, s, 1.0))), .013); ror('jarn', tuple(M @ Vector((.95, s, .1))), tuple(M @ Vector((1.05, s, .22))), .012)
    for i in range(5): box('tra', .1 + i * .07, .15 + i * .07, -.2, .2, .42, .445, M)
    ror('jarn', tuple(M @ Vector((.55, -.26, 1.0))), tuple(M @ Vector((.55, .26, 1.0))), .016)
    for s in (-.18, .18): ror('tra', tuple(M @ Vector((.12, s, .09))), tuple(M @ Vector((.12, s, .42))), .014)

def mark():
    """Snötäcket på gatan: hjulspår, plogvallar, trottoarer och fotspår"""
    def hojd(X, Y):
        Z = .05 + .05 * fbm(X * .35, Y * .35, 4, .5, 2) + .022 * fbm(X * 3.1, Y * 3.1, 4, .55, 9); S = np.zeros_like(X); vag = np.clip((4.15 - np.abs(Y)) / .4, 0, 1)
        sl = .16 * np.sin(X * .11) + .1 * np.sin(X * .31 + 1)
        for c, w, dj in ((-2.35, .30, 1), (-.92, .30, 1), (.95, .30, .9), (2.4, .30, .9), (-1.9, .22, .5), (1.55, .2, .5)):
            q = np.exp(-((Y - c - sl) / w) ** 4); vf = fbm(X * .22, Y * 1.3, 4, .55, int(c * 10) + 50); Z -= vag * q * (.055 * dj + .03 * vf); S += vag * q * dj * np.clip(.25 + 1.0 * vf, 0, 1.1); kant = np.exp(-((np.abs(Y - c - sl) - w * 1.25) / .07) ** 2); Z += vag * kant * .028 * fbm(X * 5, Y * 5, 3, .6, 4)
            Z += vag * q * .006 * np.sign(np.sin((X * 26 + np.abs(Y - c - sl) * 34))) * np.clip(.7 - vf, 0, 1)
        S += vag * .16 * fbm(X * .8, Y * .8, 4, .5, 31)
        for c, h, b in ((4.75, .62, .55), (-4.75, .5, .5)):   # plogvallar
            am = np.clip(fbm(X * .28, Y * 0 + c, 3, .5, 13) * 1.7 - .15, .25, 1.25); op = 1 - np.exp(-((X - 7.5) / 1.3) ** 4) if c > 0 else 1 - .8 * np.exp(-((X - 27) / 1.1) ** 4) - .8 * np.exp(-((X - 6) / 1.0) ** 4)
            if c < 0: op = op * np.clip(np.abs(X - 53.5) - 5.5, 0, 1)
            else: op = op * np.clip(np.abs(X - 84) - 4, 0, 1)
            p = np.exp(-np.abs((Y - c - .18 * np.sin(X * .9)) / b) ** 2.4); kl = fbm(X * 2.6, Y * 2.6, 5, .62, 21); k2 = np.abs(fbm(X * 1.2, Y * 1.2, 4, .6, 77) - .5) * 2; Z += p * op * am * h * (.55 + .75 * kl + .25 * k2); S += p * op * .22 * fbm(X * 1.7, Y * 1.7, 4, .6, 5)
        # skottad trottoar till höger, trampad
        tr = np.exp(-((Y + 6.6) / 1.05) ** 6); Z -= tr * .035; S += tr * (.12 + .3 * np.clip(fbm(X * .5, Y * 1.1, 4, .6, 61) - .35, 0, 1)); tl = np.exp(-((Y - 7.6) / 1.1) ** 8); Z -= tl * .06; S += tl * .25
        # djup snö på parkeringen och gårdarna
        dj = np.clip((Y - 6.2) / 1.5, 0, 1) * np.clip((X - 67) / 2, 0, 1); Z += dj * (.22 + .12 * fbm(X * .3, Y * .3, 3, .5, 4)); return Z, S
    def spar(X, Y, Z, S, vag, storl=1.0):
        """Fotspår längs en väg"""
        fram = 0
        for (x0, y0), (x1, y1) in zip(vag, vag[1:]):
            d = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / d, (y1 - y0) / d; n = int(d / .66)
            for i in range(n):
                s = 1 if (fram + i) % 2 else -1; cx, cy = x0 + ux * i * .66 - uy * s * .13 + R.gauss(0, .04), y0 + uy * i * .66 + ux * s * .13 + R.gauss(0, .03); a = (X - cx) * ux + (Y - cy) * uy; b = -(X - cx) * uy + (Y - cy) * ux; r = (a / (.16 * storl)) ** 2 + (b / ((.055 + .012 * np.clip(a * 8, -1, 1)) * storl)) ** 2; Z -= .045 * np.exp(-r ** 2.5) - .014 * np.exp(-((r - 1.7) / .5) ** 2); S += .12 * np.exp(-r ** 2)
            fram += n
    delar = [(-14, 13, -8.4, 9.4, .028), (13 - .028, 34, -8.4, 9.4, .045), (34 - .045, 70, -9, 12, .09), (70 - .09, 135, -12, 60, .3), (44.1, 62.7, -40, -8.9, .16)]
    for k, (x0, x1, y0, y1, st) in enumerate(delar):
        X, Y = np.meshgrid(np.arange(x0, x1 + st, st), np.arange(y0, y1 + st, st), indexing='ij'); Z, S = hojd(X, Y)
        if k < 3:
            for v in ([(3, -1.7), (12, .1), (20, -.2), (27, 1.0)], [(-12, 7.4), (7.4, 7.2), (7.6, 3.9), (9, 0), (6, -4.4), (6, -6.2)], [(7, 5.2), (10, 3), (16, -.1), (27, -3), (27, -6.5), (44, -6.7)], [(-10, -6.4), (44, -6.8)], [(44, -6.2), (-10, -6.9)], [(18, 1.5), (30, 1.9), (52, 1.7)], [(12, 1.8), (19.5, 4.6), (26, 1.4)]):
                near = [v]; spar(X, Y, Z, S, v)
        rutnat(f'mark{k}', X, Y, Z, 'vag', S)
    X, Y = np.meshgrid(np.arange(130, 440, 4.0), np.arange(-180, 180, 4.0), indexing='ij'); Z = np.vectorize(berg)(X, Y) - .05; rutnat('berg', X, Y, Z, 'sno'); quad('sno', (-120, -90, -.12), (140, -90, -.12), (140, 110, -.12), (-120, 110, -.12))
    return hojd

def klumpar():
    """Lösa snöklumpar kring plogvallarna, i spåren och på trottoaren"""
    from mathutils import noise
    mallar = []
    for k in range(5):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1); o = bpy.context.object; o.name = f'klump{k}'
        for v in o.data.vertices: v.co *= .75 + .55 * noise.noise(v.co * 1.7 + Vector((k * 9, 0, 0))) + .16 * noise.noise(v.co * 5 + Vector((k * 5, 3, 0)))
        o.data.materials.append(MAT['sno']); o.data.shade_smooth(); o.location = (0, 0, -300 - k * 4); mallar.append(o)
    H = bygg.hojd
    for i in range(2600):
        x = -5 + 45 * R.random() ** 1.5; r = R.random()
        if r < .45: y = 4.7 + R.gauss(0, .62)
        elif r < .85: y = -4.7 + R.gauss(0, .6)
        else: y = R.uniform(-3.8, 3.8)
        if 11 < x < 25 and -4.4 < y < -1.9 or 26.5 < x < 43 and 1.9 < y < 4.3: continue
        s = min(.11, .012 + R.expovariate(38)) * (1 if r < .85 else .6); z = float(H(np.array([[x]]), np.array([[y]]))[0][0, 0]); o = bpy.data.objects.new('kl', R.choice(mallar).data); bpy.context.collection.objects.link(o); o.location = (x, y, z + s * .25); o.scale = (s, s * R.uniform(.7, 1.2), s * R.uniform(.6, .95)); o.rotation_euler = (R.uniform(0, 6), R.uniform(0, 6), R.uniform(0, 6))
def fastning(u=-1.0, v=-.6):
    """Snövallen framför spelaren, byggd av packade block. Renderas som ett eget lager."""
    st = .012; A, B = np.meshgrid(np.arange(-1.75, 1.75, st), np.arange(0, 1, .0085), indexing='ij')   # vinkel runt spelaren, varv runt tvärsnittet
    f = B * math.pi; hoj = 1.24 + .05 * fbm(A * 2, A * 0, 3, .5, 3) - .07 * np.exp(-(A / .22) ** 2); rr = 1.12 - .30 * np.cos(f) * np.where(f < 1.57, 1, 1); z = hoj - (1 - np.sin(f) ** .55) * hoj
    rr = 1.16 - .27 * np.sign(np.cos(f)) * np.abs(np.cos(f)) ** .6
    fog = np.minimum(np.abs(((A * 2.6 + .5 * np.floor(z / .31) % 1) % 1) - .5) * 2 / .10, np.abs(((z / .31) % 1) - .5) * 2 / .16); inne = np.clip(np.cos(f) + .15, 0, 1)
    rr = rr - .030 * np.clip(1 - fog, 0, 1) * (np.cos(f) > -.2) * -1 * (.5 + fbm(A * 5, B * 9, 3, .5, 40)); n = fbm(A * 7, B * 12, 5, .6, 8); n2 = fbm(A * 1.8, B * 3, 3, .5, 4); X = u + np.cos(A) * (rr + (n - .5) * .09 + (n2 - .5) * .1); Y = v + np.sin(A) * (rr + (n - .5) * .09 + (n2 - .5) * .1); Z = z + (n - .5) * .05 * np.sin(f) + (n2 - .5) * .05 * np.sin(f)
    o = [rutnat('vall', X, Y, Z, 'sno')]
    for a, d in ((-.62, 0), (-.50, .01), (-.56, .055), (.70, 0), (.83, -.01), (.95, .01), (.765, .055), (.89, .06), (1.25, 0), (-1.2, 0), (-1.08, .02)): r = .055; z0 = 1.225 + d * 1.35 + .045; klot('sno', (u + math.cos(a) * 1.15, v + math.sin(a) * 1.15, z0), r, 26, (1, 1, .95))
    o += tom('bollar'); return o
def snobollshog(x, y, n=14):
    for i in range(n): r = .06; lager = 0 if i < 9 else 1 if i < 13 else 2; klot('sno', (x + (i % 3 - 1) * .115 + (.05 if lager else 0), y + (i // 3 % 3 - 1) * .115, .1 + lager * .1), r * R.uniform(.9, 1.1), 14)

def bygg(snabb=False):
    bpy.ops.wm.read_factory_settings(use_empty=True); material()
    n = N('markis'); n.klar(n('BsdfPrincipled', {'Base Color': rgb('#1f3f6e'), 'Roughness': .8})); n = N('gul_lack'); n.klar(n('BsdfPrincipled', {'Base Color': rgb('#e0a60f'), 'Roughness': .4})); n = N('skylt_plat'); n.klar(n('BsdfPrincipled', {'Base Color': rgb('#c9ccd0'), 'Roughness': .5}))
    kafe(); fargaren(); rodahuset(); elhuset(); tom('hus'); fjarran(); tom('fjarr'); skog()
    # det som snön ska lägga sig på
    sno = []; sno += bil(14.6, -3.05, .03, 'lack0'); sno += bil(22.4, -3.1, -.02, 'lack2', False); sno += bil(29.6, 3.15, math.pi + .04, 'lack1'); sno += bil(40.5, 3.1, math.pi - .02, 'lack3', False); sno += bil(80, 17, 1.6, 'lack2'); sno += bil(84, 17.3, 1.55, 'lack0', False)
    for x in (2.2, 4.9): pass
    sak(); snobollshog(4.2, 1.9); snobollshog(17.5, 4.1); nya = tom('sak'); sno += [o for o in nya if o.data.materials[0].name in ('sak', 'tra', 'jarn', 'gul_lack', 'mork_ram')]
    snolager('snosaker', sno, 8.5, 43.5, -8.0, 5.6, .035 if not snabb else .06, .15)
    snolager('snoracke', [o for o in bpy.data.objects if o.name.startswith('hus_vit')], -14, 21, 5.85, 6.15, .03, .06, zmin=.9, ztak=1.4)
    for x, y, s in ((3.6, -5.3, 1), (24.8, 5.2, -1), (36, -5.4, 1), (68, 6.4, -1), (76, -5.6, 1), (100, 6, -1), (122, -5.6, 1)): gatlykta(x, y, s)
    for u in (18.5, 43, 70, 100): overgata(u)
    bygg.hojd = None; julgran(53.4, -11.5, 7.5); trad(22.6, 10.3, 7, 4) if False else None; trad(70.5, 13.5, 9, 5); trad(76, 24, 8, 6); trad(-9, 0, 1, 3) if False else None; trad(120, 12, 9, 8); trad(140, 14, 10, 11); trad(47.5, -14, 8.5, 21); tom('pynt'); bygg.hojd = mark(); klumpar(); tom('m2')

def himmel():
    """Blå timmen: djupblått uppe, kallt ljus vid horisonten, en sista rest av rosa i öster"""
    w = bpy.data.worlds.new('himmel'); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); s = N.__new__(N); s.t = t
    ut = t.nodes.new('ShaderNodeOutputWorld'); g = s('TexCoord', ut='Generated'); xyz = s('SeparateXYZ', {0: g}, ut=None); z = xyz.outputs[2]
    n = s('ValToRGB', {'Fac': z}, ut=None); e = n.color_ramp.elements; e[0].position = 0; e[0].color = (.36, .33, .42, 1); e[1].position = 1; e[1].color = (.028, .06, .165, 1)
    for p, c in ((.05, (.40, .36, .46, 1)), (.13, (.27, .33, .52, 1)), (.32, (.12, .20, .42, 1))): q = e.new(p); q.color = c
    skal = s('Mapping', {'Vector': g, 'Scale': (1.0, 1.4, 5.0)}); moln = s.ramp(s('TexNoise', {'Vector': skal, 'Scale': 2.2, 'Detail': 9.0, 'Roughness': .6, 'Distortion': .5}), .42, .74); farg = s.mix(s.math('MULTIPLY', moln, .75), n.outputs[0], s.mix(s.ramp(z, .02, .3), (.50, .36, .42, 1), (.085, .12, .24, 1)))
    b = s('Background', {0: farg, 1: .34}); t.links.new(b, ut.inputs[0])
