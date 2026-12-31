# Allgemeine Figur: MakeHuman-Körper (CC0) mit Hautbild, Haaren, Schuhen und Anzügen aus dem Grundpaket, Mienen, Blick und Lidschlag
import sys;sys.path[:0]=['../bruch','../dreh']
import mocap as MO,basis as B,proxy as PR,json,os
from dinge import *
import welt as W
from scipy.spatial.transform import Rotation as RO
from scipy.spatial import cKDTree
KN,KI,KOE,EL=B.KN,B.KI,MO.KOE,B.EL;QU='../dreh/quellen/mhd/';A=B.gewichte();JM=MO.J.copy()
zb=lambda V:np.stack([V[...,0],-V[...,2],V[...,1]],-1)
def tri(F):return np.array([t for f in F for t in(((f[0],f[1],f[2]),(f[0],f[2],f[3])) if len(f)==4 else (tuple(f),))])
def nrm(V,F):
    N=np.zeros_like(V);a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]];x=np.cross(b-a,c-a);[np.add.at(N,F[:,i],x) for i in range(3)];return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
MIENE='expression/units/caucasian/'
def bildmat(name,pfad,rau=.6,alpha=False,ton=None,mischen=0.,bump=0.,coat=0.,spec=.4):
    m=M(name);im=bpy.data.images.load(pfad);q=m.n('ShaderNodeTexImage',{'Vector':m.n('ShaderNodeUVMap').outputs[0]});q.image=im;c=q.outputs[0]
    if ton:c=m.mix(1.,c,ton,'MULTIPLY') if mischen==0 else m.mix(mischen,c,ton)
    k=dict(Base_Color=c,Roughness=rau,Specular_IOR_Level=spec)
    if coat:k['Coat_Weight']=coat
    if bump:k['Normal']=m.bump(q.outputs[0],bump,.002)
    m.fertig(**k)
    if alpha:m.t.links.new(q.outputs[1],m.p.inputs['Alpha'])
    return m.m
class Mensch:
    def __init__(s,name,ziele,haut,teile=(),stoffe=(),frau=False,iris=((.05,.12,.05),(.28,.42,.16)),haarton=None,mienen=('mouth-open','mouth-corner-puller','eyebrows-left-up','eyebrows-right-up','eyebrows-left-down','eyebrows-right-down','eye-left-closure','eye-right-closure','mouth-part-later','mouth-pursing'),hautmaske=None):
        """teile: (Pfad im Grundpaket, Bild oder None, Einstellungen); stoffe: (npz, Stoffmaterial)"""
        s.name=name;K=B.koerper(ziele);s.K=K;s.J=B.gelenke(K)[0] if frau else JM;s.D={}
        for m in mienen:d=np.zeros_like(K);B.ziel(MIENE+m,1.,d);s.D[m]=d
        s.T=[];s.S=[];b=np.zeros(len(K),bool);b[B.gruppe('body')]=1
        if hautmaske is not None:b&=hautmaske(K,A)
        P=[];U=[];nr={};F=[]
        for f,t,g in zip(B.F,B.FT,B.FG):
            if g!='body' or not all(b[i] for i in f):continue
            q=[]
            for i,k in zip(f,t):
                if (i,k) not in nr:nr[i,k]=len(P);P.append(i);U.append(B.VT[k])
                q.append(nr[i,k])
            F+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])] if len(q)==4 else [tuple(q)]
        P=np.array(P);hm=M(name+'haut');im=bpy.data.images.load(QU+'skins/'+haut);q=hm.n('ShaderNodeTexImage',{'Vector':hm.n('ShaderNodeUVMap').outputs[0]});q.image=im;p=pos_(hm);hmat=hm.fertig(Base_Color=q.outputs[0],Roughness=.47,Specular_IOR_Level=.42,Subsurface_Weight=.10,Subsurface_Radius=(.010,.0035,.0018),Normal=hm.bump(hm.rausch(p,90,5,.6),.2,.0008));s.T.append((name+'haut',K[P],np.array(F),A[P],hmat,np.array(U),{m:d[P] for m,d in s.D.items()}))
        for g,mt in(('helper-upper-teeth',(.80,.76,.68)),('helper-lower-teeth',(.78,.73,.65)),('helper-tongue',(.42,.14,.13))):
            F=[f for f,k in zip(B.F,B.FG) if k==g];u=sorted({i for f in F for i in f});n={a:i for i,a in enumerate(u)};u=np.array(u);s.T.append((name+g,K[u]-[0,0,.004],tri([[n[i] for i in f] for f in F]),A[u],M(name+g).fertig(Base_Color=mt,Roughness=.25),None,{m:d[u] for m,d in s.D.items()}))
        for pf,bild_,ein in teile:s.teil(name,pf,bild_,**ein)
        for npz,mt in stoffe:d=np.load('../dreh/k_%s.npz'%npz);s.T.append((name+npz,d['V'],d['F'],d['G'],mt,None,None))
        s.augen=[K[B.gruppe(g)].mean(0) for g in('helper-l-eye','helper-r-eye')];s.augenmat(iris);s.o=[]
    def teil(s,name,pfad,bild_=None,dick=0.,**ein):
        d,n=PR.lade(pfad);F,UF=PR.faces(d);S_,o,r,w=PR.setze(d,s.K,B.V0);V=S_+o*.1;G=(A[r]*w[:,:,None]).sum(1);D={m:(q[r]*w[:,:,None]).sum(1) for m,q in s.D.items()};uv=np.array(d['uvs'][0]).reshape(-1,2) if d['uvs'] else None
        if uv is not None and UF:
            nr={};P=[];U=[];F2=[]
            for f,u in zip(F,UF):
                q=[]
                for i,k in zip(f,u):
                    if (i,k) not in nr:nr[i,k]=len(P);P.append(i);U.append(uv[k])
                    q.append(nr[i,k])
                F2+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])] if len(q)==4 else [tuple(q)]
            P=np.array(P);V,G,F,U=V[P],G[P],np.array(F2),np.array(U);D={m:q[P] for m,q in D.items()}
        else:F,U=tri(F),None
        nm=name+os.path.basename(pfad)[:-5];ordner=QU+'proxies/'+os.path.dirname(pfad)+'/'
        mt=bildmat(nm,bild_ if bild_ and bild_.startswith('/') else ordner+bild_,**ein) if bild_ else ein.pop('mat');s.T.append((nm,V+nrm(V,F)*dick,F,G,mt,U,D))
    def augenmat(s,iris):
        a,b=iris;im_=M(s.name+'iris');t=im_.at('ton');wi=im_.at('winkel');fa=im_.rausch(im_.n('ShaderNodeCombineXYZ',{0:im_.ma('MULTIPLY',wi,9.),1:im_.ma('MULTIPLY',t,1.4)}).outputs[0],3.,5,.7);c=im_.mix(im_.r(fa,.34,.66),a,b);c=im_.mix(im_.r(t,.80,.99),c,tuple(q*.18 for q in a));c=im_.mix(im_.r(t,.34,.38,1,0),c,(.002,.002,.002));s.iris=im_.fertig(Base_Color=c,Roughness=.35,Coat_Weight=1.,Coat_Roughness=.02)
        sk=M(s.name+'sklera');p=pos_(sk);s.sklera=sk.fertig(Base_Color=sk.mix(sk.r(sk.rausch(p,260,4,.6),.45,.75,0,.4),(.78,.75,.71),(.70,.50,.46)),Roughness=.25,Coat_Weight=1.,Coat_Roughness=.02);le=M(s.name+'licht');e_=le.n('ShaderNodeEmission',{'Color':(1,.97,.92,1),'Strength':4.});le.t.links.new(e_.outputs[0],le.out.inputs[0]);s.punkt=le.m
    def fest(s,name,V,F,mat,knochen,glatt=True,attr=None):s.S.append((name,np.asarray(V,float),np.asarray(F),mat,knochen,glatt,attr))
    def finger0(s,n):
        e='.L' if n[0]=='L' else '.R';return np.mean([s.J[i] for i,k in enumerate(KN) if k.startswith('finger') and not k.startswith('finger1') and k.endswith(e)],0)
    def richte(s,z,dreh={}):
        """Haltung aus Knochenrichtungen im Körpermass (x links der Figur, y oben, z vorn)"""
        G={};q=np.zeros((23,4));j=lambda n:s.J[KI[n]]
        for i,n in enumerate(KOE):
            e=EL[n];p=G[e] if e else RO.identity()
            if n in z:g=MO.zwischen((s.finger0(n) if n.endswith('Hand') else j(MO.KIND[n]))-j(n),np.array(z[n],float));g=g*RO.from_rotvec(dreh[n]) if n in dreh else g
            else:g=p*RO.from_rotvec(dreh.get(n,(0,0,0)))
            G[n]=g;q[i]=(p.inv()*g).as_quat()
        return q
    def stell(s,q,ort,blick,H=None,miene={},ziel=None,finger=.35,unten=True):
        for o in s.o:
            m=o.data;bpy.data.objects.remove(o);m.users==0 and bpy.data.meshes.remove(m)
        s.o=[];J=s.J;alt=MO.J;MO.J=J;H=(J[KI['Hips']]*[0,1,0]) if H is None else np.asarray(H,float);g,x=MO.vorw(q[None],H[None]);MO.J=alt;x=x[0];MM=np.zeros((len(KN),4,4))
        for i,n in enumerate(KN):
            k=KI[n] if n in KOE else KI['Head' if n=='jaw' else ('LeftHand' if n.endswith('.L') else 'RightHand')];r=g[k].as_matrix()[0];MM[i,:3,:3]=r;MM[i,:3,3]=x[k]-r@J[k];MM[i,3,3]=1
            if finger and n.startswith('finger') and not n.startswith('finger1'):sg=1 if n.endswith('.L') else -1;R_=RO.from_rotvec(np.array([0,0,1.])*-sg*finger).as_matrix();p=J[i];MM[i]=MM[i]@np.block([[R_,(p-R_@p)[:,None]],[np.zeros((1,3)),np.ones((1,1))]])
        bo=J[KI['LeftToeBase'],1]-.032 if unten else 0.;Rz=np.array(Euler((0,0,blick)).to_matrix());we=lambda P:(zb(P)-[0,0,bo])@Rz.T+np.array([ort[0],ort[1],ort[2] if len(ort)>2 else 0]);s.we=we;s.x=x;s.MM=MM
        for n,V,F,G,mt,uv,D in s.T:
            P=V
            if D:
                for m,w in miene.items():
                    if w and m in D:P=P+D[m]*w
            P=np.einsum('ij,jkl,il->ik',G,MM,np.c_[P,np.ones(len(P))])[:,:3];s.o.append(netz(n,we(P),F,mt,True,attr={'ruh':V},uv=uv))
        for n,V,F,mt,kn,gl_,at_ in s.S:m=MM[KI[kn]];s.o.append(netz(n,we(V@m[:3,:3].T+m[:3,3]),F,mt,gl_,attr={'ruh':V,**(at_ or {})}))
        m=MM[KI['Head']];kw=lambda P:we(P@m[:3,:3].T+m[:3,3]);vorn=kw(np.array([[0,0,1.]]))[0]-kw(np.zeros((1,3)))[0]
        for c in s.augen:
            V,F=ico(4);E=kw(c[None])[0];s.o.append(netz(s.name+'auge',E+V*.0118,F,s.sklera,attr={'ruh':V*.0118+c}));f=(np.array(ziel,float)-E) if ziel is not None else vorn;f=f/np.linalg.norm(f);w_=f@vorn
            if w_<.80:f=f-vorn*w_;f=vorn*.80+f/(np.linalg.norm(f)+1e-9)*.60
            u=np.cross([0,0,1.],f);u/=np.linalg.norm(u);v=np.cross(f,u);rr,pp=np.meshgrid(np.linspace(0,1,13),np.linspace(0,2*np.pi,49),indexing='ij');th=rr*.50;P=E+.01190*(np.cos(th)[...,None]*f+np.sin(th)[...,None]*(np.cos(pp)[...,None]*u+np.sin(pp)[...,None]*v))+f*(.0006*(1-rr**2))[...,None];s.o.append(netz(s.name+'irisn',P.reshape(-1,3),gitter(13,49),s.iris,True,attr={'ton':rr.ravel(),'winkel':pp.ravel()}))
            z=E+f*.01262+u*.0021+v*.0022;w=np.linspace(0,2*np.pi,17)[:-1];s.o.append(netz(s.name+'punkt',np.vstack([z[None],z+.0009*(np.cos(w)[:,None]*u+np.sin(w)[:,None]*v)]),np.array([(0,1+k,1+(k+1)%16) for k in range(16)]),s.punkt,False))
        return x
def stoff(n,c,rippen=0.,sk=700,k=.80,rau=.88):
    m=M(n);p=pos_(m);w=m.rausch(p,sk,2,.5);f=m.rausch(p,5,5);col=m.mix(m.r(f,.3,.7,0,.5),c,tuple(x*k for x in c));h=w
    if rippen:x=m.n('ShaderNodeSeparateXYZ',{0:p}).outputs[0];ri=m.ma('PINGPONG',x,rippen);h=m.ma('ADD',m.ma('MULTIPLY',m.r(ri,0,rippen),1.2),m.ma('MULTIPLY',w,.5));col=m.mix(m.r(ri,0,rippen*.4,.45,0),col,tuple(x*.35 for x in c))
    return m.fertig(Base_Color=col,Roughness=rau,Sheen_Weight=.08,Normal=m.bump(h,.55,.0022 if rippen else .0009))
def stoppeln(s,n=15000,farbe=(.10,.055,.03),l0=.0012,l1=.0024):
    r=np.random.default_rng(2);K=s.K;b=np.zeros(len(K),bool);b[B.gruppe('body')]=1;k=A[:,KI['Head']]+A[:,KI['jaw']]>.5;F=tri([f for f,g in zip(B.F,B.FG) if g=='body' and all(k[i] for i in f)]);N=nrm(K,F);a,b_,c=K[F[:,0]],K[F[:,1]],K[F[:,2]];ar=np.linalg.norm(np.cross(b_-a,c-a),axis=1);f=r.choice(len(F),n*6,p=ar/ar.sum());u=np.sqrt(r.random(n*6));v=r.random(n*6);w=np.stack([1-u,u*(1-v),u*v],1);X=(K[F[f]]*w[...,None]).sum(1);NN=(N[F[f]]*w[...,None]).sum(1);au=np.mean(s.augen,0);un=au[1]-X[:,1];x=np.abs(X[:,0]);z=X[:,2]-au[2];mund=au[1]-.072
    d=glatt(.058,.074,un+.55*np.clip(x-.030,0,1)-.35*np.clip(.012-x,0,1)*(un<.075))*glatt(-.115,-.085,z)*(1-glatt(.125,.150,un));d*=1-np.exp(-((X[:,1]-mund)/.0085)**4-(x/.027)**4);m=(r.random(n*6)<d*.55)&(z>-.12);X,NN=X[m],NN[m];n=len(X);q=NN*.8+np.array([0,-.8,.1])+r.normal(0,.35,(n,3));q/=np.linalg.norm(q,axis=1,keepdims=True);l=r.uniform(l0,l1,n)[:,None];si=np.cross(q,r.normal(size=(n,3)));si/=np.linalg.norm(si,axis=1,keepdims=True)+1e-9;wd=.00011;P=np.stack([X-si*wd,X+si*wd,X+q*l+si*wd*.4,X+q*l-si*wd*.4],1).reshape(-1,3);s.fest('stoppel',P,np.arange(n*4).reshape(-1,4),M(s.name+'stop').fertig(Base_Color=farbe,Roughness=.6),'Head')
def brille(s,farbe=(.075,.030,.012)):
    au=np.mean(s.augen,0);ax=abs(s.augen[0][0]);m=M(s.name+'horn');p=pos_(m);mt=m.fertig(Base_Color=m.mix(m.r(m.rausch(p,90,4,.6),.42,.62),farbe,(.16,.062,.022)),Roughness=.16,Coat_Weight=.6);z0=au[2]+.0235;gl=M(s.name+'brillenglas');g1=gl.n('ShaderNodeBsdfTransparent',{'Color':(.97,.98,.98,1)});g2=gl.n('ShaderNodeBsdfGlossy',{'Roughness':.0});mx=gl.n('ShaderNodeMixShader',{0:gl.ma('MULTIPLY',gl.n('ShaderNodeFresnel',{'IOR':1.4}).outputs[0],.7)});gl.t.links.new(g1.outputs[0],mx.inputs[1]);gl.t.links.new(g2.outputs[0],mx.inputs[2]);gl.t.links.new(mx.outputs[0],gl.out.inputs[0]);a=np.linspace(0,2*np.pi,65);wo=lambda x:z0-.10*np.abs(x)**1.6*0-1.6*x*x
    for sg in(-1,1):
        cx=sg*(ax+.0015);se=lambda q,w,h:(np.sign(np.cos(q))*np.abs(np.cos(q))**.72*w,np.sign(np.sin(q))*np.abs(np.sin(q))**.72*h);x,y=se(a,.0255,.0205);X=cx+x;P=np.stack([X,au[1]-.0015+y,wo(X)],1);v,f=roehre(P,np.full(65,.0037),8);s.fest('brille',v,f,mt,'Head');X2=np.r_[cx,X[:-1]];V=np.stack([X2,np.r_[au[1]-.0015,P[:-1,1]],wo(X2)],1);s.fest('glas',V,np.array([(0,1+i,1+(i+1)%64) for i in range(64)]),gl.m,'Head',False)
        T=np.array([[sg*(ax+.026),au[1]+.006,wo(ax+.026)],[sg*(ax+.040),au[1]+.006,z0-.030],[sg*(ax+.0455),au[1]+.004,z0-.085],[sg*(ax+.045),au[1]-.012,z0-.118]]);from scipy.interpolate import CubicSpline;C=CubicSpline([0,.3,.75,1],T)(np.linspace(0,1,24));v,f=roehre(C,np.full(24,.0030),8);s.fest('buegel',v,f,mt,'Head')
    x=np.linspace(-(ax-.023),ax-.023,14);v,f=roehre(np.stack([x,au[1]+.004+.004*(1-(x/x.max())**2),wo(x)+.0008],1),np.full(14,.0034),8);s.fest('steg',v,f,mt,'Head')
def uhr(s,seite,farbe=(.78,.50,.13),blatt=(.02,.10,.06)):
    gd=M(s.name+'gold'+seite).fertig(Base_Color=farbe,Roughness=.20,Metallic=1.);h,e=s.J[KI[seite+'Hand']],s.J[KI[seite+'ForeArm']];ax=h-e;ax/=np.linalg.norm(ax);c=h-ax*.004;ob=np.array([0,1.,0]);ob-=ax*(ob@ax);ob/=np.linalg.norm(ob);v_=np.cross(ax,ob);a=np.linspace(0,2*np.pi,49)
    for k in(-.006,0,.006):P=c+ax*k+np.outer(np.cos(a)*.0300,ob)+np.outer(np.sin(a)*.0345,v_);v,f=roehre(P,np.full(49,.0037),8);s.fest('band',v,f,gd,seite+'ForeArm')
    m=c+ob*.0325;K_=lambda r,h0,h1:roehre(np.array([m+ob*h0,m+ob*(h0+1e-5),m+ob*h1,m+ob*(h1+1e-5)]),[.0001,r,r,.0001],36);v,f=K_(.0205,-.003,.0058);s.fest('gehaeuse',v,f,gd,seite+'ForeArm',False);v,f=K_(.0168,.0040,.0064);s.fest('blatt',v,f,M(s.name+'blatt'+seite).fertig(Base_Color=blatt,Roughness=.1,Coat_Weight=1.),seite+'ForeArm',False)
def gaggimann():
    """Pflaumenfarbener Rippenpullover, blaue Shorts, Hornbrille, Dreitagebart, goldene Uhren an beiden Armen"""
    z={'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1,'head/head-round':.35,'head/head-fat-incr':.18,'chin/chin-width-incr':.25,'nose/nose-scale-horiz-incr':.25,'mouth/mouth-angles-up':.2}
    nicht=lambda K,A_:~((A_[:,[KI[k] for k in('Spine','Spine1','LowerBack','Hips')]].sum(1)>.55)&(K[:,1]<JM[KI['Neck'],1]-.15))
    s=Mensch('gaggi',z,'young_caucasian_male/textures/young_lightskinned_male_diffuse.png',[('hair/short02/short02.json','textures/short02_diffuse.png',dict(alpha=True,rau=.5,ton=(1.0,.66,.44,1))),('clothes/shoes06/shoes06.json','textures/shoes06_diffuse.png',dict(rau=.6)),('eyebrows/eyebrow003/eyebrow003.json','textures/eyebrow003.png',dict(alpha=True,rau=.7,ton=(1.1,.75,.5,1))),('eyelashes/eyelashes02/eyelashes02.json','textures/eyelashes02.png',dict(alpha=True,rau=.7))],[('hoodie',stoff('gpulli',(.105,.012,.052),.0075)),('shorts',stoff('gshorts',(.022,.045,.12)))],iris=((.05,.12,.05),(.26,.42,.16)),hautmaske=nicht)
    stoppeln(s);brille(s);uhr(s,'Left');uhr(s,'Right',blatt=(.05,.05,.25));return s
def besitzer():
    z={'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1,'head/head-rectangular':.4,'chin/chin-prominent-incr':.4}
    return Mensch('herr',z,'middleage_caucasian_male/textures/'+os.listdir(QU+'skins/middleage_caucasian_male/textures')[0],[('hair/short04/short04.json','textures/short04_diffuse.png',dict(alpha=True,rau=.4)),('clothes/male_elegantsuit01/male_elegantsuit01.json','textures/male_elegantsuit01_diffuse.png',dict(rau=.85)),('clothes/shoes03/shoes03.json','textures/shoes03_diffuse.png',dict(rau=.3)),('eyebrows/eyebrow002/eyebrow002.json','textures/eyebrow002.png',dict(alpha=True,rau=.7))],hautmaske=lambda K,A_:(A_[:,[KI[k] for k in('Head','jaw','Neck1','Neck','LeftHand','RightHand')]+[i for i,n in enumerate(KN) if n.startswith('finger')]].sum(1)>.5))
STEH={'LeftArm':(.22,-.97,.05),'LeftForeArm':(.10,-.93,.35),'RightArm':(-.22,-.97,.05),'RightForeArm':(-.10,-.93,.35),'LeftUpLeg':(.08,-1,.02),'RightUpLeg':(-.08,-1,.02),'LeftLeg':(.02,-1,-.04),'RightLeg':(-.02,-1,-.04)}
if __name__=='__main__':
    W.neu(960,720,14);g=gaggimann();h=besitzer();q=g.richte({**STEH,'RightArm':(-.45,-.80,.40),'RightForeArm':(-.30,.30,.90)},{'Head':(.02,.1,.06)});g.stell(q,(-.45,0),0,miene={'mouth-open':.45,'eyebrows-left-up':.6,'eyebrows-right-up':.3},ziel=(0,-2.6,1.5));h.stell(h.richte(STEH,{'Head':(0,-.3,0)}),(.5,0),.3,miene={'eyebrows-left-down':.8,'eyebrows-right-down':.8},ziel=(0,-2.6,1.5))
    netz('b',[(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.4,.4,.38)));sonne(38,150,6.);kamera((0,-3.4,1.45),(0,0,.95),40);bild('g1.png');kamera((-.40,-.95,1.60),(-.45,0,1.55),42);bild('g2.png')
