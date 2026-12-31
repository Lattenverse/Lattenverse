# Staublawine: Strömung auf einem Gitter, angetrieben von fallenden Körpern und Aufschlägen. Schreibt staub/NNN.npz
import numpy as np,numba as nb,os,time
from rausch import *
import ort_boden as OB
from fall_zeit import VOR,ENDE,FPS
DX=.30;O=np.array([-15.6,1.2,-.6]);NN=(110,78,112)
D=np.load('sturz.npz');P,TR,SG,nt,KO=D['P'],D['tr'],D['sg'],int(D['nt']),D['K'];n=P.shape[1];TE=np.load('teile.npz');gro=np.array([np.ptp(TE['V%d'%i],axis=0).mean()*.42 for i in range(nt)]+list(SG))
X,Y,Z=[O[i]+(np.arange(NN[i])+.5)*DX for i in range(3)]
def fest():
    NA=np.load('narbe.npz');nx,nz=int(NA['nx']),int(NA['nz']);G=NA['V'].reshape(nz,nx,3);from scipy.interpolate import RegularGridInterpolator as RG
    xz=np.stack(np.meshgrid(Z,X,indexing='ij'),2).reshape(-1,2);yw=RG((NA['zs'],NA['xs']),G[...,1],bounds_error=False,fill_value=None)(np.clip(xz,[NA['zs'][0],NA['xs'][0]],[NA['zs'][-1],NA['xs'][-1]])).reshape(len(Z),len(X)).T;top=G[-1,:,2];zt=np.interp(X,NA['xs'],top)
    a,b=np.meshgrid(X,Y,indexing='ij');bo=OB.bodenhoehe(a.ravel(),b.ravel()).reshape(a.shape);return ((Y[None,:,None]>yw[:,None,:])&(Z[None,None,:]<zt[:,None,None]+.3))|(Z[None,None,:]<bo[:,:,None])
@nb.njit(inline='always')
def tri(F,x,y,z):
    a,b,c=F.shape;x=min(max(x,0.),a-1.001);y=min(max(y,0.),b-1.001);z=min(max(z,0.),c-1.001);i=int(x);j=int(y);k=int(z);x-=i;y-=j;z-=k
    return ((F[i,j,k]*(1-z)+F[i,j,k+1]*z)*(1-y)+(F[i,j+1,k]*(1-z)+F[i,j+1,k+1]*z)*y)*(1-x)+((F[i+1,j,k]*(1-z)+F[i+1,j,k+1]*z)*(1-y)+(F[i+1,j+1,k]*(1-z)+F[i+1,j+1,k+1]*z)*y)*x
@nb.njit(parallel=True)
def advek(Fs,U,V,W,dt,fe):
    a,b,c=U.shape;o=np.zeros_like(Fs);m=Fs.shape[0]
    for i in nb.prange(a):
        for j in range(b):
            for k in range(c):
                if fe[i,j,k]:continue
                x=i-U[i,j,k]*dt*.5;y=j-V[i,j,k]*dt*.5;z=k-W[i,j,k]*dt*.5;u=tri(U,x,y,z);v=tri(V,x,y,z);w=tri(W,x,y,z)
                for q in range(m):o[q,i,j,k]=tri(Fs[q],i-u*dt,j-v*dt,k-w*dt)
    return o
@nb.njit(parallel=True)
def druck(U,V,W,Q,fe,p,it):
    a,b,c=U.shape;d=np.zeros_like(U)
    for i in nb.prange(1,a-1):
        for j in range(1,b-1):
            for k in range(1,c-1):d[i,j,k]=.5*(U[i+1,j,k]-U[i-1,j,k]+V[i,j+1,k]-V[i,j-1,k]+W[i,j,k+1]-W[i,j,k-1])-Q[i,j,k]
    for t in range(it):
        for f in range(2):
            for i in nb.prange(1,a-1):
                for j in range(1,b-1):
                    for k in range(1+((i+j+f)&1),c-1,2):
                        if fe[i,j,k]:continue
                        s=0.
                        for (x,y,z) in ((i+1,j,k),(i-1,j,k),(i,j+1,k),(i,j-1,k),(i,j,k+1),(i,j,k-1)):s+=p[i,j,k] if fe[x,y,z] else p[x,y,z]
                        p[i,j,k]+=1.55*((s-d[i,j,k])/6-p[i,j,k])
    for i in nb.prange(1,a-1):
        for j in range(1,b-1):
            for k in range(1,c-1):
                if fe[i,j,k]:U[i,j,k]=V[i,j,k]=W[i,j,k]=0;continue
                g=lambda x,y,z:p[i,j,k] if fe[x,y,z] else p[x,y,z]
                U[i,j,k]-=.5*(g(i+1,j,k)-g(i-1,j,k));V[i,j,k]-=.5*(g(i,j+1,k)-g(i,j-1,k));W[i,j,k]-=.5*(g(i,j,k+1)-g(i,j,k-1))
@nb.njit(parallel=True)
def wirbel(U,V,W,e,dt):
    a,b,c=U.shape;ox=np.zeros_like(U);oy=np.zeros_like(U);oz=np.zeros_like(U);m=np.zeros_like(U)
    for i in nb.prange(1,a-1):
        for j in range(1,b-1):
            for k in range(1,c-1):
                x=.5*(W[i,j+1,k]-W[i,j-1,k]-V[i,j,k+1]+V[i,j,k-1]);y=.5*(U[i,j,k+1]-U[i,j,k-1]-W[i+1,j,k]+W[i-1,j,k]);z=.5*(V[i+1,j,k]-V[i-1,j,k]-U[i,j+1,k]+U[i,j-1,k]);ox[i,j,k]=x;oy[i,j,k]=y;oz[i,j,k]=z;m[i,j,k]=np.sqrt(x*x+y*y+z*z)
    for i in nb.prange(2,a-2):
        for j in range(2,b-2):
            for k in range(2,c-2):
                x=m[i+1,j,k]-m[i-1,j,k];y=m[i,j+1,k]-m[i,j-1,k];z=m[i,j,k+1]-m[i,j,k-1];l=np.sqrt(x*x+y*y+z*z)+1e-5;x/=l;y/=l;z/=l
                U[i,j,k]+=e*dt*(y*oz[i,j,k]-z*oy[i,j,k]);V[i,j,k]+=e*dt*(z*ox[i,j,k]-x*oz[i,j,k]);W[i,j,k]+=e*dt*(x*oy[i,j,k]-y*ox[i,j,k])
@nb.njit
def koerper(U,V,W,R,Q,pos,vel,rad,em,dt,o,dx):
    a,b,c=U.shape
    for q in range(len(pos)):
        r=max(rad[q]/dx,.7)*1.1;x,y,z=(pos[q]-o)/dx-.5
        for i in range(max(1,int(x-r)),min(a-1,int(x+r)+2)):
            for j in range(max(1,int(y-r)),min(b-1,int(y+r)+2)):
                for k in range(max(1,int(z-r)),min(c-1,int(z+r)+2)):
                    d=((i-x)**2+(j-y)**2+(k-z)**2)/(r*r)
                    if d<1:
                        g=(1-d)*.42;U[i,j,k]+=g*(vel[q,0]-U[i,j,k]);V[i,j,k]+=g*(vel[q,1]-V[i,j,k]);W[i,j,k]+=g*(vel[q,2]-W[i,j,k]);R[i,j,k]+=em[q]*(1-d)*dt
@nb.njit
def stoss(R,Q,pos,st,o,dx,dt,r):
    a,b,c=R.shape
    for q in range(len(pos)):
        x,y,z=(pos[q]-o)/dx-.5
        for i in range(max(1,int(x-r)),min(a-1,int(x+r)+2)):
            for j in range(max(1,int(y-r)),min(b-1,int(y+r)+2)):
                for k in range(max(1,int(z-r)),min(c-1,int(z+r)+2)):
                    d=((i-x)**2+(j-y)**2+(k-z)**2)/(r*r)
                    if d<1:R[i,j,k]+=st[q]*(1-d)*dt*.9;Q[i,j,k]+=st[q]*(1-d)*.085
if __name__=='__main__':
    os.makedirs('staub',exist_ok=True);fe=fest();sh=NN;U,V,W,R,p=[np.zeros(sh,'f4') for _ in range(5)];G=np.stack(np.meshgrid(*[np.arange(k,dtype='f4') for k in sh],indexing='ij'));T1,T2=G.copy(),G.copy();r=np.random.default_rng(1);UNT=2;dt=1/FPS/UNT;t0=time.time();NB=ENDE+4;reg=44
    for f in range(NB):
        for s in range(UNT):
            a=min(f+s/UNT,P.shape[0]-2);k=int(a);u=a-k;t=a/FPS;pos=P[k]*(1-u)+P[k+1]*u;vel=(P[k+1]-P[k])*FPS;los=t>=TR;sp=np.linalg.norm(vel,axis=1);ak=los&(sp>.6);Q=np.zeros(sh,'f4');h=pos[:,2]
            em=np.clip(sp-1.5,0,14)*.020*np.where(np.arange(n)<nt,1.,1.5)*np.clip(1.15-(t-TR)*.10,.25,1);koerper(U,V,W,R,Q,pos[ak].astype('f8'),(vel[ak]/DX).astype('f8'),gro[ak],em[ak],dt*4,O,DX)
            q=KO[(KO[:,0]==f)];q=q[q[:,3]<9]
            if len(q)>160:q=q[r.choice(len(q),160,replace=False)]
            if len(q):stoss(R,Q,q[:,1:4].astype('f8'),np.clip(q[:,4]/60000,.03,1.).astype('f8')*1.4,O,DX,dt*6,3.4)
            # Risse rieseln, bevor sie aufgehen
            R=np.minimum(R,2.6);W-=(R*.8)*dt/DX*np.where(W>-20,1,0);wirbel(U,V,W,.75,dt*FPS);druck(U,V,W,Q/(dt*1.),fe,p,14)
            c=26/DX
            for A in(U,V,W):np.clip(A,-c,c,out=A)
            F=advek(np.stack([U,V,W,R,T1[0],T1[1],T1[2],T2[0],T2[1],T2[2]]),U,V,W,dt,fe);U,V,W,R=F[0]*.986,F[1]*.986,F[2]*.986,F[3]*.9965;T1,T2=F[4:7].copy(),F[7:10].copy();T1[:,fe]=G[:,fe];T2[:,fe]=G[:,fe]
            U,V,W,R=[np.ascontiguousarray(q) for q in(U,V,W,R)]
        if f%reg==0:T1=G.copy()
        if f%reg==reg//2:T2=G.copy()
        w1=1-abs(((f%reg)/reg)*2-1);np.savez('staub/%03d.npz'%f,R=R.astype('f2'),T1=(T1-G).astype('f2'),T2=(T2-G).astype('f2'),w=w1)
        if f%10==0:print(f,round(time.time()-t0,1),'Masse',R.sum().round(),'max',R.max().round(2),'v',(np.abs(V).max()*DX).round(1),flush=True)
