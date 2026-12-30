import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import sys,numpy as np,os
from PIL import Image
sys.path.insert(0,ORT);from zeig import lies
B,H=1110,330;Z=ORT+'../../fest/';n=int(sys.argv[1]) if len(sys.argv)>1 else 3
def kl(a):return np.maximum(np.stack([np.asarray(Image.fromarray(a[...,c]).resize((B,H),Image.LANCZOS)) for c in range(a.shape[2])],-1),0)
N,L,M,F=[],[],[],[]
for i in range(3):
    j=i if os.path.exists('dampf%d_M.exr'%i) else 1;E={}
    for k in('an','mond','L','C','R','M'):
        p='dampf%d_%s.exr'%(j,k);E[k]=kl(lies(p if os.path.exists(p) else 'dampf%d_C.exr'%j))
    g=lambda a:a[...,:3]@np.array([.3,.55,.15]);from scipy.ndimage import gaussian_filter as G_
    an=E['an'][...,:3];hell=np.clip(an-.25,0,4);an=an+sum(np.stack([G_(hell[...,c],s) for c in range(3)],-1)*w for s,w in((1.2,.10),(3.5,.07),(10,.04)))
    N.append(np.clip(an/1.6,0,1)**(1/2.4));print(i,'an',np.percentile(an,[50,95,99]),'C',np.percentile(g(E['C']),[90,99]),'M',np.percentile(g(E['M']),[90,99]),'mond',np.percentile(g(E['mond']),[90,99]))
    q=E['C'][...,:3]+E['L'][...,:3]+E['R'][...,:3]+1e-4;q=np.stack([G_(q[...,c],.7) for c in range(3)],-1);F.append(np.clip(q/q.max(-1,keepdims=True),0,1)*(E['C'][...,3:]>.02)+(E['C'][...,3:]<=.02))
    L.append(np.stack([np.clip(g(E[k])/1.2,0,1)**(1/2.2) for k in 'LCR'],-1));M.append(np.stack([np.clip(E['C'][...,3],0,1),np.sqrt(np.clip(g(E['mond'])/max(.001,np.percentile(g(E['mond']),99.5)),0,1)),np.sqrt(np.clip(g(E['M'])/max(.001,np.percentile(g(E['M']),99.8)),0,1))],-1))
f=lambda l,p,q:Image.fromarray((np.concatenate(l)*255).round().astype(np.uint8)).save(Z+p,quality=q,method=6)
f(N,'schiff.webp',86);f(L,'schiffl.webp',80);f(M,'schiffm.webp',84);f(F,'schifff.webp',72);os.system('ls -la '+Z+'schiff*')
