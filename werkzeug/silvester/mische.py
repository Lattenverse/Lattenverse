# Aus den Render-Ebenen werden zwei Bilder: Nacht (Mond, Stadt, Dunst, Lichthöfe) und Lichtkarte (Feuerwerk von links, Mitte, rechts)
import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import sys,numpy as np,OpenEXR
from PIL import Image
from scipy.ndimage import gaussian_filter,zoom,maximum_filter
from zeig import lies
from gel import SEE
pre=sys.argv[1];W=int(sys.argv[2]) if len(sys.argv)>2 else 3400
TX=1.12;T0,T1=-.034,.300;H=int(round(W*(T1-T0)/(2*TX)))
def kl(a):
    h,w=a.shape[:2]
    if (h,w)==(H,W):return a
    im=[np.asarray(Image.fromarray(a[...,c]).resize((W,H),Image.LANCZOS if w>W else Image.BICUBIC)) for c in range(a.shape[2])];return np.maximum(np.stack(im,-1),0)
import os
def ganz(k):
    if os.path.exists('%s_%s.exr'%(pre,k)):return lies('%s_%s.exr'%(pre,k))
    B=5100;X=lambda t:int(round((t+TX)/(2*TX)*B));o=None;st=[('fp%d'%i,*b) for i,b in enumerate(((-1.12,-.55),(-.57,.01),(-.01,.57),(.55,1.12)))]

    for n,x0,x1 in st:
        a=lies('%s_%s.exr'%(n,k));x=X(x0)
        if o is None:o=np.zeros((a.shape[0],B,4),np.float32);g=np.zeros((1,B,1),np.float32)
        w=min(a.shape[1],B-x);r=np.minimum(np.minimum(np.arange(w)+1,40),np.minimum(w-np.arange(w),40))[None,:,None].astype(np.float32);o[:,x:x+w]+=a[:,:w]*r;g[:,x:x+w]+=r
    return o/np.maximum(g,1e-6)
E={k:kl(ganz(k)) for k in ('stadt','amb','C','L','R')}
zf=OpenEXR.File('%s_z.exr'%pre);Z=[p.channels['ViewLayer.Depth.Z'].pixels for p in zf.parts if 'ViewLayer.Depth.Z' in p.channels][0];Z=np.where(Z>1e6,np.nan,Z)
if Z.shape!=(H,W):Z=np.asarray(Image.fromarray(Z).resize((W,H),Image.NEAREST))
al=np.clip(E['amb'][...,3],0,1);D=np.nan_to_num(Z,nan=30000.)
yy=np.linspace(T1,T0,H)[:,None];xx=np.linspace(-TX,TX,W)[None,:]
hoch=6+D*yy  # Höhe über See
# Dunst: unten dichter, bläulich, über der Stadt warm angeleuchtet
dicht=1/16500.*np.exp(-np.clip(hoch,0,None)/1500);tr=np.exp(-D*dicht)[...,None]
him=np.array([.0105,.0145,.030]);warm=np.exp(-np.clip(yy,0,None)/.055)[...,None]*np.array([.020,.0115,.0055])*(.55+.45*np.exp(-((xx-.1)/.55)**2))[...,None]
dunst=him+warm
amb=E['amb'][...,:3]*.62;st=E['stadt'][...,:3]*1.35
# Lichter in der Ferne: Dörfer am Fuss, Strassen, Hotel auf dem Pilatus
rg=np.random.default_rng(12);L=np.zeros((H,W,3));ok=(al>.98)&(D>1700)&(D<9800)
cand=np.argwhere(ok);d=D[ok];h=hoch[ok];p=np.exp(-np.clip(h,0,None)/95.)*np.clip((D[ok]/3000.),.4,3);sx=xx[0][cand[:,1]];p*=np.clip(.35+np.exp(-((sx+.22)/.16)**2)*1.2+np.exp(-((sx-.42)/.28)**2),0,2);
def rau(X,Y,m,seed):
    r=np.random.default_rng(seed).random((512,512));from scipy.ndimage import map_coordinates
    return map_coordinates(r,[np.mod(Y/m,512),np.mod(X/m,512)],order=1,mode='grid-wrap')
dd=D[ok];wx=sx*dd;str1=1-np.abs(rau(wx,dd*.35+h*6,190,3)*2-1);str2=1-np.abs(rau(wx+dd*.3,h*7,130,5)*2-1);dorf=rau(wx,dd*.3+h*3,620,8)
p*=np.clip((dorf-.38)*3,0.02,1.4)*(np.clip((str1-.80)*8,.03,1)+np.clip((str2-.84)*8,0,1));p/=p.sum()
for n,s,w in ((3400,.8,1),(420,2.7,1)):
    ix=rg.choice(len(cand),n,p=p);f=rg.random(n);col=np.where(f[:,None]<.72,[1,.56,.22],np.where(f[:,None]<.92,[1,.78,.50],[.72,.86,1.]));a=s*rg.lognormal(-.6,.75,n)[:,None]*np.clip(4200/d[ix],.3,1.4)[:,None]
    for (y,x),c in zip(cand[ix],col*a):L[y,x]+=c
gip=np.argwhere(al>.5);sp=np.argmax(al>.5,0);kx=int((.008+TX)/(2*TX)*W)
for dx in range(-7,8,2):x=kx+dx;L[sp[x]+3+abs(dx)//4,x]+=np.array([1,.74,.42])*2.6
L*=.55
A=al[...,None];nacht=(amb*tr+him*(1-tr))*A;stadt=(st*tr+warm*(1-tr))*A+L*np.clip(tr,.5,1)*A
# Lichthöfe der Lampen, wie durch eine echte Linse und feuchte Luft
hell=np.clip(st*al[...,None]*1.0-.10,0,3)+L;gl=np.zeros_like(nacht);k=W/3400.
for s,g in ((1.4,.10),(4,.085),(12,.055),(38,.040),(110,.030)):gl+=np.stack([gaussian_filter(hell[...,c],s*k) for c in range(3)],-1)*g*(1 if s>2 else 1)
stadt+=gl
# Lichtkarten: grau, mit Dunstdämpfung, plus Streulicht im Dunst
lk=[]
for q in 'LCR':
    g=E[q][...,:3]@np.array([.30,.55,.15]);fern=np.clip((D-1800)/2500,0,1);g=g*tr[...,0]**.8*(1+fern*1.2);lk.append(g*al)
lk=np.stack(lk,-1)
print('nacht',np.percentile(nacht,[50,90,99,99.9]),'licht',np.percentile(lk,[50,90,99,99.9]))
# Kodierung: Wurzel, damit die dunklen Töne genug Stufen haben
NM,LM=1.6,2.2
a=np.clip(nacht/.4,0,1)**(1/2.4);c=np.clip(stadt/NM,0,1)**(1/2.4);b=np.clip(lk/LM,0,1)**(1/2.2)
r=rg.random((H,W,1))-.5
Image.fromarray(np.clip(c*255+r*(c>.004),0,255).round().astype(np.uint8)).save('%s_stadt_.png'%pre);Image.fromarray(np.dstack([np.clip(a*255+r+.0,0,255),al*255]).round().astype(np.uint8)).save('%s_nacht.png'%pre);Image.fromarray(np.clip(b*255+r,0,255).round().astype(np.uint8)).save('%s_licht.png'%pre)
# Vorschau
def ton(x):x=np.clip(x,0,None);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return (np.clip(x,0,1)**(1/2.2)*255).astype(np.uint8)
sky=np.array([.008,.012,.028])*(1.6-yy[...,None]*3);v0=nacht+sky*(1-al[...,None]);v=stadt+nacht+sky*(1-al[...,None]);Image.fromarray(ton(v*1.6)).save('%s_v1.png'%pre);v2=v0+lk[...,:1]*np.array([1,.10,.25])*.12+lk[...,1:2]*np.array([1,.62,.22])*.16+lk[...,2:]*np.array([.12,.35,1])*.14;Image.fromarray(ton(v2*1.6)).save('%s_v2.png'%pre)
