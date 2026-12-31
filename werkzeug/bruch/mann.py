# Der Kräutermann: Körper MakeHuman (CC0), Kleider aus dem Videodreh, Gang aus der CMU-Datenbank, Hutte, Strohhut, Bart
import sys;sys.path.insert(0,'../dreh')
import mocap as MO,basis as B
from dinge import *
import welt as W
from scipy.spatial.transform import Rotation as RO
KN,KI=B.KN,B.KI;J=MO.J
def koerper():
    a=MO.V.copy();o=B.koerper({'macrodetails/caucasian-male-old':1,'macrodetails/universal-male-old-averagemuscle-averageweight':1});A=B.gewichte();k=np.clip(A[:,[KI['Head'],KI['Neck1'],KI['jaw']]].sum(1),0,1)[:,None];d=o-a;d-=d[B.gruppe('body')][(k[B.gruppe('body')]>.9)[:,0]].mean(0);return a+d*k,A
K,A=koerper()
def lbs(P,G,q,H,extra=None):
    """q: Drehungen (23,4), H: Hüfte; G Gewichte (n,54)"""
    g,x=MO.vorw(q[None],H[None]);M_=np.zeros((len(KN),4,4))
    for i,n in enumerate(KN):
        s=KI[n] if n in MO.KOE else KI['Head' if n=='jaw' else ('LeftHand' if n.endswith('.L') else 'RightHand')];r=g[s].as_matrix()[0];M_[i,:3,:3]=r;M_[i,:3,3]=x[0,s]-r@J[s];M_[i,3,3]=1
    if extra:
        for n,R,p in extra:M_[KI[n]]=M_[KI[n]]@np.block([[R,(p-R@p)[:,None]],[np.zeros((1,3)),np.ones((1,1))]])
    return np.einsum('ij,jkl,il->ik',G,M_,np.c_[P,np.ones(len(P))])[:,:3],M_
zb=lambda V:np.stack([V[:,0],-V[:,2],V[:,1]],1)
def tri(F):return np.array([t for f in F for t in(((f[0],f[1],f[2]),(f[0],f[2],f[3])) if len(f)==4 else (tuple(f),))])
class Mann:
    def __init__(s,bart=True):
        s.T=[];b=set(B.gruppe('body').tolist());kopf=A[:,[KI[k] for k in('Head','jaw','Neck1','Neck')]].sum(1)>.3;hand=A[:,[i for i,n in enumerate(KN) if n.startswith('finger') or 'Hand' in n]].sum(1)>.4;fuss=A[:,[KI[k] for k in('LeftFoot','LeftToeBase','RightFoot','RightToeBase')]].sum(1)>.5
        hm=M('haut');p=pos_(hm);f=hm.rausch(p,7,6,.6);k=hm.rausch(p,70,5,.6);hautm=hm.fertig(Base_Color=hm.mix(hm.r(k,.4,.7,.35,0),hm.mix(hm.r(f,.35,.65),(.46,.255,.165),(.60,.37,.26)),(.33,.15,.095)),Roughness=.5,Specular_IOR_Level=.45,Normal=hm.bump(k,.35,.0012))
        def stoff(n,c1,c2,sk,rau=.95):m=M(n);p=pos_(m);g=m.rausch(p,5,6);w=m.rausch(p,sk,3,.6,0,(1,1.6,1));return m.fertig(Base_Color=m.mix(m.r(w,.35,.65),m.mix(m.r(g,.35,.65),c1,c2),(c1[0]*.35,c1[1]*.35,c1[2]*.35)),Roughness=rau,Sheen_Weight=.35,Normal=m.bump(w,.5,.0025))
        loden=stoff('loden',(.060,.070,.034),(.095,.098,.050),160);cord=stoff('cord',(.115,.072,.040),(.165,.110,.066),120);led=stoff('schuh',(.050,.030,.018),(.095,.058,.034),60,.6)
        def teil(n,maske,mat,dick=0,nu=2):
            F=[q for q in B.F if all(i in b and maske[i] for i in q)];u=sorted({i for q in F for i in q});nr={a_:i for i,a_ in enumerate(u)};F=[[nr[i] for i in q] for q in F];s.T.append((n,K[u],A[u],F,mat,dick,nu))
        teil('kopf',kopf,hautm);teil('haende',hand,hautm);teil('fuesse',fuss,led,.011)
        for n,mat in(('hoodie',loden),('jeans',cord)):d=np.load('../dreh/k_%s.npz'%n);s.T.append((n,d['V'],d['G'],d['F'],mat,0,1))
        # Augen
        ge=[g for g in ('helper-l-eye','helper-r-eye') if g in B.GR];s.augen=[]
        for g in ge:q=B.gruppe(g);c=K[q].mean(0);s.augen.append(c)
        s.o=[];s.starr();s.bart=bart
        if bart:s.haare()
    def starr(s):
        """Strohhut am Kopf, Hutte am Rücken: Ruhelage im Körpermass (y oben, z vorn)"""
        m=M('stroh');p=pos_(m);w=m.n('ShaderNodeTexWave',{'Vector':p,'Scale':42.,'Distortion':2.2,'Detail':3.}).outputs[1];g=m.rausch(p,8,6);st=m.fertig(Base_Color=m.mix(w,m.mix(m.r(g,.35,.65),(.40,.27,.115),(.60,.45,.225)),(.20,.125,.05)),Roughness=.75,Normal=m.bump(w,.7,.003));k=J[KI['Head']];oben=K[B.gruppe('body')][:,1].max();y0=oben-.062;zc=k[2]+.018
        prof=[(.001,.066),(.050,.066),(.082,.055),(.097,.020),(.101,-.012),(.112,-.024),(.145,-.028),(.18,-.032),(.215,-.040),(.236,-.050),(.232,-.054),(.18,-.040),(.112,-.031),(.098,-.02)];n=72;V=[];F=[];a=np.arange(n)*2*np.pi/n
        for r_,y in prof:
            ru=max(0,r_-.10);V.append(np.stack([r_*np.cos(a)*.93,y+y0+ru*(.16*np.sin(a*2+.6)+.09*np.sin(a*5+1)+.12*np.sin(a*3)),zc+r_*np.sin(a)*1.10],1))
        for i in range(len(prof)-1):
            for j in range(n):F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        V=np.concatenate(V);V+=fbm(V*[30,60,30],3)[:,None]*.004;bm_=M('band');band=bm_.fertig(Base_Color=(.035,.018,.012),Roughness=.8);bv,bf=roehre(np.stack([np.cos(np.r_[a,0])*.0965*.93,np.full(n+1,y0-.004),zc+np.sin(np.r_[a,0])*.0965*1.10],1),np.full(n+1,.012),6);s.S=[('hut',V,np.array(F),st,'Head',2),('band',bv,bf,band,'Head',0)]
        # Hutte: Flechtwerk
        wm=M('weide');p=pos_(wm);wmat=wm.fertig(Base_Color=wm.mix(wm.rausch(p,30,4),(.15,.085,.040),(.34,.21,.105)),Roughness=.65);c=np.array([0,J[KI['Spine1'],1]-.27,-.265]);h=.50;HV=[];HF=[];o=0
        rad=lambda t:(.135+.075*t,.095+.060*t)
        for i in range(30):
            q=i*2*np.pi/30;t=np.linspace(0,1.02,12);rx,rz=rad(t);v,f=roehre(np.stack([c[0]+rx*np.cos(q),c[1]+t*h,c[2]+rz*np.sin(q)],1),np.full(12,.0042),6);HV.append(v);HF.append(f+o);o+=len(v)
        for j in range(40):
            t=j/39;q=np.linspace(0,2*np.pi,181);rx,rz=rad(t);we=.0055*np.sin(q*15+(j%2)*np.pi);v,f=roehre(np.stack([c[0]+(rx+we)*np.cos(q),c[1]+t*h+.0015*np.sin(q*7+j),c[2]+(rz+we)*np.sin(q)],1),np.full(181,.0058),6);HV.append(v);HF.append(f+o);o+=len(v)
        q=np.linspace(0,2*np.pi,121);rx,rz=rad(1.02);v,f=roehre(np.stack([c[0]+rx*np.cos(q),c[1]+1.02*h+.004*np.sin(q*24),c[2]+rz*np.sin(q)],1),np.full(121,.013),8);HV.append(v);HF.append(f+o);o+=len(v);s.S.append(('hutte',np.concatenate(HV),np.concatenate(HF),wmat,'Spine1',0))
        lm=M('riemen').fertig(Base_Color=(.085,.045,.022),Roughness=.6);RV=[];RF=[];o=0
        for sg in(-1,1):
            P=np.array([c+[sg*.09,h*.92,.13],[sg*.115,J[KI['Neck'],1]-.005,-.035],[sg*.135,J[KI['Neck'],1]-.055,.095],[sg*.150,J[KI['Spine1'],1]-.03,.135],[sg*.180,J[KI['Spine1'],1]-.16,.06],c+[sg*.14,h*.12,.10]]);from scipy.interpolate import CubicSpline;tt=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];P=CubicSpline(tt/tt[-1],P)(np.linspace(0,1,40));v,f=roehre(P,np.full(40,.013),8);RV.append(v);RF.append(f+o);o+=len(v)
        s.S.append(('riemen',np.concatenate(RV),np.concatenate(RF),lm,'Spine1',0))
        # Kräuter
        gm=grasmat('kraut',.25);r=np.random.default_rng(8);KV=[];KF=[];KT=[];o=0
        for i in range(150):
            q=r.uniform(0,6.28);d=np.sqrt(r.random())*.9;b=c+[.19*np.cos(q)*d,h*.86,.135*np.sin(q)*d];rt=np.array([np.cos(q)*d*.7,1.,np.sin(q)*d*.7])+r.normal(0,.18,3);rt/=np.linalg.norm(rt);l=r.uniform(.12,.34);t=np.linspace(0,1,9);P=b+np.outer(t*l,rt)+np.outer(t**2*l*.35,[np.cos(q),-.35,np.sin(q)]);v,f=roehre(P,.0022*(1-t*.6),4);KV.append(v);KF.append(f+o);KT.append(np.full(len(v),.35));o+=len(v)
            for k_ in range(r.integers(10,24)):
                j=r.integers(3,9);e=r.normal(size=3);e/=np.linalg.norm(e);l2=r.uniform(.014,.042);u=np.cross(e,r.normal(size=3));u/=np.linalg.norm(u);w=l2*r.uniform(.18,.38);p0=P[j];q4=np.array([p0,p0+e*l2*.5+u*w,p0+e*l2+[0,-l2*.2,0],p0+e*l2*.5-u*w]);KV.append(q4);KF.append(np.array([[o,o+1,o+2,o+3]]));KT.append(np.full(4,r.random()));o+=4
        s.S.append(('kraeuter',np.concatenate(KV),np.concatenate(KF),gm,'Spine1',0,np.concatenate(KT)))
    def haare(s):
        """Bart, Schnauz, Haarkranz: Strähnen als schmale Bänder, am Kopf befestigt"""
        r=np.random.default_rng(2);b=B.gruppe('body');k=A[:,KI['Head']]+A[:,KI['jaw']];P=K[b][k[b]>.6];from_=K[b];F=tri([q for q in B.F if all((i<len(k)) and k[i]>.6 for i in q)]);bs=set(b.tolist());F=np.array([f for f in F if all(i in bs for i in f)]);a,b_,c=K[F[:,0]],K[F[:,1]],K[F[:,2]];N=np.cross(b_-a,c-a);ar=np.linalg.norm(N,axis=1);N/=ar[:,None]+1e-12
        n=26000;f=r.choice(len(F),n,p=ar/ar.sum());u=np.sqrt(r.random(n));v=r.random(n);X=a[f]*(1-u)[:,None]+b_[f]*(u*(1-v))[:,None]+c[f]*(u*v)[:,None];NN=N[f];au=np.mean(s.augen,0);unten=au[1]-X[:,1];vorn=X[:,2]-au[2];oh=np.abs(X[:,0])
        mund=au[1]-.072
        bart=(unten>.066+.030*glatt(.030,.062,oh)*-1)&(X[:,2]>au[2]-.085)&~((np.abs(X[:,1]-mund)<.007)&(oh<.024))&(unten<.16);schn=(X[:,1]>mund+.006)&(X[:,1]<mund+.021)&(oh<.034)&(vorn>-.01);kranz=(X[:,2]<au[2]-.075)&(unten>-.055)&(unten<.075)&(oh>.02);br=(np.abs(X[:,1]-au[1]-.020)<.006)&(oh>.012)&(oh<.050)&(vorn>-.03)
        m=bart|schn|kranz|br;X,NN=X[m],NN[m];L=np.where(bart[m],r.uniform(.07,.15,m.sum()),np.where(schn[m],r.uniform(.03,.05,m.sum()),np.where(br[m],r.uniform(.012,.020,m.sum()),r.uniform(.05,.10,m.sum()))));S_=7;t=np.linspace(0,1,S_);g=np.array([0,-1.,0]);ri=NN*.55+g*.8+np.stack([np.sign(X[:,0])*schn[m]*1.1,0*L,.25*bart[m]],1)+r.normal(0,.16,X.shape);ri/=np.linalg.norm(ri,axis=1,keepdims=True)
        C=X[:,None]+ri[:,None]*(L[:,None]*t)[...,None]+np.array([0,-1,0])*(L[:,None]*t**2*.55)[...,None]-np.stack([X[:,0]*.35*bart[m],0*L,0*L],1)[:,None]*(t**2)[None,:,None]+np.stack([fbm(np.stack([X[:,0]*60,X[:,1]*60,np.full(len(X),i*.5+k_*20)],1),2) for i in range(S_) for k_ in range(3)],1).reshape(len(X),S_,3)*(L[:,None]*t)[...,None]*.5
        q=np.cross(ri,r.normal(size=X.shape));q/=np.linalg.norm(q,axis=1,keepdims=True);w=(.00042*(1-t*.65))[None,:,None];V=np.stack([C-q[:,None]*w,C+q[:,None]*w],2).reshape(-1,3);n=len(X);o=(np.arange(n)*S_*2)[:,None]+np.arange(S_-1)[None]*2;F=np.stack([o,o+1,o+3,o+2],2).reshape(-1,4);hm=M('haar');T=hm.at('ton');mat=hm.fertig(Base_Color=hm.mix(T,(.20,.185,.17),(.66,.64,.60)),Roughness=.42,Specular_IOR_Level=.5);s.S.append(('bart',V,F,mat,'Head',0,np.repeat(np.clip(r.normal(.55,.25,n),0,1),S_*2)))
    def stell(s,q,H,ort,blick,extra=None):
        """Stellung setzen; ort = Bodenpunkt (Blender), blick = Winkel um z"""
        for o in s.o:
            m=o.data;bpy.data.objects.remove(o);m.users==0 and bpy.data.meshes.remove(m)
        s.o=[];R=np.array(Euler((0,0,blick)).to_matrix());boden=J[KI['LeftToeBase'],1]-.032;we=lambda P:(zb(P)-[0,0,boden])@R.T+ort;MM=None
        for n,V,G,F,mat,dick,nu in s.T:
            P,MM=lbs(V,G,q,H,extra);F3=tri(F) if len(F[0])==4 else np.asarray(F)
            if dick:N=np.zeros_like(P);a,b,c=P[F3[:,0]],P[F3[:,1]],P[F3[:,2]];x=np.cross(b-a,c-a);[np.add.at(N,F3[:,i],x) for i in range(3)];P=P+N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9)*dick
            o=netz(n,we(P),F3,mat,attr={'ruh':V})
            s.o.append(o)
        for e in s.S:
            n,V,F,mat,kn,nu=e[:6];m=MM[KI[kn]];P=V@m[:3,:3].T+m[:3,3];o=netz(n,we(P),F,mat,attr={'ruh':V,**({'ton':e[6]} if len(e)>6 else {})})
            s.o.append(o)
        em=bpy.data.materials.get('auge')
        if not em:m=M('auge');em=m.fertig(Base_Color=(.62,.58,.54),Roughness=.08)
        for c in s.augen:
            V,F=ico(3);P=V*.0118+c;m=MM[KI['Head']];s.o.append(netz('auge',we(P@m[:3,:3].T+m[:3,3]),F,em))
            V=V*np.array([.0052,.0052,.002])+c+[0,0,.0112];m2=bpy.data.materials.get('iris') or M('iris').fertig(Base_Color=(.012,.016,.018),Roughness=.05);s.o.append(netz('iris',we(V@m[:3,:3].T+m[:3,3]),F,m2))
def gang(name='104_11',a=0,e=None):
    import glob;p=glob.glob('../dreh/quellen/cmu/data/*/%s.bvh'%name)[0];return MO.ueber(p,a,e,5,True) # 24 Bilder je Sekunde
if __name__=='__main__':
    W.neu(720,720,16);m=Mann();q,H=gang();print(q.shape,H[::20].round(2).tolist());f=40;m.stell(q[f],H[f]*[0,1,0],(-.55,0,0),0);h=list(m.o);m.o=[];m.stell(q[f],H[f]*[0,1,0],(.55,0,0),math.pi)
    netz('b',[(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.3,.28,.24)));sonne(38,215);kamera((0,-3.6,1.5),(0,0,.95),52);bild('mann.png');kamera((-.55,-1.1,1.62),(-.55,0,1.56),70);bild('mann2.png')
