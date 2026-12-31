# Vorläufige Bilder für den Parkplatz, bis die gerechneten da sind (pk/).
#   python3 platzhalter.py            schreibt nach web/aus/, was in pk/ noch fehlt
import os,io,struct,math,glob
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
HIER=os.path.dirname(os.path.abspath(__file__));AUS=os.path.join(HIER,'web','aus');e=lambda *p:os.path.join(HIER,*p);da=lambda f:os.path.exists(e('pk',f))
def weg(n=24):
    A,B=[Image.open(e(f)).convert('RGB').resize((720,1280),Image.LANCZOS) for f in('p_00.png','p_10.png')];L=[]
    for i in range(n):
        u=i/(n-1);z=1/(1-.62*u);w,h=720/z,1280/z;x,y=.555*720,.505*1280;b=A.crop((x-w*.555,y-h*.505,x+w*.445,y+h*.495)).resize((720,1280),Image.BICUBIC);k=max(0,(u-.72)/.28);k=k*k*(3-2*k)
        if k>0:z2=1+.25*(1-u)/.28;w,h=720/z2,1280/z2;b=Image.blend(b,B.crop((360-w/2,646-h/2,360+w/2,646+h/2)).resize((720,1280),Image.BICUBIC),k)
        s=io.BytesIO();b.save(s,'WEBP',quality=76,method=4);L.append(s.getvalue())
    open(os.path.join(AUS,'weg.bin'),'wb').write(struct.pack('<I',n)+b''.join(struct.pack('<I',len(b)) for b in L)+b''.join(L))
M=480/2.05;FU=.94*480
def mann(d,vorn,ph,lauf=0,schau=0,anzug=((22,22,26),(34,34,40)),haut=(206,160,130),haar=(48,34,24),arm=0,dick=1.,tel=0):
    """Einfache Gestalt in einem Feld 240 x 480, das 2.05 m Höhe zeigt, Füsse bei 94 %"""
    cx=120;F=FU;m=lambda v:v*M;s=math.sin(ph)*lauf;k,k2=anzug;L=lambda P,b,f:(d.line([(cx+m(a),F-m(h)) for a,h in P],fill=f,width=int(m(b)),joint='curve'),[d.ellipse((cx+m(a)-m(b)/2,F-m(h)-m(b)/2,cx+m(a)+m(b)/2,F-m(h)+m(b)/2),fill=f) for a,h in P])
    au=.012*math.sin(ph)*(1-lauf);L([(.10,.90),(.12,.50+.10*max(0,s)),(.11,.06+.34*max(0,s))],.155*dick,k);L([(-.10,.90),(-.12,.50+.10*max(0,-s)),(-.11,.06+.34*max(0,-s))],.155*dick,k)
    for q,z in((1,max(0,s)),(-1,max(0,-s))):d.ellipse((cx+m(q*.11-.07),F-m(.10+.34*z),cx+m(q*.11+.07),F-m(-.0+.34*z)),fill=(12,12,13))
    d.rounded_rectangle((cx-m(.215*dick),F-m(1.50+au),cx+m(.215*dick),F-m(.84)),m(.09),fill=k);h1=(.27,.86+.30*lauf*max(0,-s)+arm*.5) if not tel else (.13,1.60);L([(.23*dick,1.40),(.31*dick,1.14),h1],.105,k2);L([(-.23*dick,1.40),(-.30*dick,1.12),(-.27,.86+.30*lauf*max(0,s))],.105,k2)
    for a,h in(h1,(-.27,.84+.30*lauf*max(0,s))):d.ellipse((cx+m(a-.05),F-m(h+.05),cx+m(a+.05),F-m(h-.05)),fill=haut)
    if vorn>.5:d.polygon([(cx-m(.07),F-m(1.49)),(cx+m(.07),F-m(1.49)),(cx,F-m(1.12))],fill=(232,232,228));d.line((cx,F-m(1.46),cx,F-m(1.14)),fill=(90,12,16),width=int(m(.035)))
    d.rectangle((cx-m(.05),F-m(1.58),cx+m(.05),F-m(1.46)),fill=haut);hx=m(.02*schau);d.ellipse((cx-m(.095)+hx,F-m(1.82),cx+m(.095)+hx,F-m(1.55)),fill=haar if vorn<.5 else haut)
    if vorn>=.5:d.pieslice((cx-m(.10)+hx,F-m(1.84),cx+m(.10)+hx,F-m(1.60)),180,360,fill=haar);[d.ellipse((cx+hx+q*m(.038)-2,F-m(1.70)-2,cx+hx+q*m(.038)+2,F-m(1.70)+2),fill=(20,18,18)) for q in(-1,1)]
    elif vorn>.2:d.ellipse((cx+m(.0),F-m(1.76),cx+m(.092),F-m(1.58)),fill=haut)
def feld(f):b=Image.new('RGBA',(240,480),(0,0,0,0));f(ImageDraw.Draw(b));a=np.array(b.filter(ImageFilter.GaussianBlur(1.1))).astype('f4');x=np.linspace(-1,1,240)[None,:,None];a[...,:3]=np.clip(a[...,:3]*(1.05+.42*x),0,255);return Image.fromarray(a.astype('u1'),'RGBA')
def bogen(name,f):
    W=Image.new('RGBA',(1920,1440),(0,0,0,0))
    for i in range(24):W.paste(feld(lambda d:f(d,i)),((i%8)*240,(i//8)*480))
    W.save(os.path.join(AUS,name),'WEBP',quality=86)
def herr(d,i):
    if i<8:mann(d,0,i*pi/4,tel=1)
    elif i<16:mann(d,(i-8)/7,0)
    elif i<20:mann(d,1,0,schau=(-1,0,1,0)[i-16])
    else:mann(d,1,0,arm=1.2+.2*(i%2))
def gaggi(d,i):mann(d,1,i*pi/4,0,.4,((70,74,48),(86,90,60)),(212,168,140),(96,62,34),0 if i<8 else .4+.3*math.sin(i) if i<20 else .7,1.12)
def lauf():
    """40 Bilder: der Besitzer rennt um die Haube zur Tür. Lage aus denselben Punkten wie park_film.py"""
    au=np.array([0,10.86,1.165]);n=math.radians(-7);ta=math.tan(math.radians(37.5));P0,Pm,P1=np.array([-3.15,17.05]),np.array([-3.,13.6]),np.array([-1.05,11.]);K,B=[],[]
    for k in range(40):
        t=k/39;p=(1-t)**2*P0+2*t*(1-t)*Pm+t*t*P1;d=np.array([p[0],p[1],0 if p[1]<14 else .13])-au;z=d[1]*math.cos(n)+d[2]*math.sin(n);y=-d[1]*math.sin(n)+d[2]*math.cos(n)
        if z<.35:K.append((0,0,0,0,0));B.append(b'');continue
        x=(.5+d[0]/z/ta/2)*1024;f=(.5-y/z/ta/2)*1024;h=2.05/z/ta/2*1024;b=h/2;s=io.BytesIO();feld(lambda q:mann(q,1,k*1.1,1)).save(s,'WEBP',quality=80);x0=x-b/2;y0=f-h*.94
        if x0<-b or x0<0 or h>6000:K.append((0,0,0,0,0));B.append(b'');continue
        K.append((len(s.getvalue()),*[int(max(0,round(v))) for v in(x0,y0,b,h)]));B.append(s.getvalue())
    open(os.path.join(AUS,'lauf.bin'),'wb').write(struct.pack('<I',40)+b''.join(struct.pack('<IHHHH',*k) for k in K)+b''.join(B))
def blick():
    """Quadrat, Horizont bei .42 von oben: See, Geländer, Berg aus p_10, gespiegelt ergänzt"""
    B=Image.open(e('p_10.png')).convert('RGB').crop((0,60,122,760));t=B.resize((int(122*1024/500),int(700*1024/500)),Image.BICUBIC);w,h=t.size;W=Image.new('RGB',(1024,1024));y=int(.42*1024-(388-60)*1024/500);m=t.transpose(Image.FLIP_LEFT_RIGHT);[W.paste(m if k%2 else t,(w*k-60,y)) for k in range(6)]
    if y>0:W.paste(W.crop((0,y,1024,y+1)).resize((1024,y)),(0,0))
    W.save(os.path.join(AUS,'blick.webp'),'WEBP',quality=84)
pi=math.pi
if __name__=='__main__':
    os.makedirs(AUS,exist_ok=True);alles=lambda n,k:all(da('%s_%02d.exr'%(n,i)) for i in range(k))
    if not da('weg.bin') and len(glob.glob(e('pk','weg_*')))<48:weg()
    if not alles('herr',24):bogen('herr.webp',herr)
    if not alles('gaggi',24):bogen('gaggi.webp',gaggi)
    if not da('start_g.exr'):blick()
    if not alles('start',40):lauf()
    if not da('bild.jpg'):Image.open(e('p_10.png')).convert('RGB').resize((720,1280),Image.LANCZOS).save(os.path.join(AUS,'bild.jpg'),quality=82)
    print('Platzhalter',[(f,os.path.getsize(os.path.join(AUS,f))//1000) for f in('weg.bin','herr.webp','gaggi.webp','blick.webp','lauf.bin','bild.jpg')])
