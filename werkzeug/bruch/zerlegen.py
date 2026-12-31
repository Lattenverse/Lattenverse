# Der Teil der Wand, der abbricht: zackige Säulen, je zwei Lagen tief. Schreibt teile.npz (Netze) und narbe.npz (Wand danach)
import numpy as np
from rausch import *
from scipy.spatial import cKDTree
D0=np.load('wand.npz');nx,nz=int(D0['nx']),int(D0['nz']);D={k:D0[k].reshape(nz,nx,-1)[::2,::2].reshape(-1,3 if k=='V' else 1).squeeze() for k in ('V','sp','nr')};xs,zs=D0['xs'][::2],D0['zs'][::2];nx,nz=len(xs),len(zs);V=D['V'].reshape(nz,nx,3).astype(float);X,Z=np.meshgrid(xs,zs);P=np.stack([X.ravel(),Z.ravel()*0,Z.ravel()],1)
n1=fbm(P*.35+[3,1,2],4).reshape(X.shape);n2=fbm(P*1.6+[1,4,2],4).reshape(X.shape)
e=np.sqrt(((X-.6)/9.6)**2+((Z-20.5)/12.2)**2)+n1*.42+n2*.07;m=glatt(1.0,.62,e);T=np.where(e<1.,.30+3.3*m**.8*(1+n1*.55)+n2*.35,0.);T=np.maximum(T,0)
r=np.random.default_rng(12);S=[]
while len(S)<150:
    p=np.array([r.uniform(-11,12),r.uniform(6.5,31)]);w=r.uniform(.85,1.0)*(1.15+1.35*r.random()**2)
    if all(np.linalg.norm((p-q[:2])*[1,.72])>.5*(w+q[2])*1.18 for q in S):S.append((*p,w))
    else:
        S_try=globals().get('S_try',0)+1
        if S_try>30000:break
S=np.array(S);wx=n1*1.1+n2*.22;wz=np.roll(n1,55,1)*.9+np.roll(n2,33,0)*.20;Q=np.stack([(X+wx).ravel(),(Z+wz).ravel()*.72],1);L=cKDTree(S[:,:2]*[1,.72]).query(Q)[1].reshape(X.shape)
iq=np.arange((nz-1)*nx).reshape(nz-1,nx)[:,:-1];mq=(e<1.)[:-1,:-1]&(e<1.)[1:,1:]&(e<1.)[1:,:-1]&(e<1.)[:-1,1:];Lq=np.where(mq,L[:-1,:-1],-1)
F3=V.reshape(-1,3);Tf=T.ravel();mitte=.46+.25*fbm(P*.7+[7,7,7],4);ruhS=D['sp'];nr=D['nr'];rauh=fbm(P*1.1+[0,5,5],5)*.38+fbm(P*4,4,2.,.5,True)*.10
yv=F3[:,1];yh=yv+Tf+np.where(Tf>0,rauh*np.minimum(1,Tf/1.2),0);yh=np.maximum(yh,yv+np.where(Tf>0,.12,0));ym=yv+(yh-yv)*mitte+np.where(Tf>0,fbm(P*2.2+[2,2,9],4)*.16,0);ym=np.clip(ym,yv+.05*(yh-yv),yh-.05*(yh-yv))
teile=[];K=7
def bau(ix,a,b,front):
    """ix: Vierecke (Anfangsecke); a,b: y vorn und hinten"""
    q=np.stack([ix,ix+1,ix+nx+1,ix+nx],1);u,inv=np.unique(q,return_inverse=True);inv=inv.reshape(-1,4);n=len(u);xz=F3[u][:,[0,2]];A_=np.stack([xz[:,0],a[u],xz[:,1]],1);B_=np.stack([xz[:,0],b[u],xz[:,1]],1);F=[inv,inv[:,::-1]+n]
    k=np.concatenate([inv[:,[0,1]],inv[:,[1,2]],inv[:,[2,3]],inv[:,[3,0]]]);ks=np.sort(k,1);_,i0,c=np.unique(ks[:,0]*10**7+ks[:,1],return_index=True,return_counts=True);rand=k[i0[c==1]]
    ru=np.unique(rand);pos=np.full(n,-1);pos[ru]=np.arange(len(ru));mit=[]
    for j in range(1,K-1):
        t=j/(K-1);p=A_[ru]*(1-t)+B_[ru]*t;p=p+np.stack([fbm(p*1.6+[1,2,3],4),0*p[:,0],fbm(p*1.6+[9,2,3],4)],1)*.26*np.minimum(1,(B_[ru,1]-A_[ru,1])/1.)[:,None]*np.sin(np.pi*t);mit.append(p)
    VV=np.concatenate([A_,B_]+mit);R=len(ru);zeile=lambda j,i:(i if j==0 else (i+n if j==K-1 else 2*n+(j-1)*R+pos[i]))
    for j in range(K-1):F.append(np.stack([zeile(j,rand[:,1]),zeile(j,rand[:,0]),zeile(j+1,rand[:,0]),zeile(j+1,rand[:,1])],1))
    fr=np.ones(len(VV));sp=np.zeros(len(VV));NR=np.full(len(VV),.3)
    if front:fr[:n]=0;sp[:n]=ruhS[u];NR[:n]=nr[u]
    return VV,np.concatenate(F),fr,sp,NR
for l in range(len(S)):
    j=np.where((Lq==l).ravel())[0]
    if len(j)<20:continue
    ix=iq.ravel()[j];d=(yh-yv)[ix].mean()
    if d>1.1:teile.append(bau(ix,yv,ym,True));teile.append(bau(ix,ym,yh,False))
    else:teile.append(bau(ix,yv,yh,True))
W2=F3.copy();W2[:,1]=np.where(Tf>0,yh+.02,yv);fr=np.where(Tf>0,1.,0.);np.savez('narbe.npz',nx=nx,nz=nz,xs=xs,zs=zs,V=W2.astype('f4'),fr=fr.astype('f4'),sp=np.where(Tf>0,0,D['sp']).astype('f4'),nr=np.where(Tf>0,.3,nr).astype('f4'))
o={}
for i,(a,b,c_,d,e_) in enumerate(teile):o.update({'V%d'%i:a.astype('f4'),'F%d'%i:b.astype('i4'),'fr%d'%i:c_.astype('f4'),'sp%d'%i:d.astype('f4'),'nr%d'%i:e_.astype('f4')})
np.savez('teile.npz',n=len(teile),**o);print(len(teile),'Teile',sum(len(t[0]) for t in teile),'Ecken',sum(len(t[1]) for t in teile))
