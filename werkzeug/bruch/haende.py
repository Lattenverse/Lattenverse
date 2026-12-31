# Zwei Hände in Lederhandschuhen, die einen Stamm greifen. Netz: MakeHuman (CC0)
import sys;sys.path.insert(0,'../dreh')
import basis as B
from dinge import *
import welt as W
from scipy.spatial import cKDTree
_V=B.koerper({'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1});_A=B.gewichte();_J,_E=B.gelenke(_V)
def dre(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def hand(s='R',beug=((52,66,40),(56,72,42),(60,74,44),(62,72,44)),daumen=(34,26,30),spreiz=0.):
    """Greifhand: x = zur Handfläche hin, y = Fingerrichtung, z = Daumenseite. Ursprung in der Mitte des Griffs"""
    H='RightHand' if s=='R' else 'LeftHand';U='RightForeArm' if s=='R' else 'LeftForeArm';j=lambda n:_J[B.KI[n]];f=lambda a,b:'finger%d-%d.%s'%(a,b,s)
    w=j(H);kn=[j(f(k,1)) for k in (2,3,4,5)];fd=(kn[1]+kn[2])/2-w;fd/=np.linalg.norm(fd);up=kn[0]-kn[3];up-=fd*(up@fd);up/=np.linalg.norm(up);n=np.cross(fd,up);n=-n if s=='R' else n
    if n@(j(f(1,3))-kn[0])<0 and False:n=-n
    M=np.eye(4);T={}
    def rot(p,R):Q=np.eye(4);Q[:3,:3]=R;Q[:3,3]=p-R@p;return Q
    for k in (2,3,4,5):
        X=np.eye(4)
        for g in (1,2,3):
            p=j(f(k,g));ax=np.cross(fd,n);R=dre(ax,np.radians(beug[k-2][g-1]))
            X=X@rot(p,R);T[f(k,g)]=X
    X=np.eye(4)
    for g,(a,b) in enumerate(((daumen[0],22),(daumen[1],8),(daumen[2],0)),1):
        p=j(f(1,g));dd=_E[B.KI[f(1,g)]]-p;dd/=np.linalg.norm(dd);ax=np.cross(dd,n);X=X@rot(p,dre(ax,np.radians(a))@dre(fd,np.radians(b*(1 if s=='R' else -1))));T[f(1,g)]=X
    G=np.stack([T.get(k,np.eye(4)) for k in B.KN]);body=set(B.gruppe('body').tolist());m=(_A[:,[B.KI[k] for k in B.KN if k.startswith('finger') and k.endswith(s)]+[B.KI[H]]].sum(1)>.35)|((_A[:,B.KI[U]]>.5)&(np.linalg.norm(_V-w,axis=1)<.075))
    F=[q for q in B.F if all(i in body and m[i] for i in q)];u=sorted({i for q in F for i in q});nr={a:b for b,a in enumerate(u)};F=[[nr[i] for i in q] for q in F];P=_V[u];A=_A[u];P4=np.c_[P,np.ones(len(P))];P=np.einsum('ij,jkl,il->ik',A,G,P4)[:,:3]
    mitte=(kn[1]+kn[2])/2-fd*.012;R=np.stack([n,fd,up]);P=(P-mitte)@R.T;ws=(w-mitte)@R.T
    if s=='L':pass
    return P,F,ws
def fein(P,F,n):
    o=netz_poly('tmp',P,F);m=o.modifiers.new('s','SUBSURF');m.levels=n;m.render_levels=n;dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg).to_mesh();V=np.empty(len(e.vertices)*3);e.vertices.foreach_get('co',V);N=np.empty(len(e.vertices)*3);e.vertices.foreach_get('normal',N);Fo=np.array([p.vertices[:] for p in e.polygons]);V=V.reshape(-1,3).copy();N=N.reshape(-1,3).copy();bpy.data.objects.remove(o);return V,Fo,N
def netz_poly(n,P,F):
    m=bpy.data.meshes.new(n);m.from_pydata(P.tolist(),[],[list(q) for q in F]);m.update();o=bpy.data.objects.new(n,m);W.S.collection.objects.link(o);return o
def ledermat():
    m=M('leder');p=pos_(m);g=m.rausch(p,14,6,.6);k=m.rausch(p,90,6,.65);v=m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':420.}).outputs[0];c=m.mix(m.r(g,.3,.7),(.33,.205,.095),(.50,.345,.175));c=m.mix(m.r(m.rausch(p,26,7,.68,.6),.50,.66,0,.85),c,(.085,.060,.040));c=m.mix(m.ma('MULTIPLY',m.at('kontakt'),.75),c,(.075,.052,.034));c=m.mix(m.r(k,.35,.7,.35,0),c,(.06,.04,.025));N=m.bump(v,.35,.0008,m.bump(k,.55,.0016,m.bump(g,.5,.006)));return m.fertig(Base_Color=c,Roughness=m.r(g,.3,.7,.55,.82),Specular_IOR_Level=.4,Normal=N,Sheen_Weight=.12)
def stoffmat():
    m=M('flanell');uv=m.n('ShaderNodeUVMap').outputs[0];s=m.n('ShaderNodeSeparateXYZ',{0:uv});
    def band(x,f,b):q=m.ma('FRACT',m.ma('MULTIPLY',x,f));return m.ma('LESS_THAN',q,b)
    a=band(s.outputs[0],12.,.5);b=band(s.outputs[1],13.,.5);c=m.mix(m.ma('MULTIPLY',m.ma('ADD',a,b),.5),(.115,.012,.012),(.010,.009,.011));w=m.n('ShaderNodeTexWave',{'Vector':m.n('ShaderNodeVectorMath',{0:uv,1:(1,1,1)},operation='MULTIPLY').outputs[0],'Scale':70.,'Distortion':.4}).outputs[1];p=pos_(m);c=m.mix(m.r(m.rausch(p,20,6),.45,.7,0,.35),c,(.20,.16,.12));return m.fertig(Base_Color=c,Roughness=.95,Sheen_Weight=.12,Normal=m.bump(w,.25,.0008,m.bump(m.rausch(p,60,4),.3,.002)))
def paar(lm,sm,seite,griff,stamm,rad,hoch,arm,seed=0):
    """Eine Hand am Stamm. griff = Punkt auf der Stammachse, stamm = Achse, arm = Richtung vom Handgelenk zum Ellbogen"""
    s=seite;P,F,ws=hand(s);V,Fq,N=fein(P,F,2)
    kont=glatt(.012,-.002,np.abs(np.hypot(V[:,0]-rad-.004,V[:,1])-rad)) ; V=V+N*(.0022+(fbm(V*38+seed,4)*.0022+fbm(V*[120,120,40]+seed,3,2.,.5,True)*.0011))[:,None]
    # Stulpe
    ax=ws/np.linalg.norm(ws);t=np.linspace(0,1,34);K=ws[None]*(.86)+np.outer(t,ax)*.135;R=.033+.016*t+.0018*np.sin(t*40)*(t<.3)+.002*(t>.93);SV,SF=roehre(K,R,72);C=np.repeat(K,72,0);n=SV-C;n/=np.linalg.norm(n,axis=1,keepdims=True);an=np.tile(np.arange(72)*2*np.pi/72,34);SV=SV+n*(fbm(SV*32+seed+5,4)*.007+.0035*np.sin(an*3+seed))[:,None];SV[:,2]*=1.12
    o=len(V);V=np.concatenate([V,SV]);Fq=np.concatenate([Fq,SF+o]);kont=np.r_[kont,SV[:,0]*0]
    # Lage: x zur Achse hin
    st=stamm/np.linalg.norm(stamm);vor=-arm/np.linalg.norm(arm);x=np.cross(vor,st)*(-1 if s=='R' else 1);x/=np.linalg.norm(x);y=np.cross(st,x)*(1 if s=='R' else 1);y=y if y@vor>0 else -y;R_=np.stack([x,y,st],1);Q=lambda v:(v-[rad+.006,0,0])@R_.T+griff
    V2=Q(V);el=Q(ws[None]+ax*.115)[0];o1=netz('hs'+s,V2,Fq,lm,attr={'ruh':V+seed,'kontakt':kont})
    ell=el+arm/np.linalg.norm(arm)*.80;t=np.linspace(0,1,140);av=arm/np.linalg.norm(arm);w0,w1=Q(ws[None]+ax*.095)[0],Q(ws[None]+ax*.150)[0];from_=np.array([w0,w1,w1+av*.09,w1+av*.45,w1+av*.85]);from scipy.interpolate import PchipInterpolator;tt=np.r_[0,np.cumsum(np.linalg.norm(np.diff(from_,axis=0),axis=1))];K=np.stack([PchipInterpolator(tt/tt[-1],from_[:,i])(t) for i in range(3)],1);Rr=.0455+.018*t;SV,SF=roehre(K,Rr,96);C=np.repeat(K,96,0);n=SV-C;n/=np.linalg.norm(n,axis=1,keepdims=True);T=np.repeat(t,96);an=np.tile(np.arange(96)*2*np.pi/96,140);fa=fbm(np.stack([np.cos(an)*1.1,np.sin(an)*1.1,T*17+seed],1),4,2.1,.5,True);SV=SV+n*(fa*.0095-.003+.004*np.exp(-T*40)-.004*np.exp(-((T-.03)/.02)**2))[:,None];uv=np.stack([an/(2*np.pi),T*1.7],1);o2=netz('ar'+s,SV,SF,sm,attr={'ruh':SV-ell},uv=uv);return o1,o2
