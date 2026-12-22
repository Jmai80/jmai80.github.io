"""Gör spelets bakgrund av renderingarna: pano.webp, djup.webp, vall.webp, ljus.bin. python baka.py pano.exr vall.exr [mapp]"""
import sys, numpy as np; from PIL import Image; import framkalla as F, os
U = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data'); EXP = 2.9
c, z = F.lager(F.las(sys.argv[1])); g = F.framkalla(c, z, EXP); im = Image.fromarray((np.clip(g + np.random.default_rng(1).normal(0, .0035, g.shape), 0, 1) * 255 + .5).astype(np.uint8)); im.save(U + '/pano.webp', quality=95, method=6); im.resize((im.width * 3 // 4, im.height * 3 // 4), Image.LANCZOS).save(U + '/pano_liten.webp', quality=94, method=6)
h, w = z.shape; q = z[:h // 2 * 2, :w // 2 * 2].reshape(h // 2, 2, w // 2, 2).min((1, 3)); t = np.clip(np.log(np.clip(q, .5, 500) / .5) / np.log(1000), 0, 1); k = np.round(t * 16383).astype(np.uint16); Image.fromarray(np.stack([(k >> 6), (k & 63) * 4, k * 0], -1).astype(np.uint8)).save(U + '/djup.webp', lossless=True, method=6)
v, zv = F.lager(F.las(sys.argv[2])); a = F.lager.alfa; F.lager.mist = None; vv = v / np.maximum(a, 1e-3)[..., None] * (a[..., None] > .01); e = F.tonkurva(vv * EXP * 1.25); s = np.where(e <= .0031308, e * 12.92, 1.055 * np.maximum(e, 1e-6) ** (1 / 2.4) - .055); s = np.clip((s - .5) * 1.05 + .5, 0, 1)
Image.fromarray((np.dstack([s, a]) * 255 + .5).astype(np.uint8)).resize((3072, int(round(3072 * a.shape[0] / a.shape[1]))), Image.LANCZOS).save(U + '/vall.webp', quality=84, method=6)
# omgivningsljus: 128x64 runt om, bakom spelaren speglas gatan
W, H = 128, 64; ut = np.zeros((H, W, 3), np.float32); lon0, lon1, lat0, lat1 = -85, 85, -50, 50; lum = np.minimum(c, 30)
import math
small = lum[:h // 16 * 16, :w // 16 * 16].reshape(h // 16, 16, w // 16, 16, 3).mean((1, 3))
for y in range(H):
    la = 90 - (y + .5) / H * 180
    for x in range(W):
        lo = (x + .5) / W * 360 - 180; lo = lo if abs(lo) <= 90 else (180 - abs(lo)) * np.sign(lo); fx = (np.clip(lo, lon0, lon1) - lon0) / (lon1 - lon0) * (small.shape[1] - 1); fy = (lat1 - np.clip(la, lat0, lat1)) / (lat1 - lat0) * (small.shape[0] - 1); ut[y, x] = small[int(fy), int(fx)]
np.concatenate([ut, np.ones((H, W, 1), np.float32)], -1).astype('<f4').tofile(U + '/ljus.bin'); print({f: os.path.getsize(U + '/' + f) // 1024 for f in os.listdir(U)})
