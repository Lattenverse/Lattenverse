import numpy as np,json,gzip,sys,subprocess
from PIL import Image
from scipy.ndimage import gaussian_filter as g,median_filter as mf
import kulisse as K,saetze as Z
def rechtecke(S,LM,N=2048):
    o=0;R=[]
    for lu,lv,q,uv in S.K:n=len(uv);p=LM[o:o+n]*N;a,b=p.min(0),p.max(0);R.append((int(a[0]),int(a[1]),int(np.ceil(b[0])),int(np.ceil(b[1]))));o+=n
    return R
info={}
try:info=json.load(open('web/saetze.json'))
except Exception:pass
info.pop('sh',None)
for n in sys.argv[1:]:
    d=np.load('b_%s.npz'%n);L=d['L'];S=getattr(Z,n)();N=L.shape[1];R=rechtecke(S,d['LM'],N);out=np.zeros_like(L)
    for x0,y0,x1,y1 in R:
        x0-=2;y0-=2;x1+=2;y1+=2;sl=(slice(max(0,y0),y1),slice(max(0,x0),x1));w=min(y1-y0,x1-x0)
        for k in range(3):
            q=L[k][sl]
            if q.size==0:continue
            q=mf(q,3,mode='nearest') if w>10 else q;out[k][sl]=g(q,1.6 if w>120 else .9 if w>24 else .5,mode='nearest')
    M=[float(max(np.percentile(out[k],99.7),1e-3)) for k in range(3)];F=d['F'];P=d['P'];e=np.zeros_like(P)
    # flache Normalen je Fläche, runde Flächen glatt
    nn=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);
    for k in range(3):np.add.at(e,F[:,k],nn)
    e/=np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-12);dat=bytearray();kopf={'n':len(P),'f':len(F),'M':M,'s':float(np.abs(P).max()/32760)}
    def ein(a):
        while len(dat)%4:dat.append(0)
        o=len(dat);dat.extend(a.tobytes());return o
    m=len(P);kopf['p']=ein(np.hstack([np.round(P/kopf['s']),np.zeros((m,1))]).astype('<i2'));kopf['nr']=ein(np.hstack([np.round(e*127),np.zeros((m,1))]).astype('i1'));kopf['u']=ein(d['U'].astype('<f4'));kopf['l']=ein(np.round(d['LM']*65535).astype('<u2'));C=d['C'];h=np.maximum(C.max(1,keepdims=True),1.);kopf['c']=ein(np.round(np.hstack([C/h,(h-1)/3]).clip(0,1)*255).astype('u1'));kopf['m']=ein(np.stack([d['M'],d['G']],1).astype('u1'));kopf['i']=ein(F.astype('<u4'))
    open('web/satz_%s.bin.gz'%n,'wb').write(gzip.compress(bytes(dat),9));info[n]=kopf
    for k in range(3):Image.fromarray((np.sqrt((out[k]/M[k]).clip(0,1))*255).round().astype('u1')[::-1]).save('web/licht_%s%d.webp'%(n,k),quality=80,method=6)
    import os;print(n,len(P),len(F),'Max',np.round(M,2),[os.path.getsize('web/licht_%s%d.webp'%(n,k))//1000 for k in range(3)],os.path.getsize('web/satz_%s.bin.gz'%n)//1000)
json.dump(info,open('web/saetze.json','w'),separators=(',',':'))
