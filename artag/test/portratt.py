# Ritar om porträtten i menyn när någon roddare i src/stil.js ändrats.
# Starta "python3 -m http.server 8123" i repots rot, kör sedan: python3 artag/test/portratt.py  ->  artag/bilder/roddare.webp
from playwright.sync_api import sync_playwright
from PIL import Image
import base64, io, os
UT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bilder')
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); pg=b.new_page(viewport={"width":640,"height":400}); pg.set_default_timeout(200000); pg.on("pageerror",lambda e:print("FEL",str(e)[:900])); pg.add_init_script("window.__stilla=1"); pg.goto("http://localhost:8123/artag/",wait_until="domcontentloaded")
    pg.wait_for_function("window.artag&&artag.lage==='meny'&&document.getElementById('stapel').style.width==='100%'")
    U=pg.evaluate("""()=>{const f=artag,T=f.T,R=f.R,ut=[],sc=new T.Scene();sc.environment=f.S.environment;sc.environmentIntensity=.75;const a=new T.DirectionalLight('#fff1dc',2.7),h=new T.HemisphereLight('#eaf3ff','#8a7a6a',1.5),k=new T.DirectionalLight('#cfe0ff',2.2);a.position.set(1.6,2.2,3);k.position.set(-2.4,1.6,-2);sc.add(a,h,k);const cam=new T.PerspectiveCamera(13.4,1,.1,20);cam.layers.enable(1);R.setSize(512,512,false);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92;
      f.ROD.forEach((o,i)=>{f.valj(i,true);const P=f.jag.p,g=P.g,par=g.parent;for(let q=0;q<4;q++)f.bild(.0167,false);sc.add(g);g.position.set(0,0,0);g.rotation.set(0,0,0);P.bal.rotation.set(0,0,0);P.huvud.rotation.set(-.02,.10,.03);P.blick[0]=-.15;P.ansikte(.6-P.fas+39,1,0);for(const q of P.arm)q.mal.set(q.s*.24,.02,.12);P.armar();g.updateMatrixWorld(true);cam.position.set(.42,.80,2.35);cam.lookAt(.004,.688,0);cam.updateMatrixWorld();R.setRenderTarget(null);const c=new T.Color(o.farg).lerp(new T.Color('#ffffff'),.16);R.setClearColor(c,1);R.clear();R.render(sc,cam);ut.push(R.domElement.toDataURL('image/png'));par.add(g);g.position.set(0,.335,.16);g.rotation.y=Math.PI});return ut}""")
    b.close()
n=176; W=Image.new('RGB',(n*len(U),n))
for i,u in enumerate(U): W.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((n,n),Image.LANCZOS),(i*n,0))
os.makedirs(UT,exist_ok=True); W.save(os.path.join(UT,'roddare.webp'),quality=88,method=6); print(W.size)
