# Baut alle Einzelteile (Köpfe, Hände, Kleider, Kopfbedeckungen, Schmuck) mit gemeinsamem Skelett und schreibt web/teile.bin + teile.json
import sys;sys.path.insert(0,'.')
import numpy as np,json,struct
import basis as B,proxy as PX
from scipy.spatial import cKDTree
import fast_simplification as fs
import scipy.sparse as sp
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
KN,KI=B.KN,B.KI;rng=np.random.default_rng(5)
GRUND={'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1}
V=B.koerper(GRUND);J,E=B.gelenke(V);j=lambda n:J[KI[n]];A=B.gewichte()
yH=j('Hips')[1]
def tri(F):return np.array([t for f in F for t in([(f[0],f[1],f[2]),(f[0],f[2],f[3])] if len(f)==4 else [tuple(f)])],int)
def norm(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def nachbar(n,F):
    e=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);M=sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)).tocsr();M.data[:]=1;d=np.asarray(M.sum(1)).ravel();return sp.diags(1/np.maximum(d,1))@M
def glatt(X,F,n,l=.5):
    M=nachbar(len(X),F)
    for _ in range(n):X=X*(1-l)+(M@X)*l
    return X
def kompakt(V,F,*X):
    u,i=np.unique(F,return_inverse=True);return (V[u],i.reshape(-1,3),*[x[u] for x in X])
def subdiv(V,F,*X):  # Mittelpunkt-Unterteilung
    e=np.sort(np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,i=np.unique(e,axis=0,return_inverse=True);i=i.ravel();n=len(F);m=len(V)+i;a,b,c=m[:n],m[n:2*n],m[2*n:]
    W=np.vstack([V,(V[u[:,0]]+V[u[:,1]])/2]);Fn=np.vstack([np.stack(q,1) for q in((F[:,0],a,c),(a,F[:,1],b),(c,b,F[:,2]),(a,b,c))]);return (W,Fn,*[np.concatenate([x,(x[u[:,0]]+x[u[:,1]])/2]) for x in X])
def ao(P,N,baeume,n=40,weit=.22):
    d=rng.normal(size=(n,3));d/=np.linalg.norm(d,axis=1,keepdims=True);o=np.zeros(len(P))
    for i in range(len(P)):
        h=0;g=0;p=Vector(P[i]+N[i]*.0035)
        for q in d:
            c=q@N[i]
            if c<0:q=q-2*c*N[i];c=-c
            g+=c;v=Vector(q)
            for b in baeume:
                r=b.ray_cast(p,v,weit)
                if r[0] is not None:h+=c*(1-(r[3]/weit)**1.5);break
        o[i]=1-h/max(g,1e-6)
    return np.clip(o,0,1)
baum=lambda V,F:BVHTree.FromPolygons(V.tolist(),F.tolist())
bf=[i for i,k in enumerate(B.FG) if k=='body'];bF=tri([B.F[i] for i in bf])
hk=cKDTree(V[B.gruppe('helper-tights')]);hA=A[B.gruppe('helper-tights')]
def gew_von(P,F=None,n=6,k=6):
    d,i=hk.query(P,k=k);w=1/(d+.004)**2;w/=w.sum(1,keepdims=True);G=(hA[i]*w[:,:,None]).sum(1)
    if F is not None and n:G=glatt(G,F,n)
    return G
def starr(P,**k):
    G=np.zeros((len(P),len(KN)));
    for n,w in k.items():G[:,KI[n]]=w
    return G
TEILE={}
# typ: 0 glatt 1 Stoff 2 Ripp 3 Jeans 4 Nylon 5 Leder 6 Strick 7 Haut 8 Auge 9 Zahn 10 Metall 11 Glas 12 Mund
def teil(name,V,F,G,typ,zone,farbe=(1,1,1),uv=None,ao_=None,N=None,druck=None,morph=None,rauh=None,**ex):
    n=len(V);z=lambda x,b:np.asarray(x) if np.ndim(x)==b and np.shape(x)[0]==n else np.broadcast_to(np.asarray(x),(n,)+np.shape(x))
    TEILE[name]=dict(V=V,F=F,N=norm(V,F) if N is None else N,G=G,typ=z(typ,1),zone=z(zone,1),farbe=np.array(z(farbe,2),float) if np.ndim(farbe)==2 else np.array(np.broadcast_to(farbe,(n,3)),float),uv=np.zeros((n,2)) if uv is None else uv,ao=np.ones(n) if ao_ is None else ao_,morph=morph,**ex);print(name,n,len(F),flush=True)
def verbinde(*l):
    o=0;V,F=[],[]
    for v,f in l:V.append(v);F.append(np.asarray(f)+o);o+=len(v)
    return np.vstack(V),np.vstack(F)
# ---- Grundformen
def rohr(P,r,n=8,zu=False,deckel=True):
    P=np.asarray(P,float);m=len(P);r=np.broadcast_to(r,(m,));T=np.gradient(P,axis=0) if not zu else np.roll(P,-1,0)-np.roll(P,1,0);T/=np.linalg.norm(T,axis=1,keepdims=True);u=np.cross(T[0],[0,1,0]);u=u if np.linalg.norm(u)>.1 else np.cross(T[0],[1,0,0]);u/=np.linalg.norm(u);a=np.arange(n)*2*np.pi/n;W=[]
    for i in range(m):
        u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u);w=np.cross(T[i],u);W.append(P[i]+r[i]*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w))
    W=np.vstack(W);F=[]
    for i in range(m if zu else m-1):
        for k in range(n):p,q=i*n+k,i*n+(k+1)%n;s,t=((i+1)%m)*n+k,((i+1)%m)*n+(k+1)%n;F+=[(p,q,t),(p,t,s)]
    if not zu and deckel:
        W=np.vstack([W,P[0],P[-1]]);a0,a1=len(W)-2,len(W)-1
        for k in range(n):F+=[(a0,(k+1)%n,k),(a1,(m-1)*n+k,(m-1)*n+(k+1)%n)]
    return W,np.array(F)
def dreh_(prof,n=20,achse=1):  # Drehkörper um y, prof=[(r,y)]
    a=np.arange(n)*2*np.pi/n;W=np.vstack([np.stack([r*np.cos(a),np.full(n,y),r*np.sin(a)],1) for r,y in prof]);F=[]
    for i in range(len(prof)-1):
        for k in range(n):p,q=i*n+k,i*n+(k+1)%n;F+=[(p,p+n,q),(q,p+n,q+n)]
    return W,np.array(F)
def quader(b,h,t,r=.004):
    import itertools
    W=[];F=[];
    s=np.array([b,h,t])/2
    # abgeflachter Quader: 3 Ringe je Achse
    g=[np.array([-1,-1+r/s[k]*1.,1-r/s[k]*1.,1])*s[k] for k in range(3)];idx={}
    for a,b_,c in itertools.product(range(4),repeat=3):
        e=(a in(0,3))+(b_ in(0,3))+(c in(0,3))
        if e==0:continue
        p=np.array([g[0][a],g[1][b_],g[2][c]]);
        if e>1:
            i_=np.clip(p,-(s-r),(s-r));d=p-i_;p=i_+d/np.linalg.norm(d)*r
        idx[a,b_,c]=len(W);W.append(p)
    for ax in range(3):
        for sd in(0,3):
            for u in range(3):
                for w in range(3):
                    q=[]
                    for (x,y) in((u,w),(u+1,w),(u+1,w+1),(u,w+1)):
                        t_=[0,0,0];t_[ax]=sd;t_[(ax+1)%3]=x;t_[(ax+2)%3]=y;q.append(idx[tuple(t_)])
                    if sd==0:q=q[::-1]
                    F+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])]
    return np.array(W),np.array(F)
def lage(V,p=(0,0,0),rot=None,s=1):
    V=V*s
    if rot is not None:V=V@np.asarray(rot).T
    return V+np.asarray(p)
def rx(a):c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a):c,s=np.cos(a),np.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a):c,s=np.cos(a),np.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
# ---- Köpfe
kw=A[:,[KI[n] for n in('Neck1','Head','jaw')]].sum(1)+.6*A[:,KI['Neck']];kw=np.clip(kw,0,1)
# Hilfsnetze (Augen, Zähne, Zunge, Wimpern) gehören ganz zum Kopf
for g in B.GR:
    if g.startswith('helper') and g not in('helper-tights','helper-skirt','helper-hair','helper-genital'):
        kw[B.gruppe(g)]=1;A[B.gruppe(g)]=0;A[B.gruppe(g),KI['jaw' if g in('helper-lower-teeth','helper-tongue') else 'Head']]=1
def kopfform(z):
    W=V.copy();D=np.zeros_like(V)
    for k,w in z.items():
        X=np.zeros_like(V);B.ziel(k,w,X)
        if k.startswith('macro'):X=X-(B_G if w>0 else 0)*w
        D+=X
    D*=kw[:,None];D-=(D*(kw>.99)[:,None])[A[:,KI['Head']]>.9].mean(0)*kw[:,None]*np.array([0,1,1]);return W+D
B_G=np.zeros_like(V);B.ziel('macrodetails/caucasian-male-young',1,B_G)
KOEPFE={
'mamba':{'macrodetails/african-male-young':.45,'head/head-square':.5,'head/head-fat-incr':.35,'chin/chin-width-incr':.5,'nose/nose-scale-horiz-incr':.35,'mouth/mouth-lowerlip-volume-incr':.4,'cheek/l-cheek-bones-incr':.4,'cheek/r-cheek-bones-incr':.4,'head/head-age-incr':.25},
'jeko':{'head/head-oval':.7,'nose/nose-hump-incr':.5,'nose/nose-scale-vert-incr':.35,'cheek/l-cheek-volume-decr':.5,'cheek/r-cheek-volume-decr':.5,'chin/chin-height-incr':.35,'head/head-scale-horiz-decr':.3},
'maho':{'macrodetails/asian-male-young':.25,'head/head-round':.45,'nose/nose-scale-horiz-incr':.4,'nose/nose-hump-incr':.35,'chin/chin-prominent-incr':.4,'mouth/mouth-upperlip-volume-incr':.3},
'neutral':{'head/head-rectangular':.3,'chin/chin-width-incr':.25,'nose/nose-curve-concave':.3},
'afro':{'macrodetails/african-male-young':1.,'head/head-oval':.3,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3}}
AUS='expression/units/caucasian/'
MORPH=[('auf',{AUS+'mouth-open':1.}),('rund',{AUS+'mouth-pursing':.9,AUS+'mouth-protusion':.5,AUS+'mouth-open':.25}),('breit',{AUS+'mouth-corner-puller':.8,AUS+'mouth-parling':.6}),('zu',{AUS+'eye-left-closure':1.,AUS+'eye-right-closure':1.}),('boese',{AUS+'eyebrows-left-down':1.,AUS+'eyebrows-right-down':1.,AUS+'nose-compression':.5}),('hoch',{AUS+'eyebrows-left-up':1.,AUS+'eyebrows-right-up':1.})]
def flaechen(gr):
    r=[(f,t) for f,t,g in zip(B.F,B.FT,B.FG) if g in gr];return [f for f,t in r],[t for f,t in r]
def mit_uv(V,Fq,Tq,*X):  # Ecken nach UV trennen
    F=tri(Fq);T=tri(Tq);k=np.stack([F.ravel(),T.ravel()],1);u,i=np.unique(k,axis=0,return_inverse=True);return V[u[:,0]],i.ravel().reshape(-1,3),B.VT[u[:,1]],u[:,0]
yN=j('Neck')[1]
KOPFV={};XM={}
def kopf(name):
    W=kopfform(KOEPFE[name]);KOPFV[name]=W;Fq,Tq=flaechen(('body',));keep=[i for i,f in enumerate(Fq) if W[f].mean(0)[1]>yN-.075 and abs(W[f].mean(0)[0])<.15 and A[f][:,[KI['LeftArm'],KI['RightArm']]].sum()<.6]
    P,F,uv,o=mit_uv(W,[Fq[i] for i in keep],[Tq[i] for i in keep]);NN=norm(W,bF)[o]
    n=len(P);typ=np.full(n,7);l=[(P,F,uv,o,NN,typ,np.ones((n,3)))]
    for g,t,c in(('helper-l-eye',8,(1,1,1)),('helper-r-eye',8,(1,1,1)),('helper-upper-teeth',9,(.93,.9,.82)),('helper-lower-teeth',9,(.9,.86,.78)),('helper-tongue',12,(.42,.13,.13))):
        a,b=flaechen((g,));p,f,q,oo=mit_uv(W,a,b);p=p-np.array([0,.015,.014])*(g=='helper-tongue');l.append((p,f,q,oo,norm(p,f),np.full(len(p),t),np.broadcast_to(c,(len(p),3))))
    s=0;V_,F_,U_,O_,N_,T_,C_=[],[],[],[],[],[],[]
    for p,f,q,oo,nn,t,c in l:V_.append(p);F_.append(f+s);U_.append(q);O_.append(oo);N_.append(nn);T_.append(t);C_.append(c);s+=len(p)
    P=np.vstack(V_);F=np.vstack(F_);o=np.concatenate(O_);N=np.vstack(N_);M=[];XM[name]={}
    for mn,z in MORPH:
        X=np.zeros_like(V)
        for k,w in z.items():B.ziel(k,w,X)
        X[B.gruppe('helper-tongue')]+=np.array([0,-.011,-.004])*{'auf':1.,'rund':.5}.get(mn,0);W2=W+X;XM[name][mn]=X;M.append((mn,(X)[o],norm(W2,bF)[o]-norm(W,bF)[o]))
    a=ao(P,N,[baum(W,bF)],32,.12);t=np.concatenate(T_);a=np.where((t==9)|(t==12),np.clip(a+.0,.25,.7),a)
    teil('kopf_'+name,P,F,A[o],t,np.where(t==7,6,0),np.vstack(C_),np.vstack(U_),a,N,morph=M if name!='afro' else None,auge=[(W[B.gruppe('helper-l-eye')].max(0)+W[B.gruppe('helper-l-eye')].min(0))/2])
# ---- Haut an Armen und Beinen
def haut(name,m):
    Fq,Tq=flaechen(('body',));keep=[i for i,f in enumerate(Fq) if m(V[f].mean(0),A[f].mean(0))];P,F,uv,o=mit_uv(V,[Fq[i] for i in keep],[Tq[i] for i in keep]);N=norm(V,bF)[o];teil(name,P,F,A[o],7,6,(1,1,1),uv,ao(P,N,[baum(V,bF)],20,.08),N)
def hoch(P,s):a,b=j(s+'ForeArm'),j(s+'Hand');d=(b-a)/np.linalg.norm(b-a);return (b-P)@d
aw=lambda a:a[[KI[n] for n in KN if 'Arm' in n or 'Hand' in n or n.startswith('finger')]].sum()
bw=lambda a:a[[KI[n] for n in KN if 'Leg' in n or 'Foot' in n or 'Toe' in n]].sum()
# ---- Kleider
def weniger(P,F,q):
    m=bpy.data.meshes.new('d');m.from_pydata(P.tolist(),[],F.tolist());o=bpy.data.objects.new('d',m);bpy.context.scene.collection.objects.link(o);d=o.modifiers.new('d','DECIMATE');d.ratio=q;e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();p=np.array([v.co[:] for v in e.vertices]);f=np.array([t.vertices[:] for t in e.loop_triangles]);bpy.data.objects.remove(o);return p,f
def kleid(name,typ,zone,fein=9000,grob=2400,saum=None,rand=.012,druck=None,form=None,ripp=None,farbe=None):
    d=np.load('./k_%s.npz'%name);P,F,R=d['V'].astype(float),d['F'],d['P'];G0=d['G'];P0=P.copy()
    if form:P,F,R=form(P,F,R)
    G=G0 if len(P)==len(G0) else G0[cKDTree(P0*[1,1,1]).query(P)[1]] if form is None else G0[cKDTree(d['P']).query(R)[1]]
    N=norm(P,F);b1=[baum(P,F),baum(V,bF)]
    for lod,z in(('',fein),('_g',grob)):
        if len(F)>z:p,f=weniger(P,F,z/len(F))
        else:p,f=P,F
        p,f=kompakt(p,np.asarray(f));t=cKDTree(P);d,i=t.query(p,k=4);nl=norm(p,f);w=1/(d+.001)**2;w=w*((N[i]*nl[:,None,:]).sum(2)>.2)+1e-9;w/=w.sum(1,keepdims=True);n=(N[i]*w[:,:,None]).sum(1);n/=np.linalg.norm(n,axis=1,keepdims=True);r=(R[i]*w[:,:,None]).sum(1);g=(G[i]*w[:,:,None]).sum(1);ty=np.full(len(p),typ);
        if ripp is not None:ty=np.where(ripp(r),2,ty)
        a=ao(p,n,b1,40 if not lod else 24)
        # Saum nach innen umlegen, damit der Stoff dick wirkt
        ka=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);e=np.sort(ka,1);u,ix,c=np.unique(e,axis=0,return_index=True,return_counts=True);rd=ka[ix[c==1]];ri=np.unique(rd);inn=(nachbar(len(p),f)@p)[ri]-p[ri];inn/=np.maximum(np.linalg.norm(inn,axis=1,keepdims=True),1e-9);n0=len(p);k=len(ri);ab_=np.zeros(n0,int);ab_[ri]=np.arange(k);q=lambda x,*z:np.concatenate([x,x[ri],x[ri]])
        m_=n[ri];p=np.vstack([p,p[ri]-m_*rand*.45,p[ri]-m_*rand*.8+inn*.022]);x,y=ab_[rd[:,0]],ab_[rd[:,1]];f=np.vstack([f,np.stack([rd[:,1],rd[:,0],n0+x],1),np.stack([rd[:,1],n0+x,n0+y],1),np.stack([n0+y,n0+x,n0+k+x],1),np.stack([n0+y,n0+k+x,n0+k+y],1)])
        n=np.vstack([n,-inn*.8-m_*.2,-m_]);g,r,ty=q(g),q(r),q(ty);a=np.concatenate([a,a[ri]*.75,a[ri]*.25])
        teil(name+lod,p,f,g,ty,zone,(1,1,1) if farbe is None else farbe(r),np.stack([r[:,0],r[:,1]],1),a,n)
def huft_ein(P,F,R):  # Hosenbund unter dem Oberteil einziehen
    N=norm(P,F);k=np.clip((P[:,1]-(yH-.2))/.13,0,1);k=k*k*(3-2*k);c=np.array([0,0,.012]);d=(P-c)*[1,0,1];l=np.linalg.norm(d,axis=1,keepdims=True);P=P-d/np.maximum(l,1e-6)*(k[:,None]*np.minimum(.028,l*.2));m=P[F][:,:,1].max(1)<yH+.005
    F=F[m];u,i=np.unique(F,return_inverse=True);return P[u],i.reshape(-1,3),R[u]
def puff(P,F,R):
    P=glatt(P,F,14,.5);N=norm(P,F);arm=np.abs(R[:,0])>.24;s=np.where(arm,np.where(R[:,0]>0,(R-j('LeftArm'))@((j('LeftForeArm')-j('LeftArm'))/np.linalg.norm(j('LeftForeArm')-j('LeftArm'))),(R-j('RightArm'))@((j('RightForeArm')-j('RightArm'))/np.linalg.norm(j('RightForeArm')-j('RightArm')))),R[:,1]);s=s/.078
    q=np.abs(np.sin(np.pi*s))**.42;a=np.arctan2(P[:,0],P[:,2]-.02);fal=np.sin(a*46+np.sin(s*7)*2+np.floor(s)*2.1)*.5+np.sin(a*83+np.floor(s)*4.3)*.5
    h=.024*q+fal*.0026*(1-q)**.5*np.clip(q*3,0,1);rein=np.where(arm,np.clip(np.where(R[:,0]>0,hoch(R,'Left'),hoch(R,'Right'))/.05,0,1),np.clip((R[:,1]-(yH-.0))/.05,0,1));return glatt(P+N*(h*rein)[:,None],F,1,.35),F,R
