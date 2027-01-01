# Fünf Edel-Bonsi mit Schale. Ursprung: Schalenboden Mitte, Meter
import sys;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.')]
from dinge import *
import welt as W,bonsai as BO,baum3d as BA
from bonsai import kurve,holz,nadelbuschel
def vorlage(art):
    """Blatt in der Ebene: u längs, v quer, w hoch"""
    V=[];F=[]
    if art=='ahorn':
        for g,l in((-118,.50),(-62,.86),(0,1.),(62,.86),(118,.50)):
            a=math.radians(g);c,s=math.cos(a),math.sin(a);o=len(V)
            for t,b,h in((0,.02,0),(.42,.150,.03),(1.,.006,-.10)):
                for q in(-1,1):V.append((l*t*c-q*b*s,l*t*s+q*b*c,h*l))
            F+=[(o,o+1,o+3,o+2),(o+2,o+3,o+5,o+4)]
    elif art=='oval':
        for t,b in((0,.02),(.25,.19),(.58,.215),(.84,.10),(1.,.006)):
            for q in(-1,0,1):V.append((t,q*b,abs(q)*b*.42-t*t*.26))
        F=[(i*3+j,i*3+j+1,i*3+j+4,i*3+j+3) for i in range(4) for j in range(2)]
    elif art=='bluete':
        for k in range(5):
            a=k*2*math.pi/5;c,s=math.cos(a),math.sin(a);o=len(V)
            for t,b,h in((.05,.05,0),(.45,.27,.20),(.82,.27,.24),(1.,.10,.18)):
                for q in(-1,1):V.append((t*c-q*b*s,t*s+q*b*c,h+.04*q))
            F+=[(o+2*i,o+2*i+1,o+2*i+3,o+2*i+2) for i in range(3)]
    return np.array(V,float),np.array(F)
def streublatt(r,X,N,D,s,art):
    T,F=vorlage(art);N=N/np.linalg.norm(N,axis=1,keepdims=True);D=D-N*(D*N).sum(1,keepdims=True);D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9;Q=np.cross(N,D);s=np.asarray(s)[:,None,None];V=X[:,None]+s*(T[None,:,0,None]*D[:,None]+T[None,:,1,None]*Q[:,None]+T[None,:,2,None]*N[:,None]);n=len(X);return V.reshape(-1,3),(F[None]+np.arange(n)[:,None,None]*len(T)).reshape(-1,4),len(T)
class Holz:
    def __init__(s):s.V=[];s.F=[];s.o=0;s.T=[]
    def __call__(s,V,F,ton=0.):s.V.append(V);s.F.append(F+s.o);s.o+=len(V);s.T.append(np.full(len(V),ton))
    def netz(s,name,mat):V=np.concatenate(s.V);return netz(name,V,np.concatenate(s.F),mat,True,attr={'ruh':V,'ton':np.concatenate(s.T)})
def geruest(r,P,R0,A,rinde=1.,seiten=52,ast=.45):
    """Stamm P mit Radius R0, Äste A: (Lage am Stamm, Grad, Länge, Fall, Polster)"""
    H=Holz();t=np.linspace(0,1,150);C=kurve(P,150);H(*holz(C,R0*(1-t)**.72*(1+.55*np.exp(-t*15))+R0*.13,seiten,rinde,int(r.integers(99))));K=[]
    for i,(q,g,L,fall,pr) in enumerate(A):
        a=np.radians(g);d=np.array([np.cos(a),np.sin(a),0]);p=C[int(q*149)];s=np.array([-d[1],d[0],0]);B=kurve([p,p+d*L*.33+s*.10*L*(-1)**i+[0,0,.08*L],p+d*L*.66-s*.11*L*(-1)**i+[0,0,fall*.6-.004],p+d*L+[0,0,fall]],26);r0=R0*.46*(1-q)**.35+.003;H(*holz(B,np.linspace(r0,.0036,26)*(1+.2*np.sin(np.linspace(0,14,26))),16,rinde*ast,i+1));K.append((B[-1]+[0,0,.004]-d*pr*.25,pr,B))
    return H,K,C
def kuppe(r,m,pr,n,h=.40,rau=.0035):
    a=r.uniform(0,2*np.pi,n);w=np.sqrt(r.random(n));c=m+np.stack([np.cos(a)*w*pr*1.18,np.sin(a)*w*pr*.95,(1-w**2)*pr*h+r.normal(0,rau,n)-.004*w],1);return c,np.stack([np.cos(a)*w,np.sin(a)*w,.8+0*w],1),w
def zweige(r,H,B,X,ra=.0015):
    for c in X:an=B[r.integers(10,26)];v,f=roehre(kurve([an,(an+c)/2+[0,0,-.004],c],6),np.linspace(ra,ra*.5,6),5);H(v,f)
def glattrinde(name,c1,c2,streifen=.0):
    m=M(name);p=pos_(m);g=m.rausch(p,22,6,.6);k=m.rausch(p,150,4,.6);l=m.rausch(p,30,6,.6,.6,(1,1,.14));c=m.mix(m.r(g,.35,.65),c1,c2);c=m.mix(m.r(l,.35,.62,streifen,0),c,tuple(q*.35 for q in c1));c=m.mix(m.r(m.rausch(p,38,5),.62,.72,0,.55),c,(.33,.36,.28));return m.fertig(Base_Color=c,Roughness=.8,Specular_IOR_Level=.3,Normal=m.bump(k,.4,.0008,m.bump(l,.5,.002)))
def glanzblatt(name,a,b,rau=.26,durch=.18,c3=None):
    o=BA.blattmat(name,a,b,durch,c3)
    for n in o.node_tree.nodes:
        if n.type=='BSDF_PRINCIPLED':n.inputs['Roughness'].default_value=rau;n.inputs['Specular IOR Level'].default_value=.55
    return o
# ---- Schalen
def eckschale(b,t,h,mat,wand=.012,ecke=.022,aus=.012,fuss=.012):
    """Rechteckige Schale mit runden Ecken und Füssen"""
    def ring(bx,ty,z,e,n=10):
        P=[]
        for sx,sy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
            for k in range(n):a=math.radians(a0+90*k/(n-1));P.append((sx*(bx-e)+e*math.cos(a),sy*(ty-e)+e*math.sin(a),z))
        return P
    R=[(b-.03,t-.03,fuss,.01),(b-.004,t-.004,fuss,ecke),(b,t,fuss+.006,ecke),(b+aus*.6,t+aus*.6,h*.80,ecke),(b+aus*1.5,t+aus*1.5,h*.84,ecke),(b+aus*1.6,t+aus*1.6,h*.97,ecke),(b+aus*1.3,t+aus*1.3,h,ecke),(b+aus-wand,t+aus-wand,h,ecke),(b+aus-wand-.002,t+aus-wand-.002,h*.55,ecke),(b*.2,t*.2,h*.55,.004)];V=np.array([q for r_ in R for q in ring(*r_)]);n=40;F=gitter2(len(R),n);o=[netz('schale',V,F,mat,True,attr={'ruh':V})]
    for sx in(-1,1):
        for sy in(-1,1):V2,F2=roehre(np.array([(sx*(b-.035),sy*(t-.022),0),(sx*(b-.035),sy*(t-.022),.001),(sx*(b-.035),sy*(t-.022),fuss+.004)]),[.017,.018,.022],16);o.append(netz('fuss',V2,F2,mat,True,attr={'ruh':V2}))
    return o
def gitter2(m,n):
    F=[]
    for i in range(m-1):
        for j in range(n):F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    return np.array(F)
def drehschale(profil,mat,n=72,name='schale'):
    a=np.arange(n)*2*np.pi/n;V=np.concatenate([np.stack([r_*np.cos(a),r_*np.sin(a),0*a+z],1) for r_,z in profil]);return [netz(name,V,gitter2(len(profil),n),mat,True,attr={'ruh':V})]
def glasur(name,c,c2,rau=.18,craq=.0):
    m=M(name);p=pos_(m);z=m.n('ShaderNodeSeparateXYZ',{0:p}).outputs[2];g=m.rausch(p,16,6,.6,.8,(1,1,.35));f=m.rausch(p,170,3);col=m.mix(m.r(m.ma('ADD',g,m.ma('MULTIPLY',z,3.2)),.45,.95),c,c2);col=m.mix(m.r(f,.62,.74,0,.6),col,tuple(q*.45 for q in c));return m.fertig(Base_Color=col,Roughness=m.r(g,.3,.7,rau,rau+.16),Specular_IOR_Level=.6,Coat_Weight=.6,Coat_Roughness=.06,Normal=m.bump(g,.2,.0015))
def moosboden(r,rx,ry,z,seed=0,rund=False,hoch=.018):
    n=90;u,v=np.meshgrid(np.linspace(-1,1,n),np.linspace(-1,1,n))
    if rund:l=np.maximum(np.abs(u),np.abs(v));q=np.hypot(u,v)+1e-9;x,y=u*l/q*rx,v*l/q*ry
    else:x,y=u*rx,v*ry
    d=np.maximum(np.abs(u),np.abs(v));P=np.stack([x.ravel()*14,y.ravel()*14,0*x.ravel()+seed],1);H=z+hoch*(1-d**3)+fbm(P,5).reshape(x.shape)*.014*(1-d**6);V=np.stack([x,y,H],2).reshape(-1,3);m=M('moosb');p=pos_(m);k=m.rausch(p,90,6,.7);b=m.rausch(p,8,5);c=m.mix(m.r(k,.3,.7),(.022,.045,.006),(.11,.17,.025));c=m.mix(m.r(b,.58,.70),c,m.mix(k,(.03,.018,.010),(.12,.08,.05)));o=[netz('moos',V,gitter(n,n),m.fertig(Base_Color=c,Roughness=1.,Specular_IOR_Level=.1,Normal=m.bump(k,1.,.004)),True,attr={'ruh':V})];i=r.integers(0,len(V),5200);i=i[fbm(V[i]*np.array([14*.57,14*.57,0])+[0,0,seed],3)<.22];Q=[nadelbuschel(r,V[j],np.array([r.normal(0,.3),r.normal(0,.3),1.]),7,.0065,.0004) for j in i];N=np.concatenate([q for a in Q for q in a]).reshape(-1,3);o.append(netz('moosh',N,np.arange(len(N)).reshape(-1,4),BA.blattmat('moosm',(.03,.065,.008),(.13,.21,.03),.4),True,attr={'ton':np.repeat(r.random(len(N)//4),4)}));return o
def nadeln(r,K,n0,L,b,m_,mat,H,dicht=78,h=.40):
    NQ=[];NT=[]
    for m,pr,B in K:
        n=int(dicht*(pr/.07)**2);X,D,w=kuppe(r,m,pr,n,h);zweige(r,H,B,X[::2])
        for c,d,q in zip(X,D,w):a,b_=nadelbuschel(r,c,d+r.normal(0,.12,3),n0,L,b);NQ+=[a,b_];NT.append(np.clip(np.r_[np.zeros(n0*4)+.12,np.zeros(n0*4)+.45]+r.normal(.12+.25*(1-q)*r.random(),.10),0,1))
    Q=np.concatenate(NQ);n=len(Q);return netz('nadeln',Q.reshape(-1,3),np.arange(n*4).reshape(n,4),mat,True,attr={'ton':np.concatenate(NT)})
def laub(r,X,N,art,s,mat,name='laub',ton=None):
    D=r.normal(size=(len(X),3));D[:,:2]+=N[:,:2]*2.4;D[:,2]-=.25;V,F,k=streublatt(r,X,N,D,s,art);t=np.clip(r.normal(.5,.25,len(X)) if ton is None else ton,0,1);return netz(name,V,F,mat,True,attr={'ton':np.repeat(t,k)})
def bonsi(i):
    """1 Mädchenföhre, 2 Wacholder, 3 Fächerahorn, 4 Azalee, 5 Kaffee im Latte-Becher"""
    r=np.random.default_rng(40+i);O=[]
    if i==1:
        O+=eckschale(.165,.115,.070,glasur('blau',(.010,.045,.13),(.05,.16,.25),.12));O+=moosboden(r,.158,.108,.052,1);P=[(-.03,0,.045),(-.022,0,.09),(.018,.006,.14),(.066,.010,.185),(.050,0,.235),(-.005,-.008,.275),(-.028,-.004,.315),(-.002,.004,.355),(.028,0,.392)];H,K,C=geruest(r,P,.036,[(.36,188,.150,-.030,.074),(.46,-4,.185,-.040,.082),(.60,60,.125,.014,.064),(.68,200,.140,.018,.068),(.77,-24,.120,.026,.062),(.86,120,.095,.026,.056),(.90,-85,.10,.012,.056),(.97,20,.026,.026,.064),(.985,190,.028,.028,.058)]);O.append(nadeln(r,K,46,.026,.00055,0,BO.nadelfein(),H));O.append(H.netz('holz',BO.borkenmat()))
    elif i==2:
        O+=eckschale(.150,.105,.062,glasur('ton',(.115,.045,.024),(.17,.075,.040),.55));O+=moosboden(r,.142,.098,.046,2);P=[(.05,0,.04),(.060,.006,.085),(.030,.022,.13),(-.030,.010,.17),(-.055,-.012,.215),(-.018,-.022,.262),(.030,-.004,.300),(.034,.012,.345),(.006,.006,.385)];H,K,C=geruest(r,P,.033,[(.40,205,.165,-.060,.078),(.52,-10,.150,.000,.074),(.62,150,.115,.010,.062),(.72,-40,.130,.012,.064),(.82,195,.110,.022,.060),(.90,60,.085,.022,.056),(.97,10,.030,.026,.066)],.55)
        for m,pr,B in K:K
        O.append(nadeln(r,K,34,.0105,.0011,0,BA.blattmat('wachh',(.020,.060,.022),(.10,.19,.060),.25,(.17,.24,.07)),H,150,.52));O.append(H.netz('holz',glattrinde('wrinde',(.10,.040,.022),(.24,.11,.065),.7)))
        # Totholz: heller Streifen am Stamm und Spitzen
        T=Holz();t=np.linspace(0,1,90);w=t*4.6+.7;S_=C[(t*118).astype(int)];tg=np.gradient(S_,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);u=np.cross(tg,[0,1.,0]);u/=np.linalg.norm(u,axis=1,keepdims=True);v=np.cross(tg,u);rr=.033*(1-t*.8)**.72+.004;T(*holz(S_+(u*np.cos(w)[:,None]+v*np.sin(w)[:,None])*rr[:,None]*.62,rr*.62*(1-.25*t),26,.35,5))
        for q,d,l in((.30,(-.6,.5,.55),.10),(.55,(.7,-.4,.5),.085),(.78,(-.5,-.6,.7),.075),(.99,(.15,.1,1.),.095)):
            d=np.array(d)/np.linalg.norm(d);p=C[int(q*149)];e=np.cross(d,[0,0,1.]);B=kurve([p,p+d*l*.4+e*.014,p+d*l*.75-e*.012,p+d*l+[0,0,.01]],24);T(*holz(B,np.linspace(.0095,.0007,24),14,.3,3))
            for k in range(3):j=r.integers(7,20);dd=d+r.normal(0,.6,3);v_,f_=roehre(kurve([B[j],B[j]+dd*l*.16,B[j]+dd*l*.30+[0,0,.006]],9),np.linspace(.0035,.0004,9),7);T(v_,f_)
        O.append(T.netz('tot',glattrinde('totholz',(.50,.46,.39),(.66,.63,.56),.55)))
    elif i==3:
        O+=drehschale([(.02,.010),(.095,.010),(.115,.012),(.150,.040),(.160,.056),(.166,.060),(.166,.066),(.152,.066),(.146,.050),(.03,.046)],glasur('creme',(.42,.38,.29),(.62,.60,.52),.20));O+=moosboden(r,.143,.143,.048,3,True);P=[(0,0,.04),(-.006,0,.09),(-.020,.004,.14),(-.010,.0,.20),(.012,-.004,.26),(.008,0,.32),(-.004,0,.37)];H,K,C=geruest(r,P,.034,[(.30,-12,.200,.050,.086),(.36,186,.190,.060,.086),(.50,75,.150,.055,.078),(.58,-70,.150,.045,.078),(.66,20,.150,.055,.076),(.72,200,.140,.060,.074),(.84,110,.095,.040,.068),(.92,-30,.080,.035,.068),(.985,10,.020,.028,.076)],.10,52,.4);X=[];N=[]
        for m,pr,B in K:x,d,w=kuppe(r,m,pr*1.05,int(560*(pr/.07)**2),.50,.010);zweige(r,H,B,x[::9],.0013);X.append(x);N.append(d*[.8,.8,1.]+r.normal(0,.28,d.shape))
        X,N=np.concatenate(X),np.concatenate(N);O.append(laub(r,X,N,'ahorn',.0135*r.uniform(.7,1.25,len(X)),BA.blattmat('ahorn',(.20,.012,.010),(.52,.060,.018),.42,(.62,.20,.03))));O.append(H.netz('holz',glattrinde('arinde',(.21,.18,.15),(.36,.33,.28),.35)))
    elif i==4:
        O+=eckschale(.140,.105,.082,glasur('gruen',(.018,.070,.045),(.10,.24,.15),.14));O+=moosboden(r,.132,.098,.062,4);P=[(.01,0,.055),(.0,0,.10),(-.026,.006,.15),(-.012,.0,.20),(.022,-.004,.25),(.020,0,.30),(.0,0,.345)];H,K,C=geruest(r,P,.041,[(.28,188,.165,-.004,.078),(.38,-6,.175,.004,.082),(.50,85,.130,.020,.072),(.56,-85,.130,.012,.072),(.66,205,.125,.024,.070),(.74,-20,.120,.028,.070),(.86,120,.080,.030,.062),(.985,0,.016,.026,.076)],.16,52,.4);X=[];N=[];Y=[];M_=[]
        for m,pr,B in K:
            x,d,w=kuppe(r,m,pr,int(900*(pr/.07)**2),.55,.007);zweige(r,H,B,x[::16],.0013);X.append(x);N.append(d+r.normal(0,.45,d.shape));y,d,w=kuppe(r,m+[0,0,.006],pr*1.02,int(64*(pr/.07)**2),.55,.004);Y.append(y);M_.append(d*[1.1,1.1,.8]+r.normal(0,.22,d.shape))
        X,N,Y,M_=map(np.concatenate,(X,N,Y,M_));O.append(laub(r,X,N,'oval',.0125*r.uniform(.7,1.2,len(X)),glanzblatt('azlaub',(.020,.050,.012),(.085,.16,.030),.38)));O.append(laub(r,Y,M_,'bluete',.0165*r.uniform(.75,1.15,len(Y)),BA.blattmat('azbl',(.62,.045,.20),(.86,.20,.40),.45,(.92,.42,.58)),'blueten'));O.append(H.netz('holz',glattrinde('zrinde',(.15,.10,.07),(.30,.22,.16),.5)))
    else:
        rot=M('becher');p=pos_(rot);z=rot.n('ShaderNodeSeparateXYZ',{0:p}).outputs[2];rm=rot.fertig(Base_Color=rot.mix(rot.r(z,.118,.119),(.50,.012,.016),(.80,.78,.74)),Roughness=.32,Specular_IOR_Level=.5,Coat_Weight=.4,Coat_Roughness=.12);O+=drehschale([(.02,.004),(.070,.004),(.074,.0),(.078,.004),(.100,.132),(.103,.136),(.105,.141),(.103,.146),(.098,.145),(.095,.130),(.02,.128)],rm)
        sch=M('schaum');p=pos_(sch);v=sch.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':260.}).outputs[0];k=sch.rausch(p,26,5,.6);c=sch.mix(sch.r(k,.42,.62),(.78,.66,.50),(.50,.31,.17));n=60;q_,a_=np.meshgrid(np.linspace(0,1,24),np.arange(n)*2*np.pi/n,indexing='ij');V=np.stack([q_*.096*np.cos(a_),q_*.096*np.sin(a_),.137+.012*(1-q_**2)+.0025*np.sin(q_*13+a_*2)],2).reshape(-1,3);O.append(netz('schaum',V,gitter2(24,n),sch.fertig(Base_Color=c,Roughness=.55,Subsurface_Weight=.3,Subsurface_Scale=.004,Normal=sch.bump(v,.5,.0012)),True,attr={'ruh':V}))
        P=[(.0,0,.12),(.012,0,.175),(.036,.004,.225),(.026,.0,.28),(-.014,-.004,.33),(-.018,0,.38),(.006,0,.43)];H,K,C=geruest(r,P,.028,[(.36,190,.150,.010,.076),(.44,-8,.165,.006,.080),(.55,90,.125,.020,.070),(.60,-88,.120,.016,.070),(.70,205,.125,.026,.070),(.78,-22,.115,.028,.068),(.88,120,.080,.030,.060),(.985,0,.016,.026,.072)],.25,52,.4);X=[];N=[];Y=[];Z=[]
        for m,pr,B in K:
            x,d,w=kuppe(r,m,pr,int(150*(pr/.07)**2),.62,.010);zweige(r,H,B,x[::3],.0014);X.append(x);N.append(d+r.normal(0,.42,d.shape));Y.append(kuppe(r,m+[0,0,.004],pr*.98,int(17*(pr/.07)**2),.60,.006)[0]);y,d,w=kuppe(r,m+[0,0,.008],pr,int(5*(pr/.07)**2)+1,.62,.004);Z.append((y,d))
        X,N,Y=map(np.concatenate,(X,N,Y));O.append(laub(r,X,N,'oval',.034*r.uniform(.6,1.15,len(X)),glanzblatt('kaffeelaub',(.012,.050,.012),(.050,.145,.028),.20,.14)));zy=np.concatenate([a for a,_ in Z]);zd=np.concatenate([b for _,b in Z]);O.append(laub(r,zy,zd,'bluete',.0125*np.ones(len(zy)),BA.blattmat('kbl',(.80,.78,.72),(.92,.91,.88),.35,(.95,.94,.9)),'blueten'));I,IF=ico(2);KV=[];KF=[];KT=[];o=0
        for y in Y:
            for _ in range(r.integers(2,5)):c=y+r.normal(0,.006,3);s=r.uniform(.0048,.0066);KV.append(c+I*s*[1,1,1.12]);KF.append(IF+o);o+=len(I);KT.append(np.full(len(I),np.clip(r.normal(.35,.35),0,1)))
        km=M('kirsche');t=km.at('ton');O.append(netz('kirschen',np.concatenate(KV),np.concatenate(KF),km.fertig(Base_Color=km.mix(km.r(t,.55,.95),km.mix(t,(.30,.006,.008),(.56,.020,.012)),(.32,.30,.04)),Roughness=.16,Specular_IOR_Level=.6,Coat_Weight=.5,Coat_Roughness=.05),True,attr={'ton':np.concatenate(KT)}));O.append(H.netz('holz',glattrinde('krinde',(.20,.13,.085),(.36,.27,.19),.45)))
    e=bpy.data.objects.new('bonsi%d'%i,None);W.S.collection.objects.link(e)
    for o in O:o.parent=e
    return e
if __name__=='__main__':
    from spital import glattmat,quader
    A=sys.argv
    for i in eval(A[1]):
        W.neu(360,450,int(A[2]));e=bonsi(i);e.rotation_euler=(0,0,.3);V=np.array([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],float);netz('bd',V,[(0,1,2,3)],glattmat('bd',(.10,.10,.10),.5),False,attr={'ruh':V});sonne(38,215,5,1.2,3.);kamera((0,-1.15,.36),(0,0,.215),58,0,5.6);bild('b%d.png'%i)
