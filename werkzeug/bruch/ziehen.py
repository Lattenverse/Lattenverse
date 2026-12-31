# Das Ausreissen als Bildfolge: je Wurzel 7 Bilder Spannung (0..6) und 3 Bilder Riss, danach 22 Bilder Herausheben
import sys,os;sys.path.insert(0,'.')
from ort import *
import bonsai as BO,haende as HA
ST=[(0,0,0,0),(.010,2.,-1.5,1),(.024,4.5,2.,-2),(.042,8.,0,1),(.066,11.,-3.,-1),(.100,14.,0,0)]  # Hub, Neigung zu mir, Neigung seitlich, Drehung
ZUG=[(.016,2.,-7.,-3),(.018,2.5,8.,4),(.020,9.,0,1),(.026,3.,-9.,-5),(.050,3.,1.,2)]
FOLGE=[q for s in range(5) for q in [(s,'t',i/4) for i in range(5)]+[(s,'r',i) for i in range(3)]]+[(5,'h',i) for i in range(20)]
def stand(q):
    s,a,t=q
    if a=='t':w=np.array(ST[s])+np.array(ZUG[s])*(t**.85);ab=[(None if i>=s else 1.) for i in range(5)]
    elif a=='r':k=[.35,.8,1.][t];v=np.array(ST[s])+np.array(ZUG[s]);z=np.array(ST[s+1]);u=[1.22,1.10,.45][t];w=z+(v-z)*u;ab=[(None if i>s else (k if i==s else 1.)) for i in range(5)]
    else:
        u=t/19;e=u*u*(3-2*u);w=np.array([.100+.02+.17*e,14-13*e,0+5*np.sin(u*5)*(1-u),0-24*e]);ab=[1.]*5
    return w,ab,(t/19 if a=='h' else 0)
def matrix(w,vor=0):
    h,n,l,d=w;R=(Euler((math.radians(n),0,0)).to_matrix()@Euler((0,math.radians(l),0)).to_matrix()@Euler((0,0,.2+math.radians(d))).to_matrix()).to_4x4();e=vor*vor*(3-2*vor);return Matrix.Translation(Vector(BO.FUSS)+Vector((0,-.21*e,h)))@R@Matrix.Scale(BO.SK,4)
def krumen(name,mat,E,sp,vor):
    r=np.random.default_rng(4);n=900;a=r.uniform(0,6.28,n);d=np.abs(r.normal(0,.055,n))+.008;P=np.stack([np.cos(a)*d*1.25,np.sin(a)*d,r.normal(-.004,.004,n)],1)+BO.FUSS;heb=np.exp(-(d/.055)**2)*min(sp,.05)*r.uniform(.2,1.1,n);P[:,2]+=heb*(1-min(1,vor*3));P[:,:2]+=np.stack([np.cos(a),np.sin(a)],1)*(min(sp,.10)*r.uniform(0,.5,n)*np.exp(-(d/.06)**2))[:,None];s=np.clip(.0016*r.pareto(1.8,n)+.0012,0,.0105)
    # Erde, die an den Wurzeln hängt
    M4=np.array(E);m=420;Q=np.stack([r.normal(0,.017,m),r.normal(0,.017,m),-np.abs(r.normal(.004,.018,m))],1);Q=(M4@np.c_[Q,np.ones(m)].T).T[:,:3];s2=np.clip(.0018*r.pareto(1.7,m)+.0012,0,.009)
    # Fallende Brocken
    k=260;t0=r.uniform(-.2,.9,k);tt=np.clip((vor-t0)*.9,0,None);H=Q[r.integers(0,m,k)]-np.array([0,0,1])*(4.9*tt**2*2.2)[:,None]+r.normal(0,.03,(k,3))*tt[:,None]*2;H[:,2]=np.maximum(H[:,2],BO.FUSS[2]-.002);weg=(tt<=0);H[weg,2]=-5;s3=np.clip(.0016*r.pareto(1.8,k)+.0012,0,.008)
    P=np.concatenate([P,Q,H]);S_=np.concatenate([s,s2,s3]);rr=np.random.default_rng(6);return streu(name,mat,P,rr.uniform(0,6.28,(len(P),3)),S_,rr.integers(0,5,len(P)))
class Szene:
    def __init__(s,w=720,h=1080,spp=14):
        W.neu(w,h,spp);mf=felsmat();s.fels=mf;wt=wandteil(mf,-9,11,-1,9);X,Y=np.meshgrid(np.linspace(-7,9,420),np.linspace(12.5,23,300));z=bodenhoehe(X.ravel(),Y.ravel());B=np.stack([X.ravel(),Y.ravel(),z],1);bo=netz('boden',B,gitter(300,420),bodenmat(),attr={'ruh':B,'nass':z*0})
        r=np.random.default_rng(5);st=[steinobj('s%d'%i,mf,seed=i+1,n=4,streck=[(1,.8,.62),(1,.6,.5),(1,.9,.8),(1,.75,.4)][i%4]) for i in range(8)];n=9000;x=r.uniform(-4,6,n);y=r.uniform(15,20.5,n);q=np.clip(.011*r.pareto(1.9,n)+.008,0,.20);streu('kies',st,np.stack([x,y,bodenhoehe(x,y)+q*.12],1),r.uniform(0,6.28,(n,3)),q,r.integers(0,8,n))
        so,sw=BO.sockel(mf);gm=grasmat();mo=grasmat('moos');G=[grasobj(50+i,mo,n=90,h=.018,breit=.0015,aus=.022) for i in range(3)]+[grasobj(60+i,gm,n=26,h=.10,breit=.0024,aus=.02) for i in range(3)];d=np.linalg.norm(sw[:,:2]-BO.FUSS[:2],axis=1);k=(sw[:,2]>BO.FUSS[2]-.05)&(d<.6)&(d>.045);P=sw[k];d=d[k];k=r.random(len(P))<np.exp(-(d/.22)**2)*.9*(fbm(P*7,3)>-.03);P=P[k];n=min(2600,len(P));P=P[r.choice(len(P),n,replace=False)];ix=np.where(r.random(n)<.03,3,0)+r.integers(0,3,n);streu('moos',G,P-[0,0,.003],np.stack([r.uniform(-.3,.3,n),r.uniform(-.3,.3,n),r.uniform(0,6.3,n)],1),r.uniform(.6,1.4,n),ix)
        s.e,_=BO.objekt();s.wm=BO.wurzelmat();s.lm,s.sm=HA.ledermat(),HA.stoffmat();em=M('krume');p=pos_(em);s.kr=[steinobj('k%d'%i,em.fertig(Base_Color=(.052,.034,.020),Roughness=1.) if i==0 else em.m,seed=i+60,n=3) for i in range(5)];sonne(30,238);backe([wt,so]);backe([bo],'boden');backe(st);schnell(spp)
        f=BO.FUSS+[0,0,.21];s.kam=kamera(f+[.0,-1.02,.60],f+[-.01,.05,.0],26,blende=5.6);s.alt=[]
    def setz(s,q,haende=True):
        for o in s.alt:
            m=o.data;bpy.data.objects.remove(o);(m is not None) and m.users==0 and bpy.data.meshes.remove(m)
        w,ab,vor=stand(q);E=matrix(w,vor);s.e.matrix_world=E;s.alt=[BO.wurzel(i,E,a,s.wm,'w%d'%i) for i,a in enumerate(ab)];P=(np.array(E)@np.c_[BO.kurve(BO.STAMM,100),np.ones(100)].T).T[:,:3];L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]
        if haende:
            for se,h,arm in (('L',.155,(-.50,-.80,-.10)),('R',.285,(.52,-.80,-.02))):
                k=int(np.argmin(np.abs(L-h)));ax=P[min(k+7,99)]-P[k-7];a=np.array(arm)+np.array([0,0,-.55*(w[0]-.02)]);s.alt+=list(HA.paar(s.lm,s.sm,se,P[k],ax,.027,0,a,1 if se=='L' else 4))
        for c in list(bpy.data.collections):
            if c.name.startswith('krumen'):bpy.data.collections.remove(c)
        for g in list(bpy.data.node_groups):
            if g.name.startswith('krumen'):bpy.data.node_groups.remove(g)
        s.alt.append(krumen('krumen',s.kr,E,w[0],vor))
if __name__=='__main__':
    A=sys.argv;Z=Szene(int(A[2]),int(A[3]),int(A[4]));os.makedirs(A[5],exist_ok=True)
    for i in eval(A[1]):
        p='%s/%03d.exr'%(A[5],i)
        if os.path.exists(p):continue
        Z.setz(FOLGE[i]);bild(p,True)
