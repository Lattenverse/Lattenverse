# Echte Haarsträhnen: Wurzeln auf der Kopfhaut, Leitsträhnen mit K Punkten. film.js setzt daraus jede Strähne einzeln zusammen
import sys;sys.path.insert(0,'.')
import numpy as np,pickle,json,gzip
import basis as B
from scipy.spatial import cKDTree
_q=open('./teile2.py').read()
def lade(p):
    d=pickle.load(open(p,'rb'));return d
def norm(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
H={};dat=bytearray()
def ein(a):
    while len(dat)%4:dat.append(0)
    o=len(dat);dat.extend(a.tobytes());return o
exec(_q[_q.index('sm=lambda x,a,b'):_q.index("pelz('bart_m'")].replace("for k in KOEPFE:print","for k in ():print"))
def flaeche(kn,maske):
    W=KOPFV[kn];N=norm(W,bF);f=bF[(kw[bF]>.9).all(1)];P=W[f];return W,N,f
def wurzeln(kn,maske,n,rng,topo=2):
    W,N,f=flaeche(kn,maske);ar=np.linalg.norm(np.cross(W[f[:,1]]-W[f[:,0]],W[f[:,2]]-W[f[:,0]]),axis=1);grob=maske(W,N);ka=grob[f].max(1)
    # auch Dreiecke prüfen, deren Ecken knapp ausserhalb liegen
    m=np.stack([maske((W[f]*np.array(w)[None,:,None]).sum(1),N[f].mean(1)) for w in((1/3,1/3,1/3),(.6,.2,.2),(.2,.6,.2),(.2,.2,.6))],1).max(1);p=ar*(np.maximum(ka,m)>.01);p=p/p.sum();aus=[];nn=[];ma=[];ix=[];bz=[];z=0
    while z<n:
        i=rng.choice(len(f),n*3,p=p);u=rng.random((n*3,2));u=np.where(u.sum(1,keepdims=True)>1,1-u,u);w=np.stack([1-u.sum(1),u[:,0],u[:,1]],1);q=(W[f[i]]*w[:,:,None]).sum(1);nq=(N[f[i]]*w[:,:,None]).sum(1);nq/=np.linalg.norm(nq,axis=1,keepdims=True);mq=maske(q,nq);k=rng.random(len(q))<mq**1.3;aus.append(q[k]);nn.append(nq[k]);ma.append(mq[k]);ix.append(f[i[k]]);bz.append(w[k]);z+=k.sum()
        if len(aus)>60:break
    c=lambda l:np.concatenate(l)[:n];return c(aus),c(nn),c(ma),c(ix),c(bz)
def leit(P,mind,rng):  # gleichmässig verteilte Auswahl
    t=[];rest=rng.permutation(len(P));b=[]
    for i in rest:
        if not b or ((P[b]-P[i])**2).sum(1).min()>mind**2:b.append(i)
    return np.array(b)
def stil(name,kn,maske,n,pfad,K=5,mind=.007,w=.085,locke=(0,0),buschig=.35,laenge=None,morph=False,dunkel=1.,seed=1,kiefer=False,brust=0.,Mi=(0,.82,.02),eng=.28,frei=.05,schatten=1.5):
    rng=np.random.default_rng(seed);P,N,m,ix,bz=wurzeln(kn,maske,n,rng);n=len(P);g=leit(P,mind,rng);G=pfad(P[g],N[g],np.linspace(0,1,K),rng);L=(.72+.28*rng.random(n)) if laenge is None else laenge(P,m,rng);Mi=np.array(Mi)
    e=dict(n=n,K=K,g=len(g),w=w,locke=locke,b=buschig,d=dunkel,brust=brust,r=eng,f=frei,s=schatten,m=[round(float(x),4) for x in Mi],p=ein(np.round((P-Mi)/.25*32767).astype('<i2')),l=ein(np.round(np.clip(L,0,1)*255).astype('u1')),q=ein(np.round((P[g]-Mi)/.25*32767).astype('<i2')),o=ein(np.round(np.clip(G[:,1:]/.6,-1,1)*32767).astype('<i2')))
    if kiefer:a=(A[ix][:,:,J_]*bz).sum(1);e['j']=ein(np.round(a*255).astype('u1'))
    if morph:e['mo']=ein(np.concatenate([np.round(np.clip((X[ix]*bz[:,:,None]).sum(1)/.03,-1,1)*127).astype('i1') for X in XM[kn].values()]))
    H[name]=e;print(name,n,'Leitsträhnen',len(g),'Bytes',len(dat),flush=True)
def linie(D,L,t,schwer=0.,anfang=None):  # Pfad: tritt entlang der Normalen aus und legt sich in Richtung D
    D=D/np.linalg.norm(D,axis=1,keepdims=True);L=np.broadcast_to(L,(len(D),));s=t[None,:,None];a=anfang/np.linalg.norm(anfang,axis=1,keepdims=True) if anfang is not None else D;r=(a[:,None]*(s-.5*s*s)*1.0+D[:,None]*(.5*s*s))*L[:,None,None]*1.0;r=r*1.0;r[:,:,1]-=(np.broadcast_to(schwer,L.shape)*L)[:,None]*t[None]**2;return r
def wirr(P,f,s):return np.stack([np.sin(P[:,0]*f+P[:,2]*f*.7+s)+np.sin(P[:,1]*f*1.3-P[:,0]*f*.6+s*2),np.sin(P[:,1]*f*.9+P[:,2]*f*1.1+s*3)+np.sin(P[:,0]*f*1.2+s),np.sin(P[:,2]*f+P[:,1]*f*.8+s*4)+np.sin(P[:,0]*f*.7-P[:,2]*f+s*5)],1)*.5
def schreibe(pfad):open(pfad+'.bin','wb').write(dat);z=gzip.compress(bytes(dat),9);open(pfad+'.bin.gz','wb').write(z);json.dump(H,open(pfad+'.json','w'),separators=(',',':'));print('Haare',len(dat),'gz',len(z))
