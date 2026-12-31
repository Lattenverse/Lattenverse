# Der Kräutermann draussen: Armschlinge, Bonsai mit Verband auf der Hand, kleine Bewegungen, Gruss am Schluss
import sys,os;import mann as MA;from dinge import *
import welt as W,bonsai as BO,ausgang as AU
from scipy.spatial.transform import Rotation as RO
J,KI,MO=MA.J,MA.KI,MA.MO;KOE=MO.KOE;EL=MA.B.EL
j=lambda n:J[KI[n]]
def haltung(z={},huefte=(0,0,0),dreh={}):
    """z: Knochenrichtungen (Welt des Körpers), dreh: Zusatzdrehungen der übrigen Gelenke"""
    G={};q=np.zeros((23,4))
    for i,n in enumerate(KOE):
        e=EL[n];p=G[e] if e else RO.identity()
        if n in z:g=MO.zwischen(j(MO.KIND[n])-j(n),np.array(z[n],float));g=g*RO.from_rotvec(dreh[n]) if n in dreh else g
        else:g=p*RO.from_rotvec(dreh.get(n,(0,0,0)))
        G[n]=g;q[i]=(p.inv()*g).as_quat()
    return q,G
def pose(t):
    a=np.sin(t*1.5);b=np.sin(t*2.3+1);nick=glatt(1.9,2.3,np.array([t]))[0]*(1-glatt(2.6,3.0,np.array([t]))[0]);heb=glatt(1.7,2.5,np.array([t]))[0]
    z={'LeftArm':(.32,-.93,.10+.01*a),'LeftForeArm':(-.88,.10+.01*b,.46),'RightArm':(-.36,-.86,.30+.16*heb+.01*b),'RightForeArm':(.10,.52+.20*heb+.02*a,.84),'LeftUpLeg':(.10,-1,.02),'RightUpLeg':(-.09,-1,.03),'LeftLeg':(.03,-1,-.05),'RightLeg':(-.02,-1,-.06),'LeftFoot':(.22,-.42,.90),'RightFoot':(-.26,-.42,.90)}
    d={'Spine':(.02,.02*a,.015*a),'Spine1':(.03,.03*b,-.01*a),'Neck':(-.03+.10*nick,.06*b,.03*a),'Head':(-.07+.16*nick,-.08+.05*b,.10+.05*a),'jaw':(0,0,0)};d={k:v for k,v in d.items() if k in KOE};return haltung(z,dreh=d)
class Szene:
    def __init__(s,w,h,spp):
        W.neu(w,h,spp);s.m=MA.Mann();AU.licht2();b=netz('b',[(-30,-5,0),(30,-5,0),(30,40,0),(-30,40,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.36,.34,.31)));b.is_shadow_catcher=True
        s.e,_=BO.objekt();s.e.scale=(.82,)*3
        import spital as SP;s.vb=SP.stoffmat('verband',(.80,.77,.70),0,1500);s.tu=SP.stoffmat('tuch',(.74,.74,.72),.05,900);s.topf=M('ton').fertig(Base_Color=(.30,.12,.055),Roughness=.7)
        P=BO.kurve(BO.STAMM,150);V=[];F=[];o=0
        for k in range(9):
            i0=30+k*6;a=np.linspace(0,2*np.pi,40);c=P[i0];tn=P[i0+3]-P[i0-3];tn/=np.linalg.norm(tn);u=np.cross(tn,[.2,1,.1]);u/=np.linalg.norm(u);w_=np.cross(tn,u);r_=BO.rad_stamm(i0/149)*1.16+.0035+.0008*(k%3)
            for q in(-1,1):V.append(c+np.outer(np.cos(a)*r_,u)+np.outer(np.sin(a)*r_,w_)+np.outer(q*.0115+.006*np.sin(a+k),tn))
            l=np.arange(39);F.append(np.stack([l,l+1,l+41,l+40],1)+o);o+=80
        V=np.concatenate(V);q=netz('verband',V,np.concatenate(F),s.vb,True,attr={'ruh':V});q.parent=s.e
        V,F=roehre([(0,0,-.115),(0,0,-.1149),(0,0,-.03),(0,0,-.002),(0,0,.010),(0,0,.010),(0,0,-.012),(0,0,-.0121)],[.0001,.075,.105,.112,.112,.100,.098,.0001],40);q=netz('topf',V,F,s.topf,True,attr={'ruh':V});q.parent=s.e;s.z=[]
    def stell(s,t,ort,blick):
        for o in s.z:bpy.data.objects.remove(o)
        s.z=[];q,G=pose(t);H=j('Hips')*[0,1,0];s.m.stell(q,H,(ort[0],ort[1],0),blick);g,x=MO.vorw(q[None],H[None]);x=x[0];Rz=np.array(Euler((0,0,blick)).to_matrix());bo=J[KI['LeftToeBase'],1]-.032;we=lambda P:(np.stack([P[...,0],-P[...,2],P[...,1]],-1)-[0,0,bo])@Rz.T+np.array([ort[0],ort[1],0])
        # Bonsai auf der rechten Hand
        d=x[KI['RightHand']]-x[KI['RightForeArm']];d/=np.linalg.norm(d);h=we((x[KI['RightHand']]+d*.12+np.array([0,.03,.02]))[None])[0];s.e.location=h+np.array([0,0,.078]);s.e.rotation_euler=(.03*np.sin(t*1.5),.04*np.sin(t*2.1),blick+2.6)
        # Dreieckstuch: Mulde um den Unterarm, zwei Bahnen zum Nacken
        E,Ha=x[KI['LeftForeArm']],x[KI['LeftHand']];ax=Ha-E;L=np.linalg.norm(ax);ax/=L;n=36;u=np.linspace(-.12,1.05,30);a=np.linspace(-2.45,2.45,n);unt=np.array([0,-1.,0]);unt-=ax*(unt@ax);unt/=np.linalg.norm(unt);se=np.cross(ax,unt);V=[]
        for k in u:
            r_=(.078-.018*k)*(1+.05*np.sin(k*23));c=E+ax*L*k;V.append(c+np.outer(np.cos(a)*r_*1.18,unt)+np.outer(np.sin(a)*r_,se)+np.outer(.006*np.sin(a*5+k*9),ax))
        V=np.array(V);V=V+np.stack([fbm(V.reshape(-1,3)*14+i*9,3) for i in range(3)],1).reshape(V.shape)*.010;w=V.reshape(-1,3);o=netz('tuch',we(w),gitter(30,n),s.tu,True,attr={'ruh':w});s.z.append(o)
        N=x[KI['Neck']];V=[];F=[];o_=0
        for st,seite in((V_:=E+ax*L*.0-unt*.06,1),(E+ax*L*.95-unt*.055,-1)):
            P=np.array([st,st*.55+(N+[seite*.115,-.10,.125])*.45+[0,0,.03],N+[seite*.115,-.03,.085],N+[seite*.090,.030,.0],N+[seite*.03,.035,-.055]]);C=BO.kurve(P,26);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);vo=C-(N+[0,-.25,-.02]);vo[:,1]*=.2;S_=np.cross(T,vo);S_/=np.linalg.norm(S_,axis=1,keepdims=True);b=np.interp(np.arange(26),[0,8,25],[.075,.040,.022]);l=np.linspace(-1,1,9);nn=np.cross(S_,T);Q=np.array([C[i]+np.outer(l*b[i],S_[i])+np.outer(.007*np.sin(l*9+i*.2),nn[i]) for i in range(26)]).reshape(-1,3);V.append(Q);F.append(gitter(26,9,o_));o_+=len(Q)
        V=np.concatenate(V);s.z.append(netz('band',we(V),np.concatenate(F),s.tu,True,attr={'ruh':V}))
if __name__=='__main__':
    A=sys.argv
    if A[1]=='t':
        s=Szene(480,720,12);s.stell(float(A[2]),(0,0),0);kamera((.1,-2.6,1.5),(0,0,1.15),42);bild('mannaus.png')
    else:
        os.makedirs('aus',exist_ok=True);w,h=576,1024;s=Szene(w,h,int(A[2]));schnell(int(A[2]));W.S.cycles.max_bounces=3;R_=W.S.render;R_.use_border=True;R_.use_crop_to_border=False;import warp as WA
        for f in eval(A[1]):
            p='aus/m%03d.exr'%f
            if os.path.exists(p):continue
            a,b,ro=AU.kam(f);kamera(a,b,25,ro);s.stell(f/24-1.1,AU.MANN,0);ca,A2,B2,C2=WA.achsen(a,b,ro);ty=18/25;tx=ty*w/h;Q=np.array([(x,y,z) for x in(-1.0,.95) for y in(-.3,.4) for z in(0,2.35)]+[(x,y,0) for x in(-1.4,1.6) for y in(-3.4,.6)])+[*AU.MANN,0]-ca;z=np.maximum(Q@C2,.3);u=(Q@A2/z/tx+1)/2;v=(Q@B2/z/ty+1)/2;R_.border_min_x,R_.border_max_x,R_.border_min_y,R_.border_max_y=[float(np.clip(q,0,1)) for q in(u.min(),u.max(),v.min(),v.max())];bild(p,True,True)
