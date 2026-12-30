import sys;sys.path.insert(0,'.')
import numpy as np,time
from kleid import *;import kleid as K
from gpytoolbox import remesh_botsch
from scipy.spatial import cKDTree
KN,KI=B.KN,B.KI
V=B.koerper({'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1});J,E=B.gelenke(V);j=lambda n:J[KI[n]]
V_R=V.copy();J_R=J.copy();WI=.47
def halt(w=WI):  # Matrizen je Knochen: Arme um w nach unten
    M=np.tile(np.eye(4),(len(KN),1,1))
    for s_,z in(('Left',-1),('Right',1)):
        a=z*w;c_,q=np.cos(a),np.sin(a);R_=np.eye(4);R_[:2,:2]=[[c_,-q],[q,c_]];p=J_R[KI[s_+'Arm']];T1=np.eye(4);T1[:3,3]=p;T2=np.eye(4);T2[:3,3]=-p;X=T1@R_@T2
        for n in KN:
            if n in(s_+'Arm',s_+'ForeArm',s_+'Hand') or n.startswith('finger') and n.endswith('.'+s_[0]):M[KI[n]]=X
    return M
MP=halt()
def stellen(P,G,zur=False):
    m=np.einsum('ij,jkl->ikl',G,MP);m=np.linalg.inv(m) if zur else m;return np.einsum('ikl,il->ik',m,np.hstack([P,np.ones((len(P),1))]))[:,:3]
V=stellen(V,B.gewichte_);J=np.array([(MP[i]@np.r_[J_R[i],1])[:3] for i in range(len(KN))])
arm=lambda W:W[:,[KI[n] for n in KN if 'Arm' in n or 'Hand' in n or n.startswith('finger')]].sum(1)
bein=lambda W:W[:,[KI[n] for n in KN if 'Leg' in n or 'Foot' in n or 'Toe' in n]].sum(1)
def dreiecke(F):return np.array([t for f in F for t in((f[0],f[1],f[2]),(f[0],f[2],f[3])) if True] if len(F[0])==4 else F)
def fein(V,F,A):  # einmal glatt unterteilen, Gewichte mitnehmen
    o=netz('x',V,F);
    m=o.modifiers.new('u','SUBSURF');m.levels=1;V2,F2=holen(o);bpy.data.objects.remove(o);d,i=cKDTree(V).query(V2,k=4);w=1/(d+1e-5)**2;w/=w.sum(1,keepdims=True);return V2,dreiecke(F2),(A[i]*w[:,:,None]).sum(1)
def schnitt(V,F,A,f):
    f=np.where(np.abs(f)<1e-7,1e-7,f);nV=list(V);nA=list(A);K_={};aus=[]
    def m(a,b):
        k=(min(a,b),max(a,b))
        if k not in K_:
            a,b=k;u=f[a]/(f[a]-f[b]);K_[k]=len(nV);nV.append(V[a]+(V[b]-V[a])*u);nA.append(A[a]+(A[b]-A[a])*u)
        return K_[k]
    for t in F:
        p=[i for i in range(3) if f[t[i]]>0]
        if len(p)==3:aus.append(t)
        elif len(p)==2:
            i=[q for q in range(3) if q not in p][0];a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];x,y=m(a,b),m(a,c);aus+=[(x,b,c),(x,c,y)]
        elif len(p)==1:
            i=p[0];a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];aus.append((a,m(a,b),m(a,c)))
    F2=np.array(aus);u,i=np.unique(F2,return_inverse=True);return np.array(nV)[u],i.reshape(-1,3),np.array(nA)[u]
def groesste(V,F,A):
    import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as cc
    n=len(V);g=sp.coo_matrix((np.ones(len(F)*3),(F.ravel(),np.roll(F,1,1).ravel())),(n,n));k,l=cc(g,False);b=np.argmax(np.bincount(l));m=l[F[:,0]]==b;u,i=np.unique(F[m],return_inverse=True);return V[u],i.reshape(-1,3),A[u]
def hoch(P,s):a,b=j(s+'ForeArm'),j(s+'Hand');d=(b-a)/np.linalg.norm(b-a);return (b-P)@d
def oben(P,s):a,b=j(s+'Arm'),j(s+'ForeArm');d=(b-a)/np.linalg.norm(b-a);return (P-a)@d
seite=lambda P,f:np.where(P[:,0]>0,f(P,'Left'),f(P,'Right'))
g=[f for f,k in zip(B.F,B.FG) if k=='helper-tights'];HV,HF,hu=teilnetz(V,g,np.ones(len(V),bool));HA=B.gewichte_[hu]
def neuv(V,F,kante):
    o=np.array(V,float);W,G=remesh_botsch(o,np.array(F,np.int32),12,kante);return W,G
def hals(P,rx_,rz_,tief=.0):
    r=np.sqrt((P[:,0]/rx_)**2+((P[:,2]-.012)/np.where(P[:,2]>.012,rz_+tief,rz_))**2)-1;return np.maximum(r*rx_,.634-P[:,1])
def hals_alt(P,vorn,hinten):  # schräge Halsebene
    z0,z1=-.045,.085;y=hinten+(vorn-hinten)*np.clip((P[:,2]-z0)/(z1-z0),-.3,1.3);return y-P[:,1]
def stueck(name,feld,kante,simk,offset):
    t=time.time();a,b,c=fein(HV,HF,HA);P,F,A=schnitt(a,b,c,feld(a,c));P,F,A=groesste(P,F,A);P,F=neuv(P,F,kante);print(name,len(P),len(F),flush=True)
    W,G=sim(name,P,F.tolist(),kol,stufen=0,offset=offset,**simk);G=np.array(G)
    from scipy.sparse import coo_matrix,diags
    # Gewichte vom Schnittmuster übernehmen: Ärmel bleibt Ärmel, auch wenn er am Rumpf anliegt
    d,i=cKDTree(HV).query(P,k=5);w_=1/(d+.004)**2;w_/=w_.sum(1,keepdims=True);Gp=(HA[i]*w_[:,:,None]).sum(1);Gw=Gp.copy();e=np.vstack([G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);Mn=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(W),len(W))).tocsr();Mn.data[:]=1;Mn=diags(1/np.maximum(np.asarray(Mn.sum(1)).ravel(),1))@Mn
    for _ in range(26):Gw=Gw*.4+(Mn@Gw)*.6
    # Unterhalb der Hüfte folgt das Oberteil den Beinen wie die Hose darunter, sonst drückt sie durch
    if name in('hoodie','trikot','puffer'):
        ok=arm(HA)<.15;kt=cKDTree(HV[ok]);HB=HA[ok];d,i=kt.query(W,k=6);w_=1/(d+.006)**2;w_/=w_.sum(1,keepdims=True);Gn=(HB[i]*w_[:,:,None]).sum(1)
        for _ in range(90):Gn=Gn*.3+(Mn@Gn)*.7
        u=np.clip((yH+.10-W[:,1])/.14,0,1);u=(u*u*(3-2*u)*(arm(Gw)<.2))[:,None];Gw=Gw*(1-u)+Gn*u
    np.savez('./k_%s.npz'%name,V=stellen(W,Gw,True),F=G,P=stellen(P,Gp,True),G=Gw,Vh=W);print(name,'fertig',round(time.time()-t),flush=True)
K.neu();bf=[f for f,k in zip(B.F,B.FG) if k=='body'];bV,bF,bu=teilnetz(V,bf,np.ones(len(V),bool));
import proxy as PX
sd,_=PX.lade('clothes/shoes06/shoes06.json');sF,sU=PX.faces(sd);sS,so,sr,sw=PX.setze(sd,V,B.V0);sV=sS+so*.1;kV=np.vstack([bV,sV]);kF=[list(f) for f in bF]+[[i+len(bV) for i in f] for f in sF];kol=None
def koll(mit=None):
    global kol
    if kol:bpy.data.objects.remove(kol)
    a,b=kV,kF
    if mit:d=np.load('./k_%s.npz'%mit);b=b+(d['F']+len(a)).tolist();a=np.vstack([a,d['Vh']])
    kol=kollision(a,b)
yH=j('Hips')[1];yF=j('LeftFoot')[1];yK=j('LeftLeg')[1]
top=lambda saum,hand,vorn:lambda P,A:np.minimum.reduce([np.where(arm(A)>.5,1,P[:,1]-saum),np.where(arm(A)>.5,seite(P,hoch)-hand,1),hals(P,*vorn),np.where((arm(A)<.5)&(np.abs(P[:,0])>.33),-1,1)])
def eng_o(saum,hand,b=.05,h=.055):
    return lambda P:np.where(np.abs(P[:,0])>.215,np.clip((hand+h-seite(P,hoch))/.012,0,1),np.clip((saum+b-P[:,1])/.012,0,1))
unten=lambda bund,saum:lambda P,A:np.minimum.reduce([bund-P[:,1],P[:,1]-saum,np.where(arm(A)>.3,-1,1)])
HOSEN=('trainer','jeans','shorts')
pin_h=lambda a,b,t:lambda P:np.clip(1-(hals(P,a,b,t)-.004)/.018,0,1)*(P[:,1]>.6)
def eng_u(bund,saum,s=.03):return lambda P:np.maximum(np.clip((P[:,1]-(bund-.045))/.01,0,1),np.clip((saum+s-P[:,1])/.01,0,1) if s else 0)
pin_u=lambda bund:lambda P:np.clip((P[:,1]-(bund-.02))/.01,0,1)
TEILE={
'hoodie':lambda:stueck('hoodie',top(yH-.05,-.012,(.088,.082,.004)),.0085,dict(weit=-.2,eng=.03,eng_fn=eng_o(yH-.05,-.012),pin_fn=pin_h(.088,.082,.004),steif=18,biege=2.2,masse=.35,frames=44),.016),
'trikot':lambda:stueck('trikot',lambda P,A:np.minimum.reduce([np.where(arm(A)>.5,1,P[:,1]-(yH-.09)),np.where(arm(A)>.35,.2-seite(P,oben),1),hals(P,.077,.072,.006)]),.0085,dict(weit=-.24,eng=0.,pin_fn=pin_h(.077,.072,.006),steif=10,biege=.15,masse=.14,frames=44),.014),
'trainer':lambda:stueck('trainer',unten(yH+.02,yF+.03),.0085,dict(weit=-.24,eng=.04,eng_fn=eng_u(yH+.02,yF+.03,.035),pin_fn=pin_u(yH+.02),steif=12,biege=.6,masse=.25,frames=44),.014),
'jeans':lambda:stueck('jeans',unten(yH+.01,yF+.012),.0085,dict(weit=-.22,eng=.02,eng_fn=eng_u(yH+.01,yF,0),pin_fn=pin_u(yH+.01),steif=40,biege=7.,masse=.45,frames=44),.016),
'shorts':lambda:stueck('shorts',unten(yH+.02,yK+.01),.0085,dict(weit=-.3,eng=.04,eng_fn=eng_u(yH+.02,yK,0),pin_fn=pin_u(yH+.02),steif=14,biege=1.2,masse=.25,frames=40),.016),
'puffer':lambda:stueck('puffer',top(yH-.02,.012,(.080,.076,.0)),.0085,dict(weit=-.2,eng=.02,eng_fn=eng_o(yH-.02,.012,.035,.04),pin_fn=pin_h(.08,.076,0.),steif=30,biege=6.,masse=.3,frames=34),.03)}
for n in sys.argv[1:]:koll(None if n in HOSEN else 'jeans');TEILE[n]()
