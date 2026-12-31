import json,os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
U='/home/claude/jmai80.github.io/vr/epa/varld/';a=json.load(open('atlas.json'));A,P=a['A'],a['PAD']
im=Image.new('RGBA',(A,A),(128,128,128,255))
for t in a['en']:
    q=Image.open(f"ut/tex{t['i']}.png").convert('RGBA').resize((t['aw'],t['ah']),Image.LANCZOS);x,y,w,h=t['ax'],t['ay'],t['aw'],t['ah']
    # kanten dras ut så att grannbilden inte läcker in
    for box,size,pos in [((0,0,w,1),(w,P),(x,y-P)),((0,h-1,w,h),(w,P),(x,y+h)),((0,0,1,h),(P,h),(x-P,y)),((w-1,0,w,h),(P,h),(x+w,y))]: im.paste(q.crop(box).resize(size),pos)
    im.paste(q,(x,y))
im.save(U+'atlas.webp',quality=86,method=5)
n=len(a['plattor']);s=Image.new('RGBA',(256,256*n))
for k,i in enumerate(a['plattor']): s.paste(Image.open(f'ut/tex{i}.png').convert('RGBA').resize((256,256),Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM),(0,256*k))
s.save(U+'plattor.webp',quality=88,method=5)
w,h=json.load(open('mark.json'));m=Image.frombytes('RGB',(w,h),open('mark.raw','rb').read());m.save(U+'mark.webp',quality=82,method=5)
im.convert('RGB').resize((900,900)).save('p0.png');m.resize((1300,690)).save('p1.png')
