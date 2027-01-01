# Halle und Drehteller für den Browser: aus/halle.exr -> halle.webp, dr/NN_FF.exr -> bNN.bin, dazu klein.webp (Garten, Zimmer)
import sys,os,struct,io;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.')]
import numpy as np,cv2
from ton import lies,agx
from PIL import Image
Z=sys.argv[2] if len(sys.argv)>2 else 'aus'
import math
STUFEN=[2.20,3.025,4.075];RANG=[[(0,-84),(1,-63),(2,-42),(3,-21),(4,0),(5,21),(6,42),(7,63),(8,84)],[(9,-72),(10,-48),(11,-24),(12,0),(13,24),(14,48),(15,72)],[(16,-68),(17,-50),(18,-32.5),(19,-15.5),(20,15.5),(21,32.5),(22,50),(23,68)]];GRAD={i:g for R in RANG for i,g in R};GRAD[24]=0
EV=float(os.environ.get('EV','.25'));EVB=float(os.environ.get('EVB','.35'))
def halle():
    im=lies('aus/halle.exr')[0];b=cv2.GaussianBlur(np.minimum(im,6),(0,0),18);im=im+.035*b;a=(agx(im,EV)*255+.5).astype('u1');Image.fromarray(a).save(Z+'/halle.webp',quality=84,method=6);print('halle',a.shape,os.path.getsize(Z+'/halle.webp')//1000,'kB')
def grund(i):
    """Weich verschwommene Halle hinter der Art"""
    im=lies('aus/halle.exr')[0];h,w=im.shape[:2];x=int((GRAD[i]+100)/200*w);b=int(w*30/200);x=min(max(x,b//2),w-b//2);y0=int(h*.18);c=im[y0:y0+int(b*1.25),x-b//2:x+b//2];c=cv2.resize(np.minimum(c,3),(135,169),interpolation=cv2.INTER_AREA);c=cv2.GaussianBlur(c,(0,0),13);c=cv2.resize(c,(540,675),interpolation=cv2.INTER_CUBIC);y=np.linspace(0,1,675)[:,None,None];return np.maximum(c,0)*(.62-.30*y**2)
def teller(i):
    F=['dr/%02d_%02d.exr'%(i,f) for f in range(36)]
    if not all(os.path.exists(f) for f in F):return print('fehlt',i,sum(os.path.exists(f) for f in F))
    g=grund(i);L=[]
    for f in F:
        c,a,_=lies(f);a=np.clip(a,0,1)[...,None];x=c+g*(1-a);b=cv2.GaussianBlur(np.minimum(x,6),(0,0),9);x=agx(x+.03*b,EVB);s=io.BytesIO();Image.fromarray((x*255+.5).astype('u1')).save(s,'WEBP',quality=78,method=5);L.append(s.getvalue())
    open(Z+'/b%02d.bin'%i,'wb').write(struct.pack('<I',36)+struct.pack('<36I',*[len(q) for q in L])+b''.join(L));print('b%02d'%i,sum(map(len,L))//1000,'kB',flush=True)
def klein():
    """5 x 5 zu 256: Teller weg, Topf unten bei 92 %"""
    B=np.zeros((1280,1280,4),'u1')
    for i in range(25):
        f='kl/%02d.exr'%i
        if not os.path.exists(f):continue
        c,a,_=lies(f);a=np.clip(a,0,1);x=agx(c/np.maximum(a,1e-3)[...,None],EVB);m=np.dstack([x*a[...,None],a]);ys,xs=np.where(a>.08);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;m=m[y0:y1,x0:x1];k=min(220/m.shape[0],236/m.shape[1]);m=cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);h,w=m.shape[:2];q=np.zeros((256,256,4),'f4');oy=int(256*.92)-h;ox=(256-w)//2;q[oy:oy+h,ox:ox+w]=m;q[...,:3]/=np.maximum(q[...,3:],1e-3);r,s=divmod(i,5);B[r*256:r*256+256,s*256:s*256+256]=(np.clip(q,0,1)*255+.5).astype('u1')
    Image.fromarray(B,'RGBA').save(Z+'/klein.webp',quality=84,alpha_quality=90,method=6);print('klein',os.path.getsize(Z+'/klein.webp')//1000,'kB')
for t in sys.argv[1].split(','):
    if t.isdigit():teller(int(t))
    elif t=='alle':[teller(i) for i in range(25)]
    else:globals()[t]()
