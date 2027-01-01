# 25 Bonsi vom Keimling bis zum Kaiser. Jede Art gibt ein leeres Objekt zurück, Ursprung Schalenboden
import sys;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.')]
from bonsi3d import *
import bonsi3d as B3
ALT=B3.vorlage
def vorlage(art):
    V=[];F=[]
    if art=='faecher':
        n=7
        for i in range(n):
            a=math.radians(-62+124*i/(n-1));l=1.-.10*(i%2)-(.16 if i==3 else 0)
            for t in(.10,.62,l):V.append((t*math.cos(a),t*math.sin(a)*1.05,-.10*t*t+.05*abs(math.sin(a))))
        F=[(i*3+j,i*3+j+1,(i+1)*3+j+1,(i+1)*3+j) for i in range(n-1) for j in range(2)]
    elif art=='schmal':
        for t,b in((0,.015),(.3,.085),(.65,.080),(1.,.004)):
            for q in(-1,1):V.append((t,q*b,-.20*t*t))
        F=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(3)]
    elif art=='hanf':
        for g,l in((-105,.42),(-68,.70),(-34,.90),(0,1.),(34,.90),(68,.70),(105,.42)):
            a=math.radians(g);c,s=math.cos(a),math.sin(a);o=len(V)
            for t,b,h in((0,.01,0),(.30,.052,.01),(.62,.060,-.03),(1.,.003,-.16)):
                for q in(-1,1):V.append((l*t*c-q*b*s,l*t*s+q*b*c,h*l))
            F+=[(o+2*i,o+2*i+1,o+2*i+3,o+2*i+2) for i in range(3)]
    else:return ALT(art)
    return np.array(V,float),np.array(F)
B3.vorlage=vorlage
def koerper(X,D,s,form,mat,name='frucht',ton=None,r=None):
    """Kleine Körper (V,F) an Punkte X, Achse D, Grösse s"""
    V0,F0=form;D=D/np.linalg.norm(D,axis=1,keepdims=True);h=np.cross(D,[.31,.77,.2]);h/=np.linalg.norm(h,axis=1,keepdims=True);k=np.cross(D,h);s=np.broadcast_to(np.asarray(s,float),(len(X),));V=X[:,None]+s[:,None,None]*(V0[None,:,0,None]*h[:,None]+V0[None,:,1,None]*k[:,None]+V0[None,:,2,None]*D[:,None]);n=len(V0);t=np.zeros(len(X))+.5 if ton is None else ton;return netz(name,V.reshape(-1,3),(F0[None]+np.arange(len(X))[:,None,None]*n).reshape(-1,F0.shape[1]),mat,form is not GEM,attr={'ton':np.repeat(t,n),'ruh':(V0[None]*.02+X[:,None]).reshape(-1,3)})
def gem():
    a=np.arange(8)*math.pi/4;V=[(math.cos(q)*.55,math.sin(q)*.55,.42) for q in a]+[(math.cos(q+.39),math.sin(q+.39),.16) for q in a]+[(0,0,-.95),(0,0,.42)];F=[]
    for i in range(8):j=(i+1)%8;F+=[(17,i,j),(i,8+i,j),(j,8+i,8+j),(8+i,16,8+j)]
    return np.array(V,float),np.array(F)
GEM=gem()
KUG=ico(2)
def kugel(sx=1.,sz=1.):V,F=KUG;return V*[sx,sx,sz],F
def metall(name,c,r=.22):m=M(name);p=pos_(m);k=m.rausch(p,120,4);return m.fertig(Base_Color=c,Metallic=1.,Roughness=m.r(k,.3,.7,r*.7,r*1.4),Normal=m.bump(m.rausch(p,40,5,.6),.25,.001))
def alles(K):return [(m,pr,B) for m,pr,B in K]
def krone(r,H,K,dicht,h=.55,rau=.008,zw=12,k=1.,auf=0.,streu_=.35,steil=(1,1,1)):
    X=[];N=[];W_=[]
    for m,pr,B in K:x,d,w=kuppe(r,m+[0,0,auf],pr*k,max(1,int(dicht*(pr/.07)**2)),h,rau);zw and zweige(r,H,B,x[::zw],.0013);X.append(x);N.append(d*np.array(steil)+r.normal(0,streu_,d.shape));W_.append(w)
    return np.concatenate(X),np.concatenate(N),np.concatenate(W_)
G=lambda name,a,b,**k:glanzblatt(name,a,b,**k)
AST=lambda s=1.,n=8:[(.34,190,.150*s,.010,.074*s),(.44,-8,.165*s,.006,.080*s),(.55,90,.125*s,.020,.070*s),(.60,-88,.120*s,.016,.070*s),(.70,205,.125*s,.026,.070*s),(.78,-22,.115*s,.028,.068*s),(.88,120,.080*s,.030,.060*s),(.985,0,.016,.026,.072*s)][:n]
S1=[(.0,0,.045),(.010,0,.10),(.032,.004,.15),(.022,.0,.205),(-.014,-.004,.255),(-.016,0,.305),(.004,0,.35)]
S2=[(-.02,0,.045),(-.030,0,.10),(-.008,.006,.155),(.034,.0,.20),(.036,-.004,.25),(.006,0,.30),(-.006,0,.35)]
def keimling(r):
    kap=metall('kapsel',(.62,.40,.14),.28);O=drehschale([(.001,0),(.0095,0),(.0108,.002),(.0150,.022),(.0180,.0235),(.0185,.0245),(.0150,.0250),(.0140,.021),(.001,.021)],kap);e=glattmat_('erde',(.05,.030,.018));V,F=ico(3);O.append(netz('erde',V*[.0142,.0142,.004]+[0,0,.0215]+(V*fbm(V*6,4)[:,None]*.0022),F,e,True,attr={'ruh':V*.02}));H=Holz();P=kurve([(0,0,.022),(.001,0,.034),(-.0015,.0005,.046),(.0008,0,.056)],24);v,f=roehre(P,np.linspace(.0013,.0007,24),10);H(v,f);O.append(H.netz('holz',glattrinde('keim',(.16,.24,.06),(.30,.40,.12))));X=[];N=[];D=[];s=[]
    for z,g,l in((.040,0,.012),(.040,180,.012),(.050,90,.013),(.050,270,.012),(.055,30,.009),(.056,200,.008)):a=math.radians(g);i=int((z-.022)/.034*23);X.append(P[i]);D.append((math.cos(a),math.sin(a),.35));N.append((-math.cos(a)*.35,-math.sin(a)*.35,1));s.append(l)
    V,F,k=streublatt(r,np.array(X),np.array(N,float),np.array(D,float),np.array(s),'oval');O.append(netz('laub',V,F,G('keiml',(.05,.14,.02),(.14,.30,.05),rau=.3,durch=.35),True,attr={'ton':np.repeat(r.uniform(.3,.8,6),k)}));return O
def glattmat_(n,c,r=.9):m=M(n);p=pos_(m);k=m.rausch(p,240,5,.7);return m.fertig(Base_Color=m.mix(m.r(k,.3,.7),tuple(q*.5 for q in c),tuple(q*1.6 for q in c)),Roughness=r,Normal=m.bump(k,.8,.0012))
def buchs(r):
    O=eckschale(.125,.125,.105,glasur('bg',(.36,.10,.03),(.60,.26,.10),.2),.012,.026,.012,.014);O+=moosboden(r,.116,.116,.082,1,False,.018);H,K,C=geruest(r,[(0,0,.082),(.010,0,.130),(-.008,.006,.185),(0,0,.24)],.020,[(.5,30,.035,.012,.05),(.6,150,.035,.012,.05),(.7,270,.035,.012,.05)],.6,40,.5);d=r.normal(size=(3400,3));d/=np.linalg.norm(d,axis=1,keepdims=True);X=np.array([0,0,.325])+d*.112*(r.random(3400)**.18)[:,None]*[1,1,.92];O.append(laub(r,X,d+r.normal(0,.4,d.shape),'oval',.0165*r.uniform(.7,1.2,3400),G('bux',(.018,.055,.010),(.075,.16,.025),rau=.36)));O.append(H.netz('holz',glattrinde('brinde',(.22,.17,.11),(.38,.32,.22),.4)))
    for o in O:o.scale=(.36,)*3
    return O
def geldbaum(r):
    O=drehschale([(.01,.004),(.052,.004),(.058,0),(.062,.004),(.074,.052),(.078,.056),(.078,.064),(.070,.064),(.066,.052),(.01,.050)],glasur('gb',(.55,.52,.46),(.74,.72,.66),.25));e=glattmat_('kies',(.20,.18,.15));I,IF=ico(2);X=[(math.cos(a)*q,math.sin(a)*q,.052+r.uniform(0,.004)) for a,q in zip(r.uniform(0,6.28,340),.064*np.sqrt(r.random(340)))];O.append(koerper(np.array(X),r.normal(size=(340,3)),r.uniform(.003,.0055,340),(I*[1,.8,.7],IF),e,'kies'));P=[(0,0,.045),(.004,0,.085),(-.004,.002,.125),(.004,0,.165),(0,0,.20)];H,K,C=geruest(r,P,.024,[(.35,195,.085,.030,.046),(.42,-10,.090,.034,.048),(.52,100,.075,.036,.044),(.58,-80,.075,.036,.044),(.72,210,.065,.036,.044),(.76,30,.060,.036,.044),(.985,0,.012,.022,.048)],.10,40,.5);X,N,w=krone(r,H,K,190,.75,.006,3,1.05);V,F=ico(2);V=V*[.62,.46,.15];V[:,2]+=np.abs(V[:,1])*.35+.10*V[:,0]**2;V[:,0]+=.6;N/=np.linalg.norm(N,axis=1,keepdims=True)
    m=M('geldl');t=m.at('ton');O.append(koerper(X,np.cross(N,r.normal(size=N.shape)),.021*r.uniform(.7,1.2,len(X)),(V[:,[1,2,0]],F),m.fertig(Base_Color=m.mix(m.r(t,.75,1.),m.mix(t,(.035,.13,.030),(.12,.28,.07)),(.42,.12,.04)),Roughness=.24,Subsurface_Weight=.25,Subsurface_Scale=.004,Specular_IOR_Level=.55),'blatt',r.random(len(X))));O.append(H.netz('holz',glattrinde('grinde',(.24,.19,.13),(.40,.33,.24),.5)));return O
def ficus(r):
    O=eckschale(.080,.058,.046,glasur('fi',(.02,.02,.022),(.07,.07,.075),.12),.009,.016,.008,.008);O+=moosboden(r,.074,.052,.034,5,False,.010);H,K,C=geruest(r,[(0,0,.115),(.004,0,.140),(-.004,0,.165),(0,0,.19)],.020,[(.2,200,.080,.018,.050),(.3,-12,.085,.018,.052),(.5,90,.070,.026,.048),(.6,-95,.070,.024,.048),(.985,0,.012,.02,.054)],.15,40,.5)
    for i,(g,l) in enumerate(((20,.045),(105,.040),(190,.048),(265,.042),(320,.036))):a=math.radians(g);d=np.array([math.cos(a),math.sin(a),0]);t=np.linspace(0,1,40);H(*holz(kurve([(0,0,.135),d*.020+[0,0,.105],d*l*.85+[0,0,.070],d*l+[0,0,.030]],40),.010+.013*np.exp(-((t-.55)/.26)**2),26,.2,i+3))
    X,N,w=krone(r,H,K,420,.7,.006,14,1.05);O.append(laub(r,X,N,'oval',.019*r.uniform(.7,1.2,len(X)),G('fil',(.015,.060,.014),(.065,.19,.035),rau=.18)));O.append(H.netz('holz',glattrinde('firinde',(.34,.28,.20),(.52,.45,.34),.2)));return O
def frucht(r,schale,blatt,gr,obst,form,farbe,anz,rinde,P=S1,bl=None,s=1.,dicht=620,art='oval',rau=.2,R0=.030,h=.60):
    O=schale;H,K,C=geruest(r,P,R0,AST(s),.25,52,.4);X,N,w=krone(r,H,K,dicht,h,.008,12,1.02);O.append(laub(r,X,N,art,gr*r.uniform(.65,1.2,len(X)),blatt))
    if obst:
        Y,D,w=krone(r,H,K,anz,h,.006,0,1.03);Y=Y-[0,0,obst*.5];m=M('obst%.3f'%farbe[0][0]);t=m.at('ton');p=pos_(m);D=np.stack([r.normal(0,.25,len(Y)),r.normal(0,.25,len(Y)),-np.ones(len(Y))],1);O.append(koerper(Y,D,obst*r.uniform(.8,1.15,len(Y)),form,m.fertig(Base_Color=m.mix(t,*farbe),Roughness=.30,Specular_IOR_Level=.5,Coat_Weight=.25,Coat_Roughness=.15,Subsurface_Weight=.12,Subsurface_Scale=.004,Normal=m.bump(m.rausch(p,380,3),.15,.0006)),'obst',np.clip(r.normal(.5,.3,len(Y)),0,1)))
    if bl:Y,D,w=krone(r,H,K,bl[0],h,.005,0,1.03,.004,.22,(1.1,1.1,.8));O.append(laub(r,Y,D,'bluete',bl[1]*r.uniform(.75,1.15,len(Y)),BA.blattmat('bl%.3f'%bl[2][0],bl[2],bl[3],.45,bl[3]),'blueten'))
    O.append(H.netz('holz',rinde));return O
def zitform():V,F=KUG;V=V.copy();V[:,2]=V[:,2]*1.22+np.sign(V[:,2])*np.exp(-((V[:,0]**2+V[:,1]**2)/.03))*.14;return V*.5,F
def apfform():V,F=KUG;V=V.copy();q=np.hypot(V[:,0],V[:,1]);V[:,2]=V[:,2]*.88-np.sign(V[:,2])*np.exp(-(q/.28)**2)*.20;return V*.5,F
def granform():V,F=KUG;V=V.copy();q=np.hypot(V[:,0],V[:,1]);V[:,2]=V[:,2]*.95+(V[:,2]>0)*np.exp(-((q-.22)/.10)**2)*.30;return V*.5,F
def apfel(r):return frucht(r,eckschale(.120,.088,.062,glasur('ap',(.030,.050,.090),(.16,.24,.32),.16))+moosboden(r,.112,.080,.046,6),G('apl',(.030,.085,.015),(.11,.23,.04),rau=.36),.020,.030,apfform(),((.42,.015,.012),(.72,.20,.04)),5,glattrinde('aprinde',(.16,.12,.09),(.30,.24,.18),.5),S2,None,.82,560,R0=.026)
def zitrone(r):return frucht(r,drehschale(topfprofil(.095,.105),glasur('zi',(.03,.14,.36),(.55,.62,.66),.14))+moosboden(r,.088,.088,.088,7,True),G('zil',(.016,.065,.012),(.060,.19,.030),rau=.18),.030,.040,zitform(),((.72,.44,.015),(.86,.64,.05)),4,glattrinde('zirinde',(.20,.17,.10),(.36,.30,.20),.4),[(p[0],p[1],p[2]+.045) for p in S1],(2,.013,(.85,.82,.76),(.95,.93,.90)),.9,360,R0=.024)
def topfprofil(r_,h):return [(.01,.004),(r_*.74,.004),(r_*.78,0),(r_*.82,.004),(r_*1.0,h*.82),(r_*1.06,h*.84),(r_*1.07,h),(r_*.97,h),(r_*.94,h*.84),(.01,h*.82)]
def olive(r):
    P=[(.02,0,.045),(-.010,.006,.095),(.026,-.006,.145),(-.016,.006,.195),(.014,0,.245),(.0,0,.29)];O=drehschale(topfprofil(.120,.070),glattmat_('olt',(.26,.10,.05),.8))+moosboden(r,.110,.110,.052,8,True);H,K,C=geruest(r,P,.044,AST(.95),1.1,56,.5);X,N,w=krone(r,H,K,760,.7,.010,16,1.05,0,.5);O.append(laub(r,X,N,'schmal',.026*r.uniform(.7,1.2,len(X)),BA.blattmat('oll',(.055,.085,.050),(.30,.35,.25),.12,(.40,.44,.34))));Y,D,w=krone(r,H,K,9,.6,.005,0,1.02);m=M('oliven');t=m.at('ton');O.append(koerper(Y,D*[.2,.2,-1],.0066*r.uniform(.8,1.1,len(Y)),kugel(.72,1.),m.fertig(Base_Color=m.mix(t,(.012,.008,.016),(.12,.17,.03)),Roughness=.25),'oliven',r.random(len(Y))));O.append(H.netz('holz',glattrinde('olrinde',(.17,.15,.12),(.36,.33,.28),.8)));return O
def wald(r):
    sf=glattmat_('platte',(.085,.090,.095),.7);V,F=ico(5);V=np.sign(V)*np.abs(V)**.8;V=V*[.23,.13,.013];V=V+(V/(np.linalg.norm(V,axis=1,keepdims=True)+1e-6))*(fbm(V*20,5)*.012)[:,None]*[1,1,.35]+[0,0,.013];O=[netz('platte',V,F,sf,True,attr={'ruh':V})]+moosboden(r,.185,.095,.018,9,True,.022);mr=rindenmat('wrinde3',(.10,.06,.04),(.24,.16,.11));
    H=Holz();NQ=[];NT=[]
    for i,(x,y,h) in enumerate(((-.125,.012,.19),(-.070,-.030,.27),(-.034,.036,.225),(.018,-.004,.36),(.068,.034,.255),(.098,-.032,.21),(.142,.008,.16))):
        z=np.linspace(0,1,40);A=np.stack([x+.006*np.sin(z*5+i),y+.005*np.cos(z*4+i),.034+z*h],1);H(*holz(A,.0085*(h/.3)*(1-z)**.8+.0008,14,.25,i));q=.20
        while q<.985:
            L=(1-q)**.85*h*.30+.006
            for g in r.uniform(0,6.28)+np.arange(6)*2*np.pi/6+r.normal(0,.2,6):
                d=np.array([math.cos(g),math.sin(g),0]);l=L*r.uniform(.75,1.1);t=np.linspace(0,1,7);B=np.array([np.interp(q,z,A[:,k]) for k in range(3)])+np.outer(t*l,d)+np.outer(-.28*t*l+.22*t**2.4*l,[0,0,1.]);v,f=roehre(B,np.linspace(.0011,.0004,7),4);H(v,f);n=max(3,int(l/.0062))
                for u in np.linspace(.12,1,n):
                    c=np.array([np.interp(u,t,B[:,k]) for k in range(3)]);sg=r.choice([-1,1]);e=d+np.array([-d[1],d[0],0])*sg*r.uniform(.2,.9)+[0,0,r.uniform(-.25,.15)];a,b=nadelbuschel(r,c,e,16,.0095,.00034);NQ+=[a,b];NT.append(np.clip(np.r_[np.zeros(64)+.15,np.zeros(64)+.5]+.25*u+r.normal(0,.1),0,1))
            q+=.034*(1.2-q*.5)
    Q=np.concatenate(NQ);n=len(Q);O.append(netz('nadeln',Q.reshape(-1,3),np.arange(n*4).reshape(n,4),BA.blattmat('wnad',(.012,.045,.018),(.075,.16,.050),.28,(.13,.22,.07)),True,attr={'ton':np.concatenate(NT)}));O.append(H.netz('holz',mr));return O
def haengend(r,H,K,anz,laenge,art,gr,mat,dichte,name,perlig=False,ton=None):
    """Fäden, die nach unten hängen, mit Blättern oder Blütentrauben"""
    X=[];N=[];S_=[];T=[]
    for m,pr,B in K:
        x,d,w=kuppe(r,m,pr*1.05,int(anz*(pr/.07)**2),.6,.006)
        for c,q in zip(x,d):
            L=laenge*r.uniform(.6,1.15);n=int(dichte*L/laenge);t=np.linspace(0,1,n);aus=q*[1,1,0]*.045;P=c+np.outer(np.sqrt(t),aus)+np.outer(t,[0,0,-L])+np.outer(np.sin(t*3),[0,0,.012])
            if not perlig:v,f=roehre(P[::max(1,n//8)],np.linspace(.0009,.0004,len(P[::max(1,n//8)])),4);H(v,f)
            j=r.normal(0,.0035 if not perlig else 1,(n,3))
            if perlig:j=j/np.linalg.norm(j,axis=1,keepdims=True)*(.0125*(1-t)**.6+.002)[:,None]
            X.append(P+j);N.append(j/np.linalg.norm(j,axis=1,keepdims=True)+(q*[1,1,.1]*.5 if not perlig else 0));S_.append(gr*(1-.45*t)*r.uniform(.8,1.15,n));T.append(np.clip(.15+.7*(1-t)+r.normal(0,.12,n),0,1))
    X,N,S_,T=map(np.concatenate,(X,N,S_,T));D=np.stack([r.normal(0,.5,len(X)),r.normal(0,.5,len(X)),-np.ones(len(X))],1);V,F,k=streublatt(r,X,N,D,S_,art);return netz(name,V,F,mat,True,attr={'ton':np.repeat(T,k)})
def weide(r):P=[(0,0,.045),(-.010,0,.11),(.010,.004,.18),(-.004,0,.25),(.006,0,.32)];O=drehschale(topfprofil(.130,.060),glasur('we',(.05,.09,.075),(.22,.32,.26),.18))+moosboden(r,.120,.120,.044,11,True);H,K,C=geruest(r,P,.032,[(.50,195,.120,.050,.066),(.58,-10,.125,.050,.068),(.66,95,.105,.050,.064),(.72,-90,.105,.050,.064),(.985,0,.015,.026,.072)],.7);O.append(haengend(r,H,K,34,.185,'schmal',.021,BA.blattmat('wel',(.06,.13,.02),(.22,.32,.06),.4),34,'laub'));O.append(H.netz('holz',glattrinde('werinde',(.15,.12,.085),(.31,.26,.19),.8)));return O
def kirsche(r):
    O=eckschale(.140,.100,.058,glasur('ki',(.30,.32,.33),(.62,.64,.64),.16))+moosboden(r,.132,.092,.042,12);H,K,C=geruest(r,S2,.036,AST(1.05),.45,52,.4);X,N,w=krone(r,H,K,330,.65,.012,8,1.05,0,.45);O.append(laub(r,X,N,'bluete',.0125*r.uniform(.75,1.15,len(X)),BA.blattmat('kibl',(.80,.42,.50),(.94,.76,.80),.5,(.96,.86,.88)),'blueten'));X=np.stack([r.uniform(-.12,.12,60),r.uniform(-.08,.08,60),np.full(60,.066)],1);O.append(laub(r,X,np.tile([0,0,1.],(60,1))+r.normal(0,.2,(60,3)),'oval',.0065*np.ones(60),BA.blattmat('kibl2',(.82,.50,.56),(.93,.74,.78),.4),'gefallen'));O.append(H.netz('holz',glattrinde('kirinde',(.090,.055,.045),(.20,.13,.105),.4)));return O
def ginkgo(r):
    P=[(0,0,.045),(.006,0,.10),(-.006,.003,.16),(.006,0,.22),(0,0,.28),(.004,0,.35)];O=eckschale(.125,.092,.060,glasur('gi',(.012,.030,.080),(.045,.10,.20),.12))+moosboden(r,.117,.084,.044,13);H,K,C=geruest(r,P,.038,[(.26,190,.120,.050,.070),(.34,-6,.125,.050,.072),(.44,95,.105,.050,.066),(.50,-85,.105,.050,.066),(.62,205,.095,.048,.064),(.70,-25,.090,.045,.062),(.82,110,.060,.040,.058),(.985,0,.012,.03,.062)],.8,52,.4);X,N,w=krone(r,H,K,560,.75,.012,14,1.05,0,.55);O.append(laub(r,X,N,'faecher',.0150*r.uniform(.7,1.2,len(X)),BA.blattmat('gil',(.62,.34,.012),(.86,.62,.05),.45,(.60,.60,.10))));O.append(H.netz('holz',glattrinde('girinde',(.21,.17,.13),(.38,.33,.26),.8)));return O
def felsen(r):
    V,F=stein(91,6,11,(1.0,.72,1.15),.06);V=V*[.105,.105,.115]+[0,0,.125];V+=(V-[0,0,.125])*(fbm(V*26,5)*.22)[:,None];O=[netz('fels',V,F,felsmat('bfels'),False,attr={'ruh':V*9,'spalt':V[:,0]*0,'nr':V[:,0]*0+.4})]+eckschale(.180,.120,.040,glasur('fe',(.10,.055,.035),(.19,.11,.07),.5))+moosboden(r,.170,.110,.024,14);P=[(0,0,.215),(.026,.004,.265),(.070,.004,.300),(.060,0,.350),(.006,-.004,.390),(-.020,0,.430),(.006,0,.480)];H,K,C=geruest(r,P,.030,[(.34,190,.150,-.040,.074),(.44,-10,.150,-.030,.076),(.58,70,.110,.014,.062),(.66,205,.130,.016,.066),(.76,-24,.110,.022,.060),(.88,120,.085,.024,.054),(.97,15,.024,.024,.062),(.985,190,.024,.026,.056)]);from scipy.spatial import cKDTree;b=cKDTree(V)
    for i,g in enumerate((-150,-95,-50,15,70,130)):
        a=math.radians(g);d=np.array([math.cos(a),math.sin(a),0]);t=np.linspace(0,1,34);Q=np.array([0,0,.225])+np.outer(np.sin(t*1.5)*.125,d)+np.outer(-t**1.3*.185,[0,0,1.])+np.outer(np.sin(t*9+i)*.007,[-d[1],d[0],0]);_,j=b.query(Q,k=4);n_=V[j].mean(1);Q=n_+(n_-[0,0,.125])/np.linalg.norm(n_-[0,0,.125],axis=1,keepdims=True)*.004;Q=np.concatenate([[np.array([0,0,.232])],Q]);H(*holz(kurve(Q[::3],40),np.linspace(.013,.0045,40),16,.5,i+9))
    O.append(nadeln(r,K,44,.024,.00055,0,BO.nadelfein(),H));O.append(H.netz('holz',BO.borkenmat()));return O
def glyzinie(r):P=[(0,0,.045),(-.018,0,.10),(.012,.008,.16),(-.012,-.006,.22),(.010,0,.28),(0,0,.33)];O=drehschale(topfprofil(.135,.075),glasur('gl',(.42,.40,.36),(.66,.64,.58),.2))+moosboden(r,.124,.124,.058,15,True);H,K,C=geruest(r,P,.036,[(.42,195,.150,.040,.070),(.50,-10,.155,.040,.072),(.60,92,.120,.044,.066),(.66,-88,.120,.044,.066),(.80,200,.080,.044,.062),(.985,0,.015,.030,.070)],.7);X,N,w=krone(r,H,K,420,.6,.008,14,1.03,.006);O.append(laub(r,X,N,'schmal',.024*r.uniform(.7,1.2,len(X)),BA.blattmat('gll',(.06,.13,.025),(.20,.32,.07),.4)));O.append(haengend(r,H,K,17,.120,'oval',.0078,BA.blattmat('glb',(.24,.10,.55),(.62,.46,.84),.45,(.78,.68,.90)),120,'trauben',True));O.append(H.netz('holz',glattrinde('glrinde',(.20,.16,.12),(.36,.30,.23),.8)));return O
def kaskade(r):
    O=eckschale(.062,.062,.200,glasur('ka',(.012,.050,.040),(.05,.17,.13),.12),.010,.014,.010,.010)+moosboden(r,.056,.056,.182,16,False,.012);P=[(0,0,.180),(.016,0,.225),(.060,.004,.262),(.115,.0,.250),(.150,-.006,.195),(.178,.004,.135),(.212,0,.075),(.225,0,.010)];H,K,C=geruest(r,P,.027,[(.30,100,.070,.030,.056),(.36,-80,.070,.030,.056),(.46,95,.085,.008,.056),(.56,-85,.085,.004,.056),(.66,80,.075,.002,.052),(.76,-80,.070,.0,.050),(.87,60,.055,.0,.046),(.985,0,.030,.004,.050)]);t=np.linspace(0,1,2);H2,K2,C2=geruest(r,[(.030,0,.240),(.022,0,.285),(-.004,0,.325),(.010,0,.365)],.014,[(.45,190,.070,.010,.056),(.6,-15,.065,.014,.052),(.985,0,.012,.020,.060)]);H(np.concatenate(H2.V),np.concatenate(H2.F));O.append(nadeln(r,K+K2,42,.023,.00055,0,BO.nadelfein(),H));O.append(H.netz('holz',BO.borkenmat()));return O
def granat(r):return frucht(r,eckschale(.150,.110,.075,glasur('gr',(.26,.045,.025),(.46,.13,.06),.16))+moosboden(r,.142,.102,.058,17),G('grl',(.028,.090,.018),(.10,.25,.04),rau=.22),.017,.036,granform(),((.38,.012,.014),(.64,.12,.05)),4,glattrinde('grrinde',(.19,.14,.10),(.36,.29,.21),.9),[(p[0]*1.3,p[1],p[2]*1.1) for p in S2],(6,.016,(.78,.09,.02),(.92,.26,.06)),1.12,760,R0=.046)
def hanf(r):
    O=eckschale(.135,.100,.066,glasur('ha',(.035,.018,.060),(.15,.09,.24),.14))+moosboden(r,.127,.092,.050,18);H,K,C=geruest(r,[(p[0],p[1],p[2]*1.12) for p in S1],.032,AST(1.05),.6,52,.45);X,N,w=krone(r,H,K,190,.7,.010,5,1.1,0,.40);O.append(laub(r,X,N,'hanf',.036*r.uniform(.65,1.2,len(X)),BA.blattmat('hal',(.030,.095,.018),(.12,.27,.045),.38,(.24,.34,.08))));Y=[];S_=[]
    for m,pr,B in K:y,d,w=kuppe(r,m+[0,0,.010],pr*.95,int(8*(pr/.07)**2)+1,.75,.004);Y.append(y)
    Y=np.concatenate(Y);X=[];N=[];T=[]
    for y in Y:n=150;t=r.random(n);a=r.uniform(0,6.28,n);q=.0115*np.sin(np.pi*(t*.86+.12))**.8;X.append(y+np.stack([np.cos(a)*q,np.sin(a)*q,(t-.3)*.044],1));N.append(np.stack([np.cos(a),np.sin(a),.5+t],1));T.append(np.clip(r.normal(.45,.25,n),0,1))
    X,N,T=map(np.concatenate,(X,N,T));V,F,k=streublatt(r,X,N,N*[.4,.4,1]+[0,0,1.2],.0085*r.uniform(.7,1.2,len(X)),'oval');O.append(netz('bluete',V,F,BA.blattmat('hab',(.13,.22,.05),(.36,.44,.16),.4,(.74,.34,.08)),True,attr={'ton':np.repeat(T,k)}));O.append(H.netz('holz',glattrinde('harinde',(.17,.15,.08),(.34,.30,.18),.8)));return O
def lack(n,c):return M(n).fertig(Base_Color=c,Roughness=.12,Coat_Weight=1.,Coat_Roughness=.02,Specular_IOR_Level=.6)
def edel(r,blatt,holzm,schale,art='oval',gr=.022,P=S1,koerp=None,dicht=330,s=1.1):
    O=schale;H,K,C=geruest(r,P,.036,AST(s),.35,52,.4);X,N,w=krone(r,H,K,dicht,.65,.010,6,1.05,0,.40)
    if koerp is None:O.append(laub(r,X,N,art,gr*r.uniform(.7,1.2,len(X)),blatt))
    else:O.append(koerper(X,N,gr*r.uniform(.6,1.2,len(X)),koerp,blatt,'steine',r.random(len(X))))
    O.append(H.netz('holz',holzm));return O
def kiesbett(r,rx,ry,z,mat,n=900,gr=.0055,form=None):x=np.stack([r.uniform(-rx,rx,n),r.uniform(-ry,ry,n),z+r.uniform(0,.006,n)],1);return [koerper(x,r.normal(size=(n,3)),gr*r.uniform(.7,1.2,n),form or (ico(1)[0]*[1,.85,.7],ico(1)[1]),mat,'kiesb')]
def jade(r):
    m=M('jadel');t=m.at('ton');p=pos_(m);jm=m.fertig(Base_Color=m.mix(m.rausch(p,60,4),(.012,.24,.060),(.16,.56,.20)),Roughness=.10,Subsurface_Weight=.55,Subsurface_Scale=.012,Subsurface_Radius=(.25,1.,.35),Coat_Weight=1.,Coat_Roughness=.03,Specular_IOR_Level=.6);V,F=ico(2);V=V*[.62,.36,.10];V[:,2]+=np.abs(V[:,1])*.3;V[:,0]*=1+.0*V[:,0];V[:,1]*=1-.35*V[:,0]
    return edel(r,jm,metall('jgold',(.78,.50,.14),.24),eckschale(.140,.100,.062,lack('jlack',(.006,.006,.007)))+kiesbett(r,.130,.090,.046,metall('jk',(.80,.54,.18),.2)),gr=.024,koerp=(V[:,[2,1,0]],F),dicht=300)
def gold(r):return edel(r,metall('goldl',(.86,.56,.14),.20),metall('bronze',(.16,.085,.040),.34),drehschale(topfprofil(.140,.070),lack('goldlack',(.10,.004,.006)))+moosboden(r,.128,.128,.054,19,True)[:1]+kiesbett(r,.088,.088,.066,metall('gk',(.84,.58,.20),.2),700),'ahorn',.0150,S2,None,560)
def diamant(r):
    g=M('brillant');gm=g.fertig(Base_Color=(.985,.99,1.),Roughness=.0,Transmission_Weight=.93,IOR=1.85,Specular_IOR_Level=.8,Coat_Weight=.6,Coat_Roughness=.0);return edel(r,gm,metall('platin',(.74,.75,.77),.16),eckschale(.140,.100,.062,lack('dlack',(.004,.006,.014)))+kiesbett(r,.130,.090,.046,gm,600,.0060,GEM),gr=.0098,koerp=GEM,dicht=430)
def kaiser(r):
    O=eckschale(.285,.185,.085,glasur('kai',(.10,.035,.020),(.21,.085,.045),.35),.016,.030,.020,.022)+moosboden(r,.272,.172,.064,20,False,.040);P=[(.10,0,.06),(.115,.010,.13),(.050,.030,.20),(-.070,.012,.265),(-.110,-.018,.335),(-.030,-.030,.405),(.060,-.004,.460),(.062,.018,.530),(.0,.006,.590),(-.012,0,.65)];H,K,C=geruest(r,P,.074,[(.30,200,.250,-.075,.115),(.38,-14,.265,-.040,.115),(.45,150,.190,.0,.095),(.50,28,.215,.012,.100),(.57,-70,.170,.012,.092),(.62,196,.225,.020,.102),(.70,-8,.200,.030,.098),(.76,95,.150,.030,.088),(.82,215,.150,.036,.088),(.88,-40,.130,.036,.084),(.94,130,.095,.036,.080),(.985,0,.030,.036,.095),(.985,190,.050,.030,.080)],.9,80);O.append(nadeln(r,K,30,.0125,.0012,0,BA.blattmat('kaih',(.018,.060,.026),(.095,.20,.075),.25,(.17,.26,.09)),H,170,.55));O.append(H.netz('holz',glattrinde('kairinde',(.12,.046,.026),(.29,.13,.080),.9)));T=Holz();n=150;t=np.linspace(0,1,n);S_=C[(t*138).astype(int)];from scipy.ndimage import gaussian_filter1d as gf;S_=gf(S_,3,axis=0);tg=np.gradient(S_,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);u=np.cross(tg,[0,1.,0]);u/=np.linalg.norm(u,axis=1,keepdims=True);v=np.cross(tg,u);rr=.074*(1-t*.88)**.72+.008
    for k,(w0,b) in enumerate(((.4,.66),(2.9,.50))):w=t*5.2+w0;T(*holz(S_+(u*np.cos(w)[:,None]+v*np.sin(w)[:,None])*rr[:,None]*.60,rr*b*(1-.2*t),34,.8,5+k))
    for q,d,l in((.10,(-.9,-.3,.35),.20),(.24,(.8,-.6,.5),.21),(.40,(-.7,-.7,.35),.20),(.55,(.4,-.9,.5),.17),(.68,(-.8,.2,.75),.18),(.83,(.8,-.3,.8),.17),(.99,(.10,.05,1.),.24),(.985,(-.4,.1,1.),.17)):
        d=np.array(d)/np.linalg.norm(d);p=C[int(q*149)];e=np.cross(d,[0,0,1.]);B=kurve([p,p+d*l*.35+e*.030,p+d*l*.7-e*.026+[0,0,.012],p+d*l+[0,0,.035]],40);T(*holz(B,np.linspace(.021*(1-q*.4),.0009,40)*(1+.15*np.sin(np.linspace(0,30,40))),18,.6,3))
        for k in range(7):j=r.integers(8,36);dd=d+r.normal(0,.7,3);f1=l*(1-j/44)*r.uniform(.3,.6);v_,f_=roehre(kurve([B[j],B[j]+dd*f1*.5,B[j]+dd*f1+[0,0,.014]],12),np.linspace(.0062*(1-j/50),.0005,12),8);T(v_,f_)
    O.append(T.netz('tot',glattrinde('kaitot',(.52,.48,.41),(.72,.69,.61),.65)));return O
ARTEN=[keimling,buchs,geldbaum,ficus,apfel,wald,olive,zitrone,1,4,weide,3,kirsche,ginkgo,2,felsen,glyzinie,kaskade,granat,hanf,5,jade,gold,diamant,kaiser]
NAMEN=['Keimling','Mini-Buchs','Geldbäumli','Ficus','Apfelbäumli','Fichtenwäldli','Olive','Zitrone','Mädchenföhre','Azalee','Trauerweide','Fächerahorn','Kirschblüte','Gold-Ginkgo','Wacholder','Felsenföhre','Glyzinie','Kaskade','Granatapfel','Blütenbaum','Latten-Bonsi','Jade-Bonsi','Goldahorn','Diamant-Bonsi','Der Kaiser']
def art(i):
    f=ARTEN[i]
    if isinstance(f,int):return bonsi(f)
    O=f(np.random.default_rng(100+i));e=bpy.data.objects.new('art%d'%i,None);W.S.collection.objects.link(e)
    for o in O:o.parent=e
    return e
def masse(e):
    bpy.context.view_layer.update();P=np.concatenate([np.array([(o.matrix_world@Vector(q))[:] for q in o.bound_box]) for o in e.children]);return P.min(0),P.max(0)
if __name__=='__main__':
    from spital import glattmat
    A=sys.argv
    for i in eval(A[1]):
        W.neu(300,375,int(A[2]));e=art(i);a,b=masse(e);e.rotation_euler=(0,0,.3);V=np.array([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],float);netz('bd',V,[(0,1,2,3)],glattmat('bd',(.10,.10,.10),.5),False,attr={'ruh':V});sonne(38,215,5,1.2,3.);h=b[2];br=max(b[0]-a[0],b[1]-a[1]);k=max(h*1.25,br*1.45);c=(0,0,h*.48);kamera((0,-k*2.4,h*.5+k*.42),c,72);bild('a%02d.png'%i);print('MASS',i,NAMEN[i],(b-a).round(3),flush=True)
