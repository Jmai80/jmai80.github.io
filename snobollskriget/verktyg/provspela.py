"""En enda fil att provspela: python verktyg/provspela.py ut.html"""
import base64, sys, os, re; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); s = open('index.html').read(); T = {'webp': 'image/webp', 'bin': 'application/octet-stream'}
d = ','.join(f'"{n}":"data:{T[n.split(".")[-1]]};base64,{base64.b64encode(open("data/" + n, "rb").read()).decode()}"' for n in sorted(os.listdir('data')))
s = s.replace('<link rel="stylesheet" href="style.css">', '<style>' + open('style.css').read() + '</style>').replace('<script src="spel.js"></script>', '<script>window.SNODATA={' + d + '}</script><script>' + open('spel.js').read().replace('</script', '<\\/script') + '</script>'); open(sys.argv[1], 'w').write(s); print(len(s) // 1024, 'kB')
