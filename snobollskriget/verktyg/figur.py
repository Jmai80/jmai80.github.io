"""Skulpterar en vinterklädd figur som avståndsfält och skriver figur.bin: läge, normal, uv, del+skugga, ben+vikter.
x = figurens vänster, y = upp, z = framåt. Meter."""
import numpy as np, json, struct, sys
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
def _h(a, b, c, f): q = (a * 374761393 + b * 668265263 + c * 1440662683 + f * 974711) & 0x7fffffff; q = ((q ^ (q >> 13)) * 1274126177) & 0x7fffffff; return ((q ^ (q >> 16)) & 0xffff) / 65535
def brus(p, s, f=0):
    q = p * s; i = np.floor(q).astype(np.int64); t = q - i; t = t * t * (3 - 2 * t); r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): r = r + _h(i[..., 0] + a, i[..., 1] + b, i[..., 2] + c, f) * (t[..., 0] if a else 1 - t[..., 0]) * (t[..., 1] if b else 1 - t[..., 1]) * (t[..., 2] if c else 1 - t[..., 2])
    return r
def fbm(p, s, o=3, f=0): return sum(brus(p, s * 2 ** i, f + i) * .5 ** i for i in range(o)) / sum(.5 ** i for i in range(o))
def veck(p, s, f=0): return (1 - np.abs(2 * fbm(p + .06 * np.stack([fbm(p, s * .7, 2, f + 9), fbm(p, s * .7, 2, f + 19), fbm(p, s * .7, 2, f + 29)], -1), s, 2, f) - 1)) ** 3
L = lambda v: np.sqrt((v * v).sum(-1))
A = lambda *v: np.array(v, float)
def kapsel(p, a, b, ra, rb, platt=None):
    d = b - a; t = np.clip(((p - a) @ d) / (d @ d), 0, 1); q = p - a - t[..., None] * d
    if platt is not None: q = q * platt
    return L(q) - (ra + (rb - ra) * t), t
def ell(p, c, r): q = (p - c) / r; k = L(q); return (k - 1) * min(r) * (.6 + .4 * np.clip(k, 0, 1.6))
def su(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def ss(a, b, k): return -su(-a, b, k)
def spegla(p): q = p.copy(); q[..., 0] = np.abs(q[..., 0]); return q
AXEL, ARMB, HAND = A(.185, 1.395, 0), A(.365, 1.18, 0), A(.532, .982, .01); HOFT, KNA, FOT = A(.098, .90, 0), A(.116, .50, .012), A(.12, .10, -.012)
kudde = lambda t, n: np.abs(np.sin(np.pi * t * n)) ** .55

def jacka(p, fin):
    s = spegla(p); y = p[..., 1]
    q = np.stack([p[..., 0], np.zeros_like(y), p[..., 2]], -1); bredd = np.interp(y, [.74, .80, .95, 1.10, 1.28, 1.38, 1.45, 1.52], [.185, .192, .182, .178, .205, .19, .125, .10]); djup = np.interp(y, [.74, .80, .95, 1.10, 1.28, 1.38, 1.45, 1.52], [.140, .150, .142, .138, .152, .135, .105, .095])
    k = np.sqrt((p[..., 0] / bredd) ** 2 + ((p[..., 2] - .005) / djup) ** 2); b = (k - 1) * np.minimum(bredd, djup) * .92; b = np.maximum(b, np.maximum(.765 - y, y - 1.50)); b = b - .014
    pu = kudde((y - .80) / .72, 6.2); b = b - .019 * pu
    a1, t1 = kapsel(s, AXEL, ARMB, .083, .074); a2, t2 = kapsel(s, ARMB, HAND, .074, .062); arm = np.minimum(a1 - .015 * kudde(t1 + .12, 2.9), a2 - .014 * kudde(t2 + .1, 3)); d = su(b, arm, .045)
    d = su(d, ell(p, A(0, 1.455, -.105), (.135, .085, .075)), .05); d = su(d, kapsel(s, A(0, 1.50, -.075), A(.10, 1.475, .03), .045, .035)[0], .035)      # huva i nacken
    d = d - .010 * veck(p, 15, 3) + .006
    if fin: d = d - .0035 * veck(p, 46, 7) - .0012 * fbm(p, 160, 2, 5)
    z = np.abs(p[..., 0]); d = d + .010 * np.exp(-(z / .012) ** 2) * (p[..., 2] > .05) * (y < 1.44); return d
def byxor(p, fin):
    s = spegla(p); a, t = kapsel(s, HOFT, KNA, .108, .084); b, u = kapsel(s, KNA, FOT + A(0, .10, 0), .084, .084); d = su(a, b, .03); d = su(d, ell(p, A(0, .90, -.01), (.175, .12, .125)), .05); y = p[..., 1]
    kn = np.exp(-((y - .50) / .10) ** 2) + np.exp(-((y - .24) / .08) ** 2) * 1.4 + np.exp(-((y - .84) / .05) ** 2); d = d - (.006 + .013 * kn) * veck(p * A(1, 1.9, 1), 11, 21)
    if fin: d = d - .003 * veck(p, 40, 27) - .001 * fbm(p, 170, 2, 5)
    return np.maximum(np.maximum(d, .165 - y), np.where(y < .84, .013 - np.abs(p[..., 0]), -1) + np.clip((y - .78) / .06, 0, 1) * -.03)
def skor(p, fin):
    s = spegla(p); q = s - FOT; d, _ = kapsel(s, FOT + A(0, .13, 0), FOT + A(0, 0, 0), .082, .07); r = np.stack([q[..., 0], q[..., 1] + .045, q[..., 2] - .062], -1); lb = np.abs(r) - A(.030, .020, .088); f = L(np.maximum(lb, 0)) + np.minimum(lb.max(-1), 0) - .036; d = su(d, f, .04)
    d = su(d, np.sqrt((L(q[..., [0, 2]]) - .078) ** 2 + (q[..., 1] - .13) ** 2) - .022, .015); sula = np.exp(-((p[..., 1] - .034) / .006) ** 2); d = d + .005 * sula; d = np.maximum(d, .004 - p[..., 1])
    sn = (np.abs(np.sin((q[..., 1] * 60 + q[..., 2] * 40))) ** 8) * (np.abs(q[..., 0]) < .028) * (q[..., 2] > .04) * (q[..., 1] > -.02); return d - .005 * sn - (.003 * veck(p, 30, 8) if fin else 0)
_ad = (HAND - ARMB) / np.linalg.norm(HAND - ARMB)
def vante(p, fin):
    s = spegla(p); c = HAND + _ad * .075; e1 = _ad; e2 = A(0, 0, 1.); e3 = np.cross(e1, e2); q = np.stack([(s - c) @ e1, (s - c) @ e2, (s - c) @ e3], -1); d = ell(q, A(.012, 0, 0), (.098, .058, .040)); t, _ = kapsel(q, A(-.03, .04, 0), A(.035, .088, .004), .026, .021); d = su(d, t, .022); m, _ = kapsel(q, A(-.11, 0, 0), A(-.055, 0, 0), .060, .050); d = su(d, m, .012)
    return d - (.0022 * np.abs(np.sin(q[..., 0] * 330)) * (q[..., 0] < -.05) + .0016 * fbm(p, 120, 2, 3) if fin else 0)
def halsduk(p, fin):
    y = p[..., 1] - .30 * np.maximum(p[..., 2] - .03, 0); r = np.sqrt((p[..., 0] / 1.0) ** 2 + ((p[..., 2] - .008) / .94) ** 2); an = np.arctan2(p[..., 0], p[..., 2]); d = 9
    for h, R, w, f in ((1.475, .098, .044, .2), (1.525, .088, .040, 1.8), (1.44, .112, .038, 3.0)): d = su(d, np.sqrt((r - R) ** 2 + ((y - h - .012 * np.sin(an * 1.0 + f)) * .92) ** 2) - w, .008)
    k, _ = kapsel(p, A(.055, 1.47, .125), A(.085, 1.13, .185), .052, .060, A(1, 1, 2.6)); d = su(d, k, .015); fr = (p[..., 1] < 1.10) * .02 * (np.sin(p[..., 0] * 420) > .1); d = d + fr
    rib = np.sin((an * 24 if False else y * 420)); return d - .006 * veck(p, 20, 14) - (.0012 * rib if fin else 0)
HU = A(0, 1.635, .008)
def ansikte(p, fin):
    s = spegla(p); d = ell(p, HU, (.076, .112, .094)); d = su(d, ell(p, HU + A(0, -.05, .02), (.058, .068, .076)), .03); d = su(d, kapsel(p, HU + A(0, .015, .09), HU + A(0, -.022, .108), .011, .015)[0], .014); d = su(d, ell(s, HU + A(.036, -.028, .062), (.028, .024, .026)), .025); d = ss(d, ell(s, HU + A(.032, .014, .098), (.021, .012, .012)), .012); return d
def mossa(p, fin):
    q = p - HU; an = np.arctan2(q[..., 0], q[..., 2] + .01); d = ell(p, HU + A(0, .030, -.012), (.101, .128, .115)); lut = q[..., 1] + .22 * q[..., 2] * -1; d = np.maximum(d, .022 - (q[..., 1] - .10 * q[..., 2] * -1 - .0)); r = np.sqrt((q[..., 0] / .098) ** 2 + ((q[..., 2] + .010) / .112) ** 2); h = q[..., 1] + .05 * -q[..., 2] * -1
    kant = np.sqrt((np.maximum(np.abs((r - 1) * .1), 0) / .017) ** 2 + ((h - .052) / .034) ** 2); d = su(d, (kant - 1) * .017, .006); rib = np.abs(np.sin(an * 26)) ** .7; d = d - .0035 * rib * (h < .10) - (.002 * np.sin(q[..., 1] * 300) * (h > .09) if fin else 0) - .004 * veck(p, 17, 41) * (h > .08); return d
def tofs(p, fin): q = p - A(0, 1.815, -.012); r = L(q); u = q / (r[..., None] + 1e-6); return r - .047 - .020 * brus(u, 13, 3) - (.008 * brus(u, 34, 5) if fin else 0)
def glasogon(p, fin):
    q = p - HU - A(0, .014, .0); r = np.sqrt((q[..., 0] / .092) ** 2 + (q[..., 2] / .112) ** 2); sk = (np.abs(r - 1.0) * .1 - .013); hj = np.abs(q[..., 1]) - (.038 - .010 * np.exp(-(q[..., 0] / .016) ** 2) * (q[..., 1] < 0)); d = np.maximum(sk, np.maximum(hj, -q[..., 2] + .030)); return su(d, d + .001, .01) - .004
def visir(p, fin): q = p - HU - A(0, .014, .0); r = np.sqrt((q[..., 0] / .098) ** 2 + (q[..., 2] / .119) ** 2); hj = np.abs(q[..., 1]) - (.031 - .010 * np.exp(-(q[..., 0] / .016) ** 2) * (q[..., 1] < 0)); return np.maximum(np.abs(r - 1.0) * .1 - .0105, np.maximum(hj, -q[..., 2] + .040)) - .002
def rem(p, fin): q = p - HU - A(0, .030, -.004); r = np.sqrt((q[..., 0] / .110) ** 2 + (q[..., 2] / .129) ** 2); return np.maximum(np.abs(r - 1.0) * .11 - .004, np.maximum(np.abs(q[..., 1]) - .015, q[..., 2] - .045)) - .001

BEN = ['hoft', 'rygg', 'brost', 'nacke', 'huvud', 'overarmV', 'underarmV', 'handV', 'overarmH', 'underarmH', 'handH', 'larV', 'vadV', 'fotV', 'larH', 'vadH', 'fotH']
sp = lambda v: v * A(-1, 1, 1)
SEG = {'hoft': (A(0, .84, 0), A(0, .98, 0)), 'rygg': (A(0, 1.00, 0), A(0, 1.14, 0)), 'brost': (A(0, 1.18, 0), A(0, 1.36, 0)), 'nacke': (A(0, 1.45, 0), A(0, 1.52, 0)), 'huvud': (A(0, 1.58, 0), A(0, 1.76, 0)), 'overarmV': (AXEL + .15 * (ARMB - AXEL), ARMB), 'underarmV': (ARMB, HAND), 'handV': (HAND, HAND + _ad * .15), 'larV': (HOFT + A(0, -.06, 0), KNA), 'vadV': (KNA, FOT + A(0, .06, 0)), 'fotV': (FOT, FOT + A(0, -.05, .13))}
for k in list(SEG):
    if k.endswith('V'): SEG[k[:-1] + 'H'] = tuple(sp(q) for q in SEG[k])
LEDER = {'hoft': A(0, .92, 0), 'rygg': A(0, 1.03, 0), 'brost': A(0, 1.17, 0), 'nacke': A(0, 1.43, 0), 'huvud': A(0, 1.53, 0), 'overarmV': AXEL, 'underarmV': ARMB, 'handV': HAND, 'larV': HOFT, 'vadV': KNA, 'fotV': FOT}
for k in list(LEDER):
    if k.endswith('V'): LEDER[k[:-1] + 'H'] = sp(LEDER[k])
#  del: (funktion, låda, rutstorlek, delnummer, tillåtna ben)
DEL = [
 (jacka, ((-.64, .74, -.22), (.64, 1.56, .22)), .0125, 0, ['hoft', 'rygg', 'brost', 'nacke', 'overarm', 'underarm']), (byxor, ((-.25, .15, -.16), (.25, 1.0, .16)), .014, 2, ['hoft', 'lar', 'vad']), (skor, ((-.23, -.01, -.12), (.23, .29, .22)), .011, 3, ['vad', 'fot']),
 (vante, ((-.68, .80, -.10), (.68, 1.06, .13)), .0085, 4, ['underarm', 'hand']), (halsduk, ((-.17, 1.05, -.16), (.17, 1.60, .25)), .0095, 5, ['brost', 'nacke', 'huvud']), (ansikte, ((-.1, 1.5, -.05), (.1, 1.76, .14)), .0075, 7, ['huvud']),
 (mossa, ((-.13, 1.63, -.16), (.13, 1.81, .15)), .0085, 6, ['huvud']), (tofs, ((-.09, 1.73, -.10), (.09, 1.90, .08)), .0085, 10, ['huvud']), (glasogon, ((-.12, 1.58, .01), (.12, 1.71, .15)), .006, 8, ['huvud']), (visir, ((-.12, 1.58, .03), (.12, 1.71, .15)), .006, 9, ['huvud']), (rem, ((-.13, 1.63, -.16), (.13, 1.70, .07)), .007, 8, ['huvud'])]
def mesh(f, lada, st):
    a, b = map(np.array, lada); ax = [np.arange(a[i], b[i] + st, st) for i in range(3)]; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); v, t, _, _ = marching_cubes(f(g, False), 0, spacing=(st,) * 3); v = v + a; e = .0016
    n = np.stack([f(v + A(*(e * (i == k) for k in range(3))), True) - f(v - A(*(e * (i == k) for k in range(3))), True) for i in range(3)], -1); n /= L(n)[:, None] + 1e-9; return v, t[:, ::-1] if False else t, n
def vikter(v, ben):
    namn = [b for b in BEN if any(b == q or b[:-1] == q for q in ben)]; D = []
    for b in namn:
        p, q = SEG[b]; d = kapsel(v, p, q, 0, 0)[0]
        if b[-1] in 'VH' and b not in BEN[:5]: d = d + np.maximum(0, (-v[:, 0] if b[-1] == 'V' else v[:, 0])) * 3
        if b.startswith('overarm'): d = d + np.maximum(0, .225 - np.abs(v[:, 0])) * 2.2
        if b == 'brost' and 'overarm' in ben: d = np.maximum(d - .125, 0)
        if b in ('rygg', 'hoft') and 'overarm' in ben: d = np.maximum(d - .125, 0) + np.maximum(0, np.abs(v[:, 0]) - .245) * 3
        D.append(d)
    D = np.stack(D, -1); w = np.exp(-(D - D.min(-1, keepdims=True)) / .022); i = np.argsort(-w, -1)[:, :4]; w = np.take_along_axis(w, i, -1); 
    if i.shape[1] < 4: i = np.pad(i, ((0, 0), (0, 4 - i.shape[1]))); w = np.pad(w, ((0, 0), (0, 4 - w.shape[1])))
    w /= w.sum(-1, keepdims=True); return np.array([BEN.index(b) for b in namn])[i], w
def ihop(delar, ut, extra=None):
    V, T, Nn, U, C, I, W = [], [], [], [], [], [], []; k = 0
    for f, l, st, nr, ben in delar:
        v, t, n = mesh(f, l, st); 
        if nr == 0: d = np.zeros(len(v), int)
        elif nr == 3: d = np.full(len(v), 3)
        else: d = np.full(len(v), nr)
        i, w = vikter(v, ben)
        if nr in (0, 4): arm = (np.abs(v[:, 0]) > .21); s = spegla(v); t_ = (s - AXEL) @ _ad; q = s - AXEL - t_[:, None] * _ad; an = np.arctan2(q[:, 2], q @ np.cross(_ad, A(0, 0, 1.))); uv = np.where(arm[:, None], np.stack([an / 6.2832 * .5, t_], -1), np.stack([np.arctan2(v[:, 0], v[:, 2]) / 6.2832 * 1.1, v[:, 1]], -1))
        elif nr in (2, 3): uv = np.stack([np.arctan2(np.abs(v[:, 0]) - .105, v[:, 2]) / 6.2832 * .6, v[:, 1]], -1)
        else: uv = np.stack([np.arctan2(v[:, 0], v[:, 2]) / 6.2832 * .62, v[:, 1]], -1)
        V.append(v); T.append(t + k); Nn.append(n); U.append(uv); C.append(d); I.append(i); W.append(w); k += len(v); print(f.__name__, len(v), len(t))
    V, T, Nn, U, C, I, W = [np.concatenate(q) for q in (V, T, Nn, U, C, I, W)]
    # skugga i veck och skrymslen: räkna hur mycket yta som ligger i halvrymden ovanför
    tr = cKDTree(V); ao = np.ones(len(V))
    for r, vk in ((.035, .5), (.09, .6)):
        nb = tr.query_ball_point(V, r, workers=1); 
        for a, q in enumerate(nb): d = V[q] - V[a]; l = L(d) + 1e-5; c = (d @ Nn[a]) / l; m = l > .012; ao[a] -= vk * min(1, np.maximum(c[m] - .12, 0).sum() / max(12, m.sum()) * 1.9) if m.any() else 0
    ao = np.clip(ao, .12, 1)
    # packa
    lo, hi = V.min(0), V.max(0); P = np.round((V - lo) / (hi - lo) * 65535).astype('<u2'); NN = np.round(Nn * 127).astype('i1'); W8 = np.round(W * 255).astype(int); W8[np.arange(len(W8)), W8.argmax(1)] += 255 - W8.sum(1)
    b = [np.pad(P, ((0, 0), (0, 1))).astype('<u2').tobytes(), np.pad(NN, ((0, 0), (0, 1))).astype('i1').tobytes(), np.round((U * 4096)).astype('<i2').tobytes(), np.stack([C, np.round(ao * 255), C * 0, C * 0], -1).astype('u1').tobytes(), I.astype('u1').tobytes(), W8.astype('u1').tobytes(), T.astype('<u4').tobytes()]
    h = json.dumps({'n': len(V), 't': len(T), 'lo': lo.tolist(), 'hi': hi.tolist(), 'ben': BEN, 'leder': {k: v.tolist() for k, v in LEDER.items()}, **(extra or {})}).encode(); h += b' ' * (-len(h) % 4)
    open(ut, 'wb').write(struct.pack('<I', len(h)) + h + b''.join(b)); print(ut, len(V), 'punkter', len(T), 'trianglar', sum(map(len, b)) // 1024, 'kB')
if __name__ == '__main__':
    import os; U = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data'); os.makedirs(U, exist_ok=True); [ihop([(f, l, st * k, nr, b) for f, l, st, nr, b in DEL], U + n) for k, n in ((1.3, "/figur.bin"), (2.1, "/figur_lod.bin"))]
    arm = lambda p, f: np.maximum(jacka(p, f), .43 - p[..., 0]); hand = lambda p, f: np.maximum(vante(p, f), -p[..., 0])
    arm.__name__, hand.__name__ = 'arm', 'hand'; ihop([(arm, ((.38, .9, -.12), (.66, 1.26, .12)), .006, 0, ['underarm']), (hand, ((.40, .78, -.10), (.70, 1.08, .14)), .0045, 4, ['underarm', 'hand'])], U + '/arm.bin')
