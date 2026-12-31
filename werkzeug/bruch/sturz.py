# Bergsturz rechnen (Bullet): Teile der Wand, loses Gestein, der letzte Brocken. Schreibt sturz.npz
import numpy as np,pybullet as p,time
from scipy.spatial import ConvexHull
from rausch import *
import fels as FE
FPS=24;N=190;SUB=10;TE=np.load('teile.npz');nt=int(TE['n']);NA=np.load('narbe.npz');nx,nz=int(NA['nx']),int(NA['nz']);r=np.random.default_rng(3)
def huelle(P,k=36):
    P=P[r.choice(len(P),min(len(P),1500),replace=False)] if len(P)>1500 else P
    H=P[ConvexHull(P).vertices]
    if len(H)>k:  # gleichmässig ausdünnen
        i=[0];d=np.linalg.norm(H-H[0],axis=1)
        while len(i)<k:j=int(d.argmax());i.append(j);d=np.minimum(d,np.linalg.norm(H-H[j],axis=1))
        H=H[i]
    return H
p.connect(p.DIRECT);p.setGravity(0,0,-10.6);p.setTimeStep(1/(FPS*SUB));p.setPhysicsEngineParameter(numSolverIterations=30,enableConeFriction=0)
def gitterkoll(V,nz,nx,k,rei):
    G=V.reshape(nz,nx,3)[::k,::k];a,b=G.shape[:2];i=np.arange((a-1)*b).reshape(a-1,b)[:,:-1].ravel();F=np.concatenate([np.stack([i,i+1,i+b+1],1),np.stack([i,i+b+1,i+b],1)]);c=p.createCollisionShape(p.GEOM_MESH,vertices=G.reshape(-1,3).tolist(),indices=F.ravel().tolist(),flags=p.GEOM_FORCE_CONCAVE_TRIMESH);q=p.createMultiBody(0,c);p.changeDynamics(q,-1,lateralFriction=rei,restitution=.12);return q
W3=NA['V'].astype(float).copy();W3[:,1]+=.06;wq=gitterkoll(W3,nz,nx,5,.15)
import ort_boden as OB
gx=np.linspace(-22,24,90);gy=np.linspace(-8,24,70);X,Y=np.meshgrid(gx,gy);bq=gitterkoll(np.stack([X.ravel(),Y.ravel(),OB.bodenhoehe(X.ravel(),Y.ravel())],1),70,90,1,.8);pl=p.createMultiBody(0,p.createCollisionShape(p.GEOM_PLANE),basePosition=(0,0,-1.5))
K=[];C=[];tr=[]
for i in range(nt):
    V=TE['V%d'%i].astype(float);c=(V.max(0)+V.min(0))/2;H=huelle(V);vol=ConvexHull(H).volume;q=p.createMultiBody(max(20,2300*vol),p.createCollisionShape(p.GEOM_MESH,vertices=((H-c)*.87).tolist()),basePosition=c.tolist());p.changeDynamics(q,-1,lateralFriction=.38,restitution=.10,rollingFriction=.02,angularDamping=.05,linearDamping=.01);hinten=V[:,1].mean()>c[1]+99;K.append(q);C.append(c);d=np.hypot((c[0]-.3)*.9,c[2]-8.);tr.append(.62+d*.036+r.random()*.12)
C=np.array(C);tr=np.array(tr)
# loses Gestein zwischen den Lagen
M=720;SG=np.zeros(M);A0=[];ix=r.integers(0,8,M);SH=[]
for i in range(8):
    a=r.normal(size=(16,3));a/=np.linalg.norm(a,axis=1,keepdims=True);SH.append(a*np.array([1,.8,.62]))
for i in range(M):
    j=r.integers(nt);V=TE['V%d'%j];q=V[r.integers(len(V))]+r.normal(0,.35,3);s=min(.60,.10*(r.pareto(1.7)+1));SG[i]=s;b=p.createMultiBody(max(2,2300*2.2*s**3),p.createCollisionShape(p.GEOM_MESH,vertices=(SH[ix[i]]*s*.9).tolist()),basePosition=q.tolist(),baseOrientation=(lambda e:e/np.linalg.norm(e))(r.normal(size=4)).tolist());p.changeDynamics(b,-1,lateralFriction=.7,restitution=.22,rollingFriction=.03);K.append(b);tr=np.append(tr,tr[j]+.10+r.random()*.5);A0.append(q)
A0=np.array(A0);n=len(K);P0=[p.getBasePositionAndOrientation(b) for b in K];los=np.zeros(n,bool)
for b in K:p.setCollisionFilterGroupMask(b,-1,2,1)  # vor dem Lösen nur mit Lösem
for b in K:p.changeDynamics(b,-1,activationState=p.ACTIVATION_STATE_DISABLE_SLEEPING)
PO=np.zeros((N,n,3),'f4');RO=np.zeros((N,n,4),'f4');KO=[];t0=time.time()
for f in range(N):
    for s in range(SUB):
        t=(f+s/SUB)/FPS
        for i in np.where(~los)[0]:
            if t>=tr[i]:
                los[i]=True;p.setCollisionFilterGroupMask(K[i],-1,1,1);h=P0[i][0][2];kipp=1.3+2.2*glatt(9,30,h);p.resetBaseVelocity(K[i],[r.normal(0,.35),-kipp*r.uniform(.7,1.3),-.2],[ -r.uniform(.1,.9),r.normal(0,.18),r.normal(0,.18)])
            else:p.resetBasePositionAndOrientation(K[i],*P0[i]);p.resetBaseVelocity(K[i],[0,0,0],[0,0,0])
        p.stepSimulation()
        for i in np.where(los)[0]:  # Überschneidungen beim Lösen dürfen nichts wegsprengen
            v,w=p.getBaseVelocity(K[i]);v=np.array(v);l=np.linalg.norm(v);g=min(22,3.8+10.6*(t-tr[i]));h=np.hypot(v[0],v[1]);hg=min(8.5,2.+3.5*(t-tr[i]));k=min(1,g/(l+1e-6));kh=min(1,hg/(h+1e-6))
            if k<1 or kh<1:v*=k;v[:2]*=min(1,kh/k if k>0 else 1);wl=np.linalg.norm(w);p.resetBaseVelocity(K[i],v.tolist(),(np.array(w)*min(1,9/(wl+1e-6))).tolist())
    for i,b in enumerate(K):a,o=p.getBasePositionAndOrientation(b);PO[f,i]=a;RO[f,i]=o
    for q in p.getContactPoints():
        if q[9]>900:KO.append((f,*q[5],q[9]))
    if f%20==0:print(f,round(time.time()-t0,1),int(los.sum()),len(KO),flush=True)
KO=np.array(KO,'f4');np.savez('sturz.npz',P=PO,R=RO,C=C,nt=nt,sg=SG,ix=ix,A0=A0,tr=tr,K=KO);v=np.linalg.norm(np.diff(PO,axis=0),axis=2)*FPS;print('Höhe 50/90 %',[(f,PO[f,:nt,2].mean().round(1),np.percentile(PO[f,:nt,2],90).round(1)) for f in range(20,140,14)]);print('schnellste',v.max(1)[::15].round(1),'nächste zur Kamera',PO[:,:,1].min(1)[::15].round(1))
