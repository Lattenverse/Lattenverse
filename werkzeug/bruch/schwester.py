# Die Lattenschwester: Körper MakeHuman (CC0), Kasack und Hose aus dem Hüllnetz, Haarknoten, Häubchen mit Becher, roter Latte-Becher in der Hand
import sys;sys.path.insert(0,'../dreh')
import mocap as MO,basis as B
from dinge import *
import welt as W
from scipy.spatial.transform import Rotation as RO
from scipy.spatial import cKDTree
KN,KI,KOE,EL=B.KN,B.KI,MO.KOE,B.EL
zb=lambda V:np.stack([V[...,0],-V[...,2],V[...,1]],-1)
ZI={'macrodetails/caucasian-female-young':1,'macrodetails/universal-female-young-averagemuscle-averageweight':1,'head/head-oval':.6,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3,'mouth/mouth-angles-up':.55,'mouth/mouth-lowerlip-volume-incr':.3,'mouth/mouth-upperlip-volume-incr':.3,'nose/nose-scale-horiz-decr':.3,'chin/chin-width-decr':.2}
if __import__('os').environ.get('MICHELLE'):ZI.update({'macrodetails/caucasian-female-young':.70,'macrodetails/caucasian-female-old':.30,'macrodetails/universal-female-young-averagemuscle-averageweight':.55,'macrodetails/universal-female-young-maxmuscle-averageweight':.45,'head/head-age-incr':.35,'head/head-fat-decr':.45,'head/head-scale-vert-incr':.25,'cheek/l-cheek-bones-incr':.7,'cheek/r-cheek-bones-incr':.7,'cheek/l-cheek-volume-decr':.55,'cheek/r-cheek-volume-decr':.55,'chin/chin-height-incr':.3,'chin/chin-prominent-incr':.25,'mouth/mouth-angles-up':.35})
for k_,w_ in(('mouth-corner-puller',.50),('mouth-elevation',.12),('eye-left-slit',.10),('eye-right-slit',.10),('eyebrows-left-up',.22),('eyebrows-right-up',.22)):ZI['expression/units/caucasian/'+k_]=w_
K=B.koerper(ZI);LID=np.zeros_like(K);B.ziel('expression/units/caucasian/eye-left-closure',1.,LID);B.ziel('expression/units/caucasian/eye-right-closure',1.,LID);A=B.gewichte();J,_E=B.gelenke(K);j=lambda n:J[KI[n]]
def tri(F):return np.array([t for f in F for t in(((f[0],f[1],f[2]),(f[0],f[2],f[3])) if len(f)==4 else (tuple(f),))])
def nrm(V,F):
    N=np.zeros_like(V);a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]];x=np.cross(b-a,c-a);[np.add.at(N,F[:,i],x) for i in range(3)];return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
def glaetten(V,F,n,k=.5,fest=None):
    from scipy.sparse import coo_matrix
    e=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);M_=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(V),)*2).tocsr();M_.data[:]=1;g=np.maximum(np.asarray(M_.sum(1)).ravel(),1)[:,None]
    for _ in range(n):D=M_@V/g-V;V=V+D*k*(1 if fest is None else fest[:,None])
    return V
def unterteilt(V,F,A_):
    """Jedes Dreieck in vier, Gewichte mit"""
    e=np.sort(np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,i=np.unique(e,axis=0,return_inverse=True);i=i.reshape(3,-1);n=len(V);a,b,c=n+i[0],n+i[1],n+i[2];F2=np.vstack([np.stack([F[:,0],a,c],1),np.stack([F[:,1],b,a],1),np.stack([F[:,2],c,b],1),np.stack([a,b,c],1)]);return np.vstack([V,V[u].mean(1)]),F2,np.vstack([A_,A_[u].mean(1)])
def ausschnitt(gruppe_,maske):
    F=[f for f,k in zip(B.F,B.FG) if k==gruppe_ and all(maske[i] for i in f)];u=sorted({i for f in F for i in f});nr={a:i for i,a in enumerate(u)};u=np.array(u);return K[u],tri([[nr[i] for i in f] for f in F]),A[u]
def schnitt(V,F,A_,f):
    """Netz dort abschneiden, wo f kleiner als 0 ist: glatte Kanten"""
    f=np.where(np.abs(f)<1e-6,1e-6,f);nV=list(V);nA=list(A_);K_={};aus=[]
    def m(a,b):
        k=(min(a,b),max(a,b))
        if k not in K_:a,b=k;u=f[a]/(f[a]-f[b]);K_[k]=len(nV);nV.append(V[a]+(V[b]-V[a])*u);nA.append(A_[a]+(A_[b]-A_[a])*u)
        return K_[k]
    for t in F:
        p=[i for i in range(3) if f[t[i]]>0]
        if len(p)==3:aus.append(tuple(t))
        elif len(p)==2:i=[q for q in range(3) if q not in p][0];a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];x,y=m(a,b),m(a,c);aus+=[(x,b,c),(x,c,y)]
        elif len(p)==1:i=p[0];a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];aus.append((a,m(a,b),m(a,c)))
    F2=np.array(aus);u,i=np.unique(F2,return_inverse=True);return np.array(nV)[u],i.reshape(-1,3),np.array(nA)[u]
def raender(F):
    e=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);k=np.sort(e,1);u,ix,c=np.unique(k,axis=0,return_index=True,return_counts=True);nx={int(a):int(b) for a,b in e[ix[c==1]]};L=[]
    while nx:
        a=next(iter(nx));l=[a]
        while l[-1] in nx:
            b=nx.pop(l[-1])
            if b==a:break
            l.append(b)
        if len(l)>8:L.append(np.array(l))
    return L
class Schwester:
    def __init__(s):
        s.T=[];arm=lambda n:A[:,[KI[k] for k in KN if n in k]].sum(1);ua=arm('ForeArm')+arm('Hand')+A[:,[i for i,k in enumerate(KN) if k.startswith('finger')]].sum(1);oa=A[:,[KI['LeftArm'],KI['RightArm']]].sum(1);yS=j('LeftUpLeg')[1];yN=j('Neck')[1]
        ell=np.minimum(np.linalg.norm(K-j('LeftForeArm'),axis=1),np.linalg.norm(K-j('RightForeArm'),axis=1))
        # Weisses Oberteil mit Trägern und kurze Hose, rot eingefasst: wie die Figur in der Stadt
        kF=tri([f for f,g_ in zip(B.F,B.FG) if g_=='body']);kN=nrm(K,kF);ki=np.unique(kF);kt=cKDTree(K[ki])
        def raus(V,ab):
            # Stoff liegt immer mindestens ab über der Haut
            for _ in range(3):dd,ii=kt.query(V,k=6);w=1/(dd+.003);w/=w.sum(1,keepdims=True);p=(K[ki][ii]*w[...,None]).sum(1);n_=(kN[ki][ii]*w[...,None]).sum(1);n_/=np.linalg.norm(n_,axis=1,keepdims=True)+1e-9;V=V+n_*np.clip(ab-((V-p)*n_).sum(1),0,.03)[:,None]
            return V
        TV,TF,TA=ausschnitt('helper-tights',(ua<.6)&(K[:,1]>yS-.32)&(K[:,1]<yN+.06));TV=glaetten(TV,TF,2);TV,TF,TA=unterteilt(TV,TF,TA)
        def kleid(feld,dick,gl,n=1,weit=0):
            V,F,G=schnitt(TV,TF,TA,feld(TV,TA))
            for l in raender(F):
                for _ in range(8):V[l]=V[l]*.5+.25*(V[np.roll(l,1)]+V[np.roll(l,-1)])
            V=V+nrm(V,F)*dick
            for _ in range(n):V,F,G=unterteilt(V,F,G);V=glaetten(V,F,2,.45)
            N=nrm(V,F);q=V*np.array([7.,3.2,7.]);f=np.clip(fbm(q,4,2.1,.5,True)-.30,0,1)*.030+fbm(V*[16,9,16],3)*.006;V=V+N*(f*weit)[:,None];return raus(V,dick*.85),F,G
        aw=lambda G:G[:,[KI[k] for k in KN if 'Arm' in k or 'Hand' in k]].sum(1)
        def f_oben(V,G):x=np.abs(V[:,0]);y=V[:,1];ob_=yN-.108-.042*np.exp(-(x/.034)**2)-.40*np.clip(x-.112,0,1);band=np.minimum(ob_-y,y-(yN-.300));tr=np.minimum(np.minimum(x-.068,.096-x),y-(yN-.20));return np.minimum(np.maximum(band,tr),(.45-aw(G))*.12)
        f_hose=lambda V,G:np.minimum(V[:,1]-(yS-.092+.40*np.clip(np.abs(V[:,0])-.07,0,.1)),yS+.098-V[:,1])
        def stueck(name,maske,dick,gl,einf):
            v,f,g=kleid(maske,dick,gl,1,.35);L_=raender(f)
            for l_ in L_:
                for _ in range(26):v[l_]=v[l_]*.5+.25*(v[np.roll(l_,1)]+v[np.roll(l_,-1)])
            v=raus(v,dick*.45);s.T.append((name,v,f,g,'weissst'))
            for i_,l_ in enumerate(L_):
                q=np.r_[l_,l_[:2]];n_=nrm(v,f)[q];ym=v[l_][:,1].mean();br=einf(ym);C=v[q]+n_*(.0045 if br else .0015)
                if br:  # flaches Band statt Schnur
                    P=np.stack([C+[0,-br*.5,0],C+n_*.0016,C+[0,br*.5,0]],1).reshape(-1,3);s.T.append((name+'b%d'%i_,P,gitter(len(q),3),np.repeat(g[q],3,0),'rotst'))
                else:a_,b_=roehre(C,np.full(len(q),.0028),6);s.T.append((name+'r%d'%i_,a_,b_,np.repeat(g[q],6,0),'rotst'))
        stueck('oben',f_oben,.0075,2,lambda y:.022 if y<yN-.27 else 0)
        stueck('hose',f_hose,.0085,2,lambda y:.028 if y>yS+.05 else 0)
        # Haut mit Hautbild
        b=np.zeros(len(K),bool);b[B.gruppe('body')]=1;kopf=A[:,[KI[k] for k in('Head','jaw','Neck1','Neck')]].sum(1)>.02;sicht=b;s.haut=s.mit_uv(sicht);s.lid=LID[s.PI]
        V,F,G,uv=s.haut;s.T.append(('haut',V,F,G,'haut',uv))
        s.augen=[K[B.gruppe(g)].mean(0) for g in('helper-l-eye','helper-r-eye')];s.wimpern=[]
        s.wimpern_()
        s.mat();s.haare();s.o=[]
    def wimpern_(s):
        r=np.random.default_rng(5);kb=cKDTree(K[B.gruppe('body')]);s.W=[]
        for g,e,n,lg,wd in(('helper-l-eyelashes-1',0,120,1.02,.00046),('helper-r-eyelashes-1',1,120,1.02,.00046),('helper-l-eyelashes-2',0,54,.50,.00026),('helper-r-eyelashes-2',1,54,.50,.00026)):
            V=K[B.gruppe(g)];c=s.augen[e];d=np.linalg.norm(V-c,axis=1);x=V[:,0];lo,hi=x.min(),x.max();q=np.linspace(lo,hi,12);R_=[];T_=[]
            for a_,b_ in zip(q[:-1],q[1:]):
                m=(x>=a_-1e-4)&(x<=b_+1e-4)
                if m.sum()>1:i=np.where(m)[0];R_.append(V[i[np.argmin(d[i])]]);T_.append(V[i[np.argmax(d[i])]])
            R_,T_=np.array(R_),np.array(T_);pr=[np.polyfit(R_[:,0],R_[:,k],3) for k in(1,2)];pt=[np.polyfit(R_[:,0],(T_-R_)[:,k],2) for k in(0,1,2)];X=np.sort(r.uniform(R_[:,0].min(),R_[:,0].max(),n));P0=np.stack([X,np.polyval(pr[0],X),np.polyval(pr[1],X)],1);D=np.stack([np.polyval(p,X) for p in pt],1)*(lg*r.uniform(.72,1.08,n))[:,None]+r.normal(0,.0005,(n,3));t=np.linspace(0,1,6);au_=1 if g.endswith('1') else -1;C=P0[:,None]+D[:,None]*t[None,:,None]+np.array([0,au_*.0013,0])*(t**2)[None,:,None];si=np.cross(D,[0,1,0]);si/=np.linalg.norm(si,axis=1,keepdims=True)+1e-9;w=wd*(1-t*.8);V2=np.stack([C-si[:,None]*w[None,:,None],C+si[:,None]*w[None,:,None]],2).reshape(-1,3);o=(np.arange(n)*12)[:,None]+np.arange(5)[None]*2;F=np.stack([o,o+1,o+3,o+2],2).reshape(-1,4);ii=B.gruppe('body')[kb.query(P0)[1]];s.W.append((V2,F,np.repeat(LID[ii],12,0)))
            if au_>0:  # feiner Lidstrich an den Wurzeln
                X=np.linspace(R_[:,0].min(),R_[:,0].max(),24);P=np.stack([X,np.polyval(pr[0],X)-.0001,np.polyval(pr[1],X)+.0002],1);a_,b_=roehre(P,np.full(24,.00062)*np.sin(np.linspace(.25,np.pi-.25,24)),5);ii=B.gruppe('body')[kb.query(P)[1]];s.W.append((a_,b_,np.repeat(LID[ii],5,0)))
    def mit_uv(s,m):
        P=[];U=[];nr={};F=[]
        for f,t,g in zip(B.F,B.FT,B.FG):
            if g!='body' or not all(m[i] for i in f):continue
            q=[]
            for i,k in zip(f,t):
                if (i,k) not in nr:nr[i,k]=len(P);P.append(i);U.append(B.VT[k])
                q.append(nr[i,k])
            F+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])] if len(q)==4 else [tuple(q)]
        s.PI=np.array(P);return K[P],np.array(F),A[P],np.array(U)
    def mat(s):
        s.M={};h=M('shaut');im=bpy.data.images.load('../dreh/quellen/mhd/skins/young_caucasian_female/textures/young_lightskinned_female_diffuse.png');q=h.n('ShaderNodeTexImage',{'Vector':h.n('ShaderNodeUVMap').outputs[0]});q.image=im;p=pos_(h);k=h.rausch(p,90,5,.6);s.M['haut']=h.fertig(Base_Color=h.mix(.12,q.outputs[0],(.62,.33,.25)),Roughness=.46,Specular_IOR_Level=.42,Subsurface_Weight=.12,Subsurface_Radius=(.012,.004,.002),Normal=h.bump(k,.18,.0008))
        def stoff(n,c,k=.86):m=M(n);p=pos_(m);w=m.rausch(p,700,2,.5);f=m.rausch(p,5,5);return m.fertig(Base_Color=m.mix(m.r(f,.3,.7,0,.35),c,tuple(x*k for x in c)),Roughness=.88,Sheen_Weight=.2,Normal=m.bump(w,.3,.0008))
        s.M['weissst']=stoff('sweissst',(.80,.80,.79));s.M['rotst']=stoff('srotst',(.52,.018,.026));s.M['rand']=stoff('srand',(.16,.42,.40));s.M['weiss']=stoff('shaube',(.82,.82,.81));s.M['wimper']=M('swim').fertig(Base_Color=(.012,.008,.006),Roughness=.6)
        r=M('srot');im_=M('siris');t=im_.at('ton');wi=im_.at('winkel');fa=im_.rausch(im_.n('ShaderNodeCombineXYZ',{0:im_.ma('MULTIPLY',wi,9.),1:im_.ma('MULTIPLY',t,1.4)}).outputs[0],3.,5,.7);ic=im_.mix(im_.r(fa,.34,.66),(.040,.120,.140),(.17,.33,.32));ic=im_.mix(im_.r(t,.42,.62,.75,0),ic,(.40,.36,.18));ic=im_.mix(im_.r(t,.80,.99),ic,(.012,.030,.038));ic=im_.mix(im_.r(t,.33,.37,1,0),ic,(.002,.002,.002));s.M['iris']=im_.fertig(Base_Color=ic,Roughness=.35,Coat_Weight=1.,Coat_Roughness=.02,Specular_IOR_Level=.6)
        sk=M('ssklera');p=pos_(sk);s.M['sklera']=sk.fertig(Base_Color=sk.mix(sk.r(sk.rausch(p,260,4,.6),.45,.75,0,.35),(.80,.77,.74),(.72,.52,.48)),Roughness=.25,Coat_Weight=1.,Coat_Roughness=.02,Subsurface_Weight=.15,Subsurface_Radius=(.004,.002,.001));le=M('slicht');e_=le.n('ShaderNodeEmission',{'Color':(1,.98,.94,1),'Strength':5.});le.t.links.new(e_.outputs[0],le.out.inputs[0]);s.M['punkt']=le.m
        s.M['rot']=r.fertig(Base_Color=(.55,.012,.018),Roughness=.25,Coat_Weight=.4);s.M['creme']=M('screme').fertig(Base_Color=(.80,.74,.62),Roughness=.35);s.M['dunkel']=M('sdunkel').fertig(Base_Color=(.018,.02,.022),Roughness=.35);s.M['silber']=M('ssil').fertig(Base_Color=(.7,.7,.72),Roughness=.2,Metallic=1.)
        hm=M('shaar');t=hm.at('ton');s.M['haar']=hm.fertig(Base_Color=hm.mix(t,(.055,.024,.011),(.26,.125,.055)),Roughness=.36,Specular_IOR_Level=.55)
    def haare(s):
        """Straff nach hinten gekämmt, Knoten hinten oben: Strähnen laufen der Kopfhaut entlang"""
        r=np.random.default_rng(3);b=B.gruppe('body');k=A[:,KI['Head']]>.55;bs=np.zeros(len(K),bool);bs[b]=1;F=tri([f for f,g in zip(B.F,B.FG) if g=='body' and all(k[i] for i in f)]);N=nrm(K,F);au=np.mean(s.augen,0);s.au=au;ax_=abs(s.augen[0][0]);idx=np.unique(F);P=K[idx];Np=N[idx]
        ob=P[:,1].max();s.kopf_oben=ob;kn=np.array([0,ob-.055,au[2]-.205]);s.knoten=kn
        # Haaransatz: Stirn hoch, Schläfen, hinter den Ohren bis in den Nacken
        def zone(p):x=np.abs(p[:,0]);h=p[:,1]-au[1];v=p[:,2]-au[2];an=.066+.0*x-.55*np.clip(x-.030,0,1)-.5*np.clip(-v-.005,0,.05);return ((h>an)&(v>-.055))|((v<=-.055)&(h>-.010-.9*np.clip(-v-.070,0,.08)))
        a,b_,c=K[F[:,0]],K[F[:,1]],K[F[:,2]];ar=np.linalg.norm(np.cross(b_-a,c-a),axis=1);n=64000;f=r.choice(len(F),n,p=ar/ar.sum());u=np.sqrt(r.random(n));v=r.random(n);X=a[f]*(1-u)[:,None]+b_[f]*(u*(1-v))[:,None]+c[f]*(u*v)[:,None];X=X[zone(X)];n=len(X);baum=cKDTree(P);S_=12;C=[X];hoehe=r.uniform(.001,.0085,n)*(1+.8*fbm(X*[60,20,20],2));p=X.copy();L=r.uniform(.7,1.,n)
        for i in range(S_-1):
            d=kn-p;l=np.linalg.norm(d,axis=1,keepdims=True);st=np.minimum(l,.020)*L[:,None];dd,ii=baum.query(p,k=4);w=1/(dd+.002);w/=w.sum(1,keepdims=True);nn=(Np[ii]*w[...,None]).sum(1);q=(P[ii]*w[...,None]).sum(1);d=d/(l+1e-6);d=d-nn*(d*nn).sum(1,keepdims=True)*.9;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6;p=p+d*st;ab=((p-q)*nn).sum(1);z=hoehe*min(1,(i+1)/3)*(1+.5*np.sin(X[:,0]*180+i*.3));p=p+nn*np.clip(z-ab,-.01,.01)[:,None];C.append(p.copy())
        C=np.stack(C,1);T=np.gradient(C,axis=1);T/=np.linalg.norm(T,axis=2,keepdims=True)+1e-9;q=np.cross(T,r.normal(size=(n,1,3)));q/=np.linalg.norm(q,axis=2,keepdims=True)+1e-9;t=np.linspace(0,1,S_);w=(.00040*(1-t*.3))[None,:,None];V=np.stack([C-q*w,C+q*w],2).reshape(-1,3);o=(np.arange(n)*S_*2)[:,None]+np.arange(S_-1)[None]*2;FF=np.stack([o,o+1,o+3,o+2],2).reshape(-1,4);ton=np.repeat(np.clip(r.normal(.45,.22,n),0,1),S_*2)
        s.S=[('haar',V,FF,'haar','Head',ton)]
        # Unterlage, damit keine Haut durchscheint
        Z=zone(K-np.array([0,.016,0]))&k&bs;F2=np.array([f for f in F if Z[f].all()]);u=np.unique(F2);nr=np.full(len(K),-1);nr[u]=np.arange(len(u));s.S.append(('unter',K[u]+N[u]*.0025,nr[F2],'haar','Head',np.full(len(u),.12)))
        # Brauen: feine Härchen im Bogen
        bx=r.uniform(-.021,.027,1500);sg=r.choice([-1.,1.],1500);by=.0195+.0050*np.clip((bx+.021)/.030,0,1)-.0095*np.clip((bx-.009)/.018,0,1)**1.6+r.normal(0,.0011,1500)*(1.3-(bx+.021)/.048);px=sg*ax_+sg*bx;vorn=K[idx][K[idx][:,2]>au[2]-.02];bk=cKDTree(vorn[:,:2]);Q=np.stack([px,au[1]+by],1);dd,ii=bk.query(Q,k=3);w=1/(dd+.0006);w/=w.sum(1,keepdims=True);pz=(vorn[ii][:,:,2]*w).sum(1)+.0006;P0=np.stack([Q[:,0],Q[:,1],pz],1);rt=np.stack([sg*.9,.45-.9*np.clip((bx+.004)/.03,0,1),-.25*np.ones(1500)],1);rt/=np.linalg.norm(rt,axis=1,keepdims=True);l=r.uniform(.004,.0075,1500);P1=P0+rt*l[:,None]+[0,0,.0004];wd=np.array([0,.00021,0]);V=np.stack([P0-wd,P0+wd,P1+wd*.3,P1-wd*.3],1).reshape(-1,3);s.S.append(('brauen',V,np.arange(6000).reshape(-1,4),'haar','Head',np.full(6000,.42)))
        # Knoten: gewundene Strähnen
        KV=[];KF=[];KT=[];o=0;m=900
        for i in range(m):
            a0=r.uniform(0,6.28);t=np.linspace(0,1,14);w=a0+t*r.uniform(2.,4.2);phi=r.uniform(-1.25,1.25)+.35*np.sin(t*5+i);R_=.043+r.uniform(-.003,.003);C=kn+np.stack([np.cos(w)*np.cos(phi)*R_*1.05,np.sin(w)*np.cos(phi)*R_,np.sin(phi)*R_*.8-.012],1);v,f=roehre(C,np.full(14,.0011),3);KV.append(v);KF.append(f+o);KT.append(np.full(len(v),np.clip(r.normal(.45,.2),0,1)));o+=len(v)
        s.S.append(('knoten',np.concatenate(KV),np.concatenate(KF),'haar','Head',np.concatenate(KT)))
        # Häubchen: gebogenes Band vorn auf dem Haar, mintfarbener Streif und roter Becher
        u,v=np.meshgrid(np.linspace(-1,1,60),np.linspace(0,1,12));a=u*1.15;rx,rz=.078,.060;y0=ob+.004-.030*np.abs(u)**2.2;h=.050*(1-.45*np.abs(u)**2.5);V=np.stack([np.sin(a)*(rx+.012*v),y0-.010+v*h,au[2]-.075+np.cos(a)*(rz)-.030*v],2).reshape(-1,3);s.S.append(('haube',V,gitter(12,60),'weiss','Head',None));st=np.stack([np.sin(a)*(rx+.0135*v+.0012),y0-.010+(.78+.10*v)*h,au[2]-.0745+np.cos(a)*(rz+.001)-.030*(.78+.10*v)],2).reshape(-1,3);s.S.append(('streif',st,gitter(12,60),'rand','Head',None))
        def becher(c,hh,vor=0):
            ro=(.36,.50);return
        c=np.array([0,ob+.013,au[2]-.075+rz-.012+.004]);nei=np.array([0,1.,-.60]);nei/=np.linalg.norm(nei);x=np.array([1.,0,0]);q=lambda a,b:c+x*a+nei*b;V=np.array([q(-.0075,-.014),q(.0075,-.014),q(.0100,.010),q(-.0100,.010)]);nz=np.cross(x,nei);V=np.concatenate([V+nz*.004,V+nz*.0]);s.S.append(('emblem',V,np.array([(0,1,2,3),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]),'rot','Head',None));V=np.array([q(-.0112,.0102),q(.0112,.0102),q(.0112,.0138),q(-.0112,.0138)])+nz*.0045;s.S.append(('emdeckel',V,np.array([(0,1,2,3)]),'rot','Head',None))
        # Namensschild und Stethoskop
        br=j('Spine1');ny=j('Neck')[1];vz=K[(np.abs(K[:,0]-.075)<.02)&(np.abs(K[:,1]-(ny-.16))<.02)&bs][:,2].max()+.021;V=np.array([(.050,ny-.178,vz+.002),(.108,ny-.178,vz-.004),(.108,ny-.150,vz-.012),(.050,ny-.150,vz-.006)]);s.S.append(('schild',V,np.array([(0,1,2,3)]),'creme','Spine1',None))
        N_=j('Neck');vor=lambda x,y:K[(np.abs(K[:,0]-x)<.025)&(np.abs(K[:,1]-y)<.025)&bs][:,2].max()+.021
        for sg in(-1,1):
            P_=np.array([N_+[0,.034,-.092],N_+[sg*.066,.036,-.050],N_+[sg*.082,.004,.034],[sg*.070,ny-.090,vor(sg*.070,ny-.09)],[sg*.052,ny-.20,vor(sg*.052,ny-.20)],[sg*.012+.0,ny-.285,vor(.0,ny-.285)+.004]]);tt=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P_,axis=0),axis=1))];from scipy.interpolate import CubicSpline;C=CubicSpline(tt/tt[-1],P_)(np.linspace(0,1,40));v,f=roehre(C,np.full(40,.0048),8);s.S.append(('steth',v,f,'dunkel','Spine1',None))
    def pose(s,t,heb=0.,nick=0.):
        """Linke Hand am Klemmbrett vor dem Bauch, rechte mit Becher"""
        a,b=np.sin(t*1.6),np.sin(t*2.4+1);z={'LeftArm':(.30,-.95,.02),'LeftForeArm':(-.62,.05+.01*b,.78),'RightArm':(-.34,-.90,.20+.22*heb),'RightForeArm':(.30-.05*heb,.35+.55*heb+.015*a,.92),'LeftUpLeg':(.06,-1,.02),'RightUpLeg':(-.06,-1,.02),'LeftLeg':(.0,-1,-.05),'RightLeg':(0,-1,-.05)};d={'Spine':(.02,.03*a,.015*a),'Spine1':(.02,.02*b,-.01*a),'Neck':(.03+.06*nick,.04*b,.04+.03*a),'Head':(-.02+.13*nick,.03*b,.09+.04*a)};G={};q=np.zeros((23,4))
        for i,n in enumerate(KOE):
            e=EL[n];p=G[e] if e else RO.identity()
            if n in z:g=MO.zwischen(j(MO.KIND[n])-j(n),np.array(z[n],float))
            else:g=p*RO.from_rotvec(d.get(n,(0,0,0)))
            G[n]=g;q[i]=(p.inv()*g).as_quat()
        return q,G
    def stell(s,t,ort,blick,heb=0.,nick=0.,zu=0.,ziel=(0,0,1.14)):
        for o in s.o:
            m=o.data;bpy.data.objects.remove(o);m.users==0 and bpy.data.meshes.remove(m)
        s.o=[];q,_=s.pose(t,heb,nick);MO.J=J;g,x=MO.vorw(q[None],(j('Hips')*[0,1,0])[None]);x=x[0];MM=np.zeros((len(KN),4,4))
        for i,n in enumerate(KN):
            k=KI[n] if n in KOE else KI['Head' if n=='jaw' else ('LeftHand' if n.endswith('.L') else 'RightHand')];r=g[k].as_matrix()[0];MM[i,:3,:3]=r;MM[i,:3,3]=x[k]-r@J[k];MM[i,3,3]=1
            # Finger leicht gekrümmt um Becher und Brett
            if n.startswith('finger') and getattr(s,'griff',None):  # Griff: Glied für Glied um die Knöchellinie
                sg=1 if n.endswith('.L') else -1;e_='.L' if sg>0 else '.R';gr=s.griff.get(sg,.5);f_,g_=int(n[6]),int(n[8]);kn=j('finger2-1'+e_)-j('finger5-1'+e_);kn/=np.linalg.norm(kn);la=j('finger3-1'+e_)-j(('Left' if sg>0 else 'Right')+'Hand');la/=np.linalg.norm(la);pn=np.cross(la,kn);pn/=np.linalg.norm(pn);H_=MM[i].copy();AA=np.eye(4)
                for q_ in range(1,g_+1):
                    w_=((1.05,1.15,.75) if f_>1 else (.25,.45,.45))[q_-1]*gr;ax_=kn if f_>1 else np.cross(la,pn)*0+la*.75+kn*.6;ax_=ax_/np.linalg.norm(ax_);R_=RO.from_rotvec(ax_*w_*-sg*(1 if f_>1 else -1)).as_matrix();p=j('finger%d-%d%s'%(f_,q_,e_));AA=AA@np.block([[R_,(p-R_@p)[:,None]],[np.zeros((1,3)),np.ones((1,1))]])
                MM[i]=H_@AA
            elif n.startswith('finger') and not n.startswith('finger1'):
                sg=1 if n.endswith('.L') else -1;ax=j(('Left' if sg>0 else 'Right')+'Hand')-j(('Left' if sg>0 else 'Right')+'ForeArm');ax/=np.linalg.norm(ax);R_=RO.from_rotvec(np.array([0,0,1.])*-sg*(getattr(s,'krumm',None) or {}).get(1 if sg>0 else -1,.55)).as_matrix();p=J[i];MM[i]=MM[i]@np.block([[R_,(p-R_@p)[:,None]],[np.zeros((1,3)),np.ones((1,1))]])
        bo=j('LeftToeBase')[1]-.03;Rz=np.array(Euler((0,0,blick)).to_matrix());we=lambda P:(zb(P)-[0,0,bo])@Rz.T+np.array([ort[0],ort[1],0]);s.we=we;s.x=x
        for e in s.T:
            n,V,F,G,mt=e[:5];V=V+s.lid*zu if n=='haut' and zu>0 else V;P=np.einsum('ij,jkl,il->ik',G,MM,np.c_[V,np.ones(len(V))])[:,:3];s.o.append(netz(n,we(P),F,s.M[mt],True,attr={'ruh':V},uv=e[5] if len(e)>5 else None))
        for n,V,F,mt,kn,ton in s.S:m=MM[KI[kn]];s.o.append(netz(n,we(V@m[:3,:3].T+m[:3,3]),F,s.M[mt],n not in('emblem','emdeckel','schild'),attr={'ruh':V,**({'ton':ton} if ton is not None else {})}))
        m=MM[KI['Head']];kw=lambda P:we(P@m[:3,:3].T+m[:3,3])
        for V,F,dl in s.W:s.o.append(netz('wimper',kw(V+dl*zu),F,s.M['wimper'],True,attr={'ruh':V}))
        for c in s.augen:
            V,F=ico(4);E=kw(c[None])[0];s.o.append(netz('auge',E+V*.0118,F,s.M['sklera'],attr={'ruh':V*.0118+c}));f=np.array(ziel,float)-E;f/=np.linalg.norm(f);u=np.cross([0,0,1.],f);u/=np.linalg.norm(u);v=np.cross(f,u);rg=np.linspace(0,1,13);ph=np.linspace(0,2*np.pi,49);rr,pp=np.meshgrid(rg,ph,indexing='ij');th=rr*.52;P=E+.01190*(np.cos(th)[...,None]*f+np.sin(th)[...,None]*(np.cos(pp)[...,None]*u+np.sin(pp)[...,None]*v))+f*(.0006*(1-rr**2))[...,None];s.o.append(netz('iris',P.reshape(-1,3),gitter(13,49),s.M['iris'],True,attr={'ton':rr.ravel(),'winkel':pp.ravel()}))
            for a_,b_,q in((.0021,.0023,.00105),(-.0017,-.0021,.00050)):
                z=E+f*.01262+u*a_+v*b_;w=np.linspace(0,2*np.pi,17)[:-1];s.o.append(netz('punkt',np.vstack([z[None],z+q*(np.cos(w)[:,None]*u+np.sin(w)[:,None]*v)]),np.array([(0,1+k,1+(k+1)%16) for k in range(16)]),s.M['punkt'],False,attr={'ruh':np.zeros((17,3))}))
        # Becher in der rechten Hand
        d=x[KI['RightHand']]-x[KI['RightForeArm']];d/=np.linalg.norm(d);h=x[KI['RightHand']]+d*.075+np.array([.018,.020,.012]);
        V,F=roehre(np.array([h+[0,y,0] for y in(-.055,-.055,-.054,.062,.062)]),[.0001,.0255,.0265,.0365,.0360],40);s.o.append(netz('becher',we(V),F,s.M['rot'],True,attr={'ruh':V}));V,F=roehre(np.array([h+[0,y,0] for y in(.060,.061,.066,.070,.070,.078,.079,.079)]),[.0370,.0392,.0392,.0385,.0345,.0335,.0325,.0001],40);s.o.append(netz('deckel',we(V),F,s.M['creme'],True,attr={'ruh':V}))
        s.hand=h
if __name__=='__main__':
    W.neu(560,840,14);s=Schwester();s.stell(.6,(0,0),0,heb=.6,ziel=(.05,-2.,1.5));W.S.collection.objects;sonne(40,150,5.);netz('b',[(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.5,.5,.48)));kamera((.05,-2.0,1.5),(0,0,1.22),50);bild('schw1.png');W.S.render.resolution_y=560;kamera((.1,-.85,1.60),(0,0,1.53),60);bild('schw2.png')
