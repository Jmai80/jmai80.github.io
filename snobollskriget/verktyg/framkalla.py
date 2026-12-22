"""Gör en färdig bild av renderingen: dis, glöd och filmisk tonkurva. python framkalla.py in.exr ut.png [exponering]"""
import sys, numpy as np, OpenEXR
from PIL import Image
def las(p):
    f = OpenEXR.File(p); k = f.parts[0].channels if len(f.parts) == 1 else {a: b for q in f.parts for a, b in q.channels.items()}; ut = {}
    for n, c in k.items(): ut[n] = c.pixels
    return ut
def lager(d):
    comb = next(v for k, v in d.items() if 'Combined' in k and v.ndim == 3) if any('Combined' in k and v.ndim == 3 for k, v in d.items()) else np.stack([next(v for k, v in d.items() if k.endswith('Combined.' + c)) for c in 'RGB'], -1)
    z = next(v for k, v in d.items() if 'Depth' in k or k.endswith('.Z')); m = next((v for k, v in d.items() if 'Mist' in k), None); lager.mist = None if m is None else np.squeeze(m).astype(np.float32); lager.alfa = comb[..., 3] if comb.shape[-1] > 3 else None; return comb[..., :3].astype(np.float32), np.squeeze(z).astype(np.float32)
def sudd(a, s):
    r = int(s * 2.5); x = np.arange(-r, r + 1); k = np.exp(-x * x / (2 * s * s)); k /= k.sum()
    for ax in (0, 1): p = np.pad(a, [(r, r) if i == ax else (0, 0) for i in range(3)], mode='edge'); c = np.cumsum(p, ax) if False else None; a = np.apply_along_axis(lambda q: np.convolve(q, k, 'valid'), ax, p)
    return a
def glod(a, W):
    ljus = np.minimum(np.maximum(a - 1.2, 0), 14); ut = np.zeros_like(a); im = ljus
    for steg, vikt in ((2, .10), (4, .09), (8, .08), (16, .05), (32, .03)):
        h, w = a.shape[0] // steg, a.shape[1] // steg; m = ljus[:h * steg, :w * steg].reshape(h, steg, w, steg, 3).mean((1, 3)); m = sudd(m, 1.6 * W / 4096 * 2 + .8)
        q = np.stack([np.asarray(Image.fromarray(m[..., c]).resize((a.shape[1], a.shape[0]), Image.BICUBIC)) for c in range(3)], -1); ut += np.maximum(q, 0) * vikt
    return ut
def tonkurva(x):
    # Hable/ACES-liknande per kanal med lite färgbevarande i högdagrar
    l = x.max(-1, keepdims=True) + 1e-6; f = lambda v: np.clip((v * (2.51 * v + .03)) / (v * (2.43 * v + .59) + .14), 0, 1); a = f(x); b = x / l * f(l); return a * .6 + b * .4
def framkalla(comb, z, exp=1.0, W=None):
    W = W or comb.shape[1]; m = lager.mist; dis = ((1 - np.exp(-m * 420 / 230)) * np.where(m > .985, 0, .85) + np.where(m > .985, .10, 0))[..., None] if m is not None else 0; dfarg = np.array([.052, .066, .115], np.float32); a = comb * (1 - dis) + dfarg * dis; a = a + glod(a, W); a = tonkurva(a * exp); g = np.where(a <= .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-6) ** (1 / 2.4) - .055)
    g = np.clip((g - .5) * 1.05 + .5, 0, 1); return g
if __name__ == '__main__':
    c, z = lager(las(sys.argv[1])); g = framkalla(c, z, float(sys.argv[3]) if len(sys.argv) > 3 else 1.6); Image.fromarray((g * 255 + .5).astype(np.uint8)).save(sys.argv[2]); print(c.shape, 'medel', c.mean(), 'z', z.min(), np.median(z))
