#!/usr/bin/env python3
"""Sätter ihop Spånköping.  python3 bygg.py          skriver index.html
                            python3 bygg.py --prov   skriver test/prov.html med krokar för robotproven"""
import base64, glob, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
las = lambda f: open(f, encoding='utf8').read()
prov = '--prov' in sys.argv
css = ''.join("@font-face{font-family:Skylt;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}\n"
              % (w, base64.b64encode(open(f'src/skylt{w}.woff2', 'rb').read()).decode()) for w in (600, 700, 800))
js = '\n'.join(las(f).rstrip() for f in sorted(glob.glob('src/[0-9]*.js')))
if prov: js += '\n' + las('test/testkrok.js')
sida = las('src/sida.html').replace('{{FONT}}', css.strip()).replace('{{BOKST}}', las('src/bokstaver.json')).replace('{{JS}}', js)
if prov: sida = sida.replace('<head>', '<head>\n<base href="../">')
ut = 'test/prov.html' if prov else 'index.html'
open(ut, 'w', encoding='utf8').write(sida)
print(ut, len(sida.encode()) // 1024, 'kB')
